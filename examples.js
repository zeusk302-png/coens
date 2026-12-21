// 수업 시간과 활동 순서를 그대로 두고, 같은 회차의 예시를 어디서든 열고 닫는다.
(()=>{
 'use strict';
 const dlg=document.querySelector('#scene'),name=document.querySelector('#sceneName'),panel=document.querySelector('#sceneBody');
 const tabsForStep=[
  [0,0,1,3,1,1,3,2,2,2],
  [0,0,1,2,3,3,2],[0,0,1,2,1,1,3],
  [0,1,1,3,2,2,3],[1,3,2,2,3,3,3],[0,1,0,2,3,0,1],
  [0,0,1,2,1,3,3],[0,0,1,0,1,2,3],[0,1,2,2,2,3,3]
 ];
 let current=1,at=0;
 const ord=i=>String(i+1).padStart(2,'0');
 // 회차마다 사례 4개를 어느 활동 뒤에 읽을지 지정한다. 휴식은 활동 번호에서 제외한다.
 // 4·6·8회는 각각 통역, 권한, 승인 흐름을 한 활동 안에서 이어 읽는다.
 const readingPlan=[
  [1,4,7,6], [0,3,5,6], [1,5,1,6],
  [5,5,5,5], [0,2,2,3], [5,5,5,5],
  [0,2,3,2], [6,6,6,6], [5,5,3,5]
 ];
 window.scenePlan=n=>readingPlan[n-1]?.slice()||[];
 // 인쇄하거나 모형을 열지 않고도 흐름을 따라갈 수 있도록 본문에 결과를 직접 보여 준다.
 const readingNotes={
  '1-1':'새 항목의 제목에 ‘공항 픽업 차량 변경’을 적고 상태는 접수로 둡니다. 저장하면 제목이 한 줄만 보입니다.',
  '2-2':'7번은 진행, 이동, 긴급 순서로 들어갑니다. 먼저 한 줄만 붙여 넣어 상태와 구분이 바뀌지 않았는지 확인한 뒤 나머지를 넣습니다.',
  '3-0':'12월 21일 마감인 3번은 완료, 5번은 접수입니다. 앞에 있는 일부터 처리하기 전에 상태를 함께 확인합니다.',
  '3-2':'세 묶음의 합은 여덟 건입니다. 완료 묶음을 다시 펼치면 동문 안내와 조끼 입고 기록이 나타납니다.',
  '4-0':'통역을 받을 사람은 세 명이지만 한 번에 확인할 일정은 하나입니다. 양식을 한 번 제출하면 연결된 대장에 한 줄이 들어갑니다.',
  '4-1':'24일은 통역이 필요한 날이고, 답을 받아야 할 기한은 23일입니다. 이미 있는 요청은 다시 제출하지 않고 그 제목을 열어 확인합니다.',
  '4-3':'주황색은 먼저 볼 요청을 알려 줍니다. 통역 건은 여전히 접수 단계입니다. 담당자를 정하고 23일까지 가능 여부를 확인합니다.',
  '5-0':'공항 픽업 글 아래에 “20시 도착 예정, 배차 회신 대기”라고 남기면 교대자가 도착 변경과 미확정 사항을 함께 읽을 수 있습니다.',
  '5-3':'서로 다른 상태가 보이면 대장 주소와 요청 제목을 대조한 뒤 같은 항목을 다시 엽니다. “숙소 문의 후 진행, 답변 대기”라고 인계합니다.',
  '6-1':'16시에는 담당자만 바뀌었습니다. 16시 10분에는 B가 숙소에 문의한 사실을 A가 기록했습니다. 이전 값을 복원할 필요 없이 변경 시점을 확인할 수 있습니다.',
  '6-3':'검토를 승인해도 객실 예약과 입실 확인은 남습니다. 인계할 때는 “대체 숙소 검토 승인, 객실 한 개 미확정”을 함께 적습니다.',
  '7-2':'조 이름은 그대로 두고 번호와 제목만 이번 항목에서 가져옵니다. 실제 채널에는 게시하지 않는 별도 예시입니다.',
  '9-0':'한국 시간 오전 10시마다 점검하도록 설정한 예시입니다. 주말에 근무하지 않는 팀이라면 실제 일정을 정할 때 반복 요일을 함께 확인합니다.',
  '9-1':'“미완료 여섯 건 중 1번 픽업과 7번 출근 차량부터 확인해 주세요.” 이렇게 전체 업무량과 먼저 처리할 두 건을 함께 알립니다.'
 };
 function readingTable(t){
  const header=t.headers.map(v=>`<th scope="col">${v}</th>`).join('');
  const body=t.rows.map(r=>`<tr>${r.map((cell,j)=>{
   const value=`<span class="sr-label" aria-hidden="true">${t.headers[j]}</span><span>${cell}</span>`;
   return j===0?`<th scope="row">${value}</th>`:`<td>${value}</td>`;
  }).join('')}</tr>`).join('');
  return `<table class="sr-data${t.headers.length>2?' sr-wide':''}" aria-label="${t.title} 예시 자료"><thead><tr>${header}</tr></thead><tbody>${body}</tbody></table>`;
 }
 window.readScene=(n,k)=>{
  const t=window.courseScenes[n]?.tabs[k];
  if(!t)return '';
  const key=n+'-'+k;
  const outcomes=window.readPractice(key);
  return `<section class="sr-example" data-read-scene="${key}">
   <h3><span>가상 업무 예시</span>${t.title}</h3>
   <p class="sr-why">${t.why}</p>
   <p class="sr-path">${t.where}</p>
   <div class="sr-cols">
    <div>${readingTable(t)}</div>
    <dl class="sr-effects">${outcomes.map(([label,meaning])=>`<div><dt>${label}</dt><dd>${meaning}</dd></div>`).join('')}</dl>
   </div>
   <div class="sr-use"><p><strong>업무에 적용하기</strong>${readingNotes[key]||t.apply}</p>
    <button type="button" data-scene="${n}" data-index="${k}" aria-haspopup="dialog" aria-label="${t.title} 예시에서 직접 바꿔 보기">직접 바꿔 보기 <span aria-hidden="true">↗</span></button>
   </div>
  </section>`;
 };
 window.sceneLauncher=(n,i)=>{
   const data=courseScenes[n],home=i===undefined,idx=home?0:tabsForStep[n-1][i];
   return `<section class="scene-open ${home?'':'scene-inline'}">
    <div class="scene-subject"><small>${n}회차 업무 예시</small><strong>${data.name}</strong></div>
    <div class="scene-choices">${data.tabs.map((t,k)=>`<button data-scene="${n}" data-index="${k}" aria-haspopup="dialog" class="${!home&&k===idx?'suggested':''}"><b>${ord(k)}</b>${t.title}</button>`).join('')}</div>
    </section>`
 };
 function tabBar(){
  return courseScenes[current].tabs.map((v,i)=>`<button type="button" role="tab" id="sc-tab-${i}" aria-controls="sc-detail" data-task="${i}" aria-selected="${i===at}" tabindex="${i===at?0:-1}"><b>${ord(i)}</b> ${v.title}</button>`).join('');
 }
 function update(focus=false){
  const c=courseScenes[current], t=c.tabs[at];
  panel.querySelector('.scene-tabs').innerHTML=tabBar();
  const detail=panel.querySelector('#sc-detail');
  detail.setAttribute('aria-labelledby','sc-tab-'+at);
  detail.innerHTML=`<div class="sc-upper"><div><h3>${t.title}</h3><p>${t.why}</p></div>
   ${t.shot?`<button data-sc-view class="soft" title="${windowGuides[t.shot].where}">관련 화면 해설 ›</button>`:''}</div>
   <p class="sc-path">${t.where}</p>
   <div class="sc-table"><table aria-label="${t.title} 가상 예시">
    <thead><tr>${t.headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${t.rows.map(row=>`<tr>${row.map((value,j)=>j===0?`<th scope="row">${value}</th>`:`<td>${value}</td>`).join('')}</tr>`).join('')}</tbody>
   </table></div>
   ${practicePanel(current+"-"+at)}
   <section class="sc-apply"><h3>업무에 적용하기</h3><p>${t.apply}</p></section>
   <div class="sc-nav"><button data-sc-step="-1" class="soft" ${at===0?'disabled':''}>‹ 이전 예시</button><b>${at+1} / ${c.tabs.length}</b>${at<c.tabs.length-1?`<button data-sc-step="1" class="primary">다음 예시 ›</button>`:`<button data-sc-end class="primary">수업으로 돌아가기</button>`}</div>
   <details class="fix"><summary>기능별 Microsoft 참고 문서</summary>${c.sources.map(([text,url])=>`<a class="source" href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`).join('')}</details>`;
  if(focus)panel.querySelector('[role=tab][aria-selected=true]').focus({preventScroll:true});
  panel.scrollTop=0;
 }
 function open(n,i){
  if(!courseScenes[n])return;
  current=n; const c=courseScenes[n];at=Number.isInteger(i)&&c.tabs[i]?i:0;
  name.textContent=n+'회차 · '+c.name;
  panel.innerHTML=`<p class="sc-pre">${c.task}</p>
    <p class="sc-legend">가상 업무 예시　·　표 아래 버튼을 누르면 예시가 바뀝니다. 회사로 전송되거나 원본에 저장되지 않습니다.</p>
    <div class="scene-tabs" role="tablist" aria-label="${n}회차 업무 예시"></div>
    <div id="sc-detail" role="tabpanel"></div>`;
  update();
  if(!dlg.open)dlg.showModal();
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-scene]');if(b)open(+b.dataset.scene,+b.dataset.index);
 });
 panel.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const data=b.dataset;
  if('task'in data){at=Number(data.task);update(true)}
  else if('scStep'in data){at+=Number(data.scStep);update(true)}
  else if('scEnd'in data)dlg.close();
  else if('scView'in data){const t=courseScenes[current].tabs[at];windowReader.open(t.shot,t.part,0)}
 });
 panel.addEventListener('keydown',e=>{
  if(!e.target.matches('[role=tab]')||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();const count=courseScenes[current].tabs.length;
  at=e.key==='Home'?0:e.key==='End'?count-1:(at+(e.key==='ArrowLeft'?-1:1)+count)%count;
  update(true)
 });
 document.querySelector('#sceneClose').onclick=()=>dlg.close();
 window.showScene=open;
})();
