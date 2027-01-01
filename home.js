// Miku Interactive Wardrobe · ETHER. See LICENSE.
import {quality,paintChoice,setPreference} from './quality.js';
let chosen=quality;
const $ = s => document.querySelector(s);
const options = Array.from(document.querySelectorAll('.looks button'));
const english = new URLSearchParams(location.search).get('lang') === 'en';
const suits = english ? ['On Stage', 'Red Plum', 'Inari Festival', 'Chestnut Tea', 'Rehearsal'] : options.map(b => b.innerText.trim());
const items = english ? ['microphone','kagura bells','round fan','teacup and saucer','cat ears'] : ['话筒','神乐铃','团扇','茶杯与杯碟','猫耳'];
if (english) {
  document.documentElement.lang='en';
  document.title='Hatsune Miku · Interactive Wardrobe | ETHER';
  document.querySelectorAll('[data-en]').forEach(el => el.textContent=el.dataset.en);
  document.querySelectorAll('.journal-link').forEach(el => el.href='./journal-en.html');
  $('#language').hreflang='zh-Hans';
  $('.photo').ariaLabel='Outfit preview';
  $('.looks').ariaLabel='Choose an outfit';
  $('#left').ariaLabel='Previous outfit';
  $('#right').ariaLabel='Next outfit';
}
let active=-1;
let touch=null;
function selectLook(n, update=true) {
  n=(n+options.length)%options.length;
  if(n===active)return;
  active=n;
  const item=options[n], id=item.dataset.id;
  const portrait=$('.model');
  document.documentElement.dataset.look=n;
  $('.paper b').textContent='0'+(n+1);
  $('#look').textContent=suits[n];
  $('#looknum').textContent='LOOK 0'+(n+1)+' / 05';
  $('#play').href='./wardrobe.html?quality='+chosen+'#'+id;
  portrait.alt=english?'Hatsune Miku, '+suits[n]+' · '+items[n]:'初音未来 · '+suits[n]+' · '+items[n];
  if(update||n){
    portrait.src='./hero'+n+'.webp';
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      portrait.animate([{opacity:.5,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
    }
  }
  options.forEach((btn,k)=>btn.setAttribute('aria-pressed',String(n===k)));
  $('#language').href=(english?'?lang=zh':'?lang=en')+'&quality='+chosen+'#'+id;
  if(update)history.replaceState(null,'','#'+id);
}
options.forEach((btn,k)=>{
  btn.querySelector('span').textContent=suits[k];
  btn.onclick=()=>selectLook(k);
});
$('#left').onclick=()=>selectLook(active-1);
$('#right').onclick=()=>selectLook(active+1);
for(const box of [$('.photo'),$('.looks')]) box.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();selectLook(active+(e.key==='ArrowRight'?1:-1));
    if(box.classList.contains('looks')) options[active].focus();
  }
});
$('.photo').addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
$('.photo').addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.clientX, dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.2) selectLook(active+(dx>0?-1:1));
  touch=null;
},{passive:true});
function paintMode(mode,remember=false) {
  chosen=mode;
  paintChoice(mode);
  if(remember){
    const url=new URL(location.href);
    url.searchParams.set('quality',mode);
    history.replaceState(null,'',url.href);
    setPreference(mode);
  }
  const high=mode==='hd';
  $('#modeHint').textContent=english?(high?'Original meshes and textures':'Optimized for mobile'):(high?'原始网格与贴图':'轻量模型，适合手机');
  if(active>=0){
    const id=options[active].dataset.id;
    $('#play').href='./wardrobe.html?quality='+mode+'#'+id;
    $('#language').href=(english?'?lang=zh':'?lang=en')+'&quality='+mode+'#'+id;
  }
}
if(english)$('.model-switch').ariaLabel='Model detail';
document.querySelectorAll('[data-model]').forEach(b=>b.onclick=()=>paintMode(b.dataset.model,true));
paintMode(chosen);
function initial(){selectLook(Math.max(0,options.findIndex(o=>o.dataset.id===location.hash.slice(1))),false)}
window.addEventListener('hashchange',initial);
initial();
window.addEventListener('load',()=>{
  if(navigator.connection?.saveData)return;
  options.forEach((b,n)=>{if(n!==active)new Image().src='./hero'+n+'.webp'});
});
