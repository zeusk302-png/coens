// The fictional airport, pier and city are drawn from geometry in one orthographic scene.
(()=>{
'use strict';
window.mountPort=(host,day)=>{
 const T=window.THREE;
 if(!host||!T||!window.courseMotion)return ()=>{};
 const canvas=host.querySelector('canvas');
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
 if(!gl)return ()=>{};
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
 renderer.setPixelRatio(Math.min(1.65,devicePixelRatio||1));
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFSoftShadowMap;
 const scene=new T.Scene(),root=new T.Group(),cam=new T.OrthographicCamera(-6,6,4,-4,.1,80);
 scene.add(root);
 const dusk=day===6||day===9,accent=day<=3?0x087d79:day<=6?0x53549b:0x1568af;
 const navy=0x163851,mint=0x66d3c0,white=0xfffbec,orange=0xff7441,gold=0xffb63a,blue=0x1e819c;
 const mats=new Map,geos=new Map;
 const mat=c=>{if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.72}));return mats.get(c)};
 const geom=(k,build)=>{if(!geos.has(k))geos.set(k,build());return geos.get(k)};
 function obj(parent,x=0,y=0,z=0){
  const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g
 }
 function mesh(parent,geo,c,x,y,z,cast=true){
  const m=new T.Mesh(geo,mat(c));m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=cast;parent.add(m);return m
 }
 function box(g,c,x,y,z,w,h,d,r=0){
  const geo=r?geom([w,h,d,r].join('/'),()=>new T.RoundedBoxGeometry(w,h,d,2,r)):geom('box',()=>new T.BoxGeometry);
  let m=mesh(g,geo,c,x,y,z,h>.05);if(!r)m.scale.set(w,h,d);return m
 }
 function cyl(g,c,x,y,z,a,b,h,seg=24){
  return mesh(g,geom(['cy',a,b,h,seg].join('/'),()=>new T.CylinderGeometry(a,b,h,seg)),c,x,y,z)
 }
 function ball(g,c,x,y,z,w,h=w,d=h){
  let m=mesh(g,geom('sphere',()=>new T.SphereGeometry(1,20,14)),c,x,y,z);m.scale.set(w,h,d);return m
 }
 function beam(g,c,p,q,r){
  const a=new T.Vector3(...p),b=new T.Vector3(...q),mid=a.clone().lerp(b,.5),m=box(g,c,...mid.toArray(),r,a.distanceTo(b),r);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());return m
 }
 function foil(g,c,verts,y,t=.045){
  let s=new T.Shape();verts.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));s.closePath();
  let m=mesh(g,new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:true,bevelSegments:2,bevelThickness:.013,bevelSize:.012}),c,0,y,0);m.rotation.x=-Math.PI/2;return m
 }
 const hemi=new T.HemisphereLight(dusk?0xd6dcff:0xfffefa,0xa0c7e5,1.86),sun=new T.DirectionalLight(dusk?0xffd6aa:0xfff1d7,2.35);
 sun.position.set(-5,10,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
 Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:35});
 sun.shadow.normalBias=.016;sun.shadow.bias=-.00019;
 const rim=new T.DirectionalLight(0xc5eaff,1.15);rim.position.set(2,5,-7);
 scene.add(hemi,sun,rim);
 // Quay and runway. A dotted center line and the zebra thresholds establish scale.
 box(root,navy,0,-.58,0,10,.52,5.55,.25);
 box(root,dusk?0x26758d:0x49b9bd,0,-.29,0,10,.29,5.55,.14);
 box(root,0xf8deb6,0,-.035,-.86,9.94,.36,3.78,.13);
 box(root,0x95d6b7,0,.125,-.86,9.88,.09,3.72,.045);
 box(root,0x506678,-.02,.18,-.4,9.55,.055,1.04,.025);
 for(let i=0;i<15;i++)box(root,white,-4.22+i*.6,.216,-.4,.32,.016,.025);
 for(const side of [-1,1]){
  box(root,white,0,.215,-.4+side*.452,9.37,.012,.022);
  for(let j=0;j<7;j++)box(root,white,side*4.43,.223,-.726+j*.105,.35,.013,.045);
 }
 const waves=[];
 for(let i=0;i<29;i++)waves.push(box(root,i%2?0xa2ede2:0xc7f9e8,-4.65+((i*17)%29)*.32,-.136,1.24+((i*7)%13)*.106,.11+(i%4)*.081,.013,.018));
 // Terminal and a faceted control tower.
 const terminal=obj(root,-2.43,.18,.55);
 box(terminal,white,0,.28,0,2.34,.56,.76,.055);
 box(terminal,blue,0,.32,.38,2.15,.35,.04);
 for(let i=0;i<7;i++)box(terminal,white,-.95+i*.315,.32,.41,.038,.38,.05);
 box(terminal,accent,0,.605,0,2.54,.12,.92,.055);
 for(let i=0;i<5;i++)box(terminal,0xcadfdc,-.84+i*.41,.72,-.06,.24,.11,.46,.024);
 const tower=obj(root,-4.13,.18,.43);
 cyl(tower,white,0,.92,0,.18,.33,1.84,8);
 cyl(tower,orange,0,1.5,0,.215,.23,.17,8);
 cyl(tower,navy,0,1.88,0,.47,.22,.28,8);
 cyl(tower,blue,0,2.18,0,.5,.405,.38,8);
 cyl(tower,white,0,2.4,0,.52,.55,.105,8);
 cyl(tower,navy,0,2.65,0,.02,.035,.46);
 const beacon=ball(tower,orange,0,2.9,0,.06);
 const radar=obj(tower,0,2.64,0);
 box(radar,navy,0,0,0,.47,.103,.057,.018);
 box(radar,white,0,0,.029,.39,.06,.014);
 // The city's towers and trees.
 const block=(x,z,w,h,c)=>{
  const g=obj(root,x,.177,z);box(g,c,0,h/2,0,w,h,.73,.045);
  box(g,white,0,h+.025,0,w+.012,.067,.74,.028);
  box(g,0xb6c6cb,0,h+.115,0,w*.5,.14,.35);
  for(let y=.26;y<h-.07;y+=.24)box(g,dusk?gold:blue,0,y,.366,w*.76,.092,.017);
 };
 [[-4.25,-2,.8,.64,0xe7edee],[-3.48,-2.22,.58,1.14,0x91bac6],[-2.64,-2,.75,.84,white],[2.5,-2.02,.65,1.33,0xf2c190],[3.31,-2.17,.65,2.12,0x97c8d9],[4.12,-1.93,.76,1.46,0xe6f2eb],[1.89,-2.18,.44,.82,white]].forEach(v=>block(...v));
 [-4.55,-3.9,-3.23,-2.32,-1.76,-1.1,1.3,2.2,2.87,3.68,4.53].forEach((x,i)=>{
  let h=.26+(i%3)*.085;
  cyl(root,navy,x,.33,-1.32,.028,.028,.32,6);
  ball(root,i%2?0x359879:0x62b97d,x,.43+h*.6,-1.32,.158,h,.158)
 });
 function crane(x,z,side){
  let g=obj(root,x,.18,z);g.scale.x=side;
  for(const k of [-1,1]){
   beam(g,orange,[k*.36,0,0],[k*.08,1.18,0],.095);
   beam(g,orange,[k*.36,0,.32],[k*.08,1.18,.32],.095);
   box(g,navy,k*.36,.06,.16,.23,.12,.56)
  }
  box(g,orange,.39,1.16,.16,1.87,.105,.41);
  beam(g,orange,[0,1.12,.16],[.04,1.71,.16],.083);
  beam(g,navy,[.04,1.69,.16],[1.22,1.17,.16],.03);
  beam(g,navy,[.04,1.69,.16],[-.5,1.17,.16],.03);
  const trolley=obj(g,1.01,1.103,.17);
  box(trolley,navy,0,-.021,0,.24,.05,.2,.012);
  const wire=box(trolley,navy,0,0,0,.024,1,.023);
  const hook=box(trolley,gold,0,0,0,.155,.135,.11,.015);
  return {trolley,wire,hook}
 }
 const {trolley,wire,hook}=crane(3.88,.31,-1);
 for(let i=0;i<9;i++)box(root,[accent,orange,gold,mint,white][i%5],.73+(i%4)*.59,.34+Math.floor(i/4)*.315,.57,.53,.303,.48,.03);
 const vessel=obj(root,-.6,-.15,1.92);
 box(vessel,navy,0,.205,0,3.02,.41,.69,.18);
 box(vessel,orange,0,.061,0,2.87,.11,.615,.052);
 box(vessel,white,-1.075,.665,0,.43,.54,.51,.055);
 box(vessel,navy,-1.07,.83,.26,.35,.11,.026);
 box(vessel,accent,-1.075,.96,0,.56,.09,.62,.032);
 box(vessel,navy,-1.12,1.125,0,.055,.28,.05);
 for(let i=0;i<7;i++)box(vessel,[0xf07840,accent,0xf0d386,0xa1e5d3,white,0xfcbd45,0xf86748][i],-.54+(i%4)*.517,.54+Math.floor(i/4)*.282,0,.49,.272,.59,.02);
 // Fuselage profile, swept wings, winglets, engines and tail.
 const plane=obj(root,.09,2.42,-.25);
 const profile=[[-2.34,0],[-2.31,.063],[-1.74,.208],[-1.21,.298],[1.26,.3],[1.54,.283],[1.78,.206],[1.952,.115],[2,0]];
 const body=mesh(plane,new T.LatheGeometry(profile.map(([x,r])=>new T.Vector2(r,x)),40),white,0,0,0);
 body.rotation.z=-Math.PI/2;
 const tail=obj(plane,-1.54,.22,0);
 box(tail,accent,-.284,.34,0,.496,.96,.108,.052).rotation.z=.515;
 box(tail,gold,-.466,.666,0,.51,.122,.12,.033).rotation.z=.05;
 for(let side of [-1,1]){
  let wing=obj(plane);wing.scale.z=side;
  foil(wing,0xeaf2ef,[[.64,.145],[-.58,2.12],[-.82,2.12],[-.32,.19]],-.05,.087);
  foil(wing,0xeaf2ef,[[-1.45,.06],[-2.1,.92],[-2.31,.91],[-1.96,.08]],.083,.048);
  box(wing,orange,-.722,.1,2.106,.24,.29,.046,.016).rotation.x=.26;
  ball(wing,side>0?0x058779:0xfb5540,-.65,.225,2.14,.046);
  let engine=cyl(wing,accent,.11,-.228,1.06,.19,.167,.69);
  engine.rotation.z=-Math.PI/2;
  cyl(wing,navy,.463,-.229,1.06,.147,.148,.029).rotation.z=-Math.PI/2;
  ball(wing,white,.481,-.228,1.06,.048);
  for(let k=0;k<15;k++)ball(wing,navy,-1.003+k*.166,.075,.289,.043,.058,.015);
  let wind=ball(wing,navy,1.628,.122,.203,.171,.077,.024);
  wind.rotation.y=.36;wind.rotation.x=-.43;
  for(let x of [-1.27,1.325])box(wing,accent,x,.033,.288,.033,.211,.019);
 }
 plane.rotation.order='YXZ';
 const clouds=[];
 for(const [x,y,z] of [[-3.75,2.56,-2.48],[2.22,3.16,-1.76]]){
  let g=obj(root,x,y,z);clouds.push(g);
  for(let k=-1;k<=1;k++){let puff=ball(g,white,k*.35,k===0?.085:0,0,k===0?.38:.29,k===0?.3:.176,.22);puff.castShadow=false}
 }
 // Keep the runway and waterline anchored while the visitor orbits the model.
 const caption=host.querySelector('figcaption');
 const {sin,cos}=Math;
 let width=0,height=0,overhead=false,blend=0,ready=false;
 function paint({phase,x,y,dt,paused}){
  const w=host.clientWidth,h=host.clientHeight;
  if(!w||!h)return;
  if(w!==width||h!==height){
   width=w;height=h;renderer.setSize(w,h,false);
  }
  const t=phase*Math.PI*2;
  blend+=(Number(overhead)-blend)*(paused?1:1-Math.exp(-dt/240));
  const angle=.34+.048*(day%3-1)+.125*sin(t)+x*.235-.56*blend;
  const altitude=.336+.022*sin(t*2)+.072*y+.155*blend;
  const a=sin(angle),b=cos(angle),c=sin(altitude),d=cos(altitude);
  cam.position.set(20*d*a,20*c,20*d*b);
  cam.lookAt(0,0,0);
  // Fit both views to the actual space above the caption, including at large font sizes.
  const top=Math.max(3.02*d+c*(2.7*b+4.28*a),3.69*d+c*(2*b-(a>0?1.35:3.02)*a),3.44*d+c*(.7*b+2.9*a));
  const bottom=-.84*d-c*(5*Math.abs(a)+2.78*b);
  const captionSpace=Math.min(h*.23,(caption?.offsetHeight||0)+h*.013);
  const area=h-captionSpace;
  const scale=Math.max(11.84/w,(top-bottom)*1.042/area);
  const center=(top+bottom-captionSpace*scale)/2;
  Object.assign(cam,{left:-scale*w/2,right:scale*w/2,top:center+scale*h/2,bottom:center-scale*h/2});
  cam.updateProjectionMatrix();
  // Match the aircraft's bank to its turn. The vessel is moored at the quay.
  plane.position.set(.03+.48*sin(t-.62),2.4+.115*cos(2*t),-.27+.14*cos(t));
  plane.rotation.set(.064+.13*cos(t),-.055+.16*sin(t),.025+.037*sin(t*2),'YXZ');
  vessel.position.set(-1.12+day*.126+.105*sin(2*t),-.157+.032*sin(t*4),1.93+.05*cos(2*t));
  vessel.rotation.set(.023*sin(t*4),.018*cos(2*t),.015*sin(t*3));
  clouds[0].position.x=-3.75+.39*sin(t);
  clouds[1].position.x=2.17+.52*cos(t);
  radar.rotation.y=t*5;
  beacon.scale.setScalar(.057+.035*Math.pow(.5+.5*sin(t*9),4));
  waves.forEach((bar,i)=>bar.scale.x=(.12+i%4*.07)*(.74+.34*sin(i*2.1+t*4)));
  // Raise the empty hook before travelling over the stack of containers.
  const lift=.5+.5*cos(t*2);
  trolley.position.x=.76+.52*lift;
  const length=.15+.61*Math.pow(1-lift,3);
  wire.scale.y=length;wire.position.y=-length/2;hook.position.y=-length;
  renderer.render(scene,cam);
  if(!ready){ready=true;host.classList.add('is3d')}
 }
 const hint='마우스를 움직여 둘러보세요. 클릭하거나 터치하면 항공기와 부두 쪽 시점을 전환합니다.';
 host.title=hint;
 const motion=window.courseMotion({surface:host,controls:host,label:'공항과 항구',duration:18000,paint,
  onTap(){overhead=!overhead}
 });
 const onLoss=()=>{motion.destroy();host.classList.remove('is3d');host.removeAttribute('title')};
 canvas.addEventListener('webglcontextlost',onLoss);
 return ()=>{
  canvas.removeEventListener('webglcontextlost',onLoss);
  onLoss();
  const resources=new Set();
  root.traverse(o=>{if(o.geometry)resources.add(o.geometry)});
  resources.forEach(o=>o.dispose());mats.forEach(m=>m.dispose());sun.shadow.dispose();renderer.dispose();renderer.forceContextLoss()
 }
};
})();
