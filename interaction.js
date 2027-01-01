// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
import {THREE as T} from './studio.js';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const ids=['body','cap','fan','L','R','face','hair','kit','mic','ear248'];
const weight=(t,a,b)=>T.MathUtils.smoothstep(t,a,b);
export function decodeCue(buf){
 const view=new DataView(buf),sizei=view.getUint32(12,true);
 const meta=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,sizei)));
 const vrma=meta.extensions.VRMC_vrm_animation;
 const lookup=new Map();
 for(let [name,x] of Object.entries(vrma.humanoid.humanBones))lookup.set(x.node,{name,type:'joint'});
 for(let group of Object.values(vrma.expressions))for(let [name,x] of Object.entries(group))lookup.set(x.node,{name,type:'expression'});
 function data(nd){
   const a=meta.accessors[nd],v=meta.bufferViews[a.bufferView];
   return new Float32Array(buf,28+sizei+(v.byteOffset||0)+(a.byteOffset||0),a.count*({SCALAR:1,VEC3:3,VEC4:4}[a.type]))
 }
 const action=meta.animations[0],ts=data(action.samplers[0].input);
 const tracks=action.channels.map(c=>({...lookup.get(c.target.node),key:c.target.path,data:data(action.samplers[c.sampler].output)}));
 return {duration:ts[ts.length-1],tracks,count:ts.length}
}
/* Pick the accessory or body surface that's actually visible, after skin and
   face deformation. A tiny non-MSAA render target avoids full-mesh raycasts. */
function picker(){
 const radius=7,size=2*radius+1;
 const target=new T.WebGLRenderTarget(size,size,{depthBuffer:true,stencilBuffer:false,generateMipmaps:false});
 const pixels=new Uint8Array(size*size*4),mats=new Map();
 // Preserve the original 5x5 priority. Only when the tap missed every
 // mapped surface, allow for the moving tips of the small ear accessories.
 const index=(x,y)=>4*((radius+y)*size+(radius+x));
 const direct=[12,7,11,13,17,6,8,16,18,2,10,14,22,0,4,20,24].map(i=>index(i%5-2,Math.floor(i/5)-2));
 const earPixels=[];
 for(let y=-radius;y<=radius;y++)for(let x=-radius;x<=radius;x++){
   if(x*x+y*y<=radius*radius)earPixels.push(index(x,y));
 }

 function map(o){
  const m=o.userData.module||'',k=o.name;
  if(m==='Ears'||/Neko_Ear/.test(k))return 'ear248';if(m==='Tail'||/Neko_Tail/.test(k))return 'kit';if(m==='CafeHat'||m==='CafeBob')return 'cap';
  if(k.startsWith('Aria242_'))return 'mic';if(m==='InariFan')return 'fan';
  if(/^Hand_|Nail/.test(k)||m==='Hands')return /_L(?:_|$)|Left/.test(k)?'L':'R';
  if(k==='Head_Neck'||m==='Face'||m==='Skin'&&/Head|Eye|Mouth/.test(k))return 'face';
  if(['Hair','InariHair','CafeTwin','Audio','InariFox','Ume','Ears','Bands'].includes(m)||/WardrobeTwin|Hana_|Shiroume_Ume/.test(k))return 'hair';
  if(o.isSkinnedMesh||m||/^Shiro_|^Cafe_|^Inari_|^Wardrobe/.test(k))return 'body';
  return ''
 }
 return (x,y,env)=>{
  const {renderer,scene,camera}=env;
  const rect=renderer.domElement.getBoundingClientRect(),w=Math.round(rect.width),h=Math.round(rect.height);
  let c=camera.clone();c.matrixWorld.copy(camera.matrixWorld);
  c.setViewOffset(w,h,Math.floor(x)-radius,Math.floor(y)-radius,size,size);
  let old=[],bg=scene.background,rt=renderer.getRenderTarget(),override=scene.overrideMaterial;
  try{
   scene.background=new T.Color(0);scene.overrideMaterial=null;
   scene.traverseVisible(o=>{
     if(!o.isMesh)return;
     const id=map(o);
     if(!mats.has(id))mats.set(id,new T.MeshBasicMaterial({color:new T.Color((ids.indexOf(id)+1)/255,0,0),side:T.DoubleSide,toneMapped:false}));
     old.push([o,o.material]);o.material=mats.get(id)
   });
   renderer.setRenderTarget(target);renderer.clear();env.hitStage246(()=>renderer.render(scene,c));
   renderer.readRenderTargetPixels(target,0,0,size,size,pixels);
   for(const i of direct)if(pixels[i])return ids[pixels[i]-1];
   let count=0;
   const micID=ids.indexOf('mic')+1;let microphones=0;for(const i of earPixels)if(pixels[i]===micID&&++microphones>=5)return 'mic';const earID=ids.indexOf('cap')+1;
   for(const i of earPixels)if(pixels[i]===earID&&++count===3)return 'cap';
  }finally{
   for(let [o,m] of old)o.material=m;
   renderer.setRenderTarget(rt);scene.overrideMaterial=override;scene.background=bg
  }
 };
}

