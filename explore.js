const sheetRows=[
 ['회의실 프로젝터 점검','진행','본인','12/22'],
 ['화상회의 계정 확인','접수','본인','12/23'],
 ['안내문 오탈자 수정','완료','짝','12/21']
];
const headNames=['제목','상태','담당자','마감일'];
function ledgerMarkup(page){
 const ctrl=page===1?'':`<aside class="why"><div class="tally"></div><p aria-live="polite"></p><div class="experiment"></div></aside>`;
 return `<div class="ledgerViz ${page===1?'introViz':''}"><div class="stage3d"><div class="modelSurface" role="img"></div>${page===1?'<div class="experiment"></div>':''}</div>${ctrl}</div>`;
}
function inspectRows(){
 return `<div class="inspect">${requests()}<div id="record" role="status"></div></div>`;
}
function decorateLesson(num){
 if(num===10){
  const rows=[...document.querySelectorAll('.inspect tbody tr')];
  function pick(n){
   const [t,s,p,d]=data[n];
   document.querySelector('#record').textContent=`${t} 담당자는 ${p}입니다. 마감일은 ${d}이고 현재 상태는 ${s}입니다.`;
   rows.forEach((r,i)=>r.querySelector('button').setAttribute('aria-pressed',n===i));
  }
  rows.forEach((r,i)=>{
   const cell=r.querySelector('th');
   cell.innerHTML=`<button>${cell.textContent}</button>`;
   r.onclick=()=>pick(i);
  });pick(0);
 }
 const kinds={5:['apps','Microsoft 365'],6:['teams','Teams'],7:['apps','OneDrive'],10:['lists','Lists'],11:['automate','Power Automate']};
 if(kinds[num]){
  const [name,label]=kinds[num],h=document.querySelector('.sheet h1');
  const elt=document.createElement('div');elt.className='topicRow';h.before(elt);elt.append(h);
  elt.insertAdjacentHTML('beforeend',`<button data-guide="${name}" data-index="${num===7?2:0}">${label} 더 보기</button>`);
 }
}
let disposeLedger=()=>{};
function unmountLedger(){disposeLedger();disposeLedger=()=>{}}
function mountLedger(page){
 const root=document.querySelector('.ledgerViz'),host=root.querySelector('.modelSurface');
 const covers=page===1, controls=root.querySelector('.experiment');
 let packed=!covers&&page!==13, columns=page===14?2:4, count=page===15?2:3, changed=false, filtered=false;
 let render, free=()=>{}, active=true;
 const titles=page===14?['담당자 열 추가','마감일 열 추가','처음 두 열로']:page===15?['새 요청 한 건 추가','첫 요청을 진행으로','처음으로']:page===16?['미완료만 보기','필터 지우기']:['목록으로 모으기','요청서로 펼치기'];
 controls.innerHTML=titles.map((t,i)=>`<button class="${i?'':'solid'}" data-op="${i}">${t}</button>`).join('');
 const ops=[...controls.children];
 function update(){
  const rows=sheetRows.slice(0,count).map((r,i)=>page===15?[r[0],changed&&i===0?'진행':'접수',...r.slice(2)]:r);
  let answer='',tally='';
  if(page===14){
   ops[0].disabled=columns!==2;ops[1].disabled=columns!==3;ops[2].disabled=columns===2;
   tally=`요청 3건　열 ${columns}개`;
   answer=['제목과 상태만 적을 수 있습니다. 담당자를 기록할 새 칸을 만들어 보세요.','모든 행에 담당자 칸이 생겼습니다. 기존 요청의 담당자는 직접 채워야 합니다.','마감일도 추가했습니다. 입력할 칸이 늘어도 요청은 여전히 세 건입니다.'][columns-2];
  }else if(page===15){
   ops[0].disabled=count===3;ops[1].disabled=changed;ops[2].disabled=count===2&&!changed;
   tally=`요청 ${count}건　열 4개`;
   answer=changed?`첫 요청의 상태만 바뀌었습니다. 기존 행을 편집했으므로 전체는 ${count}건입니다.`:count===2?'두 건 모두 접수 상태입니다. 새 요청 한 건을 등록하면 몇 행이 될까요?':'안내문 수정 요청이 별도 행으로 추가됐습니다. 첫 요청의 상태도 바꿔 보세요.';
  }else if(page===16){
   ops[0].disabled=filtered;ops[1].disabled=!filtered;
   tally=`원본 3건　표시 ${filtered?2:3}건`;
   answer=filtered?'아래쪽의 완료 건은 보기에서 빠집니다. 원본에는 그대로 남아 필터를 지우면 다시 보입니다.':'세 요청을 모두 표시하고 있습니다. 접수와 진행만 고르면 어떤 행이 빠질까요?';
  }else{
   ops[0].hidden=packed;ops[1].hidden=!packed;
   tally=packed?'목록 한 개, 행 세 개':'요청서 세 장';
   answer=packed?'한 행을 옆으로 읽으면 같은 요청의 제목, 상태, 담당자, 마감일을 확인할 수 있습니다.':'요청을 한 장씩 따로 적었습니다. 같은 종류의 정보를 맞춰 놓으면 어떻게 보일까요?';
  }
  if(!covers){
   root.querySelector('.tally').textContent=tally;
   root.querySelector('aside p').textContent=answer;
  }
  const state={columns,rows,packed,filtered,covers,blank:page===14};
  host.setAttribute('aria-label',tally+'. '+rows.map(r=>r.slice(0,page===14?2:4).join(' ')).join(', ')+(filtered?'. 완료 행은 보기에서 제외':''));
  render(state);
 }
 ops.forEach((b,i)=>b.onclick=()=>{
  if(page===14)columns=[3,4,2][i];
  else if(page===15){if(i===0)count=3;if(i===1)changed=true;if(i===2){count=2;changed=false}}
  else if(page===16)filtered=i===0;
  else packed=!packed;
  update();
  if(b.disabled||b.hidden)ops.find(n=>!n.disabled&&!n.hidden)?.focus({preventScroll:true});
 });
 function flat({rows,columns,packed,filtered,blank}){
  const vals=rows.map((r,i)=>r.slice(0,columns).map((v,j)=>blank&&j>1?'빈칸':v));
  host.className='modelSurface flat';
  host.innerHTML=!packed?`<div class="fallbackStack">${vals.map(([n,s,p,d],i)=>`<div><b>0${i+1}</b> ${n}<br><small>${s}　${p}　${d}</small></div>`).join('')}</div>`:`<div class="flatRows">${[headNames.slice(0,columns),...vals].map((r,i)=>`<div style="--cells:${columns-1}" class="${filtered&&i===3?'out':''}">${r.map(v=>`<span>${v}</span>`).join('')}</div>`).join('')}${filtered?'<small>보기에서 제외된 원본 항목</small>':''}</div>`;
 }
 render=flat;update();
 if(window.THREE){
  try{
   const scene=buildModel(host,covers,()=>{render=flat;update()});
   if(scene){render=scene.draw;free=scene.dispose;update();document.fonts.ready.then(()=>{if(active){scene.refresh();update()}})}
  }catch(e){console.warn('평면 보기로 전환합니다.',e);render=flat;update()}
 }
 disposeLedger=()=>{active=false;free()};
}
function buildModel(host,isCover,onLoss){
 const T=window.THREE;
 const canvas=document.createElement('canvas');
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
 if(!gl)return null;
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFSoftShadowMap;
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-7,7,5,-5,.1,85);
 camera.position.z=30;
 const group=new T.Group();scene.add(group);
 const light=new T.DirectionalLight(0xfff4db,2.25);
 light.position.set(-3.2,5.1,19);light.castShadow=true;
 Object.assign(light.shadow.camera,{left:-11,right:11,bottom:-10,top:10,near:.5,far:45});
 light.shadow.mapSize.set(1024,1024);light.shadow.normalBias=.012;light.shadow.bias=-.0003;light.shadow.radius=4;
 scene.add(light,new T.HemisphereLight(0xf7fbff,0x9dbdc4,1.55));
 const back=new T.Mesh(new T.PlaneGeometry(54,54),new T.ShadowMaterial({color:0x051d23,opacity:isCover?.26:.115}));
 back.position.z=-1.1;back.receiveShadow=true;scene.add(back);
 const ink='#102d42', petrol='#00695e', golden='#843e01', secondary='#475f74';
 const pieces=new Map(),sides=new Map(),geometries=new Map(),duration=740;
 let previous=null,anim=0,dead=false,w=0,h=0,lastState=null;
 const noMotion=matchMedia('(prefers-reduced-motion: reduce)');
 function size(){
  w=host.clientWidth;h=host.clientHeight;
  if(!w||!h||dead)return;
  renderer.setSize(w,h,false);
  const width=Math.max(isCover?14.2:14.1,(isCover?11.9:7.55)*w/h),height=width*h/w;
  Object.assign(camera,{left:-width/2,right:width/2,top:height/2,bottom:-height/2});
  camera.updateProjectionMatrix();renderer.render(scene,camera);
 }
 function tile(id,width,height,depth,side){
  if(pieces.has(id))return pieces.get(id);
  const dim=[width,height,depth].join('-');
  if(!geometries.has(dim))geometries.set(dim,new T.RoundedBoxGeometry(width,height,depth,3,Math.min(.082,depth*.46)));
  if(!sides.has(side))sides.set(side,new T.MeshStandardMaterial({color:side,roughness:.83}));
  const wall=sides.get(side);
  const board=document.createElement('canvas');board.width=Math.round(width*125);board.height=Math.round(height*125);
  const texture=new T.CanvasTexture(board);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const face=new T.MeshBasicMaterial({map:texture});
  const mesh=new T.Mesh(geometries.get(dim),[wall,wall,wall,wall,face,wall]);
  mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);
  const io={mesh,face,texture,board,dim:[width,height],id};pieces.set(id,io);
  return io;
 }
 function paint(piece,style){
  const k=JSON.stringify(style);
  if(piece.label===k)return;
  piece.label=k;
  const {board,texture,dim:[x,y]}=piece;
  const g=board.getContext('2d');g.setTransform(board.width/x,0,0,board.height/y,0,0);
  const {bg,fg,label,number,sub,status,tag,details}=style;
  g.fillStyle=bg;g.fillRect(0,0,x,y);
  function text(str,px,py,size,color,weight=670,align='left',max=x-.2){
   g.textAlign=align;g.textBaseline='middle';g.fillStyle=color;
   g.font=weight+' '+(size*125)+'px Pretendard, "Malgun Gothic", sans-serif';
   g.save();g.scale(.008,.008);g.fillText(str,px*125,py*125,max*125);g.restore();
  }
  if(number){
   g.fillStyle=tag;g.fillRect(0,0,1.47,y);
   text(number,.745,y*.49,.59,'#ffffff',775,'center');
   text(label,1.87,y*.35,Math.min(.62,y*.28),ink,755,'left',x-2.14);
   text(sub,1.88,y*.727,.37,secondary,590);
   text(status,x-.41,y*.727,.41,tag,780,'right');
   g.fillStyle='#ccdad8';g.fillRect(1.87,y*.545,x-2.33,.016);
  }else if(label){
   text(label,x/2,y*.51,details||.42,fg,720,'center',x-.26);
  }
  texture.needsUpdate=true;
 }
 function layout(s){
  const {packed,rows,columns,filtered,blank,covers}=s;
  const targets=new Map();
  const tags=['#006e63','#a2541b','#445d78'];
  const step=covers?3.2:2.26,cardW=covers?10.45:10.25,cardH=covers?2.92:2.05;
  if(isCover||!packed||pieces.has('paper0')){
   for(let i=0;i<3;i++){
    const [title,status,person,date]=sheetRows[i],z=i*.8+.96;
    const key='paper'+i;
    const paper=tile(key,cardW,cardH,.24,'#d3dfd7');
    paint(paper,{bg:'#fffef7',number:'0'+(i+1),label:title,sub:`담당자  ${person}      마감일  ${date}`,status,tag:tags[i]});
    targets.set(key,[(i-1)*(covers?.68:.83),(1-i)*step,z,-.09*(i-1)-.18,(i-1)*-.055+.1,.115-(i*.043),packed?.0001:1]);
   }
  }
  const widths=[5.57,1.97,2.15,2.54],gap=.075,total=widths.slice(0,columns).reduce((a,b)=>a+b+gap,0)-gap;
  const rowH=1.31,stepY=1.43;
  const activeCount=rows.length;
  let x=-total/2;
  for(let col=0;col<4;col++){
   const width=widths[col];
   for(let r=-1;r<3;r++){
    const key=r+'-'+col,banner=r<0,hidden=filtered&&r===2;
    const p=tile(key,width,banner?1.1:rowH,.168,banner?'#174254':'#9fbab8');
    const v=banner?headNames[col]:blank&&col>=2?'빈칸':(rows[r]||sheetRows[r])[col];
    const shade=col===1&&!banner;
    const bg=banner?'#102e43':hidden?'#adc6c5':blank&&col>=2?'#c6eee0':shade?({'접수':'#ffedd3','진행':'#c9f2e5','완료':'#e4eaf1'})[v]:'#fffefa';
    const fg=banner?'#f9fcff':hidden?'#374f57':shade?({'접수':golden,'진행':petrol,'완료':secondary})[v]:ink;
    paint(p,{label:v,bg,fg,details:banner?.454:.478});
    const show=packed&&col<columns&&r<activeCount;
    const y=(activeCount/2-1-r)*stepY+(banner?-.1:0)+.04;
    targets.set(key,[x+width/2+(hidden?.47:0),y-(hidden?.65:0),hidden?-.62:.57,hidden?-.42:0,0,0,show?1:.0001]);
   }
   x+=width+gap;
  }
  if(packed&&filtered){
   for(const [id,v] of targets){if(!id.startsWith('paper'))v[1]+=.32}
  }
  return targets;
 }
 function place(p,v){
  const m=p.mesh;m.visible=v[6]>.003;
  m.position.set(v[0],v[1],v[2]);m.rotation.set(v[3],v[4],v[5]);m.scale.setScalar(v[6]);p.actual=v;
 }
 function draw(s){
  if(dead)return;
  lastState=s;
  const targets=layout(s),now=performance.now();
  const from=new Map();
  for(const [id,to] of targets){
   const p=pieces.get(id);from.set(id,p.actual||to);
  }
  const oldRot=[group.rotation.x,group.rotation.y,group.rotation.z];
  const rot=s.packed?[-.22,-.024,.012]:isCover?[-.25,.1,.085]:[-.23,.07,.04];
  const initial=previous===null;
  const joining=previous && !previous.packed&&s.packed;
  const spreading=previous && previous.packed&&!s.packed;
  const modified=previous&&previous.rows[0][1]!==s.rows[0][1];
  previous=s;
  // A request starts on its sheet and separates into the four cells of the same row.
  if(joining||spreading){
   for(let n=0;n<3;n++){
    const paper='paper'+n;
    const sheet=joining?from.get(paper):targets.get(paper);
    const title=joining?targets.get(n+'-0'):from.get(n+'-0');
    const flight=joining?from:targets;
    for(let col=0;col<4;col++){
     const id=n+'-'+col;
     const q=flight.get(id).slice();
     q[0]=.3*sheet[0]+.44*(joining?targets.get(id):from.get(id))[0];
     q[1]=sheet[1];q[2]=sheet[2];q[5]=sheet[5];
     flight.set(id,q);
    }
    const dock=joining?targets:from;
    const pos=dock.get(paper).slice();pos[1]=title[1];pos[0]=0;dock.set(paper,pos);
   }
  }
  cancelAnimationFrame(anim);
  function frame(ts){
   if(dead)return;
   const t=initial||noMotion.matches?1:Math.min(1,Math.max(0,(ts-now)/duration)),ease=1-(1-t)**4;
   for(const [id,dest] of targets){
    const src=from.get(id);
    const t1=dest[6]<src[6]?Math.min(1,t*2.5):dest[6]>src[6]?Math.max(0,(t-.18)/.82):t;
    const f=1-(1-t1)**3;
    const v=src.map((a,j)=>a+(dest[j]-a)*f);
    if(dest[6]!==src[6])v[2]+=Math.sin(Math.PI*t1)*.74;
    if(modified&&id==='0-1'){
     const lift=Math.sin(t*Math.PI);
     v[2]+=.86*lift;v[6]+=.13*lift;
    }
    place(pieces.get(id),v);
   }
   group.rotation.set(...rot.map((v,i)=>oldRot[i]+(v-oldRot[i])*ease));
   renderer.render(scene,camera);
   if(t<1)anim=requestAnimationFrame(frame);
  }
  frame(now);
 }
 const contextLost=e=>{e.preventDefault();dispose();onLoss()};
 const obs=new ResizeObserver(size);
 host.replaceChildren(canvas);host.className='modelSurface';
 canvas.addEventListener('webglcontextlost',contextLost);
 obs.observe(host);size();
 function dispose(){
  if(dead)return;dead=true;
  canvas.removeEventListener('webglcontextlost',contextLost);obs.disconnect();cancelAnimationFrame(anim);
  pieces.forEach(p=>{p.face.dispose();p.texture.dispose()});
  geometries.forEach(g=>g.dispose());sides.forEach(m=>m.dispose());
  back.geometry.dispose();back.material.dispose();light.shadow.dispose();renderer.dispose();renderer.forceContextLoss();
 }
 return {draw,dispose,refresh(){pieces.forEach(p=>p.label=null);if(lastState)previous=null}};
}
