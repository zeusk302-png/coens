// The reference pages follow the timed lesson. All details are readable without opening a dialog.
(() => {
  'use strict'
  const apps = [
    {
      key:'outlook', name:'Outlook', ko:'아웃룩', verb:'메일과 일정', color:'#1765ac', shot:['apps',3],
      goal:'언제, 누구에게서 온 소식일까요?',
      what:'받은 편지함에서 도착 변경 메일을 찾고 달력에서 약속과 회의 시간을 확인합니다.',
      process:['메일 받기','제목·시간 대조','답장 또는 일정'],
      scene:'“23일 20시 김해공항 도착” 메일을 엽니다. 차량을 바꿀 수 있는지 22일까지 답을 받아야 합니다.',
      limit:'메일에 읽음 표시가 있어도 배차가 확정된 것은 아닙니다. 업체 회신과 대장의 상태를 따로 확인합니다.',
      pair:'빠른 팀 공지는 Teams에서, 원래 요청의 내용과 발신자는 메일에서 찾습니다.'
    },
    {
      key:'teams', name:'Teams', ko:'팀즈', verb:'대화와 회의', color:'#5350a3', shot:['teams-channel',1],
      goal:'이 소식을 누가 함께 봐야 할까요?',
      what:'정해진 사람과 채팅하고, 팀이라는 모임 안에서 주제별 대화 공간인 채널을 열어 공지·답글·자료를 함께 봅니다. 모임에서는 영상과 화면을 공유할 수 있습니다.',
      process:['대상 고르기','대화·공지','회신 확인'],
      scene:'공항 도착 변경은 교육용 팀 채널에서 함께 봅니다. 객실 담당 한 명에게만 물을 일은 그 사람과의 채팅을 고릅니다.',
      limit:'채널에 알렸어도 모두 읽었다고 단정할 수 없습니다. 별도 설정 없이 대장 값이 바뀌지도 않습니다.',
      pair:'대화는 Teams에, 한 건의 현재 상태와 담당자는 Lists에 남깁니다.'
    },
    {
      key:'onedrive', name:'OneDrive', ko:'원드라이브', verb:'내 업무 파일', color:'#076ca5', shot:['apps',4],
      goal:'내가 작성 중인 파일은 어디에 둘까요?',
      what:'회사 계정으로 내 업무 파일을 온라인에 저장합니다. 필요한 사람에게 보기 또는 편집 권한을 정해 링크를 공유할 수 있습니다.',
      process:['초안 저장','공유 대상 확인','같은 파일 열기'],
      scene:'내가 고치는 첫 출근 안내문 초안을 둡니다. Teams 개인 채팅에 PC 파일을 새로 첨부하면 올린 사람의 회사 OneDrive에 저장됩니다.',
      limit:'공유 대상을 잘못 고르면 원치 않는 사람이 파일을 볼 수 있습니다. 회사 계정의 파일에는 회사 관리 정책이 적용됩니다.',
      pair:'개인이 작업하는 초안은 OneDrive, 팀이 계속 관리할 최종 자료는 SharePoint에 둘 수 있습니다.'
    },
    {
      key:'sharepoint', name:'SharePoint', ko:'셰어포인트', verb:'팀 자료 보관', color:'#087568', shot:['sp-site',0],
      goal:'교대해도 동료가 찾아야 하는 원본은 어디에 있을까요?',
      what:'팀이 함께 쓰는 웹 공간을 사이트라고 합니다. 사이트의 문서 보관함에 파일을 두고 업무 대장도 함께 관리할 수 있습니다.',
      process:['팀 사이트','문서·목록','권한 있는 동료'],
      scene:'Teams 채널에 새로 올린 동문 안내문은 그 채널에 연결된 SharePoint에 저장됩니다. 같은 팀의 요청 대장도 교육 사이트에서 찾습니다.',
      limit:'주소를 알아도 접근 권한이 필요합니다. 읽을 수 있어도 편집이 제한될 수 있습니다.',
      pair:'SharePoint는 함께 쓰는 장소이고, Lists는 그 안의 요청을 표로 정리하는 도구입니다.'
    },
    {
      key:'lists', name:'Lists', ko:'리스트', verb:'업무 대장', color:'#a03972', shot:['lists-three',0],
      goal:'한 건의 담당자와 현재 상태를 어떻게 찾을까요?',
      what:'목록은 여러 요청을 모은 표입니다. 가로 한 줄은 요청 한 건, 세로 한 칸씩 이어진 열은 제목·상태·담당자처럼 공통으로 묻는 정보입니다.',
      process:['요청 한 줄','상태 수정','남은 일 보기'],
      scene:'픽업은 진행, 숙소는 접수, 동문 안내는 완료입니다. 완료를 가리면 두 건만 보이고 가리기를 풀면 세 건이 다시 보입니다.',
      limit:'담당자를 지정해도 목록 권한이 자동으로 생기지 않습니다. 상태를 완료로 바꾸기 전에 실제 회신을 확인합니다.',
      pair:'업무별 진행 상황을 찾을 때는 Lists, 운임을 계산하거나 합계를 낼 때는 Excel이 편리합니다.'
    },
    {
      key:'flow', name:'Power Automate', ko:'파워 오토메이트', verb:'반복 작업', color:'#235bb6', shot:['flow-branch',0],
      goal:'어떤 일이 생기면 무엇을 반복할까요?',
      what:'자동으로 진행할 순서를 흐름이라고 합니다. 무엇이 시작시키는지, 어떤 조건을 살필지, 맞으면 무엇을 할지를 정합니다.',
      process:['새 요청 저장','긴급인가요?','맞으면 문구 작성'],
      scene:'새 요청이 긴급이면 “긴급 확인 | 공항 픽업 차량 변경”을 만듭니다. 일반 요청은 문구 만드는 단계만 건너뜁니다.',
      limit:'회사 정책과 사용권, 연결 계정의 권한에 따라 가능한 작업이 다릅니다. 흐름 성공만으로 배차가 확정되지는 않습니다.',
      pair:'Lists는 값을 저장합니다. Power Automate는 연결한 뒤 설정한 조건대로 움직입니다.'
    }
  ]
  const paths = {
    outlook:'M3 5h18v14H3z M3 6l9 7 9-7',
    teams:'M3 4h13v11H9l-4 4v-4H3z M19 9h2v11l-3-2h-6',
    onedrive:'M5 19a4 4 0 0 1-.5-8A7 7 0 0 1 18 9a5 5 0 0 1 0 10H5z M5 11q3-3 8 0l4-2',
    sharepoint:'M2 6h8l2 3h10v10H2z M2 10h20 M6 14h6',
    lists:'M3 4h18v16H3z M3 9h18 M3 14h18 M9 4v16',
    flow:'M3 3h6v5H3z M15 16h6v5h-6z M3 16h6v5H3z M6 8v8 M6 12h12v4',
    arrow:'M4 12h16 M14 6l6 6-6 6',close:'M6 6l12 12 M6 18L18 6'
  }
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
  const more = [
    ['Word','워드','안내문 작성','첫 출근 공지를 쓰고 동료가 남긴 수정 의견을 검토합니다.','팀이 볼 최종본은 함께 접근할 수 있는 곳에 둡니다.'],
    ['Excel','엑셀','표와 계산','차량 수와 단가를 곱해 예상 운임을 계산하고 항목별 합계를 냅니다.','담당자와 상태를 같은 규칙으로 매일 관리할 때는 Lists도 살펴봅니다.'],
    ['PowerPoint','파워포인트','발표 자료','집결 장소와 이동 순서를 그림과 글로 한 장씩 보여 줍니다.','발표용 사본에 넣은 숫자는 원본과 다를 수 있습니다.'],
    ['OneNote','원노트','회의 필기','회의에서 나온 질문과 결정 사항을 전자 필기장에 주제별로 모읍니다.','남은 요청은 담당자와 기한까지 대장에 따로 적습니다.'],
    ['Forms','폼즈','응답 수집','이동 지원이 필요한지 설문을 만들고 응답을 모아 봅니다.','Microsoft Lists의 한 건 입력 양식과 별도 앱입니다. 응답을 대장으로 옮기는 방법을 따로 정합니다.'],
    ['Planner','플래너','팀 할 일','‘차량 검토’, ‘조끼 수량 대조’를 작업 카드로 만들고 담당과 기한을 둡니다.','담당자를 바꿀 때 프로젝트나 대장에 있는 같은 업무도 확인합니다.'],
    ['To Do','투 두','내 할 일','오늘 잊지 말아야 할 회신 확인을 내 할 일 목록에 추가합니다.','내가 체크한 일이 팀 대장의 상태에도 반영되는지는 따로 확인합니다.'],
    ['Whiteboard','화이트보드','함께 그리기','집결지에서 탑승 지점까지 경로를 함께 그려 봅니다.','협의할 때 쓰는 그림입니다. 확정 장소는 승인된 안내문에서 확인합니다.'],
    ['Loop','루프','공동 메모','공유한 표와 체크리스트를 함께 고치며 회의 안건을 정리합니다.','공유 범위와 연결된 원본이 어디인지 먼저 확인합니다.'],
    ['Power Apps','파워 앱스','입력 화면 제작','현장 직원이 필요한 칸만 볼 수 있는 업무용 입력 화면을 설계합니다.','연결할 데이터의 권한과 사용할 수 있는 기능을 확인해야 합니다.'],
    ['Power BI','파워 비아이','현황 분석','월별 숙소 요청 수와 처리 현황을 그래프와 보고서로 비교합니다.','자료가 마지막으로 갱신된 시각과 보고서 열람 조건을 확인합니다.'],
    ['Copilot','코파일럿','초안과 요약','허용된 범위에서 가상의 공지문을 요약하거나 표현을 다듬습니다.','사용 가능 여부를 먼저 확인합니다. 실제 고객 정보를 넣지 않고 결과의 날짜와 숫자를 사람이 대조합니다.']
  ]
  const introSteps=parts=>`<div class="fdi-path">${parts.map(t=>`<span>${t}</span>`).join(icon('arrow'))}</div>`
  const introShots=[
    ['apps',319,365,'회사 앱 메뉴에서 오른쪽 첫 줄의 Outlook','화면 왼쪽 위 점 아홉 개를 누르면 앱 메뉴가 열립니다. 사진 오른쪽 첫 줄의 Outlook이 메일 입구입니다. 보이는 순서는 계정마다 다릅니다.'],
    ['teams-channel',435,171,'일반 채널의 게시물과 공유, 탭 추가','상단의 ‘일반’이 채널 이름입니다. 밑줄 친 ‘게시물’은 대화, ‘공유’는 파일과 링크를 보는 탭입니다. 이 줄의 ＋는 채널에 도구를 더하는 자리입니다.'],
    ['apps',319,365,'회사 앱 메뉴에서 왼쪽 둘째 줄의 OneDrive','앱 메뉴 왼쪽 둘째 줄의 구름이 OneDrive입니다. 채팅에서 보낸 파일을 다시 찾을 때는 누가 올렸는지도 확인합니다.'],
    ['sp-site',560,315,'SharePoint 사이트 콘텐츠와 문서','왼쪽의 ‘사이트 콘텐츠’가 현재 위치입니다. 오른쪽 ‘콘텐츠’에 문서 보관함과 대장이 모입니다. 팀과 사이트 이름부터 확인하세요.'],
    ['lists-three',862,277,'업무요청_03에 등록된 세 건과 각각의 상태','‘제목’ 아래 세 건, ‘상태’ 아래 진행·접수·완료가 보입니다. 촬영본의 담당자 칸은 개인정보 보호를 위해 비웠습니다. 실제 교육 대장에서는 허용된 연습 계정만 사용합니다.'],
    ['flow-true',600,485,'조건의 True 쪽에만 작성 작업이 들어 있는 편집 화면','왼쪽 True(트루)는 조건이 맞을 때, 오른쪽 False(폴스)는 맞지 않을 때입니다. 왼쪽에만 ‘작성’이 있습니다. 맨 위 ‘잘못된 매개 변수’는 연결 설정 전 촬영한 편집 화면의 경고입니다. 실행 결과는 가상 사례로 살펴봅니다.']
  ]
  function firstRoles(){
    return `<section class="fdi-unit">
      <h3>여섯 앱에서 자주 쓰는 기능을 찾아봅시다</h3>
      <p>실제 화면에서 위치를 먼저 찾고, 아래의 작은 그림으로 기능을 쓰면 어떤 결과가 남는지 살펴보세요. 사진 속 버튼을 눌러도 회사 자료는 바뀌지 않습니다.</p>
      ${apps.map((a,i)=>{
        const [key,w,h,alt,caption]=introShots[i]
        return `<div class="fdi-app fdi-${a.key}" id="eco-${a.key}" tabindex="-1" style="--fd-color:${a.color}">
          <h4><span class="fdi-symbol">${icon(a.key)}</span><b>${a.name}</b><span>${a.ko}</span><strong>${a.verb}</strong></h4>
          <div class="fdi-layout">
            <div class="fdi-explain">
              <p>${a.what}</p>
              ${introSteps(a.process)}
              <dl>${[['업무 예시',a.scene],['한계',a.limit],['구별하기',a.pair]].map(([title,text])=>`<div><dt>${title}</dt><dd>${text}</dd></div>`).join('')}</dl>
            </div>
            <figure><div class="fdi-image"><img decoding="async" width="${w}" height="${h}" src="assets/classroom/${key}.jpg" alt="${alt}"></div>
              <figcaption><b>실제 화면</b>　${caption}</figcaption></figure>
          </div>
          ${window.ecoFeatures(a.key)}
        </div>`
      }).join('')}
    </section>`
  }
  function firstExtras(){
    const groups=[
      ['회의에서 나온 이야기를 모을 때',[3,7,8]],
      ['누가 무엇을 할지 나눌 때',[4,5,6]],
      ['입력 화면과 보고 자료를 만들 때',[9,10,11]]
    ]
    return `<section class="fdi-unit em-catalog" id="eco-other" tabindex="-1">
      <h3>다른 도구는 언제 꺼내 쓸까요?</h3>
      <p>담당자와 기한은 Lists에 남겨 두고, 필요한 작업에 따라 다른 앱을 함께 씁니다. 회사의 사용권과 설정에 따라 표시되는 앱은 다를 수 있습니다.</p>
      ${groups.map(([label,rows])=>`<h4 class="em-extra">${label}</h4><div class="fdi-more">${rows.map(index=>{
        const [name,ko,purpose,ex,limit]=more[index]
        return `<div><h4>${name} <span>${ko}</span></h4><p><b>${purpose}</b>　${ex}</p><p>${limit}</p></div>`
      }).join('')}</div>`).join('')}
    </section>`
  }
  window.firstDayLibrary=readScene=>`<aside class="d1-library" id="eco-apps" tabindex="-1" aria-label="수업 후 참고 자료">
   <h2>수업 후 찾아보는 앱별 기능</h2>
   <p>120분 수업은 여기까지입니다. 아래 화면과 추가 사례는 복습할 때 필요한 부분만 찾아보세요.</p>
   <nav class="d1-index" aria-label="앱별 참고 자료">${apps.map(a=>`<a href="#1/2/${a.key}">${a.name}</a>`).join('')}<a href="#1/2/documents">Word·Excel·PowerPoint</a><a href="#1/2/other">그 밖의 앱</a><a href="#1/2/examples">업무 예시</a><a href="#1">수업 맨 위로</a></nav>
   <div class="fdi em-reading">${firstRoles()}<div id="eco-documents" tabindex="-1">${window.ecoOffice()}</div>${firstExtras()}</div>
   <div id="eco-examples" tabindex="-1"><h2>업무 예시 네 가지</h2>${[0,1,2,3].map(k=>readScene(1,k)).join('')}</div>
   <div class="groupBtn"><a class="quiet" href="#1">첫 화면으로</a><a class="primary" href="#2">2회차로 이동</a></div>
  </aside>`
})()
