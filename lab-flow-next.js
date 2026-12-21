// Only the supplied fictional lesson records are read. This exercise never contacts Microsoft.
window.makeFlowLab = (root, lesson, rows, activity) => {
  const session = Number(lesson)
  const escape = text => String(text).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]))
  const examples = rows.map(row => ({
    id: row.id, title: escape(row.title), status: escape(row.status), urgency: escape(row.urgency),
    category: escape(row.category), memo: escape(row.memo), due: escape(row.date).slice(5).replace('-', '/')
  }))
  const find = id => examples.find(item => Number(item.id) === id)
  const tests = {
    A: { ...find(1), title: '시험A ' + find(1).title, status: '접수' },
    B: { ...find(2), title: '시험B ' + find(2).title, status: '접수' }
  }
  const handoff = {
    1: '12월 22일은 회신 확인 기한입니다. 다음 날 김해공항 20시 도착에 맞춰 3명을 태울 차량이 확정됐는지 살펴봅니다.',
    2: '22시 이후에도 객실 3개에 들어갈 수 있는지는 숙소 회신으로 확인합니다. 문구가 없어도 입실 확인은 남습니다.',
    3: '동문으로 고친 안내문은 수신 확인까지 마쳤습니다. 이 조건은 완료 상태를 따로 제외하지 않습니다.',
    4: '무전기 3대와 충전기를 포함한 견적을 요청한 단계입니다. 견적 요청, 발주, 입고는 각각 따로 확인합니다.',
    5: '후속 인원용 객실 1개의 이틀 연장입니다. 먼저 도착하는 기술자 3명의 늦은 입실과 구분하세요.',
    6: '현장과 본점 일정표의 방문일을 대조하는 중입니다. 서로 다른 날짜가 있다면 어느 날짜가 확정인지 확인해야 합니다.',
    7: '12월 24일 7시에 숙소를 출발해 현장 동문으로 갈 차량의 회신이 남았습니다. 전날 공항 픽업과 별도 요청이고, 동문 안내를 받았어도 차량을 따로 확인해야 합니다.',
    8: '조끼 3벌을 대조하고 인수했습니다. 무전기 3대의 견적까지 끝난 것은 아닙니다.'
  }
  const stages = ['8건 예상', '흐름 구성', '두 건 시험', '기록과 종료']
  const cases = [
    {
      name:'기록 없음', evidence:'3월 10일 11시 40분 · 기준 ID 1의 메모를 편집했지만 실행이 없습니다.',
      question:'어느 카드부터 확인할까요?',
      choices:['시작 카드가 새 항목만 감지하는지 확인','즉시 같은 요청을 새로 두 번 저장','조건을 항상 참으로 바꾸기'],
      correct:0,answer:'새로 만들 때만 시작합니다. 기존 요청 수정은 이번 설계에서 실행이 없습니다. 새 항목을 저장했는데도 없다면 흐름 상태와 연결된 목록을 대조합니다.'
    },
    {
      name:'제목 오류', evidence:'시험A · 실행 성공 · 첫 카드의 제목은 시험A 공항 픽업 차량 변경 · 출력은 긴급 확인 | 제목',
      question:'매번 같은 출력이 나올 때 고칠 곳은?',
      choices:['배차를 완료로 표시','제목을 더 길게 변경','작성 입력 끝의 글자를 번개에서 가져온 제목으로 교체'],
      correct:2,answer:'작성의 마지막 글자가 고정되어 있습니다. 번개에서 제목을 넣으면 긴급 확인 | 시험A 공항 픽업 차량 변경으로 바뀝니다.'
    },
    {
      name:'조건 오류', evidence:'시험A · 긴급도 Value는 긴급 · 실행 성공 · 조건은 긴급도 Id와 긴급 비교 · 작성 건너뜀',
      question:'틀린 값을 찾아보세요.',
      choices:['오른쪽 긴급을 일반으로','왼쪽 Id를 긴급도 Value로','작성 위치를 조건 바깥으로'],
      correct:1,answer:'Id는 번호이고 비교할 값은 글자입니다. 왼쪽이 긴급도 Value이면 시험A는 참으로 갑니다.'
    },
    {
      name:'권한과 위치',evidence:'권한 사례는 조회 실패 403, 위치 사례는 목록을 찾을 수 없음 404입니다.',
      question:'두 경우에 확인할 순서는?',
      choices:['403은 내 접근 권한과 조직 정책, 404는 사이트와 목록 위치','403은 항목 이름, 404는 메일 수신자','두 경우 모두 다른 직원 계정으로 접속'],
      correct:0,answer:'열 수 있는 계정인지와 대상이 있는 위치를 각각 점검합니다. 코드만으로 원인을 확정하거나 권한을 변경하지 않습니다.'
    },
    {
      name: '연결 실패', evidence: '공항 픽업 변경 건 조회 · 첫 실패 단계는 SharePoint 연결 / 401',
      question: '어디부터 확인할까요?',
      choices: ['목록에 같은 건을 다시 등록', '연결 계정과 인증 상태 확인', '작성에 넣은 문구 바꾸기'],
      correct: 1, answer: '401이면 로그인 정보가 만료됐을 수 있습니다. 내 연결의 계정과 상태를 먼저 확인하고, 다른 사람의 연결은 담당자에게 확인합니다.'
    },
    {
      name: '두 번 실행', evidence: '공항 픽업 변경 · 같은 목록의 ID 12가 오전 10시 5분, 10시 8분에 각각 실행',
      question: '같은 픽업 건에 기록이 두 개입니다. 무엇부터 확인할까요?',
      choices: ['두 실행의 트리거, 다른 흐름과 다시 제출 여부 확인', '제목이 같은 항목 모두 삭제', '새 항목을 두 번 등록했다고 확정'],
      correct: 0, answer: '목록과 ID가 같으므로 같은 항목입니다. 두 번 실행됐어도 실제 차량이 두 대 배정됐다는 뜻은 아닙니다. 수정 감지와 흐름 중복, 다시 제출 여부를 조사합니다.'
    },
    {
      name: '다시 제출', evidence: '픽업 시각 변경 시험 메일 · 본인에게 발송 성공 → 다음 작업 실패',
      question: '처음부터 다시 실행하기 전에 무엇을 볼까요?',
      choices: ['받는 사람을 늘린다', '바로 두 번 실행한다', '끝난 작업과 중복 발송 위험을 확인한다'],
      correct: 2, answer: '다시 제출하면 앞에서 끝난 발송도 반복될 수 있습니다. 끝난 단계와 실패한 단계부터 구분합니다. 우리 연습 흐름에는 발송 작업이 없습니다.'
    },
    {
      name: '인수인계', evidence: '현장 동문 집결 안내 수신 확인 · 24일 7시 숙소 출발 대체 차량 회신 대기',
      question: '가상 프로젝트 ‘바다 07’의 인계 메모로 적절한 내용은?',
      choices: ['안내를 받았으니 차량도 확정', '동문 안내 완료, 출근 차량 배정은 추가 확인', '공항 픽업 기록으로 출근 차량까지 확인 완료'],
      correct: 1, answer: '집결지 안내와 출근 차량은 각각 확인할 일입니다. 23일 공항에서 숙소로 가는 건과 24일 7시 숙소에서 현장 동문으로 출발하는 건도 구분합니다.'
    }
  ]
  const lab = document.createElement('section')
  lab.className = 'flowlab'
  lab.setAttribute('aria-label', '바다 07 이동과 숙소 요청 자동화 가상 실습')
  root.replaceChildren(lab)

  // All inputs and identity choices are fictional. Keep drafts in this instance only.
  let state
  const flow = '긴급확인_03', team = 'M365 실습', ledger = '자동화연습_03'
  const menus = ['시작','연결','조건','작성','검산']
  const button = (label, action, props = '') =>
    `<button type="button" data-fl="${action}" ${props}>${label}</button>`
  const primary = (label, action) => button(label, action, 'class="fl-main"')
  const selected = yes => `aria-pressed="${yes}"`
  const choose = (name,label,all) => `<label>${label}<select data-field="${name}"><option value="">선택하세요</option>${all.map(option=>`<option${state.values[name]===option?' selected':''}>${option}</option>`).join('')}</select></label>`
  const type = (name,label,hint) => `<label>${label}<input data-field="${name}" type="text" value="${escape(state.values[name]||'')}" autocomplete="off" maxlength="75" placeholder="${escape(hint)}"></label>`
  const field = key => `[data-field="${key}"]`
  const initial = () => ({
    stage:session===7?0:1, lesson7:0, part:0, values:{}, configured:false, on:false,
    index:0, guesses:{}, runs:[], selected:null, edits:0, editKey:'', picker:'', menu:'',
    activeCase:0, answers:{}, message:'', error:false, checkpoint:'', supplied:''
  })
  const model = [
    {source:'업무요청_03',location:team,list:ledger},
    {baseTitle:find(1).title,baseStatus:'진행',baseUrgency:'긴급'},
    {id:'1'},
    {name:flow,trigger:'항목이 만들어진 경우'},
    {user:'본인 · 03번 업무 계정',site:team,target:ledger},
    {left:'긴급도 Value',operator:'다음과 같음',right:'긴급'},
    {branch:'참',operation:'작성',prefix:'긴급 확인 | ',token:'제목'}
  ]
  // Each checkpoint restores its own practice copy and the completed fields before it.
  const work = [
    ['예상',0,0,0], ['원본 규칙 확인',0,1,0],['빈 목록 확인',0,2,1],['기준 등록',0,3,1],['ID 확인',0,4,2],
    ...menus.map((name,i)=>[name,1,i,i+3]),['시험 A·B',2,0,7],['지난주 기록',3,0,7]
  ]
  function simulate(key) {
    if (!state.on || !tests[key] || state.runs.some(run => run.key === key)) return
    const item=tests[key], match=item.urgency==='긴급', first=!state.runs.length
    // Fictional classroom times, independent of the computer clock.
    state.runs.push({
      key,id:state.runs.length+2,title:item.title,urgency:item.urgency,memo:item.memo,match,
      saved:first?'11:32:00':'11:36:00',started:first?'11:32:08':'11:36:11',duration:first?'3초':'2초',
      output:match?'긴급 확인 | '+item.title:''
    })
    state.selected=key
  }
  function resume(i) {
    const [label,stage,part,done]=work[i]
    state=initial()
    state.stage=stage
    state.lesson7=stage===0?part:5
    state.part=stage===1?part:0
    if(i>1)state.readRule=true
    if(i>2)state.newRule=true
    for(let j=0;j<done;j++)Object.assign(state.values,model[j])
    state.condition=done>=6
    if(i>4)state.showId=true
    if(i>9)state.on=state.configured=true
    if(i===11){simulate('A');simulate('B');state.selected='A'}
    if(i>1)state.supplied=i===11?'지난주 실행 두 건이 예시로 제공됩니다.':i===5?'7회차의 기준 한 건을 예시로 준비했습니다.':'‘'+label+'’ 앞까지 예시로 채웠습니다. 직접 한 단계와 구분하세요.'
    if(i<=1)announce('첫 화면부터 직접 해 보세요.')
  }
  function initialize(){
    if(session===7)state=initial()
    else resume(session===8?5:11)
  }
  function header() {
    const status=state.on?'켜짐':state.configured?'꺼짐':'준비 중'
    return `<div class="fl-head"><div><strong>가상 연습 · 03번</strong><span class="fl-state" data-on="${state.on}">${flow} · ${status}</span></div>
      ${button('중간부터 / 다시 시작','resume','class="fl-reset"')}</div>
      <p class="fl-caption">교재 안의 모형입니다. 예제 값만 사용하세요. 실제 계정에 저장하거나 전송하지 않습니다. 교재를 새로고침하면 초기화됩니다.</p>
      ${state.supplied?`<small>${state.supplied}</small>`:''}
      ${state.menu==='resume'?`<div class="fl-panel"><b>다시 시작할 지점</b><p>아래에서 한 곳을 고른 다음 다시 시작을 눌러야 연습이 바뀝니다. 입력한 내용을 유지하려면 취소를 누르세요.</p>
      <div class="fl-picks">${work.map(([name],i)=>button((i<5?'7회 ':i<11?'8회 ':'9회 ')+name,'join-'+i,selected(state.checkpoint===i))).join('')}</div>
      ${state.checkpoint!==''?primary(work[state.checkpoint][0]+'부터 다시 시작','apply'):''} ${button('취소 · 현재 연습 유지','keep')}</div>`:''}
      <div class="fl-nav" role="group" aria-label="실습 단계">
        ${stages.map((label,i)=>button(`<span>${i+1}</span>${label}`,'stage-'+i,selected(i===state.stage))).join('')}
      </div>`
  }
  const panel=(name,contents,actions)=>`<div class="fl-panel"><h4>${name}</h4>${contents}<div class="fl-bottom">${actions}</div></div>`
  function rule(source) {
    const active=source?'readRule':'newRule',name=source?'업무요청_03':ledger
    return `<b>${team}　›　${name}　·　${source?'원본 8건':'모든 항목 0건'}</b>
      <div class="fl-picks">${button('자동화 ▾','ruleMenu')}${state.menu==='rule'?button('규칙','rules'):''}</div>
      ${state[active]?'<div class="fl-sample"><b>규칙</b>켜진 알림 규칙 없음 · 이 모형의 연습값입니다.</div>':'<p>자동화 → 규칙을 열어 저장 시 알림이 전송될 가능성이 있는지 봅니다. 실제 화면에서 확인할 수 없다면 교재로 연습합니다.</p>'}`
  }
  const itemFields=(key,item)=>`<p>다음 세 칸을 직접 채우세요. 제목은 띄어쓰기까지 확인합니다.</p>
    <div class="fl-sample"><strong>${item.title}</strong>${item.status} · ${item.urgency} · ${item.memo}</div>
    <div class="fl-fields">${type(key+'Title','제목','위의 제목을 입력')}${choose(key+'Status','상태',['접수','진행','완료'])}${choose(key+'Urgency','긴급도',['일반','긴급'])}</div>`
  function prep(){
    const n=state.lesson7
    const tabs=['분류','구조 복사','새 목록 확인','한 건 등록','ID 확인','예상표']
    const head=`<div class="fl-strip">${tabs.map((t,i)=>`<span ${i===n?'aria-current="step"':''}>${i+1} ${t}</span>`).join('')}</div>`
    if(n===0)return head+preflight()
    if(n===1)return head+panel('원본은 그대로 두고 구조 복사',rule(true)+
      (state.readRule?`<div class="fl-picks">${button('새로 만들기 → 목록','newList')}</div>
        ${state.menu==='list'?`<div class="fl-picks">${button('빈 목록','blank')}${button('기존 목록에서','copy')}</div>`:''}
        ${state.menu==='copy'?`<p>원본은 업무요청_03입니다. 새 이름은 자동화연습_03으로 입력하세요. 밑줄은 Shift와 빼기 키를 함께 누릅니다.</p><div class="fl-fields">${choose('source','복사할 원본',['업무요청_04','업무요청_03'])}${type('list','새 목록 이름',ledger)}${choose('location','저장 위치',['내 목록',team])}</div>`:''}`:''),state.menu==='copy'?primary('만들기','make'):'규칙 확인 후 새로 만들기를 누릅니다.')
    if(n===2)return head+panel('새로 만든 빈 표 점검',rule(false)+`<div class="fl-picks"><b>제목</b>　상태　긴급도　담당자　마감일　구분　처리메모</div><p>표의 칸만 옮겨 왔습니다. 원본 여덟 줄은 그대로 있습니다.</p>`,primary('＋ 새 항목 추가','newBase'))
    if(n===3)return head+panel(ledger+' · 새 항목',itemFields('base',find(1)),primary('기준 1건 저장','base'))
    if(n===4)return head+panel('기준 한 건의 ID 찾기',`<p>표에서 ID를 표시하세요. ID는 저장할 때 자동으로 붙는 번호입니다.</p><div class="fl-entry"><b>${state.showId?'ID 1　':''}${find(1).title}</b>진행 · 긴급 ${button('＋ 열 추가','fields')}</div>
      ${state.menu==='fields'?button('열 표시/숨기기','show'):''}
      ${state.menu==='show'?`<div class="fl-picks">${button('ID','id',selected(state.marked))}${button('적용','applyId')}</div>`:''}
      ${state.showId?type('id','표에 표시된 ID','숫자 한 자리'):''}`,primary('ID 확인','idCheck'))
    return head+panel('기준 한 건 등록 완료',`<div class="fl-sample"><strong>${ledger} · ID 1 · ${find(1).title}</strong>이 모형의 기준 ID는 1입니다. 실제 목록의 ID는 다를 수 있습니다.</div>
      <p>종이에 시험A 긴급, 시험B 일반을 씁니다. 아직 저장하지 않습니다. 흐름을 켠 뒤 두 건을 넣으면 몇 번 시작할까요?</p>
      <div class="fl-picks">${[1,2,3].map(x=>button(x+'회','plan-'+x,selected(state.plan===x))).join('')}</div>`,
      button('8건 다시 살펴보기','again')+(state.plan===2?primary('8회차 흐름 구성 미리 보기','stage-1'):''))
  }
  function tokens(slot,options){
    return `<div class="fl-picks">${button('⚡ 동적 콘텐츠','picker-'+slot)}
      ${state.values[slot]?`<b class="fl-token">${escape(state.values[slot])}</b>`:'<span>선택한 값 없음</span>'}</div>
      ${state.picker===slot?`<div class="fl-sample"><b>SharePoint · 항목이 만들어진 경우</b><div class="fl-picks">${options.map((x,i)=>button(x,'pick-'+slot+'-'+i)).join('')}</div></div>`:''}`
  }
  const fields={left:['상태 Value','긴급도 Id','긴급도 Value'],token:['ID','제목','긴급도 Value']}
  function setup(){
    const v=state.values,i=state.part
    const head=`<div class="fl-strip">${menus.map((name,k)=>`<span ${i===k?'aria-current="step"':''}>${k+1} ${name}</span>`).join('')}</div>`
    const prev=i>0?button('‹ 이전 설정','back'):''
    if(state.configured)return summary(true)
    if(i===0)return head+panel('자동화된 클라우드 흐름',`
      <p>새 요청이 한 건 생길 때만 시작합니다. 이름에는 긴급확인_03을 입력합니다. 03은 이 모형의 자리 번호입니다.</p>
      ${type('name','흐름 이름',flow)}
      ${choose('trigger','SharePoint · 시작할 때를 정하는 트리거',['파일이 만들어진 경우','항목이 만들어진 경우','항목을 만들거나 수정한 경우'])}`,primary('만들기','forward'))
    if(i===1)return head+panel('항목이 만들어진 경우 · 매개 변수',`
      <p>본인 03번 업무 계정으로 M365 실습 사이트의 자동화연습_03을 연결합니다. 암호를 입력하지 마세요.</p>
      ${choose('user','연결 계정',['개인 계정',model[4].user,'다른 조 업무 계정'])}
      ${v.user===model[4].user?choose('site','사이트 주소',[team,'다른 팀 사이트']):''}
      ${v.site===team&&v.user===model[4].user?choose('target','목록 이름',['업무요청_03',ledger,'자동화연습_04']):''}
      <div class="fl-sample"><b>연결 확인</b> ${v.target===ledger?'M365 실습 → 자동화연습_03 · 기준 1건 · 03번':'아직 연결되지 않았습니다. 경고가 남으면 계정부터 확인하세요.'}</div>`,prev+primary('연결 확인 후 조건으로','forward'))
    if(i===2)return head+panel('조건 · 두 값을 비교하기',`<p>먼저 번개에서 이번 요청의 긴급도 글자를 고르세요. 가운데는 다음과 같음, 오른쪽은 긴급 두 글자입니다.</p>
      ${button('＋ 작업 추가 → 조건','condition')}
      ${state.condition?`<div class="fl-sub"><b>왼쪽 · 요청에서 가져올 값</b>${tokens('left',fields.left)}
        <div class="fl-fields">${choose('operator','가운데 · 비교 방식',['다음과 같음','다음과 같지 않음'])}${type('right','오른쪽 · 직접 입력','긴급')}</div></div>`:''}`,prev+(state.condition?primary('조건 확인 후 작성으로','forward'):''))
    if(i===3)return head+panel('작성 · 참일 때만 한 줄 만들기',`<p>조건 안의 +를 눌러 위치를 먼저 고릅니다. 메일이나 채널 글은 전송하지 않습니다.</p>
      <div class="fl-branches">${['참','거짓','조건 바깥'].map((t,k)=>button('+ '+t,'branch-'+k,selected(v.branch===t))).join('')}</div>
      ${v.branch==='참'?`<div class="fl-sub">${choose('operation','작업 추가 · 데이터 작업',['작성','메일 보내기','항목 업데이트'])}
      ${v.operation==='작성'?`<p>입력 칸에 ‘긴급 확인 | ’를 적고 번개를 눌러 이번 행의 제목을 붙입니다. 세로줄은 보통 Shift와 역슬래시 키를 함께 누릅니다.</p>
       ${type('prefix','입력 · 고정할 문구','긴급 확인 | ')} ${button('세로줄과 공백 넣기','bar')} ${tokens('token',fields.token)}
      <small>띄어쓰기 포함 · 세로줄 뒤 마지막 공백은 모형에서 보충합니다.</small>`:''}</div>`:''}`,prev+(v.operation==='작성'&&v.branch==='참'?primary('완성 모습 확인','forward'):''))
    return head+summary(false)
  }
  function summary(saved){
    const v=state.values
    return panel(flow+' · '+(saved?'설정 확인':'저장 전 미리 보기'),`
      <div class="fl-chain fl-results">
      <div class="fl-step"><strong>시작</strong><span><b>SharePoint · 항목이 만들어진 경우</b>${v.user} · ${team} → ${ledger}</span></div>
      <div class="fl-step"><strong>조건</strong><span><b><span class="fl-token">긴급도 Value</span> 다음과 같음　긴급</b>왼쪽은 가져온 값, 오른쪽은 직접 쓴 두 글자입니다.</span></div>
      <div class="fl-step"><strong>참</strong><span><b>작성 · 긴급 확인 | <span class="fl-token">제목</span></b>예상 출력　긴급 확인 | 시험A 공항 픽업 차량 변경</span></div>
      <div class="fl-step"><strong>거짓</strong><span>작업 0개 · 일반 요청은 작성을 건너뜁니다.</span></div></div>`,
      saved?primary('두 건 시험 열기','stage-2'):button('‹ 이전 설정','back')+primary('가상 흐름 저장하고 켜기','activate'))
  }
  function runRows(){
    return `<div class="fl-picks" role="group" aria-label="실행 기록 고르기">
      ${state.runs.slice().reverse().map(run=>button(`시험${run.key} · ID ${run.id} · 성공<small>저장 ${run.saved}</small><b>시작 ${run.started} · 걸린 시간 ${run.duration}</b>`,'open-'+run.key,selected(state.selected===run.key))).join('')}
    </div>`
  }
  function draft(){
    const key=state.editKey
    if(!key)return ''
    return panel(ledger+' · 새 항목',itemFields(key,tests[key]),button('취소','cancelEntry')+primary('시험'+key+' 한 번 저장','save-'+key))
  }
  function checkSelections(){
    const v=state.values
    if(state.stage===1&&state.part===1) {
      if(v.user&&v.user!==model[4].user)announce('이 모형에서는 03번 본인 업무 계정으로 연결합니다. 개인 계정과 다른 조 계정을 선택하지 마세요.',true)
      else if(v.site&&v.site!==team)announce('연습 목록이 있는 M365 실습 사이트인지 확인합니다.',true)
      else if(v.target&&v.target!==ledger)announce('원본이나 다른 조를 고르셨습니다. 이름이 자동화연습으로 시작하고 내 번호 03으로 끝나야 합니다.',true)
    }
    if(v.operation&&v.operation!=='작성'&&state.part===3)announce('전송하거나 대장을 변경할 필요가 없습니다. 데이터 작업의 작성을 고르세요.',true)
  }
  const correction={
    source:'업무요청_03의 구조만 복사합니다. 다른 조 번호를 골랐습니다.',
    location:'내 목록에서는 팀과 같은 사이트를 쓸 수 없습니다. M365 실습을 고르세요.',
    list:'원본과 다른 이름인 자동화연습_03으로 씁니다. 밑줄과 자리 번호를 확인하세요.',
    id:'이 모형에서는 ID 1입니다. 실제 목록에서 보이는 번호는 다를 수 있습니다.',
    name:'흐름 이름은 긴급확인_03입니다. 연습 목록 이름과 다릅니다.',
    trigger:'수정이나 파일 생성은 제외합니다. SharePoint에서 항목이 만들어진 경우를 고르세요.',
    user:'본인 03번 업무 계정을 선택하세요.',
    site:'기준 한 건을 저장한 M365 실습을 고르세요.',
    target:'원본은 업무요청_03입니다. 시험할 자동화연습_03을 골라 주세요.',
    left:'Id는 번호입니다. 번개에서 긴급도 Value를 골라 글자를 가져오세요.',
    operator:'왼쪽 값과 오른쪽 값이 같은 경우에만 참이 되도록 다음과 같음을 고르세요.',
    right:'오른쪽은 따옴표나 양쪽 공백 없이 긴급 두 글자입니다.',
    branch:'참 영역 안에서만 작성하세요. 조건 바깥이면 일반 요청에서도 문구가 생깁니다.',
    operation:'데이터 작업의 작성만 사용합니다.',
    prefix:'긴급 확인 다음에 공백 한 칸과 세로줄을 넣으세요. 제목은 직접 쓰지 않습니다.',
    token:'번개에서 제목을 선택하면 요청마다 다른 이름이 붙습니다.'
  }
  function valid(obj){
    for(const [k,correct] of Object.entries(obj)) {
      if(state.values[k]!==correct){
        announce(correction[k]||'항목의 '+({Title:'제목',Status:'상태',Urgency:'긴급도'}[k.replace(/^(base|A|B)/,'')])+'을 확인하세요. ‘'+correct+'’로 고치면 됩니다.',true)
        return false
      }
    }
    return true
  }
  function checkItem(key,row){
    return valid({[key+'Title']:row.title,[key+'Status']:row.status,[key+'Urgency']:row.urgency})
  }

  function preflight() {
    const row = examples[state.index]
    const response = state.guesses[state.index]
    const match = row.urgency === '긴급'
    const answered = Object.keys(state.guesses).length
    const count = examples.filter(item => item.urgency === '긴급').length
    const right = examples.filter((item, i) => state.guesses[i] === (item.urgency === '긴급')).length
    return `<h4>새로 들어왔다고 가정하면?</h4>
      <p>이동·숙소·현장·조달 요청을 한 건씩 읽어 보세요. 긴급도에 따라 문구를 만든 뒤에도 사람이 확인할 일은 무엇일까요?</p>
      <div class="fl-pages" role="group" aria-label="예제 요청 선택">
        ${examples.map((_, i) => {
          const done = typeof state.guesses[i] === 'boolean'
          return button(String(i + 1), 'example-' + i, `${selected(i === state.index)} data-done="${done}" aria-label="${i + 1}번 요청${done ? ', 답변함' : ''}"`)
        }).join('')}
      </div>
      <div class="fl-sample">
        <p class="fl-caption">${state.index + 1} / ${examples.length}건　·　${row.category}　·　마감 ${row.due}</p>
        <strong>${row.title}</strong><p>${row.memo}</p>
        <p>상태 ${row.status}　·　긴급도 ${row.urgency}</p>
      </div>
      <div class="fl-picks">
        ${button('문구 작성', 'guess-yes', selected(response === true))}
        ${button('작성 건너뜀', 'guess-no', selected(response === false))}
      </div>
      ${response === undefined ? '' : `<p class="fl-note" data-alert="${response !== match}">${response === match ? '맞았습니다.' : '다시 보세요.'} ${match ? '긴급이라 문구를 만듭니다.' : '일반이라 작성만 건너뜁니다.'} ${handoff[row.id]}</p>`}
      <div class="fl-bottom">
        <p>${answered === examples.length ? `${right}건 정답 · 긴급 ${count}건, 일반 ${examples.length - count}건` : `${answered}건 확인 · 정답 ${right}건`}</p>
        ${answered < examples.length ? button('다음 요청', 'next') : ''}
        ${primary('목록 구조 복사하기', 'prep')}
      </div>`
  }
  function metrics() {
    return `<div class="fl-metrics">
      <span>목록 <b>${state.runs.length + 1}건</b></span>
      <span>실행 <b>${state.runs.length}회</b></span>
      <span>작성 <b>${state.runs.filter(run => run.match).length}회</b></span>
      <span>외부 전송 <b>0건</b></span>
    </div>`
  }
  function trial() {
    return `<h4>자동화연습_03에 두 건 추가하기</h4>
      ${state.on?draft():''}
      <p>배차와 숙소는 각각 한 번씩만 시험 저장됩니다. 기존 픽업 메모 수정과 새 요청 저장의 차이를 확인하세요.</p>
      <div class="fl-list">
        <div class="fl-entry">
          <div><small>기준 · ID 1 · ${find(1).status} · ${find(1).urgency}</small><strong>${find(1).title}</strong>
            <small>${find(1).memo}${state.edits ? ' · 3명 탑승 재확인 중' : ''}</small>
            <small>흐름을 켜기 전 저장${state.edits ? ' · 메모 수정 ' + state.edits + '회' : ''}</small></div>
          ${button('메모 수정', 'edit', state.on ? '' : 'disabled')}
        </div>
        ${Object.entries(tests).map(([key, item]) => {
          const done = state.runs.find(run => run.key === key)
          return `<div class="fl-entry"><div><small>${done ? 'ID ' + done.id + ' · 저장 ' + done.saved : '입력 전'} · ${item.category} · ${item.status} · ${item.urgency} · 마감 ${item.due}</small>
            <strong>${item.title}</strong><small>${item.memo}</small></div>
            ${done ? button(key + ' 기록 보기', 'open-' + key) : button('+ 시험' + key + ' 입력', 'enter-' + key, state.on ? 'class="fl-main"' : 'disabled')}
          </div>`
        }).join('')}
      </div>
      ${metrics()}
      <div class="fl-bottom">
        <p>${!state.on ? '흐름이 꺼졌습니다. 처음부터 다시 진행할 수 있습니다.' : state.runs.length < 2 ? '기존 건은 수정해도 새 실행이 없습니다.' : 'A와 B의 조건 결과를 비교하세요.'}</p>
        ${primary('기록과 종료', 'stage-3')}
      </div>`
  }
  function detail() {
    const active = state.runs.find(run => run.key === state.selected)
    if (!active) return `<p class="fl-note">아직 실행 기록이 없습니다. 기준 1건은 흐름을 켜기 전에 저장했습니다.</p>`
    return `<p class="fl-caption">3월 10일 · 가상의 한국 시각 · 최근 실행부터 표시합니다. ID와 제목을 맞춰 보세요.</p>${runRows()}
    <p><b>시험${active.key} · 실행 성공</b>　저장 ${active.saved} → 시작 ${active.started} · 소요 시간 ${active.duration}</p>
    <div class="fl-chain fl-results">
      <div class="fl-step"><strong>시작</strong><span>새 항목 · ID ${active.id}<b>${active.title}</b>${active.memo}</span></div>
      <div class="fl-step"><strong>판단</strong><span>${active.urgency}은 ‘긴급’과 같나요?<b>${active.match ? '참 · 맞습니다' : '거짓 · 다릅니다'}</b></span></div>
      <div class="fl-step"><strong>작성</strong><span>${active.match ? '성공 · 출력 한 줄' : '건너뜀 · 정상'}<b>${active.output || '참일 때만 작성하므로 출력이 없습니다.'}</b></span></div>
    </div>
    <p class="fl-note"><b>사람이 확인할 일</b>　${handoff[tests[active.key].id]}</p>`
  }
  function diagnose() {
    const active = cases[state.activeCase]
    const answer = state.answers[state.activeCase]
    return `<div class="fl-diagnosis">
      <h4>픽업 요청의 실행 오류와 인수인계 연습</h4>
      <p>위 실행 횟수와 별개인 가상 사례입니다. 대응을 골라 보세요.</p>
      <div class="fl-picks" role="group" aria-label="문제 상황 선택">
        ${cases.map((c, i) => button(c.name + (state.answers[i] === c.correct ? ' ✓' : ''), 'case-' + i, selected(state.activeCase === i))).join('')}
      </div>
      <div class="fl-sample"><small>${active.evidence}</small><strong>${active.question}</strong></div>
      <div class="fl-replies">
        ${active.choices.map((name, i) => button(name, 'answer-' + i, selected(answer === i))).join('')}
      </div>
      ${answer === undefined ? '' : `<p class="fl-note" data-alert="${answer !== active.correct}">${answer === active.correct ? '맞았습니다.' : '한 번 더 생각해 보세요.'} ${active.answer}</p>`}
    </div>`
  }
  // A separate attempt lets the learner check transfer without changing either test run.
  function challenge(){
    const compare=session===9
    const prompt=compare
      ? '실습표에서 따로 떼어 놓은 기록입니다. ID 28번 긴급 요청의 실행 시작 시각과 걸린 시간을 적고 예상과 다른 곳을 찾으세요.'
      : '별도 연습 목록에 ‘현장 통역 일정 확인’을 긴급으로 새로 한 번 저장했습니다. 그 뒤 메모를 한 번 고쳤습니다. 시작 횟수, 작성 횟수와 출력 한 줄을 적으세요.'
    const contents=compare
      ? `<div class="fl-sample"><strong>11시 40분 저장 · ID 28 · 긴급</strong>11시 44분 03초 시작 · 2초 · ID 29 · 성공 · 일반 · 작성 건너뜀<br>
        11시 40분 12초 시작 · 4초 · ID 28 · 성공 · 긴급 · 출력 ‘긴급 확인 | 제목’</div>
        <div class="fl-fields">${type('started','시작 시각','시:분:초')}${type('duration','걸린 시간','숫자만 입력 · 초')}</div>
        ${choose('fault','가장 먼저 다시 볼 곳',['실행 순서','작성의 입력','시험B의 담당자'])}`
      : `<div class="fl-fields">${type('count','시작 횟수','숫자만 입력')}${type('composed','작성 횟수','숫자만 입력')}</div>
        ${type('output','예상 출력 전체','제목이 들어가는 한 줄')}`
    return panel('혼자 해보기 · 다른 요청',`<p>${prompt}</p>${contents}
      ${state.mark?`<p role="status" class="fl-note" data-alert="${!state.passed}">${state.mark}</p>`:''}`,
      primary('답 확인','checkAttempt')+button('원래 기록으로','exitAttempt'))
  }
  function checkAttempt(){
    const v=state.values
    let hint=''
    if(session===9){
      if(v.started?.trim()!=='11:40:12')hint='맨 위의 요청 번호와 시작 시각을 대조합니다. 저장 시각과 시작 시각을 구분하고 00:00:00 형식으로 적으세요.'
      else if(v.duration?.trim()!=='4')hint='ID 28인 줄에서 시작 시각 바로 뒤의 초를 읽습니다.'
      else if(v.fault!=='작성의 입력')hint='성공이지만 출력이 매번 고정 글자로 끝납니다. 어느 카드에 제목을 넣었는지 떠올려 보세요.'
    }else{
      if(v.count?.trim()!=='1')hint='새로 만든 횟수만 셉니다. 기존 메모를 고칠 때는 실행하지 않습니다.'
      else if(v.composed?.trim()!=='1')hint='조건이 참인 실행에서만 한 번 작성합니다.'
      else if(v.output?.trim()!=='긴급 확인 | 현장 통역 일정 확인')hint='고정 문구와 요청의 실제 제목 사이에 공백과 세로줄을 넣습니다. 새 요청 이름의 띄어쓰기도 보세요.'
    }
    state.passed=!hint
    state.mark=hint||(session===9?'정확합니다. ID 28은 저장 12초 뒤 시작했고 4초가 걸렸습니다. 작성 입력의 제목을 번개에서 가져오도록 고칠 필요가 있습니다.':'정확합니다. 새로 저장한 한 건만 시작해 제목을 한 번 썼습니다. 통역 일정은 여전히 사람이 확인합니다.')
  }
  function records() {
    if(state.attempt)return challenge()
    return `<h4>실행 기록에서 한 건씩 읽기</h4>
      ${metrics()}${detail()}
      ${state.runs.length < 2 && state.on ? `<div class="fl-bottom">${button('남은 시험하기', 'stage-2')}</div>` : ''}
      ${state.runs.length===2?`<div class="fl-picks">${button('혼자 해보기 · 다른 요청'+(state.passed?' ✓':''),'solo')}</div>`:''}
      ${session === 9 ? diagnose() : ''}
      <div class="fl-bottom fl-end">
        <p>${state.on ? '가상 흐름을 꺼도 기록은 이 창에 남습니다.' : '가상 흐름 꺼짐 · 기록은 계속 볼 수 있습니다.'}</p>
        ${state.on ? button('연습 흐름 끄기', 'stop', 'class="fl-stop"') : primary('다시 구성하기', 'reset')}
      </div>
      <p class="fl-caption">실제 흐름은 Power Automate의 ‘내 흐름’에서 상태를 확인하세요. 이 실습으로 구독이나 결제 설정은 바뀌지 않습니다.</p>`
  }
  function render(focus) {
    const page = state.stage > 1 && !state.configured
      ? panel('흐름을 아직 저장하지 않았습니다','<p>진행 중인 설정을 이어가거나, 중간부터 메뉴에서 필요한 예시를 불러오세요.</p>',primary('흐름 구성으로', 'stage-1')+button('중간부터 선택','resume'))
      : [prep, setup, trial, records][state.stage]()
    lab.innerHTML = header() + `<div class="fl-feedback" role="status" aria-live="polite"></div>` + page
    const status = lab.querySelector('.fl-feedback')
    if (state.message) {
      status.dataset.alert = String(state.error)
      status.textContent = state.message
    }
    if (focus) {
      const target = lab.querySelector(focus) || lab.querySelector('.fl-nav [aria-pressed=true]')
      target?.focus({ preventScroll: true })
      const cue=state.message ? status : target
      cue?.scrollIntoView({block:'nearest',inline:'nearest'})
    }
  }
  function announce(message, error = false) {
    state.message = message
    state.error = error
  }
  lab.addEventListener('input', event => {
    const input=event.target.closest('input[data-field]')
    if(input)state.values[input.dataset.field]=input.value
  })
  lab.addEventListener('change', event => {
    const item=event.target.closest('select[data-field]')
    if(!item)return
    const key=item.dataset.field
    state.values[key]=item.value
    if(key==='user')state.values.site=''
    if(key==='site'||key==='user')state.values.target=''
    if(['user','site','target','operation'].includes(key)){
      announce('')
      checkSelections()
      render(field(key))
    }
  })
  lab.addEventListener('click', event => {
    const btn=event.target.closest('button[data-fl]')
    if(!btn||btn.disabled)return
    const action=btn.dataset.fl
    const [kind,arg,k]=action.split('-')
    let focus=`[data-fl="${action}"]`
    const v=state.values
    announce('')
    switch(kind){
      case 'solo':state.attempt=true;focus=field(session===9?'started':'count');break
      case 'exitAttempt':state.attempt=false;focus='[data-fl=solo]';break
      case 'checkAttempt':checkAttempt();break
      case 'resume':
        state.previousMenu=state.menu==='resume'?state.previousMenu:state.menu
        state.menu='resume'
        state.checkpoint=''
        break
      case 'join':
        state.checkpoint=Number(arg)
        focus='[data-fl=apply]'
        break
      case 'apply':
        if(state.checkpoint!=='')resume(state.checkpoint)
        break
      case 'keep':
        state.menu=state.previousMenu||''
        state.checkpoint=''
        focus='[data-fl=resume]'
        break
      case 'stage':
        state.stage=Number(arg)
        state.attempt=false
        if(state.menu==='resume')state.menu=''
        break
      case 'example':state.index=Number(arg);break
      case 'guess':state.guesses[state.index]=arg==='yes';break
      case 'next':{
        let i=(state.index+1)%examples.length
        while(i!==state.index&&state.guesses[i]!==undefined)i=(i+1)%examples.length
        state.index=i
        focus='[data-fl="example-'+i+'"]'
        break
      }
      case 'prep':
        if(state.configured||session!==7){
          state.menu='resume'
          state.checkpoint=1
          focus='[data-fl=apply]'
        }else state.lesson7=1
        break
      case 'again':state.lesson7=0;break
      case 'ruleMenu':state.menu='rule';focus='[data-fl=rules]';break
      case 'rules':state[state.lesson7===1?'readRule':'newRule']=true;state.menu='';break
      case 'newList':state.menu='list';break
      case 'blank':announce('빈 목록은 제목 외에 상태와 긴급도 열도 직접 만들어야 합니다. 지금은 기존 목록에서를 골라 구조를 복사하세요.',true);break
      case 'copy':state.menu='copy';focus=field('source');break
      case 'make':
        if(!valid(model[0]))break
        state.lesson7=2
        state.menu=''
        state.newRule=false
        announce('원본은 그대로 8건입니다. 새 목록에는 열만 보이고 항목은 없습니다.')
        break
      case 'newBase':
        if(!state.newRule){announce('새 목록의 자동화 → 규칙을 먼저 눌러 알림 여부를 확인하세요.',true);break}
        state.lesson7=3
        focus=field('baseTitle')
        break
      case 'base':
        if(!checkItem('base',find(1)))break
        state.lesson7=4
        state.showId=state.marked=false
        announce('한 줄이 저장되었습니다. 흐름을 켜기 전에 저장한 기준입니다.')
        break
      case 'fields':state.menu='fields';focus='[data-fl=show]';break
      case 'show':state.menu='show';focus='[data-fl=id]';break
      case 'id':state.marked=!state.marked;break
      case 'applyId':
        if(!state.marked){announce('ID를 눌러 선택한 다음 적용하세요.',true);break}
        state.showId=true
        state.menu=''
        focus=field('id')
        break
      case 'idCheck':
        if(!state.showId){announce('열 추가 → 열 표시/숨기기에서 ID를 골라 적용하세요.',true);break}
        if(valid(model[2]))state.lesson7=5
        break
      case 'plan':
        state.plan=Number(arg)
        announce(state.plan===2?'맞습니다. 흐름을 켠 뒤 시험A와 시험B를 각각 한 번만 새로 저장합니다.':'기준은 먼저 저장돼 있습니다. 두 시험 건 모두 시작하지만 한 건만 작성합니다.',state.plan!==2)
        break
      case 'back':state.part--;state.picker='';break
      case 'forward':
        if(state.part===3&&v.prefix==='긴급 확인 |')v.prefix+=' '
        if(valid(model[state.part+3])){
          state.part++
          state.picker=''
          if(state.part===2)announce('연결 확인 · 본인 업무 계정 → M365 실습 → 자동화연습_03 · 기준 1건')
        }
        break
      case 'condition':state.condition=true;focus='[data-fl="picker-left"]';break
      case 'picker':state.picker=state.picker===arg?'':arg;break
      case 'pick':
        v[arg]=fields[arg][Number(k)]
        state.picker=''
        if(v[arg]!==model[arg==='left'?5:6][arg])announce(correction[arg],true)
        else announce('선택한 값은 요청이 달라지면 함께 바뀝니다.')
        focus='[data-fl="picker-'+arg+'"]'
        break
      case 'branch':
        v.branch=['참','거짓','조건 바깥'][Number(arg)]
        if(v.branch!=='참')announce(arg==='1'?'거짓은 일반 요청일 때입니다. 긴급할 때만 문구를 만들도록 참 안의 +를 누르세요.':correction.branch,true)
        else focus=field('operation')
        break
      case 'bar':
        v.prefix=(v.prefix||'').replace(/[\s|]+$/,'')+' | '
        focus=field('prefix')
        break
      case 'activate':
        if(!valid(Object.assign({},...model.slice(3))))break
        state.on=state.configured=true
        state.stage=2
        announce('가상 흐름을 켰습니다. 기존 항목은 처리되지 않아 실행이 0회입니다.')
        break
      case 'edit':
        if(state.on)state.edits++
        announce('기존 픽업 건의 메모만 고쳤습니다. 새 항목이 없어 실행은 늘지 않습니다.')
        break
      case 'enter':state.editKey=arg;focus=field(arg+'Title');break
      case 'cancelEntry':state.editKey='';break
      case 'save':
        if(!checkItem(arg,tests[arg]))break
        simulate(arg)
        state.editKey=''
        announce('시험'+arg+' 저장 완료 · ID '+state.runs.at(-1).id+' · 가상 저장 시각 '+state.runs.at(-1).saved+' · 기록 보기에서 조건과 출력을 읽으세요.')
        focus='[data-fl="open-'+arg+'"]'
        break
      case 'open':state.selected=arg;state.stage=3;state.attempt=false;break
      case 'case':state.activeCase=Number(arg);break
      case 'answer':state.answers[state.activeCase]=Number(arg);break
      case 'stop':
        state.on=false
        state.editKey=''
        announce('긴급확인_03 가상 흐름을 껐습니다. 실제 계정 상태는 별도로 확인하세요.')
        focus='.fl-end button'
        break
      case 'reset':state.menu='resume';state.checkpoint=5;focus='[data-fl=apply]';break
    }
    render(focus)
  })
  const from=({7:[0,0,0,0,1,3,4],8:[5,5,6,7,8,10,11]})[session]?.[activity];
  if(from)resume(from)
  else initialize()
  render()
}
