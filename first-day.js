// First meeting: a continuous classroom reading path. The only learner input lives in the small practice lab.
(()=>{
 'use strict'
 const art={
  id:'M3 6h26v20H3z M18 12h7 M18 17h6 M6 22c1-5 9-5 10 0 M8 13a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  screen:'M3 4h26v19H3z M3 10h26 M7 7h1 M16 23v6 M10 29h12 M10 14l-3 3 3 3 M22 14l3 3-3 3 M18 14l-4 6',
  rows:'M3 5h26v22H3z M3 12h26 M3 20h26 M11 12v15 M6 8h6',
  mail:'M2 6h28v20H2z M3 7l13 11 13-11 M3 25l9-10 M29 25l-9-10',
  chat:'M3 4h25v18H15l-8 6v-6H3z M9 11h13 M9 15h8',
  confirm:'M28 16a12 12 0 1 1-8-11 M11 15l5 5L29 5',
  calendar:'M4 6h24v22H4z M4 13h24 M10 3v6 M22 3v6 M10 20l4 4 7-7',
  key:'M16 16a7 7 0 1 0 0-1L3 27v2h6v-4h4v-4h4 M22 10h.1',
  graph:'M6 10a3 3 0 1 0 0-6 3 3 0 1 0 0 6 M25 18a3 3 0 1 0 0-6 3 3 0 1 0 0 6 M9 29a3 3 0 1 0 0-6 3 3 0 1 0 0 6 M9 8l13 6 M8 23 6 10 M12 24l11-7',
  auto:'M6 5h20v7H6z M16 12v5 M7 22v-5h18v5 M3 22h8v7H3z M21 22h8v7h-8z',
  plane:'M2 17l12-4V5c0-5 4-5 4 0v8l12 4v3l-12-2v7l4 3v2l-6-2-6 2v-2l4-3v-7L2 20z'
 }
 const icon=k=>`<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${art[k]}"/></svg>`
 const box=(content,cls='')=>`<div class="fdi d1-reading ${cls}">${content}</div>`
 const note=(head,body)=>`<p class="d1-note"><strong>${head}</strong> ${body}</p>`
 const trio=(items,cls='')=>`<ol class="d1-trace ${cls}">${items.map(([k,a,b,c])=>`<li><div>${icon(k)}<b>${a}</b></div><h4>${b}</h4><p>${c}</p></li>`).join('')}</ol>`
 const screenPair=(pic,arr)=>`<div class="d1-view">${arr.map(([key,title,desc])=>`<div class="readPair"><div><h3>${title}</h3><p>${desc}</p></div>${pic(key,title+' '+desc)}</div>`).join('')}</div>`
 const anchor=(slug,html)=>window.ecoReading.heading(slug,html)
 function openDay(){
  return box(`<figure class="d1-mail"><div class="d1-stamp">${icon('mail')}<span>받은 편지함　·　바다 07</span><time>12월 22일 오후 3시 10분</time></div>
   <div class="d1-letter"><div><h3>내일 공항 픽업 시간을 바꿔 주세요</h3>
   <p>해외 기술자 세 분의 김해공항 도착이 늦어졌습니다. 기존 차량으로 세 분과 짐을 실을 수 있는지, 어디서 만날지 오늘 중으로 알려 주세요.</p></div>
   <div class="d1-flight"><span>12월 23일 김해공항 도착</span><div><s>18:00</s>${icon('plane')}<b>20:00</b></div></div></div>
   <figcaption>교육용 가상 메일입니다. 도착 시각은 바뀌었고, 차량 배정은 아직 확인 중입니다.</figcaption></figure>
   <section><h3>아홉 번의 수업에서 이 요청을 이어서 다룹니다</h3>
   ${trio([
    ['rows','1~3회 · Lists','한 줄을 대장으로','첫날에는 한 건만 접수합니다. 두 번째 날에는 여덟 건을 분류하고, 세 번째 날에는 필요한 줄만 찾아봅니다.'],
    ['chat','4~6회 · Teams','같은 기록을 보며 협업','대화와 공지를 구분하고 채널에서 원래 대장을 엽니다. 숙소 요청을 야간 담당자에게 넘깁니다.'],
    ['auto','7~9회 · Power Automate','반복할 일 정하기','긴급한 요청이 들어오면 확인 문구를 만드는 흐름을 설계하고, 실행 결과와 실제 업무 결과를 대조합니다.']
   ])}</section>`)
 }
 function cloud(){
  return box(`<div id="cloudModel">${window.cloudModelHTML()}</div>
   <section><h3>같은 회사 계정으로 여는 두 가지 업무 화면</h3>
   <p>클라우드는 인터넷을 통해 프로그램이나 저장 공간, 서버 등을 이용하는 방식입니다. 회사에서 이미 제공하는 앱을 사용하거나, 필요한 기능을 갖춘 회사 전용 시스템을 따로 만들 수도 있습니다.</p>
   <div class="d1-sides"><article><h4>Microsoft 365에서 일하는 직원</h4>
    <p>이동 지원 담당자는 Outlook에서 요청을 읽고, Teams에서 동료와 의논합니다. 이어서 Lists에 요청 한 건을 남깁니다. 사용하는 앱과 기능은 회사에서 배정한 사용권에 따라 달라집니다.</p>
    <p><b>지금 필요한 것</b>　회사 계정, 사용할 수 있는 앱, 대장을 볼 수 있는 권한입니다.</p></article>
    <article><h4>Azure에서 서비스를 만드는 IT팀</h4>
    <p>별도 배차 조회 사이트가 필요하다면 IT팀이 Azure(애저)에서 웹사이트를 실행하고 데이터베이스에 차량 정보를 보관할 수 있습니다. 데이터베이스는 프로그램이 필요한 정보를 찾고 바꿀 수 있도록 정리해 둔 저장소입니다.</p>
    <p><b>추가로 정할 것</b>　사이트 운영, 서비스 비용, 로그인 방식과 어떤 자료를 읽을지입니다.</p></article></div>
   ${note('오늘의 수업 범위','M365 업무 앱을 쓰려고 Azure 구독을 새로 만들 필요는 없습니다. 회사 전용 배차 사이트는 두 서비스의 관계를 설명하기 위해 가정한 예시입니다.')}</section>
   ${anchor('account',window.ecoReading.credentials())}
   <section><h3>Outlook에서 Teams로 옮길 때 왜 암호를 또 묻지 않을까요?</h3>
    <p>같은 회사 계정으로 이미 본인 확인을 마쳤고 로그인 상태가 유효하면 다른 앱에서도 그 확인 결과를 이용할 수 있습니다. 이런 방식을 <b>한 번 로그인해 여러 앱을 쓰는 방식(SSO)</b>이라고 합니다.</p>
    ${trio([['id','처음 로그인','Outlook에서 본인 확인','회사 정책에 따라 휴대전화 등으로 한 번 더 확인할 수 있습니다.'],['chat','같은 계정으로 이동','Teams에서 팀 선택','이미 확인된 로그인 상태를 쓸 수 있으면 암호를 다시 묻지 않습니다. 기기나 회사 정책에 따라 추가 확인을 요청할 수 있습니다.'],['key','동료가 보낸 링크','대장을 열 권한은 별도','Teams에 들어왔어도 다른 팀의 대장 링크는 열리지 않을 수 있습니다. 자료 소유자에게 필요한 권한을 확인합니다.']])}
   </section>
   ${anchor('bridge',bridge())}`)
 }
 function bridge(){
  return `<section><h3>로그인에 성공해도 배차 정보가 비어 있는 이유</h3>
   <p>직원 계정과 그룹을 관리하는 회사별 공간을 <b>테넌트</b>라고 합니다. 예를 들어 이 조직의 회사 계정으로 사내 배차 사이트에도 로그인하도록 IT팀이 설정했다고 가정합니다. 화면을 열 수 있는지와 어떤 자료를 읽을 수 있는지는 따로 확인합니다.</p>
   <figure class="d1-bridge">
    <div class="d1-site"><div>${icon('screen')}<div><b>사내 배차 조회</b><span>Azure에 만든 가상 사이트</span></div></div>
    <div class="d1-ticket"><span>바다 07　·　김해공항</span><strong>12월 23일　20시 도착</strong><span>배차 상태　<b>회신 대기</b></span></div></div>
    <div class="d1-branches">
     <div><div><b>누구인지 확인</b><span>회사 계정으로 로그인</span></div><div>${icon('id')}<div><strong>Microsoft Entra ID</strong><p>회사에 등록된 사용자인지 확인합니다.</p></div></div></div>
     <div><div><b>기록을 따로 요청</b><span>Microsoft Graph로 조회</span></div><div>${icon('rows')}<div><strong>SharePoint의 목록</strong><p>허용된 요청이라면 픽업 기록을 읽습니다.</p></div></div></div>
    </div>
   </figure>
   <div class="d1-outcomes"><div><h4>회사 로그인만 연결했다면</h4><p>사이트에서 로그인한 사용자를 알아볼 수 있습니다. Outlook 메일이나 팀의 대장은 저절로 나타나지 않습니다.</p></div><div><h4>조회 기능과 권한도 갖췄다면</h4><p>IT팀이 Microsoft Graph(그래프)를 통해 목록을 읽도록 만들 수 있습니다. Graph는 앱이 Microsoft 365에 자료를 요청하는 데 쓰는 인터페이스입니다.</p></div></div>
   ${note('여기서도 구별할 점','‘회신 대기’는 대장의 ‘진행’ 상태를 배차 사이트에서 풀어 쓴 표현입니다. 실제 차량 예약이 확정됐는지는 차량 업체의 답을 확인해야 합니다.')}</section>`
 }
 function apps(){
  return box(`${window.ecoReading.overview()}
   ${anchor('connect',window.ecoReading.connections())}
   ${anchor('office',window.ecoOffice(true))}
   <p class="d1-return">앱을 어디에서 열고 어떤 버튼을 쓰는지는 수업 후 <a href="#1/2/apps">앱별 기능과 실제 화면</a>에서 다시 볼 수 있습니다.</p>`)
 }
 function sharing(){
  return box(`${anchor('files',window.ecoFiles())}
   ${anchor('records',window.ecoReading.recordMap())}
   <section><h3>같은 원본을 보는 일과 자동화는 어떻게 다를까요?</h3>
   <p>표에서 같은 줄이 보이는 이유는 원본이 같기 때문입니다. 새 요청을 보고 후속 작업까지 하게 하려면 <b>Power Automate</b>에서 언제, 어떤 조건으로, 무엇을 할지 미리 정합니다.</p>
   <figure class="d1-rule">
    <div class="d1-event">${icon('rows')}<div><b>시작</b><strong>새 요청 한 줄 저장</strong><span>이미 있던 줄을 수정하면 이 예시는 시작되지 않습니다.</span></div></div>
    <div class="d1-if">${icon('auto')}<b>조건</b><strong>긴급한가요?</strong></div>
    <div class="d1-split"><div><b>긴급 · 픽업</b><p>‘긴급 확인 | 공항 픽업 차량 변경’ 문구를 만듭니다.</p></div><div><b>일반 · 숙소</b><p>문구 작성을 건너뛰고 실행을 마칩니다.</p></div></div>
   </figure>
   <p>이 흐름은 새 항목을 볼 수 있는 연결 계정과 권한이 필요합니다. 여기까지 설정하면 문구만 만들어집니다. 메시지를 보내는 동작은 넣지 않았으므로 동료에게 알림이 가지 않습니다.</p>
   ${note('사람이 할 일','긴급한지 판단해 입력하고, 차량 업체의 답을 대조하고, 실제 진행 상태를 고칩니다. 오늘은 그림으로만 보고 7~9회차에 흐름을 만듭니다.')}</section>`)
 }
 function handover(){
  return box(`${anchor('summary',window.ecoReading.recap())}
    <section><h3>다음 근무자에게 무엇이 보일까요?</h3>
    <div class="d1-compare">
      <article class="d1-chat"><h4>${icon('chat')}대화에 남은 세 문장</h4><p>“세 분 모두 20시 도착이래요.”</p><p>“차량 변경 요청해 두었습니다.”</p><p>“안내문은 모두 받았대요.”</p><div>마지막 답이 차량 이야기인지 안내문 이야기인지 앞뒤 대화를 다시 읽어야 합니다.</div></article>
      <article class="d1-handoff"><h4>${icon('rows')}팀 대장에 구분해 둔 두 건</h4>
       <div><b>공항 픽업 차량 변경</b><strong>진행</strong><p>업체에 변경 요청을 보냈고 아직 배차 회신이 없습니다.</p></div>
       <div><b>첫 출근 집결지 안내 수정</b><strong>완료</strong><p>동문으로 고친 안내문을 세 명 모두 받았습니다.</p></div>
       <p>대장에서는 요청 제목별로 다음에 확인할 일을 찾습니다.</p>
      </article>
    </div></section>
    <section><h3>교대자가 실제로 듣고 싶은 답</h3><blockquote class="d1-quote">“도착은 오늘 20시로 변경됐습니다. 동문 안내는 세 분 모두 받았고, 픽업 차량은 아직 회신을 기다립니다. 세 분과 짐이 모두 탈 수 있는지, 어디서 만날지 확인 부탁드립니다.”</blockquote>
    <p>20시는 비행기 도착 예정 시각입니다. 차를 타는 시각과 만날 장소는 별도 확인이 필요합니다. 새 회신이 오면 기존 픽업 줄을 고칩니다.</p></section>`)
 }
 function choice(){
  return box(`<figure class="d1-duo">
    <div><h3>Excel · 비용을 계산할 때</h3><p>가상의 예산을 비교하는 계산 예시입니다. 실제 견적이나 예약은 없습니다.</p>
     <div class="d1-grid"><div><span>항목</span><span>수량</span><span>단가</span><span>예상액</span></div>
      <div><span>차량</span><span>1대</span><span>90,000원</span><b>90,000원</b></div>
      <div><span>통행료</span><span>2회</span><span>5,000원</span><b>10,000원</b></div></div>
     <div class="d1-sum"><b>예상 합계</b><strong>100,000원</strong></div>
     <p>차량 단가를 10만 원으로 고치면 수식으로 연결한 합계는 11만 원이 됩니다.</p></div>
    <div><h3>Lists · 요청을 추적할 때</h3><p>같은 픽업 요청에서 운임 대신 담당자와 회신 상태를 확인합니다.</p>
     <dl class="d1-fields">${[['제목','공항 픽업 차량 변경'],['상태','진행'],['담당자','본인'],['마감일','12월 22일']].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
     <p>배차가 확정되면 원래 요청 한 줄의 상태를 고칩니다. 열마다 날짜, 사람, 선택지처럼 입력할 값의 종류를 정할 수 있습니다.</p></div>
    </figure>
    <section><h3>두 도구를 함께 쓸 때의 기준</h3>
     <p>Excel에서도 표를 정렬하고 필터링할 수 있고, Lists도 숫자를 보관할 수 있습니다. 이 수업에서는 <b>운임 계산은 Excel, 현재 담당자와 처리 상태는 Lists</b>로 정해 같은 상태를 두 곳에서 고치는 일을 줄입니다.</p>
     ${note('대장의 숫자를 문서로 옮겼다면','붙여 넣은 숫자는 그 시점의 값입니다. 이후 대장에서 상태를 바꿔도 직접 복사한 보고서의 수치는 그대로이므로 보고 직전에 원본과 대조합니다.')}</section>`)
 }
 function readLedger(t){
  return t.inlineTable(caseRows.slice(0,3))+box(`<section><h3>쉬기 전에 많이 나오는 두 가지 질문</h3>
   <div class="d1-outcomes"><div><h4>세 명인데 픽업은 왜 한 줄인가요?</h4><p>한 차량으로 세 분을 함께 모시는 요청이라 업체에 확인할 답도 한 건입니다. 숙소 입실은 별도의 답이 필요해서 따로 적습니다.</p></div>
    <div><h4>22일이 지났는데 왜 진행인가요?</h4><p>22일은 답을 받기로 한 날입니다. 기한이 지나도 완료로 바뀌지 않습니다. 먼저 회신이 왔는지 확인합니다.</p></div></div>
    ${note('더 궁금한 점이 있다면','세 줄 중 헷갈리는 제목이나 상태부터 함께 살펴봅니다. 휴식 후에는 이 표가 만들어진 과정을 봅니다.')}</section>`)
 }
 function tour(t){
  return screenPair(t.photoFigure,[
   ['sp-site','어디에 둘까요?','SharePoint의 팀 사이트에 들어가면 ‘사이트 콘텐츠’에서 문서와 목록을 찾을 수 있습니다. 사이트에 따라 보이거나 만들 수 있는 자료가 다릅니다.'],
   ['lists-name','표 전체에 이름을 붙입니다','새 목록에서 이름을 ‘업무요청_03’으로 정하는 화면입니다. 03은 예시 자리 번호입니다. 요청이 늘어도 목록은 그대로 둡니다.'],
   ['lists-status','상태 열을 하나 만듭니다','상태를 적을 자리를 만듭니다. ‘접수·진행·완료’ 중 하나만 고르면 ‘처리 중’과 ‘진행중’이 뒤섞이지 않습니다. 이 대장은 새 항목에 ‘접수’가 먼저 보이게 설정했습니다.'],
   ['lists-empty','새 요청은 ‘신규’에서 받습니다','표 왼쪽 위의 ‘신규’는 요청 한 줄을 더합니다. ‘열 추가’는 모든 줄에 공통으로 쓸 칸을 만듭니다. 잠시 후에는 가상 대장에서 ‘+ 신규’만 사용합니다.']
  ])
 }
 function practice(s,t){
  return box(`<section><h3>저장했을 때 보일 모습</h3><div class="d1-sample"><div><span>제목</span><strong>공항 픽업 차량 변경</strong></div><div><span>상태</span><b>접수</b></div></div>
  <p>도착 변경을 처음 전달받은 때입니다. ‘진행’은 업체에 변경을 문의한 다음 시점의 예시입니다.</p></section>`)+t.tryIt(s)+box(`<section>
    <h3>첫 요청을 다시 열어 봤다면 실습 완료</h3>
    <p>‘실습 마치기’를 눌러 교재로 돌아오세요. 회사에 전송되는 내용은 없습니다. 실습 창을 닫아도 같은 탭에서는 남아 있지만 새로고침하면 연습값이 사라집니다.</p>
    ${note('한 번 더 해 보고 싶다면','선택으로 ‘+ 신규’에서 ‘숙소 늦은 입실 확인’을 접수할 수 있습니다. 한 건만 남긴 분도 여기서 쉬시면 됩니다.')}</section>`)
 }
 function filter(t){
  return box(`<section><h3>픽업 한 건에 두 가지 정보 더 읽기</h3><div class="d1-outcomes">
   <div><h4>담당자 · 본인</h4><p>누가 차량 업체의 회신을 확인할지 정합니다. 담당자 칸에 이름을 넣어도 그 사람에게 대장 접근 권한이 저절로 생기지는 않습니다.</p></div>
   <div><h4>마감일 · 12월 22일</h4><p>배차 답을 받기로 한 날입니다. 실제 비행기 도착일은 23일입니다. 사람과 날짜를 각각 전용 열에 넣으면 나중에 골라 보기 쉽습니다.</p></div></div></section>
   <section><h3>지금 확인할 두 줄만 남기면</h3>
   ${trio([['rows','전체 3건','픽업 · 숙소 · 동문','픽업은 진행, 숙소는 접수, 동문 안내는 완료입니다.'],['calendar','필터 적용 · 2건','픽업 · 숙소','접수와 진행만 보이도록 고릅니다. 완료된 동문 안내가 화면에서 잠시 사라집니다.'],['confirm','필터 해제 · 3건','동문 안내가 다시 보임','필터는 화면에서 줄을 가립니다. 항목을 삭제하거나 상태를 바꾸지 않습니다.']])}</section>`)
   +screenPair(t.photoFigure,[['lists-filtered','필터를 적용한 모습','‘공항 픽업 차량 변경’과 ‘숙소 늦은 입실 확인’만 남았습니다. 촬영한 예시에서는 담당자 칸을 비워 두었습니다.'],['lists-three','필터를 지운 모습','완료된 동문 안내가 다시 보입니다. 3회차에는 조건을 직접 바꾸고 자주 쓰는 화면을 ‘보기’라는 이름으로 저장합니다.']])
 }
 function end(){
  return box(`<section><h3>세 번의 수업에서 대장이 자라는 과정</h3>
   ${trio([
    ['confirm','1회차 · 오늘','내가 접수한 한 건','제목과 상태가 있는 가상 대장에 픽업을 접수했습니다. 숙소 한 건은 선택입니다.'],
    ['rows','2회차 · 대장 실습','준비된 3건에서 8건으로','제목·상태·담당자·마감일이 채워진 예시를 받습니다. 구분·긴급도·처리메모를 추가하고 새 요청 다섯 건을 정리합니다.'],
    ['calendar','3회차 · 조회 실습','같은 8건에서 원하는 줄만','담당자·상태·기한으로 걸러 봅니다. 내 미완료, 긴급 미완료, 기한 초과 미완료를 각각 저장합니다.']
   ])}
   ${note('일정이 바뀌면','12월 30일 수업을 1월 20일로 옮기는 경우에도 1월 13일에는 여덟 건짜리 예시로 3회차를 진행합니다.')}</section>`)
 }
 window.firstDayBody=(s,t)=>{
  switch(s.id){
   case 'opening':return openDay()
   case 'cloud':return cloud()
   case 'office':return apps()
   case 'files':return sharing()
   case 'case':return handover()
   case 'compare':return choice()
   case 'read':return readLedger(t)
   case 'tour':return tour(t)
   case 'practice':return practice(s,t)
   case 'observe':return filter(t)
   case 'catchup':return t.tryIt(s)+box(note('질문할 때','저장 전인지 저장 후인지, 화면에 어떤 제목이 보이는지만 말씀해 주세요. 실제 고객 정보는 쓰지 않습니다.'))
   case 'close':return end()
   default:throw new Error('Unknown first-day section '+s.id)
  }
 }
})()
