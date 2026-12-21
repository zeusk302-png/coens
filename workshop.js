// A single scrollable lesson with a separate, addressable reference section.
(()=>{
 'use strict'
 const modes={look:'함께 보기',do:'직접 실습',review:'정리와 질문'}
 const outcomes={
  2:'요청 세 건에서 시작해 일곱 열과 여덟 건을 갖춘 대장으로 완성합니다.',
  3:'같은 여덟 건을 담당자, 긴급도, 마감일로 각각 골라 봅니다.',
  4:'도착 변경에는 답글을, 무전기 견적에는 새 글을 작성해 봅니다.',
  5:'Teams와 SharePoint에서 같은 대장과 같은 숙소 요청을 찾습니다.',
  6:'숙소 한 건만 B에게 넘겨 문의 기록을 남긴 뒤 연습한 항목을 복구합니다.',
  7:'새 항목이 들어올 때만 시작하는 규칙을 정하고 기준 한 건을 준비합니다.',
  8:'새 요청 두 건으로 흐름을 시험해 긴급 문구가 한 번만 만들어지는지 봅니다.',
  9:'두 실행을 대조해 다음 담당자에게 남길 내용을 정리하고 연습 흐름을 끕니다.'
 }
 // The timer runs through the photo explanation, practice and check together.
 const pace=({minutes:m})=>{
   const read=m<=10?3:m>=25?6:5,check=m<=10?2:m>=25?4:3
   return {read,work:m-read-check,check}
 }
 const schedule=(n,slots,tag)=>{
   const start=slots.findIndex(s=>s.mode==='do')
   const handsOn=slots.filter(s=>s.mode==='do').reduce((sum,s)=>sum+pace(s).work,0)
   const groups=[]
   slots.forEach((s,i)=>{
     const prev=groups.at(-1)
     if(!s.rest&&prev?.mode===s.mode&&prev.end===s.t)prev.end=s.end
     else groups.push({...s,chapter:i+1})
   })
   return `<div class="ws-plan">
    <h3>오늘 해 볼 일</h3><p>${outcomes[n]}</p>
    <div class="ws-strip" aria-hidden="true">${groups.map(s=>`<i class="${s.mode||'rest'}" style="flex:${s.end-s.t}"></i>`).join('')}</div>
    <nav aria-label="오늘의 수업 방식">${groups.map(s=>`<a href="#${n}/${s.chapter}" class="${s.mode||'rest'}"><b>${tag(s)}</b>${modes[s.mode]||'휴식'}</a>`).join('')}</nav>
    </div><p>‘직접 실습’에는 사진 설명과 확인 시간이 포함됩니다. 오늘 직접 조작하는 시간은 총 <b>약 ${handsOn}분</b>입니다.</p>
    <p>${slots[start].t}분부터 ‘가상 실습 열기’를 사용합니다. 창을 닫아도 같은 탭에서 이어집니다. 새로고침하면 초기화됩니다.</p>
    <a class="ws-more" href="#${n}/1/library">수업 후 참고할 상세 순서와 사례 ↓</a>`
 }
 const modeTag=s=>`<span class="ws-mode ${s.mode}">${modes[s.mode]}</span>`
 const timeline=s=>`<div class="ws-stamp"><time>${s.t.toString().padStart(2,'0')}–${s.end.toString().padStart(2,'0')}분</time>${modeTag(s)}</div>`
 function body(n,s,num,tools){
   const {photoFigure,prose,stepsOf,btn,icon,mails,inlineTable}=tools
   const example=`${n}/${num}`,practice=s.mode==='do'
   const pic=s.pics[s.shot]
   const {read,work,check}=pace(s)
   const additions=['2/1','2/8','3/1','7/2'].includes(example)?inlineTable(caseRows.slice(0,example==='2/1'?3:8)):
         example==='2/6'?mails(3,5):example==='2/7'?mails(5,8):''
   const art=window.courseDrawing(n,num)
   const guide=practice?`<section class="readLab">
    <div><h3>${num===8?'연습 대장 복구와 마무리':'교재에서 연습하기'}</h3>${btn('lab',icon('practice')+'가상 실습 열기','primary')}</div>
    ${stepsOf(s.action)}
    <p class="ws-help">실습 중 ‘이 창 설명’을 누르면 이 순서를 다시 볼 수 있습니다.</p></section>`:''
   return `<p class="readWhy">${prose(s.why)}</p>
   ${practice?`<ol class="ws-split" aria-label="이 구간의 권장 시간"><li>설명과 사진 <b>${read}분</b></li><li>직접 해보기 <b>${work}분</b></li><li>확인과 질문 <b>${check}분</b></li></ol>`:''}
   ${num===1?`<div id="lesson3d">${lessonModel(n)}</div>`:''}
   ${art}
   <div class="ws-teach readPair"><div>
     <dl class="ws-story">${s.story.map(([head,line])=>`<div><dt>${head}</dt><dd>${prose(line)}</dd></div>`).join('')}</dl>
     <p class="ws-cue"><b>사진에서 볼 곳</b>${prose(s.cue)}</p>
   </div>${photoFigure(pic,s.cue)}</div>
   ${additions}${guide}
   <div class="readEnd"><h3>${practice?'여기까지 마치면':'핵심 정리'}</h3><p>${prose(s.check)}</p>
   <h3>헷갈릴 때</h3><p>${prose(s.fix)}</p></div>
   ${num===8?`<p class="ws-wrap">${n===9?'마지막 질문 시간입니다. 대장, 팀 대화, 자동화 기록 중 실제 업무에 적용하기 전에 확인하고 싶은 부분을 함께 이야기해 보세요.':'마지막에는 놓친 부분을 다시 봅니다. 확인하고 싶은 화면이나 직접 해 보며 어려웠던 점을 말씀해 주세요.'}</p>`:''}
   <div class="ws-extra"><a href="#${n}/${num}/manual">상세 순서와 화면 해설 ↓</a></div>`
 }
 function library(n,slots,tools){
  const {lessonNotes,stepsOf,chapterTag,icon,btn}=tools
  return `<section class="d1-library ws-library" id="ws-library" tabindex="-1" aria-label="수업 후 참고 자료">
   <p class="ws-kicker">${n}회차 수업 후 참고 자료</p>
   <h2>화면별 조작 순서와 추가 사례</h2>
   <p>수업 중 놓친 부분이 있다면 제목을 고르세요. 실제 화면에서 찾을 위치와 가상 실습 순서를 나눠 두었습니다. 교재만으로 연습하려면 ‘가상 실습 상세 순서’를 보세요. 회사에서는 권한을 받은 교육용 공간만 사용하세요.</p>
   <nav class="ws-toc" aria-label="상세 순서 바로가기">
    ${slots.map((s,j)=>s.rest?'':`<a href="#${n}/${j+1}/manual"><time>${chapterTag(s)}</time> ${s.title}</a>`).join('')}
    <a href="#${n}/8/examples"><b>응용</b>업무 사례 네 가지</a>
   </nav>
   ${slots.map((s,j)=>s.rest?'':`<section tabindex="-1" class="ws-guide" id="ws-guide-${j+1}">
    <header><span>${chapterTag(s)} 수업 자료</span><a href="#${n}/${j+1}">본문으로 ↑</a></header>
    <h2>${s.title}</h2>
    ${lessonNotes(s,j+1)}
    <section class="ws-practice readLab"><div><h3>가상 실습 상세 순서</h3>${btn('lab',icon('practice')+'가상 실습 열기','primary')}</div>${stepsOf(s.virtual)}</section>
    <div class="ws-back"><a href="#${n}/1/library">자료 목차로 ↑</a><a href="#${n}/${j+1}">이 구간 본문으로 ↑</a></div>
   </section>`).join('')}
   <section id="ws-examples" tabindex="-1"><h2>업무에 적용하는 네 가지 예시</h2>
    ${courseScenes[n].tabs.map((_,k)=>readScene(n,k)).join('')}
    <div class="ws-back"><a href="#${n}/1/library">자료 목차로 ↑</a><a href="#${n}">${n}회차 처음으로 ↑</a></div>
   </section>
   </section>`
 }
 window.workshop={schedule,timeline,body,library,modeTag}
})()
