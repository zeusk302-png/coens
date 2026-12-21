(()=>{
'use strict';
const $=s=>document.querySelector(s),page=$('#main'),bar=$('#rail'),modal=$('#modal'),tray=$('#inside'),photo=$('#photo');
const outline=[
 ['12/23','도착 변경과 첫 대장','김해공항 도착이<br>두 시간 늦어졌어요'],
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
 ['lists-three','apps teams-chat sp-site lists-three flow-true','lists-three lists-empty','sp-site sp-menu lists-start lists-name lists-choice lists-status','lists-empty lists-first lists-save','lists-first lists-save','lists-choice lists-person lists-date lists-editall lists-edit lists-calendar','lists-first lists-editall lists-progress lists-three','lists-filter lists-check lists-apply lists-filtered lists-clear lists-three','lists-filtered lists-three'],
 ['sp-site lists-three','lists-choice lists-category','lists-urgency lists-memo','lists-eight lists-lodge','lists-five lists-eight','lists-five lists-cell lists-eight','lists-eight'],
 ['lists-eight lists-view','lists-filter lists-check lists-apply','lists-view lists-private','lists-eight','lists-filter lists-view lists-private','lists-filter lists-view lists-private lists-two','lists-eight'],
 ['teams-chat apps','teams-chat teams-channel','teams-chat teams-channel','teams-channel','teams-channel teams-post teams-compose','teams-sharepoint sp-site','teams-chat teams-channel'],
 ['teams-sharepoint sp-site','lists-lodge','teams-channel teams-menu','teams-menu teams-existing','lists-eight','lists-eight lists-view','teams-existing'],
 ['lists-eight','lists-lodge','lists-lodge','lists-lodge','lists-lodge lists-eight','teams-sharepoint sp-site','lists-lodge'],
 ['flow-type flow-true','lists-eight','flow-trigger flow-add','flow-branch flow-true flow-input','sp-site sp-menu lists-start lists-name','lists-first lists-save','flow-true'],
 ['flow-home apps','flow-type flow-trigger','flow-params sp-site','flow-add flow-search flow-compare flow-branch','flow-branch flow-compose flow-input flow-true','lists-empty lists-save flow-true','flow-true flow-branch'],
 ['flow-home flow-true','flow-true flow-branch','flow-trigger flow-compare flow-input','flow-add flow-home','flow-home flow-trigger','flow-home sp-site','flow-home flow-true']];
const paths={grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',letter:'M2 5h20v14H2zM2 6l10 8L22 6',image:'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M16 8h.1',folder:'M2 6v14h20V7H11L9 4H2z',full:'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',close:'M5 5l14 14M19 5L5 19',right:'m9 5 7 7-7 7',left:'m15 5-7 7 7 7',go:'M4 12h16m-7-7 7 7-7 7',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',clock:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 6v6l4 2',practice:'M2 4h20v13H2zM12 17v4M7 21h10M8 11l3 3 5-6',check:'M4 12l6 6 10-12',zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6m-3-3v6'};
const icon=k=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
document.querySelectorAll('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i));
const pad=n=>String(n).padStart(2,'0'),keys=Object.keys(shots);
const btn=(a,content,c='soft')=>`<button class="${c}" data-do="${a}">${content}</button>`;
const link=(u,v,c='soft')=>`<a class="${c}" href="${u}"${/^(basics|handout)[.]html/.test(u)?' target="_blank" rel="noopener"':''}>${v}</a>`;
const refs=arr=>arr.map(([l,u])=>`<a class="source" href="${u}" target="_blank" rel="noopener noreferrer">${l} ↗</a>`).join('');
const src=[['코엔스 이동·숙소 지원','https://www.coens.com/home/sub02_02.php'],['코엔스 현장 지원·조달','https://www.coens.com/home/sub02_03.php']];
const warning='<p class="note">코엔스가 공개한 사업 분야를 참고한 교육용 가상 사례입니다. 일정과 처리 기준은 연습용입니다. 실제 고객·직원 정보는 입력하지 마세요.</p>';
const labs={},slides={};
let n,u,data,slots,step,elapsed=0,start=0,record=0;
function agenda(n){
 const mins=n===1?[10,15,10,15,7,3,15,15,10,10]:[10,15,20,15,20,20,10];
 let t=0,r=[];
 classroom[n].blocks.forEach((b,i)=>{
  if(t===60){r.push({title:'잠시 쉬어 가기',rest:true,t,end:70});t=70}
  r.push({...b,i,t,end:t+mins[i],pics:photos[n-1][i].split(' ')});
  t+=mins[i]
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
 return `<nav class="dateRail" aria-label="수업 날짜 선택">${outline.map(([date,title],i)=>`<a href="${dateHref(i+1)}" ${n===i+1?'aria-current="page"':''} aria-label="${dates[i]} · ${i+1}회차 ${title}"><time datetime="${dates[i]}">${date.replace('/','.')}</time><span>${i+1}회차</span></a>`).join('')}</nav>`
}
function renderRail(){
 bar.hidden=!u;
 $('#class').classList.toggle('onDate',!u);
 bar.innerHTML=!u?'':`${link(dateHref(n),icon('left')+n+'회차 처음으로','quiet')}<h3 class="lessonTitle">${outline[n-1][1]}</h3>
 <div class="outline">${slots.map((s,i)=>`<a href="#${n}/${i+1}" ${i+1===u?'class="current" aria-current="step"':''}><span>${s.t}분</span>${s.title}</a>`).join('')}</div><div class="railFoot">${labBtn()}${btn('requests',icon('letter')+'요청 원문 8건','quiet')}</div>`
}
const schedule=()=>`<div class="schedule">${slots.map((b,i)=>`<a class="${b.rest?'rest':''}" href="#${n}/${i+1}"><time>${pad(b.t)}–${pad(b.end)}분</time><b>${b.title}</b><small>${b.end-b.t}분</small>${icon('right')}</a>`).join('')}</div>`;
const timeline=()=>`<div class="route">${pair[n-1].map((j,k)=>`<button data-do="note-${j}"><i>${pad(j+1)}</i><span><small>${n===1?['12/23　20시 도착','12/23　22시 이후','12/24　7시 숙소 출발'][k]:caseRows[j].category+'　·　'+caseRows[j].status}</small><b>${caseRows[j].title}</b></span>${icon('right')}</button>`).join('')}</div>`;
const covers=[
 ['Microsoft 365 첫걸음<br>나의 첫 업무 대장','비행기가 두 시간 늦게 도착합니다. 어떤 앱으로 동료에게 알리고, 어디에 기록할까요? 앱의 역할을 익힌 뒤 Lists에 첫 요청 세 건을 남깁니다.'],
 ['여덟 건의 요청을<br>한눈에 보는 대장','첫날 적은 세 건에 업무 구분과 긴급도, 처리메모를 채웁니다. 새로 들어온 다섯 건은 그 아래에 이어 적습니다.'],
 ['남은 일만 골라 보는<br>세 가지 방법','교대까지 5분 남았습니다. 미완료 여섯 건에서 내 일, 긴급한 일, 기한이 지난 일을 각각 찾아 보기로 저장합니다.'],
 ['Teams에서 소식을<br>전할 곳 고르기','도착 변경 소식은 기존 글에 답하고, 새 무전기 견적은 글을 새로 씁니다. 개인 채팅과 채널에서 볼 수 있는 사람도 비교합니다.'],
 ['팀 채널에서 여는<br>하나의 업무 대장','두 사람이 같은 대장을 열어 봅니다. 원래 목록의 주소를 찾아 Teams에 연결하고, 두 화면에서 같은 요청을 찾습니다.'],
 ['늦은 입실 요청을<br>야간 담당자에게','밤 10시 이후 입실이 가능한 객실은 세 개 중 두 개입니다. 담당자와 회신 내용을 바꾸고 다음 사람이 확인할 일을 남깁니다.'],
 ['자동화를 시작하는<br>세 가지 기준','여덟 건 중 어떤 요청에 긴급 표시를 붙일까요? 시작 시점과 조건, 컴퓨터에 맡길 일을 정하고 연습용 목록을 따로 만듭니다.'],
 ['긴급 요청에만<br>확인 문구 만들기','Power Automate에서 새 요청의 긴급도를 확인하는 흐름을 만듭니다. 픽업과 숙소 요청을 한 건씩 넣고 두 결과를 비교합니다.'],
 ['실행 기록을 읽고<br>다음 사람에게 인계','흐름이 성공해도 차량 배정은 남아 있습니다. 두 건의 기록에서 실행된 작업과 건너뛴 작업을 구별하고 연습 흐름을 끕니다.']
];
const diagrams=[
 null,
 ['Lists','요청 대장',['업무 요청','구분','긴급도'],[['공항 픽업 차량 변경','이동','긴급'],['숙소 늦은 입실 확인','숙소','일반'],['현장용 무전기 견적','조달','일반']]],
 ['Lists','미완료 보기',['저장한 보기','표시 건수'],[['내 미완료','3건'],['긴급 미완료','2건'],['기한 초과 미완료','2건']]],
 ['Teams','업무요청 연습',['유형','내용'],[['기존 글','12월 23일 도착 변경'],['답글','배차 회신 대기 중'],['새 게시물','무전기 견적 요청']]],
 ['Teams','원본 대장 연결',['위치','목록'],[['SharePoint','업무요청_03'],['Teams 채널 탭','업무요청_03'],['두 곳의 원본','같은 대장 한 개']]],
 ['Teams','숙소 늦은 입실 확인',['항목','인수인계 내용'],[['담당자','A에서 B로 변경'],['확인 완료','객실 2개'],['회신 대기','나머지 객실 1개']]],
 ['Power Automate','자동화 설계',['순서','업무 규칙'],[['시작','새 요청이 등록되면'],['조건','긴급도 확인'],['작업','긴급할 때만 문구 작성']]],
 ['Power Automate','두 가지 조건 결과',['시험','조건','작업'],[['A  공항 픽업','긴급','문구 작성'],['B  숙소 입실','일반','건너뜀']]],
 ['Power Automate','실행 기록',['요청','시작 시각','걸린 시간'],[['시험 A','11:32:08','3초'],['시험 B','11:36:11','2초']]]
];
const previewNotes=['','8건 중 세 건을 골라 표시했습니다.','같은 요청이 여러 보기에 나타날 수 있습니다.','같은 업무의 후속 소식은 답글로 남깁니다.','채널 탭에서 원본을 엽니다.','숙소 연장 건과 구별하세요.','교육용 목록에서만 연습합니다.','두 건 모두 외부 발송은 없습니다.','두 실행 모두 성공했습니다.'];
function preview(){
 if(n===1)return `<figure class="portFirst"><img src="assets/port.svg" alt="부산항을 향해 내려오는 항공기와 컨테이너선"><figcaption>바다 07　·　해외 기술자 세 명의 첫 출근</figcaption></figure>`;
 const [app,title,cols,rows]=diagrams[n-1];
 return `<figure class="daySample">
 <figcaption><span>${icon(n<4?'grid':n<7?'letter':'practice')}${app}</span><span>가상 업무 예시</span></figcaption>
 <div><h2>${title}</h2>
 <table><thead><tr>${cols.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((cell,i)=>`<td>${i===row.length-1&&n===2?`<span class="level ${cell==='긴급'?'urgent':''}">${cell}</span>`:cell}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <p>${previewNotes[n-1]}</p></div></figure>`
}
const firstOverview=()=>`<section class="firstOverview"><h2>먼저 Microsoft 365를 만나 보세요</h2><div>${btn('map-0','9회 과정 한눈에 보기 '+icon('right'),'quiet')}${btn('intro','창과 탭 사용법 '+icon('right'),'quiet')}${btn('map-1','Microsoft 365 앱 소개 '+icon('right'),'quiet')}</div></section>`;
const special={
 2:'12월 30일 수업이 어려우면 2027년 1월 20일로 대체합니다. 1월 13일에 썼던 예시와 구별해 첫날의 세 건부터 시작하세요.',
 3:'2회차가 1월 20일로 미뤄지면 오늘은 가상 실습의 여덟 건을 사용합니다. 첫날 만든 세 건은 그대로 두세요.',
 6:'2월 10일은 설 연휴 주간이라 쉽니다. 2월 17일에 5회차에서 연결한 대장을 다시 엽니다.'
};
function home(){
 const [title,copy]=covers[n-1], [year,month,day]=dates[n-1].split('-').map(Number);
 return `<div class="dayView stream${Math.ceil(n/3)}">
 ${dateRail()}
 <section class="dayHero"><div class="heroCopy"><h1>${title}</h1>
 <div class="dayWhen"><time datetime="${dates[n-1]}">${year}년 ${month}월 ${day}일 수요일</time><span>${n}회차 · 120분</span></div>
 <p>${copy}</p><div class="heroLinks">${link('#'+n+'/1',(n===1?'처음부터 시작하기':n+'회차 수업 시작')+icon('go'),'primary')}${btn('schedule','수업 순서 보기','quiet')}</div></div>
 ${preview()}</section>
 ${special[n]?`<p class="dayNotice">${special[n]}</p>`:''}
 ${n===1?firstOverview():''}
 <div class="dayAgenda"><section><h2 id="todayPlan" tabindex="-1">수업 순서</h2><p>시작 후 60분에 10분간 쉽니다. 원하는 활동을 누르면 그곳부터 이어집니다.</p>${schedule()}</section>
 <aside><h2>오늘의 결과물</h2><p>${data.finish}</p>
 <h3>시작하기 전에</h3><p>${data.bring}</p><div class="groupBtn">${btn('lab',icon('practice')+'가상 실습 열기','soft')}${link('handout.html#s'+n,n+'회차 실습지 ↗','quiet')}</div>
 <details class="fix"><summary>촬영 화면과 참고 자료</summary><div class="groupBtn">${btn('photos','화면 해설')}${btn('extras','자료실')}</div>${refs(data.sources)}${warning}</details></aside></div>
 <section class="dayRequests"><div class="lineHead"><h2>오늘 다룰 요청</h2><div class="groupBtn">${btn('requests','원문 8건','quiet')}${btn('follow-'+pair[n-1][0],'후속 회신 사례 '+icon('right'),'quiet')}</div></div>${timeline()}</section>
 ${sceneLauncher(n)}
 <footer class="stepbar">${n>1?link(dateHref(n-1),icon('left')+outline[n-2][0]+'　이전 수업'):btn('all','전체 일정')}${n<9?link(dateHref(n+1),outline[n][0]+'　다음 수업 '+icon('right')):link(dateHref(1),'첫 수업으로')}</footer></div>`
}
function shotBox(list,idx,action){
 const key=list[idx],s=shots[key],guide=windowGuides[key];
 return `<div class="viewer"><div class="between"><span class="shotLabel">실제 화면　${idx+1} / ${list.length}</span>${btn('zoom-'+key,icon('zoom')+'화면 확대 · 해설','quiet')}</div>
 <button class="shot" aria-haspopup="dialog" data-do="zoom-${key}"><img src="assets/classroom/${key}.jpg" alt="${s[0]} 해설 열기"></button>
 <div class="wg-name"><span>${guide.where}</span><button class="soft" data-do="use-${key}">업무 예시 · 해보기 ›</button></div>
 <p class="wg-intent">${guide.purpose}</p>
 <div class="wg-summary"><strong>사용 예시</strong><p class="wg-intent">${s[1]}</p></div>
 ${list.length>1&&action==='slide'?`<div class="slide"><button data-do="${action}-${(idx-1+list.length)%list.length}" aria-label="이전 화면">${icon('left')}</button>${list.map((v,i)=>`<button data-do="${action}-${i}" title="${shots[v][0]}" aria-label="${i+1}번 ${shots[v][0]}" ${i===idx?'aria-current="true"':''}>${i+1}</button>`).join('')}<button data-do="${action}-${(idx+1)%list.length}" aria-label="다음 화면">${icon('right')}</button></div>`:''}</div>`
}
const navigation=()=>`<footer class="stepbar">${link(u===1?'#'+n:'#'+n+'/'+(u-1),icon('left')+'이전')}${u<slots.length?link('#'+n+'/'+(u+1),`다음 · ${slots[u].title} ${icon('go')}`,'primary'):n<9?link(dateHref(n+1),`${n+1}회차 미리 보기 ${icon('go')}`,'primary'):btn('all','전체 과정으로 '+icon('go'),'primary')}</footer>`;
const place={},clocks={};
let lastPage='',practice=true;
const where=()=>n+'/'+u, inLab=()=>!!(step?.virtual&&practice),pathId=()=>where()+(inLab()?'-lab':'');
const linesHere=()=>inLab()?step.virtual:step.steps, at=()=>place[pathId()]||0;
const chapterApps=['Outlook','Teams','OneDrive','SharePoint','Lists','Power Automate'];
const appLinks=()=>chapterApps.map((a,k)=>btn('map-2-'+['outlook','teams','onedrive','sharepoint','lists','flow'][k],a,'soft')).join('');
function getPicture(){
 const index=Math.round(at()*(step.steps.length-1)/Math.max(1,linesHere().length-1));
 let i=step.guide[index]||0;
 switch(where()){
  case '1/4':if(inLab())i=[3,3,3,4,4,5,5,5,5][at()];break;
  case '1/8':if(inLab())i=[0,0,0,1,1,0,0,2,2,3,4,5,4][at()];break;
  case '2/3':i=index>=8&&index<12||index===13?1:0;break;
  case '2/4':i=index>=6&&index<=10?1:0;break;
  case '2/5':i=index<2||index===10||index===18?0:1;break;
  case '2/7':i=index<2?0:index===2||index===10||index===17?1:2;break;
  case '3/1':i=0;break;
  case '3/7':if(index>=7||inLab())i=3;break;
  case '4/6':i=index<2?0:index===2||index===7?1:2;break;
  case '8/3':i=index===2?1:0;break;
 }
 return Math.min(step.pics.length-1,i??0)
}
// 확대하면 방금 읽은 입력 칸부터 연다. 직접 다른 사진으로 넘긴 경우 처음부터 살펴본다.
function focusPart(key){
 if(step.pics[getPicture()]!==key)return 0;
 const text=linesHere()[at()];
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
function displayPhoto(){
 const list=step.pics,j=slides[location.hash]??getPicture(),key=list[j],caption=windowGuides[key].where;
 const browse=list.length>1?`<div class="movePhoto"><button data-do="slide-${(j+list.length-1)%list.length}" aria-label="이전 사진">${icon('left')}</button><span>${j+1} / ${list.length}</span><button data-do="slide-${(j+1)%list.length}" aria-label="다음 사진">${icon('right')}</button></div>`:'';
 return `<div class="viewer refView"><div class="between"><span class="shotLabel">실제 화면 · 위치 참고</span>${btn('zoom-'+key,icon('zoom')+'확대와 해설','quiet')}</div>
 <button class="shot" aria-haspopup="dialog" data-do="zoom-${key}"><img src="assets/classroom/${key}.jpg" alt="${caption} 크게 보기"></button>
 <div class="between bottomPic"><strong>${caption}</strong>${browse}</div></div>
 <div class="photoTip">${key.startsWith('flow-')?'실제 편집기 사진입니다. 연결 후 설정과 실행 결과는 가상 실습에서 확인합니다.':inLab()?'사진은 실제 앱의 예시입니다. 입력은 ‘가상 실습’에서 하세요.':'사진을 누르면 표시된 부분의 뜻과 사용 예시가 나옵니다.'}</div>`
}
function actionFor(text,k){
 const tabs=courseScenes[n].tabs,match=tabs.findIndex(t=>text.includes(t.title));
 if(where()==='1/1'){
  if(!k)return btn('map-0','9회 과정 한눈에 보기 '+icon('go'),'primary')+'<small>첫 2분 · 지도를 보고 ‘교재로’를 누르세요.</small>';
  if(k<=4)return btn('intro','창과 탭부터 알아보기 '+icon('go'),'primary');
  return btn('note-'+Math.max(0,Math.min(2,k-6)),'원문 8건 보기 '+icon('go'),'primary')
 }
 if(where()==='1/2')return btn('map-1','Microsoft 365 전체 소개 열기 '+icon('go'),'primary')+'<small>15분 · 계정과 앱을 살펴보고 마지막 화면에서 Lists 기초로 이어갑니다.</small>';
 let extra='';
 if(match>=0)extra=`<button data-scene="${n}" data-index="${match}" class="primary">업무 예시 · ${tabs[match].title} ›</button>`;
 else if(text.includes('업무 예시'))extra=btn('scene','업무 예시 열기 ›','primary');
 else if(/대조표|입력값 표/.test(text))extra=btn('table','대장 입력값 대조표');
 else if(/원문|요청 8건/.test(text))extra=btn('requests','원문 8건');
 if(where()==='1/3')return extra+link('basics.html#/lesson/1/structure','행과 열을 입체 모형으로 보기 ↗');
 return extra+btn('lab',icon('practice')+(inLab()?'가상 실습 열기':'가상 실습에서 확인'),inLab()&&!extra?'primary':'soft')
}
function card9(){
 const items=linesHere(),k=at(),last=k===items.length-1,common=!step.virtual,map=where()==='1/2';
 const label=`<label>단계 <select id="cueIndex" aria-label="따라 할 단계">${items.map((_,i)=>`<option value="${i}" ${i===k?'selected':''}>${i+1} / ${items.length}</option>`).join('')}</select></label>`;
 return `<section class="coachCard"><div class="coachTop">
 ${common?`<b>함께 살펴보기</b>`:`<div class="modeBtns"><button data-do="route-1" aria-pressed="${inLab()}">교재에서 연습</button><button data-do="route-0" aria-pressed="${!inLab()}">M365 교육 계정</button></div>`}
 ${label}</div>
 <div class="coachBody"><div class="say"><div><p class="instruction" aria-live="polite">${items[k]}</p>
 <div class="doNow">${actionFor(items[k],k)}</div></div>
 <div class="nextLine"><button data-do="back" class="soft" ${!k?'disabled':''}>${icon('left')} 이전 단계</button>${btn(last?'done':'advance',(last?'활동 정리로':map?'다음 설명':'다음 단계')+icon('right'),'primary')}</div>
 </div><div id="shots">${displayPhoto()}</div></div></section>
 ${map?`<div class="appQuick"><b>다시 보고 싶은 앱</b><div class="groupBtn">${appLinks()}${btn('map-4','다른 앱 12개')}${btn('done','활동 정리로 ›','quiet')}</div></div>`:''}
 <div class="guideFooter"><div class="groupBtn">${btn('requests','원문 8건','quiet')}${btn('table','입력값 대조표','quiet')}${common?btn('lab','가상 실습','quiet'):''}${btn('intro','창과 탭 도움말','quiet')}</div>
 <span>${inLab()?'가상 실습 위쪽의 ‘다음 설명’은 안내문만 넘깁니다. 입력과 저장은 아래에서 직접 하세요.':common?'창을 닫으면 이 자리로 돌아옵니다.':'회사 실무 자료는 쓰지 마세요. 권한이나 추가 결제가 필요하면 교재에서 연습하세요.'}</span></div>
 <details class="fix"><summary>화면이 다르거나 막혔을 때</summary><p>${step.fix}</p></details>
 <details class="fix"><summary>전체 ${items.length}단계 펼치기 · 원하는 줄로 이동</summary><ol class="steps">${items.map((s,i)=>`<li><button data-do="tick-${i}" ${i===k?'aria-current="step"':''}><i>${i+1}</i><span>${s}</span></button></li>`).join('')}</ol></details>`
}
function lessonPage(){
 const intro=`<div class="between lessonHead"><div class="flag">${link(dateHref(n),n+'회차','quiet')}<em></em>${step.t}~${step.end}분 <em></em>${step.end-step.t}분 활동</div>${btn('timer',icon('clock')+'<span id="time"></span>','timer')}</div>`;
 if(step.rest)return `${intro}<div class="restBlock"><h1>10분 뒤에 다시 만나요</h1><p>열어 둔 목록과 교재 탭은 그대로 두세요. 돌아오면 ‘${slots[u].title}’부터 이어갑니다.</p>${btn('timer','10분 타이머 시작','primary restTimer')}</div>${navigation()}`;
 return `${intro}<h1 class="lessonH">${step.title}</h1><p class="question">${step.why}</p>
 <div id="focus9">${card9()}</div>
 <p class="result" tabindex="-1" id="takeaway"><strong>${icon('check')}활동 정리</strong>${step.check}</p>
 ${u===slots.length?`<div class="review"><h2>${n}회차 마무리</h2><p>${data.finish}</p><div class="groupBtn">${link('handout.html#s'+n,'이번 수업 실습지 ↗')}</div></div>`:''}
 ${navigation()}
 ${sceneLauncher(n,step.i)}
 ${where()==='1/2'?`<div class="groupBtn">${link('basics.html#/lesson/1/apps','앱별로 더 알아보기 ↗')}${link('basics.html?guide=apps','기능과 한계 찾아보기 ↗')}</div>`:''}
 <details class="fix"><summary>이번 회차 참고 자료</summary>${refs(data.sources)}</details>`
}
function go9(i,up=false){
 place[pathId()]=Math.min(Math.max(0,i),linesHere().length-1);
 delete slides[location.hash];
 $('#focus9').innerHTML=card9();
 if(modal.open&&$('#labCue'))$('#labCue').innerHTML=cue();
 else if(up||$('#focus9').getBoundingClientRect().top<50||$('.nextLine').getBoundingClientRect().bottom>innerHeight)$('#focus9').scrollIntoView({block:'start'})
}
function cue(){
 const k=at(),items=linesHere();
 return `<button data-do="back" aria-label="이전 실습 단계" ${!k?'disabled':''}>${icon('left')}</button><b>설명 ${k+1}/${items.length}</b><p aria-live="polite">${items[k]}</p>${k+1<items.length?btn('advance','다음 설명 '+icon('right')):btn('done','활동 정리로 ›')}`
}
document.addEventListener('change',e=>{if(e.target.id==='cueIndex')go9(+e.target.value)});

function tick(){
 if(!step||!$('#time'))return;
 let ran=elapsed+(start?Date.now()-start:0),left=Math.max(0,Math.ceil(((step.end-step.t)*60000-ran)/1000));
 if(!left){start=0;elapsed=(step.end-step.t)*60000;$('#time').textContent='활동 시간 종료 · 다시 시작'}
 else $('#time').textContent=`${pad(Math.floor(left/60))}:${pad(left%60)}　${start?'일시 정지':elapsed?'계속':'시작'}`;
 if($('.restTimer'))$('.restTimer').textContent=start?'일시 정지':left&&elapsed?'계속 쉬기':'10분 타이머 시작'
}
function render(){
 if(modal.open)modal.close();if(photo.open)photo.close();if($('#explain').open)$('#explain').close();if($('#scene').open)$('#scene').close();
 const m=location.hash.match(/^#([1-9])(?:[/](\d+))?$/);
 n=Number(m?.[1])||dates.indexOf(location.hash.slice(1))+1||1;data=classroom[n];slots=agenda(n);u=Math.min(Number(m?.[2]||0),slots.length);step=slots[u-1];
 if(lastPage)clocks[lastPage]=elapsed+(start?Date.now()-start:0);lastPage=where();
 elapsed=clocks[lastPage]||0;start=0;document.title=`${n}회차 ${step?.title||outline[n-1][1]} · 코엔스 Microsoft 365`;
 renderRail();page.innerHTML=u?lessonPage():home();
 if(!u){
  const nav=$('.dateRail'),current=nav.querySelector('[aria-current]');
  nav.scrollLeft=current.offsetLeft-(nav.clientWidth-current.offsetWidth)/2;
  document.title=outline[n-1][0]+' · '+document.title;
 }
 tick();page.focus({preventScroll:true});window.scrollTo(0,0);bar.scrollTop=0;
 if(u){let el=bar.querySelector('[aria-current]');if(el&&el.offsetTop+el.offsetHeight>bar.clientHeight)bar.scrollTop=el.offsetTop-130}
}
function popup(title,body){
 $('#dialogTitle').textContent=title;tray.replaceChildren();if(typeof body==='string')tray.innerHTML=body;else tray.append(body);
 if(!modal.open)modal.showModal();tray.scrollTop=0
}
function inbox(j){
 record=j;const row=caseRows[j],note=caseNotes[j];
 popup('바다 07　·　원문 8건',`<p class="sub">가상 업무 인수인계　·　2026년 12월 23일 오전 10시 기준　·　1회차는 1~3번을 읽습니다.</p>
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
 popup('대장 입력값 대조표',`<p class="sub">가상 예제 번호입니다. 회사 목록의 ID와 다를 수 있습니다. 1회차에는 위에서 세 건의 제목·상태·담당자·마감일만 사용하세요.</p><div class="overflow"><table><thead><tr>${['번호','제목','상태','담당자','마감일','구분','긴급도','처리메모'].map(l=>`<th>${l}</th>`).join('')}</tr></thead><tbody>${caseRows.map((r,i)=>`<tr><td>${pad(i+1)}</td><th>${btn('note-'+i,r.title,'quiet')}</th><td>${r.status}</td><td>${r.person}</td><td>${r.date.slice(5)}</td><td>${r.category}</td><td>${r.urgency}</td><td>${r.memo}</td></tr>`).join('')}</tbody></table></div><p class="sub">첫 세 건이 이미 있다면 그 행에 빈칸만 채웁니다. 4~8번만 추가하세요. CSV의 본인과 짝은 연습용 표기입니다. 사람 열에서는 실제 교육용 계정을 선택합니다.</p><div class="groupBtn">${btn('requests','원문으로')}${csv()}${labBtn()}</div>`)
}

function resources(){
 popup('실습 자료와 접속 안내',`<div class="downloads"><div><h3>수업용 자료</h3><div class="groupBtn">${link('handout.html','9회 실습지 ↗','primary')}${csv()}${btn('table','대장 입력값 대조표')}</div><p>QR은 현재 회차 첫 화면으로 연결됩니다. 교육용 계정이 준비되지 않았다면 가상 실습부터 시작하세요. 실습은 교재를 새로고침하면 초기화됩니다.</p></div><figure><img width="156" height="156" src="assets/qr/${n}.png" alt="${n}회차 공개 교재 QR"><figcaption>${n}회차 접속</figcaption></figure></div>
 <h3>회사 계정으로 실습할 때</h3><p>팀의 교육용 SharePoint 사이트와 목록 편집 권한을 먼저 확인합니다. 웹 브라우저 탭 두 개를 열어 교재와 대장을 나눠 둡니다. 8~9회차에 실제 흐름까지 다룬다면 Power Automate 탭도 엽니다. 권한 요청이나 추가 구매 창이 뜨면 가상 실습을 엽니다.</p>
 <div class="groupBtn">${link('https://teams.microsoft.com/','Teams 웹 ↗')}${link('https://make.powerautomate.com/','Power Automate 웹 ↗')}${btn('photos','화면 해설')}</div>
 <h3>앱별 기능과 한계</h3><p>앱을 고르면 기능 검색과 한계 사례가 새 탭에 열립니다. 현재 수업으로 돌아오려면 새 탭을 닫으세요.</p>
 <div class="groupBtn">${link('basics.html?guide=lists','Lists ↗')}${link('basics.html?guide=teams','Teams ↗')}${link('basics.html?guide=automate','Power Automate ↗')}${link('basics.html?guide=apps','Microsoft 365 ↗')}</div>
 <h3>기초 보충</h3>${btn('intro','창과 탭부터 알아보기 '+icon('right'),'readFirst')}<p>컴퓨터가 낯설면 사무실 예제로 한 번 더 연습할 수 있습니다. 별도 교재에는 앱별 기능과 한계, 입체 모형, 메뉴 따라 하기가 있습니다. 바다 07 대장과 구별하세요.</p>
 <div class="groupBtn">${link('basics.html#/lesson/1/apps','앱의 역할과 한계')}${link('basics.html#/lesson/1/structure','행과 열 모형')}${link('basics.html#/lesson/1/start','사무실 예제')}</div>
 <h3>출처와 사례 범위</h3>${warning}${refs(src)}${refs(data.sources)}`);
 tray.querySelectorAll('a[href^=https]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
}
const galleryGroups={0:'Microsoft 365',1:'SharePoint',3:'Microsoft Lists',24:'Teams',29:'Power Automate',39:'Lists · 열과 입력',47:'Teams · 게시물',49:'Power Automate · 연결'};
function gallery(idx){
 popup('화면 해설 · '+keys.length+'장',`<div class="gallery"><div>${shotBox(keys,idx,'gallery')}</div><div class="picker">${keys.map((k,i)=>`${galleryGroups[i]?`<h4>${galleryGroups[i]}</h4>`:''}<button aria-pressed="${i===idx}" data-do="gallery-${i}">${pad(i+1)}　${shots[k][0]}</button>`).join('')}</div></div>`);
 const el=tray.querySelector('.picker [aria-pressed=true]');el.parentElement.scrollTop=el.offsetTop-el.parentElement.offsetTop-65
}
function lab(){
 if(!labs[n]){
  let el=document.createElement('div');labs[n]=el;
  (n===1?window.makeStartLab:n<=3?window.makeListsLab:n<=6?window.makeTeamsLab:window.makeFlowLab)(el,n,caseRows,step?.i)
 }
 popup(`${n}회차 가상 실습`,labs[n]);
 if(inLab())tray.insertAdjacentHTML('afterbegin','<div id="labCue">'+cue()+'</div>')
}
function act(cmd,button){
 const [a,...tail]=cmd.split('-'),v=tail.join('-'),i=Number(v);
 switch(a){
  case 'all':popup('전체 과정 · 수요일 9회',courses(true)+`<p>2026년 12월부터 2027년 3월까지 회당 120분입니다. 오전 10~12시 또는 오후 2~4시로 조율 예정입니다.</p><p>12월 30일이 어려우면 1월 20일로 대체합니다. 1월 13일은 3회차입니다. 2월 10일은 설 연휴 주간이라 수업이 없습니다.</p>`);break;
  case 'map':showFirstMap(+tail[0],tail[1]);break;
  case 'scene':$('.scene-choices .suggested')?.click();break;
  case 'route':practice=!!i;go9(at());break;
  case 'advance':go9(at()+1);break;
  case 'back':go9(at()-1);break;
  case 'done':if(modal.open)modal.close();$('#takeaway').focus({preventScroll:true});$('#takeaway').scrollIntoView();break;
  case 'intro':showClassHelp();break;
  case 'context':showClassHelp(n);break;
  case 'requests':inbox(record);break;
  case 'note':inbox(i);break;
  case 'table':sheet();break;
  case 'follow':follow(i);break;
  case 'schedule':$('#todayPlan').focus({preventScroll:true});$('#todayPlan').scrollIntoView();break;
  case 'extras':resources();break;
  case 'lab':lab();break;
  case 'photos':gallery(keys.indexOf(step?.pics?.[slides[location.hash]??getPicture()]||photos[n-1][0].split(' ')[0]));break;
  case 'gallery':gallery(i);break;
  case 'slide':slides[location.hash]=i;$('#shots').innerHTML=displayPhoto();break;
  case 'use':windowReader.open(v,0,1);break;
  case 'zoom':v?windowReader.open(v,button.closest('#shots')?focusPart(v):0):windowReader.enlarge();break;
  case 'unzoom':photo.close();break;
  case 'timer':if(start){elapsed+=Date.now()-start;start=0}else{if(elapsed>=(step.end-step.t)*60000)elapsed=0;start=Date.now()}tick();break;
  case 'tick':go9(i,true);break;
  case 'scale':button.setAttribute('aria-pressed',String(document.documentElement.classList.toggle('big')));break;
  case 'full':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{button.title='브라우저의 F11을 사용하세요'});break
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(b)act(b.dataset.do,b);
 if(e.target.closest('a[href^="#"]')&&modal.open)modal.close();
 if(e.target.closest('.skip')){e.preventDefault();page.focus()}
});
$('#close').onclick=()=>modal.close();
for(const d of [modal,photo])d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)d.close()}});
window.addEventListener('hashchange',render);
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||$('dialog[open]')||e.target.matches('input,textarea,select')||!['ArrowRight','ArrowLeft'].includes(e.key))return;
 if(step&&!step.rest){
  if(e.key==='ArrowRight'&&at()+1<linesHere().length)return go9(at()+1);
  if(e.key==='ArrowLeft'&&at()>0)return go9(at()-1);
 }
 if(e.key==='ArrowRight'&&u<slots.length)location.hash=n+'/'+(u+1);
 if(e.key==='ArrowLeft'&&u)location.hash=u===1?''+n:n+'/'+(u-1)
});
setInterval(tick,1000);render();
const query=new URLSearchParams(location.search),reply=query.get('reply');
if(/^[0-5]$/.test(query.get('map')))showFirstMap(Number(query.get('map')),query.get('app'));
else if(query.has('screen'))windowReader.open(query.get('screen'),Math.max(0,(Number(query.get('part'))||1)-1),['info','example','try'].indexOf(query.get('mode')));
else if(query.has('example'))showScene(n,Number(query.get('example'))-1);
else if(query.has('intro'))showClassHelp();
else if(/^[1-8]$/.test(reply))follow(Number(reply)-1);
})();