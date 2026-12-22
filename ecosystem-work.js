// Short, self-contained explanations for the first 30 minutes. No live connectors or user data.
(()=>{
 'use strict'
 const paths={
  form:'M4 3h24v26H4z M9 10l2 2 4-5 M18 10h5 M9 20l2 2 4-5 M18 20h5',
  note:'M7 3h20v26H7z M4 8h6 M4 16h6 M4 24h6 M14 10h8 M14 16h8 M14 22h4',
  task:'M3 4h26v24H3z M3 11h26 M16 11v17 M7 16h5 M7 21h3 M20 16h5',
  spark:'M14 3Q15 15 27 16Q15 17 14 29Q13 17 1 16Q13 15 14 3Z M25 2v8 M21 6h8',
  plan:'M4 4h24v24H4z M9 10h14 M9 16h14 M9 22h6',
  flow:'M3 3h13v7H3z M16 22h13v7H16z M9 10v6h14v5 M19 17l4 4 4-4',
  chart:'M5 27h23 M7 22v-7h4v7 M15 22V4h4v18 M23 22V9h4v13',
  fork:'M16 2l8 8-8 8-8-8z M8 10H5v11 M24 10h3v11 M2 21h7v8H2z M23 21h7v8h-7z',
  arrow:'M3 16h25 M19 7l9 9-9 9'
 }
 const icon=k=>`<svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" aria-hidden="true"><path d="${paths[k]}"/></svg>`
 const tools=[
  ['form','세 사람에게 같은 질문을 보냅니다','Forms','탑승 인원과 큰 짐 개수를 양식으로 받습니다. 응답을 Lists에 적는 방법은 따로 정합니다.'],
  ['task','누가 언제까지 확인할지 나눕니다','Planner · To Do','Planner에서 팀원에게 차량 확인을 맡깁니다. To Do에서는 오늘 내가 챙길 회신을 봅니다.'],
  ['note','회의 내용을 함께 정리합니다','OneNote · Loop · Whiteboard','OneNote에는 회의록을 남기고 Loop에서는 공동 체크리스트를 고칩니다. Whiteboard에는 집결 경로를 그립니다.'],
  ['spark','바뀐 내용을 공지로 정리합니다','Microsoft 365 Copilot','사용할 수 있는 환경이라면 가상 메일을 요약해 공지 초안을 만듭니다. 사람이 날짜와 시각을 원문과 대조합니다.']
 ]
 function toolbox(){
  return `<section class="ew ew-tools"><h3>요청을 받기 전과 회의가 끝난 뒤에는 어떤 앱을 쓸까요?</h3>
   <p>이동 지원 담당자가 세 사람의 짐을 확인하고, 차량 담당자와 집결 장소를 정하는 상황입니다.</p>
   <dl>${tools.map(([key,task,name,body])=>`<div><dt>${icon(key)}<span>${task}<strong>${name}</strong></span></dt><dd>${body}</dd></div>`).join('')}</dl>
   <p class="ew-tip">회의에서 합의한 담당자와 진행 상태는 팀이 정한 원본 대장에도 남깁니다. 앱마다 볼 수 있는 자료와 사용 가능한 기능은 다를 수 있습니다.</p>
  </section>`
 }
 function family(){
  const items=[
   ['plan','Power Apps','입력 화면 만들기','차량 담당자가 휴대전화로 배차 상태와 회신만 입력할 수 있는 화면을 만듭니다.'],
   ['flow','Power Automate','반복 절차 실행하기','새 요청이 들어오면 긴급한지 읽고, 해당하는 건만 확인 문구를 만듭니다.'],
   ['chart','Power BI','여러 건의 현황 보기','대장 여덟 건을 상태별로 묶어 어느 단계에 일이 남았는지 보고서로 봅니다.']
  ]
  return `<section class="ew ew-platform"><h3>Power Platform에서 어떤 일을 나눠 맡을까요?</h3>
   <p>Power Platform(파워 플랫폼)은 업무용 앱 제작, 자동화, 데이터 분석에 쓰는 도구 모음입니다. 같은 <b>SharePoint 목록</b>을 세 도구에 연결한 예를 봅시다.</p>
   <figure><div class="ew-source">${icon('plan')}Lists · 업무요청_03 <span>팀의 원본 대장</span></div>
    <div class="ew-tools-row">${items.map(([k,name,role,caseText],i)=>`<div><strong>${icon(k)}${name}</strong><b>${role}</b><p>${caseText}</p>
     ${i===0?'<div class="ew-sample"><span>공항 픽업 차량 변경</span><b>상태　진행</b></div>':i===1?'<div class="ew-sample"><span>새 요청 → 긴급 → 작성</span><b>실행 기록에 문구 남김</b></div>':`<div class="ew-stats">${['접수','진행','완료'].map(status=>{const count=caseRows.filter(r=>r.status===status).length;return `<span>${status}<i style="--count:${count}"></i>${count}건</span>`}).join('')}</div>`}</div>`).join('')}</div>
   </figure><p class="ew-tip">여기서는 2회차에 만들 대장의 데이터를 예로 들었습니다. 각 도구의 연결과 사용권, 보고서 공유 권한은 따로 확인합니다. 7~9회차에 다룰 도구는 가운데 <b>Power Automate</b>입니다.</p>
  </section>`
 }
 const trials=[
  ['새 픽업 · 긴급','공항 픽업 차량 변경','새 항목 저장','긴급 → 참','문구 작성','긴급 확인 | 공항 픽업 차량 변경','실행 1회 · 작성 1회 · 전송 0건','확인 문구가 흐름 안에 만들어졌습니다. 메시지 보내기 작업을 추가하지 않았으므로 Teams에는 글이 올라가지 않습니다.'],
  ['새 숙소 · 일반','숙소 늦은 입실 확인','새 항목 저장','일반 → 거짓','작성 건너뜀','문구 없이 정상 종료','실행 1회 · 작성 0회 · 전송 0건','새로 저장한 요청이므로 흐름은 시작합니다. 일반 요청을 건너뛰도록 정했기 때문에 아무 문구가 없어도 정상입니다.'],
  ['기존 픽업 수정','공항 픽업 차량 변경','메모만 수정','조건 검사 안 함','실행 기록 없음','새 항목이 생기지 않음','실행 0회 · 작성 0회 · 전송 0건','기존 항목의 값만 바꿨습니다. 시작 조건을 새 항목 생성으로 정했기 때문에 이 수정으로 새 실행이 생기지 않습니다.']
 ]
 function result(index){
  const [,title,entry,test,action,output,counts,why]=trials[index]
  return `<div class="ew-process" data-case="${index}">
   <div>${icon('plan')}<span>시작 · 무엇이 일어났나요?</span><b>${entry}</b><p>${title}</p></div>${icon('arrow')}
   <div>${icon('fork')}<span>조건 · 긴급한가요?</span><b>${test}</b><p>${index===2?'첫 단계에서 멈춤':'긴급도와 ‘긴급’을 비교'}</p></div>${icon('arrow')}
   <div>${icon('flow')}<span>작업 · 무엇을 남기나요?</span><b>${action}</b><p>${output}</p></div>
   </div><p class="ew-count">${counts}</p><p>${why}</p>`
 }
 function automate(){
  return `<section class="ew ew-flow">
   <div class="ew-time">29–35분　·　Power Platform과 자동화</div>
   <h3>Power Automate는 언제 움직일까요?</h3>
   <p><b>파워 오토메이트</b>는 미리 정한 순서로 일을 처리합니다. 그 순서를 <b>흐름</b>, 흐름을 시작하는 일을 <b>트리거</b>라고 합니다. 이 예에서는 SharePoint 목록에 새 요청이 저장될 때마다 시작합니다.</p>
   <figure class="ew-board"><div class="ew-choices" role="group" aria-label="한 번에 한 상황씩 실행 결과 비교">
    ${trials.map(([name],index)=>`<button type="button" data-trial="${index}" aria-pressed="${index===0}">${name}</button>`).join('')}</div>
    <div aria-live="polite" aria-atomic="true">${result(0)}</div>
   </figure>
   <p class="ew-tip"><b>한 번의 저장을 가정한 그림입니다.</b> 실제 대장이나 가상 실습 값은 바뀌지 않습니다. 차량이 배정됐는지는 담당자가 업체 회신을 확인합니다.</p>
   <h4>시작하는 방법은 업무에 맞춰 고릅니다</h4>
   <dl class="ew-triggers">
   <div><dt>자동화된 흐름</dt><dd><b>새 요청이 들어오면</b> 그 한 건의 긴급도를 확인합니다. 이번 과정에서 쓸 방식입니다.</dd></div>
   <div><dt>인스턴트 흐름</dt><dd><b>담당자가 버튼을 누르면</b> 선택한 요청의 인계 문구를 만듭니다.</dd></div>
   <div><dt>예약된 흐름</dt><dd><b>평일 오전 10시마다</b> 미완료 요청을 찾아 목록을 정리합니다.</dd></div>
   </dl>
   <p>앱과 흐름을 이어 주는 도구를 <b>커넥터</b>라고 합니다. 이 예에서는 SharePoint 커넥터로 대장을 읽습니다. 연결한 계정이 해당 목록을 읽을 수 있어야 하며, 사용권과 조직 정책에 따라 쓸 수 있는 연결이 달라집니다.</p>
   <p class="ew-links"><a href="#1/2/flow">Power Automate 실제 화면과 기능</a>　<a href="#1/4/platform">Power Apps와 Power BI 비교 ↓</a></p>
  </section>`
 }
 document.addEventListener('click',event=>{
  const b=event.target.closest('button[data-trial]')
  if(!b)return
  const box=b.closest('.ew-board')
  box.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)))
  box.querySelector('[aria-live]').innerHTML=result(+b.dataset.trial)
 })
 window.ecoWork={toolbox,automate,family}
})()
