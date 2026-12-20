(() => {
'use strict';
const appMeta={
 teams:['Teams','사람과 대화를 중심으로 팀에서 소식을 나누고 모임을 엽니다.'],
 lists:['Lists','목록에 한 건씩 기록하고, 같은 항목을 여러 조건으로 골라 봅니다.'],
 automate:['Power Automate','시작할 때와 수행할 작업을 정하면 흐름이 조건에 따라 실행됩니다.'],
 apps:['Microsoft 365','회사 계정으로 앱을 찾고 업무에 맞는 도구를 고릅니다.']
};
const docUrl={
 teams:'https://learn.microsoft.com/ko-kr/microsoftteams/limits-specifications-teams',
 record:'https://learn.microsoft.com/ko-kr/microsoftteams/meeting-recording',
 size:'https://learn.microsoft.com/ko-kr/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits',
 threshold:'https://support.microsoft.com/ko-kr/sharepoint/lists/data-and-lists/list-view-threshold-for-large-lists-and-libraries',
 share:'https://support.microsoft.com/ko-kr/sharepoint/lists/sharepoint-sharing-and-permissions/share-a-list-or-list-item',
 auto:'https://learn.microsoft.com/ko-kr/power-automate/limits-and-config',
 licenses:'https://learn.microsoft.com/ko-kr/power-platform/admin/powerapps-flow-licensing-faq',
 connect:'https://learn.microsoft.com/ko-kr/power-automate/add-manage-connections',
 microsoft:'https://support.microsoft.com/ko-kr/microsoft-365/',
 files:'https://support.microsoft.com/ko-kr/teams/files/file-storage-in-microsoft-teams'
};
const limits={
 teams:[
 ['모든 참석자가 녹화할 수 있을까요?','조직 정책과 모임 역할','일반 모임에서 이끌이와 녹화를 시작할 사람 모두에게 녹화 권한이 있어야 합니다. 외부 참석자는 보통 녹화를 시작할 수 없습니다.','발표자로 들어왔는데 녹화 버튼이 보이지 않습니다.','주최자에게 역할과 모임 옵션을 확인하고, 조직의 녹화 허용 여부도 확인합니다.',docUrl.record],
 ['채팅 통화로 30명이 만날 수 있을까요?','제품의 참여 인원 제한','비공개 그룹 채팅에는 최대 250명이 참여할 수 있지만 채팅에서 바로 거는 음성·영상 통화는 최대 20명입니다.','채팅에 있는 30명 전원이 점검 회의에 참석하려 합니다.','별도 Teams 모임을 예약합니다. 모임의 인원 한도는 요금제와 모임 유형에 따라 다릅니다.',docUrl.teams],
 ['채팅에 올린 파일은 팀 전체에 남을까요?','보관 위치와 권한','채팅에 새로 올린 파일은 올린 사람의 업무용 OneDrive에 저장됩니다. 팀 구성원 모두에게 자동으로 열리지 않습니다.','교대 직원이 개인 채팅에서 주고받은 점검표를 못 찾습니다.','공용으로 유지할 파일은 관리하는 팀의 채널에 올리고, 해당 직원의 파일 접근 권한을 확인합니다.',docUrl.files]
 ],
 lists:[
 ['필터로 숨기면 다른 사람도 못 볼까요?','보기와 권한','필터는 화면에 표시하는 행만 바꿉니다. 읽기 권한이 있는 사람은 다른 보기에서 원본을 열 수 있습니다.','완료 건을 숨겼지만 다른 보기에 다시 나타납니다.','보호할 자료는 사이트나 목록의 공유 범위와 항목 권한으로 관리합니다.',docUrl.share],
 ['5,000건을 넘으면 저장이 멈출까요?','목록 보기 임계값','SharePoint Online에서 한 목록의 항목 한도는 3천만 건입니다. 한 번의 조회가 5,000건을 넘게 처리하면 목록 보기 임계값 오류가 생길 수 있습니다.','지난 3년간 쌓인 요청을 한꺼번에 정렬하다 오류가 납니다.','자주 조회하는 날짜 열에 인덱스를 만들고 해당 월처럼 좁은 범위부터 필터링합니다.',docUrl.threshold],
 ['300MB 영상도 첨부할 수 있을까요?','목록 첨부파일 크기','Microsoft Lists의 항목 첨부파일은 파일 하나당 최대 250MB입니다. 문서 라이브러리의 업로드 기준과 다릅니다.','300MB짜리 프로젝터 고장 영상을 요청에 남겨야 합니다.','허용된 문서 라이브러리에 저장하고 접근 권한을 확인한 뒤 목록에 링크를 넣습니다.',docUrl.size],
 ['목록에 계속 쌓아도 괜찮을까요?','저장 한도와 운영','SharePoint Online 목록 하나에 최대 3천만 항목을 저장할 수 있습니다. 열 구성과 권한, 보기 조건에 따라 그 전에 조회가 어려워질 수 있습니다.','여러 해에 걸친 모든 부서의 기록이 한 목록에 쌓입니다.','연도별 조회, 인덱스, 보관 기준과 사이트 용량을 미리 정합니다.',docUrl.size]
 ],
 automate:[
 ['승인을 40일 동안 기다릴 수 있을까요?','한 번의 실행 시간','일반 클라우드 흐름 한 번의 실행은 시작부터 최대 30일입니다. 승인을 기다리는 시간도 포함됩니다.','결재자가 장기 출장이라 한 달 넘게 회신하지 못합니다.','기한과 대체 승인자를 정합니다. 장기 절차라면 중간 상태를 저장하고 다음 단계는 별도 실행으로 설계합니다.',docUrl.auto],
 ['모든 커넥터를 쓸 수 있을까요?','라이선스와 조직 정책','외부 서비스에 접근하는 커넥터는 종류마다 사용 조건이 다릅니다. 프리미엄 기능은 추가 사용권이 필요할 수 있습니다.','템플릿을 열었지만 회사 계정으로 특정 작업을 사용할 수 없습니다.','해당 커넥터의 등급, 사용자 또는 흐름의 라이선스와 조직의 데이터 정책을 확인합니다.',docUrl.licenses],
 ['한 번 설정하면 계속 성공할까요?','연결 계정과 오류 처리','흐름은 설정된 연결의 권한으로 작업합니다. 인증이 만료되거나 원본 접근 권한이 사라지면 작업에 실패할 수 있습니다.','담당자가 바뀐 후 매일 오던 점검 알림이 멈췄습니다.','실행 기록에서 실패 단계를 찾고 연결 상태와 접근 권한을 확인합니다. 재실행 전 중복 처리 여부도 살핍니다.',docUrl.connect]
 ],
 apps:[
 ['로그인하면 앱이 모두 보일까요?','계정과 구독','개인용 계정과 회사 계정은 앱과 저장 공간이 다릅니다. 같은 회사 안에서도 배정된 라이선스와 조직 설정에 따라 메뉴가 달라집니다.','옆자리에는 있는 앱이 내 화면에 없습니다.','프로필에서 로그인한 계정과 조직을 확인하고 사내 담당자에게 앱 사용권과 정책을 문의합니다.',docUrl.microsoft],
 ['공유 주소만 있으면 수정할 수 있을까요?','공유 범위와 편집 권한','기존 권한이 있는 사람용 링크는 주소를 전달해도 새 권한을 주지 않습니다. 보기만 허용된 사람은 수정할 수 없습니다.','공유된 대장이 열려도 항목을 추가할 수 없습니다.','소유자에게 실제 공유 범위와 필요한 편집 권한을 확인합니다.',docUrl.share]
 ]
};
const atlas=document.getElementById('atlas');
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const atlasData={};
for(const [app,set] of Object.entries({teams:window.guideTeams,lists:window.guideLists,automate:window.guideAutomate,apps:window.guideApps})){
 const groups=[...set||[],{name:'한계와 대처 방법',intro:'제품의 한도와 조직별 사용 조건을 나누어 살펴보세요.',items:limits[app],isLimit:true}];
 atlasData[app]=groups.map((group,g)=>({...group,items:group.items.map((entry,i)=>({app,g,i,entry,source:entry[5]||group.itemSources?.[entry[0]]||group.source,limit:!!group.isLimit}))}));
}
const allEntries=Object.values(atlasData).flatMap(groups=>groups.flatMap(g=>g.items));
// Search both product labels and everyday descriptions of common questions.
const names = {teams:'팀즈', lists:'리스트 리스트앱', automate:'파워오토메이트 자동화', apps:'마이크로소프트365 M365 오피스'};
const aliases = {
  'Outlook':'아웃룩', 'OneDrive':'원드라이브', 'SharePoint':'쉐어포인트 셰어포인트', 'Excel':'엑셀',
  'Word':'워드', 'PowerPoint':'파워포인트 PPT', 'OneNote':'원노트', 'Planner':'플래너',
  'Forms':'폼즈 설문지', 'Power BI':'파워비아이', 'Power Apps':'파워앱스', 'Microsoft 365 Copilot':'코파일럿'
};
const related = {
  '승인을 40일 동안 기다릴 수 있을까요?':'승인 기간 승인 기한 결재 대기 일수',
  '모든 참석자가 녹화할 수 있을까요?':'녹화 버튼이 안 보여요 녹화 권한',
  '사용자 또는 그룹':'담당자 담당자 열 사람 검색 동료가 안 보여요 사람이 안 보여요 이름이 안 떠요',
  '로그인하면 앱이 모두 보일까요?':'개인 구독 오피스 개인용 계정 회사 계정 차이',
  '열 표시와 순서':'열이 사라졌어요',
  '한 번 설정하면 계속 성공할까요?':'자동화 알림이 안 와요',
  '필터로 숨기면 다른 사람도 못 볼까요?':'권한 숨기기 보안'
};
const questions = {
  '앱 찾기':'내 화면에서 앱이 안 보이면 어디서 찾을까요?',
  '회사 계정 확인':'개인 구독으로 회사 자료를 열 수 있을까요?',
  '선택':'상태 열에 접수, 진행, 완료만 선택하게 하려면 어떻게 할까요?',
  '사용자 또는 그룹':'담당자 이름을 검색해도 동료가 안 보이면 어떻게 할까요?',
  '필터 적용과 해제':'완료 건이 사라졌어요. 숨겨진 항목을 다시 보려면 어떻게 할까요?',
  '열 표시와 순서':'상태 열이 없어요. 숨긴 열은 어디서 찾을까요?',
  '날짜 및 시간':'기한은 어떤 형식으로 입력할까요?',
  '그리드 편집과 붙여넣기':'엑셀의 여러 행을 한꺼번에 붙여 넣을 수 있을까요?',
  '빈 목록':'업무요청대장은 어디서 만들까요?',
  '목록 공유':'동료에게 대장을 보여 주려면 어떻게 할까요?',
  '항목 한 건 공유':'요청 한 건만 따로 보여 줄 수 있을까요?',
  '휴지통에서 복원':'실수로 지운 항목은 어떻게 복구할까요?',
  '채팅에 파일 첨부':'채팅에서 보낸 파일은 어디에 저장될까요?',
  '녹화본 찾기와 공유':'회의 녹화 파일은 어디서 찾을까요?',
  '화면과 창 공유':'회의 중 특정 창만 보여 줄 수 있을까요?',
  '실행 기록':'자동화가 실패한 이유를 어디서 확인할까요?',
  '트리거':'자동화는 무엇을 계기로 시작될까요?',
  '표준과 프리미엄':'어떤 기능은 왜 추가 비용이 들까요?'
};
const clean = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const groupOf = item => atlasData[item.app][item.g];
// Each digit maps to one feature in a guide group, in the same order as the menu.
// These are teaching levels, not a statement of included licences.
const track={
 apps:['1112','1222','1122','1123','2112','222','222','222','2222','2222','333','3333','3333'],
 teams:['1121222','11212222','22112211','112122','121223','12122221','222223','122233','222222','323233'],
 lists:['1122221','1212211323','211233','1122222','2222','122222','1121223','22222','12233','222233'],
 automate:['222222','11123','112322','12233322','23333333','23223','212333','222222','33333','333333']
};
const levels=['전체 단계','기본 이해','업무 활용','심화·관리·사용권','한계와 대처'];
for(const it of allEntries)it.level=it.limit?4:Number(track[it.app][it.g][it.i]);
const intentRules=[
 [/5000|오천건|5천건|보기임계값|조회한도/,'lists',10,1,'5,000은 목록 전체에 저장할 수 있는 최대 건수가 아닙니다. 한 번에 조회할 대상을 줄이는 조건과 인덱스를 확인하세요.'],
 [/(제목|이름).*(바꾸|바꿔|변경|수정|고치|고쳐)|제목오타/,'lists',3,1,'요청 하나의 제목은 해당 항목을 편집해 고칩니다. 모든 행 위에 붙은 열 이름을 바꾸려면 열 머리글에서 열 설정을 확인하세요. 공용 목록의 열 설정은 다른 사용자에게도 영향을 줍니다.'],
 [/(새항목|열추가|열을?만들|열이?추가).*(못|안|없|권한|불가)/,'lists',8,0,'새 항목은 한 건 입력, 열 추가는 목록 구조 변경입니다. 항목만 편집할 수 있다면 네 열이 있는 예비 목록을 쓰세요. 열람만 된다면 가상 대장에서 이어 갑니다.'],
 [/엑셀.*(차이|다르|달라|비교|리스트|lists)|excel.*(차이|다르|달라|비교|리스트|lists)|(?:lists|리스트).*(엑셀|excel)/,'apps',4,0,'계산·집계가 중심이면 Excel, 같은 형식의 요청마다 담당자와 상태를 갱신하는 일은 Lists가 편합니다. 둘 다 정렬과 필터를 쓸 수 있습니다.'],
 [/(?:lists|리스트)?앱.*(?:안보|없|안떠|못찾|안열|어디)/,'apps',0,1,'계정과 조직부터 봅니다. 앱 메뉴에서 모든 앱을 열고, 조직에서 공유받은 교육용 SharePoint 사이트도 확인하세요.'],
 [/(?:새로?만들기|새목록|목록만들기|목록생성).*(?:안|없|어디|못)|(?:안|못).*(?:목록만들|목록생성)/,'lists',0,0,'교육용 사이트 홈 또는 사이트 콘텐츠에서 새로 만들기를 찾으세요. 항목 편집만 허용됐다면 내 번호의 예비 목록이나 가상 대장으로 이동합니다.'],
 [/내목록.*(?:저장|만들|있|옮|어디|이동)|저장위치/,'lists',0,1,'저장한 사이트를 먼저 대조하세요. 개인 영역에 잘못 만든 가상 예제라면 교육용 팀 사이트에 새로 만들고 다른 사람의 업무 자료는 그대로 두세요.'],
 [/(?:공유|링크|주소).*(?:에러|거부|안열|못열|열리지|권한없|접근불)/,'lists',8,2,'링크를 받은 회사 계정으로 로그인했는지 확인합니다. 링크가 기존 권한을 가진 사람용이면 소유자가 먼저 대상자에게 권한을 줘야 합니다.'],
 [/(?:편집|수정|저장).*(?:안|못|없|불가|거부)|읽기전용|수정권한/,'lists',8,0,'열과 보기를 바꾸는 권한, 항목만 입력하는 권한, 읽기만 하는 권한은 다릅니다. 새 항목과 열 추가 중 어느 작업이 막히는지 확인하세요.'],
 [/(?:담당자|동료|사람|사용자|이름|주소록).*(?:검색|안떠|안나|없|안보|못찾)/,'lists',1,6,'사람 열에서 조직과 이름 철자를 확인합니다. 주소록 검색과 자료 공유는 별개입니다.'],
 [/(?:상태열|열이|열표시).*(?:없|사라|안보|숨)|숨긴열/,'lists',6,3,'다른 보기에서 열이 보이는지 확인하세요. 열 표시 설정부터 확인한 후 실제로 열이 없을 때만 새로 만듭니다.'],
 [/(?:완료|항목|등록한|요청|행이).*(?:안보|사라|없|숨)|필터지우|^0건/,'lists',6,0,'상태 필터와 다른 열의 조건을 지우고 전체 보기와 대장 이름을 차례로 확인하세요.'],
 [/(?:목록|대장|사이트).*(?:안보|못찾|어디|사라|없|다시찾)/,'lists',0,6,'교육용 SharePoint의 사이트 콘텐츠에서 내 자리 번호를 찾으세요. 내 목록에 저장했다면 Lists 앱의 개인 영역에서 확인합니다.']
];
function matchProblem(q){
 const match=intentRules.find(([rule])=>rule.test(clean(q)));
 return match?{topic:resolve(match[1],false,match[2],match[3]),hint:match[4]}:null;
}

const searchIndex = allEntries.map(item => {
  const [name,path,...body]=item.entry.slice(0,5), group=groupOf(item).name;
  const question=questions[name] && !(item.app==='automate' && name==='선택') ? questions[name] : '';
  const fields=[name,related[name]||'',aliases[group]||'',question,group,path,appMeta[item.app][0]+' '+names[item.app],...body].map(clean);
  item.question=question;
  return {item,fields};
});
function search(query){
  const phrase=clean(query);
  const tokens=query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean)
    .map(x=>x.length>=3 ? x.replace(/(에서|으로|이|가|을|를|은|는|에|도|의)$/,'') : x)
    .filter(x=>!['어떻게','할까요','되나요','있나요','어디','하나요','수','안','왜'].includes(x));
  return searchIndex.map(({item,fields})=>{
    const score = part => {
      const k=fields.findIndex(x=>x.includes(part));
      return k===-1?0:[18,19,16,15,10,8,6,4,3,2][k]+Number(fields[k]===part)*4;
    };
    const exact=score(phrase), ranks=tokens.map(score);
    const hits=ranks.filter(Boolean).length;
    const weight=exact*8 + (hits===tokens.length && hits ? 60 : 0)
      + (hits ? ranks.reduce((a,b)=>a+b,0) : 0);
    return {item,weight,hits,exact};
  }).filter(x=>x.exact||x.hits>=Math.max(1,Math.ceil(tokens.length*.65)))
    .sort((a,b)=>b.weight-a.weight).map(x=>x.item);
}

const $=selector=>atlas.querySelector(selector);
const apps=['apps','teams','lists','automate'];
const title=app=>appMeta[app][0];
const option=(label,value)=>`<option value="${value}">${esc(label)}</option>`;
const arrow=way=>`<img src="assets/icons/chevron-${way}.svg" alt="">`;
atlas.innerHTML=`
  <div class="at-head">
    <h2>앱별 기능과 한계</h2>
    <label class="at-search"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg>
      <input type="search" id="find" maxlength="100" autocomplete="off" aria-label="모든 앱의 기능과 한계 검색" placeholder="전체 검색 · 담당자, 녹화, 5,000건">
    </label>
    <select id="at-depth" aria-label="학습 단계">${levels.map((name,i)=>option(name,i)).join('')}</select>
    <button type="button" id="exitAtlas"><img src="assets/icons/x.svg" alt="">수업으로</button>
  </div>
  <nav class="at-apps" aria-label="앱 선택">${apps.map(a=>`<button data-app="${a}">${title(a)}</button>`).join('')}</nav>
  <div class="at-body">
    <nav class="at-col at-groups" aria-label="기능 분류">
      <h3>기능 분류</h3><div class="at-list"></div>
    </nav>
    <nav class="at-col at-items" aria-label="기능 선택">
      <h3 id="listTitle"></h3><div class="at-list"></div>
    </nav>
    <div class="at-compact">
      <label>앱<select id="at-app">${apps.map(a=>option(title(a),a)).join('')}</select></label>
      <label>분류<select id="at-group"></select></label>
      <label><span id="at-options">기능</span><select id="at-item"></select></label>
    </div>
    <div class="at-detail">
      <div class="at-pager">
        <button data-skip="-1">${arrow('left')}이전</button>
        <span id="at-count" aria-live="polite"></span>
        <button data-skip="1">다음${arrow('right')}</button>
      </div>
      <article id="reading" tabindex="0" aria-label="기능 설명"></article>
    </div>
  </div>`;
const input=$('#find'), types=$('.at-groups .at-list'), results=$('.at-items .at-list'), reading=$('#reading');
const depth=$('#at-depth');
let problem=null;
let current, entries=[], position=0, returnTarget, originY;
function resolve(app,limited,g,i){
  const groups=Object.hasOwn(atlasData,app)?atlasData[app]:atlasData.teams;
  const group=limited?groups.at(-1):groups[Number(g)]||groups[0];
  return group.items[Number(i)]||group.items[0];
}
function mark(list,selector,key,value){
  list.querySelectorAll(selector).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===String(value))));
  const selected=list.querySelector(`${selector}[aria-pressed="true"]`);
  if(!selected||!list.clientHeight)return;
  const frame=list.getBoundingClientRect(), rect=selected.getBoundingClientRect();
  if(rect.top<frame.top || rect.bottom>frame.bottom)list.scrollTop+=rect.top-frame.top-8;
}
function refresh(selection){
  const {app,g}=selection, groups=atlasData[app], query=input.value.trim();
  current=selection;
  const level=Number(depth.value);
  const searching=Boolean(clean(query))||!!level;
  problem=matchProblem(query);
  entries=clean(query)?search(query):level?allEntries.filter(x=>x.app===app):groups[g].items;
  if(problem)entries=[problem.topic,...entries.filter(x=>x!==problem.topic)];
  if(level)entries=entries.filter(it=>it.level===level);
  position=searching?0:selection.i;
  showGroups(selection,searching);
  const label=`${level?levels[level]:searching?'검색 결과':'기능'} ${entries.length}개`;
  $('#listTitle').textContent=$('#at-options').textContent=label;
  results.innerHTML=entries.map(({app,entry},k)=>`<button data-feature="${k}">${searching?`<small>${title(app)}</small>`:''}${esc(entry[0])}</button>`).join('');
  $('#at-item').innerHTML=entries.map(({app,entry},k)=>option(`${searching?title(app)+' · ':''}${entry[0]}`,k)).join('');
  $('#at-item').disabled=!entries.length;
  atlas.classList.toggle('at-filter',searching);
  results.scrollTop=0;
  showDetail();
}
function showGroups({app,g},searching){
  const groups=atlasData[app];
  const order=[groups.length-1,...groups.slice(0,-1).map((_,k)=>k)];
  types.innerHTML=order.map(k=>`<button data-group="${k}" class="${groups[k].isLimit?'at-limit':''}">${esc(groups[k].name)}</button>`).join('');
  $('#at-group').innerHTML=order.map(k=>option(groups[k].name,k)).join('');
  $('#at-group').value=g;
  $('#at-app').value=app;
  mark($('.at-apps'),'[data-app]','app',searching?'':app);
  mark(types,'[data-group]','group',searching?'':g);
}
function showDetail(){
  const item=entries[position];
  mark(results,'[data-feature]','feature',position);
  $('#at-item').value=position;
  $('[data-skip="-1"]').disabled=position===0;
  $('[data-skip="1"]').disabled=position>=entries.length-1;
  $('#at-count').textContent=entries.length?`${position+1} / ${entries.length}　${item.entry[0]}`:'검색 결과 0개';
  if(!item){
    reading.innerHTML=`<h3>검색 결과가 없습니다</h3><p>단계를 전체로 돌리거나 ‘열 추가’, ‘편집 권한’, ‘동료가 안 보여요’로 검색하세요.</p><button data-reset>검색 지우기</button>`;
  } else {
    const {app,entry,limit,source,question}=item;
    const [name,path,how,example,caution]=entry;
    if(clean(input.value)||depth.value!=='0')showGroups(item,false);
    const group=groupOf(item);
    reading.innerHTML=`
      <div class="at-path">${title(app)} · ${esc(group.name)}　/　${levels[item.level]}</div>
      <h3>${esc(name)}</h3>
      ${problem?.topic===item?`<p class="at-fix">${esc(problem.hint)}</p>`:''}
      ${question?`<p class="at-question">${esc(question)}</p>`:''}
      <dl>
        <div class="at-route"><dt>${limit?'확인 기준':'메뉴 위치'}</dt><dd>${esc(path)}</dd></div>
        <div><dt>${limit?'사용 조건':'작동 원리'}</dt><dd>${esc(how)}</dd></div>
        <div><dt>업무 예시</dt><dd>${esc(example)}</dd></div>
        <div class="at-caution"><dt>${limit?'대처 방법':'한계와 주의점'}</dt><dd>${esc(caution||'조직 정책과 앱 버전에 따라 표시되는 기능이 다릅니다.')}</dd></div>
      </dl>
      <details><summary>${esc(group.name)} 개요</summary><p>${esc(appMeta[app][1])} ${esc(group.intro)}</p></details>
      <a href="${esc(source)}" target="_blank" rel="noopener noreferrer">Microsoft 공식 문서<img src="assets/icons/external-link.svg" alt="새 창에서 열기"></a>
      ${(clean(input.value)||depth.value!=='0')?'<button data-reset>이 기능의 분류 열기</button>':''}`;
    remember(item);
  }
  reading.scrollTop=0;
  $('.at-body').scrollTop=0;
}
function select(app,g=0,i=0,limited=false){
  input.value='';depth.value='0';
  refresh(resolve(app,limited,g,i));
}
function move(next){
  if(entries[next]){position=next;showDetail()}
}

