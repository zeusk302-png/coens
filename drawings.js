// Each figure tells the full story without clicking. Buttons only change emphasis in this illustration.
(()=>{
 'use strict'
 const drawings={
  2:[4,'같은 세 줄에 업무 정보를 더하면',['네 열로 시작','세 열을 더한 뒤'],1],
  3:[2,'여덟 건 중 어떤 줄이 남을까요?',['모든 항목','미완료','내 미완료','긴급 미완료','기한 초과 미완료'],1],
  4:[2,'같은 소식도 전달할 곳에 따라 읽는 사람이 달라집니다',['일대일 채팅','표준 채널','비공개 채널'],1],
  5:[7,'같은 대장인데 한쪽에서 세 건만 보입니다',['내 미완료','전체 미완료','모든 항목'],0],
  6:[6,'객실 세 개를 문의한 뒤, 두 개만 가능하다는 답이 왔습니다',['처음 접수','문의 직후','17시 10분 회신 예시'],2],
  7:[3,'언제부터 새 요청으로 셀까요?',[],0],
  8:[4,'같은 출발점에서 갈라지는 시험 두 건',['시험A · 긴급','시험B · 일반'],0],
  9:[2,'자동화 기록과 업무 대장을 같이 읽습니다',['시험A · 픽업','시험B · 숙소'],1]
 }
 const artwork={
  list:'M4 4h36v36H4zM4 15h36M4 27h36M17 4v36M29 4v36',
  chat:'M3 5h28v21H14l-8 7v-7H3zM10 12h14M10 18h8M37 16h4v20h-4v5l-8-5H16v-4',
  user:'M14 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0M5 39v-4c0-13 34-13 34 0v4Z',
  key:'M24 20a11 11 0 1 0-4-5L4 31v9h9v-7h6v-6h5zM31 13v.1',
  clock:'M3 22a19 19 0 1 0 38 0a19 19 0 1 0-38 0M22 10v12l10 5',
  date:'M4 9h36v30H4zM4 17h36M13 4v9M31 4v9M15 28l5 5 10-10',
  flow:'M10 3h24v11H10zM22 14v8M10 31v-9h24v9M3 31h14v10H3zM27 31h14v10H27z',
  arrow:'M4 22h34M27 10l12 12-12 12',
  check:'M5 22l11 11L39 9',
  pencil:'M5 39l3-12L31 4l9 9-23 23zM26 9l9 9M8 27l9 9',
  pause:'M14 11v22M30 11v22',
  letter:'M3 7h38v30H3zM4 9l18 15L40 9M4 36l14-15M40 36L26 21'
 }
 const icon=k=>`<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="${artwork[k]}"/></svg>`
 const pad=i=>String(i).padStart(2,'0')
 const short=['공항 픽업','늦은 입실','동문 안내','무전기','객실 연장','일정 대조','출근 차량','조끼 입고']
 const more=['제목','상태','담당자','마감일','구분','긴급도','처리메모']
 const visible=(r,k)=>k===0||r.status!=='완료'&&[false,true,r.person==='본인',r.urgency==='긴급',r.date<'2026-12-23'][k]
 const report=(body,result)=>`<div class="wd-stage">${body}</div><p class="wd-explain">${result}</p>`
 function draw(n,k){
  const rows=window.caseRows
  if(n===2){
   const line=cells=>`<div class="wd-line">${cells.map((val,i)=>`<div class="${i<4?'':k?'add':'vacant'}"><small>${more[i]}</small>${i>3&&!k?'—':val}</div>`).join('')}</div>`
   return report(`<div class="wd-count"><b>요청 3건</b>${icon('arrow')}<strong>${k?'네 열 + 세 열 = 일곱 열':'제목부터 마감일까지 네 열'}</strong></div>
   <div class="wd-grid${k?'':' before'}">${line(more)}${rows.slice(0,3).map((r,j)=>line([short[j],r.status,r.person,r.date.slice(5),r.category,r.urgency,['배차 회신 대기','늦은 입실 문의 전','안내문 수신 확인'][j]])).join('')}</div>`,
   '열을 추가하면 기존 세 요청에 같은 칸이 생깁니다. 표에는 메모를 줄여 적었습니다. 새 요청을 받을 때만 줄을 늘립니다.')
  }
  if(n===3){
   const keep=rows.filter(r=>visible(r,k))
   return report(`<div class="wd-count"><b>원본 8건</b>${icon('arrow')}<strong>보이는 요청 ${keep.length}건</strong><span>가려진 요청 ${8-keep.length}건</span></div>
    <ol class="wd-tiles">${rows.map((r,i)=>`<li class="${visible(r,k)?'active':'muted'}"><b>${pad(i+1)}</b><strong>${short[i]}</strong><small>${visible(r,k)?r.status:'가림'}</small></li>`).join('')}</ol>`,
    ['필터를 지우면 동문 안내와 조끼 입고까지 여덟 건이 모두 보입니다.','접수 세 건과 진행 세 건이 남습니다. 3번과 8번은 완료되어 가려집니다.','미완료 여섯 건에서 담당자가 본인인 1·2·6번이 남습니다.','담당자 조건을 풀고 미완료 중 긴급한 일만 고르면 1번과 7번이 남습니다.','12월 23일 전에 마감한 미완료는 1번과 5번입니다. 23일 당일은 포함하지 않습니다.'][k])
  }
  if(n===4){
   const people=[[3,4],[1,2,3,4,5,6,7,8,9,10],[1,3,5]][k]
   return report(`<div class="wd-audience"><div><b>${icon('chat')}${['03번이 04번에게','팀 전체 공지','견적 검토방'][k]}</b><p>${['22시 이후에 입실할 수 있는지 확인해 주시겠어요?','김해공항 도착이 18시에서 20시로 변경됐습니다. 배차는 회신 대기 중입니다.','무전기 3대 견적에 충전기 비용이 포함됐는지 검토해 주세요.'][k]}</p></div>
   ${icon('arrow')}<div><div class="wd-people">${Array.from({length:10},(_,j)=>`<span class="${people.includes(j+1)?'active':'muted'}">${icon('user')}${pad(j+1)}</span>`).join('')}</div>
   <strong>참여자 ${people.length}명</strong></div></div>`,
   ['이 대화는 두 사람에게만 보입니다. 팀 전체가 알아야 할 변경은 채널에도 남겨야 합니다.','표준 채널의 글은 팀원 열 명 모두 볼 수 있습니다. 열 명이 전부 읽었는지는 별도로 확인해야 합니다.','비공개 채널의 구성원은 여기서는 01·03·05번입니다. 팀원인 04번도 이 방의 글을 볼 수 없습니다.'][k])
  }
  if(n===5){
   const pane=(name,id,t)=>`<div><b>${name}</b><p>업무요청_03</p><ol>${rows.map(r=>`<li class="${visible(r,id)?'active':'muted'}">${r.id}</li>`).join('')}</ol><strong>${t} · ${rows.filter(r=>visible(r,id)).length}건</strong></div>`
   return report(`<div class="wd-window">${pane('SharePoint',0,'모든 항목')}<div>${icon('list')}<b>원본 하나</b></div>${pane('Teams',[2,1,0][k],drawings[n][2][k])}</div>`,
   ['Teams에서 1·2·6번만 보입니다. 사이트와 대장이 같다면 먼저 각 화면에 적용한 보기를 확인합니다.','담당자 제한을 풀면 미완료 여섯 건입니다. 완료된 3·8번은 아직 보이지 않습니다.','두 화면에 같은 여덟 건이 보입니다. 이름과 건수만으로 같은 대장이라고 판단하지 말고 사이트와 목록 경로도 대조합니다.'][k])
  }
  if(n===6){
   return report(`<div class="wd-count"><b>2번 · 늦은 입실 확인</b>${icon('arrow')}<strong>${['A 담당 · 접수','B 담당 · 진행','B 담당 · 진행'][k]}</strong></div>
   <div class="wd-rooms">${[1,2,3].map(j=>`<div class="${k===2&&j<3?'yes':''}">${icon('key')}<div><b>객실 ${j}</b><p>${k<2?['문의 전','답변 대기'][k]:j<3?'22시 이후 가능':'18시 재확인'}</p></div></div>`).join('')}</div>`,
    ['접수 시점에는 세 객실 모두 아직 문의 전입니다. A가 맡은 픽업은 별도 요청입니다.','실습에서 남기는 기록입니다. B가 문의를 마쳐도 가능하다는 회신을 받기 전까지 세 객실 모두 답변 대기입니다.','후속 회신을 가정한 예입니다. 두 객실은 야간 데스크에서 열쇠를 받습니다. 한 객실은 18시에 다시 확인하므로 업무는 진행 중입니다.'][k])
  }
  if(n===7){
   return report(`<ol class="wd-time">${[['list','기준 1건 저장','흐름을 켜기 전','실행 0회'],['clock','흐름 켜기','새 항목을 기다림','실행 0회'],['pencil','기존 메모 수정','같은 항목을 고침','실행 0회'],['date','새 요청 저장','새 줄이 생김','실행 1회']].map(([pic,a,b,c])=>`<li>${icon(pic)}<b>${a}</b><p>${b}</p><strong>${c}</strong></li>`).join('')}</ol>`,'다음 시간에 만들 흐름의 예상 결과입니다. 시작 조건을 ‘항목이 만들어진 경우’로 정했으므로 새 요청이 저장된 뒤에야 긴급한지 확인합니다.')
  }
  if(n===8){
   return report(`<div class="wd-flow"><div>${icon('list')}<small>새 요청 저장</small><b>${k?'시험B · 숙소':'시험A · 픽업'}</b></div>
    ${icon('arrow')}<div>${icon('flow')}<small>긴급도가 ‘긴급’인가요?</small><b>${k?'일반 → 거짓':'긴급 → 참'}</b></div>
    <svg class="wd-fork" viewBox="0 0 60 120" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke-width="3">
    <path stroke="${k?'#b8c7d3':'currentColor'}" d="M1 60H17Q28 60 28 47V19Q28 11 40 11H60"/><path stroke="${!k?'#b8c7d3':'currentColor'}" d="M1 60H17Q28 60 28 73V101Q28 109 40 109H60"/></svg>
    <div class="wd-branches"><div class="${k?'muted':'active'}"><b>참 · 문구 작성</b><span>긴급 확인 | 시험A 공항 픽업 차량 변경</span></div>
    <div class="${k?'active':'muted'}"><b>거짓 · 작성 건너뜀</b><span>문구 없이 종료</span></div></div></div>`,
   '두 건 모두 흐름을 시작합니다. 시험A에서만 ‘작성’이 실행됩니다. 두 경로에 전송 단계가 없으므로 메일과 Teams 발송은 모두 0건입니다.')
  }
  return report(`<div class="wd-report"><div><b>${icon('check')} 실행 기록 · 성공</b><dl><dt>시작</dt><dd>새 항목 저장</dd><dt>조건</dt><dd>${k?'일반 · 거짓':'긴급 · 참'}</dd><dt>작성</dt><dd>${k?'건너뜀':'긴급 문구 생성'}</dd></dl></div>
   <div><b>${icon('clock')} 실제 업무 · 확인 필요</b><dl><dt>요청</dt><dd>${k?'숙소 늦은 입실':'공항 픽업 변경'}</dd><dt>남은 일</dt><dd>${k?'세 객실 모두 22시 이후 입실 가능한지 확인':'20시 도착에 맞춘 배차 가능 여부 확인'}</dd><dt>확인 근거</dt><dd>${k?'숙소가 보낸 답변':'차량 업체 회신'}</dd></dl></div></div>`,
   '성공은 정해 둔 단계가 끝났다는 뜻입니다. 업체가 보낸 답을 대조하기 전에는 배차나 입실이 확정됐다고 인계할 수 없습니다.')
 }
 window.courseDrawing=(n,num)=>{
  const [where,title,options,initial]=drawings[n]
  if(num!==where)return ''
  return `<figure class="wd wd-${n}" data-drawing="${n}">
    <h3>${title}</h3>
    ${options.length?`<div role="group" aria-label="그림에서 예시 바꿔 보기">${options.map((s,i)=>`<button type="button" data-highlight="${i}" aria-pressed="${i===initial}">${s}</button>`).join('')}</div>`:''}
    <div aria-live="polite" aria-atomic="true">${draw(n,initial)}</div>
  </figure>`
 }
 document.addEventListener('click',e=>{
  const control=e.target.closest('button[data-highlight]')
  if(!control)return
  const figure=control.closest('[data-drawing]')
  for(const other of figure.querySelectorAll('[data-highlight]'))other.setAttribute('aria-pressed',String(other===control))
  figure.querySelector('[aria-live]').innerHTML=draw(+figure.dataset.drawing,+control.dataset.highlight)
 })
})()
