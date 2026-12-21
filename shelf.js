(() => {
  'use strict';

  const KEY = 'coens:bridge:v1';
  const storage = () => window.coensStorage || localStorage;
  // Embedded in CSV order so that a downloaded lesson also works under file://.
  const rows = [
    ["회의실 프로젝터 점검","시설","2026-12-22","진행","긴급","화면이 5분마다 꺼집니다."],
    ["화상회의 계정 확인","전산","2026-12-23","접수","일반","회의 참석자 권한 확인"],
    ["안내문 오탈자 수정","문서","2026-12-21","완료","긴급","수정본 확인 완료"],
    ["USB 허브 구매","구매","2026-12-24","접수","일반","허브 두 개 필요"],
    ["회의실 의자 교체","시설","2026-12-21","접수","일반","바퀴 파손 확인"],
    ["점검표 양식 검토","문서","2026-12-28","진행","일반","최종 문구 검토"],
    ["강의용 노트북 점검","전산","2026-12-23","진행","긴급","화면 공유 사전 점검"],
    ["파일 정리함 구매","구매","2026-12-22","완료","일반","물품 수령"]
  ].map(([title, kind, date, status, priority, memo], i) => ({
    id: i + 1, title, kind, date, status, priority, memo,
    person: [1, 2, 6, 8].includes(i + 1) ? '본인' : '짝'
  }));
  const fields = [['kind', '구분', '선택'], ['priority', '긴급도', '선택'], ['memo', '처리메모', '여러 줄 텍스트']];
  const people = ['', '본인', '짝'];
  const views = [
    ['전체', '담당자와 상태에 관계없이 모든 요청을 표시합니다.', [], () => true],
    ['내 미완료', '담당자가 본인이고 상태가 접수 또는 진행입니다.', [1, 2, 6], r => r.person === '본인'],
    ['긴급 미완료', '긴급도는 긴급이고 상태가 접수 또는 진행입니다.', [1, 7], r => r.priority === '긴급'],
    ['기한 초과 미완료', '마감일이 2026-12-23보다 이르고 상태가 접수 또는 진행입니다. 기준일 당일은 제외합니다.', [1, 5], r => r.date < '2026-12-23']
  ];
  let dialog, body, caller, source, state;
  let saved = true;
  const action = (name, label, primary = false) =>
    `<button type="button" data-bridge-act="${name}"${primary ? ' class="br-primary"' : ''}>${label}</button>`;

  function getSource(lab, route) {
    const own = route === 0 && Array.isArray(lab?.rows) && lab.rows.length === 3 && rows.slice(0, 3).every((r, i) =>
      ['id', 'date', 'status', 'person'].every(key => lab.rows[i]?.[key] === r[key]));
    const seat = own && typeof lab.seat === 'string' && /^(0[1-9]|10)$/.test(lab.seat) ? lab.seat : '';
    // Copy only the four known exercise values. Never read company Lists or user text.
    const base = rows.slice(0, 3).map((r, i) => {
      const {id, status, date, person} = own ? lab.rows[i] : r;
      return {id, status, date, person};
    });
    return {own, seat, base};
  }

  function fresh(origin) {
    return {...origin, fields: [], filled: 0, added: false, roles: Array(5).fill(''), view: 0, checked: []};
  }

  function restore(raw) {
    const data = JSON.parse(raw);
    const subset = (arr, allowed) => Array.isArray(arr) && new Set(arr).size === arr.length && arr.every(x => allowed.includes(x));
    if (!data || !subset(data.fields, [0, 1, 2]) || ![0, 1, 2, 3].includes(data.filled)
        || (data.filled && data.fields.length !== 3) || (data.added && data.filled !== 3)
        || !Array.isArray(data.roles) || data.roles.length !== 5 || !data.roles.every(p => people.includes(p))
        || ![0, 1, 2, 3].includes(data.view) || !subset(data.checked, [1, 2, 3])) return null;
    const origin = getSource({rows: data.base, seat: data.seat}, data.own === true ? 0 : 1);
    const result = {...fresh(origin), fields: data.fields, filled: data.filled};
    if (data.added === true) {
      result.added = true;
      result.roles = data.roles;
      if (data.roles.every(Boolean)) result.view = data.view;
      if (data.roles.every((p, i) => p === rows[i + 3].person)) result.checked = data.checked;
    }
    return result;
  }

  function currentRows() {
    return rows.slice(0, state.added ? 8 : 3).map((r, i) => ({
      ...r, ...(i < 3 ? state.base[i] : {person: state.roles[i - 3]})
    }));
  }

  function describe(origin) {
    return origin.own
      ? `1회차 가상 대장${origin.seat ? ` 업무요청_${origin.seat}` : ''}에서 복사한 3건`
      : '1회차 완성 예제에서 복원한 3건';
  }

  function task(all, shown, wrong) {
    if (state.fields.length < 3) return `
      <h3>2회차 · 기존 3건에 열 세 개 더하기</h3>
      <p>각 열을 추가하세요. 같은 요청에 기록할 정보만 늘어납니다.</p>
      <div class="br-actions">${fields.map(([, label, type], i) =>
        state.fields.includes(i) ? `<span>${label} 추가됨</span>` : action(`field-${i}`, `＋ ${label} · ${type}`)).join('')}</div>`;
    if (state.filled < 3) {
      const r = rows[state.filled];
      return `<h3>2회차 · 기존 요청의 빈칸 채우기</h3>
        <p>CSV ${r.id}번 <b>${r.title}</b> · ${r.kind} · ${r.priority} · ${r.memo}</p>
        <form class="br-actions" data-fill><label>같은 제목
          <select name="target"><option value="">선택하세요</option>${rows.slice(0, 3).map(item =>
            `<option value="${item.id}">${item.title}</option>`).join('')}</select>
        </label><button class="br-primary" type="submit">빈 세 칸 채우기</button></form>`;
    }
    if (!state.added) return `<h3>2회차 · 중복 없이 8건으로 늘리기</h3>
      <p>CSV 앞 세 제목은 이미 대장에 있습니다. 새 요청만 추가하려면 어느 범위를 골라야 할까요?</p>
      <div class="br-actions">${action('all-eight', '1~8번 추가')}${action('append', '4~8번 추가')}</div>`;
    const counts = ['접수', '진행', '완료'].map(status => `${status} ${all.filter(r => r.status === status).length}건`).join(' · ');
    if (state.roles.some(person => !person)) return `<h3>2회차 · 새 요청 다섯 건의 담당자 지정</h3>
      <p>CSV에는 담당자가 없습니다. <b>1·2·6·8번은 본인</b>, <b>3·4·5·7번은 짝</b>으로 맞추세요.</p>
      <p>전체 ${all.length}건 · ${counts} · 담당자 미지정 ${state.roles.filter(p => !p).length}건</p>`;
    const [title, rule, ids] = views[state.view];
    const result = shown.length ? `${shown.map(r => r.id).join('·')}번` : '없음';
    const check = !state.view ? counts : `표시 ${result} · 예시 ${ids.join('·')}번`;
    const correction = wrong ? `<p class="br-note">담당자를 다시 확인하세요. ${state.view ? '‘전체’에서 ' : ''}${wrong.id}번 ${wrong.title}의 담당자는 ${wrong.person}입니다.</p>` : '';
    return `<h3>3회차 · 미완료 보기 검산 <span>${state.checked.length} / 3 확인</span></h3>
      <div class="br-actions" role="group" aria-label="대장 보기">${views.map(([name], index) =>
        `<button type="button" data-bridge-act="view-${index}" aria-pressed="${index === state.view}">${state.checked.includes(index) ? '✓ ' : ''}${name}</button>`).join('')}</div>
      ${state.view ? `<p>${rule}</p>` : ''}<p><b>${title} ${shown.length}건</b> · ${check}</p>${correction}`;
  }

  function spreadsheet(shown) {
    const cols = [['id', '번호'], ['title', '제목'], ['status', '상태'], ['person', '담당자'], ['date', '마감일'],
      ...fields.filter((_, index) => state.fields.includes(index))];
    return `<table><caption>연습 대장 · CSV 번호는 파일의 데이터 순서입니다.</caption>
      <thead><tr>${cols.map(([,label]) => `<th scope="col">${label}</th>`).join('')}</tr></thead>
      <tbody>${shown.map(r => `<tr data-bridge-row="${r.id}">${cols.map(([key, label], i) => {
        let value = r[key];
        if (key === 'person' && r.id > 3) {
          value = `<select data-role-row="${r.id}" aria-label="${r.id}번 ${r.title} 담당자">${people.map(p =>
            `<option value="${p}"${p === r.person ? ' selected' : ''}>${p || '선택'}</option>`).join('')}</select>`;
        }
        if (i >= 5 && r.id <= 3 && r.id > state.filled) value = '<span class="br-empty">빈칸</span>';
        return key === 'title' ? `<th scope="row">${value}</th>` : `<td data-col="${label}">${value}</td>`;
      }).join('')}</tr>`).join('') || `<tr><td colspan="${cols.length}">해당하는 요청이 없습니다.</td></tr>`}</tbody></table>`;
  }
  function render(next, commit = false, message = '') {
    const all = currentRows();
    const wrong = rows.slice(3).find(r => r.person !== state.roles[r.id - 4]);
    if (state.roles.some(p => !p)) state.view = 0;
    const [, , ids, matches] = views[state.view];
    const shown = state.view ? all.filter(r => r.status !== '완료' && matches(r)) : all;
    if (wrong) state.checked = [];
    if (state.view && !wrong && shown.map(r => r.id).join() === ids.join() && !state.checked.includes(state.view)) {
      state.checked.push(state.view);
    }
    if (commit) {
      try {
        storage().setItem(KEY, JSON.stringify(state));
        saved = true;
      } catch {
        saved = false;
      }
    }
    const saveNote = saved ? (window.coensClass ? '수업 탭에만 저장' : '이 브라우저에 저장') : '저장 차단 · 새로고침하면 연습 기록이 사라질 수 있습니다.';
    body.innerHTML = `<p class="br-origin">${describe(state)} · ${saveNote}</p>
      <section class="br-task${state.added && state.roles.every(Boolean) ? ' br-views' : ''}" tabindex="-1">${task(all, shown, wrong)}<p role="status" class="br-note">${message}</p></section>
      ${spreadsheet(shown)}
      <p class="br-footer">번호는 CSV의 데이터 순서입니다. 실제 Lists의 항목 ID와 다를 수 있습니다. 이 연습에서 적용한 보기는 회사에 공유되지 않습니다.</p>`;
    if (next) {
      const target = body.querySelector(next) || body.querySelector('.br-task button, .br-task select, [data-role-row]');
      target?.focus({preventScroll: true});
      if (target) {
        const bounds = target.getBoundingClientRect();
        if (bounds.top < dialog.querySelector('header').getBoundingClientRect().bottom || bounds.bottom > dialog.getBoundingClientRect().bottom) {
          target.scrollIntoView({block: 'center'});
        }
      }
    }
  }

  function onClick(event) {
    const button = event.target.closest('[data-bridge-act]');
    if (!button) return;
    const name = button.dataset.bridgeAct;
    if (name === 'close') return dialog.close();
    if (name === 'restart') {
      body.innerHTML = `<section class="br-task">
        <h3>다음 회차 대장을 다시 시작할까요?</h3>
        <p>현재 연습 기록만 지우고 ${describe(source)}으로 돌아갑니다. 1회차 대장은 그대로입니다.</p>
        <div class="br-actions">${action('cancel', '취소')}${action('confirm', '연습만 다시 시작', true)}</div></section>`;
      body.querySelector('button').focus();
      return;
    }
    if (name === 'cancel') return render('.br-actions button');
    if (name === 'confirm') {
      state = fresh(source);
      return render('.br-actions button', true);
    }
    if (name.startsWith('field-')) {
      const index = Number(name.slice(6));
      if (!fields[index] || state.fields.includes(index)) return;
      state.fields.push(index);
      return render('[name=target]', true);
    }
    if (name === 'all-eight') {
      body.querySelector('[role=status]').textContent = '1~3번이 중복되어 11건이 됩니다. 뒤의 다섯 건만 추가하세요.';
      return;
    }
    if (name === 'append') {
      state.added = true;
      return render(innerWidth < 900 ? '.br-task' : '[data-role-row="4"]', true);
    }
    if (name.startsWith('view-')) {
      state.view = Number(name.slice(5));
      render(`[data-bridge-act="${name}"]`, true);
    }
  }

  function setup() {
    dialog = document.createElement('dialog');
    dialog.className = 'bridge';
    dialog.setAttribute('aria-labelledby', 'bridge-title');
    dialog.innerHTML = `<header>
      <div><h2 id="bridge-title">다음 회차 대장</h2><p>1회차 원본과 회사 목록은 바뀌지 않는 별도 연습입니다.</p></div>
      ${action('restart', '다시 시작')}
      <button type="button" data-bridge-act="close" aria-label="대장 닫기" autofocus>×</button>
      </header><div class="br-body"></div>`;
    document.body.append(dialog);
    body = dialog.querySelector('.br-body');
    dialog.addEventListener('close', () => {
      if (!dialog.open && caller?.isConnected) caller.focus({preventScroll: true});
    });
    dialog.addEventListener('click', onClick);
    dialog.addEventListener('submit', event => {
      event.preventDefault();
      if (!event.target.matches('[data-fill]')) return;
      const select = event.target.elements.target;
      const r = rows[state.filled];
      if (Number(select.value) !== r.id) {
        body.querySelector('[role=status]').textContent = `CSV ${r.id}번과 같은 제목인 ‘${r.title}’을 고르세요. 기존 요청에 새 정보만 채웁니다.`;
        select.focus();
        return;
      }
      state.filled++;
      render('[name=target]', true);
    });
    dialog.addEventListener('change', event => {
      if (!event.target.matches('[data-role-row]')) return;
      const id = Number(event.target.dataset.roleRow);
      if (id < 4 || id > 8 || !people.includes(event.target.value)) return;
      const completing = state.roles.includes('');
      state.roles[id - 4] = event.target.value;
      const showViews = completing && state.roles.every(Boolean);
      render(showViews ? '[data-bridge-act="view-0"]' : `[data-role-row="${id}"]`, true);
    });
  }

  window.openBridge = (labProgress, route) => {
    if (!dialog) setup();
    if (dialog.open) return;
    source = getSource(labProgress, route);
    caller = document.activeElement;
    let loaded, warning = '';
    try {
      const raw = storage().getItem(KEY);
      if (raw) {
        try { loaded = restore(raw); } catch { loaded = null; }
        if (!loaded) warning = '저장된 연습을 읽을 수 없어 세 건부터 시작합니다.';
      }
    } catch {
      saved = false;
    }
    if (saved || !state) state = loaded || fresh(source);
    render(null, false, warning);
    dialog.showModal();
    dialog.scrollTop = 0;
  };

  window.resetBridge = () => {
    if (dialog?.open) dialog.close();
    state = null;
    try {
      storage().removeItem(KEY);
      saved = true;
    } catch {
      saved = false;
    }
  };
})();
