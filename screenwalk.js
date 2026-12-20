(()=>{
  'use strict';
  // Only read fixed example values. No live account, workbook or storage access.
  const source={
    newList:['목록 만들기','lists/data-and-lists/create-a-list'],
    fields:['열 형식 및 옵션','lists/data-and-lists/list-and-library-column-types-and-options'],
    columns:['열 만들기','lists/data-and-lists/create-a-column-in-a-list-or-library'],
    items:['항목 추가와 편집','lists/data-and-lists/add-edit-or-delete-list-items'],
    form:['새 항목 양식','lists/data-and-lists/add-list-items'],
    filter:['보기 필터링','data-and-lists/use-filtering-to-modify-a-sharepoint-view']
  };
  const examples={
    site:['sharepoint-new-list-001','영문 사이트의 New → List 위치입니다. 새로 만들기 → 목록을 찾으세요.'],
    where:['create-list-from-lists-app','Lists 앱 예시의 ‘내 목록’을 수업에서는 교육용 팀 사이트로 변경합니다.'],
    column:['spo-create-a-column','이름과 종류 칸을 보세요. ‘한 줄 텍스트’를 그대로 쓰지 않습니다.'],
    choice:['sp-addcolumns-choice','기본 선택 1·2·3 대신 접수·진행·완료를 씁니다. 기본값 위치도 확인하세요.'],
    form:['spolistsstandardlistform','다른 목록의 새 항목 양식입니다. 우리 목록에는 직접 만든 열이 표시됩니다.'],
    filter:['sharepoint-column-heading-filter-by-menu-option-001','‘비용 유형’의 열 메뉴입니다. 수업에서는 ‘상태’ 열을 엽니다.']
  };
  const dimensions={site:[352,323],where:[855,872],column:[284,459],choice:[294,500],form:[435,536],filter:[290,227]};
  const heading='업무요청_03',site='교육용 팀 사이트';
  const rows=window.requestSeed || [
    {title:'회의실 프로젝터 점검',status:'진행',person:'본인',date:'2026-12-22'},
    {title:'화상회의 계정 확인',status:'접수',person:'본인',date:'2026-12-23'},
    {title:'안내문 오탈자 수정',status:'완료',person:'짝',date:'2026-12-21'}
  ];
  const hot=(title,label=title)=>`<button type="button" class="sw-hot" data-sw="act" aria-label="${label}">${title}</button>`;
  const entry=(key,value)=>`<div class="sw-entry"><b>${key}</b><div class="sw-input">${value}</div></div>`;
  const tags={접수:'received', 진행:'active', 완료:'done'};
  const status=value=>`<span class="sw-tag sw-${tags[value]}">${value}</span>`;
  const toggle=key=>`<div class="sw-switch"><span>${key}</span><b>아니요</b></div>`;
  const panel=(label,fields,action='저장')=>`<div class="sw-sheet"><h4>${label}</h4>${fields}${action?`<div class="sw-save">${hot(action)}<span>취소</span></div>`:''}</div>`;
  const menu=(heading,items)=>`<div class="sw-menu"><b>${heading}</b>${items.map(t=>`<div>${t}</div>`).join('')}</div>`;
  const app=(label,content,tools='')=>`<div class="sw-bar"><span class="sw-waffle" aria-hidden="true"></span><b>${label}</b>${tools}</div><div class="sw-canvas">${content}</div>`;
  const sp=(content,tools)=>app('SharePoint',content,tools);
  const lists=content=>app('Microsoft Lists',content);
  const workspace=content=>`<div class="sw-site"><span aria-hidden="true">교</span><strong>${site}</strong></div>${content}`;
  const frame=(hint,screen)=>({hint,screen});
  const fieldNames=['제목','상태','담당자','마감일'];
  const statusFields=['접수','진행','완료'];
  const grid=(count=0,cols=4,focus='',edits=0,filled=true)=>{
    const listRows=rows.slice(0,count).map((r,n)=>{
      const current=(n===0&&edits>=1)||(n===2&&edits===2)?r.status:'접수';
      const values=[focus==='open'+n?hot(r.title):r.title,status(current),filled?r.person:'',filled?r.date:''];
      return `<tr>${values.slice(0,cols).map((v,j)=>`<td data-name="${fieldNames[j]}">${v||'<span class="sw-blank">비어 있음</span>'}</td>`).join('')}</tr>`;
    }).join('');
    const headings=fieldNames.slice(0,cols).map((field,j)=>`<th scope="col">${j===1&&focus==='filter'?hot('상태 ﹀','상태 열 메뉴'):field}</th>`).join('');
    return lists(`<div class="sw-path">${site}</div><h4>${heading}</h4>
      <div class="sw-toolbar">${focus==='new'?hot('＋ 새 항목 추가'):'<span>＋ 새 항목 추가</span>'}<span>그리드 보기에서 편집</span></div>
      ${focus==='clear'?`<div class="sw-filters"><span>상태　접수 또는 진행</span>${hot('필터 지우기')}</div>`:''}
      <table aria-label="안내용 업무요청대장"><thead><tr>${headings}${focus==='column'?`<th>${hot('＋ 열 추가')}</th>`:''}</tr></thead>
      <tbody>${listRows||`<tr><td class="sw-empty" colspan="${cols+(focus==='column'?1:0)}">등록한 항목이 없습니다.</td></tr>`}</tbody></table>
      <div class="sw-bottom"><span>${focus==='clear'?'2건 표시 · 원본 3건':count+'건'}</span>
      ${focus==='check'?hot('확인하고 계속'):focus==='finish'?hot('수업으로 돌아가기'):''}</div>`);
  };
  const fieldType=selected=>lists(menu('열 추가',['한 줄 텍스트','선택','사용자 또는 그룹','날짜 및 시간'].map(t=>t===selected?hot(t):t)));
  const columnSheet=(key,type,extra)=>lists(panel('열 만들기',entry('이름',key)+entry('종류',type)+extra));
  const form=(index,mode,fieldCount=4,value='접수',stateAfter='')=>{
    const r=rows[index];
    const view=mode==='view', choice=mode==='change'||mode==='pick';
    const lookup=mode==='lookup'||mode==='search', date=mode==='date';
    const step=choice||lookup||date;
    let person=view?'비어 있음':r.person;
    if(mode==='lookup')person=hot('이름 또는 전자 메일 주소 입력');
    if(mode==='search')person=`<div class="sw-match">${hot(`${r.person} · 교육용 계정`)}</div>`;
    const state=mode==='change'?hot(value+' ﹀',value+' 상태 열기'):mode==='pick'?
      `<div class="sw-options">${statusFields.map(t=>t===stateAfter?hot(t):status(t)).join('')}</div>`:status(value);
    const fields=entry('제목',r.title)+entry('상태',state)+(fieldCount===4?
      entry('담당자',person)+entry('마감일',date?hot(r.date):view||lookup?'비어 있음':r.date):'');
    const caption=view?'항목 보기':mode==='edit'||choice||(index===0&&fieldCount===4)?'항목 편집':'새 항목';
    return lists(panel(caption,fields,view?'편집':step?'':'저장'));
  };
  const stage=(title,why,help,ref,pic,frames)=>({title,why,help,ref,pic,frames});
  const cardGrid=options=>`<div class="sw-tiles">${options.map(t=>`<div>${t}</div>`).join('')}</div>`;
  const siteHome=tools=>sp(workspace(`<h4>홈</h4><div class="sw-path">문서　·　사이트 콘텐츠</div>`),tools);
  const contents=focus=>sp(workspace(`<h4>사이트 콘텐츠</h4>
    <div class="sw-toolbar">${focus?'<span>＋ 새로 만들기</span>':hot('＋ 새로 만들기 ﹀','새로 만들기')}</div>
    <div class="sw-site-list"><div>문서<span>문서 라이브러리</span></div><div>사이트 페이지<span>라이브러리</span></div>
    ${focus?`<div>${hot(heading)}<span>목록</span></div>`:''}</div>`));
  const screens = [
    stage('회사 계정과 앱 확인',
      '개인용 Office와 회사의 앱 사용 권한은 별개입니다. 이 예시는 회사 계정으로 로그인한 뒤의 모습입니다.',
      '프로필의 주소와 조직이 다르면 회사 계정으로 전환하세요. 회사 계정이 없다면 이 예시와 가상 대장만으로 진행할 수 있습니다.',
      'newList','',[
        frame('회사 계정으로 로그인한 뒤 프로필을 열어 조직과 주소를 확인하세요.',
          app('Microsoft 365','<div class="sw-path">www.microsoft365.com</div><h4>홈</h4><div class="sw-launch"><span>앱</span><div><b>모든 앱</b><p>Teams　·　OneDrive　·　SharePoint　·　Lists</p></div></div>',hot('프로필'))),
        frame('회사 또는 학교 계정인지 보고 앱 메뉴를 엽니다. 여기에는 이름이나 암호를 입력하지 않습니다.',
          app('Microsoft 365',`<div class="sw-account"><b>내 계정</b><span>회사 또는 학교 계정</span><span>현재 조직 · 교육용 조직</span></div>${hot('앱')}`))
      ]),
    stage('교육용 사이트 열기',
      'SharePoint에는 팀별로 사이트가 있습니다. 목록을 만들 사이트부터 찾으세요. 회사에서 받은 주소로 바로 들어가도 됩니다.',
      '앱이 안 보이면 모든 앱에서 찾으세요. 사이트가 안 보이면 안내받은 주소와 로그인한 조직을 확인하세요.',
      'newList','site',[
        frame('앱 시작 관리자나 모든 앱에서 SharePoint를 선택합니다.',
          app('Microsoft 365',`<h4>모든 앱</h4>${cardGrid(['Teams','OneDrive',hot('SharePoint'),'Lists'])}`)),
        frame('교육 안내에 적힌 팀 사이트를 엽니다. 실제 사이트 이름은 회사에 확인하세요.',
          sp(`<h4>사이트</h4>${cardGrid([hot(site),'다른 팀 사이트'])}`)),
        frame('사이트 이름을 확인하고 설정을 엽니다. 홈에 새로 만들기가 보이면 바로 사용해도 됩니다.',
          siteHome(hot('설정'))),
        frame('설정 메뉴에서 사이트 콘텐츠를 엽니다.',
          sp(menu('설정',['페이지 추가',hot('사이트 콘텐츠'),'사이트 정보'])))
      ]),
    stage('새 목록 만들기',
      '사이트 콘텐츠는 이 사이트가 관리하는 목록과 문서 라이브러리를 모아 보여 줍니다.',
      '새로 만들기에 목록이 보이지 않으면 생성 권한을 확인하세요. 내 번호의 예비 목록이 있다면 8단계로 이동합니다.',
      'newList','site',[
        frame('사이트 콘텐츠 위쪽에서 새로 만들기를 누릅니다.',contents(false)),
        frame('파일을 모으는 문서 라이브러리와 구별해 목록을 고릅니다.',
          sp(workspace(menu('새로 만들기',[hot('목록'),'문서 라이브러리','페이지']))))
      ]),
    stage('빈 목록 선택',
      '빈 목록은 요청이 없는 대장입니다. 기본으로 제공되는 제목을 쓰고 필요한 열만 더합니다.',
      '기존 목록에서 만들기는 열 구성을 복사합니다. Excel·CSV에서 시작하면 별개의 새 목록이 생기므로 오늘은 사용하지 않습니다.',
      'newList','',[
        frame('목록 만들기에서 빈 목록을 고르세요.',
          sp(`<h4>목록 만들기</h4>${cardGrid([hot('빈 목록'),'기존 목록에서','Excel에서','CSV에서'])}`))
      ]),
    stage('이름과 저장 위치 확인',
      'SharePoint에서 시작하면 현재 사이트에 만들어집니다. 사이트 탐색에 표시는 왼쪽 메뉴에 바로가기를 둘지 정하는 옵션입니다.',
      '이름이 겹치면 내 번호와 기존 목록을 확인하세요. ‘Lists 앱에서’를 눌러 저장 위치 선택 화면을 비교할 수 있습니다.',
      'newList','where',[
        frame('이름을 업무요청_03처럼 입력합니다. 03을 내 자리 번호로 바꾸고 만들기를 누르세요.',
          sp(panel('빈 목록',entry('현재 사이트',site)+entry('이름','업무요청_03')+
            '<p class="sw-path">□ 사이트 탐색에 표시</p>','만들기')))
      ]),
    stage('상태 열의 형식 선택',
      '제목은 한 줄 텍스트입니다. 상태는 접수·진행·완료 중 하나로 통일하려고 선택 형식을 씁니다.',
      '열 추가가 없다면 오른쪽 끝까지 확인하세요. 항목만 편집할 수 있는 권한으로는 새 열을 만들 수 없습니다.',
      'columns','column',[
        frame('기본 제목 열은 그대로 두고 머리글 오른쪽에서 열 추가를 누릅니다.',grid(0,1,'column')),
        frame('선택 형식을 고릅니다. 다음 버튼이 나타나면 눌러 이름과 선택지를 설정합니다.',fieldType('선택'))
      ]),
    stage('선택지와 기본값 설정',
      '기본값은 새 요청을 열었을 때 처음 보이는 값입니다. 실제 Lists에서는 저장하기 전에도 다른 선택지로 바꿀 수 있습니다.',
      '기본 선택지는 지우고 세 값을 하나씩 적으세요. 복수 선택과 직접 입력은 다른 설정입니다. 둘 다 꺼졌는지 확인하세요.',
      'fields','choice',[
        frame('열 이름은 상태입니다. 세 선택지를 넣고 기본값을 접수로 둔 뒤 저장하세요.',
          lists(panel('열 만들기',entry('이름','상태')+entry('선택',`<div class="sw-options">${statusFields.map(status).join('')}</div>`)+
            entry('기본값','접수')+toggle('직접 값 추가')+toggle('복수 선택 허용'))))
      ]),
    stage('첫 요청 접수',
      '저장하면 항목 한 건이 생깁니다. 실제 제목은 직접 쓰며 중복 저장될 수 있습니다. 가상 대장의 순서 제한은 연습 규칙입니다.',
      '0건이면 목록 이름과 필터를 먼저 확인하세요. 예비 목록에서 담당자·마감일이 필수라면 본인과 2026년 12월 22일을 채우세요.',
      'form','form',[
        frame('첫 요청을 넣으려면 목록 위쪽의 새 항목 추가를 누릅니다.',grid(0,2,'new')),
        frame('제목에 회의실 프로젝터 점검을 쓰고 접수로 한 번만 저장합니다.',form(0,'new',2)),
        frame('실제 목록을 새로 고쳐도 첫 제목과 접수 한 건이 남아 있는지 확인하세요. 예비 목록은 11단계로 넘어갑니다.',grid(1,2,'check'))
      ]),
    stage('담당자 한 명 지정',
      '여러 값을 고를 수 있는지와 그룹을 고를 수 있는지는 별개입니다. 개인 한 명을 지정하기 위해 두 옵션을 구분합니다.',
      '‘사용자’, ‘개인 또는 그룹’으로 보일 수 있습니다. 추가 옵션에 그룹 선택 허용이 있다면 끄고, 없으면 개인 계정 한 명을 고르세요.',
      'fields','column',[
        frame('담당자로 사용할 새 열을 추가합니다. 예비 목록에 이미 있는 열은 다시 만들지 마세요.',grid(1,2,'column')),
        frame('주소록에서 사람을 찾을 수 있도록 사용자 또는 그룹을 선택하세요.',fieldType('사용자 또는 그룹')),
        frame('이름에 담당자를 입력하고 복수 선택을 끕니다. 그룹 허용 옵션이 있으면 끕니다.',
          columnSheet('담당자','사용자 또는 그룹',toggle('복수 선택 허용')+toggle('그룹 선택 허용')))
      ]),
    stage('날짜만 기록하는 열',
      '문자로 적은 날짜와 달리 날짜 열은 달력과 기한 비교에 쓸 수 있습니다. 열을 추가해도 요청은 여전히 한 건입니다.',
      '날짜만 또는 시간 포함 안 함을 선택하세요. 열에 오늘 날짜가 자동으로 들어가면 기본값을 확인하세요.',
      'fields','column',[
        frame('마감일을 담을 열을 추가합니다.',grid(1,3,'column',0,false)),
        frame('형식은 날짜 및 시간을 고릅니다.',fieldType('날짜 및 시간')),
        frame('이름은 마감일입니다. 시간 포함을 끄고 저장합니다.',columnSheet('마감일','날짜 및 시간',toggle('시간 포함')))
      ]),
    stage('첫 항목 편집과 계정 검색',
      '담당자로 지정하는 일과 대장에 대한 접근 권한을 주는 일은 다릅니다. 실제 화면에서 내 계정을 찾아 선택하세요.',
      '제목을 눌러도 편집이 안 보이면 행 옆의 선택 원을 누르고 메뉴에서 편집을 고르세요. 사람이 안 보이면 조직과 검색 범위를 확인합니다.',
      'items','',[
        frame('항목을 새로 만들지 말고 기존 프로젝터 점검의 제목을 엽니다.',grid(1,4,'open0',0,false)),
        frame('편집으로 들어가 빈 두 칸을 채우겠습니다.',form(0,'view')),
        frame('담당자 칸에 본인의 이름이나 전자 메일 주소를 입력합니다. 여기서는 강조된 칸을 누릅니다.',form(0,'lookup')),
        frame('검색 결과에서 본인 계정을 선택하세요. 실제 화면에는 본인의 이름이 보입니다.',form(0,'search')),
        frame('마감일 칸의 달력에서 2026년 12월 22일을 선택합니다.',form(0,'date')),
        frame('접수 상태를 유지하고 저장합니다. 네 열에 값을 모두 채워도 요청은 한 건입니다.',form(0,'edit'))
      ]),
    stage('두 건 추가와 짝 검색',
      '새 항목을 저장할 때마다 행이 늘어납니다. 지금은 세 요청 모두 접수입니다. 담당자와 날짜는 제목으로 대조하세요.',
      '동명이인은 회사 계정으로 구별하세요. 짝이 검색되지 않으면 사용할 수 있는 다른 교육용 계정을 확인하거나 가상 대장으로 연습하세요.',
      'form','form',[
        frame('두 번째 요청은 별개의 일입니다. 새 항목 추가를 누르세요.',grid(1,4,'new')),
        frame('화상회의 계정 확인은 본인이 맡습니다. 마감일 2026년 12월 23일을 확인하고 접수로 저장하세요.',form(1,'new')),
        frame('안내문을 고쳐 달라는 요청이 왔습니다. 새 항목을 추가하세요.',grid(2,4,'new')),
        frame('안내문 오탈자 수정을 입력하고 담당자 칸에서 짝의 이름을 검색하세요.',form(2,'lookup')),
        frame('검색 결과에서 짝의 계정을 선택하세요. 실제 회사 주소록에서 ‘짝’이라는 단어를 입력하는 것은 아닙니다.',form(2,'search')),
        frame('마감일은 2026년 12월 21일입니다. 짝의 계정이 맞으면 접수로 저장하세요.',form(2,'new'))
      ]),
    stage('기존 요청의 상태 수정',
      '이미 등록한 업무가 진척되면 기존 항목을 편집합니다. 요청이 두 번 바뀌어도 세 행은 그대로입니다.',
      '네 건 이상이라면 같은 제목을 새 항목으로 등록했는지 확인하세요. 다른 사람의 항목은 삭제하지 마세요.',
      'items','',[
        frame('세 요청 모두 접수인지 확인합니다. 점검을 시작했으니 프로젝터 점검을 열고 편집합니다.',grid(3,4,'open0')),
        frame('점검 항목의 상태를 엽니다.',form(0,'change')),
        frame('진행을 고릅니다.',form(0,'pick',4,'접수','진행')),
        frame('상태만 바뀌었는지 확인하고 저장합니다.',form(0,'edit',4,'진행')),
        frame('안내문을 다 고쳤습니다. 안내문 오탈자 수정을 열고 편집하세요.',grid(3,4,'open2',1)),
        frame('안내문 항목의 상태에서 완료를 고릅니다.',form(2,'pick',4,'접수','완료')),
        frame('저장합니다. 계정 확인은 계속 접수로 둡니다.',form(2,'edit',4,'완료'))
      ]),
    stage('미완료만 보기와 해제',
      '같은 열에서 접수와 진행을 고르면 둘 중 하나에 해당하는 요청이 남습니다. 필터는 항목을 삭제하거나 접근 권한을 바꾸지 않습니다.',
      '두 건이 남아도 제목을 대조하세요. 예상과 다르면 다른 열에 걸린 필터와 세 건의 상태를 확인하세요.',
      'filter','filter',[
        frame('미완료 제목을 예상한 다음 상태 열 머리글 옆의 메뉴를 누릅니다.',grid(3,4,'filter',2)),
        frame('상태를 가나다순으로 정렬하는 대신 필터링 기준을 선택합니다.',lists(menu('상태',['오름차순','내림차순',hot('필터링 기준'),'열 설정']))),
        frame('남길 상태 중 하나인 접수를 선택합니다.',lists(menu('상태 필터',[hot('□ 접수'),'□ 진행','□ 완료']))),
        frame('진행도 함께 선택하세요. 완료는 선택하지 않습니다.',lists(menu('상태 필터',['☑ 접수',hot('□ 진행'),'□ 완료']))),
        frame('접수와 진행만 선택했다면 적용합니다.',lists(panel('상태 필터','<div class="sw-checks">☑ 접수<br>☑ 진행<br>□ 완료</div>','적용'))),
        frame('프로젝터 점검과 계정 확인만 남았나요? 필터를 지우거나 필터 창에서 상태 조건을 해제하세요.',grid(2,4,'clear',2)),
        frame('완료된 안내문이 돌아왔습니다. 표시된 항목과 원본이 모두 세 건인지 확인합니다.',grid(3,4,'check',2))
      ]),
    stage('원본 대장 다시 찾기',
      '교육용 사이트에서 만든 목록은 설정의 사이트 콘텐츠에 남습니다. Lists 홈의 최근 목록이나 즐겨찾기에서도 찾을 수 있습니다.',
      '목록을 못 찾으면 로그인한 조직과 사이트 이름을 확인하세요. 실제 대장 탭에서 Ctrl + D로 즐겨찾기에 저장해 두세요.',
      'newList','',[
        frame('새 탭에서 교육용 팀 사이트를 다시 열었다고 가정합니다. 설정을 누르세요.',siteHome(hot('설정'))),
        frame('사이트 콘텐츠로 들어가세요.',sp(menu('설정',['페이지 추가',hot('사이트 콘텐츠'),'사이트 정보']))),
        frame('내 자리 번호로 끝나는 원래 목록을 엽니다. 여기서는 03번입니다.',contents(true)),
        frame('요청 세 건과 완료된 안내문이 보이면 성공입니다. 이 예시를 닫고 내 대장에서 같은 작업을 해 보세요.',grid(3,4,'finish',2))
      ])
  ];
  const alternate={
    2:stage('Lists 앱 열기','앱에서 먼저 목록을 시작하면 마지막에 어느 사이트에 저장할지 정합니다.','앱이 보이지 않으면 조직과 권한을 확인하세요. 안내받은 SharePoint 사이트에서 바로 만들 수도 있습니다.','newList','where',[
      frame('모든 앱에서 Lists를 고릅니다. 이 경로에서는 마지막에 저장할 사이트를 직접 고릅니다.',
        app('Microsoft 365',`<h4>모든 앱</h4>${cardGrid(['Teams','OneDrive','SharePoint',hot('Lists')])}`))
    ]),
    3:stage('Lists 홈에서 시작','새 목록 만들기를 시작합니다. 개인 공간과 팀 사이트는 저장 위치를 정할 때 구분합니다.','새 목록이 보이지 않으면 앱 이용 권한을 확인하고 교육용 사이트에서 시작해 보세요.','newList','where',[
      frame('Lists 홈에서 새 목록을 선택합니다.',lists(`<h4>내 목록</h4>${hot('＋ 새 목록')}<div class="sw-path">즐겨찾기　·　최근 목록</div>`))
    ]),
    4:{...screens[3],frames:[frame('빈 목록을 선택합니다.',lists(`<h4>목록 만들기</h4>${cardGrid([hot('빈 목록'),'기존 목록에서','Excel에서','CSV에서'])}`))]},
    5:stage('이름과 저장 위치 확인','Lists 앱에서는 저장 위치를 따로 고를 수 있습니다. 교육용 사이트에 두면 팀에서 같은 원본을 찾기 쉽습니다.','내 목록만 보이면 계정과 사이트의 생성 권한을 확인하세요. 내 목록에 저장해도 팀 사이트로 자동으로 옮겨지지 않습니다.','newList','where',[
      frame('업무요청_03처럼 이름을 쓰고 다음 위치에 저장을 엽니다.',lists(panel('빈 목록',entry('이름',heading)+entry('다음 위치에 저장',hot('내 목록 ﹀','저장 위치 선택')),''))),
      frame('내 목록 대신 교육용 팀 사이트를 고릅니다.',lists(menu('다음 위치에 저장',['내 목록',hot(site)]))),
      frame('내 번호와 사이트를 확인하고 만들기를 누릅니다. 이후에는 같은 목록 화면을 사용합니다.',lists(panel('빈 목록',entry('이름',heading)+entry('다음 위치에 저장',site),'만들기')))
    ])
  };

  const dialog=document.createElement('dialog');
  dialog.id='screenwalk';
  dialog.setAttribute('aria-labelledby','sw-header');
  dialog.innerHTML=`
    <div class="sw-top">
      <h2 id="sw-header">Lists 화면 따라가기</h2>
      <span class="sw-disclaimer">학습용 재현 · 실제 저장 안 됨</span>
      <button type="button" data-sw="zoom" aria-pressed="false">확대</button>
      <button type="button" data-sw="close" aria-label="닫고 수업으로 돌아가기">닫기 ×</button>
    </div>
    <div class="sw-nav">
      <button type="button" data-sw="prev" aria-label="이전 화면">‹ 이전</button>
      <select aria-label="단계 바로 가기"></select>
      <span class="sw-part"></span>
      <button type="button" data-sw="next" aria-label="다음 화면">다음 ›</button>
    </div>
    <div class="sw-scroll">
      <div class="sw-hint" role="status" aria-atomic="true"></div>
      <div class="sw-layout">
        <section class="sw-example" aria-label="강조한 버튼을 눌러 진행하는 학습용 재현 화면"></section>
        <aside aria-label="작동 원리와 문제 해결" class="sw-notes"></aside>
      </div>
      <div class="sw-foot"></div>
    </div>`;
  document.body.append(dialog);
  const $ = selector=>dialog.querySelector(selector);
  const stepPicker=$('select'), scroll=$('.sw-scroll');
  let lastFocus=null, step=1, part=0, listsFirst=false;
  const at=n=>listsFirst&&alternate[n]||screens[n-1];
  const isLast=()=>step===15&&part===at(step).frames.length-1;
  const focusTarget=()=>{
    const b=$('.sw-hot');
    b.focus({preventScroll:true});
    const rect=b.getBoundingClientRect(), box=scroll.getBoundingClientRect();
    if(rect.bottom>box.bottom-12)scroll.scrollTop+=rect.bottom-box.bottom+14;
    if(rect.top<box.top+8)scroll.scrollTop+=rect.top-box.top-12;
  };
  function render(focus=true){
    const data=at(step);
    const {hint,screen}=data.frames[part];
    const count=data.frames.length;
    const [reference,href]=source[data.ref];
    const pic=examples[data.pic];
    stepPicker.innerHTML=screens.map((_,i)=>`<option value="${i+1}">${i+1} / 15　${at(i+1).title}</option>`).join('');
    stepPicker.value=step;
    $('.sw-part').textContent='단계 바로 가기';
    $('[data-sw="prev"]').disabled=(step===1||reserve&&step===8)&&part===0;
    const next=$('[data-sw="next"]');
    next.textContent=isLast()?'마침':part===count-1?(reserve&&step===8?'11단계로 ›':'다음 단계 ›'):'다음 ›';
    next.setAttribute('aria-label',isLast()?'마치고 수업으로 돌아가기':'다음 화면');
    $('.sw-hint').innerHTML=`<strong>${step}단계 · ${part+1}/${count}</strong><span>${hint}</span>`;
    $('.sw-example').innerHTML=screen;
    $('.sw-notes').innerHTML=`
      ${step<=5?`<div class="sw-routes" role="group" aria-label="목록을 만드는 두 경로">
        <button data-sw="sharepoint" aria-pressed="${!listsFirst}">SharePoint에서</button>
        <button data-sw="lists" aria-pressed="${listsFirst}">Lists 앱에서</button>
      </div>`:''}
      <h3>왜 이렇게 할까요?</h3><p>${data.why}</p>
      <h3>막혔을 때</h3><p>${data.help}</p>
      <a href="https://support.microsoft.com/ko-kr/sharepoint/${href}" target="_blank" rel="noopener noreferrer">Microsoft 도움말 · ${reference} ↗</a>`;
    $('.sw-foot').innerHTML=`<p>강조된 버튼을 누르면 예시가 이어집니다. 입력값은 미리 채워 두었습니다. 실제 메뉴와 배치는 조직과 버전에 따라 달라집니다.</p>
      ${pic?`<details class="sw-source"><summary>Microsoft 공식 화면과 비교하기</summary>
        <div><figure><img src="assets/support/${pic[0]}.png" alt="${pic[1]}" width="${dimensions[data.pic][0]}" height="${dimensions[data.pic][1]}" loading="lazy"></figure>
        <div><h3>공식 문서의 다른 예시</h3><p>${pic[1]}</p>
          <a href="assets/support/${pic[0]}.png" target="_blank" rel="noopener">원본 크게 열기 ↗</a>
          <a href="https://support.microsoft.com/ko-kr/sharepoint/${href}" target="_blank" rel="noopener noreferrer">출처 · ${reference} ↗</a>
          <small>Used with permission from Microsoft.</small>
        </div></div></details>`:''}`;
    const compare=$('.sw-source');
    if(compare)compare.addEventListener('toggle',()=>{
      if(!dialog.open)return;
      if(compare.open)scroll.scrollTop+=compare.getBoundingClientRect().top-scroll.getBoundingClientRect().top;
      else scroll.scrollTop=0;
    });
    scroll.scrollTop=0;
    if(focus)focusTarget();
  }
  let reserve=false;
  function move(direction){
    if(direction===1&&isLast()){close();return}
    if(direction===-1&&(step===1||reserve&&step===8)&&part===0)return;
    part+=direction;
    if(part<0){step=reserve&&step===11?8:step-1;part=at(step).frames.length-1}
    else if(part>=at(step).frames.length){step=reserve&&step===8?11:step+1;part=0}
    render();
  }
  function close(){
    if(dialog.open)dialog.close();
  }
  function zoom(on){
    dialog.classList.toggle('sw-zoom',on);
    const b=$('[data-sw="zoom"]');
    b.setAttribute('aria-pressed',on);
    b.textContent=on?'기본 크기':'확대';
  }
  stepPicker.addEventListener('change',()=>{
    step=Number(stepPicker.value);if(step<8||step===9||step===10)reserve=false;part=0;render();
  });
  dialog.addEventListener('click',e=>{
    const b=e.target.closest('button[data-sw]');
    if(!b)return;
    switch(b.dataset.sw){
      case 'prev':move(-1);break;
      case 'act':case 'next':move(1);break;
      case 'close':close();break;
      case 'zoom':zoom(!dialog.classList.contains('sw-zoom'));scroll.scrollTop=0;focusTarget();break;
      case 'lists':case 'sharepoint':
        if(listsFirst!==(b.dataset.sw==='lists')){
          listsFirst=!listsFirst;part=0;render();
        }
        break;
    }
  });
  dialog.addEventListener('keydown',e=>{
    e.stopPropagation();
    if(e.target===stepPicker||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.isComposing)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();move(e.key==='ArrowRight'?1:-1);
    }
  });
  dialog.addEventListener('close',()=>{
    if(dialog.open)return;
    if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
    lastFocus=null;
  });
  window.openScreenWalk=(number=1,forReserve=false)=>{
    reserve=forReserve;
    step=Number.isInteger(+number)?Math.min(15,Math.max(1,+number)):1;
    part=0;listsFirst=false;
    if(!dialog.open){
      lastFocus=document.activeElement;
      zoom(false);render(false);dialog.showModal();focusTarget();
    }else render();
  };
  window.closeScreenWalk=close;
})();
