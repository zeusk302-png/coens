(()=>{
'use strict';
const $=s=>document.querySelector(s),page=$('#main'),modal=$('#modal'),tray=$('#inside'),photo=$('#photo');
const outline=[
 ['12/23','클라우드와 첫 요청','김해공항 도착이<br>두 시간 늦어졌어요'],
 ['12/30','요청 8건 분류하기','같은 날 들어온 요청도<br>처리 순서는 다릅니다'],
 ['1/13','미완료 보기 세 가지','교대 5분 전,<br>무엇부터 확인할까요?'],
 ['1/27','채팅과 채널 구분','바뀐 도착 시간은<br>누구에게 알릴까요?'],
 ['2/3','기존 대장 연결하기','채널에서 원래 대장을<br>함께 열어 봅시다'],
 ['2/17','야간 담당자에게 인계','객실이 세 개인데<br>두 개만 가능하대요'],
 ['3/3','자동화 기준 세우기','어떤 요청에 긴급<br>표시를 붙일까요?'],
 ['3/10','조건과 작업 만들기','새 긴급 요청만<br>문구로 남겨 봅시다'],
 ['3/17','실행 기록과 오류 진단','흐름이 성공하면<br>배차도 끝난 걸까요?']
];
const cats=['Lists 관리대장 구축','Lists 심화·Teams 연계','업무 프로세스·자동화'];
const pair=[[0,1,2],[3,4,5],[0,4,6],[0,2,3],[1,4,0],[1,4,6],[0,2,6],[0,1,2],[6,0,1]];
const photos=[
 [],
 ['sp-site lists-three','lists-choice lists-category','lists-urgency lists-memo','lists-eight lists-lodge','lists-five lists-eight','lists-five lists-cell lists-eight','lists-eight'],
 ['lists-eight lists-view','lists-filter lists-check lists-apply','lists-view lists-private','lists-eight','lists-filter lists-view lists-private','lists-filter lists-view lists-private lists-two','lists-eight'],
 ['teams-chat apps','teams-chat teams-channel','teams-chat teams-channel','teams-channel','teams-channel teams-post teams-compose','teams-sharepoint sp-site','teams-chat teams-channel'],
 ['teams-sharepoint sp-site','lists-lodge','teams-channel teams-menu','teams-menu teams-existing','lists-eight','lists-eight lists-view','teams-existing'],
 ['lists-eight','lists-lodge','lists-lodge','lists-lodge','lists-lodge lists-eight','teams-sharepoint sp-site','lists-lodge'],
 ['flow-type flow-true','lists-eight','flow-trigger flow-add','flow-branch flow-true flow-input','sp-site sp-menu lists-start lists-name','lists-first lists-save','flow-true'],
 ['flow-home apps','flow-type flow-trigger','flow-params sp-site','flow-add flow-search flow-compare flow-branch','flow-branch flow-compose flow-input flow-true','lists-empty lists-save flow-true','flow-true flow-branch'],
 ['flow-home flow-true','flow-true flow-branch','flow-trigger flow-compare flow-input','flow-add flow-home','flow-home flow-trigger','flow-home sp-site','flow-home flow-true']];
const paths={grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',letter:'M2 5h20v14H2zM2 6l10 8L22 6',image:'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M16 8h.1',folder:'M2 6v14h20V7H11L9 4H2z',full:'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',close:'M5 5l14 14M19 5L5 19',right:'m9 5 7 7-7 7',left:'m15 5-7 7 7 7',go:'M4 12h16m-7-7 7 7-7 7',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',practice:'M2 4h20v13H2zM12 17v4M7 21h10M8 11l3 3 5-6',check:'M4 12l6 6 10-12',zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6m-3-3v6'};
const icon=k=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
document.querySelectorAll('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i));
const pad=n=>String(n).padStart(2,'0'),keys=Object.keys(shots);
const btn=(a,content,c='soft')=>`<button class="${c}" data-do="${a}">${content}</button>`;
const link=(u,v,c='soft')=>`<a class="${c}" href="${u}"${/^(basics|handout)[.]html/.test(u)?' target="_blank" rel="noopener"':''}>${v}</a>`;
const refs=arr=>arr.map(([l,u])=>`<a class="source" href="${u}" target="_blank" rel="noopener noreferrer">${l} ↗</a>`).join('');
const src=[['코엔스 이동·숙소 지원','https://www.coens.com/home/sub02_02.php'],['코엔스 현장 지원·조달','https://www.coens.com/home/sub02_03.php']];
const warning='<p class="note">코엔스가 공개한 사업 분야를 참고한 교육용 가상 사례입니다. 일정과 처리 기준은 연습용입니다. 실제 고객·직원 정보는 입력하지 마세요.</p>';
const labs={};
let n,u,data,slots,step,record=0;
function agenda(n){
 let t=0,r=[];
 classroom[n].blocks.forEach((b,i)=>{
  if(t===60){r.push({title:'잠시 쉬어 가기',rest:true,t,end:70});t=70}
  const duration=b.minutes;
  r.push({...b,i,t,end:t+duration,pics:b.pics??photos[n-1][i].split(' ')});
  t+=duration
 });
 return r
}
function courses(withSubjects=false){
 return '<div class="courses">'+outline.map(([date,title],i)=>`${i%3?'':`<h3>${i/3+1}개월차 · ${cats[i/3]}</h3>`}<a class="${i+1===n?'current':''}" href="${dateHref(i+1)}"><b>${pad(i+1)}</b><span>${title}${withSubjects?`<em class="courseTopic">예시 · ${courseScenes[i+1].name}</em>`:''}</span><small>${date}</small></a>`).join('')+'</div>'
}
const labBtn=()=>btn('lab',icon('practice')+'가상 실습','primary');
const dates=outline.map(([d],i)=>(i<2?'2026':'2027')+'-'+d.split('/').map(x=>pad(+x)).join('-'));
const dateHref=i=>'#'+dates[i-1];
function dateRail(){
 return `<nav class="dateRail" aria-label="수업 날짜 선택">${outline.map(([date,title],i)=>`<a href="${dateHref(i+1)}" ${n===i+1?'aria-current="page"':''} aria-label="${dates[i]} · ${i+1}회차 ${title}"><b>${i+1}회</b><span>${title}</span><time datetime="${dates[i]}">${date.replace('/','.')}</time></a>`).join('')}</nav>`
}
const covers=[
 ['Azure와 Microsoft&nbsp;365<br>메일에서 업무 대장까지','공항 도착이 두 시간 늦어졌습니다. 회사 계정과 업무 앱이 어떻게 연결되는지 살펴보고, 가상 대장에 픽업 요청 한 건을 직접 남깁니다.'],
 ['여덟 건의 요청을<br>한눈에 보는 대장','준비된 대장 세 건에 업무 구분과 긴급도, 처리메모를 채웁니다. 새로 들어온 다섯 건은 그 아래에 이어 적습니다.'],
 ['남은 일만 골라 보는<br>세 가지 방법','교대까지 5분 남았습니다. 미완료 여섯 건에서 내 일, 긴급한 일, 기한이 지난 일을 각각 찾아 보기로 저장합니다.'],
 ['Teams에서 소식을<br>전할 곳 고르기','도착 변경 소식은 기존 글에 답하고, 새 무전기 견적은 글을 새로 씁니다. 개인 채팅과 채널에서 볼 수 있는 사람도 비교합니다.'],
 ['팀 채널에서 여는<br>하나의 업무 대장','두 사람이 같은 대장을 열어 봅니다. 원래 목록의 주소를 찾아 Teams에 연결하고, 두 화면에서 같은 요청을 찾습니다.'],
 ['늦은 입실 요청을<br>야간 담당자에게','객실 세 개의 늦은 입실 확인을 B에게 넘기고 문의 기록을 남깁니다. 두 개만 가능하다는 답이 온 경우도 살펴봅니다.'],
 ['자동화를 시작하는<br>세 가지 기준','여덟 건 중 어떤 요청에 긴급 표시를 붙일까요? 시작 시점과 조건, 컴퓨터에 맡길 일을 정하고 연습용 목록을 따로 만듭니다.'],
 ['긴급 요청에만<br>확인 문구 만들기','Power Automate에서 새 요청의 긴급도를 확인하는 흐름을 만듭니다. 픽업과 숙소 요청을 한 건씩 넣고 두 결과를 비교합니다.'],
 ['실행 기록을 읽고<br>다음 사람에게 인계','흐름이 성공해도 차량 배정은 남아 있습니다. 두 건의 기록에서 실행된 작업과 건너뛴 작업을 구별하고 연습 흐름을 끕니다.']
];
const special={
 2:'12월 30일 수업이 어려우면 2027년 1월 20일로 대체합니다. 1월 13일에 썼던 예시와 구별해 준비된 예시 세 건부터 시작하세요.',
 3:'2회차가 1월 20일로 미뤄지면 오늘은 가상 실습의 여덟 건을 사용합니다. 2회차는 세 건이 준비된 대장에서 따로 시작합니다.',
 6:'2월 10일은 설 연휴 주간이라 쉽니다. 2월 17일에는 조별 가상 대장에서 두 사람의 역할을 연습합니다.'
};
const photoSizes={"apps":[319,365],"flow-add":[387,208],"flow-branch":[600,367],"flow-compare":[602,320],"flow-compose":[550,232],"flow-home":[227,383],"flow-input":[610,218],"flow-params":[626,519],"flow-search":[550,233],"flow-trigger":[419,291],"flow-true":[600,485],"flow-type":[765,261],"lists-apply":[333,76],"lists-calendar":[332,367],"lists-category":[328,587],"lists-cell":[920,230],"lists-check":[339,253],"lists-choice":[603,441],"lists-clear":[272,131],"lists-date":[339,527],"lists-edit":[670,414],"lists-editall":[531,217],"lists-eight":[1137,673],"lists-empty":[900,204],"lists-filter":[224,281],"lists-filtered":[884,250],"lists-first":[818,277],"lists-five":[1148,638],"lists-lodge":[680,695],"lists-memo":[328,465],"lists-name":[500,425],"lists-person":[339,490],"lists-private":[600,242],"lists-progress":[478,388],"lists-save":[252,90],"lists-start":[954,415],"lists-status":[339,669],"lists-three":[862,277],"lists-two":[465,362],"lists-urgency":[328,575],"lists-view":[360,412],"sp-menu":[236,203],"sp-site":[560,315],"teams-channel":[435,171],"teams-chat":[427,290],"teams-compose":[926,275],"teams-existing":[890,200],"teams-menu":[470,222],"teams-post":[465,104],"teams-sharepoint":[425,265]};
// Lesson anchors are shortcuts inside one uninterrupted document.
const libraryLink=()=>n===1?'#1/2/apps':dayLink(1)+'/library';
const dayLink=i=>'#'+n+'/'+i;
const chapterTag=(slot)=>pad(slot.t)+'–'+pad(slot.end)+'분';
const dayList=()=>`<ol class="chapterIndex">${slots.map((item,i)=>`<li class="${item.rest?'recess':''}"><a href="${dayLink(i+1)}"><time>${chapterTag(item)}</time><span>${item.title}</span>${item.mode?workshop.modeTag(item):''}</a></li>`).join('')}</ol>`;
const shortTopics=[
 ['첫 요청과 수업 소개','Azure와 회사 계정','Microsoft 365 앱','원본과 공유 권한','공항 픽업 변경','Excel과 Lists','완성 대장 읽기','Lists 화면 익히기','픽업 한 건 접수','담당자와 필터','다시 보기와 질문','오늘의 정리'],
 ['준비한 세 건 읽기','업무 구분 열 만들기','긴급도와 처리메모','기존 세 건 보완','새 요청 두 건','그리드로 세 건 추가','여덟 건 대조'],
 ['아침 대장 확인','정렬과 필터','내 미완료 보기','차량 두 건 대조','긴급 미완료 보기','기한 초과 보기','교대 준비'],
 ['팀과 채널','누구에게 알릴까요?','채널 찾아가기','요청 세 건 구분','답글과 새 글','안내문과 출근 차량','자료 위치와 인계'],
 ['하나의 원본 대장','숙소 두 건 구별','주소와 탭 위치','기존 목록 연결','주소와 마감일 대조','건수가 다른 이유','원본 위치 안내'],
 ['두 사람의 역할','인계 전 세 칸 확인','숙소 한 건 인계','입실 시각과 객실 수','문의 기록 남기기','권한과 변경 기록','대장 복구와 정리'],
 ['자동화할 일 찾기','긴급과 미완료 구분','시작 조건 정하기','제목과 문구 작성','빈 연습 목록 만들기','기준 한 건 저장','예상 결과 확인'],
 ['대장과 흐름','새 항목과 기존 항목','연습 목록 연결','긴급도 비교','문구 작성과 저장','두 요청 시험하기','실행 결과 비교'],
 ['세 항목과 두 실행','두 가지 성공 경로','예상과 다른 기록','연결 실패 확인','중복 실행 점검','인계와 흐름 끄기','아홉 번의 수업 정리']
];
const menu=$('#lessonNav'),toggleMenu=$('#navToggle'),shade=$('#navShade');
const compact=matchMedia('(max-width:1023px)');
let desktopOpen=true;
function setMenu(open){
 const overlay=open&&compact.matches;
 document.documentElement.classList.toggle('menu-open',open);
 shade.hidden=!overlay;
 page.inert=overlay;
 menu.hidden=!open;
 toggleMenu.setAttribute('aria-expanded',String(open));
 toggleMenu.setAttribute('aria-label',open?'목차 닫기':'목차 열기');
 toggleMenu.title=open?'목차 닫기':'목차 열기';
 if(open&&currentItem)followItem(currentItem);
 queueSync()
}
function dismissMenu(){
 if(compact.matches)setMenu(false);
 const picker=$('#sideDates');
 if(picker)picker.open=false
}
function drawMenu(){
 const date=outline[n-1][0].split('/');
 const list=slots.map((s,i)=>{
  const label=s.rest?'휴식':shortTopics[n-1][s.i]||s.title;
  const item=`<li class="${s.rest?'side-break':''}"><a href="${dayLink(i+1)}" data-anchor="chapter-${i+1}" title="${chapterTag(s)} · ${s.title}"><span>${s.rest?'–':pad(s.i+1)}</span>${label}</a></li>`;
  const auto=n===1&&i===3?' <li class="side-sub"><a href="#1/4/automate" data-anchor="eco-automate" title="29–35분 · Power Automate와 Power Platform"><span>↳</span>Power Automate</a></li>':'';
  return item+auto
 }).join('');
 menu.dataset.month=String(Math.ceil(n/3));
 $('#navContent').innerHTML=`<details id="sideDates">
   <summary><span><b>${n}회차</b>${date[0]}월 ${date[1]}일</span><span>회차 변경 ${icon('right')}</span></summary>
   ${dateRail()}
 </details>
 <nav id="chapterLinks" aria-label="${n}회차 수업 목차">
  <a class="side-home" href="${dateHref(n)}" data-anchor="start">${icon('book')} 수업 시작</a>
  <ol>${list}</ol>
  <a class="side-library" href="${libraryLink()}" data-anchor="${n===1?'eco-apps':'ws-library'}">${icon('folder')} 수업 후 참고 자료</a>
 </nav>`;
 currentItem=null;
 menuTargets=Array.from(menu.querySelectorAll('[data-anchor]'),link=>({link,el:link.dataset.anchor==='start'?null:document.getElementById(link.dataset.anchor)}));
 $('#sideDates').addEventListener('toggle',e=>{
  if(!e.target.open&&currentItem)followItem(currentItem)
 })
}
function followItem(link){
 if(menu.hidden||$('#sideDates').open)return;
 const pane=$('#chapterLinks'),box=pane.getBoundingClientRect(),item=link.getBoundingClientRect();
 if(item.top<box.top)pane.scrollTop+=item.top-box.top-4;
 else if(item.bottom>box.bottom)pane.scrollTop+=item.bottom-box.bottom+4
}
toggleMenu.addEventListener('click',()=>{
 const open=menu.hidden;
 if(!compact.matches)desktopOpen=open;
 const anchor=currentItem&&menuTargets.find(entry=>entry.link===currentItem)?.el;
 const before=anchor?.getBoundingClientRect().top;
 setMenu(open);
 if(!compact.matches&&anchor)window.scrollBy(0,anchor.getBoundingClientRect().top-before)
});
shade.addEventListener('click',()=>{dismissMenu();toggleMenu.focus({preventScroll:true})});
compact.addEventListener('change',()=>setMenu(!compact.matches&&desktopOpen));
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||menu.hidden||document.querySelector('dialog[open]'))return;
 const dates=$('#sideDates');
 if(dates.open){dates.open=false;dates.querySelector('summary').focus();return}
 if(compact.matches){dismissMenu();toggleMenu.focus({preventScroll:true})}
});
menu.addEventListener('click',e=>{
 if(e.target.closest('a')&&!e.ctrlKey&&!e.metaKey)dismissMenu()
});

function home(){
 const [title,copy]=covers[n-1], [year,month,day]=dates[n-1].split('-').map(Number);
 return `<div class="dayView stream${Math.ceil(n/3)}${n===1?' openingDay':' workshop'}">
 <section class="dayHero">
 <div class="heroCopy"><h1>${title}</h1>
 <div class="dayWhen"><time datetime="${dates[n-1]}">${year}년 ${month}월 ${day}일 수요일</time><span>${n}회차 · 120분</span></div>
 <p>${copy}</p><div class="heroLinks">${link(dayLink(1),'강의 본문으로 '+icon('go'),'primary')}${link('handout.html#s'+n,icon('book')+'실습지 열기 ↗','quiet')}</div>
 </div>
 <figure id="portStage" aria-label="바다 07 프로젝트를 보여 주는 공항과 항구 입체 모형">
 <img src="assets/port.svg" alt="김해공항에 도착할 기술자 세 명과 부산항의 업무 현장"><canvas aria-hidden="true"></canvas>
 <figcaption>바다 07　·　${['해외 기술자 세 명의 첫 출근','본점으로 들어온 여덟 건','아침 교대 전의 대장','본점과 현장의 공지','하나의 원본을 함께 보기','야간 근무자에게 인계','반복 업무 찾기','긴급 요청 시험하기','자동화 운영 기록'][n-1]}</figcaption></figure>
 </section>
 ${special[n]?`<p class="dayNotice">${special[n]}</p>`:''}
 <section class="readPlan">
 <div><h2>오늘의 수업 순서</h2>${dayList()}</div>
 <div class="getReady"><h2>시작하기 전에</h2><p>${data.bring}</p>
 ${n===1?`<div class="d1-route"><h3>오늘의 핵심 구간</h3><a href="#1/2"><b>05–15분</b> Azure · 회사 계정과 권한</a><a href="#1/3"><b>15–25분</b> Microsoft 365 업무 앱</a><a href="#1/4"><b>25–29분</b> 원본과 공유</a><a href="#1/4/automate"><b>29–35분</b> Power Automate · Power Platform</a><a href="#1/10"><b>80–100분</b> 첫 요청 직접 접수</a><a href="#1/2/apps"><b>복습용</b> 앱별 기능과 화면</a></div><p>아래로 내리면 수업이 이어집니다. 사진과 그림은 보면서 설명을 듣고, ‘직접 실습’에서만 가상 대장을 엽니다.</p>`:workshop.schedule(n,slots,chapterTag)}
 <p>가상의 요청만 사용합니다. 실명이나 예약 번호 등은 입력하지 마세요.</p>
 </div></section>
 <div class="longCourse">${slots.map(renderChapter).join('')}</div>
 <footer class="courseClose"><h2>${n}회차를 마치며</h2><p>${data.finish}</p>
 <div class="groupBtn">${link('handout.html#s'+n,'실습지에 기록하기 ↗')}${btn('table','예제 8건 대조표')}${link(dateHref(n),'맨 위로','quiet')}</div>
 <div class="stepbar">${n>1?link(dateHref(n-1),icon('left')+outline[n-2][0]+'　이전 수업'):btn('all','전체 일정')}${n<9?link(dateHref(n+1),outline[n][0]+'　'+outline[n][1]+icon('right'),'primary'):link(dateHref(1),'첫 수업으로')}</div>
 <details class="fix"><summary>참고 자료와 Microsoft 공식 문서</summary>${warning}${refs(src)}${refs(data.sources)}</details></footer>${n===1?firstDayLibrary(readScene):workshop.library(n,slots,{lessonNotes,stepsOf,chapterTag,icon,btn})}</div>`
}
function prose(s){
 return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replace(/‘([^’]{1,32})’/g,'<b>‘$1’</b>');
}
function stepsOf(items,first=1){
 return `<ol class="readSteps" style="--start:${first-1}" start="${first}">${items.map(t=>`<li><div>${prose(t)}</div></li>`).join('')}</ol>`
}
function mails(from,to){
 return `<section class="readLetters"><h3>${to-from===1?'원문에서 확인할 내용':from===0?'처음 도착한 세 건의 요청':from===3?'4·5번 요청 원문':'6~8번 요청 원문'}</h3>${caseNotes.slice(from,to).map((note,j)=>`<article><h4>${pad(j+from+1)}　${caseRows[j+from].title}</h4><span>${note.from}　·　${note.received}</span><blockquote>${note.message}</blockquote><p>${note.detail}</p></article>`).join('')}</section>`
}
function inlineTable(rows){
 const headings=['제목','상태','담당자','마감일','구분','긴급도','처리메모'].slice(0,rows.length===3?4:7);
 return `<section class="inlineLedger"><h3>${rows.length}건의 요청을 대장에서 읽기</h3><p>2026년 12월 23일 오전 10시 기준 연습용 대장입니다.</p>
 <table><thead><tr>${headings.map(s=>`<th scope="col">${s}</th>`).join('')}</tr></thead>
 <tbody>${rows.map(r=>`<tr>${[r.title,r.status,r.person,r.date.slice(5),r.category,r.urgency,r.memo].slice(0,headings.length).map((txt,j)=>`<td data-label="${headings[j]}">${txt}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`
}
// Group related directions with their reference image. The first number is a 1-based instruction.
const cuts={
 '2/3':[[1,0],[8,1]],'2/4':[[1,0],[7,1],[12,0]],'2/6':[[1,0],[11,1]],'2/7':[[1,0],[3,1],[11,2]],
 '3/1':[[1,0],[3,1]],'3/6':[[1,0],[6,1],[9,2]],'3/7':[[1,0],[3,1],[5,2],[7,3]],
 '4/6':[[1,0],[3,1],[8,2]],'5/1':[[1,1],[3,0]],'5/7':[[1,1],[5,0]],
 '7/3':[[1,0],[4,1]],'7/4':[[1,2],[3,1],[6,0]],'7/6':[[1,0],[5,1],[7,2],[10,3]],
 '8/1':[[1,1],[7,0]],'8/3':[[1,1],[4,0]],'8/7':[[1,0],[6,1],[12,0],[17,1],[22,2]],'9/1':[[1,0],[7,1]]
};
function ranges(item,num){
 const id=n+'/'+num;
 if(cuts[id])return cuts[id];
 const used=new Set(),out=[];
 item.guide.forEach((pic,j)=>{
  if(item.pics[pic]&&!used.has(pic)){out.push([j+1,pic]);used.add(pic)}
 });
 return out.length?out:[[1,0]]
}
function photoFigure(key,text){
 const shape=photoSizes[key],g=windowGuides[key],part=focusPart(key,text);
 const note=key.startsWith('flow-')?'연결 전 편집 화면입니다. 실행 결과는 교재에서 연습합니다.':key==='lists-lodge'||key==='lists-eight'?'촬영용 대장에서는 담당자 칸을 비웠습니다.':key==='lists-cell'?'첫 줄 입력 예시입니다. 여기서는 6번부터 이어 적습니다.':'';
 return `<figure class="readPic">
 <figcaption><span>실제 화면</span>${g.where}</figcaption>
 <button class="readShot" data-do="zoom-${key}" data-part="${part}" aria-label="${g.where} 확대와 해설" aria-haspopup="dialog">
 <img src="assets/classroom/${key}.jpg" alt="${g.where}" width="${shape[0]}" height="${shape[1]}" style="width:min(100%,${shape[0]}px,${48*shape[0]/shape[1]}vh,${490*shape[0]/shape[1]}px);aspect-ratio:${shape.join('/')}" decoding="async">
 </button><div class="readTip">${note?`<span>${note}</span>`:''}<button data-do="zoom-${key}" data-part="${part}">${icon('zoom')} 확대와 해설</button></div></figure>`
}
function directions(slot,num,items){
 let r=ranges(slot,num);
 return `<div class="readManual">${r.map(([start,image],ix)=>{
  const chunk=items.slice(start-1,(r[ix+1]?.[0]||items.length+1)-1);
  if(!chunk.length)return '';
  return `<div class="readPair">${stepsOf(chunk,start)}${photoFigure(slot.pics[image],chunk[0])}</div>`
 }).join('')}</div>`
}
function lessonNotes(item,num){
 const id=n+'/'+num;
 let extra='',list=item.steps.slice();
 if(id==='2/1')extra=inlineTable(caseRows.slice(0,3));
 if(id==='2/6')extra=mails(3,5);
 if(id==='2/7')extra=mails(5,8);
 if(id==='7/1')extra=mails(0,1);
 if(['2/8','3/1','5/2','7/2'].includes(id))extra=inlineTable(caseRows);
 if(id==='6/6'){
   const reply=followups[1];
   extra=`<section class="readLetters"><h3>객실 두 개만 확인된 경우</h3><article><h4>${reply.source}</h4><blockquote>${reply.reply}</blockquote><p>${reply.hand}</p></article></section>`
 }
 return extra+directions(item,num,list);
}
function tryIt(s){
 if(!s.virtual)return '';
 return `<section class="readLab"><div><h3>${n===1?(s.id==='practice'?'필수 실습은 한 건입니다':'저장한 요청 다시 보기'):'교재에서 연습하기'}</h3>${btn('lab',icon('practice')+'가상 실습 열기','primary')}</div>
 ${stepsOf(s.virtual)}</section>`
}
function renderChapter(s,ix){
 const num=ix+1;
 const start=`<section class="chapter${s.rest?' breakChapter':''}" id="chapter-${num}" data-order="${num}" aria-labelledby="label-${num}">
 <div class="chapterHead">${s.mode?workshop.timeline(s):`<time>${chapterTag(s)}</time>`}<h2 id="label-${num}" tabindex="-1">${s.title}</h2></div>`;
 if(s.rest)return start+`<p>${n===1?'교재를 열어 두세요.':'실습 창을 닫아도 기록은 남습니다. 이 탭은 새로고침하지 말고 그대로 두세요.'} 10분 뒤 ‘${slots[ix+1].title}’부터 이어갑니다.</p></section>`;
 if(n===1){
   const tools={photoFigure,inlineTable,tryIt,stepsOf,mails};
   const graphic=num===7?`<div id="lesson3d">${lessonModel(1)}</div>`:'';
   return start+`<p class="readWhy">${prose(s.why)}</p>${graphic}${firstDayBody(s,tools)}</section>`
 }
 return start+workshop.body(n,s,num,{photoFigure,prose,stepsOf,btn,icon,mails,inlineTable})+'</section>'
}

function shotBox(list,idx){
 const key=list[idx],s=shots[key],guide=windowGuides[key];
 return `<div class="viewer"><div class="between"><span class="shotLabel">실제 화면　${idx+1} / ${list.length}</span>${btn('zoom-'+key,icon('zoom')+'화면 확대 · 해설','quiet')}</div>
 <button class="shot" aria-haspopup="dialog" data-do="zoom-${key}"><img src="assets/classroom/${key}.jpg" alt="${s[0]} 해설 열기"></button>
 <div class="wg-name"><span>${guide.where}</span><button class="soft" data-do="use-${key}">업무 예시 · 해보기 ›</button></div>
 <p class="wg-intent">${guide.purpose}</p>
 <div class="wg-summary"><strong>사용 예시</strong><p class="wg-intent">${s[1]}</p></div>
 </div>`
}
function focusPart(key,text){
 if(key==='lists-lodge'||key==='lists-eight'){
  const field=['제목','상태','담당자','마감일','구분','긴급도','처리메모'].findIndex(s=>text.includes(s));
  if(field>=0)return field;
  if(/담당|짝 B|짝의 계정/.test(text))return 2;
  if(/기한|날짜/.test(text))return 3;
  if(/메모|객실/.test(text))return 6;
 }
 const rules={
  'apps':[/SharePoint/,/아홉|메뉴/,/Copilot/,/Outlook/,/OneDrive/,/Word/,/Excel/,/Teams/],
  'sp-site':[/사이트 콘텐츠/,/새로 만들기/],
  'lists-name':[/이름/,/탐색/,/만들기/],
  'lists-start':[null,null,null,null,null,null,null,/기존 목록/],
  'lists-choice':[null,/다음/,null,/날짜/,/여러 줄/,/사용자/,null,null,null,null,null,/열 추가/],
  'lists-status':[null,/첫 선택|진행|세 번째|완료/,null,/선택 추가/,/여러 값|수동/,/기본값/],
  'lists-category':[null,null,/유형/,/이동|숙소|현장|조달/,/선택 항목 추가/],
  'lists-urgency':[null,null,/유형/,/일반|선택지/,/삭제/,/수동/],
  'lists-first':[null,/상태|접수/,/담당자/],
  'lists-edit':[null,null,null,/상태/,/마감일/],
  'lists-two':[null,/첫 줄|같지 않음|값은 완료/,/그리고/,/마감일|작음|날짜|12월|두 번째/],
  'teams-compose':[null,/서식/,/내용|본문/],
  'flow-params':[/사이트 주소/,/목록 이름|자동화연습/,/계정/,null,/매개 변수/],
  'flow-type':[null,/인스턴트/,/예약/],
  'flow-home':[null,/내 흐름/],
  'flow-trigger':[null,/이름/,/검색/],
  'flow-compare':[null,/같음|가운데/,/오른쪽/]
 };
 return Math.max(0,rules[key]?.findIndex(rule=>rule?.test(text))??0)
}
let release=[],chapters=[],frame=0,menuTargets=[],currentItem=null;
function syncReader(){
 frame=0;
 const y=Math.min(108,innerHeight*.19);
 const next=chapters.findLastIndex(ch=>ch.getBoundingClientRect().top<=y)+1||1;
 if(next!==u){u=next;step=slots[u-1]}
 const {link}=menuTargets.findLast(({el})=>!el||el.getBoundingClientRect().top<=y);
 if(currentItem!==link){
  currentItem?.removeAttribute('aria-current');
  link.setAttribute('aria-current','location');
  currentItem=link;
  followItem(link)
 }
}
function queueSync(){if(!frame)frame=requestAnimationFrame(syncReader)}
function seek(i,focus){
 const part=i&&location.hash.match(/^#[1-9][/]\d+[/]([a-z]+)$/)?.[1];
 const topic=part&&document.getElementById(n===1?'eco-'+part:part==='manual'?'ws-guide-'+i:'ws-'+part);
 const target=topic||chapters[i-1];
 if(target){
  if(focus)(topic||target.querySelector('h2')).focus({preventScroll:true});
  window.scrollTo({top:Math.round(target.getBoundingClientRect().top+scrollY-12),behavior:'instant'})
 }else{
  if(focus)page.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'})
 }
 queueSync()
}
function render(event){
 if(event)dismissMenu();
 for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
 const m=location.hash.match(/^#([1-9])(?:[/](\d+)(?:[/][a-z]+)?)?$/);
 const day=Number(m?.[1])||dates.indexOf(location.hash.slice(1))+1||1;
 if(day!==n){
  release.forEach(fn=>fn?.());release=[];
  n=day;data=classroom[n];slots=agenda(n);u=1;step=slots[0];record=0;
  document.title=outline[n-1][0]+' · '+n+'회차 '+outline[n-1][1]+' · 코엔스 Microsoft 365';
  page.innerHTML=home();
  chapters=Array.from(page.querySelectorAll('.chapter'));
  drawMenu();
  for(const [mount,element] of [[window.mountPort,$('#portStage')],[window.mountLessonModel,$('#lesson3d')],[window.mountEcosystem,$('#ecoMap')],...(n===1?[[window.mountCloudModel,$('#cloudModel')]]:[])]){
   try{release.push(mount(element,n))}catch(e){console.warn('입체 화면 대신 본문 설명을 표시합니다.',e)}
  }
 }
 const entry=!event&&new URLSearchParams(location.search).get('map');
 const target=Math.min(Number(m?.[2]||(!event&&entry!==null&&n===1?(+entry===0?1:2):0)),slots.length);
 seek(target,!!event);
 if(!event&&target){
  const initial=location.hash,controller=new AbortController();
  const stop=()=>controller.abort();
  for(const type of ['wheel','touchstart','pointerdown','keydown'])window.addEventListener(type,stop,{passive:true,signal:controller.signal});
  document.fonts.ready.then(()=>{
   if(!controller.signal.aborted&&initial===location.hash&&day===n)seek(target,false);
   stop()
  })
 }
}
window.addEventListener('scroll',queueSync,{passive:true});
window.addEventListener('resize',queueSync);

function popup(title,body){
 $('#dialogTitle').textContent=title;tray.replaceChildren();if(typeof body==='string')tray.innerHTML=body;else tray.append(body);
 if(!modal.open)modal.showModal();tray.scrollTop=0
}
function inbox(j){
 record=j;const row=caseRows[j],note=caseNotes[j];
 popup('바다 07　·　원문 8건',`<p class="sub">가상 업무 인수인계　·　2026년 12월 23일 오전 10시 기준　·　1회차는 1번을 접수하고 2·3번은 완성 예시에서 봅니다.</p>
 <div class="inbox"><div class="letters">${caseRows.map((r,i)=>`<button data-do="note-${i}" aria-pressed="${j===i}"><b>${pad(i+1)}</b>${r.title}</button>`).join('')}</div>
 <article class="letter"><span class="tiny">${note.from}　·　${note.received}</span><h2>${row.title}</h2><blockquote>${note.message}</blockquote>
 <p>${note.detail}</p><div class="groupBtn" style="margin:1em 0">${btn('follow-'+j,'후속 회신 사례 보기 '+icon('right'))}</div><details><summary>다음 담당자에게 남길 답변과 완료 기준</summary>
 <h4>인수인계 문장 예시</h4><p>${note.next}</p><h4>완료로 바꿀 근거</h4><p>${note.proof}</p><h4>놓치기 쉬운 점</h4><p>${note.risk}</p></details>
 <details><summary>대장 입력값과 대조하기</summary><dl>${[['구분',row.category],['상태',row.status],['담당자',row.person],['마감일',row.date],['긴급도',row.urgency],['처리메모',row.memo]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></details>
 <div class="stepbar">${btn('table','8건 한눈에 보기')}${btn('note-'+((j+1)%8),j===7?'첫 요청으로':'다음 원문 '+icon('right'),'primary')}</div></article></div>`)
}
function follow(j){
 record=j;const entry=followups[j],row=caseRows[j];
 popup('후속 회신 사례　·　'+pad(j+1)+' / 08',`<div class="follow letter">
 <div class="between"><span class="tiny">12월 23일 ${entry.source}</span>${btn('note-'+j,icon('letter')+'처음 온 요청 읽기','quiet')}</div>
 <h2>${row.title}</h2><p class="sub">오전 10시 기준　${row.status}　·　${row.memo}</p>
 <blockquote>${entry.reply}</blockquote>
 <h3>회신을 대장에 반영하는 방법</h3><p>${entry.guide}</p>
 <div class="result"><strong>${entry.result}</strong><p>${entry.hand}</p></div>
 <p class="sub">인수인계 예문입니다. 오전 10시 기준 대장은 그대로 유지되며 회신은 발송되지 않습니다.</p>
 <div class="stepbar">${btn('follow-'+((j+7)%8),icon('left')+'이전 회신')}${btn('follow-'+((j+1)%8),j===7?'첫 회신으로':'다음 회신 '+icon('go'),'primary')}</div></div>`);
}
const csv=()=>'<a class="soft" href="files/coens-practice.csv" download>예제 8건 CSV ↓</a>';
function sheet(){
 popup('대장 입력값 대조표',`<p class="sub">가상 예제 번호입니다. 회사 목록의 ID와 다를 수 있습니다. 1회차에는 완성본 세 건을 읽고 가상 실습에서는 처음 접수한 픽업 한 건만 남겨도 됩니다. 아래 상태는 이후의 진행 상황입니다.</p><div class="overflow"><table><thead><tr>${['번호','제목','상태','담당자','마감일','구분','긴급도','처리메모'].map(l=>`<th>${l}</th>`).join('')}</tr></thead><tbody>${caseRows.map((r,i)=>`<tr><td>${pad(i+1)}</td><th>${btn('note-'+i,r.title,'quiet')}</th><td>${r.status}</td><td>${r.person}</td><td>${r.date.slice(5)}</td><td>${r.category}</td><td>${r.urgency}</td><td>${r.memo}</td></tr>`).join('')}</tbody></table></div><p class="sub">첫 세 건이 이미 있다면 그 행에 빈칸만 채웁니다. 4~8번만 추가하세요. CSV의 본인과 짝은 연습용 표기입니다. 사람 열에서는 실제 교육용 계정을 선택합니다.</p><div class="groupBtn">${btn('requests','원문으로')}${csv()}${labBtn()}</div>`)
}

function resources(){
 popup('실습 자료와 접속 안내',`<div class="downloads"><div><h3>수업용 자료</h3><div class="groupBtn">${link('handout.html','9회 실습지 ↗','primary')}${csv()}${btn('table','대장 입력값 대조표')}</div><p>QR은 현재 회차 첫 화면으로 연결됩니다. 교육용 계정이 준비되지 않았다면 가상 실습부터 시작하세요. 실습은 교재를 새로고침하면 초기화됩니다.</p></div><figure><img width="156" height="156" src="assets/qr/${n}.png" alt="${n}회차 공개 교재 QR"><figcaption>${n}회차 접속</figcaption></figure></div>
 <h3>회사 계정으로 실습할 때</h3><p>팀의 교육용 SharePoint 사이트와 목록 편집 권한을 먼저 확인합니다. 웹 브라우저 탭 두 개를 열어 교재와 대장을 나눠 둡니다. 8~9회차에 실제 흐름까지 다룬다면 Power Automate 탭도 엽니다. 권한 요청이나 추가 구매 창이 뜨면 가상 실습을 엽니다.</p>
 <div class="groupBtn">${link('https://teams.microsoft.com/','Teams 웹 ↗')}${link('https://make.powerautomate.com/','Power Automate 웹 ↗')}${btn('photos','화면 해설')}</div>
 <h3>앱별 기능과 한계</h3><p>앱을 고르면 기능 검색과 한계 사례가 새 탭에 열립니다. 현재 수업으로 돌아오려면 새 탭을 닫으세요.</p>
 <div class="groupBtn">${link('basics.html?guide=lists','Lists ↗')}${link('basics.html?guide=teams','Teams ↗')}${link('basics.html?guide=automate','Power Automate ↗')}${link('basics.html?guide=apps','Microsoft 365 ↗')}</div>
 ${n===1?`<h3>오늘 본 그림과 앱</h3><div class="groupBtn">${link('#1/2','Azure와 회사 계정')}${link('#1/3/toolbox','Forms와 협업 앱')}${link('#1/4/automate','Power Automate')}${link('#1/4/platform','Power Platform')}${link('#1/2/apps','앱별 기능 모음')}</div>`:''}
 <h3>출처와 사례 범위</h3>${warning}${refs(src)}${refs(data.sources)}`);
 tray.querySelectorAll('a[href^=https]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
}
const galleryGroups={0:'Microsoft 365',1:'SharePoint',3:'Microsoft Lists',24:'Teams',29:'Power Automate',39:'Lists · 열과 입력',47:'Teams · 게시물',49:'Power Automate · 연결'};
function gallery(idx){
 popup('화면 해설 · '+keys.length+'장',`<div class="gallery"><div>${shotBox(keys,idx)}</div><div class="picker">${keys.map((k,i)=>`${galleryGroups[i]?`<h4>${galleryGroups[i]}</h4>`:''}<button aria-pressed="${i===idx}" data-do="gallery-${i}">${pad(i+1)}　${shots[k][0]}</button>`).join('')}</div></div>`);
 const el=tray.querySelector('.picker [aria-pressed=true]');el.parentElement.scrollTop=el.offsetTop-el.parentElement.offsetTop-65
}
function lab(activity){
 if(!labs[n]){
  let el=document.createElement('div');labs[n]=el;
  (n===1?window.makeStartLab:n<=3?window.makeListsLab:n<=6?window.makeTeamsLab:window.makeFlowLab)(el,n,caseRows,activity?.i)
 }
 popup(`${n}회차 가상 실습`,labs[n]);
 if(n>1&&activity){
  const target=activity.action||activity.virtual;
  labs[n].dataset.instructions=stepsOf(target);
  labs[n].dataset.subject=activity.title
 }

}
function act(cmd,button){
 const [a,...tail]=cmd.split('-'),v=tail.join('-'),i=Number(v);
 switch(a){
  case 'all':popup('전체 과정 · 수요일 9회',courses(true)+`<p>2026년 12월부터 2027년 3월까지 회당 120분입니다. 오전 10~12시 또는 오후 2~4시로 조율 예정입니다.</p><p>12월 30일이 어려우면 1월 20일로 대체합니다. 1월 13일은 3회차입니다. 2월 10일은 설 연휴 주간이라 수업이 없습니다.</p>`);break;

  case 'context':showClassHelp(n);break;
  case 'requests':inbox(record);break;
  case 'note':inbox(i);break;
  case 'table':sheet();break;
  case 'follow':follow(i);break;
  case 'extras':resources();break;
  case 'lab':{
   const block=Number(button.closest('.chapter')?.dataset.order||button.closest('.ws-guide')?.id.split('-').at(-1));
   lab(block?slots[block-1]:undefined);break
  }
  case 'photos':gallery(keys.indexOf(step?.pics?.[0]||photos[n-1][0]?.split(' ')[0]||'apps'));break;
  case 'gallery':gallery(i);break;
  case 'use':windowReader.open(v,0,1);break;
  case 'zoom':v?windowReader.open(v,Number(button.dataset.part||0)):windowReader.enlarge();break;
  case 'unzoom':photo.close();break;
  case 'scale':{
    const anchor=Array.from(page.querySelectorAll('.chapter,.ws-guide,#ws-examples,.sr-example,.em-topic,.fdi-app')).findLast(el=>el.getBoundingClientRect().top<=110);
    const offset=anchor?.getBoundingClientRect().top;
    const big=document.documentElement.classList.toggle('big');
    document.querySelectorAll('[data-do=scale]').forEach(b=>b.setAttribute('aria-pressed',big));
    if(anchor)window.scrollBy(0,anchor.getBoundingClientRect().top-offset);
    queueSync();break
  }
  case 'full':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{button.title='브라우저의 F11을 사용하세요'});break
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(b)act(b.dataset.do,b);
 if(e.target.closest('a[href^="#"]')&&modal.open){modal.close();dismissMenu()}
 const jump=e.target.closest('a[href^="#"]');
 if(jump&&!jump.classList.contains('skip')&&jump.hash===location.hash&&!e.ctrlKey&&!e.metaKey){
  e.preventDefault();seek(Number(jump.hash.split('/')[1])||0,true)
 }
 if(e.target.closest('.skip')){e.preventDefault();page.focus()}
});
$('#close').onclick=()=>modal.close();
for(const d of [modal,photo])d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)d.close()}});
window.addEventListener('hashchange',render);
setMenu(!compact.matches);
render();
const query=new URLSearchParams(location.search),reply=query.get('reply');
if(query.has('screen'))windowReader.open(query.get('screen'),Math.max(0,(Number(query.get('part'))||1)-1),['info','example','try'].indexOf(query.get('mode')));
else if(query.has('example'))showScene(n,Number(query.get('example'))-1);
else if(query.has('intro')&&n===1)seek(2,false);
else if(/^[1-8]$/.test(reply))follow(Number(reply)-1);
})();
