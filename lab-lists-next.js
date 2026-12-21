(() => {
  'use strict';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[c]);
  const button = (key, label, style = '', current = false) =>
    `<button type="button" data-ll="${key}" class="${style}"${current ? ' aria-current="true"' : ''}>${esc(label)}</button>`;
  const field = (key, label, options, value) =>
    `<label>${esc(label)}<select data-ll-field="${key}">${options.map(([v, text]) =>
      `<option value="${esc(v)}"${v === value ? ' selected' : ''}>${esc(text)}</option>`).join('')}</select></label>`;
  const pick = (key, label, values) => field(key, label, [['', '선택하세요'], ...values.map(v => [v,v])], '');
  const ids = rows => rows.length ? rows.map(r => r.id).join('·') + '번' : '해당 없음';
  const date = value => value.slice(5).replace('-', '/');

  window.makeListsLab = (root, lesson, rows, activity) => {
    const board = document.createElement('section');
    board.className = 'listlab';
    board.setAttribute('aria-label', '바다 07 · 업무요청_03 가상 실습');
    root.replaceChildren(board);
    const source = rows.map(r => ({...r})).sort((a,b) => a.id-b.id);
    const editing = Number(lesson) === 2;
    const categories = [...new Set(source.map(row => row.category))];
    const checks = [
      '기술자 3명의 23일 김해공항 도착이 2시간 늦어졌습니다. 22일 마감인 새 배차 회신이 아직 없습니다.',
      '숙소에는 22시 이후 도착할 예정입니다. 오늘 들어갈 객실 세 개의 입실 가능 여부를 확인할 차례입니다.',
      '24일 7시 숙소에서 출발해 현장 동문에 모입니다. 안내 수신은 확인됐고 차량 배정은 별도로 확인합니다.',
      '현장에서 무전기 세 대를 요청했습니다. 견적에 충전기가 포함되는지도 확인해야 합니다.',
      '후속 인원의 객실 한 개를 이틀 더 쓸 수 있는지 확인합니다. 오늘 입실할 세 객실과 구분하세요.',
      '본점과 현장에 있는 두 일정표의 방문 날짜를 대조하고 있습니다. 날짜 일치 여부는 아직 확인 중입니다.',
      '24일 7시 숙소 출발용 대체 차량을 오늘 확인합니다. 김해공항에서 데려올 차량과 구분하세요.',
      '조끼 세 벌을 세고 인수까지 확인했습니다. 견적만 요청한 무전기와 진행 상태를 구분하세요.'
    ];
    const views = [
      ['내 미완료', '본인이 맡은 접수와 진행을 찾으세요. 김해공항 배차 회신, 숙소 입실, 방문 일정표 세 건을 살펴보세요.', {person:'본인'}],
      ['긴급 미완료', '모든 담당자의 긴급한 접수와 진행을 찾으세요. 오늘 밤 픽업은 본인, 내일 아침 출근 차량은 짝이 맡았습니다.', {urgency:'긴급'}],
      ['기한 초과 미완료', '2026년 12월 23일 전까지 확인하기로 한 접수와 진행을 찾으세요. 숙소 연장은 21일 마감이라 기한이 지났습니다.', {date:'2026-12-23'}]
    ];
    let count, saved, target, filters, order, group;
    const ax = selector => board.querySelector(selector);
    const feedback = (text, warning = false) => {
      const el = ax('.ll-note');
      el.classList.toggle('ll-warning', warning);
      el.textContent = text;
    };
    const head = (title, progress) => `
      <div class="ll-bar"><strong>${title}</strong><span>${progress}</span>${button('reset','처음부터')}</div>
      <p class="ll-small">바다 07 · 2026년 12월 23일 아침을 가정한 가상 실습입니다. 회사 목록에 저장되지 않으며 교재를 새로고침하면 기록이 사라집니다.</p>`;
    const notice = '<p role="status" aria-live="polite" aria-atomic="true" class="ll-note"></p>';
    // The comparison strip keeps source numbers fixed even when the table is sorted.
    function filterTrace(list){
      const active=new Set(list.map(r=>r.id));
      const hidden=source.filter(r=>!active.has(r.id));
      const trace=source.map(r=>`<span${active.has(r.id)?' class="ll-shown"':''}>${r.id}</span>`).join('');
      const visible=list.length;
      const note=hidden.length?'가려진 요청 '+hidden.length+'건 · '+ids(hidden):'모든 요청이 보입니다.';
      return `<div class="ll-trace">
        <p>원본 ${source.length}건 중 <strong>${visible}건 표시</strong></p>
        <div aria-hidden="true">${trace}</div><span>${note}</span>
      </div>`;
    }
    const showTable=(list,canEdit)=>{
      const keys=allKeys.slice(0,editing?4+added:7);
      const part=data=>`<table><caption>업무요청_03 · ${scratch?'자유 연습용 사본':'2026년 월/일'}</caption>
        <thead><tr>${keys.map(k=>'<th scope="col">'+(k==='title'?'번호와 제목':labels[k])+'</th>').join('')}${canEdit?'<th scope="col">작업</th>':''}</tr></thead>
        <tbody>${data.map(r=>`<tr><th scope="row"><span>${r.id}</span> ${esc(r.title)}</th>
           ${keys.slice(1).map(k=>`<td data-label="${labels[k]}">${esc(k==='date'?(scratch?r.date:date(r.date)):r[k]||'—')}</td>`).join('')}
           ${canEdit?`<td><button type="button" data-ll="edit-${r.id}" aria-label="${esc(r.title)} 편집">편집</button></td>`:''}</tr>`).join('')}</tbody></table>`;
      const groups=statusList.map(s=>[s,list.filter(r=>r.status===s)]).filter(([,v])=>v.length);
      ax('.ll-result').innerHTML=(editing?'':filterTrace(list))+`<div class="ll-count"><strong>${list.length}건</strong> ${ids(list)}</div>`+
        (!list.length?'<p>조건에 맞는 요청이 없습니다. ‘모든 항목’을 누르면 전체 여덟 건이 돌아옵니다.</p>':
          group?groups.map(([s,items])=>`<details open><summary>${s} · ${items.length}건</summary>${part(items)}</details>`).join(''):part(list));
    };
    const labels={title:'제목',status:'상태',person:'담당자',date:'마감일',category:'구분',urgency:'긴급도',memo:'처리메모'};
    const statusList=['접수','진행','완료'];
    const definitions=[
      ['구분','선택 항목',categories,''],
      ['긴급도','선택 항목',['일반','긴급'],'일반'],
      ['처리메모','여러 줄 텍스트',[],'']
    ];
    const clean=str=>String(str||'').replace(/[\s,·.→➜\-]/g,'');
    const same=(k,value,expected)=>k==='memo'?clean(value)===clean(expected):value.trim().replace(/\s+/g,' ')===expected;
    const option=(key,label,opts,value='')=>field(key,label,[['','선택하세요'],...opts.map(v=>[v,v])],value);
    let added, entries, joined, checking, scratch;
    function enter(at,withCategory=false) {
      joined=at>=0; scratch=false;
      added=withCategory?1:at<0?0:3;
      count=Math.max(0,at);
      entries=source.slice(0,Math.max(3,count)).map((r,i)=>i<count?{...r}:{...r,category:'',urgency:'',memo:''});
      checking='';
      drawRows(joined?'위 단계까지 예시로 채웠습니다. 지금부터 직접 연습해 보세요.':'');
    }
    const joiner=()=>`<details class="ll-join"><summary>중간부터 합류하기　·　3건 / 5건 / 8건</summary>
      <p>이 창의 표를 예시로 바꿉니다. 지금까지 직접 입력한 값은 사라집니다.</p>
      <div class="ll-bar">${[[0,'열 준비 · 첫 편집'],[3,'세 건 보완 · 4번부터'],[5,'다섯 건 · 그리드부터'],[8,'여덟 건 · 검산부터']].map(([n,label])=>button('jump-'+n,label)).join('')}</div></details>`;
    const listStatus=()=>`<div class="ll-bar ll-tabs">${['',...statusList].map((s,i)=>button('only-'+i,s||'모든 항목','',checking===s)).join('')}${button('grid','그리드 보기에서 편집')}${button('scratch',scratch?'기준 8건 복원':'혼자 해보기 · 사본 수정')}</div>`;
    function drawRows(message='') {
      const r=source[count], def=definitions[added];
      const mode=def?'열 만들기 '+(added+1)+' / 3':count===8?'8건 검산':count<3?'있는 요청에 덧쓰기':count<5?'새 요청 한 줄 넣기':'여러 줄을 한꺼번에 입력하기';
      let body='';
      if(def){
        const firstLook=added===0&&(!activity||activity===1);
        body=firstLook?`<div class="ll-task"><h3>먼저 준비된 세 줄을 읽어 보세요</h3>
          <p>첫날과 별도인 예시입니다. 1번은 업체에 문의한 뒤라 진행, 2번 숙소는 접수, 3번 안내는 완료입니다.</p></div>
          <div class="ll-action ll-bar">${button('column','+ 열 추가')}<span>세 줄을 확인한 뒤 ‘구분’ 열을 만듭니다.</span></div>`:
          `<div class="ll-task"><h3>‘${def[0]}’ 열을 만드세요</h3><p>${['이동·숙소·현장·조달 중 한 단어만 고릅니다. 처음에는 빈칸으로 둡니다.','일반·긴급 중 하나만 고릅니다. 처음에는 일반이 보이게 합니다.','바뀐 시각과 기다리는 회신을 적을 수 있게 여러 줄 텍스트로 만듭니다.'][added]}</p></div>
          <div class="ll-action ll-bar">${button('column','+ 열 추가','ll-primary')}<span>항목은 여전히 3건</span></div>`;
      }else if(r){
        body=`<div class="ll-task"><h3>${r.id}번 · ${esc(r.title)}</h3><p>${checks[count]}</p>
          <p>${r.person}　·　${date(r.date)} 마감　·　${r.status}　·　${r.category}　·　${r.urgency}</p><p>메모　${r.memo}</p></div>
          <div class="ll-bar ll-action">${count<3?button('edit-'+r.id,'예제 '+r.id+'번 편집','ll-primary'):''}
          ${button('add','＋ 새 항목 추가',count>=3 && count<5?'ll-primary':'')}
          ${count>=5?button('grid','그리드 보기에서 편집','ll-primary'):''}</div>`;
      }else{
        body=`<div class="ll-task">${scratch?`<h3>자유 연습용 사본 · 8건</h3><p>짝과 7번 차량의 배정이 끝났다고 가정하세요. 편집에서 상태와 메모를 고친 뒤 완료만 걸러 확인해 보세요. 가상 값만 적습니다. ‘기준 8건 복원’을 누르면 연습 변경분이 사라집니다.</p>`:'<h3>상태별로 확인하세요</h3><p>접수와 진행은 각각 3건입니다. 완료 2건 중 하나인 조끼 입고를 확인하세요. 아래 상태를 하나씩 누른 뒤 모든 항목으로 돌아오세요.</p>'}</div>
          <div class="ll-action">${listStatus()}</div>`;
      }
      board.innerHTML=head(mode,(joined?'예시 합류 · ':'')+entries.length+'건')+joiner()+body+notice+'<div class="ll-editor"></div><div class="ll-result"></div>';
      showTable(entries.filter(r=>!checking || r.status===checking),added===3);
      const prompt=def?(added===0&&activity===0?'아래 표에서 제목·상태·담당자·마감일 네 열을 확인하세요.':'표 윗줄에서 마지막 열을 확인하고 ‘+ 열 추가’를 누르세요.'):count<3?'같은 제목의 기존 요청을 찾으세요. 새로 적으면 중복됩니다.':count<5?'새 제목이므로 새 항목을 추가하세요.':count<8?'그리드는 표 안에서 여러 칸을 고칠 때 씁니다. 6~8번의 빈 줄을 채워 보세요.':'세 건 보완, 다섯 건 추가로 여덟 건입니다. 한 줄은 편집, 여러 줄은 그리드로 고칠 수 있습니다.';
      feedback(message||prompt);
    }
    function columnEditor() {
      const [name,kind,opts,base]=definitions[added];
      ax('.ll-action').hidden=true;
      ax('.ll-editor').innerHTML=`<h3>새 열 만들기</h3><div class="ll-fields">
       ${pick('kind','종류',['한 줄 텍스트','선택 항목','여러 줄 텍스트'])}
       <label>열 이름<input data-name autocomplete="off" maxlength="20" placeholder="${name}"></label></div>
       ${opts.length?`<p>한 칸에 한 단어씩 넣으세요. Tab 키로 다음 칸으로 이동할 수 있습니다.</p><div class="ll-fields ll-opts">
       ${opts.map((v,i)=>`<label>선택지 ${i+1}<input data-opt autocomplete="off" maxlength="25" placeholder="${v}"></label>`).join('')}
       ${field('initial','기본값',[['','빈칸'],...opts.map(v=>[v,v])],'')}</div><div class="ll-bar">
       <label><input type="checkbox" data-multiple> 여러 항목 선택</label>
       <label><input type="checkbox" data-custom> 새 값 허용</label></div>`:''}
       <div class="ll-bar">${button('add-col','열 저장','ll-primary')}${button('back','취소')}</div>`;
      feedback(name+' 열의 종류는 '+kind+'입니다. '+(opts.length?'선택지는 '+opts.join('·')+' 순서로 적고 기본값은 '+(base||'빈칸')+'으로 둡니다.':'변경 사유와 기다리는 답을 기록하는 열입니다.'));
      ax('[data-ll-field=kind]').focus({preventScroll:true});
    }
    function fail(input,hint){
      input.focus({preventScroll:true});
      feedback(hint,true);
      input.setAttribute('aria-invalid','true');
      input.scrollIntoView({block:'nearest'});
      if(ax('.ll-note').getBoundingClientRect().top<0) ax('.ll-note').scrollIntoView({block:'nearest'});
    }
    function saveColumn(){
      const [name,kind,opts,base]=definitions[added], nameInput=ax('[data-name]'), type=ax('[data-ll-field=kind]');
      if(type.value!==kind) return fail(type,name+' 열에는 '+kind+'를 고르세요.');
      if(nameInput.value.trim()!==name)return fail(nameInput,'열 이름은 '+name+'입니다. 선택지와 구분하세요.');
      const inputs=Array.from(board.querySelectorAll('[data-opt]'));
      for(const [i,v] of opts.entries()){
        if(inputs[i].value.trim()!==v)return fail(inputs[i],(i+1)+'번 칸에는 ‘'+v+'’ 한 단어만 넣으세요.');
      }
      if(opts.length){
        const init=ax('[data-ll-field=initial]');
        if(init.value!==base) return fail(init,base?'새 항목의 기본값을 일반으로 정합니다.':'구분의 기본값은 빈칸으로 둡니다.');
        if(ax('.ll-editor input:checked')) return fail(ax('.ll-editor input:checked'),'여러 항목 선택과 새 값 허용을 모두 꺼야 한 값만 고릅니다.');
      }
      added++;
      drawRows(name+' 열을 추가했습니다. 열이 늘어도 요청은 세 건입니다.');
    }
    const allKeys=Object.keys(labels);
    function cell(r,k){
      const id='row-'+r.id+'-'+k;
      const opt={status:statusList,person:['본인','짝'],category:categories,urgency:['일반','긴급']}[k];
      const attrs=`aria-label="${r.id}번 ${labels[k]}" id="${id}" data-ll-field="${k}" data-row="${r.id}"`;
      const value=r[k]||'';
      const control=opt?`<select ${attrs}>${['',...opt].map(x=>`<option value="${x}"${value===x?' selected':''}>${x||'선택'}</option>`).join('')}</select>`:
        k==='memo'?`<textarea ${attrs} rows="2" maxlength="160">${esc(value)}</textarea>`:
        `<input type="${k==='date'?'date':'text'}" ${attrs} maxlength="75" value="${esc(value)}" autocomplete="off">`;
      return `<label>${labels[k]}${control}</label>`;
    }
    // Leave the learner's decisions (status, owner, date, category, urgency) untouched.
    const exampleButton=(id,hasTitle)=>scratch?'':button('text-'+id,hasTitle?'예시 제목·메모 넣기':'예시 메모 넣기','ll-example');
    function insertExample(id,trigger){
      const row=source[id-1];
      let inserted=false;
      for(const k of ['title','memo']){
        const input=ax('#row-'+id+'-'+k);
        if(!input||input.value.trim())continue;
        input.value=row[k];
        input.dispatchEvent(new Event('input',{bubbles:true}));
        inserted=true;
      }
      const message=inserted?'비어 있던 글 칸만 채웠습니다. 나머지 칸은 직접 골라 주세요.':'입력한 글을 유지했습니다. 예시로 바꾸고 싶은 칸만 비운 뒤 다시 누르세요.';
      const hint=trigger.parentElement.querySelector('.ll-example-tip');
      hint.textContent=message;
    }
    const exampleTools=(id,hasTitle)=>scratch?'':`<div class="ll-bar ll-write">${exampleButton(id,hasTitle)}<span role="status" class="ll-example-tip">빈칸만 채웁니다. 넣은 뒤에도 고칠 수 있습니다.</span></div>`;
    function openItem(key){
      const id=key==='add'?count+1:Number(key.slice(5));
      if(key==='add' && count<3)return feedback('이미 등록한 제목입니다. 기존 요청의 편집을 누릅니다.',true);
      if(count<8 && id!==count+1)return feedback('먼저 '+(count+1)+'번 ‘'+source[count].title+'’을 처리하세요.',true);
      const row=entries[id-1]||{id,status:'접수',urgency:'일반'};
      const keys=id<4&&count<3?allKeys.slice(id===1?1:4):allKeys;
      ax('.ll-action').hidden=true;
      ax('.ll-editor').innerHTML=`<h3>${key==='add'?'새 항목':'편집'} · ${id}번</h3>
        ${id===1&&count===0?`<div class="ll-replay">${button('replay','접수부터 다시 연습')}<p>처음 세 칸만 접수 시점으로 바꿉니다. 구분·긴급도·처리메모는 그대로 남습니다. 다시 맞춰 저장해 보세요.</p></div>`:''}
        ${exampleTools(id,keys.includes('title'))}
        <div class="ll-fields">${keys.map(k=>cell(row,k)).join('')}</div>
        <div class="ll-bar">${button('submit','저장','ll-primary')}${button('back','취소')}</div>`;
      feedback(scratch?'이 사본에서는 예시와 다른 값도 저장됩니다. 실제 이름이나 회사 정보는 적지 마세요.':'숫자와 시각을 눈으로 대조하세요. 메모를 직접 입력하거나 예시 문장을 복사할 수 있습니다.');
      ax('.ll-editor [data-ll-field]').focus({preventScroll:true});
    }
    function replayPickup(){
      const status=ax('#row-1-status');
      status.value='접수';
      ax('#row-1-person').value='';
      ax('#row-1-date').value='';
      for(const input of board.querySelectorAll('.ll-editor [aria-invalid]'))input.removeAttribute('aria-invalid');
      feedback('업체에 문의한 뒤에는 상태를 진행, 담당자를 본인, 마감일을 2026년 12월 22일로 맞춥니다. 23일은 실제 도착일입니다.');
      status.focus({preventScroll:true});
    }
    function grid(){
      const editable=entries.length===8?source:source.slice(count);
      ax('.ll-action').hidden=true;
      ax('.ll-result').innerHTML='';
      ax('.ll-editor').innerHTML=`<div class="ll-bar"><h3>그리드 보기　·　${editable.length}줄</h3>${button('submit','그리드 보기 종료','ll-primary')}${button('back','취소')}</div>
        <p>빈칸을 눌러 입력하세요. Tab 키는 다음 칸, Shift와 Tab은 앞 칸입니다. 날짜는 2026년 12월입니다. 종료를 누르면 이 교재에서만 답을 확인합니다.</p>
        <div class="ll-grid">${editable.map(r=>`<div class="ll-gridrow"><div class="ll-caption">
        <strong>${r.id}번</strong><details${r.id===6?' open':''}><summary>입력할 내용 확인</summary>
        <p>${allKeys.map(k=>r[k]).join('　·　')}</p></details></div>
        ${exampleTools(r.id,true)}
        <div class="ll-cells">${allKeys.map(k=>cell(entries[r.id-1]||{id:r.id},k)).join('')}</div></div>`).join('')}</div>
        ${button('submit','그리드 보기 종료','ll-primary')}`;
      feedback(scratch?'바꾸고 싶은 칸을 눌러 고칩니다. 다른 연습 화면과 회사 대장에는 반영되지 않습니다.':'제목과 처리메모는 직접 쓰거나 예시로 넣습니다. 나머지는 각 줄의 ‘입력할 내용 확인’을 보고 고르세요.');
    }
    function submitRow(){
      const inGrid=!!ax('.ll-grid');
      const next=entries.map(r=>({...r}));
      let max=count;
      for(const input of board.querySelectorAll('.ll-editor [data-ll-field]')){
        const id=Number(input.dataset.row),k=input.dataset.llField,expected=source[id-1][k];
        input.removeAttribute('aria-invalid');
        if(scratch&&!input.value.trim())return fail(input,id+'번 '+labels[k]+' 칸에 가상 값을 넣어 주세요.');
        if(!scratch&&!same(k,input.value,expected)){
          const msg=id+'번의 ‘'+labels[k]+'’ 칸을 확인하세요. 연습값은 ‘'+expected+'’입니다. 입력 중인 다른 값은 그대로 남아 있습니다.';
          if(inGrid){
            let tip=input.closest('.ll-gridrow').querySelector('.ll-inline');
            board.querySelectorAll('.ll-inline').forEach(el=>el.remove());
            tip=document.createElement('p');tip.className='ll-inline';tip.setAttribute('role','alert');tip.textContent=msg;
            input.closest('.ll-gridrow').querySelector('.ll-caption').after(tip);
            input.setAttribute('aria-invalid','true');input.focus({preventScroll:true});input.scrollIntoView({block:'center'});
            feedback(msg,true);return;
          }
          return fail(input,msg);
        }
        if(!next[id-1]) next[id-1]={id};
        next[id-1][k]=input.value.trim();max=Math.max(max,id);
      }
      entries=next;count=max;checking='';
      drawRows(scratch?'자유 연습용 표를 수정했습니다. 고친 줄을 다시 찾아 상태와 메모를 대조하세요.':count===8?'모두 8건입니다. 상태 버튼으로 확인한 뒤 필요하면 다시 편집하세요.':count<4?'같은 줄에 저장했습니다. 전체 3건입니다.':'저장했습니다. 전체 '+entries.length+'건입니다.');
    }
    const blank={status:'',person:'',urgency:'',date:'',op1:'',val1:'',join:'',op2:''};
    function matches(rule){
      let list=source.filter(r=>{
        if(target===2){
          const left=!rule.op1||!rule.val1||(rule.op1==='ne'?r.status!==rule.val1:r.status===rule.val1);
          const right=!rule.op2||!rule.date||(rule.op2==='lt'?r.date<rule.date:r.date<=rule.date);
          return rule.join==='or'?left||right:left&&right;
        }
        return (!rule.status || (rule.status==='open'?r.status!=='완료':r.status===rule.status))
          && (!rule.person || rule.person===r.person) && (!rule.urgency || rule.urgency===r.urgency);
      });
      if(order) list.sort((a,b)=>order*a.date.localeCompare(b.date));
      return list;
    }
    function advanced(){
      return `<div class="ll-rule"><h3>현재 보기 편집　·　필터</h3>
      <p>완료를 제외하고 12월 23일 아침보다 일찍 마감된 요청을 찾습니다. 빈 조건은 전체로 표시합니다.</p>
      <div class="ll-rule-row"><b>① 상태</b>${field('op1','비교 방식',[['','선택하세요'],['eq','같음'],['ne','같지 않음']],filters.op1)}
      ${option('val1','상태 값',statusList,filters.val1)}</div>
      ${field('join','두 줄을 잇는 말',[['','선택하세요'],['and','그리고'],['or','또는']],filters.join)}
      <div class="ll-rule-row"><b>② 마감일</b>${field('op2','비교 방식',[['','선택하세요'],['lt','보다 작음'],['le','작거나 같음']],filters.op2)}
      ${field('date','기준일',[['','선택하세요'],['2026-12-23','2026. 12. 23.'],['2027-01-13','2027. 1. 13.']],filters.date)}</div>
      <p>‘그리고’는 두 조건을 모두 만족해야 남깁니다. ‘또는’은 하나만 맞아도 남깁니다. 잇는 말을 정하기 전에는 두 조건을 함께 적용합니다.</p></div>`;
    }
    function drawViews(message=''){
      const current=views[target];
      const complete=saved.every(Boolean);
      const taskTitle=current?current[0]:complete?'같은 대장으로 돌아왔습니다':'원본 여덟 건을 정렬하고 걸러 보세요';
      const taskCopy=current?current[1]:complete?'공항 픽업은 여러 보기에 나와도 원본 한 건입니다. 모든 항목을 누르면 조건을 풀고 원래 순서로 돌아갑니다.':'완료만 고르면 3·8번이 보입니다. 접수와 진행을 고르면 여섯 건, 본인 담당까지 고르면 세 건입니다. ‘모든 항목’은 여덟 건을 다시 보여 줍니다.';
      const regular=`<div class="ll-fields">
       ${field('status','상태',[['','전체'],['open','접수와 진행'],['진행','진행만'],['접수','접수만'],['완료','완료만']],filters.status)}
       ${field('person','담당자',[['','전체'],['본인','본인'],['짝','짝']],filters.person)}
       ${field('urgency','긴급도',[['','전체'],['긴급','긴급'],['일반','일반']],filters.urgency)}
      </div>`;
      const saveBar=current?`<div class="ll-bar">
        ${button('save',saved[target]?'조건 다시 확인':'개인 보기 저장','ll-primary')}
        ${button('restore',saved[target]?'저장한 조건 복원':'조건 지우기')}
        ${saved[target]&&!complete?button('next','다음 보기 연습'):''}
      </div>`:'';
      board.innerHTML=head('한 대장에 보기 세 개',saved.filter(Boolean).length+' / 3개 저장')+
       `<details class="ll-join"><summary>중간부터 합류하기 · 저장된 보기 예시</summary><p>이 탭의 보기를 선택한 예시로 바꿉니다. 개인 보기는 수업 중인 이 창에서만 유지됩니다.</p>
       <div class="ll-bar">${button('load-1','내 미완료까지')}${button('load-2','긴급까지')}${button('load-3','세 보기 모두')}</div></details>
       <div class="ll-bar ll-tabs">${button('all','모든 항목','',target===-1)}
         ${views.map(([name],i)=>button('view-'+i,(saved[i]?'✓ ':'')+name,'',target===i)).join('')}</div>
       <div class="ll-task"><h3>${taskTitle}</h3><p>${taskCopy}</p></div>
       ${target===2?advanced():regular}
       ${saveBar}
       ${notice}
       <div class="ll-bar ll-sort">${button('sort-1','마감일 · 오래된 순','',order===1)}${button('sort-2','마감일 · 최신순','',order===-1)}${button('group',group?'그룹 해제':'상태별로 묶어 보기','',group)}</div>
       <div class="ll-result"></div>`;
      showTable(matches(filters),false);
      feedback(message || (current?'조건을 고르면 아래 표의 제목과 건수가 바뀝니다. 원하는 조건을 모두 정한 뒤 저장하세요.':'번호의 진한 부분은 보이는 요청, 흐린 부분은 가려진 요청입니다. 보기 이름 옆 ✓는 저장했다는 뜻입니다.'));
    }
    function goal(i){
      return i===2?{...blank,op1:'ne',val1:'완료',join:'and',op2:'lt',date:'2026-12-23'}:
        {...blank,status:'open',...views[i][2]};
    }
    function saveView(){
      const rule=goal(target), wrong=Object.keys(rule).find(k=>rule[k]!==filters[k]);
      if(wrong){
        const hints={
          status:'상태를 접수와 진행으로 맞추세요. 지금은 건수가 같아도 새 접수가 들어오면 결과가 달라집니다.',
          person:rule.person?'담당자를 본인으로 골라 보세요.':'짝의 일도 포함하려면 담당자를 전체로 돌리세요.',
          urgency:rule.urgency?'긴급도에서 긴급을 골라 보세요.':'긴급도를 전체로 돌려 일반 요청도 포함하세요.',
          op1:'첫 줄은 끝난 일을 제외합니다. 같지 않음을 고르세요.',val1:'첫 줄의 상태 값은 제외할 상태인 완료입니다.',
          join:'두 조건을 모두 만족해야 합니다. 그리고를 고르세요. 또는을 쓰면 이미 끝난 일이나 내일 마감인 일도 남습니다.',
          op2:'23일 당일 마감은 아직 늦지 않았습니다. 마감일은 보다 작음으로 맞추세요.',
          date:'기준일은 2026년 12월 23일입니다. 1월 기준으로 보면 미완료 여섯 건이 모두 기한을 넘깁니다.'
        };
        feedback(hints[wrong]+' 저장한 조건은 바뀌지 않았습니다.',true);
        ax('[data-ll-field="'+wrong+'"]').focus({preventScroll:true});
        return;
      }
      saved[target]={...filters};
      const list=matches(filters);
      const report=['배차 회신, 늦은 입실, 방문 날짜를 확인합니다.','공항 차량과 출근 차량은 모두 회신 대기 중입니다.','기한이 지난 숙소 건은 후속 인원의 객실 한 개 연장입니다.'];
      drawViews('‘'+views[target][0]+'’ 조건을 저장했습니다. '+list.length+'건 · '+ids(list)+'입니다. '+report[target]+
        (target===2?' 기준일만 1월 13일로 바꾸어 여섯 건을 확인한 뒤 저장한 조건 복원을 누르세요.':' 다른 보기로 이동했다가 다시 열어 보세요.'));
    }
    function start(){
      target=-1; order=0;group=false;saved=[null,null,null];filters={...blank};
      if(editing) enter(-1);
      else drawViews();
    }
    // A correction should dismiss the stale prompt pointing at the previous value.
    board.addEventListener('input',event=>{
      const input=event.target;
      if(!editing||!input.hasAttribute('aria-invalid'))return;
      input.removeAttribute('aria-invalid');
      input.closest('.ll-gridrow')?.querySelector('.ll-inline')?.remove();
      feedback('고친 값을 확인하고 다시 저장하세요.');
    });
    board.addEventListener('change',event=>{
      if(editing||!event.target.matches('select[data-ll-field]')) return;
      filters[event.target.dataset.llField]=event.target.value;
      const list=matches(filters);showTable(list,false);
      feedback('현재 '+list.length+'건 · '+ids(list)+'. '+(saved[target]?'비교 중입니다. 저장한 조건은 그대로입니다.':target===-1?'임시로 봅니다. 모든 항목을 누르면 풀립니다.':'조건이 맞으면 개인 보기를 저장하세요.'));
    });
    board.addEventListener('click',event=>{
      const key=event.target.closest('button[data-ll]')?.dataset.ll;
      if(!key) return;
      if(key==='reset') start();
      else if(editing){
        if(key.startsWith('text-'))return insertExample(Number(key.slice(5)),event.target.closest('button[data-ll]'));
        if(key==='back') drawRows('취소했습니다. 저장하기 전 상태입니다.');
        else if(key==='replay')replayPickup();
        else if(key==='submit'){submitRow();if(ax('[aria-invalid]'))return;}
        else if(key==='column') columnEditor();
        else if(key==='add-col'){saveColumn();if(ax('[aria-invalid]'))return;}
        else if(key.startsWith('jump-')) enter(Number(key.slice(5)));
        else if(key==='grid')grid();
        else if(key==='scratch'){
          scratch=!scratch;checking='';
          if(!scratch) entries=source.map(r=>({...r}));
          drawRows(scratch?'사본을 열었습니다. 다른 값도 저장할 수 있습니다.':'표를 연습 전 기준 8건으로 복원했습니다.');
        }
        else if(key.startsWith('only-')){
          checking=['',...statusList][Number(key.slice(5))];
          const list=entries.filter(r=>!checking||r.status===checking);
          drawRows((checking||'모든 항목')+' '+list.length+'건 · '+ids(list)+'. 필터를 바꿔도 원래 여덟 건이 남아 있습니다.');
        }
        else openItem(key);
      }else if(key==='save') saveView();
      else if(key==='group'||key.startsWith('sort-')){
        if(key==='group') group=!group;
        else order=key==='sort-1'?1:-1;
        drawViews('현재 '+matches(filters).length+'건입니다. 번호 그림은 원문 순서, 아래 표는 선택한 순서입니다. 그룹을 접어도 요청은 그대로입니다.');
      }else{
        if(key==='all') target=-1;
        if(key==='next') target=saved.findIndex(s=>!s);
        if(key.startsWith('view-'))target=Number(key.slice(5));
        if(key.startsWith('load-')){
          const at=Number(key.slice(5));saved=views.map((_,i)=>i<at?goal(i):null);
          target=at-1;
        }
        order=0;group=false;filters={...(saved[target]||blank)};
        drawViews(saved[target]?(key.startsWith('load-')?'저장된 예시를 불러왔습니다.':'저장한 조건으로 돌아왔습니다.'):key==='restore'?'연습 중인 조건을 지웠습니다.':'');
      }
      const wrap=board.closest('#inside');
      if(!wrap)return;
      if(editing && ax('.ll-editor').children.length){
        const cue=ax('.ll-task');
        if(cue)cue.scrollIntoView({block:'start'});
      }else if(!editing && ['save','group','sort-1','sort-2','restore'].includes(key)){
        ax('.ll-note').scrollIntoView({block:'center'});
      }else if(!editing && key==='view-2'){
        ax('.ll-rule').scrollIntoView({block:'start'});
      }else wrap.scrollTop=0;
    });
    // 처음 들어온 활동의 앞부분만 예시로 제공한다. 재방문하면 기존 DOM을 유지한다.
    if(editing&&activity>=2)enter([0,0,0,0,3,5,8][activity],activity===2);
    else if(!editing&&activity>=3){
      const count=[0,0,0,1,1,2,3][activity];
      order=0;group=false;
      saved=views.map((_,i)=>i<count?goal(i):null);
      target=[-1,-1,-1,0,1,2,2][activity];
      filters={...(saved[target]||blank)};
      drawViews('앞에서 만들었던 보기 '+count+'개를 예시로 준비했습니다.');
    }else start();
  };
})();
