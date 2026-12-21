// The paired symbols are reading aids. Nothing here posts, restores, or changes work data.
(() => {
  'use strict'
  const examples = {
    outlook: [
      ['search','검색','mail','변경 메일','맨 위 검색창에 ‘김해공항’을 넣고 Enter를 누르면 관련 메일이 모입니다.'],
      ['flag','플래그','todo','다시 볼 메일','답을 기다리는 메일 위에 마우스를 올리고 깃발을 눌러 표시를 남깁니다.'],
      ['filter','필터','stack','표시한 메일','목록 위 ‘필터’에서 플래그가 있는 항목을 고르면 표시해 둔 메일만 보입니다.']
    ],
    teams: [
      ['mention','이름 지목','bell','담당자 알림','입력칸에 @를 쓰고 목록에서 동료를 골라 글을 보내면 그 사람에게 알림이 갑니다.'],
      ['reply','회신','thread','한 대화로','채널의 픽업 글 아래 ‘회신’에 답을 쓰고 보내면 원래 글에 답이 붙습니다.'],
      ['bell','활동','mention','나를 찾은 글','왼쪽 ‘활동’에서 내 이름을 지목한 알림을 누르면 해당 대화로 이동합니다.']
    ],
    onedrive: [
      ['upload','파일 업로드','cloud','온라인 초안','‘내 파일’에서 파일 업로드를 골라 PC의 안내문을 열면 온라인에 파일이 생깁니다.'],
      ['history','버전 기록','pages','이전 내용','안내문 옆 ‘…’에서 ‘버전 기록’을 열면 저장된 이전 버전을 찾을 수 있습니다.'],
      ['bin','휴지통','folder','파일 복구','왼쪽 ‘휴지통’에 삭제한 초안이 남아 있다면 파일을 선택해 ‘복원’할 수 있습니다.']
    ],
    sharepoint: [
      ['grid','사이트 콘텐츠','list','팀 대장','팀 사이트의 ‘사이트 콘텐츠’에서 업무요청_03을 누르면 팀 대장이 열립니다.'],
      ['search','사이트 검색','doc','안내문','사이트 위 검색창에 ‘동문’을 넣으면 내가 열 수 있는 관련 자료가 검색됩니다.'],
      ['star','팔로우','home','시작 페이지','사이트 이름 옆 빈 별을 누르면 시작 페이지의 팔로우 목록에서 다시 찾기 쉽습니다.']
    ],
    lists: [
      ['sort','날짜 정렬','calendar','21일 먼저','‘마감일’ 열에서 오래된 날짜부터 정렬하면 집결지 안내가 첫 줄에 옵니다.'],
      ['group','그룹화','people','본인과 짝','예시대로 담당자를 채우고 ‘담당자’ 열에서 그룹화를 고르면 본인 두 건과 짝 한 건으로 나뉩니다.'],
      ['filter','상태 필터','row','픽업 1건','‘상태’ 열의 필터에서 ‘진행’만 골라 적용하면 세 건 중 픽업만 보입니다.']
    ],
    flow: [
      ['newRow','새 항목','branch','긴급도 확인','‘만들기’에서 자동화된 흐름을 고르면 새 요청이 생길 때마다 확인하도록 정할 수 있습니다.'],
      ['pointer','직접 누르기','todo','교대 점검','인스턴트 흐름은 담당자가 실행 버튼을 누를 때 교대 점검을 시작하도록 만듭니다.'],
      ['clock','오전 9시','list','남은 일 확인','예약된 흐름에 매일 오전 9시를 지정하면 그때마다 미완료 건을 찾도록 설정할 수 있습니다.']
    ]
  }
  const symbols = {
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
    mail:'M2 5h20v14H2z M2 5l10 8L22 5',
    flag:'M5 22V4c5-5 10 5 15 0v10c-5 5-10-5-15 0',
    todo:'M9 3h6v4H9z M9 5H5v16h14V5h-4 M8 13l3 3 5-6',
    filter:'M2 4h20l-8 9v6l-4 2v-8z',
    stack:'M3 8h18v13H3z M3 8l9 7 9-7 M5 5h14 M7 2h10',
    mention:'M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0 M16 8v6c0 5 6 1 6-2a10 10 0 1 0-5 8.65',
    bell:'M6 9a6 6 0 1 1 12 0c0 4 1 6 3 8H3c2-2 3-4 3-8 M10 20a2.2 2.2 0 0 0 4 0',
    reply:'M9 5l-7 6 7 6v-4c6 0 10 2 13 7-1-8-4-11-13-11z',
    thread:'M3 3h14v7H8l-5 3z M21 13H10v6h8l3 3z M4 16v3h3',
    upload:'M4 15v5h16v-5 M12 16V3m-6 6 6-6 6 6',
    cloud:'M5 19a4 4 0 0 1-.4-8A7 7 0 0 1 18 9a5 5 0 0 1 0 10z M5 11q3-3 8 0l4-2',
    history:'M3 5v5h5 M3 10a9 9 0 1 1 1 7 M12 7v5l4 2',
    pages:'M7 3h13v14H7z M4 7v14h12 M10 8h7m-7 4h5',
    bin:'M3 6h18 M9 6V3h6v3 M5 6l1 15h12l1-15 M10 10v7m4-7v7',
    folder:'M2 5h8l2 3h10v12H2z M2 11h20',
    grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    list:'M3 4h18v16H3z M3 9h18M3 14h18M9 4v16',
    doc:'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6m-6 4h4',
    star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
    home:'M2 11l10-8 10 8 M5 9v12h14V9 M10 21v-7h4v7',
    sort:'M6 4v16 M2 16l4 4 4-4 M12 5h3m-3 6h6m-6 6h10',
    calendar:'M3 5h18v16H3z M3 10h18 M7 3v4m10-4v4M7 15h3',
    group:'M3 4h6v6H3z M13 5h8m-8 4h5 M3 14h6v6H3z M13 15h8m-8 4h5',
    people:'M11 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0M2 20c0-8 11-8 11 0 M15 5a3 3 0 1 1 0 6 M16 14q6 0 6 6',
    row:'M2 8h20v8H2z M9 8v8 M3 4h18 M3 20h18',
    newRow:'M2 3h18v7H2z M2 10v7h9 M8 3v14 M18 13v9m-4-4.5h8',
    branch:'M8 2h8v6H8z M12 8v4 M5 16v-4h14v4 M2 16h6v6H2z M16 16h6v6h-6z',
    pointer:'M8 8l13 5-5 2 4 5-3 2-4-5-2 5z M3 3l2 2m4-3v2M2 9h2m8-4 2-2M3 14l2-2',
    clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 5v7H7',
    arrow:'M2 12h19m-6-6 6 6-6 6'
  }
  const draw = id => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${symbols[id]}"/></svg>`
  window.ecoFeatures = key => {
    if(!Object.hasOwn(examples,key)) return ''
    const label = key==='flow' ? '만들기에서 고르는 세 가지 시작 방식' : '기능별 사용 예시'
    return `<dl class="ecf-strip" aria-label="${label}">${examples[key].map(([start,action,finish,result,detail])=>
      `<div><dt><span>${draw(start)}${action}</span>${draw('arrow')}<strong>${draw(finish)}${result}</strong></dt><dd>${detail}</dd></div>`
    ).join('')}</dl>`
  }
})()
