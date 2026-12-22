// Isolated, fictional exercises. No service requests, account changes, clipboard or storage.
window.makeTeamsLab = function makeTeamsLab(root, lesson, rows, activity) {
  'use strict';
  const n = Number(lesson);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const goal = {
    4:'팀을 찾고 두 가지 글 써 보기', 5:'대장 연결과 원본 대조', 6:'숙소 한 건만 인계하고 되돌리기'
  }[n];
  const stops = {
    4:['채널 찾기','대화 상대','글 연습','자료 찾기','통역 요청'],
    5:['원본','주소 비교','채널 연결','원본 대조','보기 비교'],
    6:['조와 요청','담당 인계','문의 기록','권한과 승인','값 복구']
  }[n];
  const origin = rows.find(row => Number(row.id) === 2);
  const waitMemo = '숙소에 22시 이후 입실 문의, 회신 대기';
  const lab = document.createElement('div');
  lab.className = 'teamslab';
  lab.setAttribute('aria-label',goal);
  lab.setAttribute('role','group');
  root.replaceChildren(lab);
  const act = (key, label, style = '', selected = null) =>
    `<button type="button" class="${style}" data-tl="${key}"${selected === null ? '' : ' aria-pressed="' + selected + '"'}>${esc(label)}</button>`;
  const go = (key, label) => act(key, label, 'tl-next');
  const info = (label, body) => `<div class="tl-label">${esc(label)}</div><p>${esc(body)}</p>`;
  const task = (text) => `<div class="tl-task"><b>${page+1} / ${stops.length}</b><strong>${esc(text)}</strong></div>`;
  const jump = (idx,label=stops[idx]+' →') => go('jump-'+idx,label);
  const seat = i=>String(i).padStart(2,'0');
  const role = odd => (odd?'A · ':'B · ')+seat(pair+(odd?0:1))+'번';
  const board = ()=>'업무요청_'+seat(pair);
  const item = r=>`<div class="tl-item"><strong>${esc(r.title)}</strong><p>${esc([r.category,r.urgency,r.date].join(' · '))}</p>
    <dl><dt>담당자</dt><dd>${role(r.person==='본인')}</dd><dt>상태</dt><dd>${esc(r.status)}</dd><dt>처리메모</dt><dd>${esc(r.memo)}</dd></dl></div>`;
  const field = (key,label,placeholder='',maxlength=120) => `<label class="tl-field">${esc(label)}
    <input type="text" autocomplete="off" spellcheck="false" data-tl-text="${key}" maxlength="${maxlength}" value="${esc(input[key])}" placeholder="${esc(placeholder)}"></label>`;
  const choice=(key,label,options)=>`<label class="tl-field">${esc(label)}<select data-tl-text="${key}">${options.map(s=>`<option ${input[key]===s?'selected':''}>${esc(s)}</option>`).join('')}</select></label>`;
  let page, pick, note, tone, input, pair, data, panel;
  function reset() {
    page=0;
    pick=1;
    pair=3;
    panel='posts';
    note=tone='';
    input={reply:'',subject:'',message:'',url:'',status:'접수',memo:origin.memo,restoreOwner:'B',restoreStatus:'진행',restoreMemo:waitMemo, title:'',day:'선택',urgency:'선택'};
    data={chat:false,team:'',channel:false,mode:'',reply:'',post:null,under:'',file:false,form:false,
      source:0,address:-1,copied:false,linked:false,linkedId:0,comparison:0,view:0,pending:false,
      target:0,assignee:'A',assigned:false,noted:false,reopened:false,restored:false,loaded:new Set()};
  }
  function tell(text, success = false) {
    note = text;
    tone = success ? 'tl-good' : 'tl-try';
  }
  // A checkpoint supplies only the starting example, never credit for earlier exercises.
  function enter(i) {
    page=i;
    if(n===4 && (i===2||i===3) && !data.channel) {
      data.loaded.add('채널'); data.channel=true;data.chat=true;data.team='M365 실습';
    }
    if(n===5 && i>=2 && !data.copied){
      data.loaded.add('목록 주소');data.address=1;data.copied=true;
    }
    if(n===5 && i>=3 && !data.linked){
      data.loaded.add('연결된 탭');data.linked=true;panel='linked';
    }
    if(n===6 && i>=1 && data.target!==2){
      data.loaded.add('숙소 요청');data.target=2;
    }
    if(n===6 && i>=2 && !data.assigned) {
      data.loaded.add('인계 직후');data.assigned=true;data.assignee='B';
    }
    if(n===6 && i===4 && !data.noted){
      data.loaded.add('문의 직후');data.noted=true;input.memo=waitMemo;input.status='진행';
    }
  }

  // Each person code represents a fictional learner in this example.
  const audiences = [
    ['일대일 채팅', [3,4], '이동 담당 03번과 숙소 담당 04번 둘만 참여합니다.'],
    ['표준 채널', [1,2,3,4,5,6,7,8,9,10], '업무요청 연습 채널에서 실습 팀 열 명이 일정을 함께 봅니다.'],
    ['비공개 채널', [1,3,5], '이 예에서는 견적을 검토하는 01·03·05번만 참여합니다.'],
    ['공유 채널', [3,11], '이동 담당 03번과 다른 팀의 현장 담당 11번이 참여합니다.']
  ];
  const examples = [
    '03번이 04번에게 “객실 3개 모두 22시 이후 입실할 수 있는지 확인해 주세요”라고 부탁합니다. 숙소의 회신은 아직 없습니다.',
    '12월 23일 김해공항 도착 예정이 18시에서 20시로 바뀌었습니다. 세 분의 배차 답변은 기다리는 중입니다. 팀에 이 소식을 알립니다.',
    '세 사람만 무전기 3대 견적에 충전기가 포함됐는지 검토합니다. 아직 발주하지 않았습니다.',
    '03번과 다른 팀의 11번이 24일 오전 7시 출근 차량과 동문 집결 안내를 대조합니다. 숙소 대화나 개인 연락처는 싣지 않습니다.'
  ];
  function people() {
    const [name, members, detail] = audiences[pick];
    return task('대화할 곳을 하나씩 눌러 보세요. 참여자와 대화 내용이 바뀝니다.')+`
      <div class="tl-split"><div class="tl-options">${audiences.map(([label],i)=>act('aud'+i,label,'',pick===i)).join('')}</div>
      <div class="tl-box" aria-live="polite">${info(name+' · 참여자 '+members.length+'명',detail)}
      <div class="tl-people">${Array.from({length:11},(_,i)=>{
        const on = members.includes(i+1);
        return `<span class="${on?'tl-here':''}">${on?'✓ ':''}${seat(i+1)}</span>`;
      }).join('')}</div>
      <p>우리 팀 01~10번 · 다른 팀 11번</p>
      ${info('대화 예시',examples[pick])}</div></div>
      <div class="tl-actions">${jump(2)}</div>`;
  }

  function findChannel() {
    const team = name=>act(name==='M365 실습'?'school':'other',(data.team===name?'▾ ':'▸ ')+name,'',data.team===name);
    return task('채팅에서 M365 실습 팀을 펼치고 업무요청 연습 채널을 여세요.')+`
    <div class="tl-split"><div class="tl-options">
      ${act('chat','채팅','',data.chat)}
      ${data.chat?`<b>Teams 및 채널</b>${team('현장 지원')}${data.team==='현장 지원'?act('wrongRoom','　업무요청 연습'):''}
      ${team('M365 실습')}${data.team==='M365 실습'?act('general','　일반')+act('room','　업무요청 연습','',data.channel):''}`:''}
    </div><div class="tl-box">${data.channel?`<div class="tl-path">M365 실습　›　업무요청 연습</div>
      <div class="tl-tabs">${act('showPosts','게시물','',data.under!=='공유')}${act('showFiles','공유','',data.under==='공유')}</div>
      ${data.under==='공유'?info('첫출근_동문_1221','최종 집결지 안내문입니다. 게시물에서 도착 소식을 확인하세요.'):
      info('12월 23일 도착 변경','기술자 3명은 김해공항에 20시 도착 예정입니다. 배차 답변은 아직 없습니다.')}
      <div class="tl-actions">${act('retryRoom','짝이 다시 찾기')}${jump(1)}</div>`:
      info('교육용 채널 찾기', data.chat?'같은 이름의 채널이 두 팀에 있습니다. 팀 이름 왼쪽의 삼각형을 눌러 보세요.':'먼저 왼쪽에서 채팅을 누르세요. 휴대폰에서는 위에 보입니다.')}</div></div>
      <p>사진 속 ‘일반’은 촬영한 채널 이름입니다. 이 연습의 채널 이름은 ‘업무요청 연습’입니다.</p>`;
  }
  function words(){
    const editor = data.mode==='reply'?
      field('reply','도착 변경 글에 달 답글','배차 회신 대기 중입니다.'):
      field('subject','새 글 제목','무전기 견적 요청',48)+field('message','새 글 내용','무전기 3대와 충전기 포함 견적 요청');
    const editing = `<div class="tl-editor">${editor}<div class="tl-actions">${act('samplePost','예문 넣기')}${go('preview','교재에서만 미리 보기')}${act('cancel','작성 칸 접기')}</div></div>`;
    const hint = !data.reply?'공항 도착 변경 글에 배차 회신 대기를 남겨 보세요.':!data.post?'무전기 3대와 충전기 견적은 별개 업무입니다. 새 글을 써 보세요.':'완료한 두 초안을 비교하세요. 실제로 게시된 글은 없습니다.';
    return task(hint)+`<div class="tl-box">
      <div class="tl-listhead"><b>업무요청 연습　·　게시물</b>${act('newPost','＋ 새 게시물 시작')}</div>
      ${data.mode==='new'?editing:''}
      ${data.post?`<div class="tl-post"><small>새 글 · 초안</small><b>${esc(data.post.subject)}</b><p>${esc(data.post.message)}</p></div>`:''}
      <div class="tl-post"><small>이동 담당 A · 원래 글</small><b>12월 23일 도착 변경</b>
        <p>해외 기술자 세 명의 김해공항 도착 예정이 18시에서 20시로 바뀌었습니다.</p>
        ${data.reply?`<div class="tl-indent"><b>내 답글 · 초안</b><p>${esc(data.reply)}</p></div>`:''}
        ${data.mode==='reply'?editing:act('reply','↳ 회신')}
      </div>
      ${data.reply&&data.post?`<div class="tl-actions">${act('restartPosts','다시 쓰기')}${jump(3)}</div>`:''}
      <details><summary>글쓰기와 입력 예문</summary><p>첫 글 아래 회신에 “배차 회신 대기 중입니다.”를 입력합니다. 새 글에는 “무전기 견적 요청”이라는 제목과 “무전기 3대와 충전기 포함 견적 요청”을 씁니다. 예문 속 핵심 단어만 대조합니다.</p></details>
    </div>`;
  }
  function files(){
    return task('공유에서 동문 안내문을 연 뒤 차량 요청의 상태를 확인하세요.')+`
      <div class="tl-tabs">${['게시물','공유','개인 채팅'].map((s,i)=>act('library'+i,s,'',(data.under||'게시물')===s)).join('')}</div>
      <div class="tl-box">${data.under==='공유'?act('file','첫출근_동문_1221 · 안내문'):
        data.under==='개인 채팅'?act('rough','첫출근_초안 · 집결지 미정'):
        info('12월 23일 도착 변경','위쪽 탭에서 채널 파일을 찾으세요. 회사의 공유 탭은 파일로 표시되기도 합니다.')}
      ${data.file&&data.under==='공유'?info('팀 SharePoint · 동문 공지','12월 24일 오전 7시 숙소 출발, 현장 동문 집결. 세 분의 안내문 수신 확인 완료.')+
        `<p>3번 안내문은 수신 확인을 마쳤습니다. 다음 날 출근 차량은 7번에서 따로 확인합니다.</p>
        ${act('openCar','7번 차량 기록 열기')}
        ${data.fileDone?item(rows[6])+'<p>필수 연습은 여기까지입니다. 실습 창을 닫고 교재로 돌아가세요.</p>'+jump(4,'선택 · 통역 요청 →'):''}`:''}</div>`;
  }
  function interpreter(){
    return task('별도 목록에 현장 통역 한 건을 넣습니다. 통역은 24일 아침, 답변은 23일까지 필요합니다.')+`
      <div class="tl-box">${!data.form?`<b>Lists 입력 양식 · 가상 제출</b>
      <p>제목은 ‘현장 통역 일정 확인’, 긴급도는 ‘긴급’입니다.</p>${field('title','제목','현장 통역 일정 확인')}
      <div class="tl-list">${choice('day','답변 마감일',['선택','12월 23일','12월 24일'])}${choice('urgency','긴급도',['선택','일반','긴급'])}</div>
      <p>처리메모　24일 아침, 기술자 3명 통역 가능 여부</p>${go('submitForm','가상 양식 제출')}`:
      `<b>통역 요청 대장 · 1건</b>
      <div class="${data.plain?'tl-item':'tl-highlight'}">${esc(input.title)} · ${esc(input.day)} 마감 · ${esc(input.urgency)} · 접수</div>
      <div class="tl-actions">${act('highlight',data.plain?'긴급 강조 켜기':'긴급 강조 끄기')}</div>
      <p>이 대장에서는 긴급한 요청에 주황색을 입혔습니다. 강조를 꺼도 요청의 상태와 건수는 그대로입니다.</p>
      <div class="tl-label">달력 보기 · 답변 마감일 기준</div>
      <div class="tl-list">
        <div class="tl-box">${info('12월 23일 수요일',input.title+' · 오늘까지 가능 여부 회신')}</div>
        <div class="tl-box">${info('12월 24일 목요일','마감하는 요청 없음 · 통역이 필요한 날')}</div>
      </div>
      <p>통역 요청은 별도 목록에만 저장했습니다. 기존 업무 대장의 여덟 건은 그대로입니다.</p>
      ${act('resetForm','양식 다시 쓰기')}`}</div>`;
  }
  function doFour(k){
    if(page===1 && /^aud[0-3]$/.test(k))pick=Number(k.slice(-1));
    if(k==='chat')data.chat=true;
    if(k==='school'||k==='other'){
      const t=k==='school'?'M365 실습':'현장 지원';data.team=data.team===t?'':t;
    }
    if(k==='wrongRoom')tell('채널 이름은 맞지만 팀이 현장 지원입니다. M365 실습 팀을 펼치세요.');
    if(k==='general')tell('일반은 사진에서 본 이름입니다. 지금은 업무요청 연습 채널을 찾습니다.');
    if(k==='room'){data.channel=true;data.under='게시물';tell('교육용 팀과 채널을 찾았습니다. 팀 이름을 접어도 오른쪽 내용은 남습니다.',true)}
    if(k==='showFiles')data.under='공유';
    if(k==='showPosts')data.under='게시물';
    if(k==='retryRoom'){data.channel=false;data.chat=false;data.team='';}
    if(k==='newPost')data.mode='new';
    if(k==='reply')data.mode='reply';
    if(k==='cancel')data.mode='';
    if(k==='samplePost'){
      if(data.mode==='reply')input.reply='배차 회신 대기 중입니다.';
      else if(data.mode==='new'){
        input.subject='무전기 견적 요청';
        input.message='무전기 3대와 충전기 포함 견적 요청';
      }
    }
    if(k==='restartPosts'){data.mode='';data.reply='';data.post=null;input.reply=input.subject=input.message='';}
    if(k==='preview'){
      if(data.mode==='reply'){
        if(/견적|무전기/.test(input.reply))return tell('견적은 원래 도착 안내와 다른 업무입니다. 새 게시물 시작을 눌러 보세요.');
        if(!/배차/.test(input.reply)||!/대기|기다|미확정|미정/.test(input.reply))return tell('배차와 대기라는 두 단어를 넣어 보세요. 예문은 아래의 글쓰기 도움말에 있습니다.');
        data.reply=input.reply;
        tell('원래 글 아래에 답글 초안이 붙었습니다. 무전기 견적 글은 따로 만드세요.',true);
      }else{
        if(!input.subject.trim())return tell('새 글의 제목을 먼저 쓰세요.');
        const msg=input.subject+' '+input.message;
        if(/배차|픽업/.test(msg))return tell('배차 변경은 원래 글에 회신합니다. 새 글에는 장비 견적만 쓰세요.');
        if(!input.message.trim()||!/무전기/.test(msg)||!/(3|세)\s*대/.test(msg)||!/충전기/.test(msg)||!/견적/.test(msg))return tell('제목과 내용을 채우세요. 무전기 3대, 충전기, 견적이 모두 필요합니다.');
        data.post={subject:input.subject,message:input.message};
        tell('별도의 새 글 초안이 생겼습니다. 장비 발주가 이뤄진 것은 아닙니다.',true);
      }
      data.mode='';
      if(data.reply&&data.post)tell('새 글과 답글 초안이 모두 준비됐습니다. 두 제목과 답글의 위치를 비교하세요.',true);
    }
    if(k.startsWith('library')){data.under=['게시물','공유','개인 채팅'][+k.slice(-1)];data.file=false;data.fileDone=false;}
    if(k==='rough')tell('개인 채팅의 파일은 집결지가 정해지기 전 초안입니다. 채널의 공유 탭에서 최종본을 찾으세요.');
    if(k==='file')data.file=true;
    if(k==='openCar'){data.fileDone=true;tell('3번 안내문은 완료, 7번 차량은 진행입니다. 대체 차량 회신을 기다리고 있습니다.',true)}
    if(k==='submitForm'){
      if(input.title.replace(/\s/g,'')!=='현장통역일정확인')return tell('제목을 현장 통역 일정 확인으로 적어 주세요. 다른 글자는 지우세요.');
      if(input.day!=='12월 23일')return tell('24일 통역 가능 여부에 대한 답은 23일까지 받아야 합니다.');
      if(input.urgency!=='긴급')return tell('긴급으로 표시한 요청입니다. 긴급도를 다시 보세요.');
      data.form=true;tell('한 번 제출해 한 줄이 추가됐습니다. 주황색은 이 예시에서 긴급인 줄에 정한 색입니다.',true);
    }
    if(k==='highlight')data.plain=!data.plain;
    if(k==='resetForm'){data.form=false;data.plain=false;input.title='';input.day=input.urgency='선택';}
  }

  const site='https://training.example/sites/class';
  const list=site+'/Lists/Requests03';
  const urls=[site, list+'/AllItems.aspx',list+'/DispForm.aspx?ID=2',site+'/Lists/Requests04/AllItems.aspx'];
  const tips=['사이트만 열립니다. Lists 뒤에 목록 이름이 있는 주소를 고르세요.','전체 대장입니다. Requests03이 가상 대장 이름이고 AllItems가 전체 보기입니다.','ID=2는 한 건의 상세 양식입니다. 전체 목록으로 돌아가세요.','04번 대장입니다. 두 자리 번호가 일치하는지 보세요.'];
  const path='M365 실습　›　업무요청 연습';
  function grid(source){
    const key=source?'source':'linkedId',r=rows.find(x=>x.id===data[key]);
    return `<div class="tl-list"><div><div class="tl-listhead"><b>업무요청_03</b><span>모든 항목 · 8건</span></div>
      <div class="tl-rows">${rows.map(x=>act('row'+x.id,x.title,'',data[key]===x.id)).join('')}</div></div>
      <div class="tl-detail">${r?item(r):info('제목을 고르세요','23일 기술자 3명이 22시 이후에 들어갈 수 있는지 확인할 요청입니다.')}
      ${source?jump(1):data.linkedId===2?jump(3):''}</div></div>`;
  }
  function roomLink(){
    const at=panel==='linked',paste=panel==='paste';
    let inner=at?grid(false):panel==='add'?
      `<div class="tl-options">${act('new','새 목록')}${act('existing','기존 목록')}${act('apps','앱')}</div>`:
      panel==='apps'?act('existing','Lists · 기존 목록 추가'):
      paste?`<b>목록 링크 붙여넣기</b><p>이 예시에서는 아래 주소만 사용합니다. 회사 주소나 개인 정보는 쓰지 마세요.</p>
      <div class="tl-url">${esc(urls[1])}</div>${act('paste','예제 주소 붙여넣기')}
      ${field('url','목록 주소','예제 주소를 붙여넣거나 직접 입력')}${go('link','→ 연결')}`:
      panel==='share'?info('파일과 링크','대장은 게시물·공유 옆의 ＋를 통해 탭으로 엽니다.'):
      info('채널의 게시물','옆의 ＋ 탭 추가를 누르세요. 이미 목록 탭이 보이면 그 이름을 누르세요.');
    return task(data.linked?'숙소 요청 두 건 중 늦은 입실 건을 찾으세요.':'아까 복사한 원본을 Teams 채널에 붙여 보세요.')+`
      <div class="tl-box"><b>${path}</b><div class="tl-tabs">
      ${act('posts','게시물','',panel==='posts')}${act('share','공유','',panel==='share')}
      ${data.linked?act('linked','업무요청_03','',at):data.pending?act('existing','제목 없는 목록','',paste):''}
      ${act('add','＋ 탭 추가','',panel==='add')}</div>${inner}</div>`;
  }
  function compare(){
    const same=data.comparison===1;
    const other=same?urls[1]+'?viewid=practice':urls[1].replace('/class/','/test/');
    return task('두 예시를 번갈아 열어 sites 뒤의 사이트와 Lists 뒤의 목록 이름을 살펴보세요.')+`
      <div class="tl-tabs">${act('compare0','다른 대장 살펴보기','',!same)}${act('compare1','같은 대장 살펴보기','',same)}</div>
      <div class="tl-box" aria-live="polite"><b>SharePoint 원본</b><div class="tl-url">${urls[1]}</div>
      <b>Teams 탭에서 SharePoint로 연 주소</b><div class="tl-url">${other}</div>
      ${same?info('같은 대장 · class / Requests03','사이트와 목록 경로가 같습니다. 이 예시에서 물음표 뒤의 viewid는 보기 정보입니다. 원본의 숙소 요청을 아래와 대조합니다.')+item(origin):
      info('다른 대장 · class와 test','목록 이름과 건수가 같아도 사이트가 다릅니다. 이때는 편집을 멈추고 교육용 사이트인 class의 대장을 엽니다.')}
      ${jump(4)}</div>`;
  }
  function viewLab(){
    const current=rows.filter(x=>data.view===2 || x.status!=='완료'&&(data.view===1||x.person==='본인'));
    const summary=group=>group.map(r=>`<div class="tl-entry">${r.id}　${esc(r.title)} <b>${esc(r.status)}</b></div>`).join('');
    return task('두 화면의 건수가 다릅니다. 오른쪽과 같은 기준으로 왼쪽의 보기를 바꾸세요.')+
      `<div class="tl-tabs">${['내 미완료','전체 미완료','모든 항목'].map((a,i)=>act('view'+i,a,'',data.view===i)).join('')}</div>
      <div class="tl-list"><div class="tl-box"><b>SharePoint · A의 화면 · ${current.length}건</b>${summary(current)}</div>
      <div class="tl-box"><b>Teams · 모든 항목 · 8건</b>${summary(rows)}</div></div>`;
  }
  function five(){
    if(page===0)return task('SharePoint 원본에서 숙소라는 말이 든 두 건을 번갈아 눌러 보세요.')+`
      <div class="tl-actions">${act('source','SharePoint 원본','',true)}${act('teams','Teams 채널')}<span>본점 연습용　·　A 03번 / B 04번</span></div>${grid(true)}`;
    if(page===1)return task('주소 네 개를 눌러 각각 어디가 열리는지 알아봅니다. 이 주소는 교재에서만 사용합니다.')+
      `<p>업무요청_03 전체를 보려면 두 번째 주소를 씁니다. 사이트는 class, 목록은 Requests03입니다.</p>
      <div class="tl-options">${urls.map((s,i)=>act('addr'+i,['사이트 첫 화면','03번 대장 전체','03번 대장의 한 건','04번 대장 전체'][i]+' · '+s,'tl-url',data.address===i)).join('')}</div>
      ${data.address>=0?info('주소에서 확인할 부분',tips[data.address]):''}
      <div class="tl-actions">${go('copy','예제 목록 주소 복사')}<span>03번 대장 전체 주소</span>${data.copied?jump(2):''}</div>`;
    return page===2?roomLink():page===3?compare():viewLab();
  }
  function doFive(k){
    if(k==='teams'){enter(2);tell('채널에서 탭 추가를 찾으세요. 원본 주소는 주소 비교에서 다시 살필 수 있습니다.',true);}
    if(k==='source'){data.source=0;tell('전체 8건이 보입니다. 숙소 제목 두 개를 차례로 눌러 보세요.',true);}
    if(k.startsWith('row')){
      const id=+k.slice(-1);data[page===0?'source':'linkedId']=id;
      if(id===5)tell('5번은 후속 인원 객실 1개의 이틀 연장입니다. 이번 세 분의 늦은 입실은 다른 제목에 있습니다.');
      else if(id===2)tell('객실 3개의 늦은 입실은 접수 상태입니다. 22시 이후 입실 가능 여부를 확인해야 합니다.',true);
      else tell('숙소 요청을 제목으로 찾으세요. 20시는 공항 도착 예정 시각입니다.');
    }
    if(k.startsWith('addr'))data.address=+k.slice(-1);
    if(k==='copy'){
      data.address=1;data.copied=true;tell('03번 전체 목록 주소를 교재 안에 복사했습니다. 실제 컴퓨터의 복사 내용은 그대로입니다.',true);
    }
    if(['posts','share','apps','add','linked'].includes(k))panel=k;
    if(k==='add'&&data.pending&&!data.linked){panel='paste';tell('이미 추가한 제목 없는 목록을 다시 열었습니다. 주소 입력을 마치세요.');}
    if(k==='add'&&data.linked){panel='linked';tell('이 채널에는 이미 연결한 대장이 있습니다. 같은 탭은 더 만들지 않습니다.');}
    if(k==='new')tell('새 목록은 비어 있습니다. 여덟 건이 든 기존 목록을 고르세요.');
    if(k==='existing'){panel='paste';data.pending=true;}
    if(k==='paste'){input.url=urls[1];tell('주소가 칸에 들어왔습니다. 03을 확인한 뒤 연결하세요.',true);}
    if(k==='link'){
      if(input.url.trim()!==urls[1])return tell(tips[urls.indexOf(input.url.trim())]||'예제 주소를 다시 확인하세요. 주소 입력칸 위의 예제 주소 붙여넣기를 눌러도 됩니다.');
      panel='linked';data.linked=true;data.pending=false;tell('기존 8건이 보입니다. 새 항목은 만들지 않았습니다.',true);
    }
    if(k.startsWith('compare'))data.comparison=+k.slice(-1);
    if(k.startsWith('view')){
      data.view=+k.slice(-1);
      tell(['A의 미완료 3건입니다. B의 7번은 여기에 안 보입니다.','모든 사람의 미완료 6건입니다. 완료 두 건도 보이게 하세요.','두 쪽 모두 8건입니다. 완료한 3·8번의 상태를 확인하세요.'][data.view],data.view===2);
    }
  }

  function actual(){
    return data.restored?origin:{...origin,person:data.assigned?'짝':'본인',status:data.noted?'진행':origin.status,memo:data.noted?waitMemo:origin.memo};
  }
  function work(){
    const base = actual();
    const status=rows.map(x=>x.id===2?base.status:x.status);
    const counts=['접수','진행','완료'].map(s=>s+' '+status.filter(v=>v===s).length+'건').join(' · ');
    const side= `<div><b>${board()} · 8건</b><p>${counts}</p>${item(base)}</div>`;
    const both=(instruction,html)=>task(instruction)+`<div class="tl-box tl-list">${side}<div class="tl-edit">${html}</div></div>`;
    if(page===0){
      const target=rows.find(x=>x.id===data.target);
      return task('두 사람의 자리를 고르세요. A의 대장에서 숙소 늦은 입실 요청을 찾습니다.')+
        `<div class="tl-actions">${[1,3,5,7,9].map(i=>act('pair'+i,seat(i)+'·'+seat(i+1),'',pair===i)).join('')}</div>
        <div class="tl-list"><div><b>${board()} · ${role(true)} / ${role(false)}</b>
        <div class="tl-rows">${rows.map(r=>act('row'+r.id,r.title,'',r.id===data.target)).join('')}</div></div>
        <div>${target?item(data.target===2?base:target):info('이동 담당 A와 숙소 담당 B','다섯 쌍은 각각 A 번호의 대장을 씁니다. 실제 이름과 예약 정보는 적지 마세요.')}${data.target===2?jump(1):''}</div></div>`;
    }
    if(page===3)return task('B에게 읽기 권한만 있다면 누가 기록을 바꿀 수 있을까요?')+`
      <div class="tl-box">${info('권한','이번에는 B가 숙소에 문의한 뒤 편집 권한이 있는 A에게 결과를 알렸습니다. 앞서 B가 직접 저장한 실습과 비교해 보세요.')}
      <div class="tl-label">버전 기록 · 숙소 늦은 입실 확인</div>
      <div class="tl-list">
        <div class="tl-box">${info('16시 · A가 수정','담당자 A → B. 상태는 접수 그대로입니다.')}</div>
        <div class="tl-box">${info('16시 10분 · A가 수정','상태 접수 → 진행. B가 문의했고 숙소 답변을 기다립니다.')}</div>
      </div>
      ${info('알림 규칙','‘상태가 진행으로 바뀌면 알린다’는 규칙이 있다면 두 번째 변경에만 해당합니다.')}
      ${info('기본 승인','두 객실만 가능하다는 답이 왔습니다. 남은 한 객실을 위해 다른 숙소를 알아봐도 되는지 검토를 요청했습니다.')}
      <div class="tl-actions">${act('approve','승인','',data.decision==='approve')}${act('reject','거부','',data.decision==='reject')}</div>
      <p aria-live="polite">${data.decision==='approve'?'다른 숙소에 문의할 수 있습니다. 방을 예약한 것은 아니므로 숙소의 회신을 확인합니다.':data.decision==='reject'?'다른 숙소를 알아보는 일은 보류합니다. 한 객실이 아직 미정이라는 사실과 거부 사유를 담당자에게 전달합니다.':'승인과 거부를 번갈아 눌러 다음 할 일을 비교하세요. 실제 요청은 전송되지 않습니다.'}</p>
      ${jump(4)}</div>`;
    if(data.restored)return both('복구 완료 · 담당자 A, 접수, 처음 메모입니다.',info('원본 값 확인','같은 제목을 그대로 유지했습니다. 다른 일곱 건의 값도 바뀌지 않았습니다.')+go('reset','다른 조로 다시 연습'));
    if(page===1&&!data.assigned)return both('숙소 늦은 입실 확인 한 건의 담당자만 B로 바꾸세요.',
      `<b>담당자</b><div class="tl-actions">${['A','B'].map(s=>act('owner'+s,role(s==='A'),'',data.assignee===s)).join('')}</div>
      <p>공항 픽업은 A가 계속 맡습니다. 숙소는 상태와 메모를 유지합니다.</p>${go('assign','담당자 저장')}`);
    if(page===1)return both('담당자를 확인한 뒤 B가 다시 열어 봅니다.',
      info('A의 인계','23일 20시 공항 도착입니다. 세 객실 모두 22시 이후 입실할 수 있는지 확인해 주세요.')+go('readB','B가 다시 열기')+
      (data.reopened?info('B의 확인','제가 맡은 것은 늦은 입실입니다. 배차 확인은 A가 계속 맡습니다.')+jump(2):''));
    if(page===2&&!data.noted)return both('B가 문의했습니다. 답을 기다리는 상태와 새 메모를 직접 기록하세요.',
      choice('status','상태',['접수','진행','완료'])+field('memo','처리메모')+
      `<p>원래 글자를 모두 지운 뒤 다음처럼 씁니다.</p><p><b>${waitMemo}</b></p>
      <div class="tl-actions">${act('fillWait','문의 예문 넣기')}${go('save','B가 변경 내용 저장')}${act('undoMemo','메모 되돌리기')}</div>`);
    if(page===2)return both('저장한 값과 건수 확인 · A가 읽을 차례입니다.',
      info('확인할 세 값','B, 진행, 회신 대기입니다. 접수 2건과 진행 4건을 합하면 미완료 6건입니다.')+
      go('readA','A가 다시 열기')+(data.checked?info('기준 8건과 별도인 다음 상황','두 객실만 가능하다는 답이 오면 한 객실은 여전히 미정입니다. 이 가정은 값에 반영하지 않습니다.')+jump(3):''));
    return both('이번 연습에서 바꾼 세 값만 처음처럼 되돌리세요.',
      info('처음 적어 둔 값',role(true)+' · 접수 · '+origin.memo)+
      choice('restoreOwner','담당자',['A','B'])+choice('restoreStatus','상태',['접수','진행','완료'])+
      field('restoreMemo','처리메모')+`<div class="tl-actions">${act('fillOrigin','처음 메모 넣기')}${go('restore','복구한 값 확인')}</div>`);
  }
  function doSix(k){
    if(k==='approve'||k==='reject')data.decision=k;
    if(k.startsWith('pair')){
      const i=+k.slice(-1);
      if(data.assigned&&i!==pair)return tell('진행 중인 대장이 있습니다. 지금 조를 마치거나 처음부터를 누르세요.');
      pair=i;data.target=0;tell(board()+' 대장입니다. '+role(true)+'이 이동 담당, '+role(false)+'이 숙소 담당입니다.',true);
    }
    if(k.startsWith('row')){
      data.target=+k.slice(-1);
      tell(data.target===2?'이 요청은 숙소 세 객실의 늦은 입실 건입니다. 담당자, 상태, 메모를 읽으세요.':
        data.target===1?'공항 픽업은 A에게 그대로 둡니다. 숙소 요청을 다시 찾으세요.':
        data.target===5?'한 객실 이틀 연장은 별도입니다. 늦은 입실을 고르세요.':'대장의 제목에서 숙소 늦은 입실 확인을 찾으세요.',data.target===2);
    }
    if(k==='ownerA'||k==='ownerB')data.assignee=k.slice(-1);
    if(k==='assign'){
      if(data.assignee!=='B')return tell('A는 처음 담당자입니다. 다음 일을 맡을 B를 선택하세요.');
      data.assigned=true;tell('숙소 담당자만 B로 바뀌고 상태는 접수 그대로입니다.',true);
    }
    if(k==='readB'){data.reopened=true;tell('B와 접수를 확인했습니다. 아직 숙소에 문의하기 전입니다.',true);}
    if(k==='undoMemo')input.memo=origin.memo;
    if(k==='fillWait')input.memo=waitMemo;
    if(k==='fillOrigin')input.restoreMemo=origin.memo;
    if(k==='save'){
      if(input.status!=='진행')return tell('문의는 했지만 답을 받지 못했습니다. 진행으로 바꾸세요.');
      if(compact(input.memo)!==compact(waitMemo))return tell('문의한 사실과 회신 대기가 드러나도록 아래의 굵은 예문과 같은 내용으로 적으세요.');
      data.noted=true;tell('접수 한 건을 진행으로 옮겼습니다. 전체는 그대로 8건입니다.',true);
    }
    if(k==='readA'){data.checked=true;tell('접수 2건과 진행 4건이 합쳐서 미완료 6건입니다. 완료는 2건입니다.',true);}
    if(k==='restore'){
      if(input.restoreOwner!=='A')return tell('처음 담당자인 A를 고르세요.');
      if(input.restoreStatus!=='접수')return tell('처음 상태는 접수입니다. 문의하기 전으로 돌립니다.');
      if(compact(input.restoreMemo)!==compact(origin.memo))return tell('처음 적은 객실 3개 문장으로 메모를 돌리세요. 예문과 대조하세요.');
      data.restored=true;tell('이 연습 대장은 접수 3건, 진행 3건, 완료 2건으로 돌아왔습니다.',true);
    }
  }
  const compact=s=>s.replace(/[\s,.，。]/g,'');
  const view = () => n===4?[findChannel,people,words,files,interpreter][page]():n===5?five():work();
  lab.innerHTML=`<div class="tl-top"><div><span>교재 안의 연습 · 회사 전송과 원본 저장 없음</span><h3>${goal}</h3></div>${act('reset','처음부터')}</div>
    <div class="tl-nav" role="group" aria-label="가상 실습에서 시작할 곳"></div>
    <div class="tl-note"></div><div class="tl-feedback" role="status" aria-live="polite"></div><div class="tl-body" tabindex="-1"></div>`;
  const body=lab.querySelector('.tl-body'), feedback=lab.querySelector('.tl-feedback');
  function draw(){
    lab.querySelector('.tl-nav').innerHTML=stops.map((s,i)=>act('jump-'+i,(i+1)+' '+s,'',page===i)).join('');
    const gotoHint=data.loaded.size?'중간 합류로 준비한 예시 · '+[...data.loaded].join(', '):'위에서 시작할 곳을 고르세요. 나중 단계에서는 필요한 예시를 불러옵니다.';
    lab.querySelector('.tl-note').textContent=gotoHint+'　새로고침하면 처음으로 돌아갑니다.';
    body.innerHTML=view();
    feedback.textContent=note;
    feedback.className='tl-feedback '+tone;
  }
  lab.addEventListener('input',event=>{
    const field=event.target.dataset.tlText;
    if(field){
      input[field]=event.target.value;
      if(note){
        note=tone='';
        feedback.textContent='';
        feedback.className='tl-feedback';
      }
    }
  });
  lab.addEventListener('click',event=>{
    const key=event.target.closest('button[data-tl]')?.dataset.tl;
    if(!key)return;
    note=tone='';
    if(key==='reset')reset();
    else if(key.startsWith('jump-'))enter(+key.slice(-1));
    else (n===4?doFour:n===5?doFive:doSix)(key);
    draw();
    const next = lab.querySelector(`button[data-tl="${key}"]`) || body;
    next.focus({preventScroll:true});
    if(key==='samplePost'||key==='fillWait'||key==='fillOrigin'){
      next.closest('.tl-editor,.tl-edit')?.scrollIntoView({block:'center'});return;
    }
    if(key==='reply'||key==='newPost'){
      const writer=lab.querySelector('.tl-editor input');writer.focus({preventScroll:true});writer.scrollIntoView({block:'center'});return;
    }
    if(key==='highlight'||key==='approve'||key==='reject')return;
    const cue=note?feedback:lab.querySelector('.tl-task')||body;
    cue.scrollIntoView?.({block:'nearest',inline:'nearest'});
  });
  reset();
  const lessonStep=activity===undefined?1:activity+1+(activity>=4?1:0);
  const start={4:[0,1,0,1,2,2,3,0],5:[0,0,0,2,3,3,4,2],6:[0,0,0,1,2,2,3,4]}[n][lessonStep-1];
  if(start)enter(start);
  draw();
};
