// First-day Teams file routes. The illustrations are explanatory, not operating controls.
(() => {
  'use strict'
  const art = (w, h, shape) => `<svg class="ef-art" viewBox="0 0 ${w} ${h}" aria-hidden="true">${shape}</svg>`
  const page = `<path fill="#fff" stroke="#91b6d3" stroke-width="1.5" d="M0 4Q0 0 4 0H33L48 15V58Q48 62 44 62H4Q0 62 0 58Z"/>
    <path fill="#badbf8" d="M33 0V12Q33 15 36 15H48Z"/>
    <path stroke="#90b6d9" stroke-width="3.2" d="M9 23H38M9 32H38M9 41H38M9 50H29"/>
    <rect x="-11" y="18" width="29" height="29" rx="4" fill="#1856a2"/>
    <path d="M-5 26L-1 40L3.5 28L8 40L12 26" fill="none" stroke="white" stroke-width="2.6" stroke-linejoin="round"/>`
  const pc = art(200,146,`
    <ellipse cx="103" cy="132" rx="94" ry="10" fill="#cfdee5"/>
    <path d="M18 106V20Q18 10 28 10H171Q181 10 181 20V106Z" fill="#183a52"/>
    <rect x="25" y="17" width="149" height="82" rx="3" fill="#c0def0"/>
    <path d="M25 94L70 63Q89 54 102 66T144 57L174 44V99H25Z" fill="#87bbd5"/>
    <path fill="#fff" opacity=".42" d="M25 17H143L58 99H25Z"/>
    <path fill="#65859c" d="M18 106H181L197 125V129Q197 133 189 133H12Q3 133 3 129V125Z"/>
    <path fill="#9ebccb" d="M18 106H181L197 125H3Z"/>
    <path fill="#284d6a" d="M29 109H171L178 117H22Z"/>
    <path fill="#64839c" d="M80 118H120L123 123H77Z"/>
    <g transform="translate(79 26) scale(1.02)">${page}</g>`)
  const cloud = art(140,104,`
    <ellipse cx="69" cy="94" rx="61" ry="6" fill="#c7dce9"/>
    <path d="M32 88A27 27 0 1 1 37 34A35 35 0 0 1 104 42A24 24 0 1 1 109 88Z" fill="#418ccd"/>
    <g transform="translate(51 1) scale(.94)">${page}</g>
    <path d="M7 53Q16 29 44 40L119 68L108 88H30Q0 84 7 53Z" fill="#76c9fb"/>
    <path d="M15 81L94 47Q124 33 134 63Q137 87 110 88H30Q19 87 15 81Z" fill="#126fb8"/>`)
  const folder = art(140,104,`
    <ellipse cx="69" cy="94" rx="61" ry="6" fill="#c9e1dc"/>
    <path d="M15 82V24Q15 16 23 16H53L65 29H115Q122 29 122 36V83Z" fill="#0a695f"/>
    <path d="M23 80L23 36H111V81Z" fill="#98dbcc"/>
    <g transform="translate(50 3) rotate(7 22 35)">${page}</g>
    <path d="M14 82L8 49Q7 42 14 42H126Q134 42 132 50L125 82Q124 89 116 89H23Q15 89 14 82Z" fill="#209781"/>
    <path d="M8 45Q9 42 14 42H126Q132 42 132 47L128 66Q47 43 17 86L14 82Z" fill="#37b69f"/>
    <path d="M54 80Q54 65 66 65T78 80M80 68Q90 64 91 78" fill="white"/>
    <circle cx="66" cy="57" r="6" fill="white"/><circle cx="82" cy="60" r="5" fill="white"/>`)
  const people = group => art(108,90,`
    <ellipse cx="54" cy="81" rx="47" ry="6" fill="#dddff0"/>
    <path d="M11 78Q10 53 30 53T49 78Z" fill="#484282"/>
    <circle cx="30" cy="38" r="12" fill="#716ac1"/>
    <path d="M56 78Q55 53 76 53T97 78Z" fill="#766fbc"/>
    <circle cx="76" cy="38" r="12" fill="#978fe1"/>
    ${group ? `<path d="M31 81Q31 55 52 55T74 81Z" fill="#514aa1" stroke="#f5f6fa" stroke-width="3"/><circle cx="52" cy="40" r="14" fill="#7770ce" stroke="#f5f6fa" stroke-width="3"/>` : ''}
    <g transform="translate(30 1)">
      <path d="M6 0H42Q48 0 48 6V17Q48 23 42 23H24L14 31V23H6Q0 23 0 17V6Q0 0 6 0Z" fill="#38366d"/>
      <path stroke="#fff" stroke-width="3.7" stroke-linecap="round" d="M14 11h.1M24 11h.1M34 11h.1"/>
    </g>`)
  const line = `<span class="ef-line" aria-hidden="true"></span>`
  const route = (group, via, audience, image, dest, where) => `
    <div class="ef-rte ${group ? 'ef-channel' : 'ef-chat'}">
      <div class="ef-via">${people(group)}<div><b>${via}</b><span>${audience}</span></div></div>
      ${line}
      <div class="ef-store">${image}<div><strong>${dest}</strong><span>${where}</span></div></div>
    </div>`
  const link = art(32,32,'<path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M11 12L17 6A6.5 6.5 0 1 1 26 15L22 19M21 20L15 26A6.5 6.5 0 1 1 6 17L10 13M11 21L21 11"/>')
  const copy = art(32,32,'<g fill="none" stroke="currentColor" stroke-width="2.6"><rect x="10" y="10" width="17" height="18" rx="2"/><path d="M6 23H4V4H21V6"/></g>')
  window.ecoFiles = () => `
    <section class="ef-files">
      <h3>Teams로 보낸 안내문은 어디에 저장될까요?</h3>
      <p>내 컴퓨터의 파일을 인터넷에 올리는 일을 <b>업로드</b>라고 합니다. 첫 출근 안내문을 Teams의 어느 대화에 새로 올리는지에 따라 저장 장소가 달라집니다.</p>
      <figure class="ef-map" aria-label="내 컴퓨터에서 Teams에 새로 올린 파일의 저장 경로">
        <div class="ef-source">${pc}<div>내 컴퓨터<b>동문 안내문.docx</b></div></div>
        ${route(false,'1대1 채팅','동료 한 명과 대화',cloud,'OneDrive','올린 사람의 회사 저장 공간')}
        ${route(true,'표준 채널','팀 전체와 대화',folder,'SharePoint','팀 사이트의 채널 폴더')}
      </figure>
      <p class="ef-tip"><b>다시 찾을 때</b>　Teams에서 파일을 올린 채팅이나 채널을 열고 맨 위 <b>공유</b> 탭을 봅니다. 양쪽에 따로 올렸다면 이름이 같아도 두 파일입니다.</p>
    </section>
    <section class="ef-files">
      <h3>안내문을 고치면 동료에게도 보일까요?</h3>
      <p>팀의 SharePoint에 저장한 안내문을 동료에게 공유했습니다. 그 뒤 <b>원본의 빈 집결지 칸에 ‘동문’을 적고 저장</b>했습니다. 숙소 출발은 그대로 7시입니다.</p>
      <figure class="ef-compare" aria-label="원본을 수정한 뒤 동료가 링크와 사본에서 각각 보는 내용">
        <div class="ef-paper">
          <b>SharePoint 원본</b>
          <div class="ef-sheet"><strong>동문 안내문.docx</strong><span>숙소 출발　07시</span><span>집결지　<b>동문</b></span></div>
        </div>
        <div class="ef-result ef-origin">
          <div class="ef-method">${link}<b>파일 링크 공유</b></div>${line}
          <div><strong>집결지　동문</strong><span>채팅으로 링크(주소)를 보내도 파일은 SharePoint에 남습니다. 링크를 다시 열면 고친 원본이 보입니다.</span></div>
        </div>
        <div class="ef-result ef-offline">
          <div class="ef-method">${copy}<b>수정 전 사본 전달</b></div>${line}
          <div><strong>집결지　빈칸</strong><span>동료가 미리 내려받은 별도 파일에는 수정 내용이 따라오지 않습니다.</span></div>
        </div>
      </figure>
      <p class="ef-tip"><b>링크를 보내기 전</b>　파일의 <b>공유</b> 설정에서 지정한 사람만 쓸 링크인지, 조직 전체가 쓸 수 있는지 확인합니다. 읽기만 하면 <b>보기 가능</b>, 함께 고치면 <b>편집 가능</b>을 고릅니다. 보기 링크를 보내도 팀에서 이미 받은 편집 권한은 유지됩니다.</p>
    </section>`
})()
