(()=>{
'use strict';
const $=s=>document.querySelector(s);
const blocks=[
  [0,10,'start','어제 맡긴 점검 찾기','완성된 표에서 한 건을 찾아 담당자와 상태를 말합니다. 계정과 권한을 확인하고 실습 환경을 정합니다.'],
  [10,25,'apps','업무별 앱 선택','앱 지도를 보고, 공지·공용 파일·대장·반복 알림에 맞는 도구를 고릅니다. 네 가지 선택의 이유를 말해 봅니다.'],
  [25,35,'structure','열과 항목 구별','요청서를 표로 모으고 열과 항목을 각각 추가합니다. 한 건에서 제목, 상태, 담당자, 마감일을 짚습니다.'],
  [35,48,'build','빈 목록과 상태 설정','교육용 팀 사이트에 내 번호로 목록을 만들고 접수·진행·완료 중 한 값만 받게 합니다.'],
  [48,55,'first','첫 요청 입력','프로젝터 점검을 접수로 저장합니다. 새 항목을 한 번만 누르고 제목이 한 번만 보이는지 봅니다.'],
  [55,60,'checkpoint','첫 저장 함께 확인','새로 연 대장에 첫 요청 한 건이 있는지 짝과 확인합니다. 막혔다면 접수 1건 예제에서 합류합니다.'],
  [60,70,'rest','휴식','대장을 열어 둡니다. 돌아오면 첫 행에서 담당자와 마감일을 채웁니다.'],
  [70,85,'fields','사람과 날짜 입력','개인 한 명, 시간 없는 날짜를 설정하고 첫 행을 수정합니다. 네 열에 한 건이 보입니다.'],
  [85,100,'edit','추가하고 수정하기','두 건을 접수한 뒤 세 건 모두 접수인지 확인합니다. 다음에 상태만 두 번 고치고 총건수를 비교합니다.'],
  [100,110,'filter','남은 일 골라내기','예상한 제목을 먼저 적고 상태 필터를 적용합니다. 결과를 비교한 다음 필터를 해제합니다.'],
  [110,120,'review','사본 실습과 설명','복습 사본, 새로운 상황 예시, 자기 대장 다시 열기, 짝과 설명, 다음에 필요한 열 하나까지 확인합니다.']
];
const issues=[
  ['Lists 앱이나 교육 사이트가 안 보여요','오른쪽 위 프로필에서 회사 계정과 조직을 먼저 확인합니다. 모든 앱에 Lists가 없어도 회사에서 알려 준 교육용 SharePoint 주소를 직접 열어 봅니다.','주소를 받아도 열리지 않으면 사이트 소유자에게 교육용 계정의 액세스를 확인합니다. 오늘은 가상 대장을 사용할 수 있습니다.',1],
  ['새로 만들기나 목록 메뉴가 없어요','문서 라이브러리 안에서는 파일 만들기가 보일 수 있습니다. 교육용 사이트 홈 또는 설정 → 사이트 콘텐츠에서 새로 만들기를 확인합니다.','목록 만들기 권한이 없다면 내 번호의 예비 목록을 엽니다. 예비 목록도 없으면 가상 대장으로 갑니다.',3],
  ['내 목록에 잘못 만들었어요','목록 이름 위의 사이트와 주소를 확인합니다. ‘내 목록’은 개인 작업 공간이라 팀 사이트와 위치가 다릅니다.','수업용 예제라면 팀 사이트에서 내 번호가 비어 있는지 확인하고 다시 만듭니다. 기존 업무 자료를 임의로 지우거나 복사하지 마세요.',5],
  ['열을 추가할 수 없거나 편집이 안 돼요','새 항목은 되는데 열을 못 만든다면 항목만 편집할 수 있는지 확인합니다. 새 항목과 편집도 없으면 읽기 권한만 있을 수 있습니다.','소유자에게 필요한 작업을 말합니다. 항목만 편집할 수 있다면 네 열이 준비된 예비 목록, 열람만 된다면 가상 대장을 사용합니다.',6],
  ['상태 열이나 선택지가 달라요','현재 보기의 열 표시 설정부터 확인합니다. 열 이름 옆 메뉴 → 열 설정 → 편집에서 형식과 선택지 세 줄을 봅니다.','형식은 선택, 기본값은 접수입니다. ‘진행 중’과 ‘진행’은 다른 값입니다. 다른 사람의 열 설정은 바꾸지 마세요.',7],
  ['저장했는데 0건이거나 2건이에요','같은 번호의 목록인지, 필터가 남았는지 확인합니다. 양식에 빨간 필수 입력 표시가 있는지도 보세요.','같은 제목이 두 번이면 새 항목 대신 기존 한 건을 엽니다. 공용 목록에서는 작성자와 작성 시각부터 확인하세요.',8],
  ['담당자 검색에 동료가 안 보여요','열 형식이 ‘사용자 또는 그룹’인지 확인한 뒤 이름 일부 또는 회사 주소를 회사 화면에서 검색합니다. 동명이인은 계정을 대조합니다.','조직·사이트의 사용자 범위가 제한될 수 있습니다. 담당자 선택은 공유 권한 부여와 별개입니다. 주소록이 막히면 접수 1건 예제에서 합류하세요.',11],
  ['완료 건이 사라졌어요','상태 필터와 다른 열에 남은 조건을 모두 지웁니다. 현재 보기 이름과 전체 항목 보기를 비교합니다.','원본의 제목 세 개가 돌아오면 필터 때문입니다. 여전히 없으면 대장 번호, 공유 범위, 삭제 이력을 소유자와 확인하세요.',14],
  ['다시 열면 다른 대장이 나와요','교재와 실제 회사 대장은 주소가 다릅니다. SharePoint의 사이트 콘텐츠에서 내 번호를 다시 찾으세요.','가상 대장은 같은 브라우저 프로필에서 엽니다. 프로젝터 수업은 이 탭 전용입니다. 실습용 원본이 없으면 중간 합류 예제를 선택합니다.',15]
];
const differences=[
  ['목록 이름','자리 번호를 선택해 자동 생성합니다.','내 번호를 붙여 직접 입력합니다. 사이트에서 내 목록을 구별하는 약속입니다.'],
  ['저장 위치','교육용 팀 사이트에 저장하는 흐름을 연습합니다.','Lists 앱에서는 내 목록도 선택할 수 있습니다. SharePoint에서 시작하면 해당 사이트에 만들어집니다.'],
  ['제목과 순서','정해진 제목 세 개를 순서대로 고릅니다.','제목은 직접 입력합니다. 제목의 중복 방지나 입력 제한은 따로 설정해야 합니다.'],
  ['상태','세 건 모두 접수로 시작해야 합니다.','기본값은 미리 선택된 값입니다. 선택 열에서 다른 허용값으로 바꿀 수 있습니다. 강제 규칙과 다릅니다.'],
  ['담당자','본인과 짝 중 하나를 고릅니다.','주소록에서 계정을 선택합니다. 여러 명 선택과 그룹 포함은 별도 설정입니다.'],
  ['기한과 저장','예시 날짜로 실습하고 기기에 저장합니다.','달력에서 날짜를 입력합니다. 저장하면 해당 목록의 권한을 가진 다른 사람도 볼 수 있습니다.'],
  ['검사와 개수','입력 예시를 안내합니다. 기본 실습은 세 건입니다.','설정한 필수 입력, 유효성 등으로 검사합니다. 이 수업의 건수나 처리 순서는 제품 한도가 아닙니다.']
];
const agendaLabel=()=>window.coensClass?'수업 시계':'120분 수업';
const issuesBody=()=>`<p>현재 증상을 고른 뒤 해당 단계의 메뉴 위치를 확인하세요.</p>`+issues.map(([q,a,b,n])=>`<details class="help"><summary>${q}</summary><div><p>${a}</p><p class="asideNote">${b}</p><button data-walk="${n}" class="plain">해당 단계 살펴보기</button></div></details>`).join('')+`<div class="actionrow"><button class="plain" data-popup="join">가상 예제로 합류</button><button class="plain" data-popup="compare">제품과 실습 비교</button></div>`;
const ref=(n,t)=>`<a href="${references[n][1]}" target="_blank" rel="noopener noreferrer">${t} ↗</a>`;
const preflight=[
 ['실습 기기와 계정','PC의 최신 브라우저에서 교재와 회사 교육용 사이트를 별도 탭으로 열어 두세요. 개인용 Office 구독만 있다면 가상 대장과 화면 따라가기로 연습합니다.'],
 ['사용 권한','회사에서 허용한 교육용 계정과 사이트인지 확인하세요. 같은 권한으로 빈 목록·선택 열 만들기 → 가상 항목 저장 → 다시 열기 → 편집까지 해 봅니다.'],
 ['사람 열과 짝','교육용 주소록에서 본인과 짝을 각각 찾아봅니다. 개인 한 명만 받도록 복수 선택과 그룹 포함 설정을 구분하세요. 01·02, 03·04 순으로 짝을 정하고 홀수라면 세 명이 함께 확인합니다.'],
 ['예비 목록','목록 생성이 안 되는 참가자에게는 제목·상태·담당자·마감일 네 열을 미리 갖춘 빈 목록을 자리별로 배정합니다. 같은 목록에 열 명이 세 건씩 넣으면 30건이 됩니다.'],
 ['보이는 내용','공개 교재에는 사내 주소나 실제 요청을 입력하지 않습니다. 회사 주소록이나 알림을 그대로 투사하지 않도록 주의하세요. 연습 때와 수업 때는 ‘새 수업 시작’으로 기록을 분리합니다.']
];
let pace=0,base=0;
try{
 const old=JSON.parse(sessionStorage.getItem('coens:pace'));
 if(old&&Number.isFinite(old.elapsed)&&Number.isFinite(old.base)){pace=old.elapsed;base=old.base}
}catch{}
function elapsed(){return Math.max(0,Math.floor((pace+(base?Date.now()-base:0))/1000))}
function current(){
  const t=elapsed()/60;
  return Math.max(0,blocks.findLastIndex(b=>b[0]<=t));
}
function showClock(){
 const t=elapsed();
 const clock=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
 const text=t>=7200?'120분 경과':(base||pace?clock:agendaLabel());
 const top=$('#agendaToggle span');
 if(top.textContent!==text)top.textContent=text;
 $('#agendaToggle').title=blocks[current()][2]==='rest'?'10분 휴식':blocks[current()][3]+' · 120분 시간표';
 if($('#overall'))$('#overall').textContent=clock;
 document.querySelectorAll('.slot').forEach((row,i)=>row.classList.toggle('live',!!(base||pace)&&i===current()&&t<7200));
}
function timer(action){
 if(action==='start'&&!base)base=Date.now();
 if(action==='pause'&&base){pace+=Date.now()-base;base=0}
 if(action==='reset'){base=0;pace=0}
 try{sessionStorage.setItem('coens:pace',JSON.stringify({elapsed:pace,base}))}catch{}
 showClock();
}
setInterval(showClock,1000);
showClock();
window.lessonTools={
 timer,showClock,blocks,
 panels:{
  agenda:['오늘의 120분',()=>`<div class="pace"><output id="overall" role="timer"></output><button class="primary" data-pace="${base?'pause':'start'}">${base?'멈추기':pace?'계속':'시간 재기'}</button><button class="plain" data-pace="reset">시계 초기화</button></div>
    <p class="smallprint">휴식 10분을 포함한 경과 시간입니다. 활동을 눌러 이동하세요. 시계가 화면을 자동으로 넘기지는 않습니다.</p>
    ${blocks.map(([a,b,key,title,text],n)=>`<button class="slot" data-slot="${n}"><span>${a}~${b}분</span><span><strong>${title}</strong><small>${text}</small></span></button>`).join('')}
    <p class="asideNote">늦어지면 상세 기능 탐색은 복습으로 남깁니다. 마지막 20분에는 미완료를 찾고 전체로 돌아와 그 이유를 설명해 보세요.</p>`],
  prep:['시작 전에 확인할 것',()=>`<p>혼자 공부할 때는 첫 질문부터 읽고, ‘화면 따라가기’에서 실제 메뉴 순서를 익힌 뒤, 가상 대장에서 도움말 없이 한 번 더 해 보세요.</p>
    <div class="actionrow"><button class="primary" data-walk="1">화면 따라가기 15단계</button><button class="plain" data-popup="agenda">120분 순서 보기</button></div>
    <h3>회사에서 실제로 실습하려면</h3>
    ${preflight.map(([title,desc])=>`<p><b>${title}</b>　${desc}</p>`).join('')}
    <p class="asideNote"><b>어디에서 진행할까요?</b><br>모두 가능하면 회사 교육용 사이트, 항목만 저장할 수 있다면 자리별 예비 목록, 접속이나 편집이 안 된다면 가상 대장을 선택하세요. 사이트와 계정이 준비되지 않았다면 가상 대장으로 모두 함께 시작해도 됩니다.</p>
    <p>${ref(0,'Microsoft 목록 만들기')}　${ref(7,'목록과 항목 권한')}</p>
    <a class="primary" href="#/lesson/1/start">첫 질문으로</a>`],
  newSession:['빈 화면으로 수업을 시작할까요?',()=>`<p>이 탭의 수업용 기록으로 전환합니다. <b>개인 학습 기록은 보존</b>하고 열람 기록과 가상 대장을 비운 상태로 시작합니다.</p>
    <p>크게 보기가 켜집니다. 첫 화면에서 접속 QR을 띄우고 상단 ‘수업 시계’에서 ‘시간 재기’를 누르세요. 수강생은 본인 기기에서 ‘혼자 공부하기’로 시작합니다.</p>
    <p class="asideNote">수업 기록은 현재 탭 전용입니다. 수업을 종료하거나 새 수업으로 교체하면 사라집니다. 회사 사이트의 실제 목록에는 영향을 주지 않습니다.</p><div class="row"><button class="primary" id="classStart">새 수업 시작</button><button class="secondary" id="cancelReset">취소</button></div>`],
  endSession:['수업을 종료할까요?',()=>`<p>이 탭의 수업 진행 기록과 가상 대장, 복습 사본을 지우고 이전 개인 학습으로 돌아갑니다. 다음 차시 예제는 다시 불러올 수 있습니다. 회사 사이트의 실제 목록에는 영향을 주지 않습니다.</p><div class="row"><button class="secondary" id="cancelReset">계속 수업하기</button><button class="primary" id="classEnd">종료하고 학습으로</button></div>`],
  records:['프로젝터 점검 한 건에 남는 기록',()=>`<dl class="records">
    <div><dt>Teams</dt><dd><b>“점검 시간이 3시로 바뀌었습니다.”</b><br>팀원이 나중에 찾을 공지와 답글은 회의실 관리 채널에 남깁니다.</dd></div>
    <div><dt>SharePoint</dt><dd><b>점검표.xlsx와 장비 사진</b><br>팀 사이트의 문서 라이브러리에 파일 원본을 보관합니다. 열어 볼 권한도 확인합니다.</dd></div>
    <div><dt>Lists</dt><dd><b>회의실 프로젝터 점검 · 진행 · 본인 · 12월 22일</b><br>한 요청의 책임자, 상태와 마감일을 한 행에서 고칩니다.</dd></div>
    <div><dt>Power Automate</dt><dd><b>정해진 시각에 반복 알림이 갔나요?</b><br>미리 만든 흐름의 실행 기록에서 시작 여부와 조건, 알림 결과를 확인합니다.</dd></div>
    </dl><p class="asideNote">채널에 “완료했습니다”라고 답하면 대장도 바뀔까요? 이 예시에서는 대장의 상태를 직접 고쳐야 합니다. 반영하려면 별도의 규칙과 권한이 필요합니다.</p>
    <a class="plain" href="#/lesson/1/structure">요청이 한 행으로 바뀌는 과정 보기 →</a>`],
  trouble:['어디에서 막혔나요?',issuesBody],
  compare:['가상 대장과 실제 Lists의 차이',()=>`<p>이 수업은 같은 결과를 함께 확인하기 위해 일부 선택을 제한합니다.</p>${differences.map(([t,a,b])=>`<div class="event"><strong>${t}</strong><div><span>가상　${a}</span><b>실제</b>　${b}</div></div>`).join('')}<p class="asideNote">${ref(1,'열 형식과 설정')}　${ref(13,'고유 값과 중복 방지')}</p>`],
  join:['같은 단계에서 가상 실습에 합류하기',()=>`<p>회사 자료는 가져오지 않습니다. 같은 가상 요청으로 이어가세요. 불러온 단계는 확인 내역에서 직접 수행한 단계와 구분합니다.</p>
    ${['제목 열만 있는 빈 목록','첫 요청 1건 접수 · 다시 열고 확인하기','3건 모두 접수 · 상태 수정 전','상태 수정 후 3건 · 필터 적용 전'].map((t,n)=>`<button class="slot" data-join="${n}"><span>${[35,55,92,100][n]}분</span><strong>${t}</strong></button>`).join('')}
    <p class="smallprint">자리 번호를 확인한 다음 적용하면 기존 가상 대장이 교체됩니다. 회사 대장과 회사 실습 체크는 유지됩니다.</p>`],
  checkpoint:['55~60분 · 첫 요청 확인',()=>`<p><b>여기에서 잠시 멈추세요.</b> 짝과 화면을 대조해 보세요. 첫 저장이 확인되면 10분간 쉽니다.</p>
    <ol><li>이름이 <b>업무요청_내 자리 번호</b>로 끝나나요?</li><li>제목과 상태 열이 있고 요청은 <b>1건</b>인가요?</li><li>다시 열어도 <b>회의실 프로젝터 점검 · 접수</b>로 남나요?</li></ol>
    <p class="asideNote">0건이면 대장 번호와 필터를 확인합니다. 2건이면 같은 제목을 두 번 저장했는지 봅니다. 예비 목록에 담당자와 마감일 열이 미리 있는 것은 정상입니다.</p>
    <div class="row"><button class="primary" data-popup="rest">10분 휴식</button><button class="plain" data-popup="join">중간부터 합류</button><a class="plain" href="#/lesson/1/workbench">대장 다시 보기</a></div>`]
 }
};
})();
