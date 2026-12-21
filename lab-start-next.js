// One prepared list per lesson tab. Only the two fictional examples are accepted.
window.makeStartLab = function makeStartLab(root, lesson, rows, activity) {
  'use strict';
  const titles = (rows || window.caseRows).slice(0, 2).map(row => row.title);
  const lab = document.createElement('section');
  lab.className = 'startlab';
  lab.setAttribute('aria-label', '첫 업무 요청 가상 실습');
  root.replaceChildren(lab);
  const saved = [];
  let verified = false;
  const get = selector => lab.querySelector(selector);
  const esc = text => text.replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[c]));
  const button = (key, label, style='') =>
    `<button type="button" data-sl="${key}" class="${style}">${esc(label)}</button>`;
  const pill = '<span class="sl-pill">접수</span>';
  const badge = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="m7 12 3 3 7-7"/></svg>';
  const note = '<p class="sl-note">회사에 저장되지 않는 연습용 대장입니다. 실습 창을 닫아도 같은 탭에서 이어집니다. 교재를 새로고침하면 연습 내용이 사라집니다.</p>';

  function render(help, content, focus) {
    lab.dataset.slHelp = help;
    lab.innerHTML = content + note;
    if (!focus) return;
    const target = get(focus);
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'nearest', inline:'nearest'});
  }

  function task() {
    if (!saved.length) return `
      <div class="sl-task sl-arrival">
        <div>
          <h3>공항 픽업 요청 한 건을 기록해 봅니다</h3>
          <p>기술자 세 분의 도착이 두 시간 늦어졌습니다. 아래 <b>+ 신규</b>를 누르세요.</p>
        </div>
        <div class="sl-flight">
          <span>12월 23일 김해공항 도착</span>
          <div><s>18시</s><span aria-hidden="true">→</span><b>20시</b></div>
        </div>
      </div>`;
    if (!verified) return `
      <div class="sl-task">
        <h3 tabindex="-1">요청을 저장했습니다. 전체 1건입니다.</h3>
        <p>표에서 <b>‘${esc(saved[0])}’</b>을 눌러 다시 열어 보세요. 상태가 ‘접수’인지 확인합니다.</p>
      </div>`;
    return `
      <div class="sl-task sl-success">
        <div>
          <h3 tabindex="-1">${badge} ${saved.length===1?'잘하셨습니다. 첫 요청을 다시 찾았습니다.':'숙소 요청까지 두 건을 저장했습니다.'}</h3>
          <p>오늘 실습은 여기까지입니다. ‘접수’는 요청을 받았다는 뜻입니다. ${saved.length===1?'배차는 아직 확인 전입니다.':'배차와 늦은 입실을 각각 확인해야 합니다.'}</p>
        </div>
        ${button('finish','실습 마치기','sl-primary')}
      </div>`;
  }

  function ledger(focus='') {
    const items = saved.map((title,i) =>
      `<tr><td>${button('edit'+(i+1),title,'sl-link')}</td><td>${pill}</td></tr>`
    ).join('');
    const first = !saved.length;
    const add = first || (verified && saved.length < titles.length);
    const hint = first ? '' : '<span>선택 · 더 해 보고 싶다면 숙소 요청 한 건을 추가할 수 있습니다.</span>';
    const help = first ? 'grid' : verified ? 'firstComplete' : 'firstSaved';
    render(help, `${task()}
      <div class="sl-ledger">
        <div class="sl-line"><h4>업무요청_03</h4><span class="sl-count">모든 항목 · ${saved.length}건</span></div>
        ${add ? `<div class="sl-actions">${button('add','+ 신규',first?'sl-primary':'')}${hint}</div>` : ''}
        <table aria-label="연습용 업무요청_03">
          <thead><tr><th scope="col">제목</th><th scope="col">상태</th></tr></thead>
          <tbody>${items||'<tr><td colspan="2">아직 등록한 요청이 없습니다.</td></tr>'}</tbody>
        </table>
      </div>`, focus);
  }

  function editor() {
    const title = esc(titles[saved.length]);
    const extra = saved.length===1;
    render(extra?'another':'form', `
      <div class="sl-task">
        <h3>${extra?'선택 실습 · 숙소 요청 한 건 더 적기':'공항 픽업 요청 등록하기'}</h3>
        <p>${extra?'세 분이 밤 10시 이후에 도착합니다. 객실 세 개에 늦게 들어갈 수 있는지 확인할 차례입니다. ':''}제목에 <b>‘${title}’</b>을 적거나 <b>예시 제목 넣기</b>를 누르세요.</p>
      </div>
      <form class="sl-editor" autocomplete="off" novalidate>
        <h4>업무요청_03 · 새 항목</h4>
        <div class="sl-field">
          <label for="sl-title">제목</label>
          <input type="text" id="sl-title" data-sl-text="title" maxlength="50" placeholder="여기에 제목을 입력하세요" aria-describedby="sl-warning" required>
          ${button('fill','예시 제목 넣기')}
        </div>
        <p class="sl-warning" id="sl-warning" role="alert"></p>
        <div class="sl-field"><b>상태</b><div>${pill} <span>처음 받은 요청은 ‘접수’로 시작합니다.</span></div></div>
        <div class="sl-actions">
          <button type="submit" data-sl="save" class="sl-primary">저장</button>${button('cancel','취소')}
        </div>
      </form>`, '#sl-title');
  }

  function detail(index) {
    render('review', `
      <div class="sl-task">
        <h3 tabindex="-1">저장한 요청을 다시 열었습니다</h3>
        <p>제목과 ‘접수’를 확인한 뒤 아래 <b>닫기</b>를 누르세요. 표에 같은 요청이 남습니다.</p>
      </div>
      <div class="sl-editor">
        <h4>업무요청_03 · 요청 내용</h4>
        <dl><div class="sl-field"><dt>제목</dt><dd>${esc(saved[index])}</dd></div>
          <div class="sl-field"><dt>상태</dt><dd>${pill}</dd></div></dl>
        <div class="sl-actions">${button('cancel','닫기','sl-primary')}</div>
      </div>`, '.sl-task h3');
  }

  function clearWarning() {
    get('#sl-warning').textContent = '';
    get('#sl-title').removeAttribute('aria-invalid');
  }

  lab.addEventListener('input', event => {
    if (event.target.matches('#sl-title')) clearWarning();
  });
  lab.addEventListener('submit', event => {
    event.preventDefault();
    const input = get('#sl-title');
    const required = titles[saved.length];
    if (!input || !required) return;
    // Ignore spacing differences when typing, keeping the familiar sample in the table.
    if (input.value.normalize().replace(/\s+/g,'') !== required.replace(/\s+/g,'')) {
      input.setAttribute('aria-invalid','true');
      get('#sl-warning').textContent = `‘${required}’을 입력해 주세요. ‘예시 제목 넣기’를 누르면 바로 채워집니다.`;
      input.focus();
      return;
    }
    saved.push(required);
    ledger('.sl-task h3');
  });
  lab.addEventListener('click', event => {
    const key = event.target.closest('button[data-sl]')?.dataset.sl;
    if (key === 'add') return editor();
    if (key === 'fill') {
      get('#sl-title').value = titles[saved.length];
      clearWarning();
      return get('[data-sl="save"]').focus();
    }
    if (key === 'edit1' || key === 'edit2') return detail(Number(key.slice(-1))-1);
    if (key === 'cancel') {
      if (lab.dataset.slHelp === 'review') {
        verified = true;
        return ledger('.sl-task h3');
      }
      return ledger('[data-sl="add"]');
    }
    if (key === 'finish') lab.closest('dialog')?.close();
  });
  ledger();
};
