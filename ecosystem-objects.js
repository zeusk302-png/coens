// One drawing surface aligns the seven physical objects with responsive text anchors.
// On unsupported hardware, the same labelled diagram uses the inline vector symbols.
(()=>{
 'use strict'
 window.mountEcosystem=host=>{
  if(!host||!window.THREE)return
  const T=window.THREE,canvas=host.querySelector('canvas'),motion=matchMedia('(prefers-reduced-motion: reduce)')
  const anchors=Array.from(host.querySelectorAll('[data-figure]'))
  const geos=new Map(),mats=new Map(),groups=[],ticks=[]
  const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,2700)
  cam.position.z=1400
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
  let renderer,io,ro,frame=0,built=false,dirty=true,visible=false,dead=false
  function init(){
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
  function draw(){
   frame=0
   if(!visible||dead)return
   try{
    if(!built){if(!init())return stop();built=true}
    const rect=host.getBoundingClientRect()
    if(!rect.width||!rect.height)return
    if(dirty){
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
    const p=motion.matches?0:Math.max(-1,Math.min(1,(innerHeight/2-rect.y-rect.height/2)*1.9/innerHeight))
    groups.forEach((g,i)=>g.rotation.set(.214+p*.052,(i%2?-.3:.3)+.152*p,(i%2?1:-1)*.038))
    ticks.forEach(f=>f(p))
    renderer.render(scene,cam)
    host.classList.add('em-ready')
   }catch(e){stop()}
  }
  function queue(){if(!frame&&!dead&&visible)frame=requestAnimationFrame(draw)}
  function resize(){dirty=true;queue()}
  function watch(){
   window.removeEventListener('scroll',queue)
   if(visible&&!motion.matches)window.addEventListener('scroll',queue,{passive:true})
   resize()
  }
  function stop(){
   if(dead)return
   dead=true;host.classList.remove('em-ready')
   cancelAnimationFrame(frame);io?.disconnect();ro?.disconnect()
   window.removeEventListener('scroll',queue)
   window.removeEventListener('resize',resize)
   motion.removeEventListener?.('change',watch)
   canvas.removeEventListener('webglcontextlost',stop)
   geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose())
   renderer?.dispose();renderer?.forceContextLoss()
  }
  canvas.addEventListener('webglcontextlost',stop)
  motion.addEventListener?.('change',watch)
  window.addEventListener('resize',resize)
  if(window.ResizeObserver){
   ro=new ResizeObserver(resize);ro.observe(host);anchors.forEach(a=>ro.observe(a))
  }
  if(window.IntersectionObserver){
   io=new IntersectionObserver(([e])=>{if(!dead){visible=e.isIntersecting;watch()}},{rootMargin:'180px'})
   io.observe(host)
  }else{visible=true;watch()}
  return stop
 }
})()
