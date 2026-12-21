(() => {
  'use strict'

  // The preview reads the course's eight fictional entries, never a learner's live list.
  const badge = (app, name, purpose, shape) => `
    <h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
      stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${shape}"/></svg>
      <b>${app}</b> <span>${name}</span></h4>
    <p class="eo-purpose">${purpose}</p>`

  function letter(brief) {
    return `<section class="eo-word">
      ${badge('Word','워드','3번 요청 → 첫 출근 안내문','M5 3h10l4 4v14H5zM14 3v6h5M9 13h6M9 17h4')}
      <div class="eo-example">
        <div class="eo-paper">
          <span>바다 07　·　현장 운영팀</span>
          <strong>첫 출근 안내</strong>
          <table aria-label="수정한 안내문">
            <tbody>
              <tr><th scope="row">숙소 출발</th><td>12월 24일 오전 7시</td></tr>
              <tr><th scope="row">현장 집결</th><td><mark>동문</mark></td></tr>
            </tbody>
          </table>
          <small>현장에서 만날 곳이 바뀌었습니다.</small>
        </div>
      </div>
      ${brief?'':`<ul>
        <li>첫 줄을 선택하고 <b>홈 → 스타일</b>에서 제목을 크게 표시합니다.</li>
        <li><b>삽입 → 표</b>에서 가로 두 칸, 세로 두 칸을 골라 시간과 장소를 나눕니다.</li>
        <li>‘동문’을 선택하고 <b>검토 → 새 메모</b>로 동료에게 위치 확인을 부탁합니다.</li>
      </ul>`}
      <p class="eo-check">안내문을 고친 뒤에는 세 분 모두 수정본을 받았는지 확인합니다.</p>
    </section>`
  }

  function counts(rows, byStatus, brief) {
    const max = Math.max(1,...byStatus.map(([,count])=>count))
    const bound = rows.length+1
    return `<section class="eo-excel">
      ${badge('Excel','엑셀',`전체 ${rows.length}건 → 상태별 막대그래프`,'M3 4h18v16H3zM3 9h18M8 9v11M14 9v11M3 15h18')}
      <div class="eo-example">
        <table class="eo-chart" aria-label="상태별 요청 건수">
          <thead><tr><th scope="col">상태</th><th scope="col">건수</th><th scope="col">요청 수 비교</th></tr></thead>
          <tbody>${byStatus.map(([label,count])=>`
            <tr><th scope="row">${label}</th><td>${count}건</td>
              <td><div class="eo-track" aria-hidden="true"><i style="width:${100*count/max}%"></i></div></td></tr>`).join('')}
          </tbody>
        </table>
        ${brief?'':`<div class="eo-formula"><code>=COUNTIF(B2:B${bound},"접수")</code><span>→ ${byStatus[0][1]}건</span></div>`}
      </div>
      ${brief?'':`<ul>
        <li>왼쪽 두 번째 세로 줄인 <b>B열</b>의 두 번째 칸(B2)부터 B${bound}까지 상태를 옮겨 적습니다.</li>
        <li>빈 칸에 위 <b>COUNTIF</b> 수식을 넣으면 ‘접수’가 몇 번 나오는지 셉니다. ‘진행’과 ‘완료’도 같은 방법으로 셉니다.</li>
        <li>상태와 건수를 함께 선택하고 <b>삽입 → 차트</b>에서 가로 막대형을 고릅니다.</li>
      </ul>`}
      <p class="eo-check">상태를 바꿀 때는 Lists에서 원래 요청을 찾아 고칩니다.</p>
    </section>`
  }

  // A small airport shuttle scene illustrates the subject of the example slide.
  const shuttle = `<svg class="eo-car" viewBox="0 0 340 100" fill="none" aria-hidden="true">
    <path fill="#2b5565" d="M0 96V82H36V60H59V74H76V54H88V41H106V67H121V52H141V61H236V49H259V26H274V38H286V56H310V36H329V60H340V96Z"/>
    <path d="M0 84H340" stroke="#6eb7b1" stroke-width="2"/>
    <path d="M12 92H196M225 92H335" stroke="#537984" stroke-width="2" stroke-dasharray="11 10"/>
    <path d="M248 65H257V58H248ZM277 48H282V42H277ZM317 46H322V39H317Z" fill="#ffbe8f"/>
    <path d="M145 80V43Q145 35 153 35H223Q231 35 237 43L252 59L267 63Q273 64 273 71V80Z" fill="#f5f6ee"/>
    <path d="M151 42H171V58H151ZM176 42H197V58H176ZM202 42H221V58H202ZM226 42H231L246 58H226Z" fill="#2b6674"/>
    <path d="M145 68H273V76H145Z" fill="#ff9253"/>
    <path d="M207 35V31H218V35Z" fill="#ffbb56"/>
    <path d="M184 62H192M213 62H221" stroke="#2b6674" stroke-width="2"/>
    <g fill="#142d3a" stroke="#e0e8d4" stroke-width="2.8"><circle cx="168" cy="79" r="7"/><circle cx="250" cy="79" r="7"/></g>
    <path d="M62 82V46M298 82V52" stroke="#9adac2" stroke-width="4"/>
    <path d="M62 26L45 69H79ZM298 37L287 72H309Z" fill="#58b9a6"/>
    <path d="M119 14c0-17 24-17 24 0 0 8-12 21-12 21s-12-13-12-21Z" fill="#ff995a"/>
    <circle cx="131" cy="14" r="4.7" fill="#173747"/>
    <path d="M131 36V83" stroke="#ffc393" stroke-width="1.6" stroke-dasharray="4 4"/>
  </svg>`

  function briefing(rows,brief) {
    const open = rows.filter(item=>item.status!=='완료')
    const urgent = open.filter(item=>item.urgency==='긴급'&&item.category==='이동')
    return `<section class="eo-ppt">
      ${badge('PowerPoint','파워포인트','미완료 요청 → 교대 회의 한 장','M3 4h18v13H3zM12 17v4M8 21h8M7 13V9M12 13V7M17 13v-2')}
      <div class="eo-example">
        <div class="eo-slide">
          <span>바다 07　·　12월 23일 오전 회의</span>
          <strong>남은 요청 <em>${open.length}건</em></strong>
          <div>긴급한 배차 ${urgent.length}건부터 확인</div>
          ${shuttle}
        </div>
      </div>
      ${brief?'':`<ul>
        <li><b>홈 → 새 슬라이드</b>로 한 장을 만듭니다. 접수와 진행을 더한 ${open.length}건을 제목에 씁니다.</li>
        <li><b>삽입 → 그림</b>으로 차량 그림을 넣어 먼저 확인할 업무를 보여 줍니다.</li>
        <li><b>슬라이드 쇼 → 처음부터</b>를 눌러 발표합니다. <b>Esc</b> 키를 누르면 편집 화면으로 돌아옵니다.</li>
      </ul>`}
      <p class="eo-check">공항 픽업과 다음 날 출근 차량은 서로 다른 배차 요청입니다.</p>
    </section>`
  }

  window.ecoOffice = (brief=false) => {
    const rows = window.caseRows
    const totals = ['접수','진행','완료'].map(label=>[label,rows.filter(row=>row.status===label).length])
    return `<section class="fdi-unit eo-office">
      <h3>한 대장으로 안내문, 그래프, 발표 자료를 만듭니다</h3>
      <p>오늘 직접 접수할 건은 공항 픽업 한 건입니다. 아래는 <b>2회차에 완성할 ${rows.length}건</b> 중 필요한 내용을 사람이 직접 옮겨 쓴 예시입니다.</p>
      <div class="eo-source">
        <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 5h2m5 0h9M4 12h2m5 0h9M4 19h2m5 0h9"/></svg>
        <b>Lists 업무 대장</b><span>12월 23일 오전 10시 기준</span>
      </div>
      <div class="eo-outputs">${letter(brief)}${counts(rows,totals,brief)}${briefing(rows,brief)}</div>
      <p class="eo-update"><b>대장을 수정하면 어떻게 될까요?</b>　직접 옮겨 적은 문장과 숫자는 그대로입니다. 발표 직전에 대장의 상태를 다시 확인하고 바뀐 내용을 반영하세요.</p>
    </section>`
  }
})()
