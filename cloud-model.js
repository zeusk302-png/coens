// A single drawing surface keeps the illustrated badge and the two services
// aligned with live HTML labels. All three retain their text and SVG fallback.
(() => {
  'use strict'
  const paths = {
    id:'M34 15H12Q6 15 6 21V63Q6 69 12 69H84Q90 69 90 63V21Q90 15 84 15H62M40 5H56V23H40ZM25 36a7 7 0 1 0 14 0a7 7 0 1 0-14 0M19 57Q20 48 32 48T45 57ZM54 35H77M54 44H69M55 54L61 60L77 49',
    work:'M11 55V15Q11 10 16 10H80Q85 10 85 15V55M3 55H93L87 64H9ZM21 22H45V47H21ZM27 29H38M27 35H38M27 41H32M54 21H76V37H66L59 44V37H54Z',
    cloud:'M9 9H58V26H9ZM9 26H58V43H9ZM9 43H39M9 43V60H39M18 18H27M18 34H27M18 51H27M49 39V61C49 71 90 71 90 61V39C90 28 49 28 49 39C49 50 90 50 90 39M49 50C49 61 90 61 90 50'
  }
  const art = id => `<div class="cm-art" aria-hidden="true"><svg viewBox="0 0 96 74" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg></div>`
  window.cloudModelHTML = () => `<figure class="cm-figure" aria-label="회사 계정으로 본인을 확인한 뒤 권한에 따라 이용하는 두 가지 서비스">
    <div class="cm-board">
      <svg class="cm-branches" aria-hidden="true" fill="none" stroke-linejoin="round" stroke-linecap="round"></svg>
      <canvas aria-hidden="true"></canvas>
      <div class="cm-id">${art('id')}<div>
        <strong>Microsoft Entra ID</strong><b>회사 계정을 확인합니다</b>
        <p>본인 확인 뒤에도 자료별 접근 권한이 필요합니다.</p>
      </div></div>
      <div class="cm-side cm-work">${art('work')}<div>
        <strong>Microsoft 365</strong><b>직원이 업무 앱을 씁니다</b>
        <p>Outlook에서 메일을 읽고 Teams에서 동료와 대화합니다.</p>
      </div></div>
      <div class="cm-side cm-azure">${art('cloud')}<div>
        <strong>Microsoft Azure</strong><b>회사가 시스템을 구축합니다</b>
        <p>IT팀이 차량을 조회할 웹사이트를 만들고 운영할 수 있습니다.</p>
      </div></div>
    </div>
    <figcaption><div class="cm-tip" aria-live="polite" aria-atomic="true"><strong>사원증에 비유하면</strong><span>본인을 확인해도 방마다 출입 권한이 필요합니다. 그림을 누르면 각 서비스의 역할을 볼 수 있습니다.</span></div><div class="cm-controls"></div></figcaption>
  </figure>`

  window.mountCloudModel = host => {
    const board=host?.querySelector('.cm-board')
    if(!board)return ()=>{}
    const canvas=board.querySelector('canvas'),routes=board.querySelector('.cm-branches')
    const anchors=[...board.querySelectorAll('.cm-art')]
    const T=window.THREE
    let renderer,scene,camera,sizer,motion,disposed=false,dirty=true,attempted=false
    const tip=host.querySelector('.cm-tip')
    const choices=[
      ['Microsoft Entra ID','배차 사이트에 회사 계정으로 로그인해도 다른 팀의 대장을 보려면 해당 자료에 대한 권한이 필요합니다.'],
      ['Microsoft 365','Outlook에서 바뀐 도착 시각을 읽은 직원이 Teams에 알리고 Lists에서 픽업 요청을 고칩니다.'],
      ['Microsoft Azure','IT팀이 별도 배차 사이트를 만들 수 있습니다. 대장을 읽으려면 조회 기능과 권한도 따로 설정해야 합니다.']
    ]
    const intro=tip.innerHTML,events=new AbortController()
    let selected=-1,over=-1
    const buttons=anchors.map((a,i)=>{
      const place=a.parentElement
      const button=document.createElement('button')
      button.type='button'
      button.className='cm-choose'
      button.setAttribute('aria-label',choices[i][0]+'의 역할')
      button.setAttribute('aria-pressed','false')
      button.title=choices[i][0]+' 예시 보기'
      place.append(button)
      return button
    })
    buttons.forEach((button,i)=>{
      const show=val=>{over=val;motion?.refresh()}
      const options={signal:events.signal}
      button.addEventListener('pointerenter',()=>show(i),options)
      button.addEventListener('pointerleave',()=>show(-1),options)
      button.addEventListener('click',()=>{
        selected=i===selected?-1:i
        buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===selected)))
        tip.innerHTML=selected===-1?intro:'<strong>'+choices[i][0]+'</strong><span>'+choices[i][1]+'</span>'
        motion?.refresh()
      },options)
    })
    const geometries=new Map(), materials=new Map(),models=[],changes=[],pulses=[]
    function geo(id,build) {
      if(!geometries.has(id))geometries.set(id,build())
      return geometries.get(id)
    }
    function obj(parent,x=0,y=0,z=0) {
      const g=new T.Group()
      g.position.set(x,y,z);parent.add(g);return g
    }
    function mesh(parent,color,geometry,x,y,z) {
      if(!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color,roughness:.53}))
      const m=new T.Mesh(geometry,materials.get(color))
      m.position.set(x,y,z); parent.add(m);return m
    }
    function box(g,c,x,y,z,w,h,d,r=.045) {
      const form=geo([w,h,d,r].join('/'),()=>new T.RoundedBoxGeometry(w,h,d,2,Math.min(w/2,h/2,d/2,r)))
      return mesh(g,c,form,x,y,z)
    }
    function orb(g,c,x,y,z,w,h=w,d=h) {
      const m=mesh(g,c,geo('sphere',()=>new T.SphereGeometry(1,28,20)),x,y,z)
      m.scale.set(w,h,d);return m
    }
    function cyl(g,c,x,y,z,r,h) {
      const m=mesh(g,c,geo('cylinder',()=>new T.CylinderGeometry(1,1,1,64)),x,y,z)
      m.scale.set(r,h,r);return m
    }
    function hoop(g,c,x,y,z,r,t) {
      return mesh(g,c,geo('torus'+r+'/'+t,()=>new T.TorusGeometry(r,t,16,52)),x,y,z)
    }
    function plank(g,c,a,b,w,d=w) {
      const start=new T.Vector3(...a),end=new T.Vector3(...b),center=start.clone().lerp(end,.5)
      const m=box(g,c,...center.toArray(),w,start.distanceTo(end),d)
      m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize());return m
    }
    const white=0xfdfdf9,slate=0x153955,cyan=0x40b4ff,mint=0x57e5c3,green=0x087664,gold=0xffb337
    // A stepped plinth keeps the three pieces grounded as they turn.
    function stand(g,rim,top) {
      cyl(g,slate,0,-.92,0,2,.13)
      cyl(g,rim,0,-.79,0,2.06,.19)
      cyl(g,top,0,-.666,0,2.04,.088)
      hoop(g,white,0,-.619,0,1.898,.017).rotation.x=Math.PI/2
    }
    function badge(g) {
      stand(g,0x139484,0xa5dfd5)
      const shell=obj(g,-.17,.445,-.16)
      shell.rotation.x=-.1
      box(shell,green,0,0,0,2.94,2.12,.26,.12)
      box(shell,white,0,-.1,.128,2.8,1.76,.14,.07)
      box(shell,0xb8ece8,-.696,-.016,.209,1.018,1.034,.062,.04)
      orb(shell,slate,-.698,.163,.264,.229,.225,.123)
      box(shell,slate,-.698,-.337,.254,.764,.312,.185,.125)
      for(let j=0;j<3;j++)box(shell,[green,0x6e95ab,0x91b5c1][j],.539-j*.094,.31-j*.277,.218,1.126-j*.18,.105,.064)
      for(let k=0;k<11;k++)box(shell,slate,-1.18+.088*k,-.752,.219,k%3?.049:.02,.196,.036,.005)
      box(shell,0x174965,0,1.092,0,.595,.675,.189,.083)
      box(shell,0xd8e8ee,0,.918,.193,.428,.405,.153,.077)
      orb(shell,green,0,.898,.272,.067)
      hoop(shell,0x5b8497,0,1.432,0,.231,.067)
      const ok=obj(shell,1.088,-.513,.32)
      cyl(ok,0x068169,0,0,0,.439,.153).rotation.x=Math.PI/2
      plank(ok,white,[-.227,.01,.1],[-.062,-.15,.1],.105)
      plank(ok,white,[-.115,-.162,.1],[.237,.177,.1],.105)
      box(g,0x177163,-.205,-.558,-.084,2.52,.169,.822,.08)
      const key=obj(g,.12,-.447,1.116)
      key.rotation.y=-.265
      hoop(key,gold,-.606,0,0,.319,.14).rotation.x=Math.PI/2
      box(key,gold,.383,0,0,1.377,.232,.269,.076)
      for(const x of [.596,.952])box(key,gold,x,0,.188,.207,.206,.337)
      changes.push(p=>{key.position.x=.23*p+.075;ok.scale.setScalar(1+.08*p)})
    }
    function office(g) {
      stand(g,0x6963b5,0xced2ff)
      const pc=obj(g,-.039,-.517,-.694)
      box(pc,slate,0,-.011,.784,2.59,.155,1.676,.079)
      box(pc,0x9daccb,0,.029,.791,2.571,.122,1.616,.061)
      box(pc,0x3b466b,0,.096,.637,2.148,.051,.594,.026)
      for(let i=0;i<3;i++)box(pc,0x8298bd,0,.134,.445+i*.19,2.011,.045,.087,.02)
      box(pc,0x596d89,0,.096,1.268,.85,.035,.368,.017)
      const lid=obj(pc,0,.126,0)
      box(lid,slate,0,.873,0,2.642,1.817,.179,.087)
      box(lid,white,0,.873,.093,2.439,1.571,.093,.046)
      box(lid,0x5452ad,-.981,.872,.158,.44,1.547,.084)
      for(let i=0;i<4;i++)box(lid,i?0xa8b1f7:white,-1.003,1.42-i*.311,.217,.207,.162,.061)
      box(lid,0x5548a9,-.047,1.417,.163,1.144,.125,.046)
      for(let i=0;i<3;i++){
        box(lid,[green,0xa13c73,0xe89435][i],-.499,1.065-i*.309,.179,.189,.177,.072)
        box(lid,0x577899,.266,1.065-i*.309,.172,1.104,.112,.06)
      }
      const bubble=obj(g,.9,1.229,-.04)
      box(bubble,0x7264d1,0,0,0,1.436,.812,.337,.166)
      box(bubble,0x7264d1,-.369,-.362,0,.279,.293,.202).rotation.z=Math.PI/4
      for(let x=-1;x<=1;x++)orb(bubble,white,.303*x,0,.17,.088)
      const mail=obj(g,-1.116,-.018,.741)
      mail.rotation.y=.26
      box(mail,0x0e71b8,0,0,0,1.246,.869,.199,.099)
      for(const i of [-1,1])plank(mail,white,[0,-.048,.099],[i*.529,.318,.099],.088,.055)
      const doc=obj(g,1.174,-.029,.832)
      doc.rotation.y=-.55;doc.rotation.x=-.07
      box(doc,0x00826d,0,0,0,.929,1.12,.161,.08)
      box(doc,white,0,.109,.097,.769,.897,.078,.039)
      for(let j=0;j<3;j++)box(doc,[0x6597cf,gold,green][j],j*.181-.181,-.09+.079*j,.171,.135,.316+j*.146,.101)
      changes.push(p=>{lid.rotation.x=-.215+.106*p; bubble.position.y=1.27+.143*p;mail.position.y=.07-.106*p})
    }
    function azure(g) {
      stand(g,0x096ac5,0xacdcfe)
      const rack=obj(g,-.506,-.596,.036)
      box(rack,0x144676,0,.94,0,1.55,1.90,1.44,.116)
      for(let j=0;j<4;j++){
        const y=.267+.453*j
        box(rack,0x206699,0,y,.7,1.429,.399,.14,.06)
        box(rack,0x093454,0,y,.739,1.295,.296,.127,.052)
        for(let k=0;k<6;k++)box(rack,0x6999b5,-.508+.113*k,y,.81,.058,.179,.036,.018)
        for(let k=0;k<2;k++)orb(rack,k?mint:gold,.287+k*.182,y,.835,.057)
        box(rack,0x103e68,.767,y,0,.066,.08,.95,.026)
      }
      const db=obj(g,.817,-.606,.694)
      cyl(db,0x0354a9,0,.64,0,.546,1.27)
      for(let i=0;i<3;i++){
        const h=.199+i*.42
        cyl(db,[0x0875cc,0x1387df,0x27a1ed][i],0,h,0,.608,.34)
        hoop(db,cyan,0,h+.159,0,.586,.031).rotation.x=Math.PI/2
        orb(db,white,0,h,.596,.052)
      }
      cyl(db,0x8cd7ff,0,1.224,0,.573,.036)
      const cloud=obj(g,.749,1.159,-.518)
      orb(cloud,white,0,.152,0,.483)
      orb(cloud,white,-.473,.001,0,.324)
      orb(cloud,white,.449,-.032,0,.309)
      box(cloud,white,0,-.074,0,1.132,.513,.628,.248)
      changes.push(p=>{cloud.position.y=1.213+.18*p;cloud.position.x=.789+.173*p})
    }

    function init(){
      attempted=true
      if(!T?.RoundedBoxGeometry)return
      const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
      if(!context)return
      renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
      scene=new T.Scene()
      camera=new T.OrthographicCamera(-1,1,1,-1,.1,2200)
      camera.position.z=1000
      const sun=new T.DirectionalLight(0xfff6df,2.3),rim=new T.DirectionalLight(0xb2ebff,1.45)
      sun.position.set(-4,9,6);rim.position.set(6,4,-5)
      scene.add(new T.HemisphereLight(0xfffefa,0xb3cedc,1.82),sun,rim)
      for(const build of [badge,office,azure]){
        const group=obj(scene)
        build(group);models.push(group)
      }
      dirty=true
    }
    function drop(){
      board.classList.remove('cm-drawn')
      geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose())
      geometries.clear();materials.clear();changes.length=0;models.length=0
      renderer?.dispose()
      if(disposed)renderer?.forceContextLoss()
      renderer=scene=camera=null
    }
    function connect(width,height,slots){
      const [home,a,b]=slots
      const stack=home.y<a.y&&home.y+home.h<a.y+a.h*.1
      const x=stack?Math.max(11,width*.046):home.x+home.w*.85
      const y=stack?home.y+home.h*.81:home.y+home.h*.68
      const edge=r=>r.x+r.w*.5-2.06*Math.min(r.w/4.505,r.h/3.81)
      const x2=Math.max(x+15,Math.min(edge(a),edge(b))-10)
      const mid=stack?x:x+(x2-x)*.44
      const scale=width<460?2.25:3.2
      routes.setAttribute('viewBox',`0 0 ${width} ${height}`)
      pulses.length=0
      const art=[]
      for(const [i,slot] of [a,b].entries()){
        const endY=slot.y+slot.h*.59
        const bend=Math.min(19,Math.abs(x2-mid)*.41,Math.abs(y-endY)*.4)
        const sign=endY>y?1:-1
        const start=stack?`M${home.x+home.w*.18} ${y} H${x+bend} Q${x} ${y} ${x} ${y+bend}`:`M${x} ${y} H${mid-bend} Q${mid} ${y} ${mid} ${y+sign*bend}`
        const path=`${start} V${endY-sign*bend} Q${mid} ${endY} ${mid+bend} ${endY} H${x2}`
        const color=i?'#2275b1':'#6355ba'
        art.push(`<path d="${path}" stroke="${stack?'#317879':color}" stroke-width="${scale}"/>
          <path d="M${x2-8} ${endY-7}l8 7 -8 7" stroke="${stack?'#317879':color}" stroke-width="${scale}"/>
          <circle fill="${color}" stroke="#fff" stroke-width="2" r="5.5" opacity="0"/>`)
      }
      routes.innerHTML=art.join('')
      for(const c of routes.querySelectorAll('circle')){
        const path=c.previousElementSibling.previousElementSibling
        pulses.push([c,path,path.getTotalLength()])
      }
    }
    function paint({phase,x,y}){
      if(disposed)return
      if(!attempted)try{init()}catch{drop()}
      if(dirty){
        const rect=board.getBoundingClientRect()
        if(!rect.width||!rect.height)return
        dirty=false
        const slots=anchors.map(a=>{
          const r=a.getBoundingClientRect()
          return {x:r.left-rect.left,y:r.top-rect.top,w:r.width,h:r.height}
        })
        const {width:w,height:h}=rect
        connect(w,h,slots)
        if(renderer){
          renderer.setPixelRatio(Math.min(2,devicePixelRatio||1,2320/Math.max(w,h)))
          renderer.setSize(w,h,false)
          Object.assign(camera,{left:-w/2,right:w/2,top:h/2,bottom:-h/2})
          camera.updateProjectionMatrix()
          models.forEach((g,i)=>{
            const {x,y,w:sw,h:sh}=slots[i],s=Math.min(sw/4.505,sh/(i?3.81:4.05))
            g.position.set(x+(sw-w)/2,(h-sh)/2-y-(i ? .092 : .21)*s,0)
            g.scale.setScalar(s)
          })
        }
      }
      // One shared identity, two distinct authorizations. Signals travel outwards.
      const angle=phase*Math.PI*2
      const focus=over>=0?over:selected
      pulses.forEach(([el,path,len],i)=>{
        const travel=(phase*3+i*.22)%1
        const pos=path.getPointAtLength(travel*len)
        el.setAttribute('cx',pos.x);el.setAttribute('cy',pos.y)
        el.setAttribute('r',focus===i+1?7.5:5.5)
        el.setAttribute('opacity',Math.min(1,Math.min(travel,1-travel)*12)*(focus>0&&focus!==i+1 ? .35 : 1))
      })
      if(renderer){
        models.forEach((g,i)=>{
          const a=angle+i*1.15
          const tilt=focus===i ? .31 : .13
          g.rotation.set((i ? .35 : .30)+.042*Math.cos(a)+y*tilt*.26,
            [.27,-.32,-.42][i]+.20*Math.sin(a)+x*tilt+(focus===i?(i ? .12 : -.12):0),0)
          changes[i](Math.sin(a*2))
        })
        try{renderer.render(scene,camera);board.classList.add('cm-drawn')}catch{drop()}
      }else{
        anchors.forEach((a,i)=>{a.firstElementChild.style.transform='rotate('+(Math.sin(angle+i)*4+x*6)+'deg) translateY('+Math.cos(angle*2+i)*4+'px)'})
      }
    }
    function resize(){dirty=true;motion?.refresh()}
    function lost(event){event.preventDefault();drop();resize()}
    function restored(){attempted=false;resize()}
    function release(){
      if(disposed)return
      disposed=true
      events.abort()
      motion?.destroy()
      sizer?.disconnect()
      buttons.forEach(b=>b.remove())
      tip.innerHTML=intro
      window.removeEventListener('resize',resize)
      canvas.removeEventListener('webglcontextlost',lost)
      canvas.removeEventListener('webglcontextrestored',restored)
      drop()
    }
    canvas.addEventListener('webglcontextlost',lost)
    canvas.addEventListener('webglcontextrestored',restored)
    window.addEventListener('resize',resize)
    if(window.ResizeObserver){
      sizer=new ResizeObserver(resize)
      sizer.observe(board);anchors.forEach(a=>sizer.observe(a))
    }
    motion=window.courseMotion({surface:board,controls:host.querySelector('.cm-controls'),label:'회사 계정과 클라우드',duration:12000,paint})
    return release
  }
})()
