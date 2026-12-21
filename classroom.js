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
const lines=['해외 기술자 3명 · 김해공항','본점 요청함 · 이동, 숙소, 현장, 조달','미완료 6건 · 그중 긴급 2건','채팅 · 게시물 · 파일','기존 SharePoint 목록 · 채널 탭','야간 인계 · 회신 대기','시작 조건 · 판단 · 작업','시험 A와 B · 외부 전송 없음','성공 · 건너뛴 작업 · 실패'];
const pair=[[0,1,2],[3,4,5],[0,4,6],[0,2,3],[1,4,0],[1,4,6],[0,2,6],[0,1,2],[6,0,1]];
const photos=[
 ['lists-three','apps teams-chat sp-site lists-three flow-true','lists-three lists-empty','sp-site sp-menu lists-start lists-name lists-choice lists-status','lists-empty lists-first lists-save','lists-first lists-save','lists-choice lists-person lists-date lists-editall lists-edit lists-calendar','lists-first lists-editall lists-progress lists-three','lists-filter lists-check lists-apply lists-filtered lists-clear lists-three','lists-filtered lists-three'],
 ['sp-site lists-three','lists-choice lists-status','lists-choice','lists-editall lists-edit','lists-empty lists-save','lists-empty','lists-three'],
 ['lists-clear lists-view','lists-filter lists-check lists-apply','lists-view lists-private','lists-edit','lists-filter lists-view lists-private','lists-filter lists-view lists-private','lists-clear'],
 ['teams-chat apps','teams-chat teams-channel','teams-chat teams-channel','teams-channel','teams-channel','teams-sharepoint sp-site','teams-chat teams-channel'],
 ['teams-sharepoint sp-site','lists-editall','teams-channel teams-menu','teams-menu teams-existing','lists-three','lists-clear lists-view','teams-existing'],
 ['lists-three','lists-editall','lists-edit','lists-editall','lists-progress lists-save','teams-sharepoint sp-site','lists-edit'],
 ['flow-type flow-true','lists-three','flow-trigger flow-add','flow-branch flow-true flow-input','sp-site sp-menu lists-start lists-name','lists-first lists-save','flow-true'],
 ['flow-home apps','flow-type flow-trigger','flow-add sp-site','flow-add flow-search flow-compare flow-branch','flow-branch flow-compose flow-input flow-true','lists-empty lists-save flow-true','flow-true flow-branch'],
 ['flow-home flow-true','flow-true flow-branch','flow-trigger flow-compare flow-input','flow-add flow-home','lists-three flow-trigger','flow-home sp-site','flow-home flow-true']];
