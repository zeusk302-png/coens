// Teaching copy. Only the first three fictional requests are used. No storage or network.
window.makeStartLab = function makeStartLab(root, lesson, rows, activity) {
  'use strict';
  const sample = (rows || window.caseRows).slice(0, 3).map(row => ({...row}));
  const esc = text => String(text ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[c]));
  const lab = document.createElement('section');
  lab.className = 'startlab';
  lab.setAttribute('aria-label', '바다 07 · 첫 업무요청대장 가상 실습');
  root.replaceChildren(lab);
  const states = ['접수','진행','완료'];
  const people = ['본인','짝'];
  const dates = sample.map(r => r.date).sort();
  const day = d => d ? Number(d.slice(5,7))+'월 '+Number(d.slice(8))+'일' : '—';
  const fields = [
    ['상태','선택 항목','한 요청에는 현재 상태를 한 가지만 남깁니다.'],
    ['담당자','사용자','누가 다음 일을 맡을지 사람 한 명을 고릅니다.'],
    ['마감일','날짜 및 시간','확인을 마쳐야 하는 날짜를 기록합니다. 이 연습에서는 시각은 표시하지 않습니다.']
  ];
  const steps = [
    ['교육용 대장 만들기','같은 팀에서 나중에 다시 열 수 있도록 저장 위치를 고릅니다.'],
    ['상태 열 만들기','모두가 접수, 진행, 완료 중 하나를 고르도록 합니다.'],
    ['픽업 변경 요청 등록','해외 기술자 3명의 12월 23일 김해공항 도착 예정이 18시에서 20시로 늦어졌습니다.'],
    ['담당자 열 만들기','이미 등록한 요청에도 담당자를 넣을 수 있게 대장에 칸을 추가합니다.'],
    ['마감일 열 만들기','업무를 언제까지 처리해야 하는지 적을 칸을 추가합니다.'],
    ['첫 요청에 두 칸 채우기','본인이 12월 22일까지 배차를 확인하기로 했습니다. 공항에 도착하는 날은 23일입니다.'],
    ['숙소 요청 추가','숙소에는 22시 이후 도착할 예정입니다. 본인이 12월 23일까지 객실 3개의 늦은 입실 가능 여부를 확인합니다.'],
    ['집결지 안내 요청 추가','12월 24일 7시에 숙소를 출발해 현장 동문에서 모입니다. 짝이 12월 21일까지 집결지 안내를 고치기로 했습니다.'],
    ['배차 회신 대기 기록','차량 변경을 요청했다고 가정합니다. 아직 배차 회신이 오지 않았습니다.'],
    ['안내 수신 확인 기록','집결지를 동문으로 고친 안내문을 세 사람이 받았다고 가정합니다. 출근 차량 배정은 별도 업무입니다.'],
    ['끝나지 않은 요청 찾기','접수와 진행만 골라 지금 확인할 일이 몇 건인지 알아봅니다.'],
    ['세 건 모두 다시 보기','공항 픽업과 숙소 두 건이 남았습니다. 완료한 동문 안내도 다시 표시해 보세요.'],
    ['대장 완성','처음 등록한 세 건이 모두 보입니다. 확인이 더 필요한 두 건과 그 이유를 짝에게 설명하세요.']
  ];
  const fieldAt = {1:0, 3:1, 4:2};
  const rowAt = {2:0, 5:0, 6:1, 7:2, 8:0, 9:2};
  const isNew = () => [2,6,7].includes(step);
  const target = () => sample[rowAt[step]];
  const type = () => fields[fieldAt[step]];
  const button = (id, label, style = '', pressed = null) =>
    `<button data-sl="${id}" type="button" class="${style}"${pressed===null?'':' aria-pressed="'+pressed+'"'}>${esc(label)}</button>`;
  const options = (label, key, texts, current) =>
    `<div class="sl-group" role="group" aria-label="${esc(label)}"><b>${esc(label)}</b><div class="sl-options">${texts.map((t,i)=>button(key+i,t,'',i===current)).join('')}</div></div>`;
  const checks = (which, group, label) =>
    `<div class="sl-group" role="group" aria-label="${esc(label)}"><b>${esc(label)}</b><div class="sl-options">${states.map((s,i)=>
      `<label><input type="checkbox" data-choice="${which}${i}"${group.has(s)?' checked':''}>${s}</label>`).join('')}</div></div>`;
  const save = (label = '저장') => `<div class="sl-actions">${button('save',label,'sl-primary')}${button('cancel','취소')}</div>`;
  const pill = status => `<span class="sl-pill sl-s${states.indexOf(status)}">${esc(status)}</span>`;
  const textField = (id,label,value,example) =>
    `<label class="sl-text"><b>${esc(label)}</b><input autocomplete="off" maxlength="55" type="text" data-sl-text="${id}" value="${esc(value)}" placeholder="${esc(example)}"></label>`;
  const answer = v=>String(v||'').trim().replace(/\s+/g,' ');
  let step, panel, site, columns, saved, draft, choices, initial, filters;
  let listName, columnName, independent, review, joined, verified;
  const seats = /^업무요청_(0[1-9]|10)$/;
  function join(at){
    reset();
    step = at;
    site='team'; listName='업무요청_03';
    columns=at===1?0:at<=3?1:3;
    if(columns){choices=new Set(states);initial='접수'}
    if(at===3) saved=[{...sample[0],status:'접수',person:'',date:''}];
    if(at===6) saved=[{...sample[0],status:'접수'}];
    if(at===8 || at===10 || at===12) saved=sample.map(r=>({...r,status:at===8?'접수':r.status}));
    joined=at;
    get('.sl-resume').open=false;
    draw('next','연습용 예시를 불러왔습니다. 앞부분은 다시 연습할 수 있습니다.');
  }
  function reset() {
    listName=''; columnName=''; independent=false; review=null; joined=0; verified=false;
    step = 0;
    panel = '';
    site = '';
    columns = 0;
    saved = [];
    draft = {};
    choices = new Set();
    initial = '';
    filters = new Set();
  }
  function advance() {
    columnName='';
    step++;
    panel = '';
    draft = {};
  }
  function nextTip() {
    if (!step) return !seats.test(answer(listName))?'‘이름’ 칸에 업무요청_03을 입력하세요. 아래 밑줄 입력이 어려우면 예시 버튼을 누르세요.':site==='team'?'이름 끝에 숫자 두 자리가 있는지 보고 만들기를 누르세요.':'저장 위치에서 교육용 팀 사이트를 누르세요.';
    if (step===12) return '';
    if (panel==='review') return '읽기를 마쳤으면 ‘닫기’로 표에 돌아갑니다.';
    if (panel==='types') return '‘'+type()[0]+'’에 맞는 ‘'+type()[1]+'’을 고르세요.';
    if (panel==='column') {
      if(answer(columnName)!==type()[0]) return '이름 칸에 ‘'+type()[0]+'’라고 입력합니다.';
      if (step===1 && choices.size<3) return '선택지 세 개를 하나씩 체크해 넣으세요.';
      if (step===1 && initial!=='접수') return '신규 요청의 기본값으로 접수를 고르세요.';
      return '이름과 열의 종류를 확인하고 저장을 누르세요.';
    }
    if (panel==='item') {
      const row = target();
      if (isNew() && answer(draft.title)!==row.title) return '제목에 ‘'+row.title+'’이라고 입력해 보세요.';
      if (step>=5 && step<=7) {
        if (draft.person!==row.person) return '담당자에서 ‘'+row.person+'’을 고르세요.';
        if (draft.date!==row.date) return '마감일에서 ‘'+day(row.date)+'’을 고르세요.';
      }
      if (step>=8 && draft.status!==row.status) return '상태에서 ‘'+row.status+'’을 고르세요.';
      return step===2?'기본 상태가 접수인지 보고 첫 요청을 저장하세요.':'값을 확인하고 저장을 누르세요.';
    }
    if (panel==='status') return '열 메뉴에서 필터링 기준을 누르세요.';
    if (panel==='filter') {
      if (filters.has('완료')) return '완료의 체크를 한 번 더 눌러 해제하세요.';
      if (filters.size<2) return '접수와 진행을 각각 체크하세요.';
      return '적용을 누르면 선택한 상태만 보입니다.';
    }
    if (type()) return '대장 위의 + 열 추가를 누르세요.';
    if (isNew()) return '대장 위의 + 신규를 누르세요.';
    if (target()) return '표 안에서 ‘'+target().title+'’ 제목을 누르세요.';
    if (step===10) return '표의 맨 위에서 상태 ▾를 누르세요.';
    if (step===11) return '대장 위의 필터 지우기를 누르세요.';
    return '';
  }

  function newList() {
    return `<div class="sl-editor"><h4>빈 목록</h4>${textField('list','이름',listName,'업무요청_03')}
      <p>교재에서는 예시 번호 03을 씁니다. 다른 자리 번호도 01~10까지 연습할 수 있습니다. 밑줄은 키보드의 Shift를 누른 채 빼기 기호(−)를 누르세요.</p>
      ${button('exampleName','예시 이름 넣기')}
      ${options('저장 위치','site',['내 목록','교육용 팀 사이트'],site==='team'?1:site==='mine'?0:-1)}
      ${button('create','만들기','sl-primary')}</div>`;
  }
  function columnEditor() {
    const [name,kind,why] = type();
    if (panel==='types') return `<div class="sl-editor"><h4>열 추가 · ${name}</h4><p>${why}</p>
      <div class="sl-options">${fields.map(([,k],i)=>button('type'+i,k)).join('')}${button('cancel','취소')}</div></div>`;
    return `<div class="sl-editor"><h4>열 만들기 · ${kind}</h4>${textField('column','이름',columnName,name)}
      <p>${why}</p>${step===1?checks('option',choices,'사용할 선택지')+
      (choices.size===3?options('기본값','default',states,states.indexOf(initial)):''):
      step===3?'<div class="sl-value"><b>여러 명 선택 허용</b>아니요</div>':
      '<div class="sl-value"><b>시간 포함</b>아니요</div>'}${save()}</div>`;
  }
  function itemEditor() {
    let html = isNew()?textField('title','제목',draft.title,target().title)+
      `<details><summary>입력이 어려우면 제목 고르기</summary>${options('요청 제목','title',sample.map(r=>r.title),sample.findIndex(r=>r.title===draft.title))}</details>`:
      `<div class="sl-value"><b>제목</b>${esc(draft.title)}</div>`;
    html += step>=8?options('상태','state',states,states.indexOf(draft.status)):
      `<div class="sl-value"><b>상태</b>${pill(draft.status)}${isNew()?' · 기본값':''}</div>`;
    if (step>=5 && step<=7) html += options('담당자','person',people,people.indexOf(draft.person))+
      options('마감일 · 2026년','date',dates.map(day),dates.indexOf(draft.date));
    if (step>=8) html += `<div class="sl-value"><b>그대로 둘 값</b>${esc(draft.person)} · ${esc(day(draft.date))}</div>`;
    return `<div class="sl-editor"><h4>${isNew()?'새 항목':'항목 편집'}</h4>${html}${save()}</div>`;
  }
  function editor() {
    if (panel==='types'||panel==='column') return columnEditor();
    if (panel==='item') return itemEditor();
    if (panel==='review') return `<div class="sl-editor"><h4>${esc(review.title)}</h4><p>상태　${pill(review.status)}</p>${columns===3?`<p>담당자　${esc(review.person)}　·　마감일　${day(review.date)}</p>`:''}${button('cancel','닫기')}</div>`;
    if (panel==='status') return `<div class="sl-editor"><h4>상태 열 메뉴</h4><div class="sl-actions">${button('filter','필터링 기준')}${button('cancel','닫기')}</div></div>`;
    if (panel==='filter') return `<div class="sl-editor"><h4>필터링 기준 · 상태</h4>${checks('filter',filters,'표시할 상태')}${save('적용')}</div>`;
    return '';
  }

  function ledger() {
    const final = step===12;
    const picking = !panel;
    const active=step===11 || (final && independent && panel!=='filter');
    const list = active?saved.filter(r=>filters.has(r.status)):saved;
    const head = ['제목',(step===10 || final) && picking ? button('status','상태 ▾','sl-link'):'상태','담당자','마감일'].slice(0,columns+1);
    const records = list.map(row=>{
      const open = picking && [3,4,5,8,9,12].includes(step);
      const cells = [open?button('edit'+row.id,row.title,'sl-link'):esc(row.title),pill(row.status),esc(row.person||'—'),esc(day(row.date))];
      return `<tr>${cells.slice(0,head.length).map((cell,i)=>`<td data-label="${['제목','상태','담당자','마감일'][i]}">${cell}</td>`).join('')}</tr>`;
    }).join('');
    const toolbar = picking ? active?
      `<div class="sl-actions">${[...filters].map(pill).join('')}${button('clear','필터 지우기','sl-primary')}</div>`:final?'':
      `<div class="sl-actions">${button('add','+ 신규',isNew()?'sl-primary':'')}${button('column','+ 열 추가',type()?'sl-primary':'')}</div>`:'';
    return `<div class="sl-ledger"><div class="sl-line"><h4>${esc(listName)}</h4><b>${active?'필터 적용 · '+list.length+'건 / 전체 3건':'모든 항목 · '+list.length+'건'}</b></div>
      ${toolbar}<table aria-label="${esc(listName)} 연습 대장"><thead><tr>${head.map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead>
      <tbody>${records}</tbody></table>${!list.length?'<p>아직 등록한 요청이 없습니다. 제목은 처음부터 있는 열입니다.</p>':''}</div>`;
  }
  function recap() {
    return `<details class="sl-editor"><summary>짝과 확인한 뒤 예시 답 보기</summary>
      <p>${pill('진행')} 김해공항 도착이 20시로 늦어져 배차 변경을 요청했고 회신을 기다립니다.</p>
      <p>${pill('접수')} 객실 세 개 모두 22시 이후에 입실할 수 있는지 확인해야 합니다.</p>
      <p>${pill('완료')} 동문으로 고친 안내문을 받았다는 답을 확인했습니다. 출근 차량 배정까지 끝났다는 뜻은 아닙니다.</p>
      <p>필터는 보이는 행만 바꿉니다. 다음 시간에는 이 세 건에 구분·긴급도·처리메모를 채웁니다.</p>
      ${button('restart','빈 목록부터 다시 연습','sl-primary')}</details>`;
  }
  lab.innerHTML = `<div class="sl-line"><b>바다 07 · Lists</b><span class="sl-count"></span>${button('reset','처음부터')}</div>
    <p class="sl-note">가상 예시로만 연습하세요. 창을 닫아도 이 탭에서는 이어집니다. 교재를 새로고침하면 처음으로 돌아갑니다.</p>
    <details class="sl-resume"><summary>중간부터 합류하기　·　빈 표 / 1건 / 3건</summary>
      <p>아래를 누르면 이 창의 연습값을 해당 예시로 바꿉니다. 교재의 03번 예시를 쓰며 회사에는 저장되지 않습니다.</p>
      <div class="sl-actions">${[[1,'빈 표 · 상태 열부터'],[2,'빈 표 · 첫 등록부터'],[3,'1건 · 열 두 개 추가'],[6,'1건 · 숙소부터'],[8,'3건 · 상태 변경'],[10,'3건 · 필터부터'],[12,'3건 · 혼자 해보기']].map(([at,label])=>button('join'+at,label)).join('')}</div>
    </details>
    <div class="sl-task" tabindex="-1"><h3></h3><p></p><strong></strong></div>
    <div class="sl-msg" role="status" aria-live="polite" aria-atomic="true"></div>
    <div class="sl-stage"></div>`;
  const get = query => lab.querySelector(query);
  function notify(text, error = false) {
    get('.sl-msg').className = 'sl-msg'+(error?' sl-warning':'');
    get('.sl-msg').textContent = text;
    if (error) get('.sl-msg').scrollIntoView?.({block:'nearest',inline:'nearest'});
  }
  function draw(key='', note='', error=false) {
    get('.sl-count').textContent = (joined?'예시 합류 · ':'')+(step===12?'혼자 해보기':(step+1)+' / 12');
    get('.sl-task h3').textContent = steps[step][0];
    get('.sl-task p').textContent = step===12?'짝의 도움 없이 오늘 확인할 요청만 남겨 읽고 전체 세 건으로 돌아오세요. 제목을 누르면 저장한 값을 볼 수 있습니다.':steps[step][1];
    get('.sl-task strong').textContent = nextTip();
    notify(note,error);
    get('.sl-stage').innerHTML = !step?newList():editor()+ledger()+(step===12?recap():'');
    if (key) {
      const control = get('[data-sl="'+key+'"]') || get('[data-choice="'+key+'"]');
      const focus = control || get('.sl-task');
      focus.focus({preventScroll:true});
      if(control && key!=='site0') {
        focus.scrollIntoView({block:'nearest',inline:'nearest'});
      } else get('.sl-task').scrollIntoView({block:'start',inline:'nearest'});
    }
  }
  function saveChanges() {
    if (panel==='column') {
      if (answer(columnName)!==type()[0]) return notify('열 이름을 ‘'+type()[0]+'’로 입력해 주세요.',true);
      if (step===1 && choices.size!==3) return notify('접수, 진행, 완료를 모두 체크하세요. 세 값은 요청을 등록할 때 하나씩 고릅니다.',true);
      if (step===1 && initial!=='접수') return notify('새 요청은 접수로 시작합니다. 기본값에서 접수를 고르세요.',true);
      const name = type()[0];
      columns++;
      advance();
      return draw('next',name+' 열을 추가했습니다. 요청 건수는 그대로입니다.');
    }
    if (panel==='filter') {
      if(step===12){
        if(!filters.size) return notify('화면에 남길 상태를 한 가지 이상 선택하세요.',true);
        verified=filters.size===2 && !filters.has('완료');
        independent=true; panel='';
        return draw('next',verified?'남은 두 건을 짝에게 읽고 원래 세 건으로 돌아오세요.':'선택한 행을 확인하세요. 빠진 일이나 이미 마친 일이 있나요? 필터를 지우고 다시 해보세요.',!verified);
      }
      if (filters.has('완료')||filters.size!==2) return notify('접수와 진행만 체크하세요. 완료된 동문 안내는 잠시 숨깁니다.',true);
      advance();
      return draw('next','완료 한 건이 잠시 숨겨졌습니다. 두 제목을 먼저 읽어 보세요.');
    }
    if (panel!=='item') return;
    const row = target();
    draft.title=answer(draft.title);
    if (draft.title!==row.title) return notify('이번 요청의 제목은 ‘'+row.title+'’입니다. 제목의 띄어쓰기를 확인하세요.',true);
    if (step>=5 && draft.person!==row.person) return notify('이 요청은 '+row.person+' 담당입니다. 담당자를 다시 고르세요.',true);
    if (step>=5 && draft.date!==row.date) return notify('이번 마감일은 '+day(row.date)+'입니다. 실제 도착·출근 날짜와 구분하세요.',true);
    if (step>=8 && draft.status!==row.status) return notify(step===8?'배차 회신이 아직 없습니다. 상태는 진행입니다.':'동문 안내문 수신까지 확인했습니다. 상태를 완료로 고르세요.',true);
    const fresh = isNew();
    const result = {id:row.id, title:draft.title, status:draft.status, person:draft.person, date:draft.date};
    if (fresh) saved.push(result);
    else saved[rowAt[step]] = result;
    const note = step===7?'세 건 모두 접수입니다. 처리 상황이 달라진 두 건만 고칩니다.':
      fresh?'요청을 저장했습니다. 전체 '+saved.length+'건입니다.':'같은 요청을 수정했습니다. 전체 '+saved.length+'건 그대로입니다.';
    advance();
    draw('next',note);
  }
  function handle(key) {
    if(key.startsWith('join')) return join(Number(key.slice(4)));
    if(key==='exampleName'){listName='업무요청_03';return draw('exampleName')}
    if (key==='reset'||key==='restart') {
      reset();
      return draw('next','가상 대장만 처음 상태로 돌아왔습니다.');
    }
    if (key==='cancel') {
      panel = '';
      if (step===1) { choices.clear(); initial=''; }
      if (step===10) filters.clear();
      if(step===12 && beforeFilters) filters = new Set(beforeFilters);
      if(review){review=null; return draw('next')}
      columnName='';
      return draw('next','저장하기 전 화면을 닫았습니다. 같은 단계에서 다시 시도하세요.');
    }
    if (key==='save') return saveChanges();
    if (key==='site0'||key==='site1') {
      site = key==='site1'?'team':'mine';
      if (site==='mine') return draw(key,'내 목록은 개인 공간입니다. 나중에 Teams 탭에 연결할 수 있도록 교육용 팀 사이트를 고르세요.',true);
    } else if (key==='create') {
      listName=answer(listName);
      if(!seats.test(listName)) return notify('이름을 업무요청_03처럼 입력하세요. 숫자는 01부터 10까지입니다.',true);
      if (site!=='team') return notify('저장 위치에서 교육용 팀 사이트를 선택한 뒤 만드세요.',true);
      advance();
      return draw('next','빈 목록이 생겼습니다. 제목 옆에 필요한 열을 추가합니다.');
    } else if (key==='column') {
      if (!type()) return notify('열은 항목마다 채울 칸을 만듭니다. 필요한 열은 준비됐습니다. '+nextTip(),true);
      panel = 'types';
    } else if (key==='add') {
      if (!isNew()) return notify('신규는 새 요청 한 건을 만듭니다. '+nextTip(),true);
      draft = {title:'',person:'',date:'',status:initial};
      panel = 'item';
    } else if (/^edit[123]$/.test(key)) {
      if ([3,4,12].includes(step)) {
        review=saved.find(r=>r.id===Number(key.slice(-1)));
        beforeFilters=null;panel='review';return draw('next');
      }
      if (Number(key.slice(-1))!==target().id) return notify('지금은 ‘'+target().title+'’만 수정합니다. 맞는 제목을 누르세요.',true);
      draft = {...saved[rowAt[step]]};
      panel = 'item';
    } else if (/^type[012]$/.test(key)) {
      if (Number(key.slice(-1))!==fieldAt[step]) return notify(type()[2]+' ‘'+type()[1]+'’을 선택하세요.',true);
      panel = 'column';
    } else if (/^default[012]$/.test(key)) {
      initial = states[Number(key.slice(-1))];
      if (initial!=='접수') return draw(key,'새 요청을 놓치지 않도록 처음에는 접수를 넣습니다.',true);
    } else if (/^title[012]$/.test(key)) draft.title=sample[Number(key.slice(-1))].title;
    else if (/^person[01]$/.test(key)) draft.person=people[Number(key.slice(-1))];
    else if (/^date[012]$/.test(key)) draft.date=dates[Number(key.slice(-1))];
    else if (/^state[012]$/.test(key)) draft.status=states[Number(key.slice(-1))];
    else if (key==='status') {beforeFilters=new Set(filters);panel = 'status';}
    else if (key==='filter') panel = 'filter';
    else if (key==='clear') {
      filters.clear();
      if(step===12){
        independent=false;
        return draw('next',verified?'직접 확인했습니다. 세 건이 다시 보입니다. 역할을 바꿔도 같은 표로 반복할 수 있습니다.':'전체 세 건입니다. 필요한 요청만 다시 남겨 보세요.');
      }
      advance();
      return draw('next','완료된 안내 요청까지 세 건 모두 다시 보입니다.');
    }
    draw(key);
  }
  let beforeFilters;
  lab.addEventListener('input',e=>{
    const field=e.target.dataset.slText;
    if(!field) return;
    if(field==='list') listName=e.target.value;
    if(field==='column') columnName=e.target.value;
    if(field==='title') draft.title=e.target.value;
    notify('');
    get('.sl-task strong').textContent=nextTip();
  });
  lab.addEventListener('click',e=>{
    const key = e.target.closest('button[data-sl]')?.dataset.sl;
    if (key) handle(key);
  });
  lab.addEventListener('change',e=>{
    const key = e.target.dataset.choice;
    if (!key) return;
    const set = key.startsWith('option') ? choices : filters;
    const value = states[Number(key.slice(-1))];
    if (e.target.checked) set.add(value);
    else set.delete(value);
    if (!choices.has(initial)) initial = '';
    draw(key);
  });
  const from = [0,0,0,0,2,3,3,6,10,12][activity];
  if(from)join(from);
  else {reset();draw()}
};
