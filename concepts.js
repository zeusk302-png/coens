(() => {
  'use strict';

  // Each diagram is independent. Opening the same slide again restores its first example.
  const shapes = {
    mail: '<rect x="3" y="6" width="26" height="20" rx="3"/><path d="m4 8 12 9L28 8M4 24l8-8m16 8-8-8"/>',
    chat: '<path d="M10 21H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h17a2 2 0 0 1 2 2v5"/><path d="M13 11h14a2 2 0 0 1 2 2v15l-5-4H13a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z"/><path d="M16 17.5h.25m4 0h.25m4 0h.25"/>',
    list: '<rect x="4" y="3" width="24" height="26" rx="3"/><path d="M4 10h24M11 10v19M4 16.3h24M4 22.7h24"/>',
    bell: '<path d="M13 6V5a3 3 0 0 1 6 0v1M6 16v-1a10 10 0 0 1 20 0v1q0 4 3 7v1H3v-1q3-3 3-7Zm6 11q4 5 8 0"/>',
    team: '<circle cx="16" cy="10" r="5"/><path d="M8 27v-2a8 8 0 0 1 16 0v2ZM8 8a4.2 4.2 0 0 0 .6 8.4M24 8a4.2 4.2 0 0 1-.6 8.4M7 19q-5 0-5 7h2m21-7q5 0 5 7h-2"/>',
    person: '<circle cx="16" cy="9" r="6"/><path d="M5 29v-1a11 11 0 0 1 22 0v1Z"/>',
    tab: '<path d="M3 27V10h5V5h11v5h10v17H3Zm1-12h24M23 5h5"/>',
    clock: '<circle cx="16" cy="16" r="13"/><path d="M16 8v8l6 3"/>',
    condition: '<path d="m16 2 14 14-14 14L2 16Z"/><path d="M13 13a3 3 0 1 1 4 2.8Q16 16 16 18m0 3v.2"/>'
  };
  const icon = name => `<svg class="cx-icon" viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
  const app = [
    ['mail','처음 받은 요청을 읽고 싶어요','Outlook','메일로 받은 요청의 원문을 엽니다. 보낸 사람과 날짜, 첨부한 사진을 함께 확인합니다.','회의실 화면이 자꾸 꺼집니다.'],
    ['chat','팀과 시간을 정하고 싶어요','Teams','한두 명에게 바로 물을 때는 채팅을, 팀에서 주제별로 논의할 때는 채널을 씁니다.','오후 두 시에 점검할까요?'],
    ['list','누가 맡았는지 알고 싶어요','Microsoft Lists','요청 한 건을 열면 담당자, 마감일, 진행 상태를 한곳에서 확인할 수 있습니다.','프로젝터 점검은 제가 맡았습니다.'],
    ['bell','반복해서 알림을 받고 싶어요','Power Automate','언제 시작할지, 어떤 일을 할지 정해 두면 같은 절차를 반복해서 실행합니다.','평일마다 점검 시간을 알려 주세요.']
  ];
  const teams = [
    ['team','팀','본점 교육팀','누가 함께 일하나요?','팀은 함께 일할 사람을 모은 공간입니다. 여기서는 교육에 참여하는 직원을 한 팀으로 묶었습니다.','교육 참가자 10명'],
    ['chat','채널','회의실 관리','무슨 주제로 이야기하나요?','팀 안에 주제별로 채널을 만듭니다. 회의실 문제와 관련된 논의는 ‘회의실 관리’에서 찾습니다.','회의실 관리, 비품 구매, 교육 일정'],
    ['tab','탭','공유','어떤 자료를 열까요?','채널 위쪽의 탭에서 필요한 내용을 바로 엽니다. 이 예에서는 공유 탭에서 점검표 파일을 찾습니다.','점검표.xlsx']
  ];
  const storage = [
    ['person','내가 쓰는 초안','업무용 OneDrive','점검표_초안.xlsx','내 업무용 저장 공간','혼자 작성하고 필요할 때 동료를 지정해 공유합니다.','내 PC에서 Teams 채팅에 새로 올린 파일도 여기에 저장됩니다.'],
    ['team','팀에서 쓰는 문서','SharePoint','회의실_점검표.xlsx','팀 사이트의 문서 라이브러리','담당자가 바뀌어도 팀이 같은 장소에서 찾아 쓸 문서를 둡니다.','내 PC에서 Teams 채널에 새로 올린 파일도 여기에 저장됩니다.']
  ];
  const flow = [
    ['clock','트리거','매일 오전 9시','언제 시작할까요?','정해 둔 시각이 되면 흐름이 시작됩니다. 이 예에서는 주말에도 오전 9시에 시작합니다.'],
    ['condition','조건','월~금 중 하루인가요?','무엇을 확인할까요?','요일을 확인합니다. 월요일부터 금요일이면 알림 작업으로 넘어가고, 토요일과 일요일은 여기서 끝납니다.'],
    ['bell','작업','내 점검 알림','어떤 일을 할까요?','조건에 맞는 날에만 나에게 “회의실 장비를 점검하세요”라는 알림을 보냅니다.']
  ];
  const pages = {
    5: {
      title: '프로젝터 점검에 어떤 앱을 쓸까요?',
      prompt:'지금 하려는 일을 하나씩 골라 보세요.',
      kind:'apps', options:app,
      label:([name,task]) => `${icon(name)}<span>${task}</span>`,
      explain:([,,name,description,example]) =>
        `<h2>${name}</h2><p>${description}</p><p class="cx-sample">“${example}”</p>`
    },
    6: {
      title: 'Teams에서 팀, 채널, 탭은 어떻게 다를까요?',
      prompt:'교육팀의 회의실 점검표를 찾는다고 생각하고 각 이름을 눌러 보세요.',
      kind:'tree', options:teams,
      label:([name,part,example]) => `${icon(name)}<span>${part}</span><strong>${example}</strong>`,
      explain:([,,,question,description,example]) =>
        `<h2>${question}</h2><p>${description}</p><p class="cx-sample">예시　${example}</p>`
    },
    7: {
      title:'점검표를 어디에 보관할까요?',
      prompt:'누가 계속 관리할 문서인지에 따라 저장할 곳을 골라 보세요.',
      kind:'file', options:storage,
      label:([name,task]) => `${icon(name)}<span>${task}</span>`,
      explain:([name,,appName,fileName,location,description,hint]) =>
        `<div class="cx-folder" aria-label="${appName}에 보관한 파일">
          <div class="cx-paper">${fileName}</div>
          <div class="cx-pocket">${icon(name)}${appName}</div>
         </div>
         <div><h2>${location}</h2><p>${description}</p><p class="cx-hint">${hint}</p></div>`
    },
    11: {
      title:'Power Automate는 어떤 순서로 일할까요?',
      prompt:'“월요일부터 금요일까지 아침 9시에 점검을 알려 주세요.”',
      kind:'flow', options:flow,
      label:([name,part,example]) => `${icon(name)}<strong>${part}</strong><span>${example}</span>`,
      explain:([,,,question,description]) => `<h2>${question}</h2><p>${description}</p>`
    }
  };
  function content(id, item) {
    const options = item.options.map((option,i) =>
      `<button type="button" data-concept="${i}" aria-pressed="${i===0}" aria-controls="cx-answer-${id}">${item.label(option)}</button>`
    ).join('');
    return `<div class="cx cx-${item.kind}" data-lesson="${id}" data-selected="0">
      <p class="cx-prompt">${item.prompt}</p>
      <div class="cx-main">
        <div class="cx-options" role="group" aria-label="${item.title}">${options}</div>
        <div class="cx-answer" id="cx-answer-${id}" aria-live="polite" aria-atomic="true">${item.explain(item.options[0])}</div>
      </div>
    </div>`;
  }
  window.appConcepts = Object.fromEntries(Object.entries(pages).map(([id,item]) =>
    [id, {title:item.title,body:content(id,item)}]
  ));
  document.addEventListener('click', event => {
    const button = event.target.closest('.cx button[data-concept]');
    if (!button) return;
    const root = button.closest('.cx');
    const item = pages[root.dataset.lesson];
    const index = button.dataset.concept;
    if (!item?.options[index] || root.dataset.selected === index) return;
    root.dataset.selected = index;
    root.querySelectorAll('[data-concept]').forEach(el => el.setAttribute('aria-pressed',String(el === button)));
    root.querySelector('.cx-answer').innerHTML = item.explain(item.options[index]);
  });
})();
