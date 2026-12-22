// All visible scenes share one clock. The time step excludes hidden tabs, dialogs and off-screen intervals.
(()=>{
 'use strict'
 const running=new Set(), all=new Set()
 let frame=0
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const blocked=()=>document.hidden||!!document.querySelector('dialog[open]')
 function run(){
  if(!frame&&running.size)frame=requestAnimationFrame(render)
 }
 function render(now){
  frame=0
  for(const tick of running)tick(now)
  run()
 }
 function activate(){
  const available=!blocked()
  for(const scene of all)scene.update(available)
 }
 const dialogs=new MutationObserver(activate)
 document.querySelectorAll('dialog').forEach(el=>dialogs.observe(el,{attributeFilter:['open']}))
 document.addEventListener('visibilitychange',activate)
 window.addEventListener('pageshow',activate)
 const pauseIcon='<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>'
 const playIcon='<path d="M7 4v16l13-8z"/>'
 const clamp=t=>Math.max(-1,Math.min(1,t))
 window.courseMotion=({surface,controls=surface,label='모형',duration=16000,paint,onTap})=>{
  const button=document.createElement('button')
  button.type='button'
  button.className='motion-switch'
  controls.append(button)
  surface.classList.add('motion-surface')
  if(onTap)surface.classList.add('motion-tap')
  const abort=new AbortController()
  const listen=(el,event,fn,options={})=>el.addEventListener(event,fn,{...options,signal:abort.signal})
  let x=0,y=0,tx=0,ty=0,active=false,phase=.05,elapsed=0,hold=0,paused=reduce.matches
  let previous=0,visible=false,enabled=false,disposed=false,dirty=true,down=null
  const title=()=>{
   const action=label+(paused?' 재생':' 일시정지')
   button.title=action
   button.setAttribute('aria-label',action)
   button.dataset.state=paused?'paused':'playing'
   button.innerHTML=`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">${paused?playIcon:pauseIcon}</svg>`
  }
  function refresh(){
   if(disposed)return
   dirty=true
   if(enabled){running.add(tick);run()}
  }
  function update(available=!blocked()){
   const next=visible&&available&&!disposed
   if(next===enabled)return
   previous=0;enabled=next
   if(enabled)refresh()
   else running.delete(tick)
  }
  function tick(now){
   if(!enabled)return
   if(!dirty&&previous&&now-previous<32)return
   const delta=previous?Math.min(80,now-previous):0
   previous=now
   const dt=paused?0:delta
   elapsed+=dt
   phase=(phase+Math.max(0,dt-hold)/duration)%1
   hold=Math.max(0,hold-dt)
   const weight=reduce.matches||paused?1:1-Math.exp(-Math.max(delta,8)/115)
   x+=(tx-x)*weight;y+=(ty-y)*weight
   dirty=false
   if(paused)running.delete(tick)
   try{paint({phase,x,y,active,paused,elapsed,dt})}
   catch(error){running.delete(tick);console.error(label,error)}
  }
  function seek(fraction,holdMs=3000){
   phase=Math.max(0,Math.min(.999999,fraction));hold=Math.max(0,holdMs);refresh()
  }
  function setPaused(value){
   if(paused===value)return
   paused=value;previous=0;title();refresh()
  }
  const toggle=()=>setPaused(!paused)
  function coords(e){
   const rect=surface.getBoundingClientRect()
   return {x:clamp((e.clientX-rect.left)*2/Math.max(1,rect.width)-1),y:clamp((e.clientY-rect.top)*2/Math.max(1,rect.height)-1)}
  }
  function point(e){
   if(e.target.closest('.motion-switch'))return
   const pos=coords(e)
   tx=pos.x;ty=pos.y;active=true
   if(paused)refresh()
  }
  function clear(){
   tx=ty=0;active=false;down=null
   if(paused)refresh()
  }
  listen(surface,'pointermove',point,{passive:true})
  listen(surface,'pointerleave',clear)
  listen(surface,'pointercancel',clear)
  listen(surface,'pointerdown',e=>{
   if(e.button!==0||!e.isPrimary||e.target.closest('button,a,input,select,textarea'))return
   down={x:e.clientX,y:e.clientY};point(e)
  },{passive:true})
  listen(surface,'pointerup',e=>{
   if(onTap&&down&&e.isPrimary&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<10){
    onTap(coords(e));refresh()
   }
   down=null
   if(e.pointerType==='touch')clear()
  })
  listen(button,'click',e=>{e.stopPropagation();toggle()})
  listen(reduce,'change',()=>setPaused(reduce.matches))
  const state={update}
  all.add(state)
  title()
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()})
  io.observe(surface)
  const ro=new ResizeObserver(refresh)
  ro.observe(surface)
  return {refresh,toggle,seek,get paused(){return paused},destroy(){
   if(disposed)return
   disposed=true;update(false)
   all.delete(state)
   abort.abort();io.disconnect();ro.disconnect()
   button.remove()
   surface.classList.remove('motion-surface','motion-tap')
   if(frame&&!running.size){cancelAnimationFrame(frame);frame=0}
  }}
 }
})()
