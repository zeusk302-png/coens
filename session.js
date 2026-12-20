(()=>{
'use strict';
// The projector uses an isolated tab, so a rehearsal never gives away the next session's answers.
const profile='coens:projector:v1';
const teaching=location.hash==='#/lesson/1/fresh';
const inStudy=location.hash==='#/lesson/1/study';
const tabKeys=['coens:course:v3','coens:eco:v2','coens:lab:v2','coens:bridge:v1','coens:pace','coens:big'];
let active=teaching;
try{
  if(teaching||inStudy){
    for(const k of tabKeys)sessionStorage.removeItem(k);
    if(teaching)sessionStorage.setItem(profile,'1');
    else sessionStorage.removeItem(profile);
  }
  active=sessionStorage.getItem(profile)==='1';
}catch{ /* Reload in restricted browsers can lose the active course tab. */ }
if(teaching||inStudy)history.replaceState(null,'',location.pathname+location.search+'#/lesson/1/home');
window.coensClass=active;
try{
  window.coensStorage=active?sessionStorage:localStorage;
}catch{
  const unavailable=()=>{throw Error('storage unavailable')};
  window.coensStorage={getItem:unavailable,setItem:unavailable,removeItem:unavailable};
}
window.switchCourse=target=>{
  const url=new URL(location.href);
  url.hash='#/lesson/1/'+target;
  history.replaceState(null,'',url.hash);
  location.reload();
};
if(active){
  document.body.classList.add('projecting');
  let large=true;
  try{large=sessionStorage.getItem('coens:big')!=='0'}catch{}
  document.documentElement.classList.toggle('big',large);
}
})();