// A guide opens a single browser history entry. Choosing another topic replaces it.
function remember(item,push=false){
  const url=new URL(location.href);
  const state={...history.state};
  if(item){
    url.searchParams.set('guide',item.app);
    url.searchParams.set('part',`${item.g}-${item.i}`);
    if(push)state.atlasOpened=true;
    state.atlasFile=[item.app,item.g,item.i];
  }else{
    url.searchParams.delete('guide');
    url.searchParams.delete('part');
    delete state.atlasOpened;
    delete state.atlasFile;
  }
  const write=push?'pushState':'replaceState';
  try { history[write](state,'',url.href) }
  catch(error){
    if(url.protocol!=='file:')throw error;
    history[write](state,'');
  }
}
function open(item,push=true,target=document.activeElement){
  if(!atlas.open){
    returnTarget=target;
    originY=window.scrollY;
    if(push)remember(item,true);
    atlas.showModal();
  }
  input.value='';depth.value='0';
  refresh(item);
  $('#exitAtlas').focus({preventScroll:true});
}
function hide(){
  if(!atlas.open)return;
  atlas.close();
  if(returnTarget?.isConnected)returnTarget.focus({preventScroll:true});
  window.scrollTo({top:originY,behavior:'instant'});
}
function close(){
  if(history.state?.atlasOpened)history.back();
  else {remember(null);hide()}
}
function fromURL(){
  const params=new URL(location.href).searchParams;
  const app=params.get('guide');
  const local=location.protocol==='file:'&&history.state?.atlasFile;
  if(local)open(resolve(local[0],false,local[1],local[2]),false);
  else if(Object.hasOwn(atlasData,app)){
    const [g,i]=(params.get('part')||'0-0').split('-').map(Number);
    open(resolve(app,false,g,i),false);
  }else hide();
}
window.showAtlas=(app,limited=false,g=0,i=0)=>open(resolve(app,limited,g,i));
document.addEventListener('click',event=>{
  const opener=event.target.closest('[data-guide]');
  if(!opener)return;
  event.preventDefault();
  const d=opener.dataset;
  open(resolve(d.guide,'limits'in d && d.limits!=='0',Number(d.index||0),Number(d.item||0)),true,opener);
});
input.addEventListener('input',()=>refresh(current));
depth.onchange=()=>refresh(current);
function selectApp(app){
 input.value='';refresh(resolve(app,false,0,0));
}
$('#at-app').onchange=e=>selectApp(e.target.value);
$('#at-group').onchange=e=>select($('#at-app').value,Number(e.target.value));
$('#at-item').onchange=e=>move(Number(e.target.value));
atlas.addEventListener('cancel',event=>{event.preventDefault();close()});
atlas.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  const d=button.dataset;
  if(button.id==='exitAtlas')close();
  else if('app'in d)selectApp(d.app);
  else if('group'in d){
    select($('#at-app').value,Number(d.group));
    $(`[data-group="${d.group}"]`).focus({preventScroll:true});
  }else if('feature'in d)move(Number(d.feature));
  else if('skip'in d)move(position+Number(d.skip));
  else if('reset'in d){
    const {app,g,i}=entries[position]||current;
    select(app,g,i);
    reading.focus({preventScroll:true});
  }
});
atlas.addEventListener('keydown',event=>{
  event.stopPropagation();
  if(event.isComposing)return;
  if(event.key==='Escape'){event.preventDefault();close();return}
  if(event.target===input && event.key==='Enter'){
    event.preventDefault();reading.focus({preventScroll:true});return;
  }
  if(event.target.matches('input,select')||event.altKey||event.ctrlKey||event.metaKey)return;
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
    event.preventDefault();
    move(position+(event.key==='ArrowLeft'?-1:1));
  }
});
window.addEventListener('popstate',fromURL);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fromURL,{once:true});
else fromURL();
})();
