// 현재 팝업 위에 풀이를 얹어 입력 중인 단계와 답을 유지한다.
(()=>{
'use strict';
const q=s=>document.querySelector(s), box=q('#explain'),content=q('#explainBody');
const main=q('#modal'),inside=s=>main.querySelector('#inside '+s);
const intro=[
 ['브라우저 탭','인터넷 페이지를 여는 프로그램을 브라우저라고 합니다. 맨 위 이름표 하나가 페이지 한 개입니다. ‘수업 교재’를 누르면 이 책으로, 옆의 ‘업무 대장’을 누르면 연습할 사이트로 이동합니다. 탭 이름을 한 번 누르세요. 옆의 ×는 탭을 닫습니다.'],
 ['＋ 새 탭','인터넷 페이지를 하나 더 열 때 씁니다. 교재를 닫지 않고 회사 사이트를 따로 열 수 있습니다. Teams 채널 안의 ＋는 공동으로 사용할 도구를 붙이는 버튼입니다.'],
 ['주소 표시줄','지금 열려 있는 페이지의 주소가 적힙니다. 안내받은 교육용 주소가 있다면 이 줄을 한 번 누르고 Ctrl을 누른 채 V를 눌러 붙인 뒤 Enter를 누릅니다.'],
 ['왼쪽 메뉴','어느 공간으로 갈지 고릅니다. ‘문서’는 파일을 모은 곳이고 ‘사이트 콘텐츠’에서는 팀이 만든 대장까지 찾을 수 있습니다.'],
 ['위쪽 도구 모음','지금 연 대장에서 할 수 있는 일을 모은 줄입니다. ‘신규’는 요청 한 건을 받는 버튼입니다. 저장하기 전까지는 표에 새 줄이 추가되지 않습니다.'],
 ['업무대장 본문','가로 한 줄이 요청 한 건이고, 같은 열을 아래로 읽으면 여러 요청의 같은 정보를 비교합니다. 제목을 한 번 누르면 해당 요청을 자세히 볼 수 있습니다.'],
 ['작은 창과 오른쪽 입력 창','큰 화면 위에 일부만 덮어 뜹니다. 지금은 새 요청을 적는 창입니다. 뒤의 대장과 앞의 입력 창을 구별하고 앞에 뜬 창의 제목부터 읽습니다.'],
 ['입력칸과 펼침 목록','흰 칸을 한 번 눌러 깜박이는 선이 보이면 글을 씁니다. 아래쪽 화살표가 있는 칸은 미리 정해 둔 값을 고릅니다. 빨간 별표는 꼭 채우라는 뜻입니다.'],
 ['저장 · 취소 · ×','저장은 입력을 반영하고, 취소는 저장 전 수정을 그만둡니다. 작은 창의 ×는 그 창을 닫습니다. 닫기 전에 입력이 저장됐는지 확인하세요. 브라우저 오른쪽 맨 위 ×는 전체 창을 닫을 수 있습니다.']
];
const makePart=(n,text)=>`<button data-basic="${n}"><i>${n}</i>${text}</button>`;
function drawIntro(){
 return `<p class="lead-help">크롬을 열면 보이는 커다란 네모가 <b>창</b>입니다. 그 안에서 번호를 한 번씩 눌러 보세요. 아래 그림은 설명용이라 실제 업무에는 영향을 주지 않습니다.</p>
 <div class="mockBrowser" role="group" aria-label="브라우저와 목록을 그린 설명용 그림">
  <div class="mockTabs">${makePart(1,'<span>수업 교재 <em>×</em></span><span>업무 대장 <em>×</em></span>')}${makePart(2,'＋')}</div>
  <div class="mockUrl">${makePart(3,'교육용 사이트 주소')}</div>
  <div class="mockDesk">
   <div class="mockMenu">${makePart(4,'사이트 콘텐츠')}<span>문서</span><span>페이지</span></div>
   <div class="mockBody"><b>업무요청_03</b>${makePart(5,'＋ 신규　 ···')}${makePart(6,'<span><b>제목　　　상태</b><br>공항 픽업　진행<br>숙소 입실　접수</span>')}</div>
   <div class="mockForm">${makePart(7,'새 항목 <em>×</em>')}${makePart(8,'<span>제목 <b>*</b><em>집결지 안내</em>상태<em>접수　　 ⌄</em></span>')}${makePart(9,'<span>저장</span> 취소')}</div>
  </div></div>
  <div class="basicMeaning" role="status"></div><div class="basicNav"><button data-basic-step="-1" class="soft">‹ 이전</button><b></b><button class="primary" data-basic-step="1">다음 ›</button></div>
  <details class="fix"><summary>교재와 회사 화면은 어떻게 구별하나요?</summary><p><b>교재</b>에는 위에 ‘전체 과정’과 ‘원문 8건’이 있습니다. 캡처를 누르면 설명만 열립니다. <b>가상 실습</b>에서는 정해진 예제를 직접 고르지만 회사로 전달되지 않습니다. <b>실제 Microsoft 365</b> 탭에서는 저장이 동료에게도 보일 수 있습니다. 연습용 사이트와 계정을 확인한 뒤 사용하세요.</p></details>
  <details class="fix"><summary>클릭, 스크롤, 체크는 어떻게 하나요?</summary><p>마우스를 움직여 화살표를 글자나 버튼 위에 놓습니다. 왼쪽 버튼을 짧게 한 번 누르는 것이 클릭입니다. 마우스 가운데 바퀴를 몸 쪽으로 돌리면 아래쪽 내용이 보입니다. 빈 네모를 눌러 ✓가 나타나면 선택한 상태입니다. 다시 누르면 해제됩니다.</p></details>
  <details class="fix"><summary>교재의 위쪽 버튼은 어디에 쓰나요?</summary><p>전체 과정에서 회차를 바꿉니다. 원문 8건은 가상 요청함이고, 화면 해설은 실제 메뉴를 확대하는 곳입니다. 자료실에는 실습지와 파일이 있습니다. 가⁺는 글자 크기를, 네 모서리 모양은 전체 화면을 바꿉니다. 활동 옆 시간은 직접 눌러 시작합니다. 시간이 끝나도 다음 화면으로 저절로 넘어가지는 않습니다.</p></details>
  <div class="groupBtn"><button class="soft" data-show="apps">실제 앱 메뉴 보기</button><button class="soft" data-show="teams-channel">Teams의 ＋ 보기</button></div>`
}
function introPart(i){
 const btn=content.querySelector('[data-basic="'+i+'"]');
 if(!btn)return;
 content.querySelectorAll('[data-basic]').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
 q('.basicMeaning').innerHTML=`<h3>${i}. ${intro[i-1][0]}</h3><p>${intro[i-1][1]}</p>`;
 q('.basicNav b').textContent=i+' / '+intro.length;
 q('[data-basic-step="-1"]').disabled=i===1;
 q('[data-basic-step="1"]').disabled=i===intro.length;
}
const help={
 all:['과정 선택','수업 날짜와 회차를 비교하는 목차입니다.','왼쪽 숫자는 회차이고 오른쪽 숫자는 수업 날짜입니다. 제목을 누르면 해당 회차의 시간표가 열립니다.','다른 회차로 가도 현재 탭을 새로고침하기 전까지 가상 실습은 그대로입니다.'],
 requests:['원문 8건','대장에 옮기기 전의 가상 메일과 대화입니다.','번호와 제목을 고르세요. 큰 인용문은 처음 들어온 요청이고 아래 문단은 23일 오전 10시까지의 상황입니다.','답변과 완료 기준을 펼치면 인계 문장을, 대장 입력값을 펼치면 각 칸에 쓸 값을 볼 수 있습니다.'],
 follow:['후속 회신','오전 10시 이후 새 답이 왔을 때 다음 행동을 판단하는 창입니다.','위에 처음 상태, 색이 들어간 칸에 새 소식, 그 아래 세 가지 행동이 있습니다. 하나를 누릅니다.','정답을 고르면 상태 변화와 인수인계 문장이 나옵니다. 원문의 기준 시각과 대장 값은 유지됩니다.'],
 table:['대장 입력값 대조표','연습 중인 표의 제목과 상태를 정답 예시와 비교하는 창입니다.','한 줄이 요청 한 건입니다. 번호는 교재 안의 순서입니다. 제목을 누르면 원래 요청을 읽을 수 있습니다.','화면이 좁으면 표를 가로로 움직여 오른쪽 메모를 보세요. CSV는 표를 내 컴퓨터에 저장하는 파일입니다.','lists-three'],
 extras:['자료실','실습에 필요한 자료를 열거나 내려받는 곳입니다.','실습지는 직접 답을 쓰는 페이지이고 CSV는 예제 여덟 건이 든 표입니다. QR을 휴대전화 카메라로 읽으면 같은 회차가 열립니다.','웹 앱 링크로 연 회사 탭에서는 실제 변경이 생길 수 있습니다. 교재 화면으로 돌아올 때는 브라우저 맨 위에서 원래 탭을 고릅니다.'],
 gallery:['화면 해설 모음','회사 계정 없이 Microsoft 365의 실제 버튼 위치를 살펴보는 곳입니다.','목록에서 창 이름을 선택한 뒤 사진을 누르세요. 주황색 테두리가 현재 설명하는 곳입니다.','그림이나 이름을 고른 뒤 기능 설명, 업무 예시, 해보기를 차례로 누르세요. 화면에 보이는 탭이나 필터를 하나씩 골라 차이를 확인할 수 있습니다. 실제 앱은 실행되지 않습니다.'],
 blank:['빈 목록','새 대장에 이름을 붙이고 어디에 보관할지 정하는 곳입니다.','업무요청_03은 연습용 이름입니다. ‘내 목록’은 개인 공간, ‘교육용 팀 사이트’는 동료와 사용할 장소입니다.','만들기를 한 번 누르면 제목만 있고 요청은 0건인 대장이 생깁니다.','lists-name','sp-site'],
 add:['열 종류 선택','모든 요청에 공통으로 적을 정보의 형식을 정합니다.','상태는 보기 중 하나를 고르는 선택 항목, 담당자는 조직 계정을 찾는 사용자, 마감일은 날짜 및 시간입니다.','종류를 고르면 다음 창에서 세부 설정을 확인합니다. 선택이 틀렸다면 취소로 돌아갑니다.','lists-choice'],
 status:['상태 열 만들기','다른 사람도 똑같이 선택할 단어를 정합니다.','체크한 단어들이 이후 상태 칸에서 고를 수 있는 값이 됩니다. 기본값은 새 요청을 열 때 미리 들어 있는 값입니다.','여기서는 후보 세 개를 만들고 실제 한 요청에는 한 가지만 표시합니다.','lists-status'],
 person:['담당자 열 만들기','누가 다음 조치를 맡을지 기록하는 사람 칸을 만듭니다.','여러 명 선택 허용이 아니요이면 한 요청마다 한 명을 고를 수 있습니다.','지금은 칸의 형식을 만드는 중입니다. 실제로 누가 맡는지는 요청을 편집할 때 정합니다.','lists-person','lists-edit'],
 date:['마감일 열 만들기','언제까지 답을 받아야 하는지 기록할 칸입니다.','시간 포함을 끄면 달력에서 날짜만 선택합니다. 도착 예정 시각과 처리 기한을 따로 보세요.','저장한 다음에는 요청마다 서로 다른 날짜를 넣을 수 있습니다.','lists-date','lists-calendar'],
 form:['새 항목','새로운 요청을 한 건 적는 입력 창입니다.','제목은 할 일의 이름, 상태는 현재 진행 정도입니다. 담당자와 마감일 열이 있으면 맡을 사람과 기한도 고릅니다.','저장하면 표에 한 줄이 더 생깁니다. 이미 있는 일의 새 소식은 기존 제목을 열어 수정하세요.','lists-first','lists-save'],
 edit:['항목 편집','이미 있는 요청의 값만 보충하거나 수정하는 창입니다.','제목으로 대상을 확인하고 바뀐 담당자나 날짜, 상태만 고칩니다. 답을 기다리면 진행입니다.','저장한 뒤 같은 제목이 한 번만 보이는지 확인합니다. 취소하면 저장 전 수정을 그만둡니다.','lists-editall','lists-edit','lists-progress'],
 menu:['상태 열 메뉴','상태라는 세로 칸 전체에 어떤 작업을 할지 고릅니다.','정렬은 줄 순서를 바꾸고 필터는 조건에 맞는 줄만 보여 줍니다.','필터링 기준을 누르면 남겨 볼 상태를 선택하는 창이 열립니다.','lists-filter'],
 filter:['필터 조건 고르기','확인할 일만 남겨 보는 창입니다.','작은 네모는 남겨 볼 상태입니다. 접수와 진행을 체크하고 적용을 누릅니다.','두 건이 남고 완료 한 건이 숨겨집니다. 필터 지우기로 세 건을 다시 볼 수 있습니다.','lists-check','lists-apply','lists-clear'],
 grid:['업무 대장','저장된 요청을 가로 한 줄씩 확인하는 본문입니다.','신규는 줄을 추가하고 열 추가는 모든 요청에 공통인 새 칸을 만듭니다. 이미 있는 제목을 누르면 그 요청만 고칠 수 있습니다.','위쪽의 건수와 표를 함께 보세요. 건수가 줄었다면 필터가 걸렸는지 확인합니다.','lists-empty','lists-three','lists-filtered'],
 expand:['8건 분류','처리할 요청과 아래 표를 비교해 새로 적을지 고칠지 고릅니다.','위쪽 요청과 제목이 같은 줄을 찾아 옆의 편집을 누릅니다. 아직 없을 때만 새 항목을 추가합니다.','1~3번은 처음부터 있고 4~8번은 새로 넣습니다. 저장 뒤 다음 요청이 보입니다.','lists-three','lists-editall'],
 fields:['구분과 긴급도 입력','같은 종류의 요청을 찾기 쉽도록 각 칸의 값을 고릅니다.','구분은 업무 분야이고 긴급도는 우선순위입니다. 처리메모에는 확인한 사실과 남은 일을 고릅니다.','저장으로 다음 건으로 갑니다. 잘못 열었으면 취소한 뒤 제목을 다시 비교합니다.','lists-choice','lists-edit'],
 view:['개인 보기 만들기','필요한 줄만 보여 주는 조건과 이름을 묶어 다시 쓰는 연습입니다.','위에서 만들 보기의 이름을 누릅니다. 상태, 담당자, 긴급도 조건에 따라 표에 보이는 줄이 달라집니다.','개인 보기 저장은 내 표시 방법을 기억합니다. 모든 항목을 선택하면 전체 여덟 건을 다시 확인할 수 있습니다.','lists-view','lists-private'],
 audience:['대화 상대 선택','누가 소식을 읽을 수 있는지 미리 살펴봅니다.','채팅이나 채널 종류를 누르면 번호에 표시가 생깁니다. 숫자는 자리 번호이며 11번은 다른 팀의 직원입니다.','필요한 사람만 표시됐는지 확인하세요. 여기서 고른 번호로 연락이 가지 않습니다.','teams-chat','teams-channel'],
 source:['SharePoint 원본','채널에서 함께 열 원래 대장을 찾는 화면입니다.','비슷한 숙소 요청이 두 건입니다. 입실과 연장을 제목으로 구별한 뒤 전체 대장의 예제 주소를 복사합니다.','교재 안에서만 주소가 복사됩니다. Teams 채널로 옮겨 같은 대장을 연결합니다.','sp-site','teams-sharepoint'],
 tabs:['채널 탭','채널에서 게시물, 공유 파일, 업무대장 중 무엇을 볼지 고릅니다.','게시물은 대화, 공유는 자료, ＋는 도구 추가입니다. 같은 대장 탭이 이미 있으면 그 이름부터 누릅니다.','기존 목록은 원본을 이어 씁니다. 새 목록은 별도 대장을 만듭니다.','teams-channel','teams-menu'],
 paste:['기존 목록 연결','어느 대장을 이 채널에 보여 줄지 지정합니다.','예제 주소 붙여넣기는 원본에서 복사한 주소를 가져옵니다. URL은 웹 주소입니다.','화살표를 누른 다음에는 목록 이름과 2번 요청을 원본과 비교합니다.','teams-existing','teams-menu'],
 handoff:['교대 인수인계','한 요청을 두 사람이 차례로 맡는 연습입니다.','현재 저장된 값은 원본에 남아 있는 정보입니다. 옆의 조작 칸은 지금 맡은 사람이 바꿀 부분입니다.','담당자 변경과 실제 문의는 따로 기록합니다. 상대방 차례에 다시 열어 최신 값을 확인합니다.','lists-edit','lists-progress'],
 predict:['8건 예상','자동화하기 전에 어떤 요청에 문구가 만들어질지 예상합니다.','예제 번호를 누르고 긴급도 값을 보세요. 완료 여부와 긴급도는 서로 다른 칸입니다.','긴급이면 문구를 만들고 일반이면 작성을 건너뜁니다. 여기서 고른 답은 원본을 바꾸지 않습니다.','flow-branch'],
 rules:['흐름 구성','새 업무가 들어올 때 프로그램이 따를 규칙을 정합니다.','시작은 언제 움직일지, 조건은 어떤 값을 비교할지, 작업은 맞을 때 무엇을 할지 정합니다.','여기서 켜기는 교재 속 연습만 시작합니다. 실제 회사의 흐름은 만들어지지 않습니다.','flow-trigger','flow-compare','flow-true'],
 tests:['두 건 시험','기존 요청을 고치는 일과 새로 넣는 일을 비교하는 곳입니다.','ID는 한 줄에 붙는 번호입니다. 기준 1건은 이미 있고 A와 B는 새로 넣을 시험 건입니다.','목록은 저장된 줄 수, 실행은 흐름이 시작된 횟수, 작성은 문구를 만든 횟수입니다. 작성해도 메시지를 보내지는 않습니다.','flow-true','flow-input'],
 logs:['기록과 종료','연습에서 어떤 단계가 실행되었는지 되짚습니다. 실제 실행 기록을 재현한 가상 예시입니다.','실행 한 건을 열고 시작, 조건, 작성 순서로 봅니다. 조건이 거짓이라 작성을 건너뛰어도 전체 실행은 성공할 수 있습니다.','끄기는 다음 시작을 막는 동작입니다. 앞서 끝난 작업을 되돌리지는 않습니다.','flow-branch','flow-true']
};
function locate(n){
 if(inside('.gallery'))return 'gallery';
 if(inside('.inbox'))return 'requests';
 if(inside('.follow'))return 'follow';
 if(inside('.downloads'))return 'extras';
 if(inside('.courses'))return 'all';
 if(inside('.overflow'))return 'table';
 if(n===1){
  const label=inside('.sl-editor h4')?.textContent||'';
  return [['빈 목록','blank'],['열 추가','add'],['선택 항목','status'],['사용자','person'],['날짜 및 시간','date'],['새 항목','form'],['항목 편집','edit'],['상태 열 메뉴','menu'],['필터링 기준','filter']].find(([a])=>label.includes(a))?.[1]||'grid'
 }
 if(n===2)return inside('.ll-editor select')?'fields':'expand';
 if(n===3)return 'view';
 if(n===4)return 'audience';
 if(n===5)return inside('[data-tl=source][aria-pressed=true]')?'source':inside('[data-tl=paste]')?'paste':inside('[data-tl=linked][aria-pressed=true]')?'grid':'tabs';
 if(n===6)return 'handoff';
 return ['predict','rules','tests','logs'][Number(inside('.fl-nav [aria-pressed=true]')?.dataset.fl.split('-')[1])||0]
}
function show(n=0){
 const key=n?locate(n):'intro';
 box.dataset.page=key;
 const [title,why,what,next,...pics]=help[key]||[];
 q('#explainTitle').textContent=title||'창과 탭부터 알아보기';
 content.innerHTML=!n?drawIntro():`<div class="help-reading"><h3>어떤 창인가요?</h3><p>${why}</p><h3>무엇을 보나요?</h3><p>${what}</p><h3>그다음에는요?</h3><p>${next}</p>
 ${pics.length?`<h3>실제 화면과 비교하기</h3><div class="groupBtn">${pics.map(k=>`<button class="soft" data-show="${k}">${shots[k][0]} ›</button>`).join('')}</div>`:''}
 <p class="sub">설명을 닫으면 보던 곳으로 돌아갑니다. 여기서 실제로 저장되거나 전송되는 내용은 없습니다.</p></div>`;
 if(!n)introPart(1);
 box.showModal();content.scrollTop=0;
}
content.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.basic)introPart(+b.dataset.basic);
 if(b.dataset.basicStep)introPart(+q('[data-basic][aria-pressed=true]').dataset.basic+Number(b.dataset.basicStep));
 if(b.dataset.show)windowReader.open(b.dataset.show)
});
q('#explainClose').onclick=()=>box.close();
window.showClassHelp=show;
})();
