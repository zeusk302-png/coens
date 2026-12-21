// Only the supplied fictional lesson records are read. This exercise never contacts Microsoft.
window.makeFlowLab = (root, lesson, rows) => {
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
  const decisions = [
    {
      label: '언제 시작할까요?',
      options: ['항목이 만들어진 경우', '항목을 만들거나 수정한 경우', '매주 월요일 오전 9시'],
      correct: 0, note: '새로 저장한 항목만 감지합니다.',
      error: '수정이나 정해진 시각에 시작하면 새 항목 수와 실행 횟수가 달라집니다. 만들기만 감지하세요.'
    },
    {
      label: '어떤 값을 비교할까요?',
      options: ['상태가 접수와 같음', '긴급도 Id가 긴급과 같음', '긴급도 Value가 긴급과 같음'],
      correct: 2, note: '선택한 값의 글자를 읽습니다.',
      error: '상태와 긴급도는 다른 열입니다. Id는 번호이므로 글자를 비교하려면 긴급도 Value를 고르세요.'
    },
    {
      label: '어디에 작성할까요?',
      options: ['거짓 안에 작성', '참 안에 작성', '두 갈래가 합쳐진 뒤에 작성'],
      correct: 1, note: '참일 때만 제목을 넣습니다.',
      error: '거짓 안에 넣으면 일반만, 두 갈래 밖에 넣으면 모두 처리됩니다. 참 안에 작성하세요.'
    }
  ]
  const cases = [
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

  let state
  const initial = () => ({
    stage: 1, config: ['', '', ''], configured: false, on: false,
    index: 0, guesses: {}, runs: [], selected: null, edits: 0,
    activeCase: 0, answers: {}, message: '', error: false
  })
  function simulate(key) {
    if (!state.on || !tests[key] || state.runs.some(run => run.key === key)) return
    const item = tests[key]
    const match = item.urgency === '긴급'
    const record = {
      key, id: state.runs.length + 2, title: item.title, urgency: item.urgency, memo: item.memo,
      match, output: match ? '긴급 확인 | ' + item.title : ''
    }
    state.runs.push(record)
    state.selected = key
  }
  function initialize() {
    state = initial()
    if (session === 7) state.stage = 0
    if (session === 9) {
      state.config = decisions.map(d => String(d.correct))
      state.configured = state.on = true
      simulate('A')
      simulate('B')
      state.stage = 3
      state.selected = 'A'
      state.message = '지난 시간의 두 실행을 가상 기록으로 준비했습니다. 한 건씩 열어 보세요.'
    }
  }

  const button = (label, action, props = '') =>
    `<button type="button" data-fl="${action}" ${props}>${label}</button>`
  const primary = (label, action) => button(label, action, 'class="fl-main"')
  const selected = yes => `aria-pressed="${yes}"`
  function header() {
    const status = state.on ? '켜짐' : state.configured ? '꺼짐' : '준비 중'
    return `<div class="fl-head">
      <div><strong>긴급확인_03</strong><span class="fl-state" data-on="${state.on}">${status}</span></div>
      ${button('처음부터 다시', 'reset', 'class="fl-reset"')}
    </div>
    <p class="fl-caption">가상 프로젝트 ‘바다 07’ · 해외 기술자 3명, 12월 23일 김해공항 20시 도착 예정. 회사 대장에 저장하거나 배차·예약·메시지 전송을 하지 않습니다.</p>
    <div class="fl-nav" role="group" aria-label="실습 단계">
      ${stages.map((label, i) => button(`<span>${i + 1}</span>${label}`, 'stage-' + i, selected(i === state.stage))).join('')}
    </div>`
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
        ${primary('흐름 구성하기', 'stage-1')}
      </div>`
  }
  function setup() {
    const disabled = state.configured ? 'disabled' : ''
    return `<h4>픽업은 문구 작성, 숙소는 작성 건너뜀</h4>
      <p>교육용 SharePoint → 자동화연습_03 · 기존 1건은 새로 접수한 건에 포함되지 않습니다.</p>
      <div class="fl-chain">
        ${decisions.map((item, i) => {
          const value = state.config[i]
          const bad = value !== '' && Number(value) !== item.correct
          return `<label class="fl-step" data-alert="${bad}">
            <strong>${['시작', '판단', '작업'][i]}</strong>
            <span class="fl-choice">
              <span>${item.label}</span>
              <select data-choice="${i}" ${disabled}>
                <option value="">하나를 고르세요</option>
                ${item.options.map((name, n) => `<option value="${n}" ${value === String(n) ? 'selected' : ''}>${name}</option>`).join('')}
              </select>
              ${value === '' ? '' : `<small>${bad ? item.error : item.note}</small>`}
            </span></label>`
        }).join('')}
      </div>
      <div class="fl-bottom"><p>작성 입력　긴급 확인 | <b class="fl-token">제목</b></p>
        ${state.configured ? primary('두 건 시험 보기', 'stage-2') : primary('확인하고 흐름 켜기', 'activate')}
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
          return `<div class="fl-entry"><div><small>${done ? 'ID ' + done.id : '새 항목'} · ${item.category} · ${item.status} · ${item.urgency} · 마감 ${item.due}</small>
            <strong>${item.title}</strong><small>${item.memo}</small></div>
            ${done ? button(key + ' 기록 보기', 'open-' + key) : button(key + ' 저장', 'save-' + key, state.on ? 'class="fl-main"' : 'disabled')}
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
    return `<div class="fl-picks" role="group" aria-label="실행 기록 고르기">
      ${state.runs.map(run => button(`시험${run.key} · ID ${run.id} · 성공`, 'open-' + run.key, selected(active === run))).join('')}
    </div>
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
  function records() {
    return `<h4>실행 기록에서 한 건씩 읽기</h4>
      ${metrics()}${detail()}
      ${state.runs.length < 2 && state.on ? `<div class="fl-bottom">${button('남은 시험하기', 'stage-2')}</div>` : ''}
      ${session === 9 ? diagnose() : ''}
      <div class="fl-bottom fl-end">
        <p>${state.on ? '가상 흐름을 꺼도 기록은 이 창에 남습니다.' : '가상 흐름 꺼짐 · 기록은 계속 볼 수 있습니다.'}</p>
        ${state.on ? button('연습 흐름 끄기', 'stop', 'class="fl-stop"') : primary('다시 구성하기', 'reset')}
      </div>
      <p class="fl-caption">실제 흐름은 Power Automate의 ‘내 흐름’에서 상태를 확인하세요. 이 실습으로 구독이나 결제 설정은 바뀌지 않습니다.</p>`
  }
  function render(focus) {
    const page = state.stage > 1 && !state.configured
      ? `<h4>먼저 세 단계를 구성하세요</h4><p class="fl-caption">시작, 판단, 작업을 차례로 선택하면 두 건을 시험할 수 있습니다.</p>${primary('흐름 구성으로', 'stage-1')}`
      : [preflight, setup, trial, records][state.stage]()
    lab.innerHTML = header() + `<div class="fl-feedback" role="status" aria-live="polite"></div>` + page
    const status = lab.querySelector('.fl-feedback')
    if (state.message) {
      status.dataset.alert = String(state.error)
      status.textContent = state.message
    }
    if (focus) {
      const target = lab.querySelector(focus) || lab.querySelector('.fl-nav [aria-pressed=true]')
      target?.focus({ preventScroll: true })
    }
  }
  function announce(message, error = false) {
    state.message = message
    state.error = error
  }
  lab.addEventListener('change', event => {
    const control = event.target.closest('select[data-choice]')
    if (!control || state.configured) return
    const i = Number(control.dataset.choice)
    state.config[i] = control.value
    announce('')
    render(`[data-choice="${i}"]`)
  })
  lab.addEventListener('click', event => {
    const btn = event.target.closest('button[data-fl]')
    if (!btn || btn.disabled) return
    const action = btn.dataset.fl
    const [kind, arg] = action.split('-')
    let focus = `[data-fl="${action}"]`
    announce('')
    if (kind === 'reset') {
      state = initial()
      if (session === 7) state.stage = 0
      announce('연습 목록에 기준 1건만 남겼습니다. 처음부터 다시 해 보세요.')
    } else if (kind === 'stage') {
      state.stage = Number(arg)
    } else if (kind === 'example') {
      state.index = Number(arg)
    } else if (kind === 'guess') {
      state.guesses[state.index] = arg === 'yes'
    } else if (kind === 'next') {
      const n = examples.length
      let i = (state.index + 1) % n
      while (i !== state.index && state.guesses[i] !== undefined) i = (i + 1) % n
      state.index = i
    } else if (kind === 'activate') {
      const problem = decisions.findIndex((d, i) => state.config[i] !== String(d.correct))
      if (problem >= 0) {
        focus = `[data-choice="${problem}"]`
        announce(state.config[problem] === '' ? '아직 고르지 않은 칸을 채우세요.' : decisions[problem].error, true)
      } else {
        state.on = state.configured = true
        state.stage = 2
        announce('가상 흐름이 켜졌습니다. 기존 항목은 처리되지 않아 실행이 0회입니다.')
      }
    } else if (kind === 'edit' && state.on) {
      state.edits++
      announce('기존 픽업 건의 메모만 고쳤습니다. 새로 만든 항목이 없어 실행은 늘지 않습니다.')
    } else if (kind === 'save' && state.on) {
      simulate(arg)
      const last = state.runs.at(-1)
      announce(last.match ? '참 · 작성 성공 — ' + last.output + ' · 연습 대장의 배차 상태는 회신 대기입니다.' : '거짓 · 흐름은 성공했고 작성은 건너뛰었습니다. 22시 이후 입실 가능 여부는 확인이 남았습니다.')
      focus = `[data-fl="open-${arg}"]`
    } else if (kind === 'open') {
      state.selected = arg
      state.stage = 3
    } else if (kind === 'case') {
      state.activeCase = Number(arg)
    } else if (kind === 'answer') {
      state.answers[state.activeCase] = Number(arg)
    } else if (kind === 'stop') {
      state.on = false
      announce('긴급확인_03 가상 흐름을 껐습니다. 실제 계정에는 아무 변경도 없습니다.')
      focus = '.fl-end button'
    }
    render(focus)
  })
  initialize()
  render()
}
