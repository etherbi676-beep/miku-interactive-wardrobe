// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// Toy's immersive shell, a normal browser and a standalone installation can
// expose different safe areas. No identifying data is requested.
const html=document.documentElement;
const isToy=html.dataset.host==='toy';
function adapt(context){
 const area=context?.safeArea||context?.data?.safeArea;
 if(!area)return;
 const h=innerHeight;
 const top=+area.top,bottom=+area.bottom;
 if(Number.isFinite(top)&&top>=0&&top<h*.28)html.style.setProperty('--app-top',top+'px');
 if(Number.isFinite(bottom)&&bottom>=0)html.style.setProperty('--app-bottom',Math.min(h*.26,bottom>.6*h?Math.max(0,h-bottom):bottom)+'px')
}
if(isToy){
 try{
  const api=window.toy;
  if(typeof api?.getContainerState==='function')Promise.resolve(api.getContainerState()).then(adapt).catch(()=>{});
  if(typeof api?.onContainerChange==='function')api.onContainerChange(adapt);
 }catch{}
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)document.querySelector('#sound245')?.pause()
});
