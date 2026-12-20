const slides = [];
const two = n => String(n).padStart(2,'0');
const clock = m => `${two(Math.floor(m/60))}:${two(m%60)}`;
const link = (href,label) => `<a target="_blank" rel="noopener noreferrer" href="${href}">${label}</a>`;
const note = t => `<p class="take">${t}</p>`;
const lead = t => `<p class="lead">${t}</p>`;
const list = (...lines) => `<ol class="steps">${lines.map(l=>`<li>${l}</li>`).join('')}</ol>`;
const table = (cols,rows,cls='')=>`<div class="tabular" tabindex="0" role="region" aria-label="${cols.join(', ')}"><table class="${cls}"><thead><tr>${cols.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((x,i)=>i?`<td data-label="${cols[i]}">${x}</td>`:`<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const pairs = (...items)=>`<dl class="pairs">${items.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const quiz = (ask,answer) => `<div class="reveal"><button class="solid" data-action="answer" aria-expanded="false">${ask}</button><p hidden>${answer}</p></div>`;
const shot = (text,asset,caption,ref,product='Microsoft Lists')=>`<div class="split"><div class="instructions">${text}</div><figure><a href="assets/support/${asset}.png" target="_blank" rel="noopener" title="그림을 새 탭에서 크게 보기"><img src="assets/support/${asset}.png" alt="${caption}"></a><figcaption>${link(references[ref][1],product+' 공식 예시')} · ${caption}<br>Used with permission from Microsoft.</figcaption></figure></div>`;
const qr=`<figure class="qr"><img alt="강의 페이지 접속 QR 코드" src="assets/course-qr.png"><figcaption>${link('https://zeusk302-png.github.io/coens/','zeusk302-png.github.io/coens/')}</figcaption></figure>`;
const data = [
 ['회의실 프로젝터 점검','진행','본인','2026-12-22'],
 ['화상회의 계정 확인','접수','본인','2026-12-23'],
 ['안내문 오탈자 수정','완료','짝','2026-12-21']
];
function requests(rows=data,initial=false) {
 return table(['제목','상태','담당자','마감일'],rows.map(([title,s,person,date])=>[title,`<b class="status s${initial?'접수':s}">${initial?'접수':s}</b>`,person,date]),'requests');
}
function add(min,title,body,type=''){
 const section=schedule.findIndex(([a,b])=>min>=a&&min<b);
 slides.push({min,title,body,type,section});
}

function sectionPage(min,lesson){ add(min,lesson.title,lesson.body) }

add(0,'Microsoft 365로 업무요청대장 만들기',
 `<div class="coverCopy"><h1>Microsoft 365로<br><em>업무요청대장</em><br>만들기</h1>
 <p>가상 요청 세 건으로 배우는 Microsoft Lists</p>
 <div class="begin"><button class="solid" data-action="next">수업 시작</button><button data-guide="teams">앱별 기능과 한계</button></div>
 <div class="coverFoot">㈜코엔스 <span>1회차</span><time datetime="2026-12-23">2026년 12월 23일 수요일</time></div></div>`+ledgerMarkup(1),'cover');
add(1,'담당자가 오늘 휴가라면요?',
 `<blockquote>“어제까지 부탁한 프로젝터 점검,<br>어디까지 됐나요?”</blockquote>`+
 lead('지금 바로 답해야 한다면 어디부터 찾아보시겠어요?')+
 note('채팅을 검색할까요? 엑셀을 열까요? 다른 직원에게 전화할까요?'),'question');
add(4,'아홉 번에 걸쳐 업무 요청 한 건을 따라갑니다',
 pairs(['1~3회','<strong>Lists로 대장 만들기</strong><br>요청 3건을 기록하고, 8건으로 늘린 뒤 필요한 보기 3개를 만듭니다.'],['4~6회','<strong>Teams에서 함께 쓰기</strong><br>팀, 채널, 탭을 구분하고 동료와 대장에 기록한 내용을 공유합니다.'],['7~9회','<strong>Power Automate로 알리기</strong><br>시작 조건과 실행할 작업을 정하고 실제 결과를 확인합니다.']));
add(6,'실습지와 교육용 사이트를 열어 주세요',
 `<div class="split welcome"><div>`+list('화면의 QR 코드로 강의 페이지를 열고<br><b>실습 자료</b>에서 수강생 실습지를 찾습니다.','회사 계정으로 로그인하고 사내에서 안내받은 <b>교육용 SharePoint 사이트</b>를 엽니다.','조직과 사이트 이름을 확인한 뒤 실습지에 <b>자리 번호</b>와 대장 이름을 적습니다.')+`</div>${qr}</div>`+
 note('요청은 가상 예제만 사용합니다. 인증 정보는 개인 화면에서만 입력하세요.'));
sectionPage(10,window.appConcepts[5]);
sectionPage(12,window.appConcepts[6]);
sectionPage(14,window.appConcepts[7]);
add(16,'동료가 링크를 받으면 바로 열 수 있을까요?',
 `<blockquote>“점검표 주소는 받았는데<br>액세스 권한을 요청하라고 나와요.”</blockquote>`+
 quiz('무엇부터 확인할까요?', '로그인한 조직과 계정을 확인합니다. 그다음 사이트나 파일의 공유 대상과 보기·편집 권한을 확인합니다.')+
 note('회사 계정으로 교육용 사이트를 열었는지 짝과 확인하세요.'),'question');
add(18,'계산할 때와 요청을 갱신할 때',
 lead('같은 세 건을 다룰 때도 하려는 일에 따라 도구를 고를 수 있습니다.')+
 pairs(['Excel','<strong>“평균 점검 시간은 몇 분인가요?”</strong><br>소요 시간을 입력하고 수식으로 평균을 계산합니다.'],['Microsoft Lists','<strong>“프로젝터 점검은 지금 누가 맡았나요?”</strong><br>요청 한 건을 열고 담당자를 지정한 뒤 상태를 선택해 저장합니다.'])+
 note('두 도구 모두 필터를 쓸 수 있습니다. 오늘은 요청별 입력 형식을 Lists에서 정합니다.'));
add(20,'한 행이 요청 한 건입니다',
 lead('각 요청을 눌러 한 건의 내용을 읽어 보세요.')+inspectRows()+
 note('한 행이 요청 한 건입니다. 상태 열을 세로로 읽으면 처리 현황을 한눈에 볼 수 있습니다.'));
sectionPage(22,window.appConcepts[11]);
add(24,'어디까지 할 수 있고, 언제 막힐까요?',limitMarkup(),'limitSlide');
add(25,'요청서 한 장이 목록의 한 행이 됩니다',ledgerMarkup(13),'model');
add(28,'열을 추가하면 모든 요청에 칸이 생깁니다',ledgerMarkup(14),'model');
add(30,'요청 추가와 상태 수정은 어떻게 다를까요?',ledgerMarkup(15),'model');
add(33,'필터로 숨긴 요청은 어디에 남을까요?',ledgerMarkup(16),'model');
add(35,'요청에서 네 가지 정보를 찾아보세요',
 `<blockquote>“12월 22일까지 회의실 프로젝터를<br>점검해 달라는 요청을 제가 접수했습니다.”</blockquote>`+
 lead('무슨 일인가요? 누가 맡았나요? 언제까지인가요? 지금 어떤 상태인가요?')+
 quiz('네 가지 값 확인하기','제목은 <b>회의실 프로젝터 점검</b>, 담당자는 <b>본인</b>, 마감일은 <b>2026년 12월 22일</b>, 상태는 <b>접수</b>입니다.'),'question');
add(37,'목록 안에 열과 항목이 있습니다',
 table(['제목','상태','담당자','마감일'],[['회의실 프로젝터 점검','접수','본인','2026-12-22']],'requests')+
 pairs(['목록','여러 요청을 모아 두는 업무요청대장 전체입니다.'],['열','제목, 상태처럼 모든 요청에 공통으로 물어보는 칸입니다.'],['항목','한 요청에 대한 답을 모아 놓은 가로 한 줄입니다.'])+
 note('양식은 한 건을 입력하는 화면이고, 보기는 여러 건을 골라 보여 주는 방식입니다.'));
add(40,'교육용 사이트에서 빈 목록을 만드세요',
 shot(list('교육용 <b>SharePoint</b> 사이트의 홈이나 <b>사이트 콘텐츠</b>를 엽니다.','상단 <b>새로 만들기</b>에서 <b>목록</b>을 고릅니다.','원하는 양식을 묻는 화면에서 <b>빈 목록</b>을 선택합니다.')+note('번호별 목록이 이미 준비돼 있다면 내 번호의 목록을 여세요.'),
 'sharepoint-new-list-001','New에서 List 선택',0,'Microsoft SharePoint'));
add(43,'대장 이름에 내 자리 번호를 넣으세요',
 shot(lead('3번 자리에 앉았다면')+`<div class="example">업무요청_03</div>`+list('이름 끝에 <b>01~10</b> 중 내 번호를 적습니다.','저장 위치가 <b>교육용 팀 사이트</b>인지 확인하고 <b>만들기</b>를 누릅니다.')+note('Lists 앱에서 시작했다면 그림의 ‘내 목록’을 교육용 사이트로 바꿔 주세요.'),
 'create-list-from-lists-app','저장 위치 선택',0));
add(46,'기본 제목 열 옆에 상태 열을 추가하세요',
 shot(list('처음부터 보이는 <b>제목</b> 열은 그대로 둡니다.','열 머리글 끝의 <b>+ 열 추가</b>를 누릅니다.','형식은 <b>선택</b>을 고릅니다. <b>다음</b>이 보이면 누릅니다.','열 이름에 <b>상태</b>를 입력합니다.')+note('종류가 ‘한 줄 텍스트’라면 ‘선택’으로 바꿉니다. 선택지는 다음 장에서 입력합니다.'),
 'spo-create-a-column','열 이름과 종류',11,'Microsoft SharePoint'));
add(49,'상태는 세 가지 중 하나만 고릅니다',
 shot(lead('기본 선택지 대신 아래 세 값을 한 줄씩 넣으세요.')+
 `<div class="words"><b class="status s접수">접수</b><b class="status s진행">진행</b><b class="status s완료">완료</b></div>`+
 pairs(['기본값','<b>접수</b>'],['복수 선택 허용','<b>아니요</b>'],['직접 값 추가','허용하지 않음'])+note('선택지와 기본값을 확인한 뒤 저장합니다.'),
 'sp-addcolumns-choice','선택 열의 옵션',1,'Microsoft SharePoint'));
add(53,'첫 요청을 접수로 저장하세요',
 shot(list('목록 상단에서 <b>+ 새 항목 추가</b> 또는 <b>+ 새로 만들기</b>를 누릅니다.','제목에 아래 문구를 입력합니다.')+
 `<div class="example compact">회의실 프로젝터 점검</div>`+list('상태가 <b>접수</b>인지 보고 <b>저장</b>을 누릅니다.').replace('class="steps"','class="steps continue"')+note('그림은 다른 목록의 양식입니다. 지금은 제목과 상태 두 칸만 채웁니다.'),
 'spolistsstandardlistform','새 항목 양식',12,'Microsoft SharePoint'));
add(57,'새로 고친 뒤에도 한 건이 남아 있나요?',
 lead('브라우저를 새로 고치고 내 번호의 목록에서 아래 한 줄을 찾아보세요.')+
 table(['제목','상태'],[['회의실 프로젝터 점검','<b class="status s접수">접수</b>']],'requests')+
 pairs(['0건이라면','대장 이름과 적용된 필터를 확인한 뒤 저장을 마쳤는지 봅니다.'],['2건이라면','같은 제목을 두 번 등록했는지 확인하고 강사에게 알려 주세요.'])+
 note('내 목록 이름과 첫 요청의 상태를 옆 사람에게 보여 주세요.'));
add(60,'10분간 쉬겠습니다',
 `<div class="rest"><output id="remaining" aria-label="남은 시간">10:00</output><div class="choices"><button class="solid" data-action="timer">시작</button><button data-action="resetTimer">10분으로 재설정</button></div></div>`+
 note('첫 요청을 저장한 화면을 그대로 두세요. 돌아와서 담당자와 마감일을 채웁니다.'),'intermission');
sectionPage(70,window.fieldLessons[26]);
sectionPage(75,window.fieldLessons[27]);
add(80,'첫 항목을 열어 빈 두 칸을 채우세요',
 list('기존 <b>회의실 프로젝터 점검</b>을 열고 <b>편집</b>을 누릅니다.','담당자로 <b>본인 계정</b>을 검색해 고릅니다. 마감일은 <b>2026년 12월 22일</b>입니다.','상태는 <b>접수</b>로 두고 <b>저장</b>합니다.')+
 requests(data.slice(0,1),true)+note('열 두 개에 값을 채웠습니다. 요청은 여전히 한 건이어야 합니다.'));
add(85,'두 번째 요청을 함께 등록하세요',
 lead('새로 들어온 요청입니다. 목록 위쪽의 <b>새 항목 추가</b>를 누르세요.')+
 pairs(['제목','<strong>화상회의 계정 확인</strong>'],['상태','접수'],['담당자','본인 계정'],['마감일','2026년 12월 23일'])+
 note('저장을 누른 뒤 프로젝터 점검과 계정 확인, 두 제목이 모두 있는지 확인합니다.'));
add(89,'세 번째 요청은 혼자 등록해 보세요',
 `<blockquote>“안내문 오탈자 수정을 짝에게 맡겼습니다.<br>마감일은 2026년 12월 21일입니다.”</blockquote>`+
 lead('제목은 <b>안내문 오탈자 수정</b>, 상태는 <b>접수</b>로 저장하세요.')+
 note('담당자는 주소록에서 짝의 계정을 선택하세요. 저장 후 실습지 1쪽과 대조합니다.'),'question');
add(92,'세 요청이 모두 접수 상태인가요?',
 requests(data,true)+
 note('표시 순서가 달라도 괜찮습니다. 제목을 기준으로 담당자와 마감일을 대조하세요.')+
 lead('지금부터는 실습지 2쪽을 펼쳐 주세요.'));
sectionPage(93,window.fieldLessons[32]);
add(97,'진행, 접수, 완료가 한 건씩 있나요?',
 requests()+note('프로젝터 점검과 안내문 수정의 상태만 바뀌었습니다. 전체 요청은 여전히 3건입니다.')+
 `<p class="links">${link('practice.html#example','모의 실습장에서 3건 열기')}</p>`);
add(100,'아직 끝나지 않은 요청은 몇 건일까요?',
 `<blockquote>“점심 전에 남은 일만<br>골라서 알려 주세요.”</blockquote>`+
 lead('상태가 <b>접수</b>이거나 <b>진행</b>이면 남은 일로 봅니다.')+
 note('화면을 조작하기 전에 실습지 2쪽에 예상 건수와 제목을 적어 보세요.'),'question');
add(102,'상태 열에서 접수와 진행을 선택하세요',
 shot(list('열 머리글 <b>상태</b> 옆의 메뉴를 엽니다.','<b>필터링 기준</b>을 누릅니다.','<b>접수</b>와 <b>진행</b> 두 값만 선택합니다.','<b>적용</b>을 누르고 남은 제목을 읽습니다.')+note('예시의 ‘비용 유형’ 자리에 우리 대장의 ‘상태’가 있습니다.'),
 'sharepoint-column-heading-filter-by-menu-option-001','열 머리글 메뉴',3,'Microsoft SharePoint'));
add(105,'필터로 남은 일만 골라 보세요',
 `<div class="filterLab"><div class="choices"><button data-action="filter" class="solid">접수와 진행만 보기</button><button data-action="clearFilter">필터 지우기</button><output id="count"></output></div><div id="filtered"></div><p id="explain" aria-live="polite"></p></div>`+
 note('가상 예시입니다. 내 대장과 제목을 비교하고 실습지에 실제 건수를 적으세요.'));
add(108,'필터를 지우고 세 건을 다시 확인하세요',
 list('목록 위의 <b>필터 지우기</b>를 누르거나 필터 창에서 상태 조건을 해제합니다.','<b>안내문 오탈자 수정</b>이 완료로 다시 보이는지 확인합니다.')+
 requests()+note('필터는 화면에 표시할 항목을 고릅니다. 항목과 열람 권한은 그대로입니다.'));
add(110,'내 대장을 즐겨찾기에 저장하고 다시 여세요',
 list('필터를 지워 <b>3건</b>이 보이는 브라우저의 대장 탭으로 이동합니다.','주소 표시줄의 별표나 <b>Ctrl + D</b>를 누릅니다. 이름은 <b>업무요청_03</b>처럼 내 번호로 끝냅니다.','새 탭에서 방금 저장한 즐겨찾기를 열고 <b>완료</b>된 요청을 찾습니다.')+
 note('지금 보는 강의 페이지와 내 업무요청대장의 주소가 서로 다른지 확인하세요.'));
add(113,'짝에게 내 화면을 설명해 주세요',
 lead('한 사람당 1분씩 보여 주고 역할을 바꿉니다.')+
 pairs(['찾기','내 업무요청대장은 어느 사이트에 있나요?'],['골라 보기','아직 남은 두 건을 화면에 어떻게 표시하나요?'],['되돌리기','완료된 안내문 수정 요청을 다시 보여 줄 수 있나요?'])+
 note('열을 추가할 때와 항목을 추가할 때, 각각 무엇이 늘어나는지 설명하세요.'));
add(116,'다음 시간에 어떤 칸을 하나 더 만들까요?',
 `<blockquote>“요청이 몰리면 무엇부터<br>처리해야 하는지 알고 싶어요.”</blockquote>`+
 lead('예를 들어 <b>긴급도</b> 열을 두면 급한 요청부터 찾을 수 있습니다.')+
 note('실습지 맨 아래에 우리 부서에 필요한 열 이름과 이유를 한 줄로 적어 주세요.'));
add(118,'다음 시간에는 오늘 만든 대장을 다시 엽니다',
 `<div class="split welcome last"><div>`+pairs(['1회차','<strong>요청 3건</strong><br>접수와 진행을 골라 보고 전체로 돌아왔습니다.'],['2회차','<strong>기존 3건에 5건 더하기</strong><br>구분, 긴급도, 처리메모를 추가하고 8건을 채웁니다.'],['3회차','<strong>보기 3개 저장하기</strong><br>내 미완료, 긴급 미완료, 기준일에 기한이 지난 미완료를 찾습니다.'])+`</div>${qr}</div>`+
 note('다음 수업은 12월 30일 예정입니다. 즐겨찾기와 실습지를 준비해 주세요.'));
