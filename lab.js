(() => {

  'use strict';

  const KEY = 'coens:lab:v2';
  const states = ['접수', '진행', '완료'];
  const columns = ['상태', '담당자', '마감일'];
  const types = ['선택', '사용자 또는 그룹', '날짜 및 시간'];
  const seats = Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(2, '0'));
  const storage = () => window.coensStorage || localStorage;
  const joinNames = ['빈 목록', '접수 1건', '접수 3건', '상태 수정 후 3건'];
  const initial = () => ({
    seat: '', columns: [], rows: [], filter: [], filtered: false, restored: false,
    joined: 0, firstChecked: false, continued: false, threeChecked: false, editedChecked: false
  });
  let root, board, dialog, seed, people, dates, state, opener;
  let saved = true;
  const has = field => state.columns.includes(field);
  const expected = id => seed.find(item => item.id === id);
  const visible = () => state.rows.filter(r => !state.filter.length || state.filter.includes(r.status));
  const matchesFields = r => r.person === expected(r.id).person && r.date === expected(r.id).date;
  const entered = () => state.rows.length === seed.length && state.rows.every(matchesFields);
  const edited = () => entered() && state.rows.every(r => r.status === expected(r.id).status);
  const firstPause = () => state.rows.length === 1 && !state.continued && state.joined < 2;
  const threePause = () => entered() && !state.threeChecked && state.joined < 3;
  const editedPause = () => edited() && !state.editedChecked;
  function currentStep() {
    if (!has('상태')) return 'build';
    if (!state.rows.length || firstPause()) return 'first';
    if (state.columns.length !== 3 || !matchesFields(state.rows[0])) return 'fields';
    if (!state.editedChecked || !edited()) return 'edit';
    return 'filter';
  }
  const correctFilter = () => state.filter.length === 2 && !state.filter.includes('완료')
    && visible().map(r => r.id).join() === '1,2';
  const options = (items, selected) => items.map(value =>
    `<option${value === selected ? ' selected' : ''}>${value}</option>`).join('');
  const choose = (name, label, items, selected, empty = '선택하세요') =>
    `<label class="rl-field"><span>${label}</span><select name="${name}">
      ${empty ? `<option value="">${empty}</option>` : ''}${options(items, selected)}</select></label>`;
  const checks = (name, label, items, selection) => `<fieldset class="rl-checks"><legend>${label}</legend>
    ${items.map(value => `<label><input type="checkbox" name="${name}" value="${value}"
      ${selection.includes(value) ? 'checked' : ''}>${value}</label>`).join('')}</fieldset>`;
  const action = (name, label, style = '', extra = '') =>
    `<button type="button" data-rl="${name}" class="rl-btn ${style}" ${extra}>${label}</button>`;

  // Only restore allowed example values. Discard extra properties even from valid rows.
  function restore(data) {
    if (!data || !Array.isArray(data.columns) || !Array.isArray(data.rows) || !Array.isArray(data.filter)) return null;
    const {seat, rows, filter} = data;
    const uniqueSubset = (values, allowed) =>
      new Set(values).size === values.length && values.every(v => allowed.includes(v));
    if (!seats.includes(seat) || !uniqueSubset(data.columns, columns) || !uniqueSubset(filter, states)
        || (data.columns.length && data.columns[0] !== '상태') || (filter.length && rows.length !== 3)
        || (data.columns.length > 1 && !rows.length) || (rows.length && !data.columns.length)
        || (rows.length > 1 && data.columns.length !== 3) || rows.length > 3) return null;
    const clean = {...initial(), seat, columns: [...data.columns], filter: [...filter]};
    for (const [index, row] of rows.entries()) {
      if (!row || row.id !== seed[index].id || !states.includes(row.status)
          || (rows.length < 3 && row.status !== '접수')
          || (row.person !== '' && (!clean.columns.includes('담당자') || !people.includes(row.person)))
          || (row.date !== '' && (!clean.columns.includes('마감일') || !dates.includes(row.date)))
          || (rows.length > 1 && (!row.person || !row.date))) return null;
      clean.rows.push({id: row.id, person: row.person, date: row.date, status: row.status});
    }
    clean.filtered = data.filtered === true && rows.length === 3;
    clean.restored = data.restored === true && clean.filtered && !filter.length;
    clean.joined = [1, 2, 3].includes(data.joined) && rows.length >= (data.joined === 1 ? 1 : 3) ? data.joined : 0;
    clean.firstChecked = clean.joined < 2 && rows.length > 0 && data.firstChecked === true;
    // Older saved lists may already contain later work. Never force a restart or credit skipped checks.
    clean.continued = clean.columns.length > 1 || (clean.firstChecked && data.continued === true);
    clean.threeChecked = clean.joined < 3 && rows.length === 3 && data.threeChecked === true;
    clean.editedChecked = rows.length === 3 && data.editedChecked === true;
    if (data.joined === undefined && rows.length === 3) {
      clean.threeChecked = rows.some(row => row.status !== '접수');
      clean.editedChecked = clean.filtered;
    }
    return clean;
  }

  function publish() {
    window.dispatchEvent(new CustomEvent('labprogress', { detail: {
      built: has('상태'), first: !!state.rows.length, fields: state.columns.length === 3,
      entered: entered(), edited: edited(), filtered: state.filtered, restored: state.restored,
      count: state.rows.length, saved, rows: state.rows.map(r => ({...r})),
      joined: state.joined, seat: state.seat, step: currentStep(), firstChecked: state.firstChecked,
      threeChecked: state.threeChecked, editedChecked: state.editedChecked, continued: state.continued
    }}));
  }

  function commit(message, focus = true) {
    if (!edited()) state.filtered = state.restored = state.editedChecked = false;
    try {
      if (state.seat) storage().setItem(KEY, JSON.stringify(state));
      else storage().removeItem(KEY);
      saved = true;
    } catch {
      saved = false;
    }
    const previous = opener?.dataset.rl;
    opener = null;
    if (dialog.open) dialog.close();
    render(message);
    // Keep keyboard focus on the corresponding control after rebuilding the table.
    if (focus) {
      const target = (previous && board.querySelector(`[data-rl="${previous}"]`)) || board.querySelector('.rl-primary')
        || board.querySelector('.rl-task');
      target?.focus({preventScroll: true});
    }
    publish();
    if (focus) window.dispatchEvent(new CustomEvent('labfocus'));
  }

  function createPanel() {
    return `<form class="rl-create" autocomplete="off">
      <h3>빈 목록 만들기</h3>
      <p>팀이 함께 사용할 대장입니다. 저장할 곳과 자리 번호를 골라 보세요.</p>
      <div class="rl-grid">
        ${choose('site', '저장 위치', ['내 목록', '교육용 팀 사이트'])}
        ${choose('seat', '자리 번호', seats)}
      </div>
      <div class="rl-preview">
        <div><small>목록 이름</small><strong data-rl-name>업무요청_□□</strong></div>
        <button type="submit" class="rl-btn rl-primary">만들기</button>
      </div>
      <p class="rl-error" role="alert"></p>
      <p class="rl-tip">실습용 예시만 선택할 수 있습니다. 실제 Microsoft 365에 목록이 만들어지거나 공유되지 않습니다.</p>
    </form>`;
  }

  function task() {
    const n = state.rows.length;
    const wrongFields = state.rows.find(r => !matchesFields(r));
    const wrongStatus = state.rows.find(r => r.status !== expected(r.id).status);
    if (!has('상태')) return ['상태 열 만들기', '기본 열인 ‘제목’에 요청 내용을 적습니다. ‘열 추가’로 처리 단계를 고를 수 있는 ‘상태’ 열을 만드세요.'];
    if (!n) return ['첫 요청 접수하기', `‘새 항목’에서 ‘${seed[0].title}’을 골라 기본 상태 그대로 저장하세요.`];
    if (firstPause()) return state.firstChecked
      ? ['여기서 멈춤 · 10분 휴식', '한 건이 접수된 것을 확인했습니다. 쉬고 돌아와 ‘휴식 후 계속’을 누르면 같은 대장에 열을 추가합니다.']
      : ['55분 점검 · 여기서 멈춤', '제목과 상태 두 열에 요청이 한 건입니다. 첫 요청을 다시 열어 저장한 상태를 확인하세요.'];
    if (!has('담당자') || !has('마감일')) {
      const next = !has('담당자') ? '담당자' : '마감일';
      return [`${next} 열 추가하기`, `‘열 추가’에서 ${next === '담당자' ? '사용자 한 명을 지정할 ‘담당자’' : '날짜만 기록할 ‘마감일’'} 열을 만드세요. 요청은 그대로 한 건입니다.`];
    }
    if (state.filter.length) {
      if (editedPause()) return ['수정한 세 건 점검하기', '필터를 지우고 세 요청의 상태를 확인한 뒤 미완료 요청을 다시 찾으세요.'];
      if (!edited()) {
        const issue = wrongFields || wrongStatus;
        const item = expected(issue.id);
        const fix = wrongFields ? `담당자는 ${item.person}, 마감일은 ${item.date}로` : `상태를 ‘${item.status}’${item.status === '진행' ? '으로' : '로'}`;
        return ['건수와 제목을 함께 확인하세요', `현재 ${visible().length}건이 보입니다. 필터를 지우고 ‘${item.title}’의 ${fix} 바꾸세요.`];
      }
      if (!correctFilter()) return ['상태 조건 다시 고르기', '점검과 계정 확인 두 건이 보여야 합니다. ‘상태 필터’에서 접수와 진행만 체크하세요.'];
      if (!state.filtered) return ['수정한 결과 확인하기', '요청을 편집해 미완료 두 건이 맞게 표시됩니다. ‘상태 필터’를 열고 지금 조건을 다시 적용하세요.'];
      return ['전체 목록으로 돌아가기', '점검과 계정 확인 두 건만 보입니다. ‘필터 지우기’를 눌러 완료한 안내문이 다시 나타나는지 확인하세요.'];
    }
    if (wrongFields) {
      const item = expected(wrongFields.id);
      return ['담당자와 마감일 입력하기', `‘${item.title}’ 옆 ‘편집’을 눌러 담당자는 ${item.person}, 마감일은 ${item.date}로 저장하세요.`];
    }
    if (n < seed.length) {
      const item = seed[n];
      return [`${n === 1 ? '두' : '세'} 번째 요청 접수하기`, `‘새 항목’에서 ‘${item.title}’을 선택하세요. 담당자는 ${item.person}, 마감일은 ${item.date}입니다. 상태는 접수로 둡니다.`];
    }
    if (threePause()) return ['여기서 멈춤 · 접수 3건', '제목은 모두 다르고 상태는 모두 접수인가요? 담당자와 마감일을 대조한 뒤 상태 수정으로 넘어가세요.'];
    if (editedPause()) return ['여기서 멈춤 · 수정 후 3건', '점검은 진행, 계정 확인은 접수, 안내문은 완료인가요? 상태를 바꿔도 요청은 세 건입니다.'];
    if (wrongStatus) {
      const item = expected(wrongStatus.id);
      return ['요청의 상태 바꾸기', `점검은 시작했고 계정 확인은 대기 중입니다. 안내문 수정은 끝났습니다. ‘${item.title}’을 편집하세요. 이 요청의 상태는 ‘${item.status}’입니다.`];
    }
    if (!state.restored) return ['미완료 요청 찾기', '먼저 실습지에 남을 건수와 제목을 예상해 적으세요. 그다음 ‘상태 필터’에서 끝나지 않은 두 상태를 선택하세요.'];
    return ['전체 3건 확인 완료', '필터를 지우니 완료한 안내문이 다시 보입니다. 필터는 현재 보이는 행만 바꾸며 원본과 접근 권한은 그대로입니다.'];
  }

  function guidance() {
    if (!has('상태')) return '‘선택’ 형식은 정해 둔 값만 받습니다. 접수, 진행, 완료를 넣고 한 번에 하나만 고르게 합니다. 새 요청의 기본값은 접수입니다.';
    if (!state.rows.length || firstPause()) return '가상 실습에서는 제목을 고릅니다. 실제 Lists에서는 제목을 직접 입력합니다. 접수는 기본값이며 이번 수업에서는 처음에 모두 접수로 저장합니다.';
    if (state.columns.length !== 3) return '‘사용자 또는 그룹’에서 여러 명 선택과 그룹 선택을 각각 끕니다. 실제 화면에서는 조직 주소록에서 한 사람을 고릅니다. 마감일에는 시간이 필요 없습니다.';
    if (state.rows.length < 3) return '열을 새로 만들어도 기존 값은 비어 있습니다. 이미 있는 요청은 ‘편집’으로 채우고 다른 요청은 ‘새 항목’에서 시작하세요.';
    return '프로젝터 점검은 진행, 계정 확인은 접수, 안내문 수정은 완료입니다. 사라진 요청을 찾으려면 필터를 지우고 세 제목을 다시 대조하세요.';
  }

  function table() {
    const rows = visible();
    const filterActive = state.filter.length > 0;
    const count = state.rows.length;
    const canAdd = has('상태') && (!count || (state.columns.length === 3 && state.rows.every(matchesFields) && count < 3));
    const canAddColumn = !has('상태') || (count && !firstPause() && state.columns.length < 3);
    const canFilter = count === 3 && !threePause() && !editedPause() && (state.threeChecked || state.joined === 3);
    const checkpoint = !filterActive && (threePause() || editedPause());
    const [title, instruction] = task();
    return `<div class="rl-task" tabindex="-1">
        <div><h4>${title}</h4><p>${instruction}</p></div>
      </div>
      <div class="rl-toolbar">
        ${canAddColumn ? action('column', '＋ 열 추가', 'rl-primary') : ''}
        ${canAdd ? action('new', '＋ 새 항목', 'rl-primary') : ''}
        ${firstPause() && !state.firstChecked ? action('reopen', '첫 요청 다시 열기', 'rl-primary') : ''}
        ${firstPause() && state.firstChecked ? '<button type="button" class="rl-btn" data-popup="rest">10분 휴식</button>' + action('resume', '휴식 후 계속', 'rl-primary') : ''}
        ${checkpoint && threePause() ? action('check-three', '접수 3건 확인 · 상태 수정으로', 'rl-primary') : ''}
        ${checkpoint && editedPause() ? action('check-edited', '수정한 3건 확인 · 필터로', 'rl-primary') : ''}
        ${canFilter ? action('filter', '상태 필터', edited() && !filterActive && !state.restored ? 'rl-primary' : '') : ''}
        ${state.restored ? '<a class="rl-btn rl-primary rl-review" href="#/lesson/1/review">복습 사본에서 혼자 풀기 →</a>' : ''}
        ${filterActive ? action('clear', '필터 지우기', 'rl-primary') : ''}
        ${filterActive ? `<span class="rl-applied">필터 <strong>${state.filter.join(' · ')}</strong></span>` : ''}
        <span class="rl-count"><b>${rows.length}건 표시</b> / 전체 ${count}건</span>
      </div>
      <table class="rl-table${count ? ' rl-filled' : ''}">
        <caption>업무요청_${state.seat} 실습 목록</caption>
        <thead><tr><th scope="col">제목</th>${state.columns.map(field => `<th scope="col">${field}</th>`).join('')}
          ${count ? '<th scope="col">작업</th>' : ''}</tr></thead>
        <tbody>${rows.map(r => `<tr data-entry="${r.id}"><th scope="row">${expected(r.id).title}</th>
          ${state.columns.map(field => `<td data-label="${field}">${field === '상태'
            ? `<span class="rl-state rl-s${states.indexOf(r.status)}">${r.status}</span>`
            : (field === '담당자' ? r.person : r.date) || '<span class="rl-blank">미입력</span>'}</td>`).join('')}
          <td class="rl-edit">${action(`edit-${r.id}`, firstPause() ? '열기' : '편집', '', `aria-label="${expected(r.id).title} ${firstPause() ? '열기' : '편집'}"`)}</td></tr>`).join('') ||
          `<tr><td class="rl-empty" colspan="${state.columns.length + 1 + Number(count > 0)}">${count ? '조건에 맞는 항목이 없습니다. 필터를 지워 보세요.' : '아직 등록한 요청이 없습니다.'}</td></tr>`}</tbody>
      </table>
      <div class="rl-extras">
      <details class="rl-guide"><summary>원리와 실제 화면 안내</summary><aside class="rl-context" aria-label="현재 과제 도움말"></aside></details>
      <details class="rl-help"><summary>도움말과 열 설정</summary><p>${guidance()}</p>
        <dl>
          <dt>제목</dt><dd>한 줄 텍스트 · 기본 열</dd>
          ${has('상태') ? '<dt>상태</dt><dd>단일 선택 · 접수, 진행, 완료 · 기본값 접수</dd>' : ''}
          ${has('담당자') ? '<dt>담당자</dt><dd>사용자 또는 그룹 · 한 명 · 그룹 제외</dd>' : ''}
          ${has('마감일') ? '<dt>마감일</dt><dd>날짜 및 시간 · 날짜만 표시</dd>' : ''}
        </dl>
      </details></div>`;
  }

  function render(message = '') {
    const location = state.seat ? `<div class="rl-name"><h3>업무요청_${state.seat}</h3><span>교육용 팀 사이트</span></div>` : '';
    const origin = state.joined ? `가상 합류 · ${joinNames[state.joined]}부터` : '가상 실습';
    board.innerHTML = `<div class="rl-meta">${location}<strong>${origin}</strong>
      <span>${saved ? (window.coensClass ? '수업 탭에만 저장' : '이 브라우저에 자동 저장') : '저장 불가'}</span></div>
      ${saved ? '' : '<p class="rl-warning" role="alert">브라우저 저장소를 사용할 수 없습니다. 새로고침하면 지금 작업한 내용이 사라질 수 있습니다.</p>'}
      <p class="rl-result" role="status">${message}</p>
      ${state.seat ? table() : createPanel()}`;
  }

  function warn(form, text, name) {
    form.querySelector('.rl-error').textContent = text;
    const field = form.querySelector(`[name="${name}"]`);
    field?.focus();
  }

  function create(event) {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    if (data.get('site') !== '교육용 팀 사이트') return warn(form, '이 실습에서는 팀이 함께 관리할 수 있도록 ‘교육용 팀 사이트’를 고릅니다. ‘내 목록’은 개인 영역에 저장됩니다.', 'site');
    if (!seats.includes(data.get('seat'))) return warn(form, '내 목록을 구별할 자리 번호를 골라 주세요.', 'seat');
    state.seat = data.get('seat');
    commit('빈 목록이 생겼습니다. ‘제목’ 열은 처음부터 들어 있습니다.');
    board.querySelector('.rl-primary').focus({preventScroll: true});
  }

  function showDialog(title, intro, html, onSave, submitLabel = '저장') {
    dialog.innerHTML = `<form autocomplete="off">
      <h3 id="rl-title">${title}</h3>
      <p id="rl-intro">${intro}</p>${html}
      <p class="rl-error" role="alert"></p>
      <div class="rl-actions">${action('cancel', '취소')}
        <button type="submit" class="rl-btn rl-primary">${submitLabel}</button>
      </div></form>`;
    const form = dialog.querySelector('form');
    form.onsubmit = event => {
      event.preventDefault();
      onSave(form, new FormData(form));
    };
    dialog.showModal();
    return form;
  }

  function addColumn() {
    const remaining = columns.filter(field => !has(field));
    const form = showDialog('열 추가', guidance(),
      `<div class="rl-grid">
        ${choose('column', '열 이름', remaining)}
        ${choose('type', '열 형식', [...types, '한 줄 텍스트'])}
      </div><div class="rl-config"></div>`,
      (form, data) => {
        const name = data.get('column');
        if (!remaining.includes(name)) return warn(form, '새 열의 이름을 고르세요.', 'column');
        if (!state.rows.length && name !== '상태') return warn(form, '먼저 상태를 기록할 열을 만듭니다. 담당자와 마감일은 첫 요청을 접수한 뒤에 추가합니다.', 'column');
        const index = columns.indexOf(name);
        if (data.get('type') !== types[index]) {
          const reason = ['값을 통일하려면 미리 정한 보기에서 고르는', '조직의 계정을 지정하려면', '시간순 정렬과 기한 비교를 하려면'][index];
          return warn(form, `${reason} ‘${types[index]}’ 형식을 고르세요.`, 'type');
        }
        if (name === '상태') {
          const missing = states.filter(value => !data.getAll('choices').includes(value));
          if (missing.length) return warn(form, `선택지에 ${missing.join(' · ')} 항목도 넣어 주세요.`, 'choices');
          if (data.get('mode') !== '단일 선택') return warn(form, '한 요청에는 현재 상태가 하나만 필요합니다. ‘단일 선택’을 고르세요.', 'mode');
          if (data.get('default') !== '접수') return warn(form, '새 요청을 열 때 처음부터 ‘접수’가 표시되도록 기본값을 지정하세요.', 'default');
        }
        if (name === '담당자' && data.get('multiple') !== '아니요') return warn(form, '이 대장은 한 사람이 책임집니다. 여러 명 선택 허용을 ‘아니요’로 지정하세요.', 'multiple');
        if (name === '담당자' && data.get('groups') !== '아니요') return warn(form, '한 개의 그룹에도 여러 사람이 속할 수 있습니다. 그룹 선택도 ‘아니요’로 지정하세요.', 'groups');
        if (name === '마감일' && data.get('time') !== '아니요') return warn(form, '하루 단위로 기한을 정합니다. 시간 포함을 ‘아니요’로 지정하세요.', 'time');
        state.columns.push(name);
        commit(name === '상태' ? '상태 열을 만들었습니다. 새 항목은 ‘접수’로 시작합니다.' : `${name} 열을 추가했습니다. 열은 ${state.columns.length + 1}개, 요청은 여전히 한 건입니다.`);
      });
    form.elements.column.addEventListener('change', event => {
      const config = {
        상태: `${checks('choices', '상태 선택지', states, [])}
          <div class="rl-grid">${choose('mode', '선택 방식', ['단일 선택', '복수 선택'])}
          ${choose('default', '기본값', states)}</div>`,
        담당자: `<div class="rl-grid">${choose('multiple', '여러 명 선택 허용', ['예', '아니요'])}
          ${choose('groups', '그룹 선택 허용', ['예', '아니요'], '아니요', '')}</div>`,
        마감일: choose('time', '시간 포함', ['예', '아니요'])
      };
      form.querySelector('.rl-config').innerHTML = config[event.target.value] || '';
    });
  }

  function openItem(row) {
    const item = row ? expected(row.id) : seed[state.rows.length];
    const canEditStatus = state.rows.length === 3 && (state.threeChecked || state.joined === 3);
    const message = canEditStatus ? '점검을 시작했고 계정 확인은 대기 중입니다. 안내문 수정은 끝났습니다.'
      : '이번 수업에서는 모든 요청을 접수로 등록합니다. 실제 Lists에서는 제목을 직접 입력하고, 편집이 허용된 상태 열에서 다른 값도 고를 수 있습니다.';
    const brief = `<div class="rl-brief"><strong>${item.title}</strong>${state.columns.length > 1
      ? `<span>${item.person} · ${item.date}</span>` : ''}</div>`;
    const title = row ? '' : choose('title', '제목', seed.map(r => r.title));
    showDialog(row ? '항목 편집' : '새 항목', message, `${brief}${title}
      <div class="rl-grid">
        ${choose('status', '상태', states, row?.status || '접수', '')}
        ${has('담당자') ? choose('person', '담당자', people, row?.person) : ''}
        ${has('마감일') ? choose('date', '마감일', dates, row?.date) : ''}
      </div>`,
      (form, data) => {
        if (!row && data.get('title') !== item.title) {
          const duplicate = state.rows.some(r => expected(r.id).title === data.get('title'));
          return warn(form, `${duplicate ? '이미 등록한 요청입니다. ' : ''}이번에는 ‘${item.title}’을 고르세요.`, 'title');
        }
        const status = data.get('status');
        if (!states.includes(status) || (!canEditStatus && status !== '접수')) return warn(form, '우선 세 요청을 모두 접수하는 것이 수업 규칙입니다. 상태를 ‘접수’로 되돌리세요.', 'status');
        const person = data.get('person') || '';
        const date = data.get('date') || '';
        if (has('담당자') && !people.includes(person)) return warn(form, '이 요청을 맡을 한 명을 지정하세요.', 'person');
        if (has('마감일') && !dates.includes(date)) return warn(form, '요청 예시에서 마감일을 확인해 선택하세요.', 'date');
        const entry = {id: item.id, status, person, date};
        if (row) Object.assign(row, entry);
        else state.rows.push(entry);
        const detail = !row ? `${item.title} 한 건을 접수했습니다. 현재 총 ${state.rows.length}건입니다.`
          : `${item.title} 항목을 수정했습니다. 전체 ${state.rows.length}건은 그대로입니다.`;
        commit(detail);
      });
  }

  function reopenFirst() {
    const row = state.rows[0];
    showDialog('첫 요청 다시 열기', '대장에 저장한 한 건입니다. 제목과 현재 상태가 맞는지 확인하세요.',
      `<div class="rl-brief"><strong>${expected(row.id).title}</strong><span class="rl-state rl-s0">${row.status}</span></div>
      <p>‘접수’는 새 항목에 처음 표시되는 기본값입니다. 저장한 뒤에도 상태를 바꿀 수 있습니다.</p>`,
      () => {
        state.firstChecked = true;
        commit('저장한 첫 요청을 다시 열어 접수 상태를 확인했습니다.');
      }, '접수 확인');
  }

  // The caller chooses a checkpoint. Only the dialog's submit action may replace local work.
  function join(stage) {
    if (!root || dialog.open || ![0, 1, 2, 3].includes(stage)) return;
    opener = document.activeElement;
    const notes = [
      '기본 제목 열이 있는 빈 목록에서 상태 열을 직접 만듭니다.',
      '제목과 상태 두 열이 있습니다. 첫 요청을 다시 열어 확인하고 휴식 후에 계속하세요.',
      '담당자와 마감일까지 입력된 세 건이 모두 접수 상태입니다. 점검 후 상태를 수정하세요.',
      '진행, 접수, 완료 한 건씩입니다. 상태를 점검하고 미완료 요청을 찾으세요.'
    ];
    const from = state.seat
      ? `기존 가상 대장 업무요청_${state.seat}의 ${state.rows.length}건과 실습 기록을 덮어씁니다. 이 작업은 되돌릴 수 없습니다.`
      : '이 선택은 가상 대장에만 적용됩니다. 실제 회사 목록은 바뀌지 않습니다.';
    showDialog(`${joinNames[stage]}부터 시작할까요?`, notes[stage],
      `<div class="rl-brief">${from}</div>
       ${choose('seat', '자리 번호', seats, state.seat)}
       ${stage ? '<p class="rl-tip">불러온 단계는 ‘가상 합류’로 표시됩니다. 직접 수행한 단계와 구분합니다.</p>' : ''}`,
      (form, data) => {
        const seat = data.get('seat');
        if (!seats.includes(seat)) return warn(form, '내 대장에 사용할 자리 번호를 고르세요.', 'seat');
        state = {...initial(), seat, joined: stage, continued: stage >= 2};
        if (stage === 1) {
          state.columns = ['상태'];
          state.rows = [{id: 1, status: '접수', person: '', date: ''}];
        } else if (stage >= 2) {
          state.columns = [...columns];
          state.rows = seed.map(({id, status, person, date}) => ({id, person, date, status: stage === 2 ? '접수' : status}));
        }
        commit(stage ? `${joinNames[stage]} 예시를 불러왔습니다. 아래 항목을 먼저 확인하세요.` : '빈 목록에 기본 제목 열이 있습니다.');
      }, state.seat ? '덮어쓰고 시작' : '이 단계부터 시작');
  }

  function filterItems() {
    showDialog('상태 필터', '현재 목록에서 선택한 상태에 해당하는 행만 표시합니다. 끝나지 않은 요청을 찾아보세요.',
      checks('filter', '표시할 상태', states, state.filter), (form, data) => {
        const selected = data.getAll('filter').filter(v => states.includes(v));
        if (!selected.length) return warn(form, '표시할 상태를 한 가지 이상 선택하세요. 모든 행을 보려면 취소 후 필터를 지우세요.', 'filter');
        state.filter = selected;
        const valid = edited() && correctFilter();
        state.filtered = valid;
        state.restored = false;
        commit(valid ? '미완료 두 건이 남았습니다. 완료한 요청은 숨겨져 있습니다.' :
          `표시된 요청 ${visible().length}건의 제목과 상태를 확인하세요. 두 건이어도 완료한 요청이 다르면 결과가 달라집니다.`);
      }, '적용');
  }

  function handleClick(event) {
    const button = event.target.closest('button[data-rl]') ||
      (!window.getSelection()?.toString() && event.target.closest('tr[data-entry]')?.querySelector('.rl-edit button'));
    if (!button) return;
    const name = button.dataset.rl;
    if (name === 'cancel') {
      dialog.close();
      opener?.focus({preventScroll: true});
      opener = null;
      return;
    }
    opener = button;
    if (name === 'reopen' || (name === 'edit-1' && firstPause())) return reopenFirst();
    if (name === 'resume') {
      state.continued = true;
      return commit('같은 대장에서 이어갑니다. 열을 추가해도 요청은 한 건입니다.');
    }
    if (name === 'check-three') {
      state.threeChecked = true;
      return commit('세 요청이 모두 접수된 것을 확인했습니다.');
    }
    if (name === 'check-edited') {
      state.editedChecked = true;
      return commit('수정한 상태를 확인했습니다. 진행, 접수, 완료가 한 건씩입니다.');
    }
    if (name === 'column') addColumn();
    if (name === 'new') openItem();
    if (name.startsWith('edit-')) openItem(state.rows.find(r => r.id === Number(name.slice(5))));
    if (name === 'filter') filterItems();
    if (name === 'clear') {
      if (state.filtered && edited() && correctFilter()) state.restored = true;
      state.filter = [];
      commit('필터를 지웠습니다. 원본 세 건이 모두 보입니다.');
    }
  }

  function mount(element) {
    if (root) return;
    root = element;
    seed = window.requestSeed;
    people = [...new Set(seed.map(r => r.person))];
    dates = [...new Set(seed.map(r => r.date))].sort();
    root.classList.add('rlab');
    root.innerHTML = `<div class="rl-board"></div>
      <dialog class="rl-dialog" aria-labelledby="rl-title" aria-describedby="rl-intro"></dialog>`;
    board = root.querySelector('.rl-board');
    dialog = root.querySelector('.rl-dialog');
    root.addEventListener('click', handleClick);
    root.addEventListener('change', event => {
      const error = event.target.closest('form')?.querySelector('.rl-error');
      if (error) error.textContent = '';
    });
    board.addEventListener('submit', create);
    board.addEventListener('change', event => {
      if (event.target.name === 'seat') {
        board.querySelector('[data-rl-name]').textContent = `업무요청_${event.target.value || '□□'}`;
      }
    });
    dialog.addEventListener('close', () => {
      if (dialog.open) return;
      dialog.replaceChildren();
      if (opener?.isConnected) opener.focus({preventScroll: true});
      opener = null;
    });
    let raw;
    let feedback = '';
    state = initial();
    try {
      raw = storage().getItem(KEY);
      // Browsers may permit reads but reject writes.
      storage().setItem(`${KEY}:test`, '1');
      storage().removeItem(`${KEY}:test`);
    } catch {
      saved = false;
    }
    if (raw != null) {
      try {
        const loaded = restore(JSON.parse(raw));
        if (!loaded) throw new Error();
        state = loaded;
        if (!edited()) state.filtered = state.restored = state.editedChecked = false;
        feedback = window.coensClass ? '이 수업 탭에 저장한 대장을 불러왔습니다.' : '이 브라우저에 저장한 대장을 불러왔습니다.';
      } catch {
        feedback = '저장된 실습 내용을 읽을 수 없습니다. 새 빈 목록에서 시작하세요.';
      }
    }
    render(feedback);
    publish();
  }

  function reset() {
    if (!root) return;
    opener = null;
    state = initial();
    commit('', false);
  }

  window.RequestLab = {mount, reset, join};

})();
