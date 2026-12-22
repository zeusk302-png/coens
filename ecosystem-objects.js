// One drawing surface aligns the seven physical objects with responsive text anchors.
// On unsupported hardware, the same labelled diagram uses the inline vector symbols.
(()=>{
 'use strict'
 window.mountEcosystem=host=>{
  if(!host)return
  const T=window.THREE,canvas=host.querySelector('canvas')
  const anchors=Array.from(host.querySelectorAll('[data-figure]'))
  const geos=new Map(),mats=new Map(),groups=[],ticks=[]
  const scene=T&&new T.Scene(),cam=T&&new T.OrthographicCamera(-1,1,1,-1,.1,2700)
  if(cam)cam.position.z=1400
  const white=0xfffcf5,navy=0x0b447c,blue=0x0867bd,gold=0xffa228,teal=0x007977,rose=0xac2262
  function geom(key,create){if(!geos.has(key))geos.set(key,create());return geos.get(key)}
  function put(g,c,geo,x,y,z){
   if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.59}))
   const obj=new T.Mesh(geo,mats.get(c));obj.position.set(x,y,z);g.add(obj);return obj
  }
  function box(g,c,x,y,z,w,h,d,r=.058){
   const shape=geom([w,h,d,r].join('/'),()=>new T.RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2,h/2,d/2)))
   return put(g,c,shape,x,y,z)
  }
  function dot(g,c,x,y,z,r){
   const ball=put(g,c,geom('sphere',()=>new T.SphereGeometry(1,28,20)),x,y,z)
   ball.scale.setScalar(r);return ball
  }
  function cut(g,c,x,y,z,pts,depth=.12){
   const shape=new T.Shape()
   pts.forEach(([u,v],i)=>i?shape.lineTo(u,v):shape.moveTo(u,v));shape.closePath()
   return put(g,c,geom(pts.flat().join('/')+':'+depth,()=>new T.ExtrudeGeometry(shape,{depth,bevelSize:.022,bevelThickness:.018,bevelSegments:3})),x,y,z)
  }
  function note(g,x,y,z,w,h){
   box(g,white,x,y,z,w,h,.145,.08)
   for(let j=0;j<3;j++)box(g,j?0x7caaca:navy,x-.17+j*.065,y+h*.5-.36-.285*j,z+.081,w*(.57+j*.06),.105,.045,.02)
  }
  function build(k,g){
   if(k==='mail'){
    cut(g,0x134782,0,0,-.19,[[-1.25,-1.09],[1.25,-1.09],[1.25,.41],[0,1.28],[-1.25,.41]],.19)
    const page=new T.Group();g.add(page);note(page,0,.14,.12,2.04,2.08)
    cut(g,0x4faeee,0,0,.3,[[-1.25,.45],[.33,-.56],[-1.25,-1.1]],.08)
    cut(g,blue,0,0,.33,[[1.25,.45],[-.35,-.56],[1.25,-1.1]],.1)
    cut(g,0x1583d8,0,0,.44,[[-1.25,-1.1],[0,-.31],[1.25,-1.1]],.08)
    dot(g,gold,.98,.72,.42,.325)
    ticks.push(p=>page.position.y=.09*p)
   }else if(k==='team'){
    box(g,0x493c96,.29,.43,-.29,2.06,1.38,.43,.21)
    cut(g,0x493c96,0,0,-.35,[[.56,-.17],[1,-.55],[1.02,-.13]],.22)
    dot(g,0xe1e2fc,.21,.57,.03,.263);dot(g,0xa7a2fd,.88,.555,.01,.225)
    box(g,0xd4d4ff,.2,.09,.04,.76,.35,.34,.16)
    box(g,0xb3b0ff,.88,.095,.015,.52,.29,.26,.13)
    const bubble=new T.Group();g.add(bubble)
    box(bubble,0x6562ce,-.32,-.345,.42,2.04,1.23,.45,.215)
    cut(bubble,0x6562ce,0,0,.31,[[-1.03,-.84],[-1.03,-1.29],[-.53,-.89]],.22)
    for(let j=-1;j<=1;j++)dot(bubble,white,-.32+j*.42,-.36,.65,.12)
    ticks.push(p=>bubble.position.x=-.07*p)
   }else if(k==='list'){
    box(g,0x8d225d,0,0,-.22,2.41,2.32,.41,.19)
    box(g,white,0,-.02,.023,2.25,2.16,.18,.1)
    box(g,rose,0,.81,.15,2.27,.52,.17,.08)
    for(const i of [-1,1])box(g,0x583157,i*.63,1.04,.26,.15,.52,.2,.075)
    for(let j=0;j<3;j++){
     const y=.283-.51*j
     box(g,[gold,0x49b29a,rose][j],-.74,y,.22,.32,.32,.165,.061)
     box(g,j?0x85a1b8:navy,.209,y,.19,j===2?.94:1.17,.135,.11,.055)
    }
   }else if(k==='rule'){
    const cy=0x175daf
    box(g,cy,0,.09,-.15,1.85,.18,.28)
    for(const i of [-1,1]){
     box(g,cy,i*.92,-.36,-.15,.18,.99,.28)
     box(g,i===-1?teal:0x5982ac,i*.92,-.815,.155,.84,.79,.4,.15)
    }
    box(g,0x1569d5,0,.43,.14,1.33,1.33,.46,.114).rotation.z=Math.PI/4
    cut(g,white,0,0,.412,[[.09,.91],[-.33,.36],[-.045,.36],[-.127,-.06],[.32,.51],[.026,.51]],.053)
    box(g,white,-1.04,-.86,.41,.115,.26,.114).rotation.z=.76
    box(g,white,-.848,-.828,.415,.114,.431,.114).rotation.z=-.67
    box(g,white,.92,-.814,.403,.433,.115,.114)
   }else if(k==='word'){
    box(g,0x0e579b,.085,.08,-.22,1.96,2.37,.25,.12)
    note(g,-.14,-.04,.04,1.81,2.24)
    box(g,blue,-.57,-.63,.25,1.16,1.1,.32,.13)
    for(let i=0;i<4;i++)box(g,white,-.865+i*.198,-.62,.431,.098,.589,.086).rotation.z=i%2?-.315:.315
   }else if(k==='cloud'){
    dot(g,0x086cc4,.13,.14,-.12,.934)
    dot(g,0x084d9a,-.59,.006,.024,.674)
    dot(g,0x2197e0,.73,-.167,.32,.66)
    dot(g,0x29a9ea,-.82,-.263,.46,.563)
    box(g,0x1d92db,-.09,-.444,.36,2.14,.79,.92,.39)
   }else if(k==='folder'){
    box(g,0x075c64,0,-.15,-.43,2.6,1.85,.32,.16)
    box(g,0x075c64,-.6,.85,-.43,1.38,.61,.32,.136)
    box(g,0x7fdfc1,0,-.04,-.14,2.33,1.79,.145,.07).rotation.z=.13
    note(g,.08,.03,.05,2.09,1.63)
    box(g,teal,0,-.431,.48,2.65,1.38,.3,.14).rotation.x=-.24
    box(g,0x97f4d8,-.48,-.34,.68,.96,.15,.069)
   }
  }
  let renderer,ro,motion,attempted=false,dirty=true,dead=false
  let selected=-1,over=-1
  const events=new AbortController()
  const tools=document.createElement('figcaption')
  tools.className='em-explainer'
  tools.innerHTML='<span class="em-detail" aria-live="polite" aria-atomic="true"></span><div class="em-controls"></div>'
  host.append(tools)
  const detail=tools.querySelector('.em-detail')
  const prompt='<strong>그림을 눌러 보세요</strong> 공항 픽업 시간이 바뀌었을 때 각 앱으로 무엇을 할 수 있는지 살펴봅니다.'
  detail.innerHTML=prompt
  const cases={
   mail:'메일에 적힌 20시는 새 도착 예정 시각입니다. 차량을 변경할 수 있는지는 업체에 확인해야 합니다.',
   team:'“도착은 20시로 변경, 배차는 회신 대기”라고 전합니다. 같은 주제의 글에 답하면 변경 이력이 이어집니다.',
   list:'이미 적은 픽업 요청을 다시 열어 배차 회신 대기로 수정합니다. 새 요청을 한 줄 더 만들지 않습니다.',
   rule:'새 요청의 긴급도가 ‘긴급’일 때만 확인 문구를 만듭니다. 이 예시에는 메일이나 채팅 전송 단계가 없습니다.',
   word:'기술자 세 명이 읽을 집결지 안내문을 작성합니다. 입구 이름과 픽업 차량 시각을 구별해 적습니다.',
   cloud:'혼자 수정 중인 안내문 초안을 둡니다. 팀에 공개할 때는 누구에게 읽기나 편집을 허용할지 정합니다.',
   folder:'팀 안내문 파일과 업무 대장을 한 사이트에서 관리합니다. 각 자료를 읽으려면 해당 권한이 필요합니다.'
  }
  const picks=anchors.map((a,i)=>{
   const place=a.parentElement
   const button=document.createElement('button')
   const title=place.querySelector('strong').textContent
   button.type='button'
   button.className='em-choose'
   button.title=title+' 예시 보기'
   button.setAttribute('aria-label',title+' 업무 예시')
   button.setAttribute('aria-pressed','false')
   const options={signal:events.signal}
   button.addEventListener('pointerenter',()=>{over=i;motion?.refresh()},options)
   button.addEventListener('pointerleave',()=>{over=-1;motion?.refresh()},options)
   button.addEventListener('click',()=>{
    selected=selected===i?-1:i
    picks.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===selected)))
    if(selected===-1)detail.innerHTML=prompt
    else {
     const key=document.createElement('strong')
     key.textContent=title
     detail.replaceChildren(key,' '+cases[a.dataset.figure])
    }
    motion?.refresh()
   },options)
   place.append(button)
   return button
  })
  function init(){
   if(!T?.RoundedBoxGeometry)return false
   const gl=canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'low-power'})
   if(!gl)return false
   renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
   const sun=new T.DirectionalLight(0xfff9e9,2.23),edge=new T.DirectionalLight(0xd8eaff,1.41)
   sun.position.set(-4,8,6);edge.position.set(3,3,-4)
   scene.add(sun,edge,new T.HemisphereLight(0xfffffc,0xb1cce3,1.81))
   anchors.forEach(a=>{
    const g=new T.Group();groups.push(g);scene.add(g)
    build(a.dataset.figure,g)
   })
   return true
  }
  function draw({phase,x,y}){
   if(dead)return
   const angle=phase*2*Math.PI
   const focus=over>=0?over:selected
   const current=focus>=0?focus:Math.floor(phase*4)
   if(current!==prev){
    anchors.forEach((a,i)=>a.parentElement.classList.toggle('em-lit',i===current))
    prev=current
   }
   try{
    if(!attempted){attempted=true;init()}
    if(!renderer){
     anchors.forEach((a,i)=>{
      a.firstElementChild.style.transform='rotate('+(Math.sin(angle-i)*5+x*7)+'deg) translateY('+Math.cos(angle*2-i)*5+'px)'
     })
     return
    }
    if(dirty){
     const rect=host.getBoundingClientRect()
     if(!rect.width||!rect.height)return
     const w=rect.width,h=rect.height
     renderer.setPixelRatio(Math.min(2,devicePixelRatio||1,2300/Math.max(w,h)))
     renderer.setSize(w,h,false)
     Object.assign(cam,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});cam.updateProjectionMatrix()
     anchors.forEach((a,i)=>{
      const r=a.getBoundingClientRect(),g=groups[i]
      g.position.set(r.x-rect.x+(r.width-w)*.5,rect.y-r.y+(h-r.height)*.5,0)
      g.scale.setScalar(Math.min(r.height/3.12,r.width/3.38))
     })
     dirty=false
    }
    groups.forEach((g,i)=>{
     const a=angle-i*1.1,sign=i%2?-1:1
     const influence=focus===i?1:.48
     g.rotation.set(.21+Math.cos(a)*.065+y*.21*influence,
       sign*.25+Math.sin(a)*.215+x*.39*influence,
       -sign*.04+.038*Math.sin(2*a))
    })
    ticks.forEach((f,i)=>f(Math.sin(2*angle-i)))
    renderer.render(scene,cam)
    host.classList.add('em-ready')
   }catch(e){disposeGraphics()}
  }
  let prev=-1
  function resize(){dirty=true;motion?.refresh()}
  function disposeGraphics(){
   host.classList.remove('em-ready')
   geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose())
   geos.clear();mats.clear()
   groups.length=ticks.length=0
   scene?.clear()
   renderer?.dispose()
   if(dead)renderer?.forceContextLoss()
   renderer=null
  }
  function lost(e){e.preventDefault();disposeGraphics();resize()}
  function restored(){attempted=false;resize()}
  function stop(){
   if(dead)return
   dead=true
   motion?.destroy()
   events.abort()
   picks.forEach(b=>b.remove())
   tools.remove()
   anchors.forEach(a=>a.parentElement.classList.remove('em-lit'))
   ro?.disconnect()
   window.removeEventListener('resize',resize)
   canvas.removeEventListener('webglcontextlost',lost)
   canvas.removeEventListener('webglcontextrestored',restored)
   disposeGraphics()
  }
  canvas.addEventListener('webglcontextlost',lost)
  canvas.addEventListener('webglcontextrestored',restored)
  window.addEventListener('resize',resize)
  if(window.ResizeObserver){
   ro=new ResizeObserver(resize);ro.observe(host);anchors.forEach(a=>ro.observe(a))
  }
  motion=window.courseMotion({surface:host,controls:tools.querySelector('.em-controls'),label:'앱별 업무 흐름',duration:14000,paint:draw})
  return stop
 }
})()
