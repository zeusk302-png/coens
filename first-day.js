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
  return box(`<figure class="d1-mail"><div class="d1-stamp">${icon('mail')}<span>받은 편지함</span><time>12월 22일 오후 3시 10분</time></div>
   <div class="d1-letter"><div><h3>내일 공항 픽업 시간을 바꿔 주세요</h3>
   <p>해외 기술자 세 분의 김해공항 도착이 늦어졌습니다. 기존 차량으로 세 분과 짐을 실을 수 있는지, 어디서 만날지 오늘 중으로 알려 주세요.</p></div>
   <div class="d1-flight"><span>12월 23일 김해공항 도착</span><div><s>18:00</s>${icon('plane')}<b>20:00</b></div></div></div>
   <figcaption>수업용 메일입니다. 도착 예정 시각은 20시로 바뀌었습니다. 차량을 언제 어디서 탈 수 있는지는 아직 답을 받지 못했습니다.</figcaption></figure>
   <section><h3>팀에서 쓰는 업무 대장이란?</h3>
   <p>요청이 들어올 때마다 <b>무슨 일인지, 누가 맡았는지, 어디까지 했는지</b>를 한 줄씩 적어 두는 표입니다. ‘공항 픽업 차량 변경’을 받으면 <b>접수</b>, 업체에 문의하고 답을 기다리면 <b>진행</b>, 필요한 답을 모두 확인하면 <b>완료</b>로 적겠습니다. 오늘 직접 해 볼 일은 첫 단계인 접수입니다.</p>
   ${trio([
    ['rows','1~3회 · Lists','요청을 한 줄씩 기록','첫날에는 한 건만 접수합니다. 두 번째 날에는 여덟 건을 분류하고, 세 번째 날에는 필요한 줄만 찾아봅니다.'],
    ['chat','4~6회 · Teams','같은 기록을 보며 협업','대화와 공지를 구분하고 채널에서 원래 대장을 엽니다. 숙소 요청을 야간 담당자에게 넘깁니다.'],
    ['auto','7~9회 · Power Automate','반복할 일 정하기','긴급한 요청이 들어오면 확인 문구를 만드는 흐름을 설계하고, 실행 결과와 실제 업무 결과를 대조합니다.']
   ])}</section>`)
 }
 const option=(id,title,body)=>`<details class="d1-option" id="eco-${id}"><summary>${title} · 더 보기</summary><div class="d1-extra">${body}</div></details>`
 function cloud(){
  return box(`<div id="cloudModel">${window.cloudModelHTML()}</div>
   <section><h3>메일을 열 때 Azure도 함께 열어야 할까요?</h3>
   <p>인터넷으로 프로그램이나 저장 공간을 이용하는 방식을 <b>클라우드</b>라고 합니다. 직원이 회사 메일을 읽는 일과 IT팀이 배차 사이트를 만드는 일 모두 클라우드를 이용할 수 있습니다.</p>
   <div class="d1-sides"><article><h4>직원이 쓰는 Microsoft 365</h4>
    <p>Outlook에서 메일을 읽고 Teams에서 동료와 상의합니다. 회사에서 제공하는 앱을 열면 됩니다. 직원이 따로 Azure에 가입할 필요는 없습니다.</p></article>
    <article><h4>IT팀이 이용할 수 있는 Azure</h4>
    <p>회사 전용 배차 조회 사이트가 필요하다면 Azure(애저)에서 사이트를 운영하고 차량 정보를 보관할 수 있습니다. 어떤 기능을 만들고 누가 쓸지 따로 정합니다.</p></article></div>
   ${note('두 서비스의 접점','Microsoft 365는 Microsoft Entra ID(엔트라 아이디)로 회사 계정을 확인합니다. IT팀이 배차 사이트에도 같은 로그인 방식을 연결할 수 있습니다. 로그인을 연결해도 메일과 배차 정보는 따로 관리됩니다.')}</section>
   ${anchor('account',window.ecoReading.credentials())}
   <section><h3>동료는 고치는데 내 화면에는 ‘읽기 전용’만 보입니다</h3>
   <p>대장이 열렸다면 우선 오른쪽 위 계정이 맞는지 확인합니다. 동료와 같은 주소를 열었는지도 봅니다. 둘 다 맞다면 대장 관리자에게 “이 목록은 볼 수 있는데 수정이 안 됩니다. 편집 권한을 확인해 주시겠어요?”라고 요청합니다.</p>
   <p>앱을 바꿔도 로그인 상태가 유효하면 암호를 다시 묻지 않을 수 있습니다. 회사 정책에 따라 추가 본인 확인이 필요할 수도 있습니다.</p></section>
   ${option('bridge','회사 계정으로 사내 사이트에 로그인하는 원리',bridge())}`)
 }
 function bridge(){
  return `<section><h3>로그인과 자료 조회는 각각 어떻게 작동할까요?</h3>
   <p>한 번 본인을 확인하고 그 로그인 상태로 여러 앱을 쓰는 방식을 <b>SSO</b>라고 합니다. 직원 계정과 그룹을 관리하는 회사별 공간을 <b>테넌트</b>라고 합니다. 예를 들어 이 조직의 회사 계정으로 사내 배차 사이트에도 로그인하도록 IT팀이 설정했다고 가정합니다. 화면을 열 수 있는지와 어떤 자료를 읽을 수 있는지는 따로 확인합니다.</p>
   <figure class="d1-bridge">
    <div class="d1-site"><div>${icon('screen')}<div><b>사내 배차 조회</b><span>Azure에 만든 가상 사이트</span></div></div>
    <div class="d1-ticket"><span>김해공항 도착 안내</span><strong>12월 23일　20시 도착</strong><span>배차 상태　<b>회신 대기</b></span></div></div>
    <div class="d1-branches">
     <div><div><b>누구인지 확인</b><span>회사 계정으로 로그인</span></div><div>${icon('id')}<div><strong>Microsoft Entra ID</strong><p>회사에 등록된 사용자인지 확인합니다.</p></div></div></div>
     <div><div><b>기록을 따로 요청</b><span>Microsoft Graph로 조회</span></div><div>${icon('rows')}<div><strong>팀의 요청 대장</strong><p>허용된 요청이라면 픽업 기록을 읽습니다.</p></div></div></div>
    </div>
   </figure>
   <div class="d1-outcomes"><div><h4>회사 로그인만 연결했다면</h4><p>사이트에서 로그인한 사용자를 알아볼 수 있습니다. Outlook 메일이나 팀의 대장은 저절로 나타나지 않습니다.</p></div><div><h4>조회 기능과 권한도 갖췄다면</h4><p>사이트가 Microsoft 365에 자료를 요청할 때 쓰는 통로 중 하나가 Microsoft Graph(그래프)입니다. IT팀이 이 기능을 연결하고 적절한 권한을 설정하면 대장의 내용을 불러올 수 있습니다.</p></div></div>
   ${note('여기서도 구별할 점','‘회신 대기’는 대장의 ‘진행’ 상태를 배차 사이트에서 풀어 쓴 표현입니다. 실제 차량 예약이 확정됐는지는 차량 업체의 답을 확인해야 합니다.')}</section>`
 }
 function apps(){
  const {roles,firstExtras}=window.firstAppGuide
  return box(`${window.ecoReading.overview()}
   ${anchor('apps',`<section><h3>다음 근무자가 출근하면 어디에서 확인할까요?</h3>
   <p>같은 요청을 다뤄도 다시 찾을 내용에 따라 여는 앱이 달라집니다.</p>
   <dl class="d1-lookup">
    <div><dt>누가 언제 요청했지?</dt><dd><b>Outlook · 아웃룩</b> 받은 편지함에서 ‘김해공항’을 검색해 보낸 사람과 도착 시각을 확인합니다. 답을 기다리는 메일은 깃발로 표시할 수 있습니다.</dd></div>
    <div><dt>동료에게 어디까지 알렸지?</dt><dd><b>Teams · 팀즈</b> 한두 명과는 채팅하고, 팀원들이 함께 볼 소식은 주제별 대화 공간인 채널에 남깁니다. 같은 글 아래 회신을 달면 전후 대화를 함께 읽을 수 있습니다.</dd></div>
    <div><dt>지금 차량은 누가 확인하지?</dt><dd><b>Lists · 리스트</b> 요청을 모은 표를 ‘목록’이라고 합니다. 제목으로 한 건을 찾고 담당자와 상태를 봅니다. 채널에서 “제가 할게요”라고 답했다면 대장의 담당자도 확인합니다.</dd></div>
   </dl>${roles('outlook','teams','lists')}</section>`)}
   ${anchor('connect',`<section><h3>초안은 내 공간에, 함께 관리할 자료는 팀 공간에</h3>
    <div class="d1-sides"><article><h4>OneDrive · 원드라이브</h4><p>내 회사 계정으로 쓰는 파일 보관 공간입니다. 내가 고치는 안내문 초안을 저장해 두고 필요한 동료에게만 공유할 수 있습니다.</p></article>
    <article><h4>SharePoint · 셰어포인트</h4><p>팀이 자료를 함께 쓰는 웹 공간을 ‘사이트’라고 합니다. 문서 보관함에는 안내문 파일을, 목록에는 픽업 요청을 둡니다. 동료도 권한이 있으면 같은 자료를 엽니다.</p></article></div>
    ${roles('onedrive','sharepoint')}</section>`)}
   ${option('storage','메일과 문서를 보관하는 서비스 비교',window.ecoReading.connections())}
   ${anchor('office',window.ecoOffice(true))}
   ${option('documents','Word에서 표 넣기, Excel로 건수 세기, PowerPoint로 발표하기',officeCommands())}
   <section><h3>다른 앱 이름이 보이면</h3><p>같은 질문을 여러 명에게 보낼 때는 <b>Forms</b>로 답을 모읍니다. 팀의 할 일은 <b>Planner</b>에 나눠 맡기고, 내가 챙길 일은 <b>To Do</b>에서 확인할 수 있습니다. 누가 차량을 맡았는지 교대자가 확인할 곳은 여전히 팀 대장입니다.</p></section>
   ${option('toolbox','설문, 회의 기록, 할 일 관리와 Copilot',`<div id="eco-other" tabindex="-1">${firstExtras()}</div>`)}`)
 }
 function officeCommands(){
  return `<dl class="d1-lookup">
   <div><dt>Word · 안내문</dt><dd>‘홈’의 ‘스타일’에서 제목을 정합니다. ‘삽입 → 표’로 가로 두 칸, 세로 두 칸을 만들어 출발 시각과 장소를 적습니다. ‘동문’을 선택하고 ‘검토 → 새 메모’로 확인을 부탁할 수 있습니다.</dd></div>
   <div><dt>Excel · 상태별 건수</dt><dd>B열의 두 번째 칸부터 아홉 번째 칸까지 8건의 상태를 옮깁니다. 빈칸에 <code>=COUNTIF(B2:B9,"접수")</code>를 입력하면 ‘접수’인 칸을 세어 3을 표시합니다. 진행과 완료도 같은 방법으로 세고 결과 표를 선택한 뒤 ‘삽입 → 차트’에서 가로 막대를 고릅니다.</dd></div>
   <div><dt>PowerPoint · 회의 자료</dt><dd>‘홈 → 새 슬라이드’로 한 장을 추가합니다. 제목에는 미완료 6건, 본문에는 먼저 확인할 차량 요청 두 건을 적습니다. ‘슬라이드 쇼 → 처음부터’로 확인하고 Esc로 돌아옵니다.</dd></div>
  </dl>`
 }
 function sharing(){
  return box(`${anchor('files','<div class="ew-time">25–30분　·　원본과 공유 권한</div>'+window.ecoFiles())}
   ${anchor('records',window.ecoReading.recordMap())}
   ${anchor('automate',window.ecoWork.automate())}
   ${window.firstAppGuide.roles('flow')}
   <section><h3>Power Platform은 무엇인가요?</h3><p>회사 업무에 맞는 입력 화면을 만드는 <b>Power Apps</b>, 정해진 일을 실행하는 <b>Power Automate</b>, 여러 건을 모아 보고서를 만드는 <b>Power BI</b> 등이 포함된 도구 모음입니다. 이 과정의 7~9회차에는 Power Automate를 사용합니다.</p>
    ${option('platform','같은 대장을 입력 화면, 자동화, 보고서에 연결한 그림',window.ecoWork.family())}</section>`)
 }
 function handover(){
  return box(`${anchor('summary',window.ecoReading.recap())}
    <section><h3>다음 근무자에게 무엇이 보일까요?</h3>
    <div class="d1-compare">
      <article class="d1-chat"><h4>${icon('chat')}대화에 남은 세 문장</h4><p>“세 분 모두 20시 도착이래요.”</p><p>“차량 변경 요청해 두었습니다.”</p><p>“안내문은 모두 받았대요.”</p><div>‘안내문을 받았다’는 답은 찾았지만 누가 차량 업체에 다시 연락할지는 보이지 않습니다.</div></article>
      <article class="d1-handoff"><h4>${icon('rows')}팀 대장에 구분해 둔 두 건</h4>
       <div><b>공항 픽업 차량 변경</b><strong>진행</strong><p>업체에 변경 요청을 보냈고 아직 배차 회신이 없습니다.</p></div>
       <div><b>첫 출근 집결지 안내 수정</b><strong>완료</strong><p>동문으로 고친 안내문을 세 명 모두 받았습니다.</p></div>
       <p>대장에서는 요청 제목별로 다음에 확인할 일을 찾습니다.</p>
      </article>
    </div></section>
    <section><h3>다음 근무자에게 이렇게 전달합니다</h3><blockquote class="d1-quote">“도착은 오늘 20시로 변경됐습니다. 동문 안내는 세 분 모두 받았고, 픽업 차량은 아직 회신을 기다립니다. 세 분과 짐이 모두 탈 수 있는지, 어디서 만날지 확인 부탁드립니다.”</blockquote>
    <p>20시는 비행기 도착 예정 시각입니다. 차를 타는 시각과 만날 장소는 별도 확인이 필요합니다. 새 회신이 오면 기존 픽업 줄을 고칩니다.</p></section>
    <section><h3>같은 요청에 답장이 두 번 오면</h3>
    <dl class="d1-lookup">
    <div><dt>“차량을 확인 중입니다.”</dt><dd><b>진행</b>을 유지합니다. 다음 담당자가 무엇을 기다리는지 알 수 있도록 ‘3명과 짐 탑승 가능 여부, 만날 장소 회신 대기’라고 남깁니다.</dd></div>
    <div><dt>“세 분과 짐 모두 가능합니다. 1층 3번 출구에서 뵙겠습니다.”</dt><dd>확인할 두 가지 답을 받았습니다. 같은 줄에 답을 기록하고 <b>완료</b>로 바꿉니다. 여기서 완료한 일은 배차 조건 확인입니다. 실제 탑승은 아직 남아 있습니다.</dd></div>
    </dl><p>위 두 문장은 답변에 따라 상태가 어떻게 달라지는지 보여 줍니다. 잠시 뒤에 볼 오전 10시 대장에는 아직 답장이 오지 않았습니다.</p></section>`)
 }
 function choice(){
  return box(`<section><h3>45–50분　차량 단가가 바뀌면 어느 칸이 달라질까요?</h3><p>통행료는 그대로이고 차량 비용만 9만 원에서 10만 원으로 올랐습니다. Excel 표에서 단가를 바꿔 보고 픽업 요청의 상태도 함께 살펴보세요.</p></section>
   <figure class="d1-duo">
    <div><h3>Excel · 비용을 계산할 때</h3><p>수량에 단가를 곱한 뒤 두 항목을 더합니다.</p>
     <div class="d1-grid"><div><span>항목</span><span>수량</span><span>단가</span><span>예상액</span></div>
      <div><span>차량</span><span>1대</span><span data-fare>90,000원</span><b data-fare>90,000원</b></div>
      <div><span>통행료</span><span>2회</span><span>5,000원</span><b>10,000원</b></div></div>
     <div class="d1-sum"><b>예상 합계</b><strong aria-live="polite" data-total>100,000원</strong></div>
     <div class="d1-switch" role="group" aria-label="차량 단가 선택"><button type="button" data-price="90000" aria-pressed="true">차량 9만 원</button><button type="button" data-price="100000" aria-pressed="false">차량 10만 원</button></div>
     <p>차량 한 대의 비용에 통행료 두 번을 더합니다. 단가를 1만 원 올리면 수식으로 연결한 합계도 1만 원 늘어납니다.</p></div>
    <div><h3>Lists · 요청을 추적할 때</h3><p>같은 픽업 요청에서 운임 대신 담당자와 회신 상태를 확인합니다.</p>
     <dl class="d1-fields">${[['제목','공항 픽업 차량 변경'],['상태','진행'],['담당자','본인'],['마감일','12월 22일']].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
     <p>차량 값이 바뀌어도 업체에서 답을 받기 전이면 상태는 ‘진행’입니다. 날짜, 사람, 선택지처럼 각 칸에 입력할 정보의 종류를 정해 둘 수 있습니다.</p></div>
    </figure>
    <section><h3>50–55분　Excel도 함께 편집할 수 있는데 왜 Lists를 쓸까요?</h3>
     <p>팀이 이미 하나의 Excel 파일에서 일한다면 그 파일을 계속 함께 편집할 수 있습니다. 부서마다 ‘처리 중’, ‘진행’, ‘확인 중’을 다르게 적어 교대할 때마다 남은 일을 다시 센다면 입력 방식을 통일할 때입니다.</p>
     <dl class="d1-lookup">
      <div><dt>Excel에서 운임을 다시 계산</dt><dd>이번에는 차량 두 대가 필요하다고 가정합니다. 대당 10만 원이면 차량 비용은 20만 원입니다. 통행료도 두 대분이면 2만 원이어서 합계는 22만 원입니다. 수량과 식을 바꿔 여러 견적을 비교할 때 유용합니다.</dd></div>
      <div><dt>Lists에서 차량 요청을 다시 확인</dt><dd>차가 두 대라도 한 업체에서 한 번에 답을 주면 요청은 한 건으로 관리할 수 있습니다. 제목을 열고 ‘상태’에서 정해 둔 값을 고릅니다. 업체가 둘이고 회신도 따로 온다면 두 건으로 나누면 남은 답을 찾기 쉽습니다.</dd></div>
     </dl>
     <p>Excel에서도 선택 목록을 만들 수 있고 Lists에서도 숫자를 계산할 수 있습니다. 이 수업에서는 <b>운임 계산은 Excel, 현재 담당자와 처리 상태는 Lists</b>로 정해 같은 상태를 두 곳에서 고치는 일을 줄입니다.</p>
     ${note('대장의 숫자를 문서로 옮겼다면','붙여 넣은 숫자는 그 시점의 값입니다. 이후 대장에서 상태를 바꿔도 직접 복사한 보고서의 수치는 그대로이므로 보고 직전에 원본과 대조합니다.')}</section>`)
 }
 function readLedger(t){
  return t.inlineTable(caseRows.slice(0,3))+box(`<section><h3>표에서 사람 수와 날짜를 읽는 법</h3>
   <div class="d1-outcomes"><div><h4>세 명인데 픽업은 왜 한 줄인가요?</h4><p>한 차량으로 세 분을 함께 모시는 요청이라 업체에 확인할 답도 한 건입니다. 숙소 입실은 별도의 답이 필요해서 따로 적습니다.</p></div>
    <div><h4>22일이 지났는데 왜 진행인가요?</h4><p>22일은 답을 받기로 한 날입니다. 기한이 지나도 완료로 바뀌지 않습니다. 먼저 회신이 왔는지 확인합니다.</p></div></div>
    ${note('담당자 칸의 ‘본인’과 ‘짝’은 실습용 표시입니다.','회사 목록의 사람 열에서는 이름을 검색해 실제 계정을 고릅니다. 휴식 후에는 팀이 함께 쓰는 표를 어떻게 준비했는지 봅니다.')}</section>`)
 }
 function tour(t){
  return box(`<section>
   <h3>70–75분　팀에서 쓰는 대장과 내 목록의 차이</h3>
   <div class="d1-sides">
    <article><h4>내 목록에 두면</h4><p>내가 따로 관리할 내용을 정리하기 편합니다. 팀 사이트의 ‘사이트 콘텐츠’에서 찾을 수 없고, 5회차에 쓸 Teams의 기존 목록 탭에는 개인 목록을 추가할 수 없습니다.</p></article>
    <article><h4>교육용 팀 사이트에 두면</h4><p>권한이 있는 동료가 같은 목록을 열어 인계받을 수 있습니다. 5회차에는 이 원본을 Teams 채널에 연결합니다. 탭을 붙여도 새로운 편집 권한은 생기지 않습니다.</p></article>
   </div>
   ${note('Lists 앱부터 열어도 됩니다.','새 목록을 만들 때 저장 위치로 같은 팀 사이트를 고르면 됩니다. 오늘은 저장할 팀을 먼저 확인하려고 SharePoint에서 시작합니다.')}
   <div class="d1-chain" aria-label="팀 사이트와 목록, 항목의 관계"><div>SharePoint 사이트<b>팀이 함께 쓰는 곳</b></div><div>목록 한 개<b>업무요청_03</b></div><div>목록 속 항목 한 개<b>공항 픽업 차량 변경</b></div></div>
   <p>‘03’은 수업용 대장을 구분하는 자리 번호입니다. 사진과 실습창에서 같은 이름을 사용합니다.</p>
  </section>`)+screenPair(t.photoFigure,[
   ['apps','1. 회사 앱 메뉴에서 SharePoint 찾기','회사 계정으로 Microsoft 365를 열고 왼쪽 위 점 아홉 개를 누릅니다. 이 사진에서는 오른쪽 아래에서 두 번째가 SharePoint입니다. 들어가면 교육 담당자가 안내한 팀 사이트를 엽니다. 팀 사이트 링크를 받았다면 그 주소로 바로 들어가도 됩니다.'],
   ['sp-site','2. 같은 대장이 이미 있는지 확인하기','팀 사이트의 ‘사이트 콘텐츠’를 고릅니다. 왼쪽에 안 보이면 오른쪽 위 설정(톱니바퀴)에서도 찾을 수 있습니다. 오른쪽에 업무요청_03이 있으면 그 이름을 눌러 엽니다. 이미 준비된 대장은 아래 7번처럼 보입니다.'],
])+box(`<section><h3>75–81분　처음 만드는 사람의 화면</h3><p>대장이 이미 있다면 만들기 과정은 건너뜁니다. 아래는 목록을 만들 권한이 있는 담당자가 빈 대장을 준비하는 과정입니다.</p></section>`)+screenPair(t.photoFigure,[
   ['sp-menu','3. 새 대장이 필요할 때만 ‘목록’ 선택하기','사진은 대장을 처음 준비하는 과정입니다. ‘+ 새로 만들기’에서 ‘목록’을 고릅니다. ‘문서 라이브러리’는 파일을 모아 두는 곳입니다. 대장이 안 보이면 새로 만들기 전에 팀 이름과 권한을 확인합니다.'],
   ['lists-start','4. 빈 표에서 시작하기','‘빈 곳에서 만들기’ 아래 맨 왼쪽 ‘목록’을 선택합니다. 화면에 따라 ‘빈 목록’으로 보일 수 있습니다. 아래 ‘기존 목록’은 다른 목록의 구조를 본떠 새 표를 만듭니다. 원래 대장을 찾을 때는 2번으로 돌아갑니다.'],
   ['lists-name','5. 대장 전체에 이름 붙이기','이름에 ‘업무요청_03’을 적고 ‘만들기’를 누르면 빈 대장이 생깁니다. ‘사이트 탐색에 목록 표시’는 왼쪽 메뉴에 바로 가기를 둘지 정합니다. 체크를 풀어도 사이트 콘텐츠에서 찾을 수 있습니다.'],
   ['lists-choice','6. 상태를 기록할 열 추가하기','새 대장에는 ‘제목’ 열이 있습니다. 그 옆의 ‘+ 열 추가’를 누르고 ‘선택 항목 → 다음’을 고릅니다. 누구나 같은 표현으로 처리 상태를 기록할 수 있도록 선택지를 정할 차례입니다.'],
   ['lists-status','상태는 세 가지 중 하나를 고릅니다','열 이름은 ‘상태’, 선택지는 ‘접수·진행·완료’로 적습니다. 새 항목에 처음 보일 값인 ‘기본값’을 ‘접수’로 정하고 아래로 내려 저장합니다. 이 설정은 대장을 만들 때 한 번만 합니다.'],
])+box(`<section><h3>81–85분　기존 대장을 열면 여기서 시작합니다</h3><p>대장 전체를 만드는 일은 끝났습니다. 이제부터는 누군가 요청할 때마다 그 안에 한 줄씩 더합니다.</p></section>`)+screenPair(t.photoFigure,[
   ['lists-empty','7. 준비된 대장에 요청 한 건 넣기','왼쪽 위 빨간 ‘+ 신규’는 가로로 한 줄을 더합니다. 다른 버전에는 ‘새 항목 추가’라고 표시됩니다. 오른쪽 ‘+ 열 추가’는 모든 줄에 공통으로 쓸 칸을 늘립니다. 잠시 후 실습에서는 ‘+ 신규’만 사용합니다.']
  ])
 }
 function practice(s,t){
  return box(`<section><h3>85–87분　사진에서 입력할 두 칸 찾기</h3>
    <p>실제 ‘새 항목’ 화면에서 <b>제목</b>과 <b>상태</b>를 찾습니다. 사진 아래쪽의 담당자 칸은 이번 연습에서는 생략했습니다. 아래 사진은 확대할 수 있고, 입력은 초록색 실습 버튼을 누른 뒤에 합니다.</p>
   </section>`)+screenPair(t.photoFigure,[
   ['lists-first','첫 메일을 받은 순간으로 돌아갑니다','제목은 ‘공항 픽업 차량 변경’, 상태는 ‘접수’입니다. 요청은 받았고 업체에는 아직 문의하기 전입니다. 앞에서 본 ‘진행’은 업체에 문의한 뒤의 상태입니다.']
  ])+box(`<section><h3>87–91분　한 건을 함께 저장합니다</h3><p>연습창에는 빈 대장이 준비돼 있습니다. 예시 제목만 입력할 수 있고, 회사 대장에는 아무것도 전송되지 않습니다.</p></section>`)+t.tryIt(s)+box(`<section>
    <h3>91–95분　방금 입력한 요청을 다시 찾습니다</h3>
    <p>표의 파란 제목을 눌렀을 때 아래처럼 보이면 저장된 것입니다. ‘닫기’를 누르면 표로 돌아옵니다. ‘실습 마치기’로 이 교재에 돌아온 뒤 위 실습 버튼으로 다시 열어 보세요.</p>
    <div class="d1-sample"><div><span>제목</span><strong>공항 픽업 차량 변경</strong></div><div><span>상태</span><b>접수</b></div></div>
    <p>다시 열었을 때 ‘모든 항목 · 1건’이 보이면 같은 제목을 또 입력할 필요가 없습니다.</p>
   </section>
   <section><h3>95–98분　화면이 다를 때 돌아오는 방법</h3>
    <dl class="d1-lookup">
      <div><dt>저장이 안 됩니다</dt><dd>제목이 비어 있거나 연습용 제목과 다르면 ‘예시 제목 넣기’를 누른 다음 ‘저장’을 누릅니다. 회사 Lists에서 제목을 이 문장으로 제한하는 것은 아닙니다.</dd></div>
      <div><dt>숙소를 입력하라고 나옵니다</dt><dd>이미 첫 요청을 저장하고 다시 열었습니다. ‘취소’로 표에 돌아와 픽업 제목을 확인하세요. 취소한 두 번째 줄은 생기지 않습니다.</dd></div>
      <div><dt>열었더니 0건입니다</dt><dd>이 교재는 같은 탭에서 실습창을 닫았다 열면 값이 남습니다. 새 탭을 열거나 교재를 새로고침하면 비어 있습니다. ‘+ 신규’부터 한 건만 다시 저장합니다.</dd></div>
    </dl>
   </section>
   <section><h3>98–100분　다음 담당자에게 한 문장으로 전달합니다</h3>
    <blockquote class="d1-quote">“도착 시각이 20시로 바뀌었다는 요청을 받았습니다. 차량 업체에는 아직 확인하지 않았습니다.”</blockquote>
    <p>업체에 문의한 뒤라면 두 번째 문장은 “배차가 가능한지 답을 기다립니다”로 바뀝니다. 그때 대장에 적을 상태는 ‘진행’입니다.</p>
    ${note('선택 실습','한 건을 다시 찾았다면 오늘 실습은 끝입니다. 먼저 마친 분은 같은 창에서 ‘+ 신규’를 눌러 ‘숙소 늦은 입실 확인’까지 따로 접수할 수 있습니다.')}
   </section>`)
 }
 function filter(t){
  return box(`<section><h3>픽업 한 건에 두 가지 정보 더 읽기</h3><div class="d1-outcomes">
   <div><h4>담당자 · 본인</h4><p>누가 차량 업체의 회신을 확인할지 정합니다. 담당자 칸에 이름을 넣어도 그 사람에게 대장 접근 권한이 저절로 생기지는 않습니다.</p></div>
   <div><h4>마감일 · 12월 22일</h4><p>배차 답을 받기로 한 날입니다. 실제 비행기 도착일은 23일입니다. 사람과 날짜를 각각 전용 열에 넣으면 나중에 골라 보기 쉽습니다.</p></div></div></section>
   <section class="d1-filter"><h3>필터로 남은 일만 보기</h3>
    <p>필터는 조건에 맞는 줄만 화면에 남기는 기능입니다. ‘미완료만’을 눌러 완료된 동문 안내가 가려지는지 봅니다. ‘전체’를 누르면 세 건이 다시 나타납니다.</p>
    <div class="d1-switch" role="group" aria-label="표에서 보여 줄 요청"><button type="button" data-status="all" aria-pressed="true">전체</button><button type="button" data-status="open" aria-pressed="false">미완료만</button></div>
    <p class="d1-count" aria-live="polite">전체 3건 중 3건 표시</p>
    <dl class="d1-lookup">${caseRows.slice(0,3).map(r=>`<div data-state="${r.status}"><dt>${r.title}</dt><dd>${r.status}</dd></div>`).join('')}</dl>
    <p>미완료는 여기서 ‘접수’와 ‘진행’을 합쳐 부르는 말입니다. 사진으로 실제 화면도 비교합니다.</p>
   </section>`)
   +screenPair(t.photoFigure,[['lists-filtered','필터를 적용한 모습','‘공항 픽업 차량 변경’과 ‘숙소 늦은 입실 확인’만 남았습니다. 촬영한 예시에서는 담당자 칸을 비워 두었습니다.'],['lists-three','필터를 지운 모습','완료된 동문 안내가 다시 보입니다. 3회차에는 조건을 직접 바꾸고 자주 쓰는 화면을 ‘보기’라는 이름으로 저장합니다.']])
 }
 function end(){
  return box(`<section><h3>오늘 남긴 기록과 다음 수업 준비</h3>
   ${trio([
    ['confirm','1회차 · 오늘','내가 접수한 한 건','제목과 ‘접수’를 확인했습니다. 이 교재의 입력값은 다음 수업에 넘어가지 않습니다.'],
    ['rows','2회차 · 대장 실습','준비된 3건에서 8건으로','제목·상태·담당자·마감일이 채워진 예시를 받습니다. 구분·긴급도·처리메모를 추가하고 새 요청 다섯 건을 정리합니다.'],
    ['calendar','3회차 · 조회 실습','같은 8건에서 원하는 줄만','담당자·상태·기한으로 걸러 봅니다. 내 미완료, 긴급 미완료, 기한 초과 미완료를 각각 저장합니다.']
   ])}
   ${note('다음 수업은 12월 30일 예정입니다.','12월 30일 수업을 1월 20일로 옮기는 경우에도 1월 13일에는 여덟 건짜리 예시로 3회차를 진행합니다.')}</section>`)
 }
 // These two comparisons never change a saved practice request.
 document.addEventListener('click',event=>{
  const b=event.target.closest('.d1-switch button')
  if(!b)return
  b.parentElement.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)))
  if(b.dataset.price){
   const box=b.closest('.d1-duo'),amount=Number(b.dataset.price),won=n=>n.toLocaleString('ko-KR')+'원'
   box.querySelectorAll('[data-fare]').forEach(el=>el.textContent=won(amount))
   box.querySelector('[data-total]').textContent=won(amount+2*5000)
  }else{
   const box=b.closest('.d1-filter'),rows=[...box.querySelectorAll('[data-state]')]
   rows.forEach(el=>el.hidden=b.dataset.status==='open'&&el.dataset.state==='완료')
   box.querySelector('.d1-count').textContent=`전체 ${rows.length}건 중 ${rows.filter(el=>!el.hidden).length}건 표시`
  }
 })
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
