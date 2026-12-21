(() => {
  'use strict';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[c]);
  const button = (key, label, style = '', current = false) =>
    `<button type="button" data-ll="${key}" class="${style}"${current ? ' aria-current="true"' : ''}>${esc(label)}</button>`;
  const field = (key, label, options, value) =>
    `<label>${esc(label)}<select data-ll-field="${key}">${options.map(([v, text]) =>
      `<option value="${esc(v)}"${v === value ? ' selected' : ''}>${esc(text)}</option>`).join('')}</select></label>`;
  const pick = (key, label, values) => field(key, label, [['', '선택하세요'], ...values.map(v => [v,v])], '');
  const ids = rows => rows.length ? rows.map(r => r.id).join('·') + '번' : '해당 없음';
  const date = value => value.slice(5).replace('-', '/');

  window.makeListsLab = (root, lesson, rows) => {
    const board = document.createElement('section');
    board.className = 'listlab';
    board.setAttribute('aria-label', '바다 07 · 업무요청_03 가상 실습');
    root.replaceChildren(board);
    const source = rows.map(r => ({...r})).sort((a,b) => a.id-b.id);
    const editing = Number(lesson) === 2;
    const categories = [...new Set(source.map(row => row.category))];
    const checks = [
      '기술자 3명의 23일 김해공항 도착이 2시간 늦어졌습니다. 22일 마감인 새 배차 회신이 아직 없습니다.',
      '숙소에는 22시 이후 도착할 예정입니다. 오늘 들어갈 객실 세 개의 입실 가능 여부를 확인할 차례입니다.',
      '24일 7시 숙소에서 출발해 현장 동문에 모입니다. 안내 수신은 확인됐고 차량 배정은 별도로 확인합니다.',
      '현장에서 무전기 세 대를 요청했습니다. 견적에 충전기가 포함되는지도 확인해야 합니다.',
      '후속 인원의 객실 한 개를 이틀 더 쓸 수 있는지 확인합니다. 오늘 입실할 세 객실과 구분하세요.',
      '본점과 현장에 있는 두 일정표의 방문 날짜를 대조하고 있습니다. 날짜 일치 여부는 아직 확인 중입니다.',
      '24일 7시 숙소 출발용 대체 차량을 오늘 확인합니다. 김해공항에서 데려올 차량과 구분하세요.',
      '조끼 세 벌을 세고 인수까지 확인했습니다. 견적만 요청한 무전기와 진행 상태를 구분하세요.'
    ];
    const original = {status:'', person:'', urgency:'', date:''};
    const views = [
      ['내 미완료', '본인이 맡은 접수와 진행을 찾으세요. 김해공항 배차 회신 외에 무엇을 확인해야 할까요?', {person:'본인'}],
      ['긴급 미완료', '모든 담당자의 긴급한 접수와 진행을 찾으세요. 오늘 밤 픽업과 내일 아침 출근을 각각 누가 맡았나요?', {urgency:'긴급'}],
      ['기한 초과 미완료', '2026년 12월 23일 전까지 확인하기로 한 접수와 진행을 찾으세요. 숙소 두 요청 중 어느 것이 기한을 넘겼나요?', {date:'2026-12-23'}]
    ];
    let count, saved, target, filters;
    const ax = selector => board.querySelector(selector);
    const feedback = (text, warning = false) => {
      const el = ax('.ll-note');
      el.classList.toggle('ll-warning', warning);
      el.textContent = text;
    };
    const head = (title, progress) => `
      <div class="ll-bar"><strong>${title}</strong><span>${progress}</span>${button('reset','처음부터')}</div>
      <p class="ll-small">바다 07 · 2026년 12월 23일 아침을 가정한 가상 실습입니다. 회사 목록에 저장되지 않으며 교재를 새로고침하면 기록이 사라집니다.</p>`;
    const notice = '<p role="status" aria-live="polite" aria-atomic="true" class="ll-note"></p>';
    const showTable = (list, canEdit) => {
      const columns = ['번호와 제목','상태','담당자','마감일','구분','긴급도'];
      if (editing) columns.push('처리메모');
      if (canEdit) columns.push('작업');
      ax('.ll-result').innerHTML = `
        <div class="ll-count"><strong>${list.length}건</strong> ${ids(list)}</div>
        ${list.length ? `<table><caption>업무요청_03 · 날짜는 2026년 월/일</caption>
          <thead><tr>${columns.map(c => '<th scope="col">'+c+'</th>').join('')}</tr></thead>
          <tbody>${list.map(r => {
            const cells = [r.status, r.person, date(r.date), r.category, r.urgency];
            if (editing) cells.push(r.memo);
            return `<tr><th scope="row"><span>${r.id}</span> ${esc(r.title)}</th>
              ${cells.map((v,i) => `<td data-label="${columns[i+1]}">${esc(v || '—')}</td>`).join('')}
              ${canEdit ? `<td><button type="button" data-ll="edit-${r.id}" aria-label="${esc(r.title)} 편집">편집</button></td>` : ''}</tr>`;
          }).join('')}</tbody></table>` : '<p>조건에 맞는 요청이 없습니다. ‘모든 항목’을 눌러 여덟 건으로 돌아오세요.</p>'}`;
    };
    function drawRows(message = '') {
      const r = source[count];
      const list = source.slice(0, Math.max(3, count)).map((item,i) =>
        i < count ? item : {...item, category:'', urgency:'', memo:''});
      board.innerHTML = head('해외 기술자 입국과 현장 준비', `${count} / 8건 확인`) +
        (r ? `<div class="ll-task"><h3>${r.id}번 · ${esc(r.title)}</h3>
          <p>${checks[count]}</p>
          <p>${[r.person, date(r.date)+' 마감', r.status, r.category, r.urgency].map(esc).join(' · ')}</p>
          <p>처리메모에서 ‘${esc(r.memo)}’를 고르세요.</p></div>
          <div class="ll-bar ll-action"><strong>표에 같은 제목이 있나요?</strong>${button('add','＋ 새 항목 추가','ll-primary')}</div>
          <div class="ll-editor"></div>` :
          '<div class="ll-task"><h3>세 건 편집과 다섯 건 추가를 마쳤습니다.</h3><p>접수 3건, 진행 3건, 완료 2건입니다. 짝에게 23일 20시 김해공항 도착과 24일 7시 숙소 출발 차량의 담당자와 회신 여부를 각각 말해 보세요.</p></div>') +
        notice + '<div class="ll-result"></div>';
      showTable(list, !!r);
      feedback(message || '아래 표의 제목을 먼저 읽고, 해당 줄의 편집과 새 항목 추가 중 하나를 고르세요.');
    }
    function openItem(key) {
      const r = source[count];
      if (!r) return;
      if (key === 'add' && count < 3) {
        feedback(`‘${r.title}’은 이미 있습니다. 표에서 같은 제목 오른쪽의 ‘편집’을 누르세요.`,true);
        return;
      }
      if (key !== 'add' && count >= 3) {
        feedback('이번 요청은 아직 표에 없습니다. 기존 제목을 유지하고 ‘＋ 새 항목 추가’를 누르세요.',true);
        return;
      }
      if (key !== 'add' && key !== 'edit-'+r.id) {
        feedback(`지금 처리할 제목은 ‘${r.title}’입니다. 제목을 다시 대조하세요.`,true);
        return;
      }
      ax('.ll-action').hidden = true;
      ax('.ll-editor').innerHTML = `<h3>${count<3?'항목 편집':'새 항목'} · ${esc(r.title)}</h3>
        <div class="ll-fields">${count<3 ? '' : pick('person','담당자',['본인','짝'])}
        ${pick('category','구분',categories)}${pick('urgency','긴급도',['일반','긴급'])}
        ${pick('memo','처리메모',[source[(count+1)%8].memo, source[(count+2)%8].memo, r.memo].sort((a,b) => a.localeCompare(b,'ko')))}</div>
        <div class="ll-bar">${button('submit','저장','ll-primary')}${button('back','취소')}</div>`;
      feedback('위의 요청을 보고 빈칸을 채우세요. 제목과 마감일, 상태는 연습용으로 미리 넣었습니다.');
      ax('select').focus({preventScroll:true});
    }
    function submitRow() {
      const r = source[count];
      for (const select of board.querySelectorAll('select')) {
        if (r[select.dataset.llField] !== select.value) {
          feedback(`${select.parentElement.firstChild.textContent} 칸을 위의 요청과 맞춰 보세요. 아직 저장하지 않았습니다.`,true);
          select.focus({preventScroll:true});
          return;
        }
      }
      count++;
      drawRows(count === 8 ? '공항 픽업은 본인, 현장 출근은 짝이 회신을 기다립니다. 동문 안내는 수신 확인까지 끝났습니다.' :
        count < 4 ? `${r.id}번을 편집했습니다. 요청은 여전히 세 건입니다. 다음 제목을 찾아보세요.` :
        `${r.id}번을 추가해 총 ${count}건입니다. 다음 요청으로 넘어가세요.`);
    }
    function matches(rule) {
      return source.filter(r =>
        (!rule.status || (rule.status === 'open' ? ['접수','진행'].includes(r.status) : r.status === rule.status)) &&
        (!rule.person || r.person === rule.person) && (!rule.urgency || r.urgency === rule.urgency) &&
        (!rule.date || r.date < rule.date));
    }
    function drawViews(message = '') {
      const current = views[target];
      const complete = saved.every(Boolean);
      board.innerHTML = head('교대할 때 열어 볼 개인 보기 만들기', `${saved.filter(Boolean).length} / 3개 저장`) +
        `<div class="ll-bar ll-tabs">${button('all','모든 항목','',target===-1)}
         ${views.map(([label],i) => button('view-'+i,(saved[i]?'✓ ':'')+label,'',target===i)).join('')}</div>
         <div class="ll-task"><h3>${current ? current[0] : complete ? '여덟 건으로 돌아왔습니다' : '연습할 보기 이름을 누르세요'}</h3>
         <p>${current ? current[1] : complete ? '세 보기에 모두 나온 공항 픽업은 한 요청입니다. 22일이 배차 확인 마감이고 23일 20시가 도착 예정입니다.' : '아직 저장하지 않은 이름을 누르면 조건을 처음부터 맞춰 볼 수 있습니다.'}</p></div>
         ${current ? `<div class="ll-fields">
           ${field('status','상태',[['','전체'],['open','접수와 진행'],['진행','진행만'],['접수','접수만'],['완료','완료만']],filters.status)}
           ${field('person','담당자',[['','전체'],['본인','본인'],['짝','짝']],filters.person)}
           ${field('urgency','긴급도',[['','전체'],['긴급','긴급'],['일반','일반']],filters.urgency)}
           ${field('date','마감일',[['','제한 없음'],['2026-12-23','2026. 12. 23. 전'],['2027-01-13','2027. 1. 13. 전']],filters.date)}
          </div><div class="ll-bar">${button('save',saved[target]?'조건 다시 확인':'개인 보기 저장','ll-primary')}
          ${button('restore',saved[target]?'저장한 조건 복원':'조건 지우기')}
          ${saved[target] && !complete ? button('next','다음 보기 연습') : ''}</div>` : ''}` +
        notice + '<div class="ll-result"></div>';
      showTable(matches(filters), false);
      feedback(message || (current ? '조건을 고르면 아래 표가 곧바로 바뀝니다. 제목과 건수를 확인하고 저장하세요.' :
        '필터를 모두 풀었습니다. 저장한 보기는 그대로 남습니다.'));
    }
    function saveView() {
      const [name,,specific] = views[target];
      const rule = {...original, status:'open', ...specific};
      const wrong = Object.keys(rule).find(key => filters[key] !== rule[key]);
      if (wrong) {
        const hints = {
          status:'상태를 ‘접수와 진행’으로 맞추세요. 지금은 건수가 같아도 새 접수가 들어오면 결과가 달라집니다.',
          person:rule.person ? '담당자를 본인으로 골라 보세요.' : '짝의 일도 포함하려면 담당자를 전체로 돌리세요.',
          urgency:rule.urgency ? '긴급도에서 긴급을 골라 보세요.' : '긴급도를 전체로 돌려 일반 요청도 포함하세요.',
          date:rule.date ? '기준일은 2026년 12월 23일입니다. 1월 기준으로 보면 미완료 여섯 건이 모두 기한을 넘깁니다.' : '이 보기에서는 마감일을 제한하지 않습니다.'
        };
        feedback(hints[wrong] + ' 저장한 조건은 바뀌지 않았습니다.',true);
        return;
      }
      saved[target] = {...filters};
      const list = matches(filters);
      const report = ['공항 픽업, 22시 이후 입실, 방문 일정표를 확인합니다.','공항 차량과 출근 차량은 모두 회신 대기 중입니다.','기한이 지난 숙소 요청은 후속 인원의 객실 한 개 연장입니다.'];
      drawViews(`‘${name}’ ${list.length}건을 저장했습니다. ${ids(list)}입니다. ${report[target]} ` +
        (target === 2 ? '마감일을 1월 13일 전으로 바꿔 여섯 건을 확인한 뒤 ‘저장한 조건 복원’을 눌러 보세요.' :
          saved.every(Boolean) ? '모든 항목을 눌러 여덟 건으로 돌아가세요.' : '체크 표시가 없는 다음 보기를 열어 보세요.'));
    }
    function start() {
      count = 0;
      target = 0;
      saved = [null,null,null];
      filters = {...original};
      if (editing) drawRows();
      else drawViews();
    }
    board.addEventListener('change', event => {
      if (editing || !event.target.matches('select[data-ll-field]')) return;
      filters[event.target.dataset.llField] = event.target.value;
      const list = matches(filters);
      showTable(list,false);
      feedback(`현재 ${list.length}건 · ${ids(list)}. ` + (saved[target] ?
        '비교 중입니다. 저장한 보기에는 영향을 주지 않습니다.' : '원하는 조건을 모두 맞췄다면 개인 보기를 저장하세요.'));
    });
    board.addEventListener('click', event => {
      const key = event.target.closest('button[data-ll]')?.dataset.ll;
      if (!key) return;
      if (key==='reset') start();
      else if (editing) {
        if (key==='back') drawRows('입력을 취소했습니다. 표는 그대로입니다.');
        else if (key==='submit') submitRow();
        else openItem(key);
      } else if (key==='save') saveView();
      else {
        if (key==='all') target = -1;
        if (key==='next') target = saved.findIndex(s => !s);
        if (key.startsWith('view-')) target = Number(key.slice(5));
        filters = {...(saved[target] || original)};
        drawViews(saved[target] ? '저장한 조건으로 다시 열었습니다. 아래 제목과 건수를 대조하세요.' : '');
      }
      if (board.getBoundingClientRect().top < 0) board.scrollIntoView({block:'start'});
    });
    start();
  };
})();
