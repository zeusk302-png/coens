// A self-contained first-day walkthrough. Buttons only change this dialog's fictional case.
(() => {
  'use strict'
  const pages = ['9회 과정','계정과 화면','핵심 앱 6개','업무 따라 하기','다른 앱','핵심 정리']
  const minutes = ['첫 10분 중 2분','10~12분','12~18분','18~21분','21~23분','23~25분']
  const terms = [
    ['Lists 관리대장 구축','리스트 · 기록하기','lists'],
    ['Lists 심화·Teams 연계','리스트와 팀즈 · 함께 보기','teams'],
    ['업무 프로세스·자동화','파워 오토메이트 · 반복 줄이기','flow']
  ]
  const classes = [
    ['12/23','첫 대장 만들기','비행기 도착 시간이 18시에서 20시로 바뀌었습니다. 픽업·숙소·첫 출근 요청을 한 줄씩 적고 아직 답이 없는 두 건을 찾습니다.'],
    ['12/30','요청 8건 분류하기','기존 세 건을 보완하고 다섯 건을 더합니다. 업무 구분·긴급도·처리메모를 정리해 같은 뜻이 같은 칸에 담기게 합니다.'],
    ['1/13','남은 일 골라 보기','내가 맡은 일, 긴급한 일, 기한을 넘긴 일을 각각 찾습니다. 화면에서 숨겨진 요청이 원본에 남아 있는지도 확인합니다.'],
    ['1/27','채팅과 채널 구분','누구에게 어떤 소식을 알릴지 정합니다. 양식으로 받은 요청이 대장과 달력에서 어떻게 보이는지도 비교합니다.'],
    ['2/3','같은 대장 함께 보기','팀의 대화 공간에 원래 대장을 여는 탭을 둡니다. 비슷한 이름의 사본과 원본을 구별합니다.'],
    ['2/17','야간 담당자에게 인계','숙소 한 건만 옆자리 동료에게 넘깁니다. 읽기·수정 권한과 변경 기록, 알림 규칙, 기본 승인의 차이를 살핍니다.'],
    ['3/3','자동화할 일 정하기','새 요청이 들어왔을 때와 기존 요청을 고쳤을 때를 구분합니다. 같은 공지가 두 번 올라갈 수 있는 이유도 알아봅니다.'],
    ['3/10','조건에 따라 문구 만들기','긴급일 때만 제목을 붙여 문구를 만듭니다. 별도 승인 사례에서는 승인·거부를 원래 요청에 남기는 원리를 익힙니다.'],
    ['3/17','실행 기록 읽고 인계하기','실행 성공과 배차 확정을 구분합니다. 미완료만 정해진 시각에 알려 주는 사례와 자동화가 멈췄을 때 확인할 곳을 찾습니다.']
  ]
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
  const walk = [
    ['도착 변경 메일이 왔습니다','해외 기술자 3명 · 12월 23일 김해공항 도착 18시 → 20시. 22일까지 차량을 바꿀 수 있는지 알려 주세요.','원문을 읽고 변경 시각 찾기','20시는 도착 예정 시각입니다. 회신을 확인할 기한은 그 전날인 22일입니다.'],
    ['동료에게 알릴 내용을 씁니다','교육용 채널에 남길 말입니다. “도착이 20시로 바뀌었습니다. 배차 확정 여부는 확인 중입니다.”','채널 공지 초안 보기','우리 팀에 알릴 문장이 준비됐습니다. 확인표에서 대장 칸을 보세요. 아직 0건입니다.'],
    ['개인 작업용 초안을 만듭니다','‘김해공항_안내문_초안’ 파일의 도착 시각을 20시로 고쳤습니다. 확인 중인 배차와 확정된 시각을 구분합니다.','내 업무 파일에 초안 두기','개인 작업용 초안을 준비했습니다. 동료가 팀 문서 보관함에서 이 파일을 바로 찾을 수 있다고 가정하지 마세요.'],
    ['팀이 볼 최종 안내문을 구분합니다','팀의 ‘이동 지원’ 문서 보관함에서 함께 쓸 파일을 확인합니다. 안내문에는 도착 시각과 배차 확인 중이라는 단서가 있습니다.','팀이 볼 안내문 위치 확인','팀 자료 위치를 확인했습니다. 문서를 정리하는 동안에도 배차 요청은 별도로 기록해야 합니다.'],
    ['확인할 일을 대장에 등록합니다','제목은 공항 픽업 차량 변경, 담당은 본인, 마감은 12월 22일입니다. 2회차에서 배울 긴급도까지 미리 정해 봅니다.','긴급 요청 한 줄 기록하기','차량 변경 한 건을 남겼습니다. 업체가 답하기 전이므로 상태를 진행으로 둡니다.'],
    ['긴급 요청이라면 문구를 만듭니다','미리 규칙을 설정했다고 가정합니다. 새 요청의 긴급도가 긴급이면 문구와 제목을 합칩니다.','이번 요청으로 조건 확인','긴급 확인 | 공항 픽업 차량 변경']
  ]
  const lessons = [
    ['회사 계정으로 시작','이 수업에서 실제 대장을 열 때는 회사가 허용한 계정을 씁니다. 교재의 가상 실습은 로그인 없이 사용할 수 있습니다.','개인용 구독과 회사 업무 공간은 별개입니다. 이메일 주소가 같아 보여도 로그인 종류가 다를 수 있습니다.','프로필에서 회사 이름이 다르면 입력을 멈춥니다. 새 계정이나 평가판을 만들 필요가 없습니다.'],
    ['브라우저에서 열기','브라우저는 웹페이지를 보는 프로그램입니다. Chrome(크롬) 맨 위의 ＋를 한 번 누르면 새 탭이 열립니다.','브라우저 탭 두 개를 교재와 대장으로 씁니다. 8회차에는 흐름 탭도 엽니다. 앱 안의 탭은 해당 앱에서 보는 내용만 바꿉니다.','웹 버전은 브라우저에서 열고 설치형은 PC에서 실행합니다. 사용권에 따라 제공되는 기능이 다릅니다.'],
    ['온라인에서 같은 원본 찾기','클라우드는 인터넷으로 접속하는 저장 공간입니다. 앱은 이 자료를 읽고 바꿀 수 있게 해 주는 프로그램입니다.','같은 원본의 주소를 열면 허용된 동료가 최신 자료를 함께 봅니다. 내려받은 파일은 별도 사본일 수 있습니다.','주소를 안다고 편집할 수 있는 것은 아닙니다. 보기만 가능하면 담당자에게 확인하고 교재의 가상 실습을 이용합니다.']
  ]
  const el = document.createElement('dialog')
  el.id='firstMap'
  el.setAttribute('aria-labelledby','fmHeading')
  let active, topic=0, app=0, mode=0, extra=0, seq=0, done=false, prior, account=-1
  const btn=(id,label,cur,css='')=>`<button type="button" data-fm="${id}" class="${css}" ${cur===undefined?'':`aria-pressed="${cur}"`}>${label}</button>`
  const dot=(entry)=>`<i class="fm-logo" style="--tone:${entry.color}">${icon(entry.key)}</i>`
  const heading=(text,second='')=>`<div class="fm-title"><h2 id="fmHeading" tabindex="-1">${text}</h2>${second?`<p>${second}</p>`:''}</div>`
  const appName=(v)=>`<b>${v.name}</b> <span>${v.ko}</span>`
  const current=(text)=>`<div class="fm-live" role="status">${text}</div>`
  function pathway(){
    return heading('공항 픽업 한 건으로 아홉 번의 수업을 이어 갑니다','가상 프로젝트 바다 07 · 해외 기술자 세 분의 도착이 두 시간 늦어졌습니다. 회차를 한 번 누르면 그날 할 일이 보입니다.')+
    `<div class="fm-terms">${terms.map(([title,subtitle,shape],j)=>`
      <section class="fm-term">
        <div class="fm-termhead">${icon(shape)}<div><small>${j+1}개월차 · ${subtitle}</small><h3>${title}</h3></div></div>
        ${classes.slice(3*j,3*j+3).map(([date,name],k)=>{
          const n=3*j+k
          return btn('topic-'+n,`<b>${n+1}회</b><span>${name}</span><time>${date}</time>`,n===topic,'fm-session')
        }).join('')}
      </section>`).join('')}</div>
      ${current(`<b>${topic+1}회차</b><span>${classes[topic][2]}</span>`)}
      <p class="fm-footnote">2026. 12. 23. ~ 2027. 3. 17.　수요일 120분씩 · 60분 뒤 10분 휴식　/　12월 30일이 어려우면 1월 20일로 대체 · 2월 10일 휴강</p>
      <p class="fm-footnote">첫 활동 중이면 ‘교재로’를 눌러 창과 탭을 배웁니다. 두 번째 활동에서 ‘계정과 화면’으로 이어집니다.</p>`
  }
  function foundations(){
    const [title,desc,diff,warn]=lessons[mode]
    const scene=[
      `<b>계정별 사용 범위</b><div class="fm-options">
        ${btn('account-0','개인 계정',account===0)}
        ${btn('account-1','회사 또는 학교 계정',account===1)}
        ${btn('account-2','확인하기 어려워요',account===2)}
      </div>
      <p class="fm-result" role="status">${['내가 가입한 개인 공간입니다. 여기에는 회사 교육 자료를 올리지 않습니다.','오른쪽 위 프로필에서 교육용 조직과 계정을 대조합니다.','교재 안의 가상 실습부터 시작하세요. 회사 자료나 암호를 입력할 필요가 없습니다.'][account]||'하나를 눌러 보세요. 실제 계정은 바뀌지 않습니다.'}</p>`,
      `<b>Chrome · 크롬의 탭</b><div class="fm-brow"><span>수업 교재</span><span>연습 대장</span><span>＋</span></div>
      <div class="fm-address">교육용 사이트 주소를 쓰는 곳</div>
      ${btn('shot-apps-1','점 아홉 개가 있는 실제 화면 보기',undefined,'fm-outline')}`,
      `<b>한 팀이 같은 대장을 볼 때</b><div class="fm-path"><span>주간 담당</span>${icon('arrow')}<span>원본 대장</span><span class="fm-turn">${icon('arrow')}</span><span>야간 담당</span></div>
        <p>제목이 같아도 내려받은 사본과 원래 주소는 다를 수 있습니다. 사이트 이름도 확인하세요.</p>`
    ][mode]
    return heading('Microsoft 365는 무엇인가요?','마이크로소프트 삼육오를 줄여 M365라고도 합니다. 메일, 문서, 팀 대화, 파일 보관을 한 계정으로 이용합니다. 회사마다 쓸 수 있는 앱이 다릅니다.')+
      `<div class="fm-switch">${['개인과 회사','웹과 설치형','원본과 사본'].map((x,i)=>btn('mode-'+i,(i+1)+'　'+x,i===mode)).join('')}</div>
      <div class="fm-pair"><div class="fm-copy"><h3>${title}</h3><p>${desc}</p><p>${diff}</p></div>
      <div class="fm-display">${scene}</div></div>${current(`<b>주의</b><span>${warn}</span>`)}`
  }
  function roles(){
    const v=apps[app]
    return heading('지금 할 일에 맞게 앱을 고릅니다','앱 이름을 하나씩 눌러 보세요. 한 가지 요청을 다루더라도 메일, 문서, 대장에 남기는 내용은 다릅니다.')+
    `<div class="fm-roles">
      <div class="fm-apps">${apps.map((item,i)=>btn('app-'+i,`${dot(item)}<b>${item.name}</b><span>${item.ko}</span><strong>${item.verb}</strong>`,app===i)).join('')}</div>
      <section class="fm-apage" style="--tone:${v.color}">
        <div class="fm-apphead"><span>${appName(v)}</span>${btn('shot-'+v.shot.join('-'),v.shot[0]==='apps'?'실제 메뉴에서 찾기':'실제 화면 보기',undefined,'fm-outline')}</div>
        <h3>${v.goal}</h3>
        <p>${v.what}</p>
        <div class="fm-path">${v.process.map(s=>`<span>${s}</span>`).join(icon('arrow'))}</div>
        <dl>${[['예시',v.scene],['한계',v.limit],['구별',v.pair]].map(([k,t])=>`<div><dt>${k}</dt><dd>${t}</dd></div>`).join('')}</dl>
      </section>
    </div>`
  }
  function walkThrough(){
    const [q,info,action,result]=walk[seq], a=apps[seq], stage=seq+Number(done), noted=stage>=5
    return heading('도착 시간이 바뀌면 어떤 기록이 남을까요?','교재 속 가상 연습입니다. 각 앱을 쓴다고 가정해 차례로 눌러 보세요. 실제 메일, 게시, 저장, 자동화 실행은 없습니다.')+
      `<div class="fm-track">${apps.map((v,i)=>btn('seq-'+i,`<span>${i+1}</span> ${v.ko}`,seq===i)).join('')}</div>
      <div class="fm-pair">
        <div class="fm-copy"><div class="fm-which">${dot(a)}<span>${appName(a)}</span></div><h3>${q}</h3>
        <p>${info}</p>
        ${done?btn('continue',seq===5?'처음부터 다시 해보기':'다음 일　'+apps[seq+1].ko+' ›',undefined,'fm-at'):btn('act',action,undefined,'fm-at')}</div>
        <div class="fm-display">
          <b>바다 07 · 공항 픽업 확인표</b>
          <dl class="${done?'fm-mark-'+[1,2,3,3,4,5][seq]:''}">
           <div><dt>도착 예정</dt><dd>${stage?'23일 20시 · 3명':'변경 메일 확인 전'}</dd></div>
           <div><dt>팀 공지</dt><dd>${stage>=2?'초안 준비 · 전송 없음':'초안 없음'}</dd></div>
           <div><dt>안내문</dt><dd>${stage>=4?'팀의 문서 보관함':stage===3?'내 업무 파일 · 초안':'작성 전'}</dd></div>
           <div><dt>대장</dt><dd>${noted?'1건 · 진행 · 본인 · 22일 마감 · 긴급':'0건 · 기록 전'}</dd></div>
           <div><dt>자동화</dt><dd>${stage===6?'조건에 맞아 문구 작성 · 전송 없음':'시작 전'}</dd></div>
           <div><dt>배차</dt><dd><strong>차량 회신 대기</strong></dd></div>
          </dl>
        </div>
      </div>
      ${current(done?`<b>${seq===5?'가상 출력':'달라진 점'}</b><span>${result}${seq===5?'　·　문구가 생겨도 실제 배차는 회신을 확인해야 합니다.':''}</span>`:'<b>해보기</b><span>초록색 버튼을 한 번 누르고 표에서 바뀐 칸을 찾아보세요. 앱끼리 저절로 옮겨지는 내용은 없습니다.</span>')}`
  }

  function companions(){
    const [name,ko,purpose,example,limit]=more[extra]
    return heading('문서, 계산, 발표에는 어떤 앱을 쓸까요?','먼저 워드·엑셀·파워포인트를 눌러 보세요. 나머지는 업무에 맞게 찾아보는 참고용입니다. 표시되는 앱과 사용권은 조직마다 다릅니다.')+
      `<div class="fm-other">${more.map(([en,pron],i)=>btn('extra-'+i,`<b>${en}</b><span>${pron}</span>`,extra===i)).join('')}</div>
      <div class="fm-extra"><h3>${name} · ${ko}　/　${purpose}</h3><p>${example}</p>
      <p><b>확인할 점</b>　${limit}</p></div>
      <details class="fm-sources">
        <summary>더 알아보기 · Microsoft 공식 도움말</summary>
        <a href="https://www.microsoft.com/ko-kr/microsoft-365/products-apps-services" target="_blank" rel="noopener noreferrer">앱과 서비스 목록</a>
        <a href="https://support.microsoft.com/ko-kr/accounts-billing/manage/what-s-the-difference-between-a-microsoft-account-and-a-work-or-school-account" target="_blank" rel="noopener noreferrer">개인과 회사 계정</a>
        <a href="https://support.microsoft.com/ko-kr/teams/files/file-storage-in-microsoft-teams" target="_blank" rel="noopener noreferrer">팀즈 파일 저장 위치</a>
        <a href="https://learn.microsoft.com/ko-kr/power-automate/overview-cloud" target="_blank" rel="noopener noreferrer">자동화 시작 방법</a>
      </details>`
  }
  function recap(){
    const uses=['도착 변경 메일과 원래 보낸 시각','팀이 함께 읽을 공지와 대화','내가 수정 중인 안내문 초안','팀이 관리하는 안내문 원본','담당자와 마감일, 현재 상태','긴급한 요청에 붙일 문구']
    return heading('대화에서 합의하고 대장에 남깁니다','도착이 20시로 바뀌었다는 소식과 배차가 확정됐다는 답은 다릅니다. 앱 이름을 누르면 각 설명을 다시 볼 수 있습니다.')+
      `<div class="fm-recap">${apps.map((v,i)=>btn('revisit-'+i,`${dot(v)}<span>${appName(v)}<strong>${uses[i]}</strong></span>`)).join('')}</div>
       ${current('<b>첫 대장</b><span>공항 픽업 차량 변경　·　진행　·　본인　·　12월 22일 마감<br>차량 업체의 회신을 기다리는 동안은 ‘진행’으로 둡니다.</span>')}
       <p class="fm-footnote">‘Lists 기초로’를 누르면 첫날 교재에서 요청 한 건을 한 줄로 정리하는 방법을 이어서 배웁니다.</p>`
  }
  function stepText(){
    if(active===1&&mode<2)return ['웹과 설치형','원본과 사본'][mode]
    if(active===2&&app<5)return apps[app+1].ko
    if(active===3&&(!done||seq<5))return done?apps[seq+1].ko:'이 단계 해보기'
    if(active===5)return 'Lists 기초로'
    return pages[active+1]
  }
  function open(index,appKey){
    if(!el.isConnected)document.body.append(el)
    if(!el.open){
      prior=document.activeElement
      el.showModal()
    }
    active=Math.max(0,Math.min(5,Number.isInteger(index)?index:0))
    if(active===0)topic=0
    if(active===1){mode=0;account=-1}
    if(active===2){
      const idx=apps.findIndex((it,i)=>it.key===appKey||appKey===i)
      app=idx>=0?idx:0
    }
    if(active===3){seq=0;done=false}
    if(active===4)extra=0

    paint()
  }
  function paint(focus){
    const old=el.querySelector('.fm-body')?.scrollTop||0
    const canStartOver=active===3
    el.innerHTML=`<div class="fm-chrome">
      <header><div><b>첫날 · Microsoft 365</b><span>${minutes[active]}</span></div>${btn('close','교재로 '+icon('close'),undefined,'fm-close')}</header>
      <nav aria-label="첫날 소개 순서">${pages.map((s,i)=>btn('page-'+i,`<span>${i+1}</span>${s}`,i===active)).join('')}</nav>
      <div class="fm-body">${[pathway,foundations,roles,walkThrough,companions,recap][active]()}</div>
      <footer>${btn('prev',active===0?'‹ 교재로':'‹ 이전')}
      ${canStartOver?btn('reset','다시 하기',undefined,'fm-again'):`<span>${active+1} / ${pages.length}</span>`}
      ${btn('next',stepText()+' ›',undefined,'fm-at')}</footer>
    </div>`
    const body=el.querySelector('.fm-body')
    body.scrollTop=focus?old:0
    const target=(focus&&el.querySelector(`[data-fm="${focus==='act'?'continue':focus}"]`))||el.querySelector('h2')
    target.focus({preventScroll:true})
    if(focus&&body.clientWidth<720){
      const reveal=focus.startsWith('app-')?'.fm-apage':focus.startsWith('extra-')?'.fm-extra':
        focus.startsWith('topic-')||focus==='act'?'.fm-live':
        focus.startsWith('account-')?'.fm-result':focus.startsWith('mode-')?'.fm-pair':null
      if(reveal)body.querySelector(reveal)?.scrollIntoView({block:'nearest'})
    }
  }
  function move(step){
    if(active===1&&mode+step>=0&&mode+step<=2)mode+=step
    else if(active===2&&app+step>=0&&app+step<apps.length)app+=step
    else if(active===3&&step>0&&!done){done=true;paint('act');return}
    else if(active===3&&seq+step>=0&&seq+step<walk.length){seq+=step;done=step<0}
    else if(active===5&&step>0){el.close();location.hash='1/3';return}
    else {
      if(active+step<0||active+step>=pages.length){el.close();return}
      active+=step
      if(active===1)mode=step>0?0:2
      if(active===2)app=step>0?0:apps.length-1
      if(active===3){seq=step>0?0:walk.length-1;done=step<0}

    }
    paint()
  }
  el.addEventListener('click',e=>{
    const b=e.target.closest('[data-fm]')
    if(!b)return
    const id=b.dataset.fm, [action,arg]=id.split('-'), i=Number(arg)
    if(action==='close'){el.close();return}
    if(action==='shot'){
      const key=id.slice(5,id.lastIndexOf('-')),part=Number(id.split('-').at(-1))
      if(window.windowReader&&window.windowGuides?.[key])window.windowReader.open(key,part,0)
      return
    }
    if(action==='next'||action==='prev'){move(action==='next'?1:-1);return}
    if(action==='page'){active=i;paint();return}
    if(action==='topic')topic=i
    if(action==='mode')mode=i
    if(action==='account')account=i
    if(action==='app')app=i
    if(action==='extra')extra=i
    if(action==='seq'){seq=i;done=false;paint();return}
    if(action==='continue'){seq=(seq+1)%walk.length;done=false;paint();return}
    if(action==='act')done=true
    if(action==='revisit'){app=i;active=2;paint();return}
    if(action==='reset'){
      if(active===3){seq=0;done=false}
      paint()
      return
    }
    paint(id)
  })
  el.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.stopPropagation()
    e.preventDefault()
    move(e.key==='ArrowRight'?1:-1)
  })
  el.addEventListener('close',()=>{if(prior?.isConnected)prior.focus({preventScroll:true})})
  window.addEventListener('hashchange',()=>{if(el.open)el.close()})
  window.showFirstMap=open
  // The date page receives plain reading material. It never changes the open guide or lab.
  const introNum=n=>`<i class="fdi-num">${n}</i>`
  const introSteps=parts=>`<div class="fdi-path">${parts.map(t=>`<span>${t}</span>`).join(icon('arrow'))}</div>`
  function courseCalendar(){
    return `<section class="fdi-unit">
      <h3>한 프로젝트로 이어지는 아홉 번의 수업</h3>
      <p>첫 달에는 요청을 기록합니다. 둘째 달에는 동료와 같은 요청을 보며 일을 넘기고, 마지막 달에는 반복 작업을 자동화합니다.</p>
      <div class="fdi-months">${terms.map(([title,subtitle,shape],j)=>`
        <div class="fdi-month">
          <div class="fdi-band">${icon(shape)}<div><span>${j+1}개월차 · ${subtitle}</span><h4>${title}</h4></div></div>
          ${classes.slice(3*j,3*j+3).map(([date,name,task],k)=>`<div class="fdi-date">
            <div><b>${3*j+k+1}회</b><time>${date} (수)</time></div>
            <strong>${name}</strong><p>${task}</p>
          </div>`).join('')}
        </div>`).join('')}
      </div>
      <p class="fdi-aside"><b>2026년 12월 23일 ~ 2027년 3월 17일</b>　한 번에 120분씩 수업합니다. 12월 30일 수업이 어려우면 1월 20일로 옮깁니다. 2월 10일은 설 연휴 주간으로 쉽니다.</p>
    </section>`
  }
  function browserPrimer(){
    const basics=window.readFirstBasics()
    return `<section class="fdi-unit"><h3>마우스와 키보드부터 익힙니다</h3>
      <div class="fdi-keys">
        <div><h4>클릭과 스크롤</h4><p>화살표를 글자 위에 놓고 마우스 왼쪽 버튼을 짧게 한 번 누릅니다. 가운데 바퀴를 몸 쪽으로 돌리면 아래 내용이 보입니다. 빈 네모에 ✓가 나타나면 선택된 상태입니다.</p></div>
        <div><h4>입력과 지우기</h4><p>칸 안을 눌러 깜박이는 선을 찾으세요. 흐린 예시는 아직 입력한 내용이 아닙니다. 영어가 나오면 <kbd>한/영</kbd> 키로 바꿉니다. <kbd>Backspace</kbd>는 왼쪽 글자를 지웁니다.</p></div>
        <div><h4>복사와 붙여넣기</h4><p>마우스 왼쪽 버튼을 누른 채 필요한 글 끝까지 끌고 놓습니다. <kbd>Ctrl</kbd>을 누른 채 <kbd>C</kbd>를 누릅니다. 옮길 곳을 클릭한 뒤 <kbd>Ctrl</kbd>을 누른 채 <kbd>V</kbd>를 누릅니다.</p></div>
      </div>
    </section>
    <section class="fdi-unit">
      <h3>큰 네모가 창, 맨 위의 이름표가 탭입니다</h3>
      <p>크롬 같은 브라우저는 인터넷 페이지를 여는 프로그램입니다. 큰 창 안에 교재와 연습 대장을 다른 탭으로 열어 둡니다. 그림의 탭 이름은 예시입니다. 실제로는 교재 제목과 목록 이름이 보일 수 있습니다.</p>
      <figure class="fdi-window" aria-label="브라우저의 탭과 주소, 업무 대장과 새 항목 입력 창의 위치를 보여 주는 설명용 모형">
        <div class="fdi-tabs"><span>${introNum(1)}수업 교재 ×</span><span>업무 대장 ×</span><span>${introNum(2)}＋</span></div>
        <div class="fdi-url">${introNum(3)}<span>교육용 사이트 주소를 쓰는 곳</span></div>
        <div class="fdi-desktop">
          <div class="fdi-sheet">
            <div class="fdi-side">${introNum(4)}<span>문서</span><b>사이트 콘텐츠</b></div>
            <div class="fdi-table">
              <strong>업무요청_03</strong>
              <div>${introNum(5)}＋ 신규　 ···</div>
              <div class="fdi-rows">${introNum(6)}<b>제목</b><b>상태</b><span>공항 픽업</span><span>진행</span><span>숙소 입실</span><span>접수</span></div>
            </div>
          </div>
          <div class="fdi-pane"><strong>${introNum(7)}새 항목 <span>×</span></strong>
            <div>${introNum(8)}제목 <em>*</em></div><span>집결지 안내</span>
            <div>상태</div><span>접수　⌄</span>
            <div>${introNum(9)}<b>저장</b>　취소</div>
          </div>
        </div>
      </figure>
      <div class="fdi-basics">${basics.map(([name,desc],i)=>`
        <div><h4>${introNum(i+1)}${name}</h4><p>${desc}</p></div>`).join('')}
      </div>
      <p class="fdi-aside"><b>길을 잃었다면</b>　맨 위에서 교재 탭의 이름을 한 번 누릅니다. 입력이 남아 있으면 새로고침을 미루세요. 연습값이 사라질 수 있습니다.</p>
    </section>`
  }
  function firstBasics(){
    return `<section class="fdi-unit">
      <h3>Microsoft 365, 줄여서 M365</h3>
      <p>마이크로소프트 삼육오는 한 계정으로 메일, 문서, 팀 대화와 파일 보관을 이용하는 서비스입니다. 한 가지 일을 처리하는 프로그램을 <b>앱</b>이라고 부릅니다. 보이는 앱은 회사가 부여한 사용권에 따라 다릅니다.</p>
      <div class="fdi-diff">
        <div><h4>개인 계정과 회사 계정</h4>
          <p>${lessons[0][2]} 오른쪽 위 내 사진이나 이니셜을 눌러 조직 이름과 로그인한 주소를 확인합니다.</p>
          <p>${lessons[0][3]}</p></div>
        <div><h4>웹과 설치형</h4>
          <p>웹은 Chrome(크롬) 같은 브라우저에서 사이트를 열어 씁니다. 설치형은 컴퓨터에 설치한 프로그램을 실행합니다. 같은 앱도 메뉴와 기능이 다를 수 있습니다.</p>
          <p>오늘은 브라우저로 진행합니다. 교재와 연습 대장은 각각 별도 탭에 둡니다.</p></div>
        <div><h4>클라우드와 내 컴퓨터</h4>
          <p>클라우드는 인터넷을 통해 여는 저장 공간입니다. 권한이 있는 동료가 같은 원본을 열면 바뀐 내용도 함께 볼 수 있습니다. 컴퓨터에 내려받은 사본은 원본과 내용이 달라질 수 있습니다.</p>
          <p>${lessons[2][3]}</p></div>
      </div>
      <div class="fdi-where">
        <h4>어디에 저장되는지부터 확인합니다</h4>
        <dl>
          <div><dt>교재와 사진</dt><dd>아래 사진은 실제 업무용 계정으로 촬영한 예시입니다. 사진을 보는 동안 회사 자료는 바뀌지 않습니다.</dd></div>
          <div><dt>가상 실습</dt><dd>회사에 로그인하지 않아도 입력과 저장을 연습할 수 있습니다. 가상의 요청만 쓰고 비밀번호와 실제 고객 정보는 넣지 않습니다.</dd></div>
          <div><dt>회사 교육 사이트</dt><dd>저장하면 권한이 있는 동료도 볼 수 있습니다. 허용된 교육용 계정과 사이트가 확인된 경우에만 진행합니다.</dd></div>
        </dl>
      </div>
    </section>`
  }
  const introShots=[
    ['apps',319,365,'회사 앱 메뉴에서 오른쪽 첫 줄의 Outlook','화면 왼쪽 위 점 아홉 개를 누르면 앱 메뉴가 열립니다. 사진 오른쪽 첫 줄의 Outlook이 메일 입구입니다. 보이는 순서는 계정마다 다릅니다.'],
    ['teams-channel',435,171,'일반 채널의 게시물과 공유, 탭 추가','상단의 ‘일반’이 채널 이름입니다. 밑줄 친 ‘게시물’은 대화, ‘공유’는 파일과 링크를 보는 탭입니다. 이 줄의 ＋는 채널에 도구를 더하는 자리입니다.'],
    ['apps',319,365,'회사 앱 메뉴에서 왼쪽 둘째 줄의 OneDrive','앱 메뉴 왼쪽 둘째 줄의 구름이 OneDrive입니다. 채팅에서 보낸 파일을 다시 찾을 때는 누가 올렸는지도 확인합니다.'],
    ['sp-site',560,315,'SharePoint 사이트 콘텐츠와 문서','왼쪽의 ‘사이트 콘텐츠’가 현재 위치입니다. 오른쪽 ‘콘텐츠’에 문서 보관함과 대장이 모입니다. 팀과 사이트 이름부터 확인하세요.'],
    ['lists-three',862,277,'업무요청_03에 등록된 세 건과 각각의 상태','‘제목’ 아래 세 건, ‘상태’ 아래 진행·접수·완료가 보입니다. 촬영본의 담당자 칸은 개인정보 보호를 위해 비웠습니다. 실습에서는 실제로 맡을 사람을 지정합니다.'],
    ['flow-true',600,485,'조건의 True 쪽에만 작성 작업이 들어 있는 편집 화면','왼쪽 True(트루)는 조건이 맞을 때, 오른쪽 False(폴스)는 맞지 않을 때입니다. 왼쪽에만 ‘작성’이 있습니다. 맨 위 ‘잘못된 매개 변수’는 연결 설정 전 촬영한 편집 화면의 경고입니다. 실행 결과는 가상 사례로 살펴봅니다.']
  ]
  function firstRoles(){
    return `<section class="fdi-unit">
      <h3>한 건의 요청을 여섯 앱에서 어떻게 다룰까요?</h3>
      <p>메일을 받는 순간부터 배차를 확인하기까지, 앱별로 어떤 기록을 남길 수 있는지 살펴봅니다.</p>
      ${apps.map((a,i)=>{
        const [key,w,h,alt,caption]=introShots[i]
        return `<div class="fdi-app fdi-${a.key}" style="--fd-color:${a.color}">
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
        </div>`
      }).join('')}
    </section>`
  }
  function firstStory(){
    const effect=['확인 기한은 하루 전인 22일','팀 공지 초안 준비 · 전송 없음','내 업무 파일에 초안','팀의 문서 보관함에 안내문','1건 · 진행 · 본인 · 22일 마감','긴급 확인 | 공항 픽업 차량 변경']
    return `<section class="fdi-unit">
      <h3>도착이 두 시간 늦어지면 어디에 무엇을 남길까요?</h3>
      <p>가상의 픽업 요청 한 건을 시간 순서대로 읽어 봅니다. 담당자가 각 앱에 직접 기록하고 마지막에만 미리 설정한 자동화가 동작하는 예시입니다. 실제 게시와 전송은 없습니다.</p>
      <ol class="fdi-story">${walk.map(([title,desc],i)=>`
        <li>${introNum(i+1)}<div><h4>${apps[i].ko} · ${title}</h4><p>${desc}</p></div><strong>${effect[i]}</strong></li>`).join('')}</ol>
      <p class="fdi-aside"><b>아직 남은 일</b>　배차 확인 문구는 만들어졌지만 차량 업체의 회신은 오지 않았습니다. 회신을 받을 때까지 요청은 ‘진행’으로 둡니다.</p>
    </section>`
  }
  function firstExtras(){
    return `<section class="fdi-unit">
      <h3>문서, 계산, 발표와 그 밖의 업무 도구</h3>
      <p>첫 세 가지는 동료와 자료를 만들 때 자주 만나는 앱입니다. 나머지는 필요할 때 찾아보세요. 업무 종류와 회사의 사용권에 따라 이용할 수 있는 기능이 다릅니다.</p>
      <div class="fdi-more">${more.map(([name,ko,purpose,ex,limit])=>`
        <div><h4>${name} <span>${ko}</span></h4><p><b>${purpose}</b>　${ex}</p><p>${limit}</p></div>`).join('')}</div>
    </section>
    <section class="fdi-unit fdi-summary">
      <h3>지금 필요한 기록은 요청 한 줄입니다</h3>
      <p>받은 원문은 아웃룩, 팀 대화는 팀즈, 내가 쓰는 초안은 원드라이브, 팀의 문서는 셰어포인트에서 찾습니다. 요청의 처리 상태는 리스트에 적고, 정해진 작업은 파워 오토메이트로 반복할 수 있습니다.</p>
      <dl>${[['제목','공항 픽업 차량 변경'],['상태','진행'],['담당자','본인'],['마감일','2026년 12월 22일']].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <p>세 사람이 한 차를 탑니다. 차량 변경은 한 건이므로 대장에 한 줄만 씁니다. 숙소 입실과 첫 출근 안내는 각각 따로 관리합니다.</p>
    </section>`
  }
  window.readFirstDay=part=>{
    const n=Number(part)
    if(n!==1&&n!==2)return ''
    return `<div class="fdi">${n===1?courseCalendar()+browserPrimer():firstBasics()+firstRoles()+firstStory()+firstExtras()}</div>`
  }
})()