const paths={grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',letter:'M2 5h20v14H2zM2 6l10 8L22 6',image:'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M16 8h.1',folder:'M2 6v14h20V7H11L9 4H2z',full:'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',close:'M5 5l14 14M19 5L5 19',right:'m9 5 7 7-7 7',left:'m15 5-7 7 7 7',go:'M4 12h16m-7-7 7 7-7 7',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',clock:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 6v6l4 2',practice:'M2 4h20v13H2zM12 17v4M7 21h10M8 11l3 3 5-6',check:'M4 12l6 6 10-12',zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6m-3-3v6'};
const icon=k=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
document.querySelectorAll('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i));
const pad=n=>String(n).padStart(2,'0'),keys=Object.keys(shots);
const btn=(a,content,c='soft')=>`<button class="${c}" data-do="${a}">${content}</button>`;
const link=(u,v,c='soft')=>`<a class="${c}" href="${u}"${/^(basics|handout)[.]html/.test(u)?' target="_blank" rel="noopener"':''}>${v}</a>`;
const refs=arr=>arr.map(([l,u])=>`<a class="source" href="${u}" target="_blank" rel="noopener noreferrer">${l} ↗</a>`).join('');
const src=[['코엔스 이동·숙소 지원','https://www.coens.com/home/sub02_02.php'],['코엔스 현장 지원·조달','https://www.coens.com/home/sub02_03.php']];
const warning='<p class="note">코엔스가 공개한 사업 분야를 참고한 교육용 가상 사례입니다. 일정과 처리 기준은 연습용입니다. 실제 고객·직원 정보는 입력하지 마세요.</p>';
const labs={},answers={},checks={},slides={},decisions={};
// 활동 문장마다 대응하는 화면이 있는 경우만 체크와 함께 넘긴다.
const guidePics={
 '1/2':[0,0,1,0,2,3,4], '1/3':[0,0,1,1,0,0],
 '1/4':[0,1,3,4,5,5,5], '1/5':[0,0,1,1,2], '1/6':[1,1,0,0,0],
 '1/8':[0,1,2,3,4,5,3], '1/9':[0,3,3,2,3,3,3], '1/10':[0,0,1,3,4,5],
 '8/4':[1,2,2,2,2,3], '8/6':[0,1,2,2,3,3,3]
};
let n,u,data,slots,step,elapsed=0,start=0,record=0;
function agenda(n){
 const mins=n===1?[10,15,10,13,7,5,15,15,10,10]:[10,15,20,15,20,20,10];
 let t=0,r=[];
 classroom[n].blocks.forEach((b,i)=>{
  if(t===60){r.push({title:'잠시 쉬어 가기',rest:true,t,end:70});t=70}
  r.push({...b,i,t,end:t+mins[i],pics:photos[n-1][i].split(' ')});
  t+=mins[i]
 });
 return r
}
function courses(withSubjects=false){
 return '<div class="courses">'+outline.map(([date,title],i)=>`${i%3?'':`<h3>${i/3+1}개월차 · ${cats[i/3]}</h3>`}<a class="${i+1===n?'current':''}" href="#${i+1}"><b>${pad(i+1)}</b><span>${title}${withSubjects?`<em class="courseTopic">예시 · ${courseScenes[i+1].name}</em>`:''}</span><small>${date}</small></a>`).join('')+'</div>'
}
const labBtn=()=>btn('lab',icon('practice')+'가상 실습','primary');
function renderRail(){
 bar.innerHTML=!u?`<div class="railTitle"><b>9회 실습 과정</b><small>회당 120분</small></div>${courses()}<div class="railFoot">${link('handout.html',icon('book')+'실습지와 정답','quiet')}${btn('extras',icon('folder')+'수업 준비와 자료','quiet')}</div>`:
 `${link('#'+n,icon('left')+n+'회차 처음으로','quiet')}<h3 class="lessonTitle">${outline[n-1][1]}</h3>
 <div class="outline">${slots.map((s,i)=>`<a href="#${n}/${i+1}" ${i+1===u?'class="current" aria-current="step"':''}><span>${s.t}분</span>${s.title}</a>`).join('')}</div><div class="railFoot">${labBtn()}${btn('requests',icon('letter')+'요청 원문 8건','quiet')}</div>`
}
const schedule=()=>`<div class="schedule">${slots.map((b,i)=>`<a class="${b.rest?'rest':''}" href="#${n}/${i+1}"><time>${pad(b.t)}–${pad(b.end)}분</time><b>${b.title}</b><small>${b.end-b.t}분</small>${icon('right')}</a>`).join('')}</div>`;
const timeline=()=>`<div class="route">${pair[n-1].map((j,k)=>`<button data-do="note-${j}"><i>${pad(j+1)}</i><span><small>${n===1?['12/23　20시 도착','12/23　22시 이후','12/24　7시 숙소 출발'][k]:caseRows[j].category+'　·　'+caseRows[j].status}</small><b>${caseRows[j].title}</b></span>${icon('right')}</button>`).join('')}</div>`;
function home(){
 const curr=outline[n-1];
 return `<div class="flag">${Math.ceil(n/3)}개월차 · ${cats[Math.floor((n-1)/3)]} <em></em> ${n}회차 <em></em> ${n<=2?2026:2027}. ${curr[0].replace('/','. ')}. 수요일 <em></em> 120분</div>
 ${n===2?'<p class="altdate">12월 30일 수업이 어려우면 2027년 1월 20일 수요일에 대체합니다.</p>':''}
 <section class="cover"><div class="lead"><div class="tiny">가상 프로젝트　바다 07</div><h1>${curr[2]}</h1><p>${data.goal}</p><div class="groupBtn">${link('#'+n+'/1','수업 시작 '+icon('go'),'primary')}${btn('lab',icon('practice')+'가상 실습')}</div>${btn('intro','창과 탭부터 알아보기 '+icon('right'),'readFirst')}</div>
 <div class="art"><img src="assets/port.svg" alt="부산 항구 위로 도착하는 항공기와 부두의 화물선"><span>${lines[n-1]}</span></div></section>
 ${sceneLauncher(n)}
 <div class="lineHead"><h2>오늘 다룰 요청</h2><div class="groupBtn">${btn('requests','원문 8건 보기','quiet')}${btn('follow-'+pair[n-1][0],'후속 회신 연습 '+icon('right'),'quiet')}</div></div>${timeline()}
 <div class="twoCol"><section><div class="lineHead"><h2>120분 수업 순서</h2>${btn('all','일정표','quiet')}</div>${schedule()}</section>
 <aside class="prep"><h3>시작하기 전에</h3><p>${data.bring}</p><div class="groupBtn">${btn('photos',icon('image')+'화면 해설')}${link('handout.html','실습지 ↗')}</div><h3>마칠 때 확인할 것</h3><p>${data.finish}</p>${warning}${refs(src)}</aside></div>
 <div class="stepbar">${n>1?link('#'+(n-1),icon('left')+'이전 회차'):btn('extras','자료실')}${link('#'+n+'/1','첫 활동으로 '+icon('go'),'primary')}</div>`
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
function quizBox(){
 const q=step.quiz,ans=answers[location.hash],tried=Number.isInteger(ans),win=ans===q.correct;
 return `<p class="tiny">한 문제로 확인하기</p><h3>${q.q}</h3><div class="answers">${q.a.map((a,i)=>`<button data-do="answer-${i}" aria-pressed="${ans===i}" class="${ans===i?win?'right':'wrong':''}"><b>${i+1}</b><span>${a}</span></button>`).join('')}</div><p role="status" class="explain" ${tried?'':'hidden'}>${win?'맞습니다. ':'다시 생각해 보세요. '}${q.explain}</p>`
}
const navigation=()=>`<footer class="stepbar">${link(u===1?'#'+n:'#'+n+'/'+(u-1),icon('left')+'이전')}${u<slots.length?link('#'+n+'/'+(u+1),`다음 · ${slots[u].title} ${icon('go')}`,'primary'):n<9?link('#'+(n+1),`${n+1}회차 미리 보기 ${icon('go')}`,'primary'):btn('all','전체 과정으로 '+icon('go'),'primary')}</footer>`;
function lessonPage(){
 const intro=`<div class="between"><div class="flag">${link('#'+n,n+'회차','quiet')}<em></em>${step.t}~${step.end}분 <em></em>${step.end-step.t}분 활동</div>${btn('timer',icon('clock')+'<span id="time"></span>','timer')}</div>`;
 if(step.rest)return `${intro}<div class="restBlock"><h1>10분 뒤에 다시 만나요</h1><p>열어 둔 목록과 교재 탭은 그대로 두세요. 돌아오면 ‘${slots[u].title}’부터 이어갑니다.</p>${btn('timer','10분 타이머 시작','primary restTimer')}</div>${navigation()}`;
 return `${intro}<h1 class="lessonH">${step.title}</h1><p class="question">${step.why}</p>
 ${n===1&&u<=2?btn('intro','창과 탭부터 알아보기 '+icon('right'),'readFirst'):''}
 <div class="activity"><div><div class="between"><h2>하나씩 따라 하기</h2>${btn('lab',icon('practice')+'가상 실습','soft')}</div>
 <p class="sub">${guidePics[n+'/'+u]?'따라 한 문장을 누르면 체크 표시와 함께 관련 화면이 나옵니다.':'마친 문장을 누르면 체크됩니다. 다시 누르면 표시가 사라집니다.'}</p>
 <ol class="steps">${step.steps.map((s,i)=>`<li><button data-do="tick-${i}" aria-pressed="${!!checks[location.hash+'-'+i]}"><i>${i+1}</i><span>${s}</span></button></li>`).join('')}</ol>
 ${n===1&&u===2?`<div class="groupBtn">${link('basics.html#/lesson/1/apps','각 앱은 어떤 일을 하나요? ↗')}${link('basics.html?guide=apps','앱별 기능과 한계 ↗')}</div>`:n===1&&u===3?link('basics.html#/lesson/1/structure','행과 열을 입체 모형으로 보기 ↗'):''}
 <p class="result"><strong>${icon('check')}여기까지 됐나요?</strong>${step.check}</p>
 <details class="fix"><summary>화면이 다르거나 막혔을 때</summary><p>${step.fix}</p></details>
 </div><div class="evidence"><div id="shots">${shotBox(step.pics,slides[location.hash]||0,'slide')}</div>
 <p class="sub">${n>=7?'편집 화면은 연결 전 예시입니다. 실행 기록과 결과는 가상 실습에서 확인하세요.':'교육용 계정에서 찍은 예시입니다. 사진을 눌러 기능 설명, 업무 예시, 해보기를 차례로 보세요. 회사의 화면은 다를 수 있습니다.'}</p><div class="groupBtn">${labBtn()}${btn('requests',icon('letter')+'원문 8건')}</div></div></div>
 ${sceneLauncher(n,step.i)}
 <section class="quiz" id="quiz">${quizBox()}</section>
 ${u===slots.length?`<div class="review"><h2>${n}회차 마무리</h2><p>${data.finish}</p>${link('handout.html#s'+n,'실습지에서 다시 풀기 ↗')}</div>`:''}
 <details class="fix"><summary>이번 회차 참고 자료</summary>${refs(data.sources)}</details>${navigation()}`
}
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
 n=Number(m?.[1]||1);data=classroom[n];slots=agenda(n);u=Math.min(Number(m?.[2]||0),slots.length);step=slots[u-1];
 elapsed=0;start=0;document.title=`${n}회차 ${step?.title||outline[n-1][1]} · 코엔스 Microsoft 365`;
 renderRail();page.innerHTML=u?lessonPage():home();tick();page.focus({preventScroll:true});window.scrollTo(0,0);bar.scrollTop=0;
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
 <p>${note.detail}</p><div class="groupBtn" style="margin:1em 0">${btn('follow-'+j,'후속 회신으로 연습하기 '+icon('right'))}</div><details><summary>다음 담당자에게 남길 답변과 완료 기준</summary>
 <h4>인수인계 문장 예시</h4><p>${note.next}</p><h4>완료로 바꿀 근거</h4><p>${note.proof}</p><h4>놓치기 쉬운 점</h4><p>${note.risk}</p></details>
 <details><summary>대장 입력값과 대조하기</summary><dl>${[['구분',row.category],['상태',row.status],['담당자',row.person],['마감일',row.date],['긴급도',row.urgency],['처리메모',row.memo]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></details>
 <div class="stepbar">${btn('table','8건 한눈에 보기')}${btn('note-'+((j+1)%8),j===7?'첫 요청으로':'다음 원문 '+icon('right'),'primary')}</div></article></div>`)
}
function follow(j){
 record=j;const entry=followups[j],row=caseRows[j];
 popup('후속 회신 연습　·　'+pad(j+1)+' / 08',`<div class="follow letter">
 <div class="between"><span class="tiny">12월 23일 ${entry.source}</span>${btn('note-'+j,icon('letter')+'처음 온 요청 읽기','quiet')}</div>
 <h2>${row.title}</h2><p class="sub">오전 10시 기준　${row.status}　·　${row.memo}</p>
 <blockquote>${entry.reply}</blockquote><h3>${entry.ask}</h3>
 <div id="choices" class="answers">${entry.options.map((a,k)=>`<button data-do="choose-${k}" aria-pressed="false"><b>${k+1}</b><span>${a}</span></button>`).join('')}</div>
 <div role="status" id="reason"></div><p class="sub">각 문항은 따로 연습합니다. 원본 대장의 건수와 상태는 그대로입니다. 실제 회신도 발송되지 않습니다.</p>
 <div class="stepbar">${btn('follow-'+((j+7)%8),icon('left')+'이전 회신')}${btn('follow-'+((j+1)%8),j===7?'첫 회신으로':'다음 회신 '+icon('go'),'primary')}</div></div>`);
 if(decisions[j]!==undefined)choose(decisions[j])
}
function choose(i){
 const q=followups[record],ok=q.key===i; decisions[record]=i;
 $('#choices').querySelectorAll('button').forEach((b,k)=>{b.setAttribute('aria-pressed',String(i===k));b.className=i===k?(ok?'right':'wrong'):''});
 $('#reason').innerHTML=ok?`<p class="explain">맞습니다. ${q.reasons[i]}</p><div class="result"><strong>${icon('check')}${q.result}</strong><p>${q.hand}</p></div>`:`<p class="explain" style="color:#843c13">${q.reasons[i]} 다시 골라 보세요.</p>`;
}
const csv=()=>'<a class="soft" href="files/coens-practice.csv" download>예제 8건 CSV ↓</a>';
function sheet(){
 popup('대장 입력값 대조표',`<p class="sub">가상 예제 번호입니다. 회사 목록의 ID와 다를 수 있습니다. 1회차에는 위에서 세 건의 제목·상태·담당자·마감일만 사용하세요.</p><div class="overflow"><table><thead><tr>${['번호','제목','상태','담당자','마감일','구분','긴급도','처리메모'].map(l=>`<th>${l}</th>`).join('')}</tr></thead><tbody>${caseRows.map((r,i)=>`<tr><td>${pad(i+1)}</td><th>${btn('note-'+i,r.title,'quiet')}</th><td>${r.status}</td><td>${r.person}</td><td>${r.date.slice(5)}</td><td>${r.category}</td><td>${r.urgency}</td><td>${r.memo}</td></tr>`).join('')}</tbody></table></div><p class="sub">첫 세 건이 이미 있다면 그 행에 빈칸만 채웁니다. 4~8번만 추가하세요. CSV의 본인과 짝은 연습용 표기입니다. 사람 열에서는 실제 교육용 계정을 선택합니다.</p><div class="groupBtn">${btn('requests','원문으로')}${csv()}${labBtn()}</div>`)
}

function resources(){
 popup('실습 자료와 접속 안내',`<div class="downloads"><div><h3>수업용 자료</h3><div class="groupBtn">${link('handout.html','9회 실습지와 정답 ↗','primary')}${csv()}${btn('table','대장 입력값 대조표')}</div><p>QR은 현재 회차 첫 화면으로 연결됩니다. 교육용 계정이 준비되지 않았다면 가상 실습부터 시작하세요. 실습은 교재를 새로고침하면 초기화됩니다.</p></div><figure><img width="156" height="156" src="assets/qr/${n}.png" alt="${n}회차 공개 교재 QR"><figcaption>${n}회차 접속</figcaption></figure></div>
 <h3>회사 계정으로 실습할 때</h3><p>팀의 교육용 SharePoint 사이트와 목록 편집 권한을 먼저 확인합니다. 웹 브라우저 탭 두 개를 열어 한쪽에는 교재를, 다른 쪽에는 실습 화면을 둡니다. 권한 요청이나 추가 구매 창이 뜨면 가상 실습을 엽니다.</p>
 <div class="groupBtn">${link('https://teams.microsoft.com/','Teams 웹 ↗')}${link('https://make.powerautomate.com/','Power Automate 웹 ↗')}${btn('photos','화면 해설')}</div>
 <h3>앱별 기능과 한계</h3><p>앱을 고르면 기능 검색과 한계 사례가 새 탭에 열립니다. 현재 수업으로 돌아오려면 새 탭을 닫으세요.</p>
 <div class="groupBtn">${link('basics.html?guide=lists','Lists ↗')}${link('basics.html?guide=teams','Teams ↗')}${link('basics.html?guide=automate','Power Automate ↗')}${link('basics.html?guide=apps','Microsoft 365 ↗')}</div>
 <h3>기초 보충</h3>${btn('intro','창과 탭부터 알아보기 '+icon('right'),'readFirst')}<p>컴퓨터가 낯설면 사무실 예제로 한 번 더 연습할 수 있습니다. 별도 교재에는 앱별 기능과 한계, 입체 모형, 메뉴 따라 하기가 있습니다. 바다 07 대장과 구별하세요.</p>
 <div class="groupBtn">${link('basics.html#/lesson/1/apps','앱의 역할과 한계')}${link('basics.html#/lesson/1/structure','행과 열 모형')}${link('basics.html#/lesson/1/start','사무실 예제')}</div>
 <h3>출처와 사례 범위</h3>${warning}${refs(src)}${refs(data.sources)}`);
 tray.querySelectorAll('a[href^=https]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
}
const galleryGroups={0:'Microsoft 365',1:'SharePoint',3:'Microsoft Lists',24:'Teams',29:'Power Automate'};
function gallery(idx){
 popup('화면 해설 · 39장',`<div class="gallery"><div>${shotBox(keys,idx,'gallery')}</div><div class="picker">${keys.map((k,i)=>`${galleryGroups[i]?`<h4>${galleryGroups[i]}</h4>`:''}<button aria-pressed="${i===idx}" data-do="gallery-${i}">${pad(i+1)}　${shots[k][0]}</button>`).join('')}</div></div>`);
 const el=tray.querySelector('.picker [aria-pressed=true]');el.parentElement.scrollTop=el.offsetTop-el.parentElement.offsetTop-65
}
function lab(){
 if(!labs[n]){
  let el=document.createElement('div');labs[n]=el;
  (n===1?window.makeStartLab:n<=3?window.makeListsLab:n<=6?window.makeTeamsLab:window.makeFlowLab)(el,n,caseRows)
 }
 popup(`${n}회차 가상 실습`,labs[n])
}
function act(cmd,button){
 const [a,...tail]=cmd.split('-'),v=tail.join('-'),i=Number(v);
 switch(a){
  case 'all':popup('전체 과정 · 수요일 9회',courses(true)+`<p>2026년 12월부터 2027년 3월까지 회당 120분입니다. 오전 10~12시 또는 오후 2~4시로 조율 예정입니다.</p><p>12월 30일이 어려우면 1월 20일로 대체합니다. 1월 13일은 3회차입니다. 2월 10일은 설 연휴 주간이라 수업이 없습니다.</p>`);break;
  case 'intro':showClassHelp();break;
  case 'context':showClassHelp(n);break;
  case 'requests':inbox(record);break;
  case 'note':inbox(i);break;
  case 'table':sheet();break;
  case 'follow':follow(i);break;
  case 'choose':choose(i);$('#reason').scrollIntoView({block:'nearest'});break;
  case 'extras':resources();break;
  case 'lab':lab();break;
  case 'photos':gallery(keys.indexOf(step?.pics?.[slides[location.hash]||0]||photos[n-1][0].split(' ')[0]));break;
  case 'gallery':gallery(i);break;
  case 'slide':slides[location.hash]=i;$('#shots').innerHTML=shotBox(step.pics,i,'slide');break;
  case 'use':windowReader.open(v,0,1);break;
  case 'zoom':v?windowReader.open(v):windowReader.enlarge();break;
  case 'unzoom':photo.close();break;
  case 'timer':if(start){elapsed+=Date.now()-start;start=0}else{if(elapsed>=(step.end-step.t)*60000)elapsed=0;start=Date.now()}tick();break;
  case 'tick':{const on=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(on));checks[location.hash+'-'+i]=on;
    const target=guidePics[n+'/'+u]?.[i];if(on&&step?.pics?.[target])act('slide-'+target,button);break}
  case 'answer':answers[location.hash]=i;$('#quiz').innerHTML=quizBox();$('#quiz [aria-pressed=true]').focus({preventScroll:true});break;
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
 if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||modal.open||photo.open||$('#explain').open||$('#scene').open||!['ArrowRight','ArrowLeft'].includes(e.key))return;
 if(e.key==='ArrowRight'&&u<slots.length)location.hash=n+'/'+(u+1);
 if(e.key==='ArrowLeft'&&u)location.hash=u===1?''+n:n+'/'+(u-1)
});
setInterval(tick,1000);render();
const query=new URLSearchParams(location.search),reply=query.get('reply');
if(query.has('screen'))windowReader.open(query.get('screen'),Math.max(0,(Number(query.get('part'))||1)-1),['info','example','try'].indexOf(query.get('mode')));
else if(query.has('example'))showScene(n,Number(query.get('example'))-1);
else if(query.has('intro'))showClassHelp();
else if(/^[1-8]$/.test(reply))follow(Number(reply)-1);
})();