export function interactions({canvas,env,read,get,ward,story,concert,hitMic,resetMic,stopSound,say,refresh,sync,prepare}){
 const pick=picker(),cache=new Map(),qq=new T.Quaternion(),rr=new T.Quaternion(),hh=new T.Vector3(),ff=new T.Vector3();
 const tab=$('#tab-touch'),choice=$('#guess241'),title=$('#active241'),meter=$('#meter241'),progress=$('#bar241');
 let current,spot,enabled=true,after=0,ticket=0;
 const snapshot=v=>({
  joints:new Map(Object.values(v.humanoid.normalizedHumanBones).map(({node})=>[node,[node.quaternion.clone(),node.position.clone()]])),
  facial:new Map(v.expressionManager.expressions.map(e=>[e,e.weight]))
 });
 function restorePose(){
  if(!current)return;
  for(const [n,[q,p]] of current.base.joints){n.quaternion.copy(q);n.position.copy(p)}
  for(const [e,w]of current.base.facial)e.weight=w
 }
 function rebase(){
  if(!current)return;
  for(const [node,[q,p]]of current.base.joints){q.copy(node.quaternion);p.copy(node.position)}
  for(const [e]of current.base.facial)current.base.facial.set(e,e.weight);
  current.live=true
 }
 function update(){
   const r=current,view=ward();$('#transport').classList.toggle('testing241',!!r);
   title.textContent=!r?view.prompt:r.wait?'选一只手，猜猜星星在哪儿':r.choice&&r.time>6.48?(r.choice===r.star?'猜中了！':'在另一只手里！'):story[r.id].label;
   $('#endTouch').disabled=!r;$('#touchOn').setAttribute('aria-pressed',String(enabled));$('#touchOn').textContent=enabled?'轻点角色 · 开':'轻点角色 · 关';
   meter.hidden=!r;choice.hidden=!r?.wait;
   $('#now241').textContent=r?story[r.id].label:'';
   $('#now241').title=r?story[r.id].label:'';
   if(!r)$('#now241bar').style.transform='scaleX(0)';
   for(const b of all('[data-react]')){
     let id=b.dataset.react;const on=!!view.keys.includes(id);
     b.hidden=!on;
     b.setAttribute('aria-pressed',String(id===r?.id));b.disabled=!enabled;
     b.querySelector('em').textContent=on?(id===r?.id?'重播':({wish:'衣服',secret:'衣服',sulk:'衣服',magic:'手掌',guest:'团扇',beret:'帽子',doze:'头发',shutter:'脸颊',mist:'长按',crane:'前臂',sneeze:'鼻尖',tiles:'鞋子',salute:'试演',kitten:'猫耳',sing:'演出服'})[id]):'换装试演'
   }
 }
 function stop(silent=false){
  ++ticket;resetMic();if(current?.id==="sing")stopSound();
  if(current){const was=current.id;restorePose();current=null;if(was==="tiles")concert?.(false);after=.44;update();if(!silent){refresh();sync()}}
 }
 function detail242(id,x,y,rect){
   if(!['face','body'].includes(id))return id;
   const avatar=get(),camera=env.camera;
   const point=(name,offset)=>{
     const b=avatar.humanoid.getRawBoneNode(name);
     const p=offset?b.localToWorld(new T.Vector3(...offset)):b.getWorldPosition(new T.Vector3());
     p.project(camera);
     return new T.Vector2((1+p.x)*rect.width*.5,(1-p.y)*rect.height*.5)
   };
   const ps=new T.Vector2(x,y),el=(s,k)=>point(s+k);
   const near=(a,b,r)=>{
     const d=b.clone().sub(a),f=T.MathUtils.clamp(d.dot(ps.clone().sub(a))/Math.max(.001,d.lengthSq()),0,1);
     return a.clone().addScaledVector(d,f).distanceTo(ps)<r
   };
   const scale=Math.max(1,point('head',[0,.052,0]).distanceTo(point('head',[0,-.048,0])));
   if(id==='face'){
    if(point('head',[0,.034,.095]).distanceTo(ps)<Math.max(4.,scale*.29))return 'nose';
    return id
   }
   for(const side of ['left','right']){
     const ankle=el(side,'Foot'),toes=el(side,'Toes'),elbow=el(side,'LowerArm'),hand=el(side,'Hand');
     if(near(ankle,toes,scale*.91)||near(ankle,el(side,'LowerLeg').lerp(ankle,.59),scale*.62))return 'foot';
     if(near(elbow,hand.clone().lerp(elbow,.108),scale*.63))return 'sleeve'
   }
   return id
 }

 function decide(side){
  if(!current?.wait||!['L','R'].includes(side))return;
  current.wait=false;current.choice=side;
  update();
 }
 function choose(screenLeft){
  if(!current?.wait)return;
  const order=['L','R'].map(id=>[id,current.v.humanoid.getRawBoneNode(id==='L'?'leftHand':'rightHand').getWorldPosition(hh).project(env.camera).x]);
  order.sort((a,b)=>a[1]-b[1]);decide(order[screenLeft?0:1][0])
 }
 async function react(id,fit=false){
   if(!enabled||!story[id]||!get())return false;if(current?.id==='pico')stop(true);
   if(!ward().keys.includes(id)&&!fit)return false;
   if(/^open/.test(ward().motion))fit=true; if(fit&&(!ward().keys.includes(id)||(!['idle','rest','walk','run','stride','festival'].includes(ward().motion)))){
     stop(true);const prev=ticket;await prepare(id);
     if(!ward().keys.includes(id))return false
   }
   const v=get();if(!v)return false;
   if(current?.id==='sing'&&id!=='sing')stopSound(); const token=ward().outfit+'_'+id;
   if(!cache.has(token))cache.set(token,decodeCue(read(id)));
   const cue=cache.get(token),previous=current;
   const incoming=previous?snapshot(v):null;
   const base=previous?.base||snapshot(v);
   const run={id,v,base,incoming,cue,time:0,fade:0,star:Math.random()<.5?'L':'R',choice:'',wait:false,last:0,live:false};
   run.bindings=cue.tracks.map(k=>({...k,node:k.type==='joint'?v.humanoid.getNormalizedBoneNode(k.name):v.expressionManager.getExpression(k.name),
     lower:/^(hips|(?:left|right)(?:UpperLeg|LowerLeg|Foot|Toes))$/.test(k.name)}));
   current=run;after=0;if(id==="tiles")concert?.(true);
   update();refresh();return true
 }
 function step(dt){
   const r=current;
   if(!r){after=Math.max(0,after-dt);return}
   if(!r.wait)r.time+=Math.max(0,dt);if(r.id==='pico')return tickPico248(r);
   if(r.id==='magic'&&!r.choice&&!r.wait&&r.time>=5.59){r.time=5.59;r.wait=true;update()}
   const {time:t,cue}=r;
   if(t+1e-6>=cue.duration){stop(true);return}
   if(r.time>=6.48&&r.last<6.48&&r.choice)update();
   r.last=t;$('#now241bar').style.transform=progress.style.transform='scaleX('+(t/cue.duration)+')';
   $('#display241').textContent=r.wait?'等你选':t.toFixed(1)+' / '+cue.duration.toFixed(1)+' s';
   const f=t/cue.duration*(cue.count-1),i=Math.min(cue.count-2,Math.floor(f)),p=f-i;
   const enter=weight(t,0,r.id==='sing'?.306:r.id==='kitten'?.156:r.id==='sulk'?.324:r.id==='guest'?.38:.506),leave=1-weight(t,cue.duration-.536,cue.duration);
   const w=enter*leave,from=enter<1?r.incoming:null;
   r.fade=w;const src=r.base;
   const ew=w;
   for(const [e,v]of src.facial)e.weight=(from&&ew?from.facial.get(e):v)*(1-ew);
   for(const {name,data:u,type,key,node,lower}of r.bindings){
    if(!node)continue;
    if(type==='expression'){if(ew>0)node.weight+=ew*((1-p)*u[i*3]+p*u[(i+1)*3]);continue}
    if(lower&&r.live)continue;
    const b=(from?.joints||src.joints).get(node);
    if(!b)continue;
    if(key==='rotation'){
      const q=qq.fromArray(u,i*4).slerp(rr.fromArray(u,(i+1)*4),p);
      node.quaternion.copy(b[0]).slerp(q,w)
    }else if(key==='translation'){
      const pos=hh.fromArray(u,i*3).lerp(ff.fromArray(u,(i+1)*3),p);
      node.position.copy(b[1]).lerp(pos,w)
    }
   }
 }
 for(const [id,meta]of Object.entries(story)){if(meta.pose||id==='sing')continue;
  $('#responses241').insertAdjacentHTML('beforeend','<button data-react="'+id+'" class="clip241"><span>'+meta.group+'</span><strong>'+meta.label+'</strong><em></em></button>')
 }
function droplet247(){
 const rate=48000, samples=new Float32Array(8736),tau=2*Math.PI;
 let seed=132173,band=0,dc=0;
 for(let i=0;i<samples.length;i++){
   const t=i/rate;
   const fade=Math.min(1,Math.max(0,(samples.length-1-i)/(rate*.018)));
   const onset=1-Math.exp(-t/.00135);
   const phase=tau*(1048*t-7.17*(1-Math.exp(-t/.0155))+3.59*(1-Math.exp(-t/.049)));
   const core=.158*Math.sin(phase)*Math.exp(-t/.034);
   const glint=.038*Math.sin(phase*2.438+.27)*Math.exp(-t/.0187)+.016*Math.sin(phase*3.691+.14)*Math.exp(-t/.0104);
   const pad=.067*Math.sin(tau*(296*t+1.1*(1-Math.exp(-t/.0058))))*Math.exp(-t/.0134);
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   band+=.28*((seed/2147483648-1)-band);dc+=.052*(band-dc);
   const fingertip=.057*(band-dc)*Math.exp(-t/.0036);
   samples[i]=onset*fade*fade*(fingertip+pad+core+glint)
 }
 return {rate,samples}
}
function attachTap247(){
 const control=document.getElementById('tapSwitch247'),pref='miku.salon.tap247';
 let on=true,ctx=null,buffer=null,puff=null,last=-Infinity;
 const active=new Set();
 try{on=localStorage.getItem(pref)!=='0'}catch{}
 const state=()=>control?.setAttribute('aria-checked',String(on));
 state();
 control?.addEventListener('click',()=>{
   on=!on;state();
   try{if(on)localStorage.removeItem(pref);else localStorage.setItem(pref,'0')}catch{}
   if(!on)for(const src of active)try{src.stop()}catch{}
 });
 function play(quiet=false,cloud=0){
   const now=performance.now();
   if(!on||document.hidden||now-last<42)return;
   const Engine=window.AudioContext||window.webkitAudioContext;
   if(!Engine)return;
   try{
    if(!ctx||ctx.state==='closed'){ctx=new Engine({latencyHint:'interactive'});buffer=puff=null}
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    if(!buffer){
      const {samples,rate}=droplet247();
      buffer=ctx.createBuffer(1,samples.length,rate);buffer.getChannelData(0).set(samples)
    }
    last=now;
    const source=ctx.createBufferSource(),gain=ctx.createGain();
    if(cloud&&!puff){
      const {samples,rate}=puff248();puff=ctx.createBuffer(1,samples.length,rate);puff.getChannelData(0).set(samples);
    }
    source.buffer=cloud?puff:buffer;
    gain.gain.value=cloud?(cloud===1?.91:.61):quiet?.49:.91;
    if(cloud===2)source.playbackRate.value=1.24;
    source.connect(gain);gain.connect(ctx.destination);
    source.onended=()=>{active.delete(source);source.disconnect();gain.disconnect()};
    source.start();active.add(source)
   }catch{/* Sound is optional, the gesture must still run. */}
 }
 return play
}
 function puff248(){
 const rate=48000,samples=new Float32Array(17280),TAU=Math.PI*2;
 let seed=248170,lp=0,hp=0,body=0,tube=0,deep=0,angle=0;
 for(let i=0;i<samples.length;i++){
   const t=i/rate;
   const noise=((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2147483648)-1;
   lp+=(.067+.31*Math.exp(-t*17))*(noise-lp);hp+=.034*(lp-hp);
   body+=.091*(noise-body);tube+=.056*(body-tube);deep+=.022*(tube-deep);
   angle+=TAU*(101+298*Math.exp(-t*67)+43*Math.exp(-t*15))/rate;
   const skin=Math.sin(angle)*.35*Math.exp(-t*39);
   const breath=(lp-hp)*(.39*Math.exp(-t*22)+.14*Math.exp(-t*10));
   const whoosh=(tube-deep)*1.4*(Math.exp(-t*11.2)-Math.exp(-t*129));
   samples[i]=.84*(1-Math.exp(-t*590))*Math.min(1,(.36-t)*16)**2*(skin+breath+whoosh)
 }
 return {rate,samples}
}
function dizzy248(v,t,alpha){
 const ease=(x,a,b)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
 const arc=(a,b,c,d)=>ease(t,a,b)*(1-ease(t,c,d));
 const arrive=arc(0,.11,.70,.919),dip=arc(.595,.911,3.471,3.873),spring=arc(3.588,3.89,3.925,4.165),settle=arc(3.872,4.091,4.14,4.37);
 const phase=t*8.75+.21,roll=Math.sin(phase)*arrive,fig=Math.cos(phase)*arrive,turn=Math.sin(phase+.95)*arrive;
 const add=(name,x,y,z)=>{
  const node=v.humanoid.getNormalizedBoneNode(name);if(!node)return;
  const e=node.rotation.clone();e.set(x*.01745329,y*.01745329,z*.01745329,'ZXY');
  node.quaternion.multiply(node.quaternion.clone().setFromEuler(e))
 };
 add('spine',1.72*dip-.55*spring,.85*turn,-1.45*roll-.84*settle);
 add('chest',-1.2*arrive+3.5*dip-1.57*spring,1.1*turn,-1.68*roll-1.04*settle);
 add('neck',-2.3*arrive-2.6*fig+5.3*dip-2.7*spring+.93*settle,-2.86*turn,-3.12*roll-2.18*settle);
 add('head',-3.53*arrive+2.64*fig+7.76*dip-2.08*spring+1.12*settle,-5.74*turn+.87*spring,-6.6*roll+.97*dip+2.04*spring-3.64*settle);
 const close=Math.max(arc(.01,.056,.091,.17),arc(.645,.795,3.645,3.855),arc(4.005,4.071,4.12,4.229));
 const scan=Math.cos(phase+1.22)*arrive;
 const weights={blink:close,eyesSurprised:(.77*arrive+.76*spring)*(1-close),eyesHappy:.66*settle,eyesCheer:.37*settle,
  lookLeft:Math.max(0,.53*scan),lookRight:Math.max(0,-.53*scan),lookUp:Math.max(0,.295*arrive+.15*turn),lookDown:.087*settle,
  mouthSurprised:.68*arrive+.51*spring,mouthPout:.46*dip,mouthSmile:.82*settle,browsPout:.35*dip,browsHappy:.54*settle,browUp:.586*arrive+.58*spring};
 for(const x of v.expressionManager.expressions){
   const target=weights[x.expressionName]||0;
   x.weight+=(target-x.weight)*alpha
 }
}
const chime247=attachTap247();
// Count qualified taps in the rendered head region, never the end of a long
// ponytail or a cat tail. Non-head taps and camera gestures break the chain.
const headChain248={n:0,last:-Infinity,wear:null};
const forget248=()=>{headChain248.n=0;headChain248.last=-Infinity};
const waiting248=()=>performance.now()-headChain248.last<850;
const isHead248=(id,x,y,rect)=>{
 if(!['ear248','cap','face','hair'].includes(id))return false;
 const camera=env.camera,h=get().humanoid.getRawBoneNode('head');
 if(!h)return false;
 const a=h.localToWorld(new T.Vector3(0,.061,.019)).project(camera);
 const ppm=rect.height*camera.zoom/(camera.top-camera.bottom);
 const dx=x-(1+a.x)*rect.width*.5,dy=y-(1-a.y)*rect.height*.5;
 return ((dx/Math.max(20,ppm*.218))**2+(dy/Math.max(21,ppm*(dy<0?.244:.152)))**2)<1
};
function ninth248(){
 if(!enabled||!get()||current?.id==='pico')return false;
 stop(true);resetMic();refresh();
 const v=get();
 current={id:'pico',v,base:snapshot(v),cue:{duration:4.4},time:0,fade:0,wait:false,last:0,choice:'',live:false,entered:false,left:false};
 after=0;update();refresh();return true
}
function bump248(e,tap,id,x,y,rect){
 if(current?.id==='pico')return true;
 const head=e.timeStamp-tap.t<495&&isHead248(id,x,y,rect);
 if(!head){forget248();return false}
 const face=ward().outfit;
 if(headChain248.wear!==face||!waiting248())forget248();
 headChain248.wear=face;headChain248.last=performance.now();
 if(++headChain248.n===1)return false;
 resetMic();
 if(current){stop(true);refresh();sync()}
 chime247();
 if(headChain248.n>=9){forget248();ninth248();return true}
 const ring=$('#touchRing');ring.hidden=false;ring.style.left=x+'px';ring.style.top=y+'px';
 ring.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:'translate(-50%,-50%) scale(1.5)',opacity:0}],{duration:460,easing:'ease-out'});
 return true
}
function tickPico248(r){
 const t=r.time;
 if(!r.entered&&t>=.80){r.entered=true;chime247(false,1)}
 if(!r.left&&t>=10/3){r.left=true;chime247(false,2)}
 r.fade=weight(t,0,.12)*(1-weight(t,4.04,4.4));
 $('#now241bar').style.transform=progress.style.transform='scaleX('+Math.min(1,t/4.4)+')';
 $('#display241').textContent=t.toFixed(1)+' / 4.4 s';
 if(t>=4.4-1.e-7){stop(true);return}
 dizzy248(r.v,t,r.fade);
}
story.pico={label:'九下变小',pose:true,group:'彩蛋'};
canvas.addEventListener('wheel',forget248,{passive:true});
canvas.addEventListener('pointercancel',forget248);
document.addEventListener('pointerdown',e=>{if(e.target!==canvas||e.button!==0||!e.isPrimary)forget248()},true);
document.addEventListener('visibilitychange',forget248);
document.addEventListener('keydown',e=>{if(e.key==='Escape')forget248()});
window.addEventListener('blur',forget248);

 canvas.addEventListener('pointerdown',e=>{
   if(!enabled||e.button!==0||!e.isPrimary||!get()){spot=null;return}
   spot={x:e.clientX,y:e.clientY,id:e.pointerId,t:e.timeStamp}
 });
 canvas.addEventListener('pointermove',e=>{if(spot&&Math.hypot(e.clientX-spot.x,e.clientY-spot.y)>(e.pointerType==='touch'?10:5))spot=null});
 canvas.addEventListener('pointercancel',()=>spot=null);
 canvas.addEventListener('pointerup',e=>{
   const tap=spot;spot=null;
   if(!tap||e.pointerId!==tap.id||e.timeStamp-tap.t>4200||!get()||Math.hypot(tap.x-e.clientX,tap.y-e.clientY)>(e.pointerType==='touch'?10:5)){forget248();resetMic();return}if(current?.id==='pico')return;
   const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
   let id=pick(x,y,env);
 if(bump248(e,tap,id,x,y,rect))return;
 if(id==='ear248')id='kit';
 if(id==='mic'){if(e.timeStamp-tap.t<540){chime247(true);hitMic(x,y)}else resetMic();return}resetMic();if(!id)return;
   if(current?.wait){if(id==='L'||id==='R'){chime247();decide(id)}return}
   id=detail242(id,x,y,rect);const eligible=ward().keys;
   if(!eligible.length){say(ward().prompt);return}
   const action=id==='L'?'salute':id==='R'?'magic':e.timeStamp-tap.t>=495?'mist':id==='cap'&&eligible.includes('beret')?'beret':id==='fan'&&eligible.includes('guest')?'guest':({kit:'kitten',nose:'sneeze',sleeve:'crane',foot:'tiles',L:'salute',R:'magic',face:'shutter',hair:'doze',body:ward().primary})[id];
   if(!action)return;
   chime247();const ring=$('#touchRing');ring.hidden=false;ring.style.left=x+'px';ring.style.top=y+'px';
   ring.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:'translate(-50%,-50%) scale(1.5)',opacity:0}],{duration:460,easing:'ease-out'});
   react(action)
 });
 tab.addEventListener('click',async e=>{
    const b=e.target.closest('button');if(!b||b.disabled)return;
    if(b.id==='endTouch')return stop();
    if(b.id==='touchOn'){enabled=!enabled;if(!enabled)stop();update()}
    if(b.dataset.react)try{await react(b.dataset.react,true)}catch(e){say(e.message);stop()}
 });
 $('#stop241').addEventListener('click',()=>stop());
 choice.addEventListener('click',e=>{
   const b=e.target.closest('button');if(b?.dataset.side)choose(b.dataset.side==='left')
 });
 document.addEventListener('keydown',e=>{
   if(e.defaultPrevented||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return;
   if(e.key==='Escape'&&current)stop();
   else if(current?.wait&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();choose(e.key==='ArrowLeft')}
 });
 update();
 return {restorePose,step,stop,react,rebase,update,decide,
  async importLines(){say('本轮只测试动作，原有语音留在上一版')},
  get headTaps(){return waiting248()},get active(){return !!current},get updating(){return !!current||after>0},get additive(){return !!current&&!['tiles','crane','salute','kitten','sing','pico'].includes(current.id)},
  get key(){return current?.id||''},get time(){return current?.time||0},get fade(){return current?.fade||0},
  get wait(){return current?.wait||false},get star(){return current?.star||'L'},get choice(){return current?.choice||''},
  clear(){cache.clear()}
 }
}
