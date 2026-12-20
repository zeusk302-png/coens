(()=>{
  'use strict';

  const key = 'coens:eco:v2';
  const storage = () => window.coensStorage || localStorage;
  const scenes = [
    {
      nav:'앱 지도', title:'프로젝터 한 대, 어디에 어떤 기록이 남을까요?',
      intro:'Microsoft 365는 대화, 문서, 파일 보관, 업무 관리에 쓰는 앱과 클라우드 서비스를 묶은 구독입니다. 지도에서 앱 이름을 눌러 보세요.',
      study:'회사 계정과 앱 찾기',
      terms:[
        ['조직과 계정은 어떻게 다른가요?', '조직은 회사가 구성원, 앱 사용권, 공유 규칙을 관리하는 업무 환경입니다. 계정은 그 안에서 나를 구분하는 로그인 정보입니다. 회사가 배정한 사용권에 따라 앱이 달라지고, 같은 앱에서도 팀이나 사이트의 권한에 따라 열 수 있는 자료가 다릅니다.'],
        ['설치한 Office가 있는데 왜 웹을 여나요?', '웹의 앱 메뉴에서는 현재 계정으로 이용할 수 있는 서비스를 찾습니다. PC에 설치한 Word나 Excel의 로그인과 브라우저의 로그인이 다를 수 있습니다. 보고 있는 파일의 이름과 저장 위치를 함께 확인하세요.'],
        ['내 계정으로 어디까지 연습할 수 있나요?', '개인용 Office 구독과 회사 사용권은 별개입니다. 회사 계정이 없을 때는 이 교재의 가상 대장으로 연습합니다. 회사 계정이 있으면 아래의 Microsoft 365를 열어 프로필의 계정과 조직을 확인한 뒤 앱 메뉴 또는 앱 시작 관리자에서 모든 앱을 펼쳐 Lists를 찾습니다.'],
        ['앱은 열리는데 우리 목록이 안 보여요.', '교육용 SharePoint 사이트 주소를 열고 로그인한 계정과 사이트 이름을 확인하세요. 사이트 콘텐츠에서 내 번호를 찾습니다. 사이트 자체가 열리지 않으면 소유자에게 접근 권한을 확인하세요. 목록은 보이지만 추가가 안 된다면 항목 편집 권한이 필요할 수 있습니다.'],
        ['앱에서 본 것이 같은 원본인가요?', 'Word로 쓰는 점검 보고서 한 부를 SharePoint에 보관하고 Teams에서 그 링크를 열 수 있습니다. 작성 도구, 저장 위치, 열어 본 앱이 다를 수 있습니다. 반대로 대화에서 “완료”라고 답해도 대장의 상태는 그대로입니다. 앱들 사이에서 무엇을 바꿀지는 따로 정해야 합니다.']
      ],
      guides:[['apps',0,'계정과 앱 찾기'],['lists',0,'목록 저장 위치'],['lists',8,'목록 권한']],
      links:[['Microsoft 365 열기','https://www.microsoft365.com/'],['SharePoint 팀 사이트','https://support.microsoft.com/ko-kr/sharepoint/sites-in-sharepoint/what-is-a-sharepoint-team-site']]
    },
    {
      nav:'대화', title:'Teams에서 점검 소식은 어디에 남길까요?',
      intro:'채팅은 대화할 사람을 정합니다. 채널은 팀 안에서 주제를 정합니다. 아래 단계를 눌러 누가 무엇을 볼 수 있는지 살펴보세요.',
      question:'교대하는 팀원 전원이 나중에도 점검 시간 변경 공지와 답글을 찾으려면 어디에 올릴까요?',
      choices:['근무 중인 두 사람과의 채팅','회의실 관리 표준 채널'],answer:1,
      why:'표준 채널은 팀원 모두에게 열립니다. 두 사람과의 채팅에는 다음 교대자가 참여하지 않았습니다.',
      limit:'팀원이 읽었는지는 알림 설정만으로 알기 어렵습니다. 확인이 꼭 필요하면 회신을 요청하세요.',
      study:'팀·채널·탭 구별하기',
      terms:[
        ['팀은 회사 조직도와 같나요?', '하나의 팀은 함께 일할 사람과 자료를 모은 공간입니다. 한 부서가 팀을 만들 수도 있고, 여러 부서가 모여 특정 프로젝트만 위한 팀을 만들 수도 있습니다. 내가 속한 팀과 구성원 목록부터 확인하세요.'],
        ['문자 대화와 영상회의만 써 봤어요.', '채팅은 소수의 일정 조율에, 모임은 한자리에 모여 화면을 보고 결정할 때 유용합니다. 이후에 팀원들이 다시 찾을 결정은 관련 채널에 적고 같은 주제의 답글을 모으세요. 개인 채팅 내용이 채널로 자동 공개되지는 않습니다.'],
        ['표준·비공개·공유 채널의 차이는요?', '표준은 현재 팀 구성원 전체, 비공개는 팀 안에서 따로 초대한 구성원, 공유는 해당 채널의 구성원이 대상입니다. 공유 채널은 조직 설정에 따라 팀 밖의 사람과도 쓸 수 있습니다. 공유라는 이름만 보고 누구나 볼 수 있다고 판단하지 마세요.'],
        ['탭을 열면 원본이 하나 더 생기나요?', '탭은 채널 위에서 대화, 파일이나 업무 앱을 여는 메뉴입니다. 같은 목록을 가리키는 탭을 열어도 복사본이 생기지 않습니다. 원본이 다른 사이트에 있다면 필요한 접근 권한도 따로 확인해야 합니다.'],
        ['실제로 어디서 찾나요?', 'Teams의 채팅 또는 팀 영역에서 팀 이름을 펼칩니다. 채널을 고른 뒤 대화 영역과 상단의 공유 또는 파일 탭을 비교하세요. 창의 너비와 조직 설정에 따라 일부 탭은 더 보기 안에 있습니다.']
      ],
      guides:[['teams',1,'채팅'],['teams',2,'팀과 채널'],['teams',3,'파일과 공유'],['teams',4,'일정과 모임']],
      links:[['채널 종류와 구성원','https://support.microsoft.com/ko-kr/teams/teams-channels/standard-private-or-shared-channels-in-microsoft-teams'],['Teams의 목록','https://support.microsoft.com/ko-kr/teams/platform/get-started-with-lists-in-teams']]
    },
    {
      nav:'파일', title:'점검표 원본은 누가 관리할까요?',
      intro:'업무용 OneDrive는 내 회사 계정의 파일 공간입니다. SharePoint 팀 사이트에는 팀이 함께 관리하는 파일과 목록을 둡니다.',
      question:'담당자가 바뀐 뒤에도 팀이 같은 위치에서 수정할 공식 점검표는 어디에 둘까요?',
      choices:['팀 사이트의 SharePoint','내 업무용 OneDrive'],answer:0,
      why:'팀 사이트에서 후임자의 편집 권한을 확인하면 같은 원본을 이어서 쓸 수 있습니다.',
      limit:'공유 주소만으로 편집 가능 여부를 알 수 없습니다. 다른 경로로 이미 받은 권한도 확인하세요.',
      study:'사이트·파일·링크의 차이',
      terms:[
        ['사이트와 문서 라이브러리는 무엇인가요?', 'SharePoint 사이트는 팀이 자료를 관리하는 웹 공간입니다. 그 안에서 문서 라이브러리는 점검표.xlsx 같은 파일과 폴더를 모읍니다. 목록에는 제목, 담당자, 마감일처럼 항목별 값을 기록합니다. 목록도 사이트에 저장할 수 있습니다.'],
        ['Teams에 올린 파일도 저장 위치가 다른가요?', 'PC에서 일반 업무용 Teams 채팅에 새로 올린 파일은 보낸 사람의 업무용 OneDrive에, 표준 채널에 업로드한 파일은 팀의 SharePoint에 저장됩니다. 기존 파일 링크만 보낸 경우 원본 위치는 그대로입니다.'],
        ['짝에게 링크를 보냈는데 왜 못 열까요?', '두 사람이 같은 조직의 올바른 계정으로 로그인했는지 확인합니다. 파일의 공유 또는 액세스 관리에서 대상과 권한을 확인합니다. 기존 권한이 있는 사용자용 링크는 새 권한을 부여하지 않습니다. 외부 공유를 조직에서 제한할 수도 있습니다.'],
        ['보기 링크를 주면 기존 편집 권한이 사라지나요?', '기존 편집 권한이 유지될 수 있습니다. 사람을 직접 지정한 권한, 팀이나 그룹을 통해 받은 권한, 공유 링크를 함께 살펴보세요. 위 실험은 다른 권한이 없는 경우만 단순화했습니다.'],
        ['누구에게 무엇을 허용하면 될까요?', '확인만 필요한 동료는 보기, 원본을 함께 고칠 동료는 편집을 검토합니다. 목록에서는 항목을 편집하는 권한과 열·보기까지 바꿀 수 있는 목록 편집 권한이 구분됩니다. 필요한 작업을 말로 먼저 확인하세요.']
      ],
      guides:[['apps',2,'OneDrive'],['apps',3,'SharePoint'],['lists',8,'목록 공유']],
      links:[['Teams 파일 저장 위치','https://support.microsoft.com/ko-kr/teams/files/file-storage-in-microsoft-teams'],['OneDrive 공유','https://support.microsoft.com/ko-kr/onedrive/share-files-and-folders-in-microsoft-onedrive'],['목록과 항목 권한','https://support.microsoft.com/ko-kr/sharepoint/lists/sharepoint-sharing-and-permissions/share-a-list-or-list-item']]
    },
    {
      nav:'대장', title:'Excel과 Lists, 어디서 관리할까요?',
      intro:'Excel은 셀에 값과 수식을 담습니다. Lists는 한 건을 항목으로 저장하고, 각 열에 입력할 값의 종류를 정합니다.',
      question:'회사 주소록에서 한 명을 고르고 같은 양식으로 요청 상태를 바꾸려면 어느 도구가 더 적합할까요?',
      choices:['Excel 통합 문서','Microsoft Lists 목록'],answer:1,
      why:'Lists는 사용자 열로 조직 계정을 지정하고 선택 열로 상태 표현을 통일합니다.',
      limit:'둘 다 정렬과 필터를 지원합니다. 화면에서 행을 숨겨도 다른 사람의 열람 권한은 그대로입니다.',
      study:'Excel을 쓰다가 Lists를 고르는 기준',
      terms:[
        ['Excel 표와 Lists 목록은 어떻게 다른가요?', 'Excel은 통합 문서 파일을 열어 시트의 셀과 수식으로 계산합니다. Lists에서는 한 요청을 항목으로 열어 편집하고 여러 항목을 보기로 골라냅니다. 이 수업에서는 교육용 SharePoint 사이트에 대장을 만듭니다.'],
        ['Excel로도 선택지를 만들 수 있지 않나요?', '예. Excel의 데이터 유효성 검사도 드롭다운 목록을 지원합니다. 합계, 가정별 수치 비교, 복잡한 셀 수식은 Excel이 편리합니다. 요청마다 같은 필드와 사람 계정을 지정하고 여러 보기를 반복해 쓰면 Lists가 편리합니다.'],
        ['왜 상태를 직접 쓰지 않나요?', '“진행”, “진행중”, “작업 중”으로 나뉘면 같은 뜻을 한 번의 필터로 찾기 어렵습니다. 선택 열에서 접수·진행·완료를 정하고 다른 값 입력을 막아 표현을 맞춥니다. 기본값 접수는 처음 표시할 제안 값입니다.'],
        ['한 명을 지정하면 그 동료가 바로 볼 수 있나요?', '담당자와 공유 권한은 따로 관리합니다. 한 사람만 받으려면 복수 선택을 끄고 개인 사용자만 허용하는지도 확인하세요. 동명이인이면 계정 주소를 대조하고, 원본을 열 수 있는지는 공유 설정에서 확인하세요.'],
        ['Forms와 Planner는 언제 쓰나요?', '같은 질문으로 여러 사람의 응답을 모을 때는 Forms, 할 일을 배정하고 보드로 옮겨 보며 관리할 때는 Planner도 검토할 수 있습니다. 오늘은 요청마다 직접 설계한 열과 상태를 갱신하므로 Lists를 씁니다.']
      ],
      guides:[['apps',4,'Excel'],['lists',1,'열 종류'],['lists',3,'항목 편집'],['lists',5,'보기']],
      links:[['목록 만들기','https://support.microsoft.com/ko-kr/sharepoint/lists/data-and-lists/create-a-list'],['열 형식과 옵션','https://support.microsoft.com/ko-kr/sharepoint/lists/data-and-lists/list-and-library-column-types-and-options']]
    },
    {
      nav:'자동화', title:'Power Automate가 시작되면 항상 알림이 올까요?',
      intro:'자동화 절차 하나를 ‘흐름’이라고 합니다. 요일을 바꿔 어떤 작업이 실행되는지 확인하세요.',
      question:'이 흐름이 정상 작동하면 토요일 오전 9시에는 어떤 일이 일어날까요?',
      choices:['시작하지 않는다','시작하고 알림을 보낸다','시작하고 알림 없이 끝난다'],answer:2,
      why:'시작 일정은 매일입니다. 토요일에도 흐름은 시작하지만 월~금 조건을 통과하지 않아 알림을 건너뜁니다.',
      limit:'평일 공휴일도 알림이 갑니다. 클라우드 포털은 회사·학교 계정과 사용권이 필요합니다.',
      study:'흐름의 종류와 사용 조건',
      terms:[
        ['트리거와 작업은 무엇인가요?', '흐름을 시작하는 계기를 트리거라고 합니다. 특정 시각에 반복하거나, 사람이 버튼을 누르거나, 새 항목이 등록되는 사건이 계기가 될 수 있습니다. 작업은 알림 보내기처럼 흐름이 실제로 하도록 지정한 일입니다.'],
        ['매일 시작하는 이유가 있나요?', '시작과 조건을 따로 보려고 매일 실행되게 설정한 예입니다. 월요일부터 금요일에만 시작하도록 주간 일정을 정하면 주말에는 아예 시작하지 않을 수 있습니다. 둘 다 토요일에 알림이 없지만 실행 기록은 다릅니다.'],
        ['알림이 안 오면 어디서 보나요?', '실행 기록에서 해당 시각에 흐름이 시작됐는지 확인합니다. 실행됐다면 조건의 결과와 알림 작업이 건너뛰어졌는지, 실패했는지 구분합니다. 연결 계정 권한, 시간대와 알림 수신 설정도 확인하세요.'],
        ['개인용 Office 계정만 있어도 되나요?', '개인 Microsoft 계정의 Power Automate 클라우드 포털 지원은 2025년 7월 26일 종료됐습니다. 클라우드 실습에는 회사 또는 학교 계정과 사용권 확인이 필요합니다. 데스크톱용 Power Automate는 이 변경의 적용 대상에서 제외됩니다.'],
        ['회사 계정이면 모든 작업을 쓸 수 있나요?', '서비스에 연결할 때 쓰는 기능 묶음을 커넥터라고 합니다. 종류에 따라 추가 사용권이 필요할 수 있고, 회사의 데이터 정책 또는 연결 계정 권한 때문에 작업이 제한될 수도 있습니다. 오늘은 작동 원리만 실험합니다.']
      ],
      guides:[['automate',1,'흐름 만들기'],['automate',3,'조건과 반복'],['automate',5,'커넥터'],['automate',6,'실행 기록']],
      links:[['클라우드 흐름','https://learn.microsoft.com/ko-kr/power-automate/overview-cloud'],['개인 계정 지원 변경','https://learn.microsoft.com/ko-kr/power-platform/important-changes-coming'],['라이선스 안내','https://learn.microsoft.com/ko-kr/power-platform/admin/powerapps-flow-licensing-faq']]
    }
  ];
  // A node describes a use case and the matching group of the shared feature guide.
  const nodes = {
    account:['Microsoft 365','회사 계정','화면 오른쪽 위 프로필에서 계정과 조직을 확인하고 앱 메뉴를 여세요.','개인용 구독과 회사 사용권은 별개입니다. 앱을 열어도 해당 사이트의 권한이 필요합니다.','apps',0],
    teams:['Teams','공지와 답글','회의실 관리 채널에 점검 시간을 게시하고 같은 글에 질문과 답을 모읍니다.','채팅으로만 결정하면 대화에 참여하지 않은 다음 교대자가 찾기 어렵습니다.','teams',2],
    outlook:['Outlook','메일과 일정','받은 편지함에서 요청 원문과 첨부 사진을 찾고 일정에서 점검 시간을 잡습니다.','회신해도 대장의 처리 상태가 저절로 바뀌지는 않습니다.','apps',1],
    word:['Word','보고서','점검 결과를 문단으로 작성하고 동료가 남긴 검토 의견을 반영해 문서 파일로 저장합니다.','파일을 복사해 주고받으면 수정본이 갈릴 수 있어 공유 원본의 위치를 정해 두세요.','apps',5],
    excel:['Excel','계산과 분석','통합 문서에 점검 시간을 숫자로 입력하고 평균을 계산해 회의실별로 비교합니다.','표현이 제각각이면 집계가 어렵습니다. 입력 기준과 참조 범위를 맞추세요.','apps',4],
    drive:['OneDrive','내 초안','업무용 계정의 파일 공간에 초안을 보관하고 검토할 동료에게만 공유합니다.','작성자 계정이 바뀔 때는 팀이 원본을 계속 열 수 있도록 인계가 필요합니다.','apps',2],
    site:['SharePoint','팀 원본','팀 사이트의 문서 라이브러리에 공식 점검표를, 목록에 요청 기록을 보관합니다.','사이트에 들어갈 수 있어도 개별 자료의 편집 권한은 다를 수 있습니다.','apps',3],
    lists:['Lists','요청 상태','공용 목록에서 요청 하나를 열고 담당자, 마감일과 진행 상태를 수정합니다.','진행 중인 항목만 골라 보더라도 원본과 접근 권한은 그대로입니다.','lists',3],
    forms:['Forms','응답 수집','설문에 회의실과 증상을 묻고 제출된 응답을 모읍니다.','후속 처리 상태를 계속 갱신하려면 관리할 곳과 담당자도 정해야 합니다.','apps',8],
    automate:['Power Automate','반복 알림','예약된 시간에 흐름을 시작하고 정해 둔 조건을 만족하면 점검 알림을 보냅니다.','규칙을 만들고 연결을 확인해야 합니다. 개인 Microsoft 계정으로는 클라우드 포털을 쓸 수 없습니다.','automate',1],
    slides:['PowerPoint','결과 발표','점검 전후 사진과 월별 현황을 슬라이드로 묶어 회의에서 발표합니다.','붙여넣은 화면 캡처에는 이후 변경 내용이 반영되지 않습니다.','apps',6],
    notes:['OneNote','회의 메모','전자 필기장에 회의실별 섹션을 만들고 날짜별 페이지에 의견과 사진을 남깁니다.','공유 전에 필기장에 함께 들어 있는 다른 페이지의 공개 범위도 확인하세요.','apps',7],
    planner:['Planner','할 일 배정','점검, 부품 구입, 재시험을 작업으로 나눠 담당자를 정하고 보드에서 진행 상황을 봅니다.','특수한 입력 열과 복잡한 보기 조건이 중요하면 Lists도 비교하세요.','apps',9],
    powerbi:['Power BI','현황 분석','여러 달의 점검 기록을 모아 회의실별 고장 건수와 추세를 보고서에 표시합니다.','마지막 새로 고침 시각과 보고서 공유에 필요한 권한 및 사용권을 확인하세요.','apps',10],
    powerapps:['Power Apps','맞춤 화면','현장에서 필요한 입력 칸만 골라 모바일 점검 화면을 구성하고 데이터 원본에 저장합니다.','앱의 사용권과 데이터 원본 접근 권한을 각각 확인해야 합니다.','apps',11],
    copilot:['Microsoft 365 Copilot','작성 보조','허용된 자료를 토대로 점검 보고서의 요약 초안을 요청하고 원본과 비교합니다.','접근할 수 있는 정보가 계정과 사용권에 따라 다릅니다. 날짜와 수치는 직접 검증하세요.','apps',12]
  };
  const groups = [
    ['소통과 일정','teams','outlook'],
    ['문서 작성','word','excel'],
    ['파일 보관','drive','site'],
    ['입력과 관리','lists','forms']
  ];
  const optional = ['slides','notes','planner','powerbi','powerapps','copilot'];
  const guideButton = ([app,index,label]) => `<button type="button" data-guide="${app}" data-index="${index}">${label}</button>`;
  const nodeButton = (id,title) => {
    const [name,label] = nodes[id];
    return `<button type="button" data-eco-node="${id}" aria-pressed="false"><strong>${name}</strong><span>${title || label}</span></button>`;
  };
  function appMap() {
    return `<div class="eco-map" role="group" aria-label="하는 일에 따라 앱을 선택하세요">
      <div class="eco-account">${nodeButton('account','회사 계정 · 조직 · 사용권')}</div>
      <div class="eco-branches">${groups.map(([name,first,second])=>
        `<div><span>${name}</span>${nodeButton(first)}${nodeButton(second)}</div>`).join('')}</div>
      <div class="eco-bridge">${nodeButton('automate','반복 업무를 규칙에 따라 처리')}</div>
      <div class="eco-node-info" aria-live="polite"></div>
    </div>`;
  }
  function selectApp(box,id) {
    const [name,,use,limit,app,index]=nodes[id];
    box.querySelectorAll('[data-eco-node]').forEach(b=>b.setAttribute('aria-pressed',String(id===b.dataset.ecoNode)));
    box.querySelector('.eco-node-info').innerHTML=`
      <div><b>${name}</b>${guideButton([app,index,'기능 보기'])}</div>
      <div><p>${use}</p><p class="eco-limit">${limit}</p></div>`;
  }

  // All examples simulate the stated permissions or weekday rule locally.
  const situations = [
    null,
    {
      label:'팀에서 자료를 찾는 순서',
      options:[['팀','본점 교육팀'],['표준 채널','회의실 관리'],['공유 탭','점검표.xlsx']],
      results:[
        ['함께 일하는 사람','팀은 구성원과 자료를 모은 공간입니다. 한 부서 또는 여러 부서의 담당자가 함께 쓸 수 있습니다.'],
        ['점검 시간 변경','이 채널의 공지와 답글은 팀원 모두가 볼 수 있습니다. 비공개 채널은 초대된 구성원만 볼 수 있습니다.'],
        ['파일을 다시 찾는 곳','탭은 채널 상단의 메뉴입니다. 표준 채널에 올린 파일은 공유 탭에서 열며 원본은 팀 SharePoint에 있습니다.']
      ]
    },
    {
      label:'업무용 OneDrive 초안 · 다른 권한이 없는 동료에게 공유했을 때',
      options:[['작성자','나'],['보기만 공유','동료 A'],['편집 허용','동료 B'],['미공유','동료 C']],
      results:[
        ['열기 가능 · 편집 가능','내 초안을 고치고 공유 대상을 정합니다.'],
        ['열기 가능 · 편집 불가','점검표를 읽을 수 있지만 공유 원본에 수정 사항을 저장할 수 없습니다.'],
        ['열기 가능 · 편집 가능','같은 원본을 열어 점검 시간과 결과를 수정해 저장할 수 있습니다.'],
        ['열기 불가 · 편집 불가','A에게만 허용한 링크를 C에게 전달해도 C에게 새 권한이 생기지 않습니다.']
      ]
    },
    {
      label:'같은 점검 업무에서 확인할 내용을 고르세요.',
      options:[['Excel · 셀과 수식','평균 점검 시간'],['Lists · 항목과 열','개별 요청의 상태']],
      results:[
        ['10분, 20분, 30분 → 평균 20분','A1부터 A3까지 숫자 10, 20, 30을 넣고 다른 셀에 =AVERAGE(A1:A3)를 입력합니다.'],
        ['회의실 프로젝터 점검 → 진행','기존 항목에서 상태만 바꿉니다. 담당자는 본인, 기한은 12월 22일로 유지합니다. 요청 수는 그대로입니다.']
      ]
    },
    {
      label:'한국 시간 · 요일만 검사하는 가상 실험',
      options:[['월요일'],['토요일'],['수요일 공휴일']],
      results:[
        ['예','점검 알림 전송','평일이므로 알림 작업까지 실행합니다.'],
        ['아니요','알림 건너뜀','시작 기록은 남고 알림 작업은 건너뜁니다.'],
        ['예','점검 알림 전송','공휴일을 따로 확인하지 않아 수요일에도 알립니다.']
      ]
    }
  ];
  function experiment(n) {
    const sim=situations[n];
    return `<div class="eco-test eco-test-${n}">
      <div class="eco-control-label">${sim.label}</div>
      <div class="eco-picks" role="group" aria-label="${sim.label}">${sim.options.map(([a,b],i)=>
        `<button type="button" data-eco-test="${i}" aria-pressed="false">${b?`<span>${a}</span><strong>${b}</strong>`:a}</button>`).join('')}</div>
      <div aria-live="polite" class="eco-test-answer"></div>
    </div>`;
  }
  function demonstrate(box,n,i) {
    const [a,b,c]=situations[n].results[i];
    box.querySelectorAll('[data-eco-test]').forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)));
    const answer=box.querySelector('.eco-test-answer');
    answer.innerHTML = n===4 ? `<ol class="eco-flow">
        <li><span>트리거 · 시작</span><b>매일 오전 9시</b></li>
        <li><span>조건 · 월~금인가요?</span><b>${a}</b></li>
        <li class="${i===1?'eco-skip':''}"><span>작업 · 알림</span><b>${b}</b></li></ol><p>${c}</p>`
      : `<p><b>${a}</b>　${b}</p>`;
  }
  function studyPanel(n) {
    const s=scenes[n];
    return `<div id="eco-study" hidden>
      <h4 tabindex="-1">${s.study}</h4>
      ${s.terms.map(([q,a],i)=>`<details${i===0?' open':''}><summary>${q}</summary><p>${a}</p></details>`).join('')}
      ${n?'':`<h4>다른 앱은 언제 쓸까요?</h4>
        <div class="eco-more-apps">
          <div role="group" aria-label="다른 앱 고르기">${optional.map(id=>nodeButton(id)).join('')}</div>
          <div class="eco-node-info" aria-live="polite"></div>
        </div>`}
      <div class="eco-guides"><b>관련 기능</b>${s.guides.map(guideButton).join('')}</div>
      <div class="eco-guides"><b>Microsoft</b>${s.links.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('')}</div>
      <button type="button" data-eco-study aria-expanded="false" aria-controls="eco-study">설명 접고 돌아가기 ↑</button>
    </div>`;
  }
  function quiz(n) {
    const s=scenes[n];
    return `<div class="eco-quiz" role="group" aria-labelledby="eco-question">
      <h4 id="eco-question"><span>문제 ${n} / 4</span>${s.question}</h4>
      <div class="eco-choices">${s.choices.map((choice,i)=>`<button type="button" data-eco-choice="${i}">${choice}</button>`).join('')}</div>
      <div class="eco-result" role="status" aria-live="polite" aria-atomic="true"></div>
    </div>`;
  }
  function read() {
    let saved;
    try { saved=JSON.parse(storage().getItem(key)); } catch { /* The course also works without storage. */ }
    const current=Number.isInteger(saved?.current) && scenes[saved.current] ? saved.current : 0;
    const answers=scenes.map((s,i)=>{
      const a=saved?.answers?.[i];
      return Number.isInteger(a) && s.choices?.[a] ? a : null;
    });
    return {current,answers};
  }
  window.mountEcosystem=function(root){
    let state=read();
    let active='account',other=optional[0],examples=[0,0,1,0,0];
    root.innerHTML=`<div class="eco-wrap"><div class="eco-scene">
      <div class="eco-menu" role="group" aria-label="업무별 사례">
        ${scenes.map((s,i)=>`<button type="button" data-eco-scene="${i}"><span>0${i+1}</span>${s.nav}<small></small></button>`).join('')}
      </div>
      <div class="eco-body"></div>
    </div></div>`;
    const $=s=>root.querySelector(s);
    const $$=s=>root.querySelectorAll(s);
    const focusScene=()=>{
      $('.eco-scene h3').focus({preventScroll:true});
      const target=root.clientWidth<=570 ? $('.eco-body') : $('.eco-scene');
      target.scrollIntoView({block:'start',behavior:'instant'});
    };
    window.focusEcosystem=focusScene;
    function save(){
      try{storage().setItem(key,JSON.stringify(state))}catch{ /* Preserve changes in this tab. */ }
    }
    function update(){
      const correct=scenes.filter((s,i)=>s.choices && state.answers[i]===s.answer).length;
      $('.eco-count').textContent=`정답 ${correct} / 4`;
      $$('[data-eco-scene]').forEach((button,i)=>{
        const answer=state.answers[i];
        const ok=answer!==null && answer===scenes[i].answer;
        button.setAttribute('aria-pressed',String(i===state.current));
        button.classList.toggle('eco-retry',answer!==null&&!ok);
        const mark=button.querySelector('small');
        mark.textContent=answer===null?'':ok?'✓':'↻';
        button.setAttribute('aria-label',`${scenes[i].nav}${answer===null?'':ok?' 정답':' 재도전'}`);
      });
      window.dispatchEvent(new CustomEvent('ecoprogress',{detail:{correct,total:4}}));
    }
    function feedback(){
      const n=state.current,s=scenes[n];
      const choice=state.answers[n];
      const answered=choice!==null,right=choice===s.answer;
      $('.eco-choices').hidden=answered;
      $('.eco-result').innerHTML=answered?`<div class="eco-response ${right?'':'eco-wrong'}">
        <div><strong>${right?'맞았습니다':'정답 확인'} · ${s.choices[s.answer]}</strong><p>${s.why}</p></div>
        <button type="button" data-eco-again>다시 풀기</button>
      </div>`:'';
    }
    function show(){
      const n=state.current,s=scenes[n],next=scenes[n+1];
      const [app,index]=s.guides[0];
      $('.eco-body').innerHTML=`
        <div class="eco-heading"><h3 tabindex="-1">${s.title}</h3><span class="eco-count"></span></div>
        <p class="eco-intro">${s.intro}</p>
        ${n?experiment(n):appMap()}
        ${n?quiz(n):''}
        ${n?`<p class="eco-limit"><strong>한계</strong>　${s.limit}</p>`:''}
        <div class="eco-tail">
          <button type="button" data-eco-study aria-controls="eco-study" aria-expanded="false">더 알아보기 · ${n?'질문 5개':'질문 5개와 다른 앱 6개'} ↓</button>
          ${!next?'<button type="button" data-popup="records">네 가지 기록 비교</button>':''}
          ${n?guideButton([app,index,'기능 찾기']):'<a class="eco-login" href="https://www.microsoft365.com/" target="_blank" rel="noopener noreferrer">Microsoft 365 열기 ↗</a>'}
          ${next?`<button type="button" data-eco-next>다음 · ${next.nav} →</button>`:'<a class="eco-exit" href="#/lesson/1/structure">Lists 원리 보기 →</a>'}
        </div>
        ${studyPanel(n)}`;
      if(n){
        demonstrate($('.eco-test'),n,examples[n]);
        feedback();
      }else{
        selectApp($('.eco-map'),active);
        selectApp($('.eco-more-apps'),other);
      }
      update();
    }
    function fit(){
      const scene=$('.eco-scene');
      const top=document.getElementById('mast')?.offsetHeight||0;
      if(scene.offsetHeight<=innerHeight-top-12 && (scene.getBoundingClientRect().top<top||scene.getBoundingClientRect().bottom>innerHeight)){
        scene.scrollIntoView({block:'start',behavior:'instant'});
      }
    }
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b)return;
      const d=b.dataset;
      if('ecoNext'in d||'ecoScene'in d){
        state.current='ecoNext'in d?state.current+1:Number(d.ecoScene);
        save();show();focusScene();
      }else if('ecoNode'in d){
        const more=b.closest('.eco-more-apps'),box=more||$('.eco-map');
        if(more)other=d.ecoNode;else active=d.ecoNode;
        selectApp(box,d.ecoNode);
        if(!more)fit();
        box.querySelector('.eco-node-info').scrollIntoView({block:'nearest',behavior:'instant'});
      }else if('ecoTest'in d){
        const i=Number(d.ecoTest);
        examples[state.current]=i;
        demonstrate($('.eco-test'),state.current,i);
        fit();
        $('.eco-test-answer').scrollIntoView({block:'nearest',behavior:'instant'});
      }else if('ecoChoice'in d||'ecoAgain'in d){
        const retry='ecoAgain'in d;
        state.answers[state.current]=retry?null:Number(d.ecoChoice);
        if(state.current===4){
          examples[4]=retry?0:1;
          demonstrate($('.eco-test'),4,examples[4]);
        }
        save();feedback();update();fit();
        $(retry?'[data-eco-choice]':'[data-eco-again]').focus({preventScroll:true});
        $('.eco-quiz').scrollIntoView({block:'nearest',behavior:'instant'});
      }else if('ecoStudy'in d){
        const readMore=$('#eco-study'),open=readMore.hidden;
        readMore.hidden=!open;
        $$('[data-eco-study]').forEach(button=>button.setAttribute('aria-expanded',String(open)));
        $('.eco-tail [data-eco-study]').textContent=open?'설명 접기 ↑':`더 알아보기 · ${state.current?'질문 5개':'질문 5개와 다른 앱 6개'} ↓`;
        if(open){
          readMore.querySelector('h4').focus({preventScroll:true});
          readMore.scrollIntoView({block:'start',behavior:'instant'});
        }else focusScene();
      }
    });
    window.resetEcosystem=()=>{
      try{storage().removeItem(key)}catch{ /* No storage available. */ }
      state={current:0,answers:scenes.map(()=>null)};
      active='account';other=optional[0];examples=[0,0,1,0,0];
      show();
    };
    show();
  };
})();
