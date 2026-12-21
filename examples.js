// 수업 시간과 활동 순서를 그대로 두고, 같은 회차의 예시를 어디서든 열고 닫는다.
(()=>{
 'use strict';
 const dlg=document.querySelector('#scene'),name=document.querySelector('#sceneName'),panel=document.querySelector('#sceneBody');
 const answers={};
 const tabsForStep=[
  [0,0,1,3,1,1,3,2,2,2],
  [0,0,1,2,3,3,2],[0,0,1,2,1,1,3],
  [0,1,1,3,2,2,3],[1,3,2,2,3,3,3],[0,1,0,2,3,0,1],
  [0,0,1,2,1,3,3],[0,0,1,0,1,2,3],[0,1,2,2,2,3,3]
 ];
 let current=1,at=0;
 const ord=i=>String(i+1).padStart(2,'0');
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
 function mark(choice){
  const t=courseScenes[current].tabs[at], ok=t.answer===choice;
  answers[current+'-'+at]=choice;
  panel.querySelectorAll('button[data-sc-choice]').forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(i===choice));b.className=i===choice?(ok?'right':'wrong'):'';
  });
  const feedback=panel.querySelector('.scene-feedback');
  feedback.className='scene-feedback '+(ok?'good':'again');
  feedback.textContent=(ok?'맞습니다. ':'다시 생각해 보세요. ')+t.reason;
 }
 function update(focus=false){
  const c=courseScenes[current], t=c.tabs[at],saved=answers[current+'-'+at];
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
   <h3 class="sc-ask">${t.ask}</h3><div class="sc-options">${t.choices.map((a,j)=>`<button data-sc-choice="${j}" aria-pressed="false"><b>${j+1}</b>${a}</button>`).join('')}</div>
   <p class="scene-feedback" role="status"></p>
   <div class="sc-nav"><button data-sc-step="-1" class="soft" ${at===0?'disabled':''}>‹ 이전 예시</button><b>${at+1} / ${c.tabs.length}</b>${at<c.tabs.length-1?`<button data-sc-step="1" class="primary">다음 예시 ›</button>`:`<button data-sc-end class="primary">수업으로 돌아가기</button>`}</div>
   <details class="fix"><summary>기능별 Microsoft 참고 문서</summary>${c.sources.map(([text,url])=>`<a class="source" href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`).join('')}</details>`;
  if(Number.isInteger(saved))mark(saved);
  if(focus)panel.querySelector('[role=tab][aria-selected=true]').focus({preventScroll:true});
  panel.scrollTop=0;
 }
 function open(n,i){
  if(!courseScenes[n])return;
  current=n; const c=courseScenes[n];at=Number.isInteger(i)&&c.tabs[i]?i:0;
  name.textContent=n+'회차 · '+c.name;
  panel.innerHTML=`<p class="sc-pre">${c.task}</p>
    <p class="sc-legend">가상 업무 예시　·　탭을 눌러 비교하세요. 회사로 전송되거나 원본에 저장되지 않습니다.</p>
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
  else if('scChoice'in data){mark(+data.scChoice);panel.querySelector('.scene-feedback').scrollIntoView({block:'nearest'})}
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
