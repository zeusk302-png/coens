(() => {
  'use strict'
  const topics = [
    null,
    ['한 요청을 가로로 읽어 보세요','요청 3건 · 제목과 상태를 나란히',
      ['가로 한 줄이 한 건입니다','첫 줄을 왼쪽부터 읽습니다. 공항 픽업을 요청했고 배차 답변을 기다려서 ‘진행’입니다.'],
      ['세로로 읽으면 열입니다','‘상태’ 아래만 내려다보세요. 진행, 접수, 완료를 빠르게 비교할 수 있습니다.'],
      ['같은 일은 그 줄에서 고칩니다','배차 답변이 오면 첫 줄을 다시 엽니다. 상태를 바꿔도 요청은 세 건 그대로입니다.']],
    ['새 칸을 더하면 모든 줄에 생깁니다','기존 4열 + 새 3열 = 모두 7열',
      ['처음에는 네 칸입니다','제목, 상태, 담당자, 마감일이 있습니다. 그림의 왼쪽 네 열이 기존 열입니다.'],
      ['구분과 긴급도를 더합니다','픽업 건에 ‘이동’과 ‘긴급’을 각각 표시합니다. 같은 열을 숙소 요청에도 쓸 수 있습니다.'],
      ['마지막 칸에 메모를 씁니다','첫 줄에 ‘배차 회신 대기’를 적습니다. 세 요청에 칸이 늘어도 요청은 세 건입니다.']],
    ['조건을 걸면 보이는 줄만 줄어듭니다','원본 8건 중 내 미완료 3건',
      ['처음에는 모두 봅니다','번호 하나가 요청 한 건입니다. 여덟 건 중 본인이 맡은 일은 1·2·6·8번입니다.'],
      ['완료를 가립니다','본인 담당 중 8번 조끼는 인수까지 마쳤습니다. 접수와 진행만 고르면 1·2·6번이 남습니다.'],
      ['다시 전체를 봅니다','‘모든 항목’에서 필터를 지우면 여덟 건을 다시 봅니다. 가려진 줄은 원본에 남아 있습니다.']],
    ['같은 팀에서도 보는 사람이 달라요','가상 팀 10명 · 색이 진한 사람이 참여자',
      ['표준 채널에는 팀 전체가 참여합니다','도착이 20시로 늦어졌다는 공지는 01~10번이 있는 표준 채널에 남깁니다.'],
      ['채팅으로 두 사람이 얘기합니다','03번이 04번에게 늦은 입실 확인을 부탁할 때는 두 사람이 있는 일대일 채팅을 씁니다.'],
      ['비공개 채널은 구성원을 정합니다','이 예시에서 견적 검토방의 구성원은 01·03·05번입니다. 04번은 이 방에 들어 있지 않습니다.']],
    ['두 화면에서 한 대장을 엽니다','업무요청_03 · 원본 1개, 요청 8건',
      ['처음 저장한 곳을 봅니다','교육용 팀의 SharePoint 사이트에 업무요청_03이 있습니다. 아래 작은 칸 하나가 요청 한 건입니다.'],
      ['Teams에 여는 길을 더합니다','채널에 탭을 만들고 ‘기존 목록’을 연결합니다. 두 화면에서 같은 목록을 열 수 있습니다.'],
      ['건수가 달라도 먼저 대조합니다','사이트와 목록 이름을 봅니다. 같은 대장이면 양쪽의 보기와 필터를 맞춰 여덟 건을 확인합니다.']],
    ['숙소 요청 한 건만 넘깁니다','1번 픽업은 A 유지 · 2번 숙소만 B로',
      ['처음에는 A가 두 건을 맡습니다','A는 공항 픽업과 늦은 입실을 함께 맡고 있습니다. 입실 요청은 아직 접수 상태입니다.'],
      ['담당자만 B로 바꿉니다','2번 숙소 요청을 엽니다. B에게 세 객실 모두 22시 이후 들어갈 수 있는지 확인해 달라고 합니다.'],
      ['문의한 뒤 진행으로 바꿉니다','B가 숙소에 문의했다면 회신 대기라고 적습니다. 같은 2번을 고쳤으므로 전체 건수는 그대로입니다.']],
    ['무엇이 흐름을 시작하게 할까요','이 흐름의 시작 조건 · 새 항목 생성',
      ['먼저 올린 건은 그대로 둡니다','기준 픽업 요청을 먼저 저장합니다. 그 뒤 흐름을 켜도 이 건을 거슬러 올라가 처리하지 않습니다.'],
      ['기존 메모를 수정합니다','같은 요청에 ‘배차 회신 대기’를 더 적습니다. 새 항목이 생기지 않아 실행은 0회입니다.'],
      ['새 줄을 저장하면 시작합니다','흐름을 켠 뒤 새 시험 요청을 넣으면 한 번 시작합니다. 그다음에야 긴급한지 살펴봅니다.']],
    ['긴급도를 보고 두 길로 나뉩니다','시험 2건 · 작성 1회 · 전송 0건',
      ['새 요청을 한 건씩 읽습니다','‘긴급도 Value’는 선택한 글자입니다. 이 값이 ‘긴급’과 같은지 비교합니다.'],
      ['시험A는 참으로 갑니다','픽업 요청은 긴급입니다. ‘작성’에 정해 둔 문구와 이번 요청의 제목을 합칩니다.'],
      ['시험B는 거짓으로 갑니다','숙소 요청은 일반입니다. 작성을 건너뜁니다. 두 경로 모두 사람에게 메시지를 보내지 않습니다.']],
    ['성공 표시 아래까지 읽습니다','두 실행 모두 성공 · 작성 결과는 서로 다름',
      ['시험A의 출력을 엽니다','긴급한 픽업 건입니다. ‘작성’의 출력에서 ‘긴급 확인’ 뒤에 실제 픽업 제목이 붙었는지 봅니다.'],
      ['시험B의 경로를 봅니다','일반인 숙소 건은 조건이 거짓입니다. ‘작성’은 건너뜀이지만 흐름은 설계한 대로 끝났습니다.'],
      ['업무 완료는 별도로 봅니다','두 흐름이 모두 성공해도 배차와 입실은 각각 회신이 필요합니다. 대장에서 다음 담당자와 할 일을 확인합니다.']]
  ]
  window.lessonModel = n => {
    const [title,caption,...lines]=topics[n]
    return `<div class="lm-host"><section class="lm ${n<4?'':n<7?'lm-violet':'lm-blue'}" aria-label="${title}">
      <div class="lm-visual"><div class="lm-frame" aria-hidden="true"><div class="lm-words"></div></div>
      <p class="lm-caption">${caption}</p></div>
      <div class="lm-copy"><h3>${title}</h3>${lines.map(([label,body],i)=>`<p class="lm-line"><span>${i+1}</span><b>${label}</b>${body}</p>`).join('')}</div>
    </section></div>`
  }
  const mounted=new WeakMap()
  window.mountLessonModel=(element,num)=>{
    if(!element) return ()=>{}
    mounted.get(element)?.()
    const n=+num, root=element.querySelector('.lm'), frame=root?.querySelector('.lm-frame')
    if (!frame) return ()=>{}
    const words=frame.querySelector('.lm-words'), lines=root.querySelectorAll('.lm-line')
    const T=window.THREE, white='#ffffff', ice='#d4e2e9', amber='#ffb256', ink='#16354d'
    const hue=n<4?'#008777':n<7?'#6754bf':'#2274c5'
    const pale=n<4?'#93dfc9':n<7?'#c6befe':'#9ecff9'
    let scene,camera,renderer,canvas,io,ro,af=0,last=-1,visible=false,ended=false,attempted=false
    const geometries=new Map(),materials=new Map(),meshes=[]
    let tilt=0
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox','0 0 1200 800')
    frame.prepend(svg)
    function init(){
      attempted=true
      if(!T?.WebGLRenderer || !T.RoundedBoxGeometry)return
      try{
        canvas=document.createElement('canvas')
        const context=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true})
        if(!context)return
        renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true,preserveDrawingBuffer:true})
        frame.prepend(canvas)
        svg.replaceChildren()
        scene=new T.Scene()
        camera=new T.OrthographicCamera(-6,6,4,-4,0.1,100)
        camera.position.set(0,16,12)
        camera.lookAt(0,0,0)
        scene.add(new T.HemisphereLight(0xffffff,0xaabbcc,1.95))
        const sun=new T.DirectionalLight(0xfffdf9,2.05)
        sun.position.set(-7,11,-5)
        scene.add(sun)
        const side=new T.DirectionalLight(0xe3efff,.44)
        side.position.set(5,3,6)
        scene.add(side)
        canvas.addEventListener('webglcontextlost',fallback)
      }catch{fallback()}
    }
    function release(){
      canvas?.removeEventListener('webglcontextlost',fallback)
      canvas?.remove()
      for(const geo of geometries.values())geo.dispose()
      for(const mat of materials.values())mat.dispose()
      renderer?.dispose()
      renderer?.forceContextLoss()
      renderer=null
      geometries.clear()
      materials.clear()
      meshes.length=0
    }
    function fallback(){
      release()
      last=-1
      request()
    }
    let labels,shapes,pointer
    const text=(s,x,y,size=4.1,col=ink)=>{
      const a=x
      x=a*Math.cos(tilt)+y*1.25*Math.sin(tilt)
      y=y*Math.cos(tilt)-a*.8*Math.sin(tilt)
      labels+=`<i style="left:${50+x/12*100}%;top:${50+y/8*100}%;color:${col};font-size:${size}cqw">${s}</i>`
    }
    function solid(x,y,w,d,c,h=.48,kind='box',angle=0){
      const z=1.25*y
      if(!renderer){
        const rx=Math.min(w*32,d*30,25),H=h*60
        shapes+=`<g transform="translate(${600+x*100} ${400+y*100}) rotate(${-angle*180/Math.PI})">`
        for(const [shift,opacity] of [[H,1],[0,0]]){
          const fill=opacity?'#7291a2':c
          shapes+=kind==='sphere'?`<circle cy="${shift}" r="${w*50}" fill="${fill}"/>`:`<rect x="${-w*50}" y="${shift-d*50}" width="${w*100}" height="${d*100}" rx="${rx}" fill="${fill}"/>`
        }
        shapes+='</g>'
        return
      }
      const key=kind+'/'+w+'/'+d+'/'+h
      if(!geometries.has(key))geometries.set(key,kind==='sphere'?new T.SphereGeometry(w/2,24,16):new T.RoundedBoxGeometry(w,h,d*1.25,2,Math.min(h*.28,w*.24,d*.24,.16)))
      if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.66,metalness:.03}))
      const geo=geometries.get(key),mat=materials.get(c)
      let mesh=meshes[pointer]
      if(!mesh){
        mesh=new T.Mesh(geo,mat)
        meshes.push(mesh)
        scene.add(mesh)
      }
      pointer++
      mesh.geometry=geo
      mesh.material=mat
      mesh.visible=true
      mesh.position.set(x,kind==='sphere'?h:h/2,z+.75*h)
      mesh.rotation.y=angle
    }
    function card(x,y,w,d,c,s='',scale=4.15,h=.51){
      solid(x,y,w,d,c,h)
      if(s)text(s,x,y,scale,c===hue||c===ink?white:ink)
    }
    const person=(x,y,c,s)=>{
      solid(x,y+.26,1.53,.94,c,.59)
      solid(x,y-.58,.95,.96,c,.99,'sphere')
      text(s,x,y+.27,4.3,c===hue?white:ink)
    }
    const link=(x,y,u,v,c,w=.15)=>{
      const a=x-u,b=(v-y)*1.25
      solid((x+u)/2,(y+v)/2,Math.hypot(a,b),w,c,.095,'box',Math.atan2(b,a))
    }
    function draw(p){
      labels=shapes=''
      pointer=0
      tilt=renderer ? .046-.08*p:0
      if(renderer)scene.rotation.y=tilt
      const k=Math.min(2,Math.floor(p*3)), left=-3.05, right=3.05
      lines.forEach((line,i)=>line.classList.toggle('lm-active',i===k))
      const step=(a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)))
      const ramp=step(.22,.63), rise=step(.48,.82)
      if(n===1){
        const xs=[-4.14,-1.38,1.38,4.14],ws=[2.57,2.57,2.57,2.57]
        ;[['제목','상태','담당자','마감일'],['픽업','진행','본인','12/22'],['입실','접수','본인','12/23'],['집결지','완료','짝','12/21']].forEach((row,i)=>{
          row.forEach((s,j)=>{
            const focus=k===1?j===1:k===2?i===1&&j===1:i===1
            const y=-2.76+i*1.75-(focus ? .18:0)
            card(xs[j],y,ws[j],1.43,!i?ink:focus?j===1?amber:hue:j===1?pale:white,s,4.65,focus ? .64:.38)
          })
        })
      }else if(n===2){
        text('처음 4열',-2.46,-3.13,4.5)
        text('새로 더한 3열',3.22,-3.13,4.5)
        for(let i=0;i<7;i++){
          const x=(i-3)*1.58
          const dy=i<4?0:i<6 ? .49*(1-ramp):.59*(1-rise)
          for(let j=0;j<4;j++){
            const y=-1.94+j*1.38+dy
            const c=!j?i<4?ink:i<6?hue:amber:i<4?white:i===6?'#ffdda2':pale
            card(x,y,1.41,1.16,c,j===0?i<4?i+1:i===4?'구분':i===5?'긴급도':'메모':'',3.6,.34)
            if(j)solid(x,y-.04,.8,.15,i<4?ice:i===6?'#ef9d46':hue,.44)
          }
        }
      }else if(n===3){
        const retained=[1,2,6]
        for(let i=0;i<8;i++){
          const x=(i%4-1.5)*2.77,j=i+1,a=retained.includes(j)||k===0&&j===8
          const show=a||k!==1
          const y=(i<4?-1.86:1.29)+(show?-.2:.19)
          card(x,y,2.4,2.34,a&&k!==2?hue:show?white:ice,'',4,show ? .75:.32)
          text(j+'번',x,y-.45,4.95,a&&k!==2?white:ink)
          text(['진행','접수','완료','접수','접수','진행','진행','완료'][i],x,y+.42,4.1,a&&k!==2?white:ink)
        }
      }else if(n===4){
        const sets=[[1,2,3,4,5,6,7,8,9,10],[3,4],[1,3,5]]
        card(0,-2.96,6,1.1,ink,['표준 채널 · 10명','일대일 채팅 · 2명','비공개 채널 · 3명'][k],4.4)
        for(let i=0;i<10;i++){
          const on=sets[k].includes(i+1)
          person((i%5-2)*2.25,(i<5?-.57:2.15)-(on ? .18:0),on?hue:ice,String(i+1).padStart(2,'0'))
        }
      }else if(n===5){
        link(left,-2.23,0,.45,hue,.24)
        link(right,-2.23,0,.45,hue,.24)
        card(left,-2.62,5.07,1.5,hue,'SharePoint',5)
        card(right,-2.62+.25*(1-ramp),5.07,1.5,ink,'Teams',5)
        const x=right*(1-ramp)
        if(ramp>.06&&ramp<.86)solid(x,-2.15+2.5*ramp,.56,.56,amber,.75,'sphere')
        card(0,.29,7.22,1.1,ink,'업무요청_03',4.5)
        for(let j=0;j<8;j++)card((j%4-1.5)*1.86,j<4?1.51:2.7,1.66,.98,j===1?amber:pale,j+1,4.1,.4)
      }else if(n===6){
        link(left,.3,right,.3,ice,.24)
        person(left,-2.2,hue,'A')
        person(right,-2.2,hue,'B')
        card(left,2.36,4.6,1.28,ink,'1번 픽업 · 진행',4.35)
        card(left+6.1*ramp,.2,4.6,1.34,amber,'2번 숙소 · '+(k<2?'접수':'진행'),4.35,.8)
      }else if(n===7){
        for(let i=0;i<2;i++){
          const y=-1.94+i*3.35
          link(left,y,right,y,ice,.26)
          const t=i?rise:ramp*.47
          solid(-1.97+t*4.1,y,.68,.68,i?amber:ice,.6,'sphere')
          card(-3.62,y,3.94,1.63,i?hue:white,i?'새 줄 저장':'기존 수정',4.45)
          card(3.62,y,3.94,1.63,i?amber:ice,i?'실행 1회':'실행 0회',4.45)
        }
        card(0,-1.94,1,.99,ink,'×',5.3)
        text('→',0,1.3,6.2)
      }else if(n===8){
        link(0,-2.47,left,.04,k===1?amber:hue,.24)
        link(0,-2.47,right,.04,k===2?amber:ice,.24)
        link(left,.04,left,2.44,k===1?amber:hue,.24)
        link(right,.04,right,2.44,k===2?amber:ice,.24)
        card(0,-2.88,7.55,1.3,ink,'긴급도 값과 ‘긴급’ 비교',4.35)
        ;[left,right].forEach((x,i)=>{
          const dy=(i===0?ramp:rise)*.32
          card(x,.32-dy,4.96,1.36,i?pale:hue,i?'B 일반 · 거짓':'A 긴급 · 참',4.45)
          card(x,2.51-dy,4.96,1.25,i?white:amber,i?'건너뜀':'문구 작성',4.6)
        })
      }else{
        ;[left,right].forEach((x,i)=>{
          const dy=(i===0?ramp:rise)*.25
          link(x,-2.49,x,2.63,k===i||k===2?amber:ice,.24)
          card(x,-2.45-dy,5.06,1.45,ink,i?'시험B · 숙소':'시험A · 픽업',4.7)
          card(x,.07-dy,4.64,1.46,k===i?amber:i?ice:pale,i?'작성 건너뜀':'작성 완료',4.45)
          card(x,2.55-dy,4.62,1.26,hue,'실행 성공',4.65)
        })
      }
      words.innerHTML=labels
      if(renderer){
        for(let i=pointer;i<meshes.length;i++)meshes[i].visible=false
        renderer.render(scene,camera)
      }else svg.innerHTML=shapes
    }

    function paint(){
      af=0
      if(!visible||ended)return
      const rect=frame.getBoundingClientRect()
      if(!rect.width||rect.top>innerHeight||rect.bottom<0)return
      if(!attempted)init()
      if(renderer){
        const width=Math.round(Math.min(1250,rect.width*Math.min(2,devicePixelRatio||1)))
        if(width!==canvas.width)renderer.setSize(width,Math.round(width/1.5),false)
      }
      const center=rect.top+rect.height/2
      const progress=motion.matches ? .51:Math.max(0,Math.min(1,(innerHeight*.81-center)/(innerHeight*.58)))
      const p=Math.round(progress*72)/72
      if(p===last)return
      last=p
      try{draw(p)}catch{fallback();draw(p)}
    }
    function request(){
      if(!ended&&!af&&visible)af=requestAnimationFrame(paint)
    }
    function resize(){last=-1;request()}
    function toggle(v){
      visible=v
      if(visible){
        window.addEventListener('scroll',request,{passive:true})
        request()
      }else window.removeEventListener('scroll',request)
    }
    draw(.51)
    if('IntersectionObserver'in window){
      io=new IntersectionObserver(([entry])=>toggle(entry.isIntersecting))
      io.observe(frame)
    }else toggle(true)
    if('ResizeObserver'in window){
      ro=new ResizeObserver(resize)
      ro.observe(frame)
    }else window.addEventListener('resize',resize)
    motion.addEventListener?.('change',resize)
    function destroy(){
      if(ended)return
      ended=true
      io?.disconnect()
      ro?.disconnect()
      motion.removeEventListener?.('change',resize)
      window.removeEventListener('resize',resize)
      toggle(false)
      cancelAnimationFrame(af)
      release()
      words.innerHTML=''
      svg.remove()
      mounted.delete(element)
    }
    mounted.set(element,destroy)
    return destroy
  }
})()
