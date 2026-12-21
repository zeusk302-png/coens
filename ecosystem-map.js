// The first-day map is a worked example. The class never sends mail or writes to a live tenant.
(()=>{
 'use strict'
 const plots={
  mail:'M3 10L16 1L29 10V28H3Z M3 10L16 19L29 10 M3 28L13 17 M29 28L19 17',
  team:'M2 3H23V19H12L6 24V19H2Z M27 10H30V26H26V30L21 26H14 M8 10H16',
  list:'M4 3H28V29H4Z M4 10H28 M11 10V29 M4 19H28 M7 15H8 M7 24H8',
  rule:'M16 2L24 10L16 18L8 10Z M8 10H5V22 M24 10H27V22 M2 22H8V29H2Z M24 22H30V29H24Z',
  cloud:'M10 25H23A7 7 0 1 0 23 11A9 9 0 0 0 6 14A6 6 0 0 0 10 25 M6 14Q9 12 15 16L23 11',
  folder:'M2 7Q2 4 5 4H12L16 8H28Q30 8 30 11V25Q30 28 27 28H5Q2 28 2 25Z M2 13H30 M9 19H18',
  word:'M6 2H20L26 8V30H6Z M20 2V9H26 M11 13H21 M11 18H21 M11 23H18',
  lock:'M8 14V10A8 8 0 0 1 24 10V14 M5 14H27V29H5Z M16 20V23'
 }
 const glyph=(type)=>`<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="${plots[type]}"/></svg>`
 const flow=[
  ['mail','Outlook','변경 메일 읽기','김해공항 도착<br><s>18시</s> → <b>20시</b>','사람이 정리'],
  ['team','Teams','팀에 알릴 말 쓰기','“20시로 변경, <br>배차는 확인 중”','사람이 입력'],
  ['list','Lists','대장에 한 줄 저장','공항 픽업 차량 변경 <br>본인 · <b>진행</b>','설정 시 자동'],
  ['rule','Power Automate','긴급한 건만 문구 작성','“긴급 확인 | <br>공항 픽업 차량 변경”']
 ]
 const jump=(slug,label)=>`<a href="#1/2/${slug}">${label}</a>`
 const destinations=[
  ['10–13분','account','계정과 권한'],['13–15분','connect','앱과 원본'],['15–17분','records','같은 대장'],
  ['17–20분','files','파일의 위치'],['20–23분','office','문서와 그래프'],['23–25분','summary','한 줄로 정리']
 ]
 const heading=(id,html)=>`<div class="em-topic" id="eco-${id}" tabindex="-1">${html}</div>`
 const model=type=>`<span class="em-anchor" data-figure="${type}">${glyph(type)}</span>`
 function overview(){
  return `<section class="em-overview" aria-label="Microsoft 365의 앱과 자료가 연결되는 방식">
   <figure class="em-map" id="ecoMap" aria-label="가상 픽업 요청을 처리하고 안내문을 보관하는 과정">
    <canvas aria-hidden="true"></canvas>
    <ol class="em-route">
     ${flow.map(([type,name,verb,effect,arrow],i)=>`<li class="em-${type}">
     ${model(type)}<div class="em-caption"><strong>${name}</strong><b>${verb}</b><p>${effect}</p></div>
     ${arrow?`<span class="em-arrow ${i===2?'em-auto':''}">${arrow}</span>`:''}</li>`).join('')}
    </ol>
    <div class="em-doc"><div>${model('word')}<div><strong>Word</strong><span>안내문을 씁니다</span></div></div>
     <div>${model('cloud')}<div><strong>OneDrive</strong><span>내 초안을 보관합니다</span></div></div>
     <div>${model('folder')}<div><strong>SharePoint</strong><span>팀의 문서와 대장을 둡니다</span></div></div>
    </div>
   </figure>
   <p class="em-key"><strong>어디까지 자동일까요?</strong> 메일을 읽고 공지 초안을 써도 대장은 비어 있습니다. 사람이 요청을 저장하면 미리 켜 둔 자동화가 긴급도를 확인합니다. 이렇게 정해 둔 작업 순서를 ‘흐름’이라 부릅니다. 여기서는 문구만 만들고 전송하지 않습니다. 긴급도는 2회차에 추가하고 흐름은 7~9회차에 배웁니다.</p>
   <nav class="em-jumps" aria-label="생태계 그림 바로가기">${destinations.map(([time,slug,label])=>jump(slug,`<time>${time}</time>${label}`)).join('')}</nav>
   <p class="em-reference">오늘은 그림을 따라 업무가 어디에 남는지 살펴봅니다. ${jump('apps','앱별 기능과 실제 화면')}은 필요한 기능을 다시 찾을 때 참고하세요.</p>
  </section>`
 }
 function connections(){
  const routes=[
   ['mail','Outlook','도착 변경 메일을 읽습니다','Exchange Online','메일과 일정을 관리하는 회사 사서함'],
   ['word','Word','내 안내문 초안을 고칩니다','OneDrive','내 회사 계정에 저장한 초안 파일'],
   ['team','Teams 채널','공유 탭에서 팀 안내문을 엽니다','SharePoint','팀 사이트의 문서 보관함에 올린 파일'],
   ['list','Lists','픽업 요청의 상태를 바꿉니다','SharePoint','같은 사이트의 업무 대장에 적은 한 줄']
  ]
  return `<section class="em-network">
   <h3>화면을 닫으면 자료는 어디에 남을까요?</h3>
   <p>Word, Excel, PowerPoint 같은 오피스 앱으로 문서를 만듭니다. 회사의 Microsoft 365에서는 메일, 팀 대화, 자료 보관까지 함께 할 수 있습니다. 인터넷을 통해 여는 저장 공간을 클라우드라고 합니다.</p>
   <figure class="em-schema">
    <div class="em-columns"><b>내가 여는 앱</b><b>이 앱에서 하는 일</b><b>자료를 보관하는 곳</b></div>
    ${routes.map(([key,app,verb,where,detail])=>`<div class="em-lane em-${key}"><strong>${glyph(key)}${app}</strong><div><span>${verb}</span></div><div><b>${where}</b><span>${detail}</span></div></div>`).join('')}
    <figcaption><strong>${glyph('rule')}Power Automate</strong><p>이 예시의 자동화는 <b>SharePoint에 있는 목록</b>을 살펴봅니다. 새 줄을 저장하면 그 줄의 긴급도를 읽습니다. 화면을 닫아도 켜 둔 클라우드 흐름은 연결과 권한이 유효하면 작동합니다.</p></figcaption>
   </figure>
   <p><b>파일을 보관할 곳은 사람이 정합니다.</b> 같은 Word로 작성해도 내 초안을 OneDrive에, 팀 안내문을 SharePoint에 저장할 수 있습니다. 문서를 완성했다고 자동으로 팀에 공유되지는 않습니다.</p>
  </section>`
 }
 function recordMap(){
  const doors=[
   ['list','Lists 앱','목록 이름 선택'],
   ['team','Teams 채널','연결한 기존 목록 탭'],
   ['folder','SharePoint 사이트','사이트 콘텐츠에서 선택']
  ]
  return `<section class="em-same">
   <h3>세 곳에서 열어도 대장은 하나입니다</h3>
   <p>교육용 팀 사이트에 만든 <b>업무요청_03</b>을 예로 볼게요. 5회차에는 Teams 채널 위에 이 대장을 여는 버튼인 ‘탭’을 추가합니다. 탭을 추가해도 대장을 읽거나 고칠 권한은 따로 필요합니다.</p>
   <figure class="em-paths">
    <div class="em-doors">${doors.map(([g,name,route])=>`<div class="em-${g}">${glyph(g)}<div><strong>${name}</strong><span>${route}</span></div></div>`).join('')}</div>
    <svg class="em-join" viewBox="0 0 900 64" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="#287972" stroke-width="2.5" stroke-linecap="round"><path d="M150 2V14Q150 26 162 26H738Q750 26 750 14V2 M450 2V58 M442 49L450 58L458 49"/></svg>
    <div class="em-ledger"><div class="em-listhead">${glyph('folder')}<b>SharePoint</b> <span>교육용 팀 사이트</span><span>업무요청_03</span></div>
     <dl>${[['제목','공항 픽업 차량 변경'],['상태','진행'],['담당자','본인'],['마감일','12월 22일']].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </div>
    <figcaption>세 곳에서 보이는 ‘공항 픽업 차량 변경’은 같은 요청 1건입니다.</figcaption>
   </figure>
   <div class="em-observe"><div><h4>Teams에서 고치면</h4><p>편집 권한이 있는 동료가 탭에서 담당자를 ‘짝’으로 바꾸고 저장합니다. Lists에서 같은 항목을 다시 열면 ‘짝’으로 보입니다. 같은 원본을 편집했기 때문입니다.</p></div>
   <div><h4>동료에게 한 줄이 안 보이면</h4><p>먼저 같은 사이트와 목록을 열었는지 봅니다. 그다음 ‘모든 항목’에서 필터를 지우고, 그래도 안 보이면 담당자에게 읽기 권한을 확인합니다.</p></div></div>
   </section>`
 }
 function credentials(lessons){
  const access=[
   ['계정','누구로 들어왔나요?','오른쪽 위 사진이나 이름을 눌러 회사 이름과 로그인 주소를 확인합니다. 개인 계정으로 열렸다면 회사 계정으로 전환합니다.'],
   ['사용권','어떤 앱을 쓸 수 있나요?','회사에서 허용한 앱은 사람마다 다를 수 있습니다. 점 아홉 개를 누르고 앱 이름을 찾습니다. 안 보이면 회사 담당자에게 확인합니다.'],
   ['권한','이 자료를 고칠 수 있나요?','같은 자료를 열어도 한 사람은 읽기만 하고 다른 사람은 편집까지 할 수 있습니다. 주소를 받고도 열리지 않으면 소유자에게 접근을 요청합니다.']
  ]
  return `<section class="em-id">
    <h3>회사 계정으로 들어와도 보이는 자료는 다릅니다</h3>
    <p>앱은 일을 처리하는 프로그램입니다. 오늘은 Chrome 같은 브라우저에서 웹용 앱을 엽니다. PC에 설치한 앱과 메뉴가 조금 다를 수 있습니다. 개인용 Office 구독과 회사에서 제공하는 업무 공간은 별개입니다.</p>
    <div class="em-access">
     <ol>${access.map(([short,q,a],i)=>`<li><h4><span>${short}</span>${q}</h4><p>${a}</p></li>`).join('')}</ol>
     <figure><img src="assets/classroom/apps.jpg" alt="회사 계정에서 연 앱 메뉴의 Outlook, OneDrive, Word, Excel, PowerPoint, Teams, SharePoint" width="319" height="365"><figcaption>실제 앱 메뉴 예시입니다. 앱의 위치와 순서는 다를 수 있습니다.</figcaption></figure>
    </div>
    <div class="em-boundary">${glyph('lock')}<p><b>수업 중에는</b> 가상 실습에 연습값만 씁니다. 실제 회사 교육 사이트에서 저장하면 권한이 있는 동료도 볼 수 있습니다. ${lessons[0][3]}</p></div>
   </section>`
 }
 function recap(){
  return `<section class="em-recap"><h3>12월 23일 아침, 어제 받은 메일을 다시 봅니다</h3>
   <ol>${[['12월 22일 15시 10분','메일을 읽었습니다','23일 도착이 20시로 바뀌었습니다. 세 명과 짐을 태울 차가 필요합니다.'],['12월 22일 15시 30분','차량 변경을 요청했습니다','22일 안에 답을 달라고 업체에 전달했습니다. 대장의 마감일은 22일입니다.'],['12월 23일 10시','기한이 지나도 진행 중입니다','배차 회신을 기다립니다. 차량과 만날 장소가 확인되면 같은 줄에 결과를 적습니다.']].map(([date,t,b])=>`<li><time>${date}</time><h4>${t}</h4><p>${b}</p></li>`).join('')}</ol></section>`
 }
 window.ecoReading={heading,overview,connections,recordMap,credentials,recap}
})()
