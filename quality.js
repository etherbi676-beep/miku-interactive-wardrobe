// ETHER · Model choice. See LICENSE for noncommercial use.
const key='ether.wardrobe.detail.v1';
export const mobile=matchMedia('(max-width:765px), (pointer:coarse) and (max-height:540px)').matches;
const params=new URLSearchParams(location.search);
function initial(){
 const preset=params.get('quality');
 if(preset==='hd'||preset==='lite')return preset;
 if(/^(?:lite|[^/]+\/lite)$/.test(location.hash.slice(1)))return 'lite';
 try{
  const saved=localStorage.getItem(key);
  if(saved==='hd'||saved==='lite')return saved;
 }catch{}
 return mobile||navigator.connection?.saveData?'lite':'hd';
}
export const quality=initial();
export const isHD=quality==='hd';
export function setPreference(value){
 try{localStorage.setItem(key,value)}catch{}
}
export function paintChoice(value) {
 document.documentElement.dataset.quality=value;
 for(const b of document.querySelectorAll('[data-model]')){
  const active=b.dataset.model===value;
  b.setAttribute('aria-pressed',String(active));
 }
}
function transferKey(mode,hash){return key+'.once.'+mode+'.'+hash}
export function restoreChoice(){
 try{
  const id=transferKey(quality,location.hash);
  const value=JSON.parse(sessionStorage.getItem(id));
  sessionStorage.removeItem(id);
  if(value&&Date.now()-value.at<3600000)return value;
 }catch{}
 return null;
}
export function inRoom(collect){
 paintChoice(quality);
 for(const btn of document.querySelectorAll('[data-model]')){
  btn.addEventListener('click',evt=>{
   evt.stopPropagation();
   const mode=btn.dataset.model;
   if(mode===quality)return;
   const url=new URL(location.href);
   url.searchParams.set('quality',mode);
   const selected=collect?.();
   if(selected?.outfit){
    url.hash=selected.outfit;
    try{
     sessionStorage.setItem(transferKey(mode,url.hash),JSON.stringify({...selected,at:Date.now()}))
    }catch{}
   }
   setPreference(mode);
   location.replace(url.href);
  });
 }
}
