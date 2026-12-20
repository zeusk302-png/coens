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
function limitMarkup(){
 return `<div class="limitExamples"><div class="limitTabs">${Object.keys(appMeta).map(k=>`<button data-boundary="${k}" aria-pressed="${k==='teams'}">${appMeta[k][0]}</button>`).join('')}</div><div class="limitCase" aria-live="polite">${limitCase('teams')}</div></div>`;
}
function limitCase(key){
 const [q,kind,principle,,fix]=limits[key][0];
 return `<h2>${q}</h2><p>${principle}</p><p><b>확인할 일</b>　${fix}</p><button data-guide="${key}" data-limits="1">${appMeta[key][0]} 한계 더 보기</button>`;
}
document.addEventListener('click',e=>{
 const tab=e.target.closest('[data-boundary]');
 if(tab){
   document.querySelectorAll('[data-boundary]').forEach(x=>x.setAttribute('aria-pressed',x===tab));
   document.querySelector('.limitCase').innerHTML=limitCase(tab.dataset.boundary);
 }
 const b=e.target.closest('[data-guide]');
 if(b)showAtlas(b.dataset.guide,b.dataset.limits==='1',Number(b.dataset.index||0));
});
function openGuide(where,limited=false){
 const id=typeof where==='string'?where:where===11?'automate':where===5||where===7||where===9?'apps':where>=10?'lists':'teams';
 showAtlas(id,limited,where===7?2:where===9?4:0);
}
const atlas=document.getElementById('atlas');
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const atlasData={};
for(const [app,set] of Object.entries({teams:window.guideTeams,lists:window.guideLists,automate:window.guideAutomate,apps:window.guideApps})){
 const groups=[...set||[],{name:'한계와 대처 방법',intro:'제품의 한도와 조직별 사용 조건을 나누어 살펴보세요.',items:limits[app],isLimit:true}];
 atlasData[app]=groups.map((group,g)=>({...group,items:group.items.map((entry,i)=>({app,g,i,entry,source:entry[5]||group.itemSources?.[entry[0]]||group.source,limit:!!group.isLimit}))}));
}
const allEntries=Object.values(atlasData).flatMap(groups=>groups.flatMap(g=>g.items));
const standard=v=>v.toLowerCase().replaceAll(/\s/g,'');
let topic,groupIndex=0,entryIndex=0,options=[];
function showAtlas(app,limited=false,g=0,i=0){
 topic=Object.hasOwn(atlasData,app)?app:'teams';
 const content=atlasData[topic];
 groupIndex=limited?content.length-1:content[g]?g:0;entryIndex=content[groupIndex].items[i]?i:0;
 atlas.innerHTML=`<div class="atlasTop"><nav aria-label="앱 선택">${Object.entries(appMeta).map(([k,[label]])=>`<button data-app="${k}">${label}</button>`).join('')}</nav><input autocomplete="off" aria-label="모든 앱에서 기능 검색" id="find" type="search" placeholder="전체 검색   예) 녹화, 승인"><button id="exitAtlas" aria-label="수업으로 돌아가기">수업으로 <img src="assets/icons/x.svg" alt=""></button></div>
 <div class="atlasLayout"><section class="chapters"><h2>기능 분류</h2><div class="groupList"></div></section><section class="featureList"><h2 id="listTitle"></h2><div class="found"></div></section><article id="reading" aria-live="polite"></article></div>`;
 if(!atlas.open)atlas.showModal();
 atlas.querySelector('#exitAtlas').onclick=()=>atlas.close();
 atlas.querySelector('[data-app="'+topic+'"]').focus({preventScroll:true});
 atlas.querySelector('#find').oninput=()=>{entryIndex=0;listFeatures()};
 listFeatures();
 atlas.querySelector('[data-group][aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'});
 atlas.querySelector('[data-app][aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'});
}
function rememberPath(){
 const u=new URL(location.href);
 if(atlas.open){
   const selected=options[entryIndex];
   if(!selected)return;
   u.searchParams.set('guide',selected.app);u.searchParams.set('part',selected.g+'-'+selected.i);
 }else{u.searchParams.delete('guide');u.searchParams.delete('part')}
 if(location.protocol!=='file:'&&location.href!==u.href)history.replaceState(null,'',u.href);
}
function listFeatures(){
 const query=standard(atlas.querySelector('#find').value),groups=atlasData[topic];
 atlas.querySelectorAll('[data-app]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.app===topic&&!query));
 const last=groups.length-1;
 atlas.querySelector('.groupList').innerHTML=[last,...groups.map((_,i)=>i).slice(0,last)].map(idx=>
  `<button data-group="${idx}" aria-pressed="${!query&&groupIndex===idx}" class="${idx===last?'caution':''}">${esc(groups[idx].name)}</button>`).join('');
 if(query){
  options=allEntries.filter(x=>standard([appMeta[x.app][0],atlasData[x.app][x.g].name,...x.entry.slice(0,5)].join(' ')).includes(query))
   .sort((a,b)=>Number(standard(b.entry[0]).includes(query))-Number(standard(a.entry[0]).includes(query)));
 }else options=groups[groupIndex].items;
 atlas.querySelector('#listTitle').textContent=(query?'검색 결과':groups[groupIndex].name)+'　'+options.length+'개';
 const box=atlas.querySelector('.found');
 box.innerHTML=options.map(({app,entry},i)=>`<button data-feature="${i}">${query?`<small>${esc(appMeta[app][0])}</small>`:''}${esc(entry[0])}</button>`).join('');
 box.scrollTop=0;
 showFeature();
}
function showFeature(){
 const x=options[entryIndex],article=atlas.querySelector('#reading');
 const items=atlas.querySelectorAll('[data-feature]');
 items.forEach((b,j)=>b.setAttribute('aria-pressed',entryIndex===j));
 if(!x){
  article.innerHTML='<h2>일치하는 기능이 없습니다.</h2><p>검색어를 줄이거나 앱을 다시 선택하세요.</p>';return;
 }
 const {app,g,entry,source,limit}=x,group=atlasData[app][g];
 const [name,path,how,example,warn]=entry;
 article.innerHTML=`<div class="readContent"><h2>${esc(name)}</h2><p class="where">${esc(path)}</p>
 <p class="mainPoint">${esc(how)}</p>
 <dl><div><dt>업무 예시</dt><dd>${esc(example)}</dd></div>
 <div><dt>${limit?'대처 방법':'한계와 주의점'}</dt><dd>${esc(warn||'조직 정책과 사용 중인 버전에 따라 메뉴가 다를 수 있습니다.')}</dd></div></dl>
 <details><summary>${esc(appMeta[app][0])} 작동 원리</summary><p>${esc(appMeta[app][1])} ${esc(group.intro)}</p></details>
 <footer><a href="${esc(source)}" target="_blank" rel="noopener noreferrer">Microsoft 공식 문서</a>
 <div><button data-skip="-1" ${entryIndex===0?'disabled':''}>이전</button><button data-skip="1" ${entryIndex===options.length-1?'disabled':''}>다음</button></div></footer></div>`;
 article.scrollTop=0;
 const el=items[entryIndex],box=atlas.querySelector('.found');
 if(el.offsetTop+el.offsetHeight>box.clientHeight+box.scrollTop||el.offsetTop<box.scrollTop)
   box.scrollTop=el.offsetTop-box.clientHeight*.3;
 if(el.offsetLeft<box.scrollLeft||el.offsetLeft+el.offsetWidth>box.scrollLeft+box.clientWidth)box.scrollLeft=el.offsetLeft;
 rememberPath();
}
atlas.addEventListener('close',rememberPath);
atlas.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.app){showAtlas(d.app);return}
 if('group'in d){
  groupIndex=+d.group;entryIndex=0;
  atlas.querySelector('#find').value='';listFeatures();
  atlas.querySelector('.featureList').scrollIntoView({block:'nearest'});return;
 }
 if('feature'in d||'skip'in d){
  entryIndex='skip'in d?entryIndex+Number(d.skip):Number(d.feature);
  showFeature();
  if(innerWidth<=780)atlas.querySelector('#reading').scrollIntoView({block:'nearest'});
 }
});
atlas.addEventListener('keydown',e=>{
 if(e.target.matches('input')||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();atlas.querySelector(`[data-skip="${e.key==='ArrowRight'?1:-1}"]`)?.click();
 }
});
window.addEventListener('DOMContentLoaded',()=>{
 const p=new URL(location.href).searchParams;
 const [g,i]=(p.get('part')||'0-0').split('-').map(Number);
 if(Object.hasOwn(atlasData,p.get('guide')))showAtlas(p.get('guide'),false,g,i);
});
