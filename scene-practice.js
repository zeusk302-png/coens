// 탭에서 비교하는 값은 교재 안의 별도 예시다. 기준 대장 8건을 읽기만 한다.
(()=>{
 'use strict';
 const state={};
 const panels={
  '1-1':['빈 대장부터 따라 해 보세요',['처음 상태','상태 열 추가','첫 요청 저장'],i=>{
   const nodes=['제목','상태'];
   return [miniTable(nodes.slice(0,i?2:1),i===2?[[caseRows[0].title,'접수']]:[]),
    ['요청 0건 · 기록할 칸은 제목 한 개입니다.','요청 0건 · 상태를 적을 자리가 생겼습니다.','요청 1건 · 새로 들어온 요청의 상태는 접수입니다.'][i]]
  }],
  '2-2':['7번에 붙여넣을 값의 순서를 바꿔 보세요',['복사한 순서','열에 맞춘 순서'],i=>[
   miniTable(['상태','구분','긴급도'],[i?['진행','이동','긴급']:['이동','진행','긴급']]),
   i?'진행은 처리 단계, 이동은 업무 종류입니다. 세 칸이 모두 맞습니다.':'입력 전 미리 보기입니다. 이동은 상태 칸의 선택지에 없습니다. 앞의 두 값을 바꿔 보세요.'
  ]],
  '3-2':['완료 묶음을 열고 닫아 보세요',['완료 접기','완료 펼치기'],i=>[
   `<div class="practice-groups">${['접수','진행','완료'].map((s,j)=>{
    const rows=caseRows.filter(r=>r.status===s),collapse=(j===2&&!i);
    return `<div><b>${collapse?'›':'⌄'} ${s}　${rows.length}건</b>${collapse?'<p>묶음 접힘</p>':rows.map(r=>`<p>${r.id}　${r.title}</p>`).join('')}</div>`
   }).join('')}</div>`,
   i?'제목 8개가 보입니다. 3번과 8번도 그대로 남아 있습니다.':'제목 6개가 보입니다. 완료 묶음 안에 숨은 2건까지 총 8건입니다.'
  ]],
  '4-0':['제출 전과 후를 비교하세요',['양식 입력 중','가상으로 한 번 제출'],i=>[
   miniTable(['연습 목록','마감일','상태'],i?[['현장 통역 일정 확인','12월 23일','접수'],['방문 자료 번역 확인','12월 24일','진행']]:[['방문 자료 번역 확인','12월 24일','진행']]),
   i?'연습 목록이 1건에서 2건으로 늘었습니다. 다음 탭에서 같은 제목을 찾아보세요.':'아직 번역 요청 1건만 있습니다. 양식을 적는 동안에는 새 요청이 보이지 않습니다.'
  ]],
  '4-2':['날짜를 골라 어느 요청이 열리는지 보세요',['23일 통역','24일 번역'],i=>[
   `<div class="practice-calendar">${['21 월','22 화','23 수','24 목','25 금'].map((d,k)=>`<div class="${k===i+2?'chosen':''}"><b>${d}</b><span>${k===2?'통역 확인':k===3?'번역 확인':''}</span></div>`).join('')}</div>`,
   i?'24일 마감 · 방문 자료 번역 확인입니다. 같은 날 아침 통역과는 다른 요청입니다.':'23일 마감 · 24일 아침에 통역이 가능한지 전날까지 확인하는 건입니다.'
  ]],
  '4-3':['색만 바뀌는지 확인하세요',['서식 끄기','긴급한 줄 강조'],i=>[
   miniTable(['제목','긴급도','상태'],[['현장 통역 일정 확인','긴급','접수'],['방문 자료 번역 확인','일반','진행']],i?0:-1),
   i?'긴급한 첫 줄에 색이 들어왔습니다. 상태는 접수로 남아 있습니다.':'강조가 사라져도 첫 번째 요청의 긴급도는 그대로입니다.'
  ]],
  '5-3':['같은 요청을 두 곳에서 열어 보세요',['문의 전','B가 문의를 기록한 뒤'],i=>[
   miniTable(['열어 본 위치','요청 제목','상태'],['A의 Teams 탭','B의 SharePoint 원본'].map(s=>[s,caseRows[1].title,i?'진행':'접수'])),
   i?'다시 열어 보니 양쪽 모두 진행입니다. 바뀐 요청은 한 건이고 숙소 답변은 아직 없습니다.':'두 화면에 보이는 한 건입니다. 교대자가 이미 있는 요청에 문의한 사실을 적는 상황을 비교해 보세요.'
  ]],
  '6-3':['대체 숙소 검토 요청의 결과를 바꿔 보세요',['가상 승인 요청','승인','거부','대기 중 항목 수정'],i=>[
   miniTable(['검토 범위','요청 상태','다음 행동'],[['미확정 객실 1개 대안 검토',['요청됨','승인','거부','취소됨'][i],['응답 기다리기','대체 숙소 확인','사유를 보고 보완','최신 값으로 재검토'][i]]]),
   ['검토자에게 판단을 요청한 상태입니다. 실제 전송은 없습니다.','검토를 시작할 수 있습니다. 객실을 확보했다는 뜻은 아닙니다.','거부 사유를 확인한 뒤 제안을 보완합니다. 숙소 요청은 계속 진행입니다.','Lists의 최신 승인에서는 바탕이 된 항목이 바뀌면 대기 중인 요청이 취소됩니다.'][i]
  ]],
  '7-1':['어떤 때 흐름을 시작할까요?',['새로 만들 때만','만들거나 수정할 때'],i=>[
   miniTable(['시각','같은 41번에 한 일','시작 여부'],[['09시 10분','처음 등록','시작'],['09시 15분','처리메모 수정',i?'시작':'지나감'],['09시 20분','담당자 변경',i?'시작':'지나감']]),
   i?'이 예에서 세 번 시작합니다. 매번 글을 올리면 같은 요청이 세 번 보일 수 있습니다.':'처음 한 번만 시작합니다. 메모와 담당자가 바뀌어도 새 글은 생기지 않습니다.'
  ]],
  '8-2':['검토자 응답에 따라 같은 줄이 어떻게 바뀔까요?',['응답 대기','승인으로 가정','거부로 가정'],i=>[
   miniTable(['연습 목록 번호','검토 결과','다음 일'],[['41 · 공항 픽업',['검토 대기','승인','거부'][i],['응답 기다리기','실제 배차 확답 확인','수하물 개수 확인'][i]],['42 · 늦은 입실','검토 대상 아님','숙소 회신 확인']]),
   ['41번만 승인을 기다립니다. 새 항목을 만들 필요가 없습니다.','승인된 것은 변경안입니다. 차량 업체의 확답은 따로 확인합니다.','거부 사유는 수하물 수량 누락입니다. 보완할 일은 같은 41번에 기록합니다.'][i]
  ]],
  '9-1':['오전 10시 요약에 넣을 범위를 고르세요',['전체','미완료만','긴급 미완료만'],i=>{
   const subset=caseRows.filter(r=>!i||(r.status!=='완료'&&(i===1||r.urgency==='긴급')));
   return [`<p class="practice-notice"><b>12월 23일 · 알림 미리 보기</b>${['전체','미완료','긴급 미완료'][i]} ${subset.length}건　·　${subset.map(r=>r.id+'번').join(', ')}</p>`,
   ['완료된 3번과 8번까지 포함되어 있습니다.','6건 중 1번과 7번이 긴급합니다. 이 조건이 교대자에게 보낼 미완료 전체입니다.','차량 요청 두 건만 보입니다. 2번 늦은 입실 등 일반 미완료 네 건도 아직 남아 있습니다.'][i]]
  }]
 };
 function miniTable(headers,rows,marked=-1){
  return `<div class="sc-table"><table><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.map((row,i)=>`<tr class="${i===marked?'practice-mark':''}">${row.map(v=>`<td>${v}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${headers.length}">아직 등록된 요청이 없습니다.</td></tr>`}</tbody></table></div>`
 }
 const opts=key=>{
  const i=state[key]||0,[title,items,show]=panels[key],[graphic,caption]=show(i);
  return `<div class="practice-heading"><b>${title}</b><div role="group" aria-label="${title}">${items.map((v,j)=>`<button data-try="${j}" aria-pressed="${i===j}">${v}</button>`).join('')}</div></div><div class="practice-output" aria-live="polite">${graphic}<p class="practice-foot">${caption}</p></div>`
 };
 window.practicePanel=key=>panels[key]?`<div data-model="${key}">${opts(key)}</div>`:'';
 document.querySelector('#sceneBody').addEventListener('click',event=>{
  const btn=event.target.closest('[data-try]');if(!btn)return;
  const panel=btn.closest('[data-model]'),key=panel.dataset.model;
  state[key]=Number(btn.dataset.try);
  panel.querySelectorAll('[data-try]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  const [visual,caption]=panels[key][2](state[key]);
  panel.querySelector('.practice-output').innerHTML=visual+`<p class="practice-foot">${caption}</p>`
 });
})();
