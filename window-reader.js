// 해설의 좌표는 원본 캡처를 기준으로 한 백분율이다.
(()=>{
 'use strict';
 const q=s=>document.querySelector(s),dialog=q('#photo'),body=q('#focusPhoto'), zoom=q('#photo [data-do=zoom]'),names=Object.keys(shots);
 const pad=n=>String(n).padStart(2,'0');
 const group=k=>k.startsWith('flow-')?'Power Automate':k.startsWith('teams-')?'Teams':k.startsWith('lists-')?'Lists':k.startsWith('sp-')?'SharePoint':'Microsoft 365';
 const options=names.map((k,i)=>(!i||group(k)!==group(names[i-1])?`${i?'</optgroup>':''}<optgroup label="${group(k)}">`:'')+`<option value="${k}">${pad(i+1)} · ${shots[k][0]}</option>`).join('')+'</optgroup>';
 let current='',selected=0,mode=0;
 // 촬영본과 같은 순서로 나열한다. 탭, 필터, 명령 단추를 구별한다.
 const compare={
   'flow-params':['시작 카드 탭',4,5,6,7],
   'sp-site':['사이트 탭',2,3],
   'teams-chat':['대화 필터',1,9,10,11],
   'teams-channel':['채널 탭',1,2,3],
   'teams-menu':['채널 탭',6,7,3],
   'lists-view':['보기 메뉴',1,2,3,10],
   'lists-empty':['목록 도구',0,4,5,10,6,7,8,9],
   'lists-start':['시작 방식',0,1,2,3,4],
   'flow-compare':['조건 카드 탭',3,4,9,10],
   'flow-input':['작성 카드 탭',3,4,7,8],
   'flow-search':['작업 필터',3,2,4,8,9],
   'flow-compose':['작업 필터',3,2,4,8,9]
 };
 const modes=['기능 설명','업무 예시','해보기'];
 function strip(key){
  if(!compare[key])return '';
  const [title,...ids]=compare[key];
  return `<div class="wg-strip" role="group" aria-label="${title}"><strong>${title}</strong>${ids.map(i=>`<button data-short="${i}">${windowGuides[key].parts[i][4].split(' · ')[0]}</button>`).join('')}</div>`;
 }
 function describe(){
   const [,,,,label,meaning]=windowGuides[current].parts[selected],use=screenUses[current][selected];
   body.querySelectorAll('[data-short]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.short)===selected)));
   body.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.mode)===mode)));
   q('.wg-meaning').dataset.mode=mode;
   q('.wg-meaning').innerHTML=`<h3><span>${selected+1}</span>${label}</h3><p>${[meaning,...use][mode]}</p>`;
 }

 function fit(){
  const box=q('.wg-stage'),frame=q('.wg-map'),img=q('.wg-map img');
  if(!box||!img.naturalWidth||!dialog.open)return;
  const ratio=img.naturalWidth/img.naturalHeight, k=body.classList.contains('double')?2:1;
  const w=Math.max(1,Math.min(box.clientWidth-38,(box.clientHeight-38)*ratio))*k;
  frame.style.width=w+'px'; frame.style.height=(w/ratio)+'px';
  center();
 }
 function center(){
  const box=q('.wg-stage'),frame=q('.wg-map'),part=windowGuides[current].parts[selected];
  if(!box||!part)return;
  const [x,y,w,h]=part;
  box.scrollLeft=19+frame.offsetWidth*(x+w/2)/100-box.clientWidth/2;
  box.scrollTop=19+frame.offsetHeight*(y+h/2)/100-box.clientHeight/2;
 }
 const observer=new ResizeObserver(fit);
 function pick(i,move=false){
  const item=windowGuides[current], total=item.parts.length;
  selected=Number.isInteger(i)?Math.min(total-1,Math.max(0,i)):0;
  const [x,y,w,h,label]=item.parts[selected];
  body.querySelectorAll('[data-part]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.part)===selected)));
  const outer=q('.wg-list'),b=outer.querySelector('[aria-pressed=true]');
  if(b.offsetTop<outer.scrollTop||b.offsetTop+b.offsetHeight>outer.scrollTop+outer.clientHeight)outer.scrollTop=b.offsetTop-16;
  describe();
  q('.wg-at').textContent=(selected+1)+' / '+total;
  q('.wg-prev').disabled=!selected;
  q('.wg-next').disabled=selected===total-1;
  center();
  if(move && body.scrollTop>0)body.scrollTop=0;
 }
 function open(key,index=0,initial=0){
  if(!Object.hasOwn(windowGuides,key))return;
  observer.disconnect();
  const item=windowGuides[key];
  current=key; mode=[0,1,2].includes(initial)?initial:0;
  body.classList.remove('double');zoom.textContent='두 배로 보기';zoom.setAttribute('aria-pressed','false');
  q('#imageTitle').textContent=item.where;
  // First-day photos only expand the image. The instructions stay in the lesson.
  if(document.querySelector('.openingDay')){
   selected=item.parts[index]?index:0
   const [x,y,w,h,label]=item.parts[selected]
   body.innerHTML=`<div class="wg-stage d1-zoom"><div class="wg-map">
    <img src="assets/classroom/${key}.jpg" alt="${item.where} · ${label}">
    <span aria-hidden="true" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></span>
   </div></div>`
   if(!dialog.open)dialog.showModal()
   body.scrollTop=0
   watchPhoto()
   return
  }
  const spot=(p,i)=>`<button data-part="${i}" class="wg-area" tabindex="-1" aria-label="${i+1}번 ${p[4]}" title="${p[4]}" style="left:${p[0]}%;top:${p[1]}%;width:${p[2]}%;height:${p[3]}%"></button>`;
  body.innerHTML=`<div class="wg-layout">
   <div class="wg-main">
    <div class="wg-pick"><button data-jump="-1" aria-label="이전 창" ${key===names[0]?'disabled':''}>‹</button>
     <select aria-label="해설할 화면 선택">${options}</select><button data-jump="1" aria-label="다음 창" ${key===names.at(-1)?'disabled':''}>›</button></div>
    ${strip(key)}<div class="wg-stage"><div class="wg-map"><img src="assets/classroom/${key}.jpg" alt="${shots[key][0]}">${item.parts.map(spot).join('')}</div></div>
    <div class="wg-notes"><div class="wg-modes" role="group" aria-label="선택한 부분의 설명 방식">${modes.map((label,i)=>`<button data-mode="${i}" aria-controls="partMeaning">${label}</button>`).join('')}</div>
     <div class="wg-meaning" id="partMeaning" role="status" aria-live="polite"></div></div>
    <div class="wg-nav"><button class="wg-prev" data-move="-1">‹ 이전 부분</button><b class="wg-at"></b><button class="wg-next" data-move="1">다음 부분 ›</button></div>
   </div>
   <aside class="wg-aside">
    <div class="wg-intro"><h3>이 창은 언제 쓰나요?</h3><p>${item.purpose}</p><h4>여는 순서</h4><p>${item.open}</p></div>
    <div class="wg-prompt">살펴볼 곳 ${item.parts.length}개 <small>주황색 테두리가 설명할 위치입니다</small></div>
    <div class="wg-list">${item.parts.map((p,i)=>`<button data-part="${i}" aria-controls="partMeaning"><span>${i+1}</span>${p[4]}</button>`).join('')}</div>
    <div class="wg-finish"><h4>조작한 다음</h4><p>${item.result}</p><h4>돌아가거나 막혔을 때</h4><p>${item.back}</p></div>
   </aside></div>`;
  q('.wg-pick select').value=key;
  if(!dialog.open)dialog.showModal();
  body.scrollTop=0;
  pick(index);
  watchPhoto();
 }
 function watchPhoto(){
  const img=q('.wg-map img');
  img.onload=fit;observer.observe(q('.wg-stage'));fit();
 }
 function enlarge(){
  let big=body.classList.toggle('double');
  zoom.textContent=big?'맞춰 보기':'두 배로 보기';zoom.setAttribute('aria-pressed',String(big));body.scrollTop=0;fit();
 }
 dialog.addEventListener('close',()=>observer.disconnect());
 body.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if('mode'in b.dataset){mode=+b.dataset.mode;describe()}
   if('short'in b.dataset)pick(+b.dataset.short,true);
   if('part'in b.dataset)pick(+b.dataset.part,true);
   if('move'in b.dataset)pick(selected+Number(b.dataset.move),true);
   if('jump'in b.dataset){const jump=b.dataset.jump;open(names[names.indexOf(current)+Number(jump)],0,mode);(q('.wg-pick [data-jump="'+jump+'"]:enabled')||q('.wg-pick select')).focus({preventScroll:true})}
 });
 body.addEventListener('change',e=>{if(e.target.matches('.wg-pick select')){open(e.target.value,0,mode);q('.wg-pick select').focus({preventScroll:true})}});
 dialog.addEventListener('keydown',e=>{
  if(body.querySelector('.d1-zoom')||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('select'))return;
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();pick(selected+(e.key==='ArrowLeft'?-1:1),true)}
 });
 window.windowReader={open,enlarge};
})();
