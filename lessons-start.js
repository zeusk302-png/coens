window.classroom=window.classroom||{};

window.classroom[1]={
  goal:'회사 계정으로 쓰는 앱과 자료가 있는 곳을 구별하고, 교재에서 픽업 요청 한 건을 접수한 뒤 다시 찾습니다.',
  bring:'오늘은 설명과 실습 110분, 휴식 10분입니다. 이 교재만 열어 두세요. 회사 계정에 로그인하거나 Azure에 가입할 필요가 없습니다. 85분부터 이 페이지의 가상 대장에 픽업 한 건을 남깁니다.',
  finish:'공항 픽업 차량 변경 한 건을 저장하고 제목을 다시 열어 ‘접수’를 확인했다면 오늘 할 일은 끝났습니다. 2회차에는 미리 준비한 세 건을 바탕으로 열을 만들고 요청을 여덟 건까지 늘립니다. 오늘의 연습값은 자동으로 넘어가지 않습니다.',
  blocks:[
    {
      id:'opening',minutes:5,title:'한 통의 메일로 시작하는 아홉 번의 수업',pics:['apps'],
      why:'비행기가 두 시간 늦어집니다. 팀에 소식을 전한 뒤, 교대하는 동료가 차량 배정까지 끝났는지 어디서 확인할 수 있을까요?'
    },
    {
      id:'cloud',minutes:10,title:'Azure와 Microsoft 365는 어떻게 연결될까요?',pics:['apps'],
      why:'Microsoft 365(마이크로소프트 365, 줄여서 M365)는 회사에서 메일을 읽고, 문서를 만들고, 팀원과 일할 때 쓰는 앱과 서비스 모음입니다. 앱은 일할 때 여는 프로그램입니다. 같은 회사 계정으로 여러 앱을 열 수 있는 이유부터 살펴봅니다.'
    },
    {
      id:'office',minutes:10,title:'Microsoft 365 앱은 어떤 일을 나눠 맡을까요?',pics:['apps','teams-channel'],
      why:'도착 시각은 메일에서 확인하고, 바뀐 사실은 팀에 알립니다. 다음 근무자가 배차 진행 상황을 확인할 수 있게 대장에도 한 줄 남깁니다. 그림에서 누구의 손을 거쳐 기록이 생기는지 따라가 보세요.'
    },
    {
      id:'files',minutes:10,title:'팀의 원본과 Power Automate의 역할',pics:['teams-sharepoint','sp-site','flow-branch'],
      why:'팀이 함께 고치는 자료를 원본이라고 부르겠습니다. Teams에서 원본을 여는 것과 파일을 새로 올리는 것에는 어떤 차이가 있을까요?'
    },
    {
      id:'case',minutes:10,title:'공항 도착 변경을 다음 근무자에게 알리기',pics:['teams-chat','lists-three'],
      why:'본점 직원이 어제 받은 요청을 오늘 아침 다른 직원에게 넘깁니다. 대화만 남긴 경우와 업무 대장도 함께 쓴 경우를 비교해 봅니다.'
    },
    {
      id:'compare',minutes:10,title:'Excel로 계산하고 Lists로 진행 상황 보기',pics:['lists-three'],
      why:'픽업에 드는 비용을 알고 싶을 때와, 누가 배차 회신을 기다리는지 알고 싶을 때는 확인할 내용이 다릅니다. 같은 요청을 두 가지 방식으로 정리해 봅시다.'
    },
    {
      id:'read',minutes:5,title:'완성된 대장 세 줄 읽기와 질문',pics:['lists-three'],
      why:'다음은 12월 23일 오전 10시의 완성 예시입니다. 세 분을 위한 업무지만 픽업, 숙소, 집결지 안내는 각각 따로 확인할 일이어서 세 줄입니다. 지금은 눈으로만 봅니다.'
    },
    {
      id:'tour',minutes:15,title:'Lists를 배우는데 왜 SharePoint부터 열까요?',pics:['sp-site','lists-start','lists-status','lists-empty'],
      why:'다음 근무자가 같은 대장을 열어야 하기 때문입니다. SharePoint에서 어느 팀의 자료인지 먼저 확인한 뒤, 그 안에서 Lists로 요청을 관리합니다. 지금은 사진을 보면서 위치만 익힙니다.'
    },
    {
      id:'practice',minutes:15,title:'직접 실습 · 픽업 한 건 저장하고 다시 찾기',pics:['lists-first','lists-save'],
      why:'메일이 처음 도착했던 시점으로 돌아갑니다. 아직 차량 업체에 문의하기 전이니 상태는 ‘접수’입니다. 가상 대장에는 제목과 상태만 남깁니다.',
      virtual:[
        '가상 실습에서 업무요청_03의 ‘+ 신규’를 누릅니다. 같은 제목이 이미 한 줄 보이면 새로 만들지 말고 그 제목을 여세요.',
        '제목에 ‘공항 픽업 차량 변경’을 적습니다. ‘예시 제목 넣기’를 눌러도 됩니다.',
        '상태가 ‘접수’인지 확인하고 ‘저장’을 한 번 누릅니다. 대장에 한 줄이 생깁니다.',
        '표에서 ‘공항 픽업 차량 변경’ 제목을 다시 누릅니다. 제목과 접수를 확인한 뒤 ‘닫기’를 누르면 끝입니다.'
      ]
    },
    {
      id:'observe',minutes:10,title:'완성 예시로 담당자·마감일·필터 살펴보기',pics:['lists-three','lists-filtered','lists-clear'],
      why:'이번에는 다음 날 아침의 대장 세 줄을 봅니다. 업체에 변경을 요청한 뒤 담당자가 상태를 ‘진행’으로 고쳤습니다. 내 연습 대장에 방금 저장한 ‘접수’는 그대로입니다.'
    },
    {
      id:'catchup',minutes:5,title:'놓친 부분 다시 보기와 자유 질문',pics:['lists-first'],
      why:'처음 저장한 한 건을 다시 찾을 시간입니다. 이미 제목과 상태를 확인했다면 화면을 그대로 두고 궁금한 점을 이야기해 주세요.',
      virtual:['같은 교재 탭에서 실습을 다시 엽니다. 창만 닫았다면 앞서 입력한 내용이 남아 있습니다.','한 줄이 보이면 제목을 열고 ‘접수’를 확인합니다. 새로고침해서 비었다면 ‘+ 신규’와 ‘예시 제목 넣기’로 픽업 한 건을 다시 저장해도 됩니다.']
    },
    {
      id:'close',minutes:5,title:'오늘 남긴 한 건과 다음 시간의 대장',pics:['lists-three'],
      why:'“도착은 20시로 바뀌었고, 배차가 가능한지는 아직 답을 기다립니다.” 이 한 문장을 다음 근무자가 어디서 확인할 수 있을지 떠올려 보세요.'
    }
  ],
  sources:[
    ['Microsoft 365와 Azure의 연결','https://learn.microsoft.com/ko-kr/microsoft-365/enterprise/azure-integration?view=o365-worldwide'],
    ['조직의 계정·사용권·구독·테넌트','https://learn.microsoft.com/ko-kr/microsoft-365/enterprise/subscriptions-licenses-accounts-and-tenants-for-microsoft-cloud-offerings?view=o365-worldwide'],
    ['Azure AD의 새 이름 Microsoft Entra ID','https://learn.microsoft.com/ko-kr/entra/fundamentals/new-name'],
    ['회사 계정의 SSO와 앱 로그인','https://learn.microsoft.com/ko-kr/entra/identity/enterprise-apps/what-is-single-sign-on'],
    ['Azure App Service와 회사 계정 로그인','https://learn.microsoft.com/ko-kr/azure/app-service/configure-authentication-provider-aad'],
    ['Microsoft Graph를 통한 목록 항목 조회','https://learn.microsoft.com/ko-kr/graph/api/listitem-list?view=graph-rest-1.0'],
    ['Exchange Online과 Outlook','https://learn.microsoft.com/ko-kr/exchange/exchange-online'],
    ['SharePoint에서 자동화가 시작되는 조건','https://learn.microsoft.com/en-us/sharepoint/dev/business-apps/power-automate/sharepoint-connector-actions-triggers'],
    ['Microsoft Forms 응답과 Power Automate','https://learn.microsoft.com/ko-kr/power-automate/forms/overview'],
    ['업무용 입력 화면을 만드는 Power Apps','https://learn.microsoft.com/ko-kr/power-apps/powerapps-overview'],
    ['보고서와 차트를 만드는 Power BI','https://learn.microsoft.com/ko-kr/power-bi/fundamentals/power-bi-overview'],
    ['Power Platform 제품과 기능','https://learn.microsoft.com/ko-kr/power-platform/'],
    ['Planner에서 팀 작업 관리','https://support.microsoft.com/ko-kr/planner'],
    ['To Do에서 개인 할 일 관리','https://support.microsoft.com/ko-kr/todo'],
    ['OneNote로 필기하기','https://support.microsoft.com/ko-kr/onenote'],
    ['Loop의 공동 작업','https://support.microsoft.com/ko-kr/loop'],
    ['Microsoft Copilot 개요','https://learn.microsoft.com/ko-kr/copilot/overview'],
    ['Power Automate에서 문구 작성하기','https://learn.microsoft.com/ko-kr/power-automate/data-operations'],
    ['개인 계정과 회사 계정 구별하기','https://support.microsoft.com/ko-kr/accounts-billing/manage/what-s-the-difference-between-a-microsoft-account-and-a-work-or-school-account'],
    ['Teams 채팅과 채널의 파일 저장 위치','https://support.microsoft.com/ko-kr/teams/files/file-storage-in-microsoft-teams'],
    ['Teams의 목록과 SharePoint 접근 권한','https://support.microsoft.com/ko-kr/teams/platform/get-started-with-lists-in-teams'],
    ['Power Automate 작업이 시작되는 방식','https://learn.microsoft.com/ko-kr/power-automate/overview-cloud'],
    ['Power Automate 사용권과 연결 범위','https://learn.microsoft.com/ko-kr/power-platform/admin/power-automate-licensing/types'],
    ['빈 목록 만들기와 저장 위치','https://support.microsoft.com/ko-kr/sharepoint/lists/data-and-lists/create-a-list'],
    ['목록에 열 추가하기','https://support.microsoft.com/ko-kr/sharepoint/lists/data-and-lists/create-a-column-in-a-list-or-library'],
    ['선택 항목·사용자·날짜 열 설정','https://support.microsoft.com/ko-kr/sharepoint/lists/data-and-lists/list-and-library-column-types-and-options'],
    ['새 항목 추가와 기존 항목 편집','https://support.microsoft.com/ko-kr/sharepoint/lists/data-and-lists/add-edit-or-delete-list-items'],
    ['필터와 보기 사용하기','https://support.microsoft.com/ko-kr/sharepoint/data-and-lists/use-filtering-to-modify-a-sharepoint-view']
  ]
};
