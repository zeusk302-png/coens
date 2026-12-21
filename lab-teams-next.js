// A local exercise. No sign-in, clipboard, storage or service calls.
window.makeTeamsLab = function makeTeamsLab(root, lesson, rows) {
  'use strict';
  const n = Number(lesson);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const original = rows.find(row => Number(row.id) === 2);
  const waiting = '숙소에 22시 이후 입실 문의, 회신 대기';
  const unconfirmed = '객실 3개 모두 입실 가능 확정';
  const goal = {
    4: '도착 변경과 장비 견적, 누가 볼까요?',
    5: 'Teams에서 숙소 요청 두 건 구별하기',
    6: '객실 세 개의 늦은 입실 확인 넘기기'
  }[n];
  const lab = document.createElement('div');
  lab.className = 'teamslab';
  root.replaceChildren(lab);
  const act = (key, label, style = '', selected = null) =>
    `<button type="button" class="${style}" data-tl="${key}"${selected === null ? '' : ' aria-pressed="' + selected + '"'}>${esc(label)}</button>`;
  const go = (key, label) => act(key, label, 'tl-next');
  const info = (label, body) => `<div class="tl-label">${esc(label)}</div><p>${esc(body)}</p>`;
  const path = '<div class="tl-path">채팅　›　Teams 및 채널　›　M365 실습　›　업무요청 연습</div>';
  const item = (row, person = row.person === '짝' ? 'B · 04번' : 'A · 03번') =>
    `<div class="tl-item"><strong>${esc(row.title)}</strong><p>${esc([row.category,row.urgency,row.date].join(' · '))}</p>
    <dl><dt>담당자</dt><dd>${esc(person)}</dd><dt>상태</dt><dd>${esc(row.status)}</dd><dt>처리메모</dt><dd>${esc(row.memo)}</dd></dl></div>`;
  let stage, pick, panel, copied, pasted, connected, chosen, draft, working, note, tone;
  function reset() {
    stage = 0;
    pick = -1;
    panel = 'source';
    copied = pasted = connected = false;
    chosen = 0;
    working = {...original};
    draft = {...working};
    note = '';
    tone = '';
  }
  function tell(text, success = false) {
    note = text;
    tone = success ? 'tl-good' : 'tl-try';
  }

  // Each person code represents a fictional learner in this example.
  const audiences = [
    ['일대일 채팅', [3,4], '이동 담당 03번과 숙소 담당 04번 둘만 참여합니다.'],
    ['표준 채널', [1,2,3,4,5,6,7,8,9,10], '업무요청 연습 채널에서 실습 팀 열 명이 일정을 함께 봅니다.'],
    ['비공개 채널', [1,3,5], '이 예에서는 견적을 검토하는 01·03·05번만 참여합니다.'],
    ['공유 채널', [3,11], '이동 담당 03번과 다른 팀의 현장 담당 11번이 참여합니다.']
  ];
  const prompts = [
    ['해외 기술자 3명의 12월 23일 김해공항 도착 예정이 18시에서 20시로 늦어졌습니다. 팀원 열 명이 함께 볼 곳은 어디인가요?', 1, '팀 전체에 도착 변경을 알리되 배차는 회신 대기로 구분합니다. 개인 연락처는 넣지 않습니다.'],
    ['03번이 숙소 담당 04번 한 사람에게만 묻습니다. “객실 3개의 22시 이후 입실 확인을 맡아 줄 수 있나요?”', 0, '일을 넘겨받을 동료 한 명과 이야기합니다. 숙소가 입실을 허용했다는 뜻은 아닙니다.'],
    ['같은 팀에서 따로 모인 01·03·05번 세 명만 무전기 3대와 충전기가 포함된 견적을 검토합니다.', 2, '이 예에서는 비공개 채널 참여자 세 명이 검토합니다. 견적 검토와 실제 발주를 구별합니다.'],
    ['03번과 다른 팀의 현장 담당 11번이 함께 참여하는 채널에서 12월 24일 7시 숙소 출발 차량과 현장 동문 집결 안내를 대조합니다.', 3, '동문으로 고친 안내문은 수신 확인이 끝났습니다. 대체 차량은 회신 대기입니다. 두 일을 따로 봅니다.']
  ];
  function people() {
    const done = stage === prompts.length;
    const target = prompts[stage];
    const selected = audiences[pick];
    const matches = !done && target[1] === pick;
    if (done) return `<div class="tl-box">${info('4가지 상황 확인 완료','바다 07의 도착 변경, 숙소 인계, 장비 견적, 현장 출근을 각각 누가 볼지 구분했습니다. 아래는 연습에서 정한 참여자입니다.')}
      <div class="tl-recap">${audiences.map(([name,,text])=>`<div><b>${name}</b><p>${text}</p></div>`).join('')}</div></div>`;
    return `<div class="tl-task"><b>${stage+1} / 4</b><strong>${target[0]}</strong></div>
      <div class="tl-split"><div class="tl-options">${audiences.map(([name],i)=>act('aud'+i,name,'',pick===i)).join('')}</div>
      <div class="tl-box">${info('우리 팀 01~10번 · 다른 팀 11번', selected ? selected[2] : '대화할 곳을 고르면 참여자 번호에 표시가 생깁니다.')}
      <div class="tl-people">${Array.from({length:11},(_,i)=>{
        const on = !!selected?.[1].includes(i+1);
        return `<span class="${on?'tl-here':''}">${on?'✓ ':''}${String(i+1).padStart(2,'0')}</span>`;
      }).join('')}</div>
      <div class="tl-actions"><b>${selected?'참여자 '+selected[1].length+'명':'대화할 곳 선택'}</b>
        ${matches?go('advance',stage===3?'네 상황 정리하기':'다음 상황 →'):''}</div></div></div>`;
  }
  function chooseAudience(action) {
    if (action === 'advance' && prompts[stage]?.[1] === pick) {
      stage++;
      pick = -1;
    } else if (/^aud[0-3]$/.test(action)) {
      pick = Number(action.slice(-1));
      const correct = prompts[stage][1] === pick;
      tell(correct ? prompts[stage][2] :
        '참여자 번호를 보세요. 안내를 받아야 하는 사람과 함께 볼 사람이 모두 맞는지 다시 골라 보세요.', correct);
    }
  }

  function listGrid(source) {
    const row = rows.find(r => Number(r.id) === chosen);
    return `<div class="tl-list"><div><div class="tl-listhead"><strong>업무요청_03</strong><span>모든 항목 · ${rows.length}건</span></div>
      <div class="tl-rows">${rows.map(r=>act('row'+Number(r.id),r.title,'',Number(r.id)===chosen)).join('')}</div></div>
      <div>${row?item(row):info('12월 23일 숙소 확인','해외 기술자 3명이 22시 이후 입실할 수 있는지 확인할 요청을 여세요. 후속 인원용 객실 연장과 구분합니다.')}
      ${source?go('copy',copied?'예제 주소 다시 복사':'예제 목록 주소 복사'):chosen===2 ? (stage===3?'<b>✓ 원본과 일치합니다.</b>':go('compare','원본과 비교하기')):''}</div></div>`;
  }
  function connect() {
    const source = panel === 'source';
    let inner = '';
    if (source) inner = listGrid(true);
    else if (panel === 'linked') inner = listGrid(false);
    else if (panel === 'add') inner = `<div class="tl-options">${act('new','새 목록')}${act('existing','기존 목록')}${act('apps','앱')}</div>
      <p>여덟 건을 다시 입력하지 않고 그대로 열려면 무엇을 고를까요?</p>`;
    else if (panel === 'apps') inner = `<div class="tl-options">${act('viaApp','목록 앱 → 기존 목록 추가')}${act('new','목록 만들기 → 기존 목록에서')}</div>`;
    else if (panel === 'paste' || panel === 'viaApp') inner = `
      ${info('목록 링크 붙여넣기', '교육용 목록 주소를 넣고 오른쪽 화살표를 누릅니다. 이 연습에서는 예제 주소만 사용합니다.')}
      <div class="tl-link"><span>${pasted?'… / M365 실습 / Lists / 업무요청_03':'URL 입력'}</span>${go('link','→ 연결')}</div>
      <div class="tl-actions">${act('paste','예제 주소 붙여넣기')}${panel==='viaApp'?act('teamList','팀에서 목록 선택 · 업무요청_03'):''}</div>`;
    else if (panel === 'share') inner = `${info('공유','채널 파일을 저장한 사이트를 확인할 때는 이 경로를 사용합니다.')}${act('openSite','… 더 보기 → SharePoint에서 열기')}`;
    else inner = info('게시물', connected?'위의 업무요청_03 탭으로 다시 이동해 보세요.':'대장 탭이 있는지 먼저 봅니다. 아직 없으면 게시물과 공유 옆에서 탭 추가를 찾으세요.');
    const tip = stage===3?'같은 원본을 확인했습니다. 한 화면에서 고친 내용은 다른 화면에서도 다시 열어 확인할 수 있습니다.':
      connected?'Teams 목록의 숙소 늦은 입실 확인을 열고 원본과 비교하세요.':
      copied?'Teams의 교육용 채널에서 기존 목록을 연결하세요.':'원본 목록 주소를 복사한 뒤 Teams 채널을 선택하세요.';
    return `<div class="tl-task"><b>${Math.min(stage+1,3)} / 3</b><strong>${tip}</strong></div>
      <div class="tl-actions">${act('source','SharePoint 원본','',source)}${act('teams','Teams 채널','',!source)}<span>${copied?'✓ 예제 주소 복사됨':''}</span></div>
      <div class="tl-box">${source?'<div class="tl-path">M365 실습　›　사이트 콘텐츠　›　업무요청_03</div>':path+
      `<div class="tl-tabs">${act('posts','게시물','',panel==='posts')}${act('share','공유','',panel==='share')}
       ${connected?act('linked','업무요청_03','',panel==='linked'):pick===1?act('resume','제목 없는 목록','',panel==='paste'):pick===2?act('viaApp','목록 앱','',panel==='viaApp'):''}
       ${act('add','+ 탭 추가','',panel==='add')}</div>`}${inner}</div>`;
  }
  function connectAction(action) {
    if (/^row[1-8]$/.test(action)) {
      chosen = Number(action.slice(3));
      if (chosen===5) tell('이것은 후속 인원용 객실 1개를 이틀 연장하는 일입니다. 23일 입실 예정인 세 분의 요청을 찾으세요.');
      else if (chosen===1) tell('김해공항 도착은 20시입니다. 숙소 도착 예상 시각인 22시 이후 입실 가능 여부는 다른 행에 있습니다.');
      else if (chosen!==2) tell('예제 2번은 숙소 늦은 입실 확인입니다. 행의 위치보다 제목을 확인하세요.');
      else if (panel==='source') tell('객실 세 개의 늦은 입실은 아직 확인할 일입니다. 전체 목록의 예제 주소를 복사합니다.',true);
      return;
    }
    chosen = 0;
    if (action === 'copy') {
      copied = true;
      stage = Math.max(1,stage);
      tell('예제 주소를 연습 화면 안에만 복사했습니다. 실제 클립보드는 바뀌지 않습니다.',true);
    } else if (action === 'teams') panel = connected?'linked':pick===1?'paste':pick===2?'viaApp':'posts';
    else if (action === 'openSite') panel = 'source';
    else if (action === 'new') tell('새 목록은 비어 있습니다. 돌아와서 기존 목록을 바로 여는 선택을 찾아보세요.');
    else if (action === 'viaApp') {
      pick = 2;
      panel = 'viaApp';
    } else if (action === 'add' && (connected || pick>0)) {
      panel = connected?'linked':pick===2?'viaApp':'paste';
      tell('이미 있는 탭을 열었습니다. +를 더 누를 필요가 없습니다.');
    } else if (action === 'existing' || action === 'resume') {
      pick = 1;
      panel = 'paste';
      tell('제목 없는 목록 탭이 먼저 생길 수 있습니다. 이 탭에서 주소 입력을 마치세요.');
    } else if (action === 'paste') {
      pasted = copied;
      if (!copied) tell('SharePoint 원본을 열고 예제 목록 주소 복사를 먼저 누르세요.');
    } else if (action==='link' || action==='teamList') {
      if (!pasted && action!=='teamList') return tell('예제 주소를 붙여넣은 다음 화살표를 누르세요.');
      connected = true;
      stage = 2;
      panel = 'linked';
      tell('같은 대장 8건이 열렸습니다. 새로 입력한 요청은 0건입니다.',true);
    } else if (action==='compare') {
      stage = 3;
      chosen = 2;
      tell('같은 원본의 ‘'+original.title+'’입니다. 상태는 '+original.status+', 메모는 “'+original.memo+'”입니다. 예약 확정 기록은 없습니다.',true);
    } else if (['source','posts','share','add','apps','linked'].includes(action)) panel = action;
  }

  const sequence = [
    '이동 담당 A는 공항 픽업을 계속 맡습니다. 숙소 늦은 입실 확인 한 건만 B에게 넘기세요.',
    '숙소 담당 B가 Teams에서 다시 열어 인수할 일과 객실 수를 확인합니다.',
    'B가 객실 3개의 늦은 입실을 문의했다고 가정합니다. 숙소의 답이 오지 않은 상황에 맞게 상태와 메모를 고르세요.',
    'A가 원본을 다시 읽고 접수와 진행 건수를 확인합니다.',
    '담당자, 상태, 처리메모를 처음 값으로 되돌립니다.',
    '예제 복구 완료. 처음과 같은 여덟 건으로 돌아왔습니다.'
  ];
  function handoff() {
    const counts = ['접수','진행','완료'].map(s=>s+' '+rows.filter(r=>(Number(r.id)===2?working:r).status===s).length+'건');
    let controls;
    if (stage===0) controls = `<b>담당자 선택</b><div class="tl-actions">${act('ownerA','A · 03번','',draft.person==='본인')}${act('ownerB','B · 04번','',draft.person==='짝')}</div>${go('assign','담당자 저장')}`;
    else if (stage===1) controls = info('A가 B에게 넘길 말','“23일 김해공항 도착이 20시로 늦어졌습니다. 객실 3개 모두 22시 이후 입실 가능한지 확인해 주세요.”')+go('readB','B가 Teams에서 다시 열기');
    else if (stage===2) controls = `<b>상태</b><div class="tl-actions">${['접수','진행','완료'].map((s,i)=>act('state'+i,s,'',draft.status===s)).join('')}</div>
      <b>처리메모</b><div class="tl-options">${act('oldMemo',original.memo,'',draft.memo===original.memo)}${act('newMemo',waiting,'',draft.memo===waiting)}${act('assume',unconfirmed,'',draft.memo===unconfirmed)}</div>${go('save','B가 변경 내용 저장')}`;
    else if (stage===3) controls = info('A의 차례','숙소의 회신을 기다리는 동안 전체와 미완료 건수는 어떻게 달라질까요?')+go('readA','A가 SharePoint에서 다시 열기');
    else if (stage===4) controls = info('처음에 적어 둔 값','담당자 A · '+original.status+' · '+original.memo)+go('restore','예제 2번의 세 값 복구');
    else controls = info('인계와 복구 확인','담당자만 바꿨을 때 상태는 접수였습니다. B가 진행으로 바꿔도 전체 여덟 건과 미완료 여섯 건은 그대로입니다.');
    return `<div class="tl-task"><b>${Math.min(stage+1,5)} / 5</b><strong>${sequence[stage]}</strong></div>
      <div class="tl-box"><div class="tl-path">업무요청_03　›　예제 2번　·　전체 8건</div>
      <div class="tl-list${stage===2?' tl-editing':''}"><div>${info('현재 저장된 값',counts.join(' · '))}${item(working)}</div>
      <div class="tl-edit">${controls}</div></div></div>`;
  }
  function handoffAction(action) {
    if (action==='ownerA' || action==='ownerB') draft.person = action==='ownerB'?'짝':'본인';
    if (action==='assign') {
      if (draft.person!=='짝') return tell('현재 A가 맡은 일입니다. 다음 담당자로 B를 선택하세요.');
      working = {...draft};
      stage = 1;
      tell('담당자만 바뀌었습니다. B가 시작했다는 기록은 아직 없습니다.',true);
    }
    if (action==='readB') {
      stage = 2;
      tell('B가 맡은 일은 22시 이후 입실 확인입니다. 20시는 공항 도착 시각입니다. 실제 숙소에는 연락하지 않습니다.',true);
    }
    if (/^state[0-2]$/.test(action)) draft.status = ['접수','진행','완료'][Number(action.slice(-1))];
    if (action==='newMemo' || action==='oldMemo') draft.memo = action==='newMemo'?waiting:original.memo;
    if (action==='assume') draft.memo = unconfirmed;
    if (action==='save') {
      if (draft.status!=='진행') return tell('문의한 뒤 답을 기다리고 있습니다. 상태는 진행으로 골라 보세요.');
      if (draft.memo===original.memo) return tell('숙소에 문의한 사실과 회신을 기다리는 상황이 드러나도록 메모를 바꾸세요.');
      if (draft.memo!==waiting) return tell('숙소에서 답을 받지 못했습니다. 입실 확정으로 기록할 근거가 없으므로 회신 대기를 고르세요.');
      working = {...draft};
      stage = 3;
      tell('B가 기존 요청을 저장했습니다. 새 항목은 만들지 않았습니다.',true);
    }
    if (action==='readA') {
      stage = 4;
      tell('A도 진행과 새 메모를 확인했습니다. 접수 2건과 진행 4건을 합하면 계속 6건입니다.',true);
    }
    if (action==='restore') {
      working = {...original};
      stage = 5;
      tell('A · '+original.status+' · '+original.memo+'으로 돌아왔습니다. 다른 7건은 그대로입니다.',true);
    }
  }

  lab.innerHTML = `<div class="tl-top"><div><span>바다 07 가상 실습 · 실제 연락, 예약, 저장 없음</span><h3>${goal}</h3></div>${act('reset','처음부터')}</div>
    <div class="tl-feedback" role="status" aria-live="polite"></div><div class="tl-body" tabindex="-1"></div>`;
  const body = lab.querySelector('.tl-body');
  const feedback = lab.querySelector('.tl-feedback');
  function draw() {
    body.innerHTML = n===4 ? people() : n===5 ? connect() : handoff();
    feedback.textContent = note;
    feedback.className = 'tl-feedback '+tone;
  }
  lab.addEventListener('click',event=>{
    const key = event.target.closest('button[data-tl]')?.dataset.tl;
    if (!key) return;
    note = tone = '';
    if (key==='reset') reset();
    else if (n===4) chooseAudience(key);
    else if (n===5) connectAction(key);
    else handoffAction(key);
    draw();
    const next = lab.querySelector(`button[data-tl="${key}"]`) || body;
    next.focus({preventScroll:true});
    // Keep the outcome of a low button and the next direction in view inside the dialog.
    const cue = note ? feedback : lab.querySelector('.tl-task') || lab.querySelector('.tl-top');
    cue.scrollIntoView?.({block:'nearest', inline:'nearest'});
  });
  reset();
  draw();
};
