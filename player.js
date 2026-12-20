(() => {
 'use strict';
 const $=selector=>document.querySelector(selector);
 const slide=$('#slide'), panel=$('#panel'), total=slides.length;
 const action=name=>$(`[data-action="${name}"]`);
 const pos=()=>Math.max(0,Math.min(total-1,(Number(location.hash.match(/^#(\d+)$/)?.[1])||1)-1));
 let at=pos(), speaker=null, present='teams', original='접수', cached='접수';
 let left=600000, until=0;
 function notify(){
   if(speaker&&!speaker.closed) speaker.postMessage({cmd:'page',index:at},location.protocol==='file:'?'*':location.origin);
 }
 function render(){
   const s=slides[at];
   slide.innerHTML=`<article class="sheet ${s.type}">${s.type==='cover'?s.body:`<h1>${s.title}</h1><div class="content">${s.body}</div>`}</article>`;
   $('#page').innerHTML=`${two(at+1)} <span>/</span> <span>${total}</span>`;
   $('#notice').textContent=`${at+1}장. ${s.title}`;
   action('prev').disabled=at===0;
   action('next').disabled=at===total-1;
   $('#progress').style.width=`${100*(at+1)/total}%`;
   if($('#sync')) resetSync();
   if($('#filtered')) filter(false);
   if($('#remaining')) tick();
   slide.scrollTo(0,0);
   notify();
 }
 function go(i){
   if(i<0||i>=total) return;
   if(panel.open) panel.close();
   if(i!==at){
      at=i;
      if(location.hash!=='#'+(i+1)) location.hash=String(i+1);
      render();
   }
 }
 window.addEventListener('hashchange',()=>{if(at!==pos())go(pos())});
 function show(title,html){
   $('#panelTitle').textContent=title;
   $('#panelBody').innerHTML=html;
   if(!panel.open) panel.showModal();
   panel.scrollTop=0;
 }
 const keys='← → 또는 스페이스바로 이동합니다. Home은 처음, End는 마지막입니다. M은 목차, D는 실습 자료, N은 발표자 창, F는 전체 화면입니다.';
 function menu(){
   show('1회차 목차',`<p class="help">${keys}</p>`+schedule.map(([a,b,title],idx)=>
     `<section class="toc"><h3><span>${clock(a)}</span>${title}　${b-a}분</h3>`+
     slides.map((s,i)=>s.section===idx?`<button data-action="jump" data-page="${i}" aria-current="${i===at}"><span>${two(i+1)}</span>${s.title}</button>`:'').join('')+'</section>').join(''));
   $('.toc [aria-current=true]').scrollIntoView({block:'center'});
   if(at<3)panel.scrollTop=0;
 }
 function resources(){
   show('실습 자료',`<p>사내 교육용 사이트는 회사에서 안내받은 링크로 여세요. 이 페이지는 가상 요청만 사용합니다.</p>
    <div class="filelinks">
    <a href="files/lesson-01.pdf" target="_blank" rel="noopener">수강생 실습지 열기 <small>PDF 2쪽</small></a>
    <a href="practice.html" target="_blank" rel="noopener">모의 실습장 열기 <small>빈 대장에서 시작</small></a>
    <a href="practice.html#example" target="_blank" rel="noopener">필터 연습하기 <small>가상 요청 3건</small></a>
    <a href="files/requests.csv" download="업무요청대장_연습용.csv">연습용 예제 받기 <small>CSV 8건</small></a></div>
    <h3>오늘은 3건만 직접 입력합니다</h3>
    <p>모의 실습장은 제목과 상태 열이 준비돼 있어 23장부터 따라 할 수 있습니다. CSV는 상태를 수정한 뒤의 예시입니다. 2회차에 처음 3건을 보완하고 4~8번만 추가합니다. 담당자는 파일에 포함되지 않아 주소록에서 직접 선택합니다.</p>
    <h3>Microsoft 공식 도움말</h3><div class="docs">${references.map(([text,url])=>link(url,text)).join('')}</div>
    <hr><p class="help">${keys} 휴대폰에서는 화면을 좌우로 밀어 이동할 수 있습니다. 페이지 번호를 누르면 목차로 이동합니다.</p>`);
 }
 function resetSync(){present='teams'; original=cached='접수';refreshSync()}
 function refreshSync(){
   const teams=present==='teams';
   action('viewTeams').setAttribute('aria-pressed',teams);
   action('viewList').setAttribute('aria-pressed',!teams);
   const state=teams?original:cached;
   $('#sameRow').innerHTML=table(['업무요청_시연','상태','담당자'],[[data[0][0],`<b class="status s${state}">${state}</b>`,'본인']]);
   action('change').disabled=!teams||original==='진행';
   action('refresh').disabled=teams;
 }
 function filter(active){
   const records=active?data.filter(r=>r[1]!=='완료'):data;
   $('#count').textContent=`${records.length}건 표시`;
   $('#filtered').innerHTML=requests(records);
   $('#explain').textContent=active?'안내문 오탈자 수정은 완료 상태라 화면에서 빠졌습니다.':'완료된 안내문 오탈자 수정까지 모두 보입니다.';
   action('filter').disabled=active;
   action('clearFilter').disabled=!active;
 }
 function tick(){
   const output=$('#remaining');
   if(until){left=Math.max(0,until-Date.now()); if(left===0)until=0}
   if(!output)return;
   const sec=Math.ceil(left/1000);
   output.value=`${two(Math.floor(sec/60))}:${two(sec%60)}`;
   action('timer').textContent=until?'일시정지':left===0?'휴식 종료':left===600000?'시작':'이어가기';
   action('timer').disabled=left===0;
 }
 setInterval(()=>{if(until)tick()},300);
 function presentNotes(){
   if(speaker&&!speaker.closed){speaker.focus();notify();return}
   speaker=window.open('speaker.html','coensSpeaker','width=740,height=810,resizable=yes,scrollbars=yes');
   if(!speaker)show('발표자 창 열기',`<p>팝업이 차단되었습니다. 이 페이지의 팝업을 허용하고 다시 눌러 주세요.</p><h3>현재 장 대본</h3><p>${slides[at].say}</p><h3>진행 팁</h3><p>${slides[at].tip}</p>`);
 }
 window.addEventListener('message',e=>{
   if(!speaker||e.source!==speaker)return;
   if(location.protocol==='file:'?!['null','file://'].includes(e.origin):e.origin!==location.origin)return;
   if(e.data?.cmd==='ready')notify();
   if(e.data?.cmd==='next')go(at+1);
   if(e.data?.cmd==='prev')go(at-1);
 });
 async function full(){
   try {
     if(document.fullscreenElement) await document.exitFullscreen();
     else await document.documentElement.requestFullscreen();
   } catch {show('전체 화면','이 브라우저에서는 전체 화면을 열 수 없습니다. PC에서 F11을 누르거나 브라우저 메뉴에서 전체 화면을 선택해 주세요.')}
 }
 document.addEventListener('fullscreenchange',()=>{
   const on=!!document.fullscreenElement, text=on?'전체 화면 종료':'전체 화면';
   action('full').setAttribute('aria-label',text);
   action('full').title=text+' (F)';
   action('full').querySelector('span').textContent=text;
   action('full').querySelector('img').src=`assets/icons/${on?'minimize':'maximize'}.svg`;
 });
 const actions={
   menu,files:resources,full,present:presentNotes,close:()=>panel.close(),
   prev:()=>go(at-1),next:()=>go(at+1),jump:b=>go(+b.dataset.page),
   answer:b=>{b.setAttribute('aria-expanded','true');b.hidden=true;b.nextElementSibling.hidden=false},
   predict:b=>{
     const r=b.querySelector('.result');
     r.textContent=r.textContent==='결과 보기'?['게시 안 함 · 일반','게시함 · 새 긴급 건','시작 안 함 · 기존 건'][b.dataset.id]:'결과 보기';
   },
   viewTeams:()=>{present='teams';refreshSync()},viewList:()=>{present='browser';refreshSync()},
   change:()=>{original='진행';refreshSync()},refresh:()=>{cached=original;refreshSync()},restore:resetSync,
   filter:()=>filter(true),clearFilter:()=>filter(false),
   timer:()=>{tick();until=until?0:Date.now()+left;tick()},resetTimer:()=>{until=0;left=600000;tick()}
 };
 document.addEventListener('click',e=>{
   const b=e.target.closest('button[data-action]');
   if(b&&!b.disabled)actions[b.dataset.action]?.(b);
   if(e.target===panel&&e.clientX!==0){
     const rect=panel.getBoundingClientRect();
     if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)panel.close();
   }
 });
 document.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
   const key=e.key.toLowerCase();
   if(panel.open){if(['m','d'].includes(key))panel.close();return}
   if(key===' '&&document.activeElement.matches('button:focus-visible,a:focus-visible'))return;
   const commands={arrowleft:actions.prev,arrowright:actions.next,pageup:actions.prev,pagedown:actions.next,' ':actions.next,home:()=>go(0),end:()=>go(total-1),m:menu,d:resources,n:presentNotes,f:full};
   if(Object.hasOwn(commands,key)){e.preventDefault();commands[key]()}
 });
 let start;
 slide.addEventListener('touchstart',e=>{
   start=e.touches.length===1&&!e.target.closest('button,a,.tabular')?e.touches[0]:null;
 },{passive:true});
 slide.addEventListener('touchend',e=>{
   if(!start)return;
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
   if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*2)go(at+(dx<0?1:-1));
   start=null;
 },{passive:true});
 render();
})();
