(() => {
  'use strict';

  const key = 'coens:eco:v2';
  const scenes = [
    {
      nav: '앱 찾기', product: 'Microsoft 365', title: '회사 계정으로 업무 공간 열기',
      intro: 'Microsoft 365는 메일, 문서, 대화, 업무 기록 등을 다루는 앱과 클라우드 서비스를 묶은 구독 서비스입니다. 먼저 어떤 조직의 계정으로 접속했는지 확인합니다.',
      diagram: [
        ['로그인', '회사 또는 학교 계정', '회사에서 받은 주소로 로그인합니다.'],
        ['프로필', '내 주소와 조직 확인', '개인 계정이면 회사 계정으로 전환합니다.'],
        ['앱 메뉴', '모든 앱에서 찾기', '앱 시작 관리자나 앱 메뉴에서 Lists를 찾습니다.']
      ],
      explanation: '예를 들어 “프로젝터 화면이 자꾸 꺼집니다”라는 메일의 원문과 첨부 사진은 Outlook에서 엽니다. 같은 요청도 시간을 조율할 때와 담당자를 정할 때는 필요한 기능이 다릅니다.',
      limit: '개인용 Office 구독과 회사의 사용권은 별개입니다. 앱이 없으면 계정과 모든 앱 목록을, 앱은 열리지만 교육 사이트가 없으면 해당 사이트의 접근 권한을 확인합니다.',
      guides: [['apps',0,'Microsoft 365'],['apps',1,'Outlook']]
    },
    {
      nav: '공지 남기기', product: 'Teams', title: '누가 나중에 이 대화를 찾을까요?',
      intro: '채팅은 대화할 사람을 골라 시작합니다. 채널은 팀 안에 주제별로 마련한 공간입니다. 같은 주제의 결정과 질문은 한 게시물에 답글로 모을 수 있습니다.',
      diagram: [
        ['팀', '본점 교육팀', '함께 일하는 구성원'],
        ['표준 채널', '회의실 관리', '점검 공지와 답글'],
        ['공유 탭', '점검표.xlsx', '채널에서 공유한 파일 찾기']
      ],
      explanation: '탭은 채널 위쪽에서 대화나 공유 자료 등을 열어 보는 메뉴입니다. 팀 전체가 보는 표준 채널과 달리 비공개 채널에는 초대된 구성원만 들어갑니다.',
      limit: '채널에 글을 올려도 구성원마다 알림 설정이 다릅니다. 읽었는지 꼭 확인해야 한다면 회신을 요청합니다.',
      question: '교대 근무하는 팀원 전원이 나중에 점검 시간 변경 공지와 답글을 함께 찾으려면 어디에 올릴까요?',
      choices: ['지금 근무 중인 두 사람과의 채팅','회의실 관리 표준 채널'], answer: 1,
      why: '표준 채널에는 팀원 모두가 접근할 수 있습니다. 두 사람과의 채팅은 빠른 일정 조율에는 편하지만 다음 교대자가 그 대화에 참여하고 있지 않습니다.',
      guides: [['teams',1,'채팅'],['teams',2,'팀과 채널']]
    },
    {
      nav: '파일 보관하기', product: 'OneDrive · SharePoint', title: '점검표 원본은 누가 관리할까요?',
      intro: '업무용 OneDrive는 회사 계정마다 주어지는 파일 공간입니다. SharePoint의 문서 라이브러리는 사이트 구성원이 함께 파일과 폴더를 관리하는 공간입니다.',
      diagram: [
        ['작성자 중심', '업무용 OneDrive', '나만 쓰는 초안 → 동료를 지정해 검토 요청'],
        ['팀 중심', 'SharePoint', '팀 사이트 → 문서 라이브러리 → 공용 점검표']
      ],
      explanation: 'PC에서 Teams 채팅에 새로 올린 파일은 보낸 사람의 업무용 OneDrive에, 표준 채널에 올린 파일은 팀의 SharePoint에 저장됩니다. 기존 파일의 링크만 보내면 원본 위치는 그대로입니다.',
      limit: '링크를 가진 사람이 모두 편집할 수 있는 것은 아닙니다. 공유 설정에서 링크 대상과 보기·편집 권한을 확인합니다. 조직에서 외부 공유를 막을 수도 있습니다.',
      question: '담당자가 바뀐 뒤에도 팀이 같은 위치에서 수정할 공식 점검표 원본은 어디에 둘까요?',
      choices: ['팀 사이트의 SharePoint','내 업무용 OneDrive'], answer: 0,
      why: '팀 사이트에 두면 후임자에게 사이트와 문서의 편집 권한을 주어 원본을 이어 쓸 수 있습니다. OneDrive도 공유할 수 있지만 작성자 계정의 변경이나 퇴사 시 인계 작업이 필요할 수 있습니다.',
      guides: [['apps',2,'OneDrive'],['apps',3,'SharePoint']]
    },
    {
      nav: '요청 관리하기', product: 'Excel · Microsoft Lists', title: '계산과 진행 관리, 무엇이 중심인가요?',
      intro: 'Excel은 셀에 값이나 수식을 넣어 계산합니다. Lists는 요청 한 건을 하나의 항목으로 저장합니다. 각 열에는 날짜, 선택지처럼 입력할 값의 종류를 지정합니다.',
      diagram: [
        ['Excel  ·  셀과 수식', '평균 점검 시간', '10분, 20분, 30분 → 평균 20분'],
        ['Lists  ·  항목과 열', '프로젝터 점검 1건', '담당자 본인 · 상태 진행 · 기한 12월 22일']
      ],
      explanation: '두 도구 모두 공동 편집과 정렬, 필터를 지원합니다. Lists에서는 ‘상태’ 열을 선택형으로 만들고 ‘접수·진행·완료’ 중 하나만 고르게 해 표현을 통일할 수 있습니다.',
      limit: 'Lists에서 ‘진행’만 보이게 해도 다른 항목의 접근 권한은 그대로입니다. 복잡한 셀 간 계산이나 가정별 수치 분석은 Excel이 편리합니다.',
      question: '요청마다 조직의 사용자 목록에서 담당자를 지정하고, 같은 양식으로 상태를 갱신하려면 어느 도구가 더 적합할까요?',
      choices: ['Excel 통합 문서','Microsoft Lists 목록'], answer: 1,
      why: 'Lists의 사용자 열은 조직 계정을 지정하고 선택 열은 상태 값을 통일합니다. Excel도 드롭다운 목록을 만들 수 있지만 일반 셀에 이름을 입력하는 것만으로 조직 계정이 지정되지는 않습니다.',
      guides: [['apps',4,'Excel'],['lists',1,'Lists 열 종류'],['lists',3,'항목 편집']]
    },
    {
      nav: '알림 예약하기', product: 'Power Automate', title: '흐름이 시작되면 매번 알림이 올까요?',
      intro: '자동화 절차 하나를 ‘흐름’이라고 합니다. 흐름은 정해 둔 계기로 시작하고, 조건에 따라 실행할 작업을 고릅니다. 아래 예시의 일정과 요일은 모두 한국 시간 기준입니다.',
      diagram: [
        ['트리거 · 시작', '매일 오전 9시', '토요일과 일요일도 포함'],
        ['조건 · 판단', '월~금인가요?', '예 → 작업으로 이동 / 아니요 → 종료'],
        ['작업 · 실행', '내게 알림 보내기', '“회의실 장비를 점검하세요.”']
      ],
      explanation: '여기서는 반복 일정을 트리거로 정했습니다. 일정 외에도 사람이 버튼을 누르거나 새 항목이 생기는 사건으로 흐름을 시작할 수 있습니다.',
      limit: '요일만 검사하므로 평일 공휴일에도 알림이 갑니다. 휴일 제외 규칙을 따로 정해야 합니다. 실제 실행 결과와 오류는 실행 기록에서 확인합니다.',
      question: '이 흐름이 켜져 있고 정상 작동한다면 토요일 오전 9시에는 어떻게 될까요?',
      choices: ['시작하지 않는다','시작하고 알림을 보낸다','시작하고 알림 없이 끝난다'], answer: 2,
      why: '트리거는 매일 실행되므로 토요일에도 시작합니다. 토요일은 월~금에 해당하지 않아 ‘아니요’로 끝납니다. 실행 기록이 있어도 알림 작업은 건너뛸 수 있습니다.',
      guides: [['automate',1,'흐름 만들기'],['automate',3,'조건과 반복'],['automate',2,'테스트']]
    }
  ];

  function read() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(key)); } catch { /* 저장을 차단한 브라우저에서도 실습 가능 */ }
    const current = Number.isInteger(saved?.current) && scenes[saved.current] ? saved.current : 0;
    const answers = scenes.map((s,i) => {
      const a = saved?.answers?.[i];
      return Number.isInteger(a) && s.choices?.[a] ? a : null;
    });
    return { current, answers };
  }

  window.mountEcosystem = function (root) {
    let state = read();
    function update() {
      const correct = scenes.filter((s,i) => s.choices && state.answers[i] === s.answer).length;
      root.querySelector('.eco-count').textContent = `맞힌 문제 ${correct} / 4`;
      root.querySelectorAll('[data-eco-scene]').forEach((button,i) => {
        const answered = state.answers[i] !== null;
        button.setAttribute('aria-pressed', String(state.current === i));
        const good = answered && state.answers[i] === scenes[i].answer;
        button.querySelector('small').textContent = answered ? (good ? '정답' : '재도전') : '';
        button.classList.toggle('eco-retry', answered && !good);
      });
      window.dispatchEvent(new CustomEvent('ecoprogress',{detail:{ correct, total:4 }}));
    }

    function save() {
      try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* 현재 화면의 상태만 유지 */ }
    }

    function feedback() {
      const s = scenes[state.current];
      const choice = state.answers[state.current];
      const answered = choice !== null;
      const right = choice === s.answer;
      root.querySelectorAll('[data-eco-choice]').forEach((button,i) => {
        button.setAttribute('aria-pressed',String(i === choice));
        button.classList.toggle('eco-wrong',i === choice && !right);
      });
      root.querySelector('.eco-result').innerHTML = answered ? `
        <div class="eco-response ${right ? '' : 'eco-wrong'}">
          <strong>${right ? '맞았습니다' : '오답입니다. 정답을 확인하세요'} · ${s.choices[s.answer]}</strong>
          <p>${s.why}</p>
          <button type="button" data-eco-again>다시 도전</button>
        </div>` : '';
    }

    function show() {
      const n = state.current;
      const s = scenes[n];
      const paired = s.diagram.length === 2;
      root.querySelector('.eco-scene').innerHTML = `
        <div class="eco-tag">${s.product}</div>
        <h3 tabindex="-1">${s.title}</h3>
        <p>${s.intro}</p>
        <ol class="eco-map ${paired ? 'eco-pair' : ''}" aria-label="${paired ? '도구 비교' : '작동 방식'}">
          ${s.diagram.map(([name,action,note])=>`<li><span>${name}</span><strong>${action}</strong><p>${note}</p></li>`).join('')}
        </ol>
        <p>${s.explanation}</p>
        ${s.choices ? `
          <div class="eco-quiz" role="group" aria-labelledby="eco-question">
            <div class="eco-tag">가상 사례 · 문제 ${n} / 4</div>
            <h4 id="eco-question">${s.question}</h4>
            <div class="eco-choices">${s.choices.map((choice,i)=>`<button type="button" data-eco-choice="${i}">${choice}</button>`).join('')}</div>
            <div class="eco-result" role="status" aria-live="polite" aria-atomic="true"></div>
          </div>` : `<a class="eco-login" href="https://www.microsoft365.com/" target="_blank" rel="noopener noreferrer">Microsoft 365 열기 <span>(새 창)</span></a>`}
        <p class="eco-limit"><strong>${n ? '주의할 점' : '앱이 안 보일 때'}</strong> ${s.limit}</p>
        <div class="eco-tail">
          <div class="eco-guides"><span>기능과 한계</span>${s.guides.map(([id,index,name])=>`<button type="button" data-guide="${id}" data-index="${index}">${name}</button>`).join('')}</div>
          ${scenes[n+1]?`<button type="button" data-eco-next>다음 · ${scenes[n+1].nav} <span aria-hidden="true">→</span></button>`:''}
        </div>`;
      if(s.choices) feedback();
      update();
    }

    root.innerHTML = `<div class="eco-wrap">
      <div class="eco-side">
        <div class="eco-menu" role="group" aria-label="작업 선택">
          ${scenes.map((s,i)=>`<button type="button" data-eco-scene="${i}"><span>0${i+1}</span>${s.nav}<small></small></button>`).join('')}
        </div>
        <div class="eco-count"></div>
      </div>
      <div class="eco-scene"></div>
    </div>`;
    root.querySelector('.eco-wrap').addEventListener('click', event => {
      const button = event.target.closest('button');
      if(!button) return;
      if(button.hasAttribute('data-eco-next') || button.hasAttribute('data-eco-scene')) {
        state.current = button.hasAttribute('data-eco-next') ? state.current + 1 : Number(button.dataset.ecoScene);
        save();
        show();
        const heading = root.querySelector('.eco-scene h3');
        heading.focus({preventScroll:true});
        const top = heading.getBoundingClientRect().top;
        if(top < 95 || top > innerHeight * .4) heading.scrollIntoView({block:'start', behavior:'instant'});
      } else if(button.hasAttribute('data-eco-choice') || button.hasAttribute('data-eco-again')) {
        const retry = button.hasAttribute('data-eco-again');
        state.answers[state.current] = retry ? null : Number(button.dataset.ecoChoice);
        save();
        feedback();
        update();
        if(retry) root.querySelector('[data-eco-choice]').focus();
        else root.querySelector('.eco-response').scrollIntoView({block:'nearest',behavior:'instant'});
      }
    });
    window.resetEcosystem = function () {
      try { localStorage.removeItem(key); } catch { /* 브라우저 저장을 사용할 수 없음 */ }
      state = {current:0, answers:scenes.map(() => null)};
      show();
    };
    show();
  };
})();
