(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const {units,routes,guides,dates}=window.lessonData;
const seed=window.requestSeed;
const {coensClass:projector,coensStorage:storage,lessonTools:tools}=window;
const icon=name=>`<i data-icon="${name}" aria-hidden="true"></i>`;
function icons(){
  $$('i[data-icon]:not([aria-hidden])').forEach(i=>{
    i.setAttribute('aria-hidden','true');
  });
}
const prefix='#/lesson/1/', KEY='coens:course:v3', panel=$('#panel');
const allowed=['접수','진행','완료'];
const startCopy=()=>seed.map(r=>r.status);
let lesson={},eco=0,lab={},stored=true,section='start',model,frame=0;
try{ lesson=JSON.parse(storage.getItem(KEY)) || {}; }catch{stored=false}
if(typeof lesson!=='object'||Array.isArray(lesson))lesson={};
if(![0,1,2].includes(lesson.route))lesson.route=0;
if(!Array.isArray(lesson.copy)||lesson.copy.length!==3||!lesson.copy.every(s=>allowed.includes(s)))lesson.copy=startCopy();
function save(){
  try{storage.setItem(KEY,JSON.stringify(lesson));stored=true}catch{stored=false}
}
const routeKey=key=>'path'+lesson.route+key;
const doneFor=g=>!!lesson[routeKey(g.id)];
const skipped=g=>lesson.route===2&&g.id==='build';
const taskName=g=>lesson.route===2?({build:'배정받은 목록',fields:'첫 요청 값 입력'}[g.id]||g.short):g.short;
function marks(){
  const original=needOriginal();
  const copied=lesson.checkedCopy&&lesson.copy.join()==='진행,완료,완료';
  return [!!lesson.read,eco===4,lesson.prediction===1,!!original,!!(original&&copied&&lesson[routeKey('back')]&&(lesson.route||lesson.returned)&&lesson.partner&&lesson.idea&&lesson.decision===1)];
}
function progress(){
  const status=marks(),count=status.filter(Boolean).length;
  units.forEach(([id],n)=>{
    const a=$(`[data-section="${id}"]`),ok=status[n];
    a.classList.toggle('done',ok);
    a.querySelector('.ordinal').innerHTML=ok?icon('check'):('0'+(n+1));
    a.setAttribute('aria-label',`${n+1}. ${units[n][1]}${ok?', 확인 완료':''}`);
  });
  $('#ratio').textContent=count+' / 5';
  $('#meter').value=count;
  $('#saveinfo').textContent=stored&&lab.saved!==false?(projector?'이 수업 탭에만 저장됩니다.':'이 브라우저에만 저장됩니다.'):'저장이 차단되어 이 창에서만 유지됩니다.';
  const link=$('#begin'), resume=units.some(([id])=>id===lesson.last)&&lesson.last!=='start';
  link.href=prefix+(resume?lesson.last:'start');
  link.innerHTML=(resume?'이어서 보기':projector?'첫 질문 열기':'혼자 공부하기')+icon('arrow-right');
  $('#restart').hidden=!resume;
  icons();
}
function table(rows,type='plain',cols=4){
  const heads=['제목','상태','담당자','마감일'];
  const body=rows.map(r=>{
    const title=type==='example'?`<button data-sample="${r.id}" aria-pressed="false">${r.title}</button>`:r.title;
    const status=type==='copy'?`<select aria-label="${r.title} 상태" data-copy="${r.id-1}">${allowed.map(s=>`<option${r.status===s?' selected':''}>${s}</option>`).join('')}</select>`:`<span class="badge s${r.status}">${r.status}</span>`;
    return '<tr>'+[title,status,r.person,r.date].slice(0,cols).map(cell=>`<td>${cell}</td>`).join('')+'</tr>';
  }).join('');
  return `<table class="sampletable" aria-label="${type==='copy'?'복습용 사본':type==='example'?'완성 예시':'요청 대조표'}"><thead><tr>${heads.slice(0,cols).map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>`;
}
function example(id=0){
  const row=seed[id-1];
  $$('[data-sample]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.sample)===id));
  $('#sampleanswer').innerHTML=row?`<b>${row.title}</b> · 담당자 ${row.person} · 마감일 ${row.date} · ${row.status}<br>`+
    ['제 담당이고 아직 진행 중입니다. 어제가 마감이니, 현재 상황을 확인해 알려 드려야 합니다.','이 요청은 오늘까지입니다. 점검을 부탁한 요청의 제목을 다시 골라 보세요.','이 요청은 짝이 이미 마쳤습니다. 프로젝터 점검은 누가 맡았을까요?'][id-1]:
    '프로젝터 점검의 제목을 눌러 담당자와 현재 상태를 찾아보세요.';
  if(id===1){lesson.read=true;save();progress()}
}
const ref=id=>`<a href="${references[id][1]}" rel="noopener noreferrer" target="_blank">${references[id][0]} ↗</a>`;
function check(key,label,disabled=false){
  return `<label class="verify"><input type="checkbox" data-verify="${key}"${lesson[key]&&!disabled?' checked':''}${disabled?' disabled':''}><span>${label}</span></label>`;
}

const large=()=>document.documentElement.classList.contains('big');
const steps=[3,8,9,12,14];
let joining=false;
function doStep(n){
 const stage=lesson.route===2&&n===2?11:steps[n];
 return `<button class="plain" data-walk="${stage}">화면에서 따라 하기 · ${stage}단계부터 ${icon('arrow-right')}</button>`;
}
function needOriginal(){
  if(lesson.route)return guides.every(g=>skipped(g)||doneFor(g));
  return !!(lab.edited&&lab.filtered&&lab.restored);
}
function assignment(){
 const target=$('#decision');
 const q=lesson.decision;
 const why=[
   '첫 요청의 처리 결과가 바뀌었다면 편집합니다. 이번에는 별도 기기의 새로운 고장입니다. 원래 기록과 마감일을 따로 남길 방법을 찾아보세요.',
   '맞습니다. 고장 난 기기와 접수 시점이 다르므로 독립된 요청입니다. 새 항목을 만들면 원래 점검 이력과 새 담당자를 구분할 수 있습니다.',
   '마감일이 다른 두 요청을 한 칸에 적으면 미완료 건수를 셀 수 없습니다. 요청 한 건을 한 행으로 기록하세요.'
 ];
 target.innerHTML=`<div class="question"><h3>새로운 상황을 혼자 판단해 보세요</h3>
   <p>첫 프로젝터 수리가 끝난 다음 날, 다른 회의실의 프로젝터도 고장 났습니다. 새 담당자와 기한이 정해졌습니다. 이전 기록도 남기려면 어떻게 할까요?</p>
   <div class="row">${['첫 요청 수정','새 항목 등록','첫 요청에 열 추가'].map((label,n)=>`<button data-decision="${n}" aria-pressed="${n===q}" class="choice">${label}</button>`).join('')}</div>
   <div role="status">${[0,1,2].includes(q)?`<p class="feedback ${q===1?'pass':''}">${why[q]}</p>`:''}</div></div>`;
}
function refreshBack(){
 const virtual=!lesson.route, ready=needOriginal(), back=routeKey('back');
 if(!$('#labReturn').hidden&&$('#labReturn p')){
   $('#labReturn p').textContent=ready?'완료한 안내문과 대장 번호를 확인하세요.':'먼저 가상 대장의 미완료 필터와 해제를 마치세요.';
 }
 const home=$('#reopen');
 const label=virtual?'내 가상 대장 다시 열기':'회사에서 다시 찾는 화면';
 home.innerHTML=virtual?
   `세 건을 모두 보이게 해 둔 <b>원래 대장</b>으로 돌아가세요. 내 자리 번호와 완료된 요청의 제목을 말한 뒤 ‘복습으로 돌아오기’를 누르세요. ${projector?'현재 수업 탭에서만 이어집니다.':'같은 브라우저 프로필에서만 이어집니다.'}`:
   `회사 대장에서 필터를 지우고 <b>Ctrl + D</b> 또는 주소창 별표로 즐겨찾기에 저장하세요. 새 탭에서 다시 열어 내 번호와 완료된 안내문을 확인합니다. 즐겨찾기가 없다면 교육용 사이트 → 설정 → 사이트 콘텐츠에서 내 번호의 목록을 찾습니다.`;
 home.innerHTML+=`<div class="actionrow"><button class="plain" ${virtual?'id="backToBoard"':'data-walk="15"'}>${label} ${icon('arrow-right')}</button></div>`;
 const needReturn=virtual&&!lesson.returned;
 $('#pairchecks').innerHTML=(!ready?`<p class="attention">내 대장 실습을 먼저 마치세요. <a href="${prefix}lab">실습 이어가기</a></p>`:
   needReturn?'<p class="attention">위의 ‘내 가상 대장 다시 열기’로 원본을 확인하고 복습으로 돌아오세요.</p>':'')+check(back,'내 대장에 돌아가 세 제목과 완료된 안내문을 다시 찾았습니다.',!ready||needReturn)
   +check('partner','짝에게 열을 추가해도 요청 수가 그대로인 이유를 설명했습니다.')
   +'<p class="smallprint">혼자 공부할 때는 화면을 가리고 말로 설명한 뒤 위의 해설과 비교하세요.</p>';
 $('#handoff').innerHTML=check('idea','새로 필요한 열 하나와 그 이유를 정했습니다.');
 icons();
}
function paths(){
 const i=lesson.route;
 const buttons=routes.map(([label],n)=>`<button data-route="${n}" aria-pressed="${i===n}">${label}</button>`).join('');
 $('#paths').innerHTML=$('#modes').innerHTML=buttons;
 const desc=routes[i][1].replace('이 브라우저에만',projector?'이 수업 탭에만':'이 브라우저에만');
 $('#pathInfo').textContent=desc;
 $('#pathTitle').textContent=i?desc+' 회사에서 직접 확인한 결과만 표시하세요. 교재는 회사 데이터를 조회하지 않습니다.':'아래 가상 대장에서 직접 연습하세요. 처음이라면 ‘메뉴 따라가기’에서 메뉴 위치를 익히고 이 자리로 돌아오세요.';
 $('#workbench').hidden=!!i;
 $('#manualTitle').textContent=i?'내 화면에서 따라 하고 확인하기':'회사 사이트의 메뉴와 입력값 대조하기';
 $('#labReturn').hidden=true;
 $('#directions').innerHTML=guides.map((g,n)=>{
    const sources=[0,2,1,2,3];
    const provided=i===2&&g.id==='fields';
    const verify=i?check(routeKey(g.id),provided?'첫 항목의 담당자와 마감일을 확인했습니다. 열은 이미 준비되어 있었습니다.':g.check):'';
    const start=i===1&&n===0||i===2&&n===1?' open':'';
    if(skipped(g))return `<details class="guideStep" id="build">
      <summary><span>${g.time}분</span><b>배정받은 예비 목록 찾기</b></summary>
      <div class="guideBody"><p>${g.reserve}</p>
      <p>내 번호가 맞아도 항목이 이미 있으면 입력을 멈추고, 실습용으로 배정받은 빈 목록인지 먼저 확인하세요.</p>
      <div class="actionrow"><a href="${prefix}first">첫 요청 입력하기 →</a><button class="plain" data-popup="join">가상 예제로 합류</button></div></div>
    </details>`;
    const reference=n===3?`<details class="help"><summary>두 건을 수정한 뒤 정답과 대조하기</summary>${table(seed)}</details>`:'';
    return `${n===2?`<div class="midway"><b>55~60분　여기서 함께 확인하세요</b><p>내 자리 번호와 접수 한 건을 다시 열어 보세요.</p><div class="actionrow"><button class="plain" data-popup="checkpoint">확인할 세 가지</button><button class="plain" data-popup="rest">${icon('coffee')} 60~70분 휴식</button></div></div>`:''}
    <details class="guideStep" id="${g.id}"${start}>
      <summary><span>${g.time}분</span><b>${provided?'첫 요청에 담당자와 마감일 입력하기':g.title}</b></summary>
      <div class="guideBody">
        ${i===2&&g.reserve?`<p class="asideNote">${g.reserve}</p>`:''}
        <div class="actionrow">${doStep(n)}${ref(provided?2:sources[n])}</div>
        <ol>${g.steps.slice(provided?2:0).map(step=>`<li>${step}</li>`).join('')}</ol>
        ${reference}<p class="asideNote">${g.why}</p>
        <p><b>막혔을 때</b>　${g.trouble}</p>
        ${verify}
        <div class="row actlinks">${!i?`<a class="plain" href="${prefix}workbench">가상 대장으로 돌아가기 ${icon('arrow-up')}</a>`:''}
        ${i&&n<4?n===1?`<button data-popup="checkpoint" class="plain">첫 저장 함께 확인하기 ${icon('arrow-right')}</button>`:`<a class="plain" href="${prefix}${guides[n+1].id}">${guides[n+1].short} ${icon('arrow-right')}</a>`:''}</div>
      </div>
    </details>`;
 }).join('');
 guides.forEach((g,n)=>$$('.subtask')[n].textContent=taskName(g));
 $('#currentWalk').dataset.walk=i===2?'8':i?'1':String(walkStep());
 refreshBack();progress();
}
function walkStep(){
 if(!lab.seat)return 1;
 if(!lab.built)return 6;
 if(!lab.first||lab.step==='first')return 8;
 if(!lab.fields)return 9;
 if(!lab.rows[0]?.person)return 11;
 if(!lab.entered)return 12;
 if(!lab.edited)return 13;
 return lab.restored?15:14;
}
function addStudy(){
 $('#casecheck').innerHTML=`<details class="help"><summary>회의실 점검을 부탁한다는 말만으로 충분할까요?</summary><div>
 <p>“오늘 회의실 장비 좀 봐 주세요.” 이 한 줄을 받은 다음 담당자에게는 어떤 정보가 빠졌을까요? 먼저 말해 본 뒤 제목·상태·담당자·마감일을 표에서 하나씩 찾아보세요.</p>
 <p class="asideNote"><b>제목</b>은 할 일, <b>상태</b>는 처리 단계, <b>담당자</b>는 책임질 사람, <b>마감일</b>은 끝낼 날짜입니다. 마감일이 지났다고 자동으로 완료되지는 않습니다.</p>
 <p>처음 본 표는 일을 진행한 뒤의 완성 예시입니다. 잠시 뒤에는 처음 접수한 시점으로 돌아가 한 건씩 기록합니다. 마지막에는 복습용 사본만 바꿉니다.</p></div></details>`;
 $('#fielddesign').innerHTML=`<details class="help"><summary>어떤 열을 만들지 직접 정하려면?</summary><div>
 <p>“12월 22일까지 제가 프로젝터를 점검하기로 했고, 방금 접수했습니다.” 문장에서 네 가지 값을 먼저 찾은 뒤 아래 기준을 적용하세요.</p>
 <dl class="dictionary"><dt>제목</dt><dd>한 줄 텍스트로 일을 구별합니다. 다른 요청이 같은 제목을 쓸 수도 있습니다.</dd>
 <dt>상태</dt><dd>단일 선택입니다. ‘진행’, ‘하는 중’ 같은 표현을 하나로 통일합니다. 기본값은 접수입니다.</dd>
 <dt>담당자</dt><dd>사람 이름을 글자로 적으면 동명이인을 구분하기 어렵습니다. 사람 열에서 조직 계정 한 명을 검색해 지정하세요.</dd>
 <dt>마감일</dt><dd>날짜 열로 만들면 이번 주, 기한 초과처럼 날짜 순서에 맞는 조건을 쓸 수 있습니다.</dd></dl>
 <p>같은 요청이 진행으로 바뀔 때 새 행을 만들면 요청 수가 부풀어 오릅니다. 기존 항목을 열어 상태만 바꾸세요.</p></div></details>`;
 $('#leaveClass').hidden=!projector;
 if(projector){
   $('#launch').textContent='접속 QR 보기';
   $('#launch').dataset.popup='resources';
   $('.toolstrip [data-popup="resources"]').dataset.popup='newSession';
   $('.toolstrip [data-popup="newSession"]').textContent='다시 새 수업 시작';
 }
 $('#large').setAttribute('aria-pressed',large());
 $('#large span').textContent=large()?'기본 보기':'크게 보기';
 $('#large').setAttribute('aria-label',$('#large span').textContent);
 $('#large').title=$('#large span').textContent;
}

function review(){
  const rows=seed.map((r,i)=>({...r,status:lesson.copy[i]})).filter(r=>!lesson.reduced||r.status!=='완료');
  $('#copytable').innerHTML=rows.length?table(rows,'copy'):'<p class="asideNote">보이는 항목이 없습니다. 전체로 돌아가 각 상태를 확인하세요.</p>';
  $('#copynum').textContent=rows.length+' / 3건 표시';
  $('#unfinished').setAttribute('aria-pressed',!!lesson.reduced);
  $('#unfinished').textContent=lesson.reduced?'사본 전체 보기':'미완료만 보기';
  const perfect=lesson.copy.join()==='진행,완료,완료';
  if(perfect&&lesson.reduced&&!lesson.checkedCopy){lesson.checkedCopy=true;save()}
  else if(!perfect&&lesson.checkedCopy){lesson.checkedCopy=false;save()}
  $('#copyhint').innerHTML=perfect?(lesson.reduced?'<b>맞습니다.</b> 회의실 프로젝터 점검만 진행 중입니다. 계정 확인과 안내문은 완료되어 숨겨졌습니다.':'상태를 정확히 바꿨습니다. 미완료만 표시해 결과를 확인하세요.'):
    lesson.reduced?'먼저 사본 전체를 보세요. 점검은 진행 중이고 안내문은 이미 끝났습니다. 계정 확인의 상태를 살펴보세요.':
    '상태 칸을 눌러 바꾸세요. 이 사본에서는 선택한 값이 바로 반영됩니다.';
  progress();
}
const models=[
  ['요청서 3장','완성 예시 · 가상 요청 세 건','한 장에 제목, 상태, 담당자, 마감일이 적혀 있습니다.','목록으로 모으기'],
  ['표로 모으기','4열 · 3건','같은 종류의 정보가 세로로 모였습니다. 이번에는 두 건짜리 작은 대장으로 바꿔 보세요.','두 열로 시작하기'],
  ['두 열로 시작','실험용 사본 · 2열 · 2건','제목과 상태만 기록하던 대장입니다. 담당자와 마감일을 추가하면 요청은 몇 건이 될까요?','열 2개 추가하기'],
  ['열 추가','실험용 사본 · 4열 · 2건','두 건에 빈칸이 두 개씩 생겼습니다. 칸만 늘었고 요청은 그대로 두 건입니다.','빈칸 채우기'],
  ['값 입력','실험용 사본 · 4열 · 2건','기존 두 건에 담당자와 마감일을 입력했습니다. 이번에는 세 번째 요청을 넣어 보세요.','요청 1건 추가하기'],
  ['항목 추가','실험용 사본 · 4열 · 3건','안내문 오탈자 수정이 새 행으로 들어왔습니다. 열은 그대로 네 개입니다.','요청서로 펼치기']
];
function draw(n){
  frame=n;
  $$('[data-model]').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
  $('#modeltext').innerHTML=`<b>${models[n][1]}</b>${models[n][2]}`;
  $('#modelnext').textContent=models[n][3];
  const state={packed:n!==0,columns:n===2?2:4,rows:sheetRows.slice(0,n>=2&&n<5?2:3),filtered:false,blank:n===3,covers:false};
  const rows=seed.slice(0,state.rows.length).map(r=>state.blank?{...r,person:'빈칸',date:'빈칸'}:r);
  $('#alternate').innerHTML=n===0?seed.map(r=>`<article><b>${r.title}</b><br>${r.status} · ${r.person} · ${r.date}</article>`).join(''):table(rows,'plain',state.columns);
  if(model)model.draw(state);
  $('#alternate').classList.toggle('srOnly',!!model);
  $('#stage').hidden=!model;
}
function load3d(){
  if(model||innerWidth<620||!window.THREE)return;
  $('#stage').hidden=false;
  try{model=buildModel($('#stage'),false,()=>{model=null;draw(frame)})}catch{model=null}
  draw(frame);
}
function prediction(){
  const choice=lesson.prediction;
  $('#predict').innerHTML=`<h3>두 건이 있는 대장에 ‘긴급도’ 열을 추가하고 새 요청 한 건을 저장하면요?</h3>
    <div class="row">${['2건','3건','4건'].map((t,i)=>`<button class="choice" data-answer="${i}" aria-pressed="${choice===i}">${t}</button>`).join('')}</div><div role="status"></div>`;
  if([0,1,2].includes(choice))$('#predict [role=status]').innerHTML=`<p class="feedback ${choice===1?'pass':''}">${['열만 추가했다면 두 건입니다. 그 뒤 새 항목 한 건도 저장했습니다.','맞습니다. 열 추가로 생긴 빈칸은 건수에 포함하지 않습니다. 기존 두 행과 새 한 행으로 총 세 건입니다.','긴급도는 기존 항목에도 붙는 정보입니다. 열을 만들 때와 새 항목을 저장할 때 중 언제 한 건이 늘어날까요?'][choice]}</p>`;
}
let seconds=600,deadline=0,interval;
function timer(){
  if(deadline)seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));
  if(seconds===0){deadline=0;clearInterval(interval)}
  const clock=seconds?[Math.floor(seconds/60),seconds%60].map(t=>String(t).padStart(2,'0')).join(':'):'휴식 끝';
  if($('#time')){
    $('#time').textContent=clock;
    $('#startTimer').textContent=deadline?'잠시 멈춤':seconds===600?'시작':seconds?'계속':'다시 시작';
  }
  $('#ticker').hidden=panel.open||(!deadline&&seconds===600);
  $('#ticker').textContent=seconds?'휴식 '+clock:clock;
}
function toggleTimer(clear=false){
  clearInterval(interval);
  if(clear){seconds=600;deadline=0}
  else if(deadline)deadline=0;
  else{deadline=Date.now()+(seconds||600)*1000;interval=setInterval(timer,300)}
  timer();
}
function evidence(){
  const flags=marks();
  const labChecks=lesson.route?guides.map(g=>(skipped(g)?'제공된 구조 · ':doneFor(g)?'자가 확인 · ':'대기 · ')+taskName(g)).join(' / '):
    [[lab.built,'상태 열',1],[lab.first,'첫 저장',1],[lab.firstChecked,'첫 건 재확인',2],[lab.fields,'추가 열',2],[lab.entered,'3건 입력',2],[lab.threeChecked,'접수 대조',3],[lab.edited,'상태 수정',3],[lab.editedChecked,'상태 대조',4],[lab.filtered,'필터 적용',4],[lab.restored,'복원',4]].map(([ok,label,j])=>`${lab.joined>=j?'예제 제공 ·':ok?'✓':'○'} ${label}`).join('　');
  const notes=['예시에서 프로젝터 점검의 제목을 눌러 담당자와 상태 확인',`앱 선택 문제 ${eco} / 4개 정답`,'열과 항목을 구분하는 문제에 답하기',labChecks,
    `${lesson.checkedCopy&&lesson.copy.join()==='진행,완료,완료'?'✓':'○'} 사본에서 한 건 찾기　${lesson.decision===1?'✓':'○'} 새 상황 판단　${flags[3]&&lesson[routeKey('back')]&&(lesson.route||lesson.returned)?'✓':'○'} 대장 복귀　${lesson.partner?'✓':'○'} 짝 확인　${lesson.idea?'✓':'○'} 새 열 제안`];
  const next=flags.indexOf(false);
  return `<p>${routes[lesson.route][0]} 기준입니다. 점수는 선택한 경로의 활동 확인이며 회사 숙련도 인증이 아닙니다. ${lesson.route?'회사 계정 실습은 본인이 확인한 결과입니다.':'가상 대장의 저장과 필터 결과를 확인합니다.'} 짝 활동과 실습지 작성은 직접 체크합니다.</p>
    ${lesson.route===2?'<p class="asideNote">제공받은 목록과 열은 직접 생성하지 않은 것으로 구분합니다. 첫 저장, 담당자와 마감일, 추가와 수정, 필터와 복원을 확인하면 예비 목록 경로를 마칩니다.</p>':''}
    ${lesson.route===0?'<p class="asideNote"><b>회사에서 확인 필요</b>　교육용 사이트 접근, 목록과 열을 만들 권한, 회사 주소록 검색, 저장 후 다시 열기는 회사 환경에서 확인하세요. 가상 실습 결과는 이 브라우저에만 남습니다.</p>':''}
    ${units.map(([id,t],i)=>`<div class="event"><strong>${flags[i]?'확인 완료':'미확인'}</strong><div><a href="${prefix}${id}">${t}</a><span>${notes[i]}</span></div></div>`).join('')}
    <div class="row actlinks"><a class="primary" href="${prefix}${next<0?'home':units[next][0]}">${next<0?'수업 첫 화면으로':'첫 미확인 활동 열기'}</a><button class="plain" data-popup="reset">현재 기록 초기화</button></div>`;
}
const live='https://zeusk302-png.github.io/coens/';
const panels={
  ...tools.panels,
  calendar:['Microsoft 365 전체 과정',()=>`<p>2026년 12월~2027년 3월 수요일 · 회당 120분<br>오전 10~12시 또는 오후 2~4시 중 조율 예정입니다.</p>
    ${dates.map(([date,title,what],i)=>`${i%3?'':`<h3>${['Lists 관리대장 구축','Lists 심화와 Teams 활용','업무 프로세스와 자동화'][i/3]}</h3>`}<div class="event"><strong>${i+1}회　${date}</strong><div>${i===0?`<a href="${prefix}start">${title}</a>`:`<b>${title}</b>`}<span>${what}</span></div></div>`).join('')}
    <p class="asideNote">12/30 수업이 어려우면 1/20로 대체할 수 있습니다. 이 경우 1/13에 입력 확장을 하고 1/20에 보기를 다루는 순서를 권합니다. 2/10은 설 연휴 주간으로 쉽니다. 4~9회차의 세부 과제는 예정안입니다.</p>`],
  resources:['실습 자료와 접속 QR',()=>`<div class="qrrow"><img src="assets/course-qr.png" alt="코엔스 수업 홈페이지 접속 QR 코드"><div><b>내 기기에서 수업 열기</b><p><a href="${live}" target="_blank" rel="noopener">${live}</a></p><a class="primary" href="files/lesson-01.pdf" download>${icon('download')}1회차 실습지 PDF · 2쪽</a></div></div>
    <p class="asideNote">1쪽에는 처음 등록한 세 건을, 2쪽에는 수정하고 걸러 낸 결과를 기록합니다. 복습용 사본의 결과는 원래 대장과 구분하세요.</p>
    <details class="help"><summary>2·3회차용 예제 8건과 검산 방법</summary><div>
      <p><a href="files/requests.csv" download>가상 요청 8건 CSV 내려받기</a></p>
      <p>번호는 CSV의 데이터 순서입니다. 첫 세 건은 제목으로 대조해 구분·긴급도·처리메모만 채우고 <b>4~8번만</b> 새로 입력하세요. CSV로 새 목록을 만들면 기존 대장과 별개가 됩니다.</p>
      <p class="asideNote">CSV에는 담당자가 없습니다. 1·2·6·8번은 본인, 3·4·5·7번은 짝을 선택하세요. 접수 3건, 진행 3건, 완료 2건이 됩니다.</p>
      <p>내 미완료는 1·2·6번, 긴급 미완료는 1·7번입니다. 기한 초과 미완료는 마감일이 <b>2026년 12월 23일보다 이른</b> 1·5번입니다. 당일은 제외합니다. 기준일을 1월 수업일로 바꾸면 미완료 6건이 모두 기한을 넘깁니다.</p>
    </div></details>
    <details class="help"><summary>Microsoft 공식 도움말과 자료 출처</summary><div><ul>${references.map((r,i)=>`<li>${ref(i)}</li>`).join('')}</ul>
    <p>Microsoft Lists, SharePoint 화면 예시 · Used with permission from Microsoft. 조직의 정책과 구독, 앱 버전에 따라 기능과 메뉴가 다를 수 있습니다.</p>
    <p>글꼴 <a href="assets/font/OFL.txt" target="_blank" rel="noopener">Pretendard</a> · 아이콘 <a href="assets/icons/LICENSE.txt" target="_blank" rel="noopener">Lucide</a> · 3D <a href="assets/vendor/THREE-LICENSE.txt" target="_blank" rel="noopener">Three.js</a></p></div></details>
    <p class="smallprint">가상 예제만 사용합니다. 사이트 데이터 삭제나 기기 변경 시 기록이 이어지지 않으며, 오프라인에서는 외부 문서와 회사 서비스에 접속할 수 없습니다.</p>`],
  progress:['학습 확인 내역',evidence],
  reset:['현재 기록을 초기화할까요?',()=>`<p>${projector?'수업 탭의':'이 브라우저의 개인 학습용'} 가상 대장, 다음 회차 연습본, 복습 사본, 문제 풀이와 실습 확인 표시를 지웁니다. 회사 사이트의 목록에는 영향을 주지 않습니다.</p><div class="row"><button class="secondary" id="cancelReset">취소</button><button class="primary" id="clear">기록 지우고 처음으로</button></div>`],
  rest:['10분 휴식',()=>`<p>첫 요청 한 건을 접수로 저장했나요? 대장을 열어 두세요. 돌아오면 담당자와 마감일을 채웁니다.</p><output id="time" role="timer">10:00</output><div class="row timerBtns"><button class="primary" id="startTimer">시작</button><button class="secondary" id="timerReset">10분으로 재설정</button></div>`]
};
function popup(type){
  const [title,body]=panels[type];
  $('#panelTitle').textContent=title;
  $('#panelBody').innerHTML=body();
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  $('#dismiss').focus({preventScroll:true});
  icons();timer();tools.showClock();
}
function nav(open){
  document.body.classList.toggle('navOpen',open);
  $('#veil').hidden=!open;
  $('#mast').inert=open;
  $('#content').inert=open;
  $('#menu').setAttribute('aria-expanded',open);
  if(open)$('#closeNav').focus();
  else $('#menu').focus({preventScroll:true});
}
function activate(){
  const id=units.filter(([id])=>$('#'+id).getBoundingClientRect().top<Math.max(127,innerHeight*.29)).pop()?.[0]||'start';
  $$('[data-section]').forEach(a=>{
    if(a.dataset.section===id)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
  const sub=guides.filter(g=>$('#'+g.id).getBoundingClientRect().top<Math.max(128,innerHeight*.34)).pop();
  $$('.subtask').forEach(a=>a.classList.toggle('here',id==='lab'&&a.hash===prefix+(sub?.id||(!lesson.route&&lab.step))));
  if(section!==id){
    section=id;
    if(scrollY>80){lesson.last=id;save();progress()}
  }
}
function jump(hash){
  let id=hash.startsWith(prefix)?hash.slice(prefix.length):'home';
  if(/^#\d+$/.test(hash)){
    const n=Number(hash.slice(1));
    id=n<=1?'home':n<=4?'start':n<=12?'apps':n<=18?'structure':n<=22?'build':n<=25?'first':n<=28?'fields':n<=33?'edit':n<=37?'filter':'review';
    if(n===25)popup('rest');
    if(n===12)window.showAtlas('lists',true);
  }
  if(id==='workbench'&&lesson.route)id='lab';
  if(id==='start'&&lesson.last!=='start'){lesson.last='start';save();progress()}
  const target=document.getElementById(id);
  if(!target||!['home','workbench',...units.map(u=>u[0]),...guides.map(g=>g.id)].includes(id))return;
  if(target.matches('details'))target.open=true;
  if(id==='home')window.scrollTo(0,0);
  else if(id==='lab'&&large()&&!lesson.route&&lab.seat)$('#workbench').scrollIntoView({block:'start',behavior:'instant'});
  else if(id==='apps'&&large()&&window.focusEcosystem)window.focusEcosystem();
  else target.scrollIntoView({block:'start',behavior:'instant'});
  if(!panel.open&&!$('#atlas').open)(target.querySelector(':scope>summary')||target).focus({preventScroll:true});
  activate();
}
$('#steps').innerHTML=units.map(([id,title])=>`<a href="${prefix}${id}" data-section="${id}"><span class="ordinal"></span>${title}</a>${id==='lab'?guides.map(g=>`<a href="${prefix}${g.id}" class="subtask">${g.short}</a>`).join(''):''}`).join('');
$('#sample').innerHTML=table(seed,'example');
$('#models').innerHTML=models.map(([label],i)=>`<button data-model="${i}">${label}</button>`).join('');
$('#workbench').tabIndex=-1;
window.addEventListener('ecoprogress',e=>{eco=e.detail.correct;progress()});
window.addEventListener('labprogress',e=>{
  const before=lab.rows;
  lab=e.detail;
  if(joining){
    joining=false;lesson.route=0;lesson.returned=false;lesson.path0back=false;save();paths();
    history.replaceState(null,'',prefix+'workbench');
  }
  if(before&&!lab.restored&&(lesson.returned||lesson.path0back)){lesson.returned=false;lesson.path0back=false;save()}
  if(!lesson.route)$('#currentWalk').dataset.walk=String(walkStep());
  if(before)for(const row of lab.rows){
    const old=before.find(r=>r.id===row.id);
    const tr=$(`#workbench [data-entry="${row.id}"]`);
    if(!tr)continue;
    if(!old)tr.classList.add('updated');
    else for(const [key,label] of [['status','상태'],['person','담당자'],['date','마감일']]){
      if(row[key]!==old[key])tr.querySelector(`[data-label="${label}"]`)?.classList.add('updated');
    }
  }
  const aside=$('.rl-context');
  if(aside){
    const n=Math.max(0,guides.findIndex(g=>g.id===lab.step));
    const g=guides[n];
    const labels=['선택지 통일하기','항목과 목록 구별하기','사람과 날짜를 고르는 이유','새 항목과 편집 구별하기','필터로 숨기면 지워질까요?'];
    aside.innerHTML=`<strong>${labels[n]}</strong><p>${g.why}</p>
      <div class="row"><button class="plain" data-walk="${walkStep()}">메뉴 따라가기</button><a href="${prefix}${g.id}">입력값 대조</a><button class="plain" data-guide="lists" data-index="${[2,3,1,3,6][n]}">기능 찾기 ${icon('search')}</button>
      <button class="plain" data-popup="trouble">문제 해결</button></div>`;
  }
  refreshBack();progress();
});
function render(){
  paths();draw(0);prediction();assignment();review();example(lesson.read?1:0);progress();
}
function go(id){
 if(panel.open)panel.close();
 if(location.hash!==prefix+id)history.pushState(null,'',prefix+id);
 jump(prefix+id);
}
function focusBoard(){
 if(lesson.route)return;
 const board=$('#workbench');
 const bounds=board.getBoundingClientRect(),top=$('#mast').offsetHeight;
 if(bounds.top<top||bounds.bottom>innerHeight-8) board.scrollIntoView({block:'start',behavior:'instant'});
 activate();
}
function joinPart(stage){
 panel.close();
 const prev=lesson.route;
 const workbench=$('#workbench');
 const dialog=workbench.querySelector('dialog');
 workbench.hidden=false;
 joining=true;
 dialog.addEventListener('close',()=>{
  if(joining){workbench.hidden=!!prev;joining=false}
 },{once:true});
 window.RequestLab.join(stage);
}
function classroomClick(b,d){
 if(d.walk){
  panel.close();
  const walk = lesson.route===2 && d.walk==='1' ? 8 : Number(d.walk);
  window.openScreenWalk(walk,lesson.route===2 && [8,11].includes(walk));
 }else if('bridge' in d){
  panel.close();
  window.openBridge(lab,lesson.route);
 }else if(d.pace){
  tools.timer(d.pace);
  popup('agenda');
 }else if(d.join!==undefined)joinPart(Number(d.join));
 else if(d.slot!==undefined){
  const target=tools.blocks[Number(d.slot)][2];
  if(['checkpoint','rest'].includes(target))popup(target);
  else if(!lesson.route&&['build','first','fields','edit','filter'].includes(target)){
   if(lab.step===target||!lab.seat&&target==='build')go('workbench');
   else go(target);
  }else go(target);
 }else if(b.id==='classStart')window.switchCourse('fresh');
 else if(b.id==='classEnd')window.switchCourse('study');
 else if(d.decision!==undefined){
   lesson.decision=Number(d.decision);save();assignment();progress();
   $('#decision [aria-pressed="true"]').focus({preventScroll:true});
 }else if(b.id==='backToBoard'){
   const ok=needOriginal();
   $('#labReturn').innerHTML=`<p>${ok?'완료한 안내문과 대장 번호를 확인하세요.':'먼저 가상 대장의 미완료 필터와 해제를 마치세요.'}</p><button class="primary" id="returnReview">복습으로 돌아오기 ${icon('arrow-right')}</button>`;
   $('#labReturn').hidden=false;
   icons();go('workbench');
 }else if(b.id==='returnReview'){
   lesson.returned=needOriginal();save();
   $('#labReturn').hidden=true;
   refreshBack();progress();go('review');
   $('#reopen').scrollIntoView({block:'center'});
 }
}
window.addEventListener('labfocus',focusBoard);

addStudy();
window.mountEcosystem($('#ecosystem'));
window.RequestLab.mount($('#workbench'));
render();
document.addEventListener('change',e=>{
  const b=e.target,d=b.dataset;
  if(d.verify){lesson[d.verify]=b.checked;save();if(b.closest('#directions'))refreshBack();progress()}
  if(d.copy!==undefined){
    lesson.copy[Number(d.copy)]=b.value;
    save();review();
    ($(`[data-copy="${d.copy}"]`)||$('#unfinished')).focus({preventScroll:true});
  }
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');
  if(!b)return;
  const d=b.dataset;
  if(document.body.classList.contains('navOpen')&&(b.matches('a')||d.popup||d.walk))nav(false);
  if(b.matches(`a[href^="${prefix}"]`)){
    e.preventDefault();
    if(panel.open)panel.close();
    if(location.hash!==b.hash)history.pushState(null,'',b.hash);
    jump(b.hash);return;
  }
  classroomClick(b,d);
  if(d.popup)popup(d.popup);
  if(d.sample)example(Number(d.sample));
  if(d.route!==undefined){
    const owner=b.parentNode;
    lesson.route=Number(d.route);save();paths();
    owner.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  }
  if(d.answer!==undefined){
    lesson.prediction=Number(d.answer);
    save();prediction();progress();
    $('#predict [aria-pressed="true"]').focus({preventScroll:true});
  }
  if(d.model!==undefined)draw(Number(d.model));
  switch(b.id){
    case 'menu':nav(true);break;
    case 'closeNav':nav(false);break;
    case 'dismiss':case 'cancelReset':panel.close();break;
    case 'modelnext':draw((frame+1)%models.length);break;
    case 'unfinished':lesson.reduced=!lesson.reduced;save();review();break;
    case 'copyreset':lesson.copy=startCopy();lesson.reduced=false;save();review();break;
    case 'startTimer':toggleTimer();break;
    case 'timerReset':toggleTimer(true);break;
    case 'clear':
      panel.close();toggleTimer(true);
      lesson={route:0,copy:startCopy()};save();
      window.resetEcosystem();window.RequestLab.reset();window.resetBridge();tools.timer('reset');render();
      $$('details[open]').forEach(f=>f.open=false);
      history.replaceState(null,'',prefix+'home');jump(prefix+'home');break;
  }
});
$('#veil').onclick=()=>nav(false);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('navOpen'))nav(false)});
panel.addEventListener('close',timer);
panel.addEventListener('click',e=>{
  if(e.target===panel){
    const r=panel.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();
  }
});
$('#large').onclick=()=>{
  const anchor=document.elementFromPoint(innerWidth*.54,Math.min(innerHeight*.32,220));
  const old=anchor.getBoundingClientRect().top;
  const on=document.documentElement.classList.toggle('big');
  if(projector)try{sessionStorage.setItem('coens:big',on?'1':'0')}catch{}
  $('#large').setAttribute('aria-pressed',on);
  $('#large span').textContent=on?'기본 보기':'크게 보기';
  $('#large').setAttribute('aria-label',on?'기본 보기':'크게 보기');
  $('#large').title=on?'기본 크기로 돌아가기':'본문 글자 확대';
  if(scrollY>100)scrollBy(0,anchor.getBoundingClientRect().top-old);
};
if(!document.fullscreenEnabled)$('#full').hidden=true;
$('#full').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{$('#full').title='브라우저의 전체 화면 메뉴를 이용하세요'}
};
document.addEventListener('fullscreenchange',()=>{
  const on=!!document.fullscreenElement;
  $('#full').innerHTML=icon(on?'shrink':'expand');
  $('#full').title=on?'전체 화면 종료':'전체 화면';
  $('#full').setAttribute('aria-label',$('#full').title);icons();
});
let pending=false;
window.addEventListener('scroll',()=>{
  if(pending)return;
  pending=true;
  requestAnimationFrame(()=>{activate();pending=false});
},{passive:true});
window.addEventListener('hashchange',()=>jump(location.hash));
window.addEventListener('resize',()=>{
  if(document.body.classList.contains('navOpen')&&getComputedStyle($('#menu')).display==='none')nav(false);
  activate();
});
history.scrollRestoration='manual';
document.fonts.ready.then(()=>{
  load3d();
  if($('#atlas').open&&location.hash.startsWith(prefix)){
    $('#atlas').addEventListener('close',()=>jump(location.hash),{once:true});
  }else if(location.hash)jump(location.hash);
  else activate();
});
})();
