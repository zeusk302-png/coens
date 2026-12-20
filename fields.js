(() => {
  'use strict';

  const entries = [
    { title: '회의실 프로젝터 점검', due: '2026-12-22', situation: '케이블 점검을 시작했습니다.', target: '진행', hint: '점검을 시작했고 아직 끝나지 않았습니다.' },
    { title: '화상회의 계정 확인', due: '2026-12-23', situation: '요청만 받고 확인은 아직입니다.', target: '접수', hint: '계정 확인은 아직 시작하지 않았습니다.' },
    { title: '안내문 오탈자 수정', due: '2026-12-21', situation: '수정과 최종 확인을 마쳤습니다.', target: '완료', hint: '안내문은 최종 확인까지 끝났습니다.' }
  ];
  const people = [
    ['글자로 입력', '김민서', '소속 미상', '이름만 적으면 어느 팀의 김민서인지 구분하기 어렵습니다.'],
    ['주소록 선택', '김민서', '시설팀', '시설팀 김민서 한 명이 담당자가 됩니다. 다른 계정을 고르면 담당자가 바뀝니다.'],
    ['주소록 선택', '김민서', '전산팀', '지금은 전산팀 김민서 한 명만 선택됐습니다. 시설팀 계정을 다시 골라 보세요.']
  ];
  const options = ['접수', '진행', '완료'];
  function choice(kind, value, content, selected) {
    return `<button type="button" data-field="${kind}" data-value="${value}" aria-pressed="${selected}">${content}</button>`;
  }
  function steps(...values) {
    return `<ol class="steps">${values.map(value => `<li>${value}</li>`).join('')}</ol>`;
  }
  const feedback = text => `<p class="field-result" role="status" aria-atomic="true">${text}</p>`;

  window.fieldLessons = {
    26: {
      title: '담당자 열에서 한 사람만 선택하게 하세요',
      body: `<div class="field-exercise">
        ${steps(
          '열 머리글 끝의 <b>+ 열 추가</b>에서 <b>사용자 또는 그룹</b>을 고릅니다. 화면에 따라 <b>사용자</b>로 보입니다.',
          '열 이름은 <b>담당자</b>입니다. 사람과 그룹을 구분할 수 있다면 사람만 허용합니다.',
          '<b>여러 명 선택</b>을 끄고 <b>저장</b>합니다.'
        )}
        <section class="field-sample">
          <p>가상 주소록에서 <strong>시설팀 김민서</strong>를 골라 보세요.</p>
          <div class="field-people" role="group" aria-label="담당자 입력 방식 비교">
            ${people.map(([format, name, team], i) => choice('person', i, `<span>${format}</span><strong>${name}</strong><span>${team}</span>`, i === 0)).join('')}
          </div>
          ${feedback(people[0][3])}
        </section>
      </div>`
    },
    27: {
      title: '마감일은 날짜만 표시하세요',
      body: `<div class="field-exercise">
        ${steps(
          '<b>+ 열 추가</b>에서 <b>날짜 및 시간</b>을 고릅니다.',
          '열 이름에 <b>마감일</b>을 입력하고 <b>시간 포함</b>을 끄거나 <b>날짜만</b>을 선택합니다.',
          '<b>저장</b>을 누릅니다. 항목을 편집할 때 달력에서 날짜를 고를 수 있습니다.'
        )}
        <section class="field-sample">
          <p>가상 요청 세 건을 마감일순으로 정렬해 보세요.</p>
          <div class="field-order" role="group" aria-label="가상 요청 정렬">
            ${choice('sort', 'original', '등록순', true)}
            ${choice('sort', 'early', '빠른 날짜순', false)}
            ${choice('sort', 'late', '늦은 날짜순', false)}
          </div>
          <ol class="field-dates">
            ${entries.map((row, i) => `<li data-entry="${i}"><span>${row.title}</span><time datetime="${row.due}">${row.due}</time></li>`).join('')}
          </ol>
          ${feedback('처음 등록한 요청의 마감일이 가장 빠를까요?')}
        </section>
      </div>`
    },
    32: {
      title: '상황이 바뀐 두 건만 찾아 수정하세요',
      body: `<section class="field-status">
        <p>가상 대장에서 상태를 골라 보세요. Lists에서는 기존 항목을 열고 <b>편집</b>에서 상태를 바꾼 뒤 <b>저장</b>합니다.</p>
        <div class="field-records">
          ${entries.map((row, i) => `<div class="field-record">
            <strong>${row.title}</strong>
            <span>${row.situation}</span>
            <div role="group" aria-label="${row.title} 상태" data-entry="${i}">
              ${options.map(value => choice('status', value, value, value === '접수')).join('')}
            </div>
          </div>`).join('')}
        </div>
        <div class="field-check">
          ${feedback('지금은 3건 모두 접수입니다. 상태를 바꾸면 요청은 몇 건이 될까요?')}
          <button type="button" data-field="reset">처음부터</button>
        </div>
      </section>`
    }
  };

  function mark(button) {
    for (const option of button.parentElement.children) option.setAttribute('aria-pressed', String(option === button));
  }

  function reorder(section, mode) {
    const list = section.querySelector('.field-dates');
    const rows = Array.from(list.children);
    const positions = new Map(rows.map(row => [row, row.getBoundingClientRect().top]));
    rows.sort((a, b) => {
      const i = +a.dataset.entry, j = +b.dataset.entry;
      if (mode === 'original') return i - j;
      return entries[i].due.localeCompare(entries[j].due) * (mode === 'early' ? 1 : -1);
    });
    list.append(...rows);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const row of rows) {
        row.getAnimations().forEach(animation => animation.cancel());
        const dy = positions.get(row) - row.getBoundingClientRect().top;
        if (dy) row.animate([{transform: `translateY(${dy}px)`}, {transform: 'translateY(0)'}], {duration: 440, easing: 'cubic-bezier(.16,1,.3,1)'});
      }
    }
    const messages = {
      original: '등록한 순서입니다. 요청마다 저장한 마감일은 그대로입니다.',
      early: '21일이 가장 빠릅니다. 마감일을 기준으로 요청 한 줄이 함께 움직입니다.',
      late: '23일이 가장 늦습니다. 순서만 달라지고 각 요청의 마감일은 그대로입니다.'
    };
    return messages[mode];
  }

  function checkStatus(section, changed) {
    const statuses = [...section.querySelectorAll('[data-field="status"][aria-pressed="true"]')].map(button => button.dataset.value);
    const count = statuses.filter(value => value !== '접수').length;
    const incorrect = entries.findIndex((row, i) => statuses[i] !== row.target);
    if (incorrect === -1) return '두 건의 상태를 고쳤습니다. 기존 항목을 편집했으므로 요청은 그대로 3건입니다.';
    if (changed.dataset.value !== entries[changed.parentElement.dataset.entry].target) {
      return entries[changed.parentElement.dataset.entry].hint + ' 상태를 다시 골라 보세요.';
    }
    if (!count) return '세 건 모두 접수입니다. 상황이 바뀐 두 건의 상태를 수정하세요.';
    return `전체 3건 중 ${count}건의 상태가 바뀌었습니다. ${entries[incorrect].hint}`;
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('.field-sample [data-field],.field-status [data-field]');
    if (!button) return;
    const section = button.closest('section');
    const out = section.querySelector('.field-result');
    const { field, value } = button.dataset;
    if (field === 'reset') {
      section.querySelectorAll('[data-value="접수"]').forEach(mark);
      out.textContent = '다시 3건 모두 접수입니다. 상황이 바뀐 두 건을 찾아보세요.';
      return;
    }
    mark(button);
    if (field === 'person') out.textContent = people[value][3];
    if (field === 'sort') out.textContent = reorder(section, value);
    if (field === 'status') out.textContent = checkStatus(section, button);
  });
})();
