// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
import {openRoom,openOriginal,photo,textureMime} from './loader.js?v=253';
import {quality,isHD,inRoom,restoreChoice} from './quality.js';
let snapshotLook=()=>null;
inRoom(()=>snapshotLook());
const advice=document.querySelector('#loading .loading-advice');
if(advice)advice.textContent=isHD?'原始网格与贴图 · 内存不足时可切换流畅':'轻量网格与贴图 · 适合手机和日常试玩';
import './viewport.js';
const edition=isHD?await openOriginal():await openRoom({"main": 13542478, "wardrobe": 16234494, "actions": 2553861, "extras": 5109563, "looks": 1650181, "Twin": 3366973, "Bob": 2444397});
import {zeroTurn,rollCloth} from './hem_motion.js';
import {turnResponse} from './turn-response.js';
import {shrineHidden,dressing,bowMoving} from './ritual.js';
let turn;
import {THREE as T,studio,readB64,getAvatar,getAction,correctShoulders,OrbitControls,repose,rad} from './studio.js';
import {interactions} from './interaction.js';
import {imported} from './retarget.js';
import {atelier} from './cel.js';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const faces={auto:'跟随动作',clear:'中性',happy:'开心',relaxed:'放松',surprised:'惊讶',angry:'生气',sad:'难过',smile:'浅笑',pout:'鼓嘴',gao:'猫叫',frown:'皱眉',
 blink:'闭眼',blinkLeft:'眨左眼',blinkRight:'眨右眼',lookUp:'向上',lookDown:'向下',lookLeft:'向左',lookRight:'向右',browUp:'挑眉',browDown:'压眉',
 aa:'啊 · A',ih:'咿 · I',ou:'呜 · U',ee:'诶 · E',oh:'哦 · O'};
Object.assign(faces,{winkLeft:'左眼笑',winkRight:'右眼笑',mixed:'自由组合',cheer:'含笑',beam:'展颜'});
const regions={brows:'眉形',eyes:'眼神',mouth:'嘴形'};
const moodKeys=['happy','relaxed','angry','sad','surprised','pout','gao'];
function localKey(zone,k){
 if(!moodKeys.includes(k)&&k!=='cheer'&&k!=='smile')return k;
 return zone+k.charAt(0).toUpperCase()+k.slice(1);
}
const icons={
 reset:'<path d="M3 5v6h6M3.2 11A9 9 0 1 1 5 18"/>',
 play:'<path d="M6 4l13 8-13 8V4Z" fill="currentColor"/>',
 pause:'<path d="M8.5 5v14m7-14v14" stroke-width="3.2"/>',
 spin:'<path d="M5 8.2C-1 11 2 16 11 16s16-5 9-8m-4 5-4 3 4 3M10 5l2-2 2 2m-2-2v8"/>',
 camera:'<path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
 expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
 shrink:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',
 import:'<path d="M12 16V3M7 8l5-5 5 5m-9 6v4q0 2 2 2h14q2 0 2-2v-4"/>',
 swap:'<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
 motion:'<path d="M3 12h4l3-8 4 16 3-8h4"/>'
};
const svg=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[n]+'</svg>';
const cuts=['Twin','Layer','Bob'],titles=['长双马尾','外翘短发','齐颏波波头'];
const stageWear=new Set(['Top','Skirt','Sleeves','Boots','Lining','Tie']);
const addon={Ume:'白梅铃结',Bands:'方框发饰',Audio:'头戴耳机',Ears:'猫耳',Tail:'尾巴'};
const story241={"crane":{"label":"放飞纸鹤","group":"通用"},"sneeze":{"label":"忍住喷嚏","group":"通用"},"tiles":{"label":"踩亮星格","group":"通用"},"salute":{"group":"通用","label":"伸手打招呼","seconds":6.2},"kitten":{"group":"通用","label":"喵喵爪","seconds":7.2},"sing":{"group":"演出服","label":"持麦演唱","outfit":"dress"},"micReady":{"group":"通用","label":"持麦待机","seconds":6,"pose":true},"wish":{"group":"白梅","label":"合掌星愿","home":"shrine"},"secret":{"group":"茶会","label":"悄悄话","home":"cafe"},"sulk":{"group":"演出服","label":"傲娇赌气","home":"dress"},"beret":{"group":"贝雷帽","label":"帽檐与口袋"},"guest":{"group":"团扇","label":"扇上来客"},"magic":{"group":"通用","label":"星星藏在哪只手"},"shutter":{"group":"通用","label":"指尖取景"},"doze":{"group":"通用","label":"困意偷袭"},"mist":{"group":"通用","label":"哈气画猫"}};
const takes={idle:['呼吸待机',6],notice:['认出你了',8],wish:["合掌星愿",10],secret:["悄悄话",10],sulk:["傲娇赌气",10],beret:["帽檐与口袋",10],guest:["扇上来客",10],magic:["星星藏在哪只手",10],shutter:["指尖取景",10],doze:["困意偷袭",10],mist:["哈气画猫",10],crane:["放飞纸鹤",10],sneeze:["忍住喷嚏",10],tiles:["踩亮星格",10],salute:["伸手打招呼",6.2],kitten:["喵喵爪",7.2],sing:["持麦演唱",10],micReady:["持麦待机",6],walk:['轻步走',1.125],run:['小跑',17/24],stride:['走跑衔接',15]};
const poses={festival:'执扇定姿',offering:'展袖',rest:'放松站姿',A:'A 姿势',T:'T 姿势'};
const defaults=()=>({hair:1,bare:false,loose:true,fox:true,fan:true,weave:false,cafeTrim:true,cheekInk:true,placeNew:true,Audio:false,outfit:location.hash==='#inari'?'inari':location.hash==='#shrine'?'shrine':'cafe',Ears:false,Tail:false,Bands:false,Ume:false,
 jewelry:{cafe:{Ume:false,Audio:false,Bands:false,Ears:false},inari:{Ume:false,Audio:false,Bands:false,Ears:false},shrine:{Ume:true,Audio:false,Bands:false,Ears:false},standard:{Ume:false,Audio:true,Bands:true,Ears:false}},
 take:'idle',face:'auto',weight:1,naga:false,
 blend:{brows:['happy',.65],eyes:['winkLeft',1],mouth:['smile',.92]},view:'full',spin:false,speed:1,play:false,tone:'plum',lit:'cel',angle:-29,springs:true,hq:isHD,alpha:false,loop:true});
let touch,state=defaults(),avatar,env,controls,clock,actor,clip,mixer,custom,archive,manifest,paint;
let busy=false,seeking=false,dirty=true,last=performance.now(),autoTimer,expressionState=new Map(),dpr=1,free=false;
const canvas=$('#model'),main=$('main');
const button=(e,active)=>{e.setAttribute('aria-pressed',active?'true':'false')};
const range=(e,n)=>{e.value=n;e.style.setProperty('--percent',((e.value-e.min)/(e.max-e.min)*100)+'%')};
const say=(s,ms=3300)=>{clearTimeout(autoTimer);$('#notice').textContent=s;autoTimer=setTimeout(()=>$('#notice').textContent='',ms)};
function setBusy(wait,message){
 busy=wait;$('#loading').hidden=!wait;
 $('#progress').textContent=message||'正在读取角色…';
 $('aside').inert=wait;last=performance.now()
}
let formerLight=null;
// The same neutral, single-key setup as profile_light.mjs. Restore scene
// lights even if a WebGL context changes during an export.
let studyKey='left';
const reviewMaterial=new T.MeshStandardMaterial({color:0xc8cbd4,roughness:.85,side:T.DoubleSide});
function fixedKey(){return state.bare&&state.lit==='clay'&&studyKey!=='follow'}
function chooseStudyKey(mode){
 studyKey=mode;
 drawControls();
 dirty=true;
}
function studyRender(){
 if(!fixedKey())return env.render();
 const {key,hemi,edge,fill,scene}=env;
 const k=key.color.getHex(),h=hemi.color.getHex(),g=hemi.groundColor.getHex(),p=key.position.clone();
 const ki=key.intensity,hi=hemi.intensity,ei=edge.intensity,fi=fill.intensity;
 const former=scene.overrideMaterial;
 try{
  scene.overrideMaterial=reviewMaterial;
  key.color.setHex(0xfff9f4);key.intensity=1.94;
  key.position.set(studyKey==='left'?-2:2,4,3);
  hemi.color.setHex(0xffffff);hemi.groundColor.setHex(0xdce2f7);hemi.intensity=1.2;
  edge.intensity=fill.intensity=0;
  env.render();
 }finally{
  key.position.copy(p);key.color.setHex(k);key.intensity=ki;
  hemi.color.setHex(h);hemi.groundColor.setHex(g);hemi.intensity=hi;
  edge.intensity=ei;fill.intensity=fi;scene.overrideMaterial=former;
 }
}
const studyAngles={};
function setupUI(){
 for(const [r,title] of Object.entries(regions)){
  const others={brows:['cheer','browUp','browDown'],eyes:['cheer','winkLeft','winkRight','blinkLeft','blinkRight','blink'],mouth:['smile','frown','aa','ih','ou','ee','oh']}[r];
  const opts=['clear',...moodKeys,...others].map(k=>'<option value="'+k+'">'+faces[k]+'</option>').join('');
  $('#regional').insertAdjacentHTML('beforeend','<div class="blendline"><label for="reg_'+r+'">'+title+'</label><select id="reg_'+r+'">'+opts+'</select><input type="range" id="amt_'+r+'" aria-label="'+title+'强度" min="0" max="1" step=".01"><output id="pct_'+r+'" for="amt_'+r+'"></output></div>');
  const update=()=>{state.blend[r]=[$('#reg_'+r).value,Number($('#amt_'+r).value)];advance(0);drawControls()};
  $('#reg_'+r).addEventListener('change',update);
  $('#amt_'+r).addEventListener('input',update);
 }
 for(const e of $$('[data-icon]')){
   e.insertAdjacentHTML('afterbegin',svg(e.dataset.icon));
   if(e.title)e.setAttribute('aria-label',e.title)
 }
  for(const [k,[label,duration]] of Object.entries(takes))$('#takes').insertAdjacentHTML('beforeend','<button class="row" data-take="'+k+'">'+svg('motion')+'<strong>'+label+'</strong><i>'+duration.toFixed(1)+' s</i></button>');
 for(const b of $$('#takes [data-take]')){const s=story241[b.dataset.take];if(s){b.dataset.story=s.group;b.querySelector('i').textContent=s.outfit?s.group+'造型':s.home?s.group+' · 兼用':'通用';b.title=(s.outfit?'切换到'+s.group+'造型':'保持当前服装')+'并播放 '+takes[b.dataset.take][1]+' 秒'}}
 for(const [section,list] of [['mood','happy relaxed surprised angry sad smile pout gao frown beam'],['eye','blink blinkLeft blinkRight lookLeft lookUp lookRight browUp lookDown browDown'],['mixbuttons','winkLeft winkRight mixed'],['voice','aa ih ou ee oh']])
  for(const id of list.split(' '))$('#'+section).insertAdjacentHTML('beforeend','<button class="tile" data-face="'+id+'">'+faces[id]+'</button>');
}
// Optional lower texture budget. Keep the original UVs, geometry, controllers
// and full-size sources untouched. Full quality stays the default.
const lite246=!isHD && (matchMedia('(max-width:765px)').matches || /^(?:lite|[^/]+\/lite)$/.test(location.hash.slice(1)));
const bitmaps246=new WeakMap();
function maps246(image){
 if(!lite246||!image||typeof createImageBitmap!=='function')return Promise.resolve(image);
 const a=image.naturalWidth||image.width,b=image.naturalHeight||image.height;
 const scale=Math.min(1,1024/Math.max(a,b));
 if(scale>=1)return Promise.resolve(image);
 if(!bitmaps246.has(image)){
  const task=createImageBitmap(image,{resizeWidth:Math.max(1,Math.round(a*scale)),resizeHeight:Math.max(1,Math.round(b*scale)),resizeQuality:'high',premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>image);
  bitmaps246.set(image,task)
 }
 return bitmaps246.get(image)
}
if(lite246)globalThis.reduce246=maps246;


const lamps246=['cel','ink','pearl'];
const prefs246='miku.salon.light246';
const descriptions246={cel:'均衡的舞台光，保留原有质感。',ink:'清晰的描边、分层阴影与亮面。',pearl:'暖色轮廓光，阴影柔和偏冷。',pbr:'查看模型的原始材质。',clay:'灰模用于检查轮廓与体积。',normal:'用颜色观察表面朝向。'};
function art246(){return lamps246.includes(state.lit)}
function store246(key){
 try{
  if(key==='cel')localStorage.removeItem(prefs246);
  else if(lamps246.includes(key))localStorage.setItem(prefs246,key);
 }catch{}
}
function start246(){
 let key='cel';try{key=localStorage.getItem(prefs246)||'cel'}catch{}
 state.lit=lamps246.includes(key)?key:'cel';
}
function update246(){
 const note=$('#info246');
 if(note)note.textContent=descriptions246[state.lit];
 const tip=$('#pair246');
 if(tip)tip.hidden=!state.Ears;
}
function change246(key){
 if(!Object.hasOwn(descriptions246,key))return;
 const old=art246();
 state.lit=key;store246(key);
 if(old!==art246())paint.enable(avatar.scene,art246());
 drawControls();draw()
}

// A single copy of each accessory, in the existing right wrist's rest frame.
// The fixed grip and the custom entrance use identical normalized finger joints.
// Add a short secondary-motion beat to existing solved bones in these two shots.
// Keys are source frames (24 Hz), not playback increments. Local deltas
// are restored before the next solve so pausing cannot wind up the cloth.
function newCarry247(T){

 const cache=new WeakMap(),z=new T.Vector3(0,0,1),y=new T.Vector3(0,1,0);
 function setup(v){
   const r={layers:[],ties:[],locks:[],used:[],active:false};cache.set(v,r);
   const all=new Map();v.scene.traverse(b=>{if(b.isBone)all.set(b.name,b)});
   for(const [name,b] of all){
     const item={b,p:b.position.clone(),q:b.quaternion.clone()};
     let k=/^MikoSk([1-8])(\d\d)$/.exec(name);
     if(k){item.r=Number(k[1])/8;item.x=Math.sin(Number(k[2])*Math.PI/10);item.front=Math.cos(Number(k[2])*Math.PI/10);r.layers.push(item);continue}
     k=/^MikoTape([LR])([01])([1-4])$/.exec(name);
     if(k){item.r=Number(k[3])/4;item.s=k[1]==='L'?1:-1;item.long=k[2]==='0';r.ties.push(item);continue}
     k=/^Twin([LR])_(\d\d)$/.exec(name);
     if(k&&+k[2]>=1&&+k[2]<=9){item.n=+k[2];item.s=k[1]==='L'?1:-1;r.locks.push(item)}
   }
   r.locks.sort((a,b)=>a.n-b.n);return r
 }
 function restore(v){
    const ctx=cache.get(v);if(!ctx?.active)return;
    for(const o of ctx.used){o.b.position.copy(o.p);o.b.quaternion.copy(o.q);o.b.updateMatrix()}
    ctx.used.length=0;ctx.active=false
 }
 function hermite(t,q){
   if(t<=q[0])return q[1];let i=2;
   for(;i<q.length;i+=2)if(t<=q[i])break;
   if(i===q.length)return q[i-1];
   const dt=q[i]-q[i-2],s=(t-q[i-2])/dt;
   const u=q[i-1],v=q[i+1];
   const a=i<=2?0:(v-q[i-3])*dt/(q[i]-q[i-4]);
   const b=i+2===q.length?0:(q[i+3]-u)*dt/(q[i+2]-q[i-2]);
   return u+(v-u)*s*s*(3-2*s)+s*(1-s)*(a*(1-s)-b*s)
 }
 // Motion measured by comparing the waltz of the gown and ribbons with the waist.
 const hem=[0,0,37,0,42,.004,45,.028,47,.024,50,-.015,54,-.056,58,-.072,61,-.063,66,-.038,73,-.017,80,.002,86,.008,91,.004,96,.023,100,.049,104,.055,109,.021,115,-.012,120,-.006,126,0];
 const ribbon=[0,0,36,0,41,.016,45,.11,47,.09,49,-.063,53,-.344,56,-.278,61,-.116,67,.035,74,-.039,85,.006,89,0,93,.017,97,.16,101,.277,105,.175,108,.01,114,-.072,119,.017,124,0];
 const hair=[0,0,4,.012,10,-.008,15,.009,22,-.013,30,0,37,0,42,.037,45,.078,48,.04,52,-.098,56,-.167,60,-.142,65,-.082,71,-.028,79,.025,85,-.008,90,-.004,95,.05,100,.131,104,.114,108,-.021,113,-.046,118,.012,122,0];
 const air=[0,0,5,.002,11,.012,18,.007,28,-.013,34,-.014,43,.009,55,-.011,62,-.008,72,.010,83,.002,92,-.006,101,.002,107,0];
 const fan=[0,0,7,.009,17,.003,29,-.014,37,.034,43,.016,54,-.008,63,.018,76,.002,87,.016,96,-.009,105,0];
 function apply(v,id,t,enabled,twin){
    if(!enabled||(id!=='openKagura'&&id!=='openMic'))return;
    const f=t*24,shrine=id==='openKagura';
    const ctx=cache.get(v)||setup(v);
    const mark=o=>{o.p.copy(o.b.position);o.q.copy(o.b.quaternion);ctx.used.push(o);ctx.active=true};
    const q=new T.Quaternion(),s=new T.Quaternion(),vec=new T.Vector3();
    if(shrine&&f>36.5&&f<126.8){
      const hip=v.humanoid.getRawBoneNode('hips');
      const inv=hip.getWorldQuaternion(new T.Quaternion()).invert();
      for(const o of ctx.layers){
        const u=o.r,w=u*u*(1.66-.66*u),shift=hermite(f+1.92*(1-u),hem)*w;
        const loose=Math.abs(shift),pos=shift*(1+.083*o.front);
        if(loose<.00003)continue;
        mark(o);
        // Spread from waist to hem. Motion at the leading side is held
        // just outside the support leg, while the trailing pleats rise.
        const lift=Math.max(-.004,(shift*o.x*.57+loose*.229)*u);
        vec.set(pos+loose*.064*o.x,lift,loose*o.front*.28+shift*.18*o.x).applyQuaternion(inv);
        o.b.position.add(vec);
        s.setFromAxisAngle(y,-shift*.71);q.setFromAxisAngle(z,shift*1.035);
        q.multiply(s).premultiply(inv).multiply(inv.clone().invert());o.b.quaternion.premultiply(q);
        o.b.updateMatrix();o.b.updateMatrixWorld(false)
      }
      for(const o of ctx.ties){
        const angle=hermite(f+(1-o.r)*1.42+(o.long?0:1.24)+o.s*.26,ribbon)*(o.long?1:.896);
        mark(o);const u=o.r,L=(o.long?.221:.15)*u,θ=angle*(.493+.507*u);
        vec.set(Math.sin(θ)*L,L*(1-Math.cos(θ))*.82,Math.abs(θ)*L*.46).applyQuaternion(inv);
        o.b.position.add(vec);q.setFromAxisAngle(z,θ*1.18);o.b.quaternion.premultiply(q);
        o.b.updateMatrix();o.b.updateMatrixWorld(false)
      }
    }
    if(twin){
      const direction=shrine?hair:air;
      for(const o of ctx.locks){
        const phase=f-(o.n-4.1)*.68-o.s*.48;
        let angle=hermite(phase,direction)+(shrine?0:hermite(phase,fan))*o.s;
        angle*=[0,.069,.124,.18,.193,.194,.167,.127,.026,-.080][o.n];
        if(Math.abs(angle)<1e-6)continue;
        mark(o);o.b.parent.getWorldQuaternion(s).invert();vec.copy(z).applyQuaternion(s);
        q.setFromAxisAngle(vec,angle);o.b.quaternion.premultiply(q);o.b.updateMatrix();o.b.updateMatrixWorld(false);
      }
    }
 }
 return {restore,apply}
}

const filmCarry247=newCarry247(T);
const props246=new WeakMap(),handSlots246=['mic','fan','kagura','teacup','leek'];
const table246={"kagura":{"rightShoulder":[0,0,0.041003738,0.999158993],"rightUpperArm":[-0.1818661,-0.015441367,0.482235614,0.856816841],"rightLowerArm":[-0.251459635,0.538460919,0.142846838,0.791468681],"rightHand":[-0.053040854,0.026359185,0.298092159,0.95269771],"rightThumbMetacarpal":[-0.057832095,-0.086452878,0.2637656,0.95896249],"rightThumbProximal":[0.072499187,-0.207575534,0.127868565,0.967112142],"rightThumbDistal":[-0.10573457,-0.399232441,-0.119264109,0.902889656],"rightIndexProximal":[0.014701111,0.009819159,0.389492298,0.920860039],"rightIndexIntermediate":[0.004183523,0.000243203,0.569280943,0.822132378],"rightIndexDistal":[0.000534024,-0.000839538,0.295791511,0.955252005],"rightMiddleProximal":[-0.013387671,-0.002353028,0.432246475,0.901653048],"rightMiddleIntermediate":[-0.004141435,-0.000190729,0.544347865,0.838849339],"rightMiddleDistal":[-0.000833237,0.000543803,0.325485934,0.945546359],"rightRingProximal":[-0.076533497,-0.012962204,0.40508032,0.910979989],"rightRingIntermediate":[-0.01954874,0.000719597,0.499297711,0.866209631],"rightRingDistal":[-0.004812542,0.002703366,0.365697472,0.930717406],"rightLittleProximal":[-0.073215982,-0.003538345,0.283352547,0.956210351],"rightLittleIntermediate":[-0.013637351,0.003661579,0.385795589,0.922476221],"rightLittleDistal":[-0.005795004,0.001014571,0.380190586,0.924889457]},"teacup":{"leftShoulder":[0,0,-0.007417581,0.999972489],"leftUpperArm":[-0.218463688,0.124979788,-0.519074558,0.816832463],"leftLowerArm":[-0.293389821,-0.189539482,-0.711172791,0.610106924],"leftHand":[0.133392705,-0.18529592,0.061307816,-0.971654856],"rightShoulder":[0,0,0.01884844,0.999822352],"rightUpperArm":[-0.126968323,0.07807017,0.504054676,0.850713217],"rightLowerArm":[-0.066133622,0.698568669,0.327377351,0.632812949],"rightHand":[-0.039175034,-0.211545385,0.18673271,0.958563906],"leftThumbMetacarpal":[-0.008536088,0.010798806,-0.017619596,0.999750004],"leftThumbProximal":[0.004461102,0.018605153,-0.038015198,0.999093985],"leftThumbDistal":[-0.003881811,0.014535406,-0.033175844,0.999336288],"leftIndexProximal":[-0.000221087,-0.01500764,-0.014728387,0.999778874],"leftIndexIntermediate":[0,0,-0.028270567,0.999600308],"leftIndexDistal":[0,0,-0.023647007,0.99972037],"leftMiddleProximal":[0.000013403,0.001396199,-0.009599154,0.999952952],"leftMiddleIntermediate":[0,0,-0.037515773,0.999296036],"leftMiddleDistal":[0,0,-0.030625739,0.999530922],"leftRingProximal":[0.000289355,0.008929973,-0.03238443,0.999435551],"leftRingIntermediate":[0,0,-0.046814212,0.998903614],"leftRingDistal":[0,0,-0.019544896,0.99980898],"leftLittleProximal":[0.000848672,0.022211259,-0.038171794,0.999023951],"leftLittleIntermediate":[0,0,-0.053881142,0.998547356],"leftLittleDistal":[0,0,-0.0229981,0.999735509],"rightThumbMetacarpal":[0.036095812,-0.058390877,0.242679992,0.967674542],"rightThumbProximal":[0.016390458,-0.073304316,0.158906348,0.984432122],"rightThumbDistal":[-0.032307563,-0.03980874,0.064877245,0.99657535],"rightIndexProximal":[-0.005820095,0.011724505,0.444597086,0.895635022],"rightIndexIntermediate":[0,0,0.663926213,0.74779809],"rightIndexDistal":[0,0,0.333806859,0.942641491],"rightMiddleProximal":[0.000756878,-0.001572675,0.433658424,0.901075649],"rightMiddleIntermediate":[0,0,0.656059029,0.75470958],"rightMiddleDistal":[0,0,0.317304656,0.948323655],"rightRingProximal":[-0.002729276,0.012623402,0.211307171,0.977334375],"rightRingIntermediate":[0,0,0.284015345,0.958819735],"rightRingDistal":[0,0,0.182235525,0.983254908],"rightLittleProximal":[-0.003039732,0.012012902,0.245288552,0.969370918],"rightLittleIntermediate":[0,0,0.317304656,0.948323655],"rightLittleDistal":[0,0,0.192521967,0.981292664]}};
table246.leek={"rightShoulder":[0.0,0.0,0.041003738,0.999158993],"rightUpperArm":[-0.182346986,-0.011969395,0.476216616,0.860130249],"rightLowerArm":[-0.251459635,0.538460919,0.142846838,0.791468681],"rightHand":[-0.079565062,-0.097394024,0.307157799,0.943312192],"rightThumbMetacarpal":[-0.057832095,-0.086452878,0.2637656,0.95896249],"rightThumbProximal":[0.072499187,-0.207575534,0.127868565,0.967112142],"rightThumbDistal":[-0.10573457,-0.399232441,-0.119264109,0.902889656],"rightIndexProximal":[0.014701111,0.009819159,0.389492298,0.920860039],"rightIndexIntermediate":[0.004183523,0.000243203,0.569280943,0.822132378],"rightIndexDistal":[0.000534024,-0.000839538,0.295791511,0.955252005],"rightMiddleProximal":[-0.013387671,-0.002353028,0.432246475,0.901653048],"rightMiddleIntermediate":[-0.004141435,-0.000190729,0.544347865,0.838849339],"rightMiddleDistal":[-0.000833237,0.000543803,0.325485934,0.945546359],"rightRingProximal":[-0.076533497,-0.012962204,0.40508032,0.910979989],"rightRingIntermediate":[-0.01954874,0.000719597,0.499297711,0.866209631],"rightRingDistal":[-0.004812542,0.002703366,0.365697472,0.930717406],"rightLittleProximal":[-0.073215982,-0.003538345,0.283352547,0.956210351],"rightLittleIntermediate":[-0.013637351,0.003661579,0.385795589,0.922476221],"rightLittleDistal":[-0.005795004,0.001014571,0.380190586,0.924889457]};
const zero246=new T.Vector3(0,0,-1);
function attach246(v,data){
 const {name,joints,parts,clip}=data;
 const frame=new T.Group();frame.name='Stage246_'+name;frame.visible=false;
 const bones=joints.map(x=>{const b=new T.Bone();b.name='Gift246_'+x.name;return b});
 for(let i=0;i<joints.length;i++){
  const j=joints[i],b=bones[i];
  b.position.fromArray(j.p);
  if(i){
    b.position.sub(new T.Vector3().fromArray(joints[j.parent].p));
    bones[j.parent].add(b)
  }else frame.add(b)
 }
 frame.updateMatrixWorld(true);
 const skeleton=new T.Skeleton(bones);
 const toPlate=new T.Quaternion().fromArray(clip.rotation||[0,0,0,1]),offset=new T.Vector3().fromArray(clip.origin||[0,0,0]).multiplyScalar(.001);
 const rgb=Array.from({length:256},(_,i)=>i<=10?i/3294.6:Math.pow((i/255+.055)/1.055,2.4));
 for(const [k,item] of Object.entries(parts)){
  const b=(key,type)=>floats242(item[key],type);
  const u=b('p',Int16Array),g=new T.BufferGeometry(),si=b('j',Uint8Array),sw=b('s',Uint8Array),n=item.n;
  const P=Float32Array.from(u,x=>x*(clip.precision||.00001)),C=Float32Array.from(b('c',Uint8Array),x=>rgb[x]),uv=new Float32Array(n*2),J=new Uint16Array(4*n),W=new Float32Array(4*n);
  for(let i=0;i<n;i++){
   J[i*4]=si[i*2];J[i*4+1]=si[i*2+1];W[i*4+1]=sw[i]/255;W[i*4]=1-W[i*4+1];
   if(name==='teacup'){
     const p=new T.Vector3().fromArray(P,i*3).applyQuaternion(toPlate).add(offset);
     uv[2*i]=p.x/.054;uv[2*i+1]=p.z/.054
   }
  }
  g.setIndex(new T.BufferAttribute(b('f',n>65535?Uint32Array:Uint16Array),1));
  for(const [id,val,len]of [['position',P,3],['color',C,3],['uv',uv,2],['skinIndex',J,4],['skinWeight',W,4]])g.setAttribute(id,new T.BufferAttribute(val,len));
  g.computeVertexNormals();g.computeBoundingSphere();
  const isGold=k==='Metal',isTea=k==='Tea',isGlaze=k==='China';
  const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:isGold?.54:.02,roughness:isGold?.213:isTea?.133:isGlaze?.244:k==='Ribbon'?.77:.37});
  m.name='Craft246.'+k;
  const o=new T.SkinnedMesh(g,m);o.name='Craft246_'+name+'_'+k;
  o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;o.bind(skeleton,new T.Matrix4());frame.add(o)
 }
 const wrist=v.humanoid.getRawBoneNode('rightHand');wrist.add(frame);
 const ribbons=(clip.ribbon||[]).map(([ids,len])=>({ids,depth:len*.001/ids.length,points:ids.map(()=>new T.Vector3()),last:ids.map(()=>new T.Vector3())}));
 const hinges=joints.map((j,i)=>j.name.startsWith('Kagura_Bell')?{i,p:new T.Vector3().fromArray(j.p),last:new T.Vector3(),velocity:new T.Vector3(),slope:new T.Vector3(),rate:new T.Vector3()}:null).filter(Boolean);
 return {frame,wrist,joints,bones,skeleton,ribbons,hinges,az:0,reset:true,prev:new T.Vector3(),id:''}
}
function install246(v){
 if(props246.has(v))return;
 const data=book241().design246;
 props246.set(v,{leek:attach246(v,edition.onion),kagura:attach246(v,data.kagura),teacup:attach246(v,data.teacup)})
}
function display246(v,held){
 const group=props246.get(v);if(!group)return;
 for(const [name,r] of Object.entries(group)){
  const on=name===held;
  if(!on||!r.frame.visible)r.reset=true;
  r.frame.visible=on
 }
}
function hold246(kind){
 const bag=props246.get(avatar)?.[kind];if(!bag||!table246[kind])return;
 if(!bag.rows)bag.rows=Object.entries(table246[kind]).map(([key,value])=>[key,avatar.humanoid.getNormalizedBoneNode(key),new T.Quaternion().fromArray(value)]);
 const angle=(actor?.time||0)*Math.PI/3;
 for(const [key,obj,q]of bag.rows){
  if(!obj)continue;
  obj.quaternion.copy(q);
  if(kind==='kagura'||kind==='leek'){
    if(key==='rightUpperArm')obj.rotateZ(Math.sin(angle)*.014);
    if(key==='rightLowerArm')obj.rotateX(.012*Math.sin(angle));
    if(key==='rightHand')obj.rotateX(Math.sin(angle*2)*.019)
  }
 }
}
function settle246(v){
 const r=props246.get(v)?.kagura;if(r)r.reset=true
}
function swing246(v,elapsed){
 const r=props246.get(v)?.kagura;if(!r||!r.frame.visible)return;
 const {wrist,hinges,ribbons,joints,bones}=r;
 const heading=controls.getAzimuthalAngle();
 const q=wrist.getWorldQuaternion(new T.Quaternion()),inv=q.clone().invert();
 const loc=wrist.getWorldPosition(new T.Vector3()),dw=heading-r.az;
 const dt=Math.min(1/40,Math.max(.001,elapsed)),fresh=r.reset||!state.springs||elapsed>.078||loc.distanceToSquared(r.prev)>.055||Math.abs(dw)>.66;
 if(!fresh&&elapsed<.0001)return;
 const yaw=fresh?0:T.MathUtils.clamp(Math.atan2(Math.sin(dw),Math.cos(dw))/dt,-5.5,5.5);
 const down=new T.Vector3(0,-1,0);
 for(const b of hinges){
   const anchor=b.p.clone().applyQuaternion(q).add(loc);
   const dv=anchor.clone().sub(b.last).multiplyScalar(1/dt);
   const accel=dv.clone().sub(b.velocity).multiplyScalar(1/dt).clampLength(0,24.);
   const target=down.clone();
   if(!fresh)target.addScaledVector(accel,-.054).addScaledVector(new T.Vector3(1,0,0),yaw*.12);
   target.normalize().applyQuaternion(inv);target.z=0;
   target.clampLength(0,.45).multiplyScalar(.82);
   const rate=26+(b.i%6)*1.41;
   if(fresh){b.slope.copy(target);b.rate.setScalar(0);b.velocity.setScalar(0)}
   else{
    b.rate.addScaledVector(target.sub(b.slope),rate*rate*dt).multiplyScalar(Math.exp(-dt*15));
    b.slope.addScaledVector(b.rate,dt).clampLength(0,.431);
    b.velocity.copy(dv)
   }
   const d=b.slope.clone();d.z=-Math.sqrt(Math.max(.01,1.-d.lengthSq()));
   bones[b.i].quaternion.setFromUnitVectors(zero246,d);b.last.copy(anchor);
 }
 for(let k=0;k<ribbons.length;k++){
   const {ids,depth,points,last}=ribbons[k];
   const start=new T.Vector3().fromArray(joints[ids[0]].p).applyQuaternion(q).add(loc);
   const bias=(k-2)*.184;
   const tangent=new T.Vector3(bias,-1,.128+.054*Math.sin(k*3.8)).normalize();
   let base=start,prior=new T.Quaternion();
   for(let i=0;i<ids.length;i++){
    const id=ids[i],point=points[i],before=point.clone(),h=last[i];
    const direction=tangent.clone();direction.x*=1.+.17*Math.sin(i*1.1+k);direction.z+=.13*Math.sin(i*1.016+k*.89);
    if(fresh)point.copy(base).addScaledVector(direction,depth);
    else{
     const delta=before.clone().sub(h).multiplyScalar(Math.exp(-dt*(5.48+.43*k))).clampLength(0,depth*.843);
     delta.x+=yaw*dt*dt*(.633+.294*i);
     point.add(delta).addScaledVector(direction,dt*dt*(7.7+.43*k));
    }
    let d=point.clone().sub(base).normalize();
    if(!fresh){
      const weight=.094+.13*(1-i/ids.length);
      d.lerp(direction,Math.min(.47,weight*dt*52.)).normalize()
    }
    // The head of the band sits outside the cap. Keep its first span
    // from folding back into the lacquer handle at full wrist speed.
    if(i<2){
      const stick=zero246.clone().applyQuaternion(q);
      d.lerp(stick,i?.109:.305).normalize()
    }
    point.copy(base).addScaledVector(d,depth);
    h.copy(fresh?point:before);
    const qs=new T.Quaternion().setFromUnitVectors(zero246,d.applyQuaternion(inv));
    bones[id].quaternion.copy(prior).invert().multiply(qs);
    prior=qs;base=point
   }
 }
 r.reset=false;r.prev.copy(loc);r.az=heading;
 r.frame.updateMatrixWorld(true)
}

const presets245={
 dress:{cut:4,parts:['Audio','Bands','mic']},
 practice:{cut:3,parts:['Ears','Tail']},
 shrine:{cut:4,parts:['Ume','kagura']},
 inari:{cut:3,parts:['fan','fox']},
 cafe:{cut:5,parts:['hat','teacup']}
};
const hairTitles245=['长双马尾（早期实验）','外翘短发（早期实验）','齐颏短发（早期实验）','外翘短发','双马尾','波波头'];
const headgear245=['Audio','Bands','Ears','Ume','fox','wheat','hat'];
const wearable245=[...headgear245,...handSlots246,'Tail'];
function cut245(){return turntableActive()?state.hair===0?4:5:useFlare()?3:state.hair}
function allowed245(k){
 if(handSlots246.includes(k)||k==='Tail')return true;
 if(state.bare)return false;
 if(k==='hat')return state.hair!==0;
 if(k==='wheat')return cut245()===4;
 if(k==='Ume'||k==='Bands')return state.hair===0;
 return k==='fox'||k==='Audio'||k==='Ears'
}
function chooseCut245(n){
 state.hair=[0,1,2,1,0,2][n];state.loose=n===3;state.weave=n===4||n===5;
 state.bare=false;
 for(const key of headgear245)if(!allowed245(key))state[key]=false
}
function applySet245(key){
 const pack=presets245[key];state.outfit=key;chooseCut245(pack.cut);
 for(const part of wearable245)state[part]=pack.parts.includes(part);
 state.naga=false;state.cafeTrim=!!(state.hat||state.wheat)
}
function selected245(key){
 const pack=presets245[key];
 return key===state.outfit&&cut245()===pack.cut&&wearable245.every(p=>!!state[p]===pack.parts.includes(p))
}
function syncParts245(){
 for(const e of $$('[data-set245]'))button(e,selected245(e.dataset.set245));
 $('#matched245').textContent=selected245(state.outfit)?'已整套穿戴':'一键搭配';
 for(const b of $$('[data-slot]')){
  const k=b.dataset.slot;b.hidden=false;
  b.disabled=!allowed245(k);button(b,!!state[k]&&!b.disabled);
  b.title=b.disabled?(k==='hat'?'适用于四款短发':k==='wheat'?'适用于双马尾':'适用于两款双马尾'):(state[k]?'取下':'穿戴')+b.textContent
 }
 const hat=state.hat&&allowed245('hat'),grain=state.wheat&&allowed245('wheat');
 $('#hairName').textContent=hairTitles245[cut245()];
 for(const [n,s]of ['[data-hair="0"]','[data-hair="1"]','[data-hair="2"]','#loose','#umeTwin','#umeBob'].entries())button($(s),n===cut245());
 const hint=$('#access245');
 hint.textContent=state.leek?'大葱可搭配全部五套服装。':state.kagura?(state.outfit==='shrine'?'在设置里可重播「听铃开袖」。':'搭配朱绳红梅可看摇铃登场。'):state.teacup?(state.outfit==='cafe'?'在设置里可重播「奉一盏红茶」。':'搭配茶会可看双手奉茶登场。'):state.mic&&state.outfit==='dress'?'连续轻点手中的话筒四次，解锁舞台彩蛋。':state.mic?'话筒可随服装搭配。演出服可以触发演唱。':state.fan?'点团扇可以试演「扇上来客」。':hat?'短发可戴贝雷帽，双马尾可换用发结。':grain?'麦穗结适用于双马尾。':'灰色配饰需要换一款发型。';
 if(state.take!=='idle'&&['micReady','sing'].includes(state.take)&&!state.mic)button($('#mic245'),true);
 const row=$('[data-take="micReady"] i');if(row)row.textContent='通用';
 for(const [id,title]of [['beret','短发'],['guest','团扇']]){
  const row=$('[data-take="'+id+'"] i');if(row)row.textContent=title
 }
}
function resetRun245(){
 touch?.stop(true);finishConcert245();
 clearDressedPose();state.naga=false;
}
function changeSet(id,instant=false,full=false){
 if(!avatar||!Object.hasOwn(presets245,id))return;
 if(!full&&state.outfit===id)return;
 resetRun245();
 if(full)applySet245(id);else state.outfit=id;
 state.face='auto';
 wardrobe(true);if(full||state.view==='story240')focus('full');
 if(instant)idleSwitch239();else startEntry242();
}
function redraw245(stand=false){
 state.cafeTrim=!!(state.wheat||state.hat);
 const drop=state.take==='beret'&&!hat241()||state.take==='guest'&&!state.fan||['micReady','sing'].includes(state.take)&&!state.mic;
 if(drop||stand||inEntry242()||/^open/.test(state.take)&&entryClips242.has(state.take)){
  wardrobe(true);idleSwitch239();return
 }
 wardrobe(true);advance(0);drawControls();draw()
}
function wear245(k,on){
 if(!allowed245(k))return;
 if(on&&headgear245.includes(k)){
  for(const part of headgear245){
   if(part===k||part==='Bands'&&k==='Audio'||part==='Audio'&&k==='Bands')continue;
   state[part]=false
  }
 }
 if(on&&handSlots246.includes(k))for(const other of handSlots246)state[other]=false;
 state[k]=on;state.cafeTrim=!!(state.hat||state.wheat)
}
function selectPart245(k){
 if(!allowed245(k))return;
 resetRun245();wear245(k,!state[k]);
 redraw245(handSlots246.includes(k)&&state.take!=='idle')
}
function selectCut245(n){
 if(cut245()===n&&!state.bare)return;
 resetRun245();chooseCut245(n);
 redraw245()
}
function neko245(){
 const on=!(state.Ears&&state.Tail);
 resetRun245();wear245('Ears',on);wear245('Tail',on);redraw245()
}
function wearVisible245(k){
 switch(k){
  case 'CafeHat':return state.hair===1&&hat241();
  case 'CafeBob':return state.hair===2&&hat241();
  case 'CafeTwin':return cut245()===4&&!!state.wheat&&!state.bare;
  case 'InariFan':return useFan();
  case 'InariFox':return state.fox&&!state.bare;
  case 'Ume':case 'Bands':case 'Ears':case 'Tail':case 'Audio':return !!state[k]&&allowed245(k);
  default:return null
 }
}
function readHand245(){
 const active=touch?.active,quickHead=active&&touch.time<.252&&['doze','shutter','sneeze','beret','kitten'].includes(touch.key),id=active&&touch.key!=='pico'&&!quickHead?touch.key:state.take;
 if(id==='sing')return state.outfit==='dress'?'mic':'';
 if(id==='guest')return 'fan';
 if(id==='openKagura')return 'kagura';
 if(id==='openServe')return 'teacup';
 if(id==='micReady'||id==='openMic')return 'mic';
 if(['idle','festival','openFan','walk','run','stride'].includes(id))return state.leek?'leek':state.kagura?'kagura':state.teacup?'teacup':state.fan?'fan':state.mic?'mic':'';
 return ''
}
const grips245={"mic":{"rightShoulder":[-0.010242193005979061,0.01054189819842577,0.02767733484506607,0.9995088577270508],"rightUpperArm":[-0.022798947855534428,0.03821813367696893,0.49094435882657034,0.8700535723570693],"rightLowerArm":[-0.014053003671569751,0.8732080696780079,0.10196419804158438,0.4763543664697018],"rightHand":[0.060181536216007706,-0.026468439962181265,-0.1530076604283798,0.9860356282786558],"rightThumbMetacarpal":[-0.05783209577202797,-0.08645287901163101,0.2637656033039093,0.9589625000953674],"rightThumbProximal":[0.07249918580055237,-0.20757552981376648,0.12786856293678284,0.967112123966217],"rightThumbDistal":[-0.10573457181453705,-0.3992324471473694,-0.11926411092281342,0.9028896689414978],"rightIndexProximal":[0.014701111242175102,0.009819159284234047,0.38949230313301086,0.9208600521087646],"rightIndexIntermediate":[0.004183522891253233,0.00024320307420566678,0.5692809224128723,0.8221323490142822],"rightIndexDistal":[0.0005340237403288484,-0.0008395384647883475,0.29579150676727295,0.9552519917488098],"rightMiddleProximal":[-0.013387670740485191,-0.0023530281614512205,0.43224647641181946,0.9016530513763428],"rightMiddleIntermediate":[-0.004141435492783785,-0.0001907285477500409,0.544347882270813,0.8388493657112122],"rightMiddleDistal":[-0.0008332373108714819,0.0005438028601929545,0.3254859447479248,0.9455463886260986],"rightRingProximal":[-0.0765334963798523,-0.012962203472852707,0.40508031845092773,0.9109799861907959],"rightRingIntermediate":[-0.01954874023795128,0.0007195966900326312,0.49929770827293396,0.8662096261978149],"rightRingDistal":[-0.004812541883438826,0.0027033663354814053,0.3656974732875824,0.930717408657074],"rightLittleProximal":[-0.07321598380804062,-0.0035383449867367744,0.2833525538444519,0.9562103748321533],"rightLittleIntermediate":[-0.013637350872159004,0.003661579452455044,0.38579559326171875,0.9224762320518494],"rightLittleDistal":[-0.005795004311949015,0.001014570938423276,0.38019058108329773,0.9248894453048706]},"fan":{"rightShoulder":[0.021070468679259362,-0.015348775677422682,0.02023832742315751,0.9994552819100782],"rightUpperArm":[0.26357854943548403,0.24933246614590485,0.47367049960614455,0.8024935684514566],"rightLowerArm":[0.27603912569208816,-0.3119622742001332,0.6888536354115699,-0.5932643673298545],"rightHand":[-0.23336600164747606,-0.23307701941157838,-0.08786203787035325,0.9399445061271189],"rightThumbMetacarpal":[-0.37622057991278696,-0.024977707087092484,0.11688421189292153,0.9187884796888391],"rightThumbProximal":[0.04875789780048042,-0.39973418482677137,0.1604275247493286,0.9011649450493279],"rightThumbDistal":[-0.03039193260727244,-0.3134961456974935,0.1573086529977886,0.9359756859861437],"rightIndexProximal":[0.014701111505854318,0.009819158957426402,0.3894923047883272,0.9208600360253115],"rightIndexIntermediate":[0.00418352273522521,0.00024320307507101155,0.5692809423205449,0.8221323784527772],"rightIndexDistal":[0.0005340237349488378,-0.0008395384767270881,0.2957915063275951,0.9552520059011909],"rightMiddleProximal":[-0.013387671037677759,-0.0023530280743334006,0.43224646981326786,0.9016530501567863],"rightMiddleIntermediate":[-0.004141435401695817,-0.0001907285446523822,0.5443478585328577,0.8388493434736227],"rightMiddleDistal":[-0.0008332373198370133,0.0005438028590626312,0.3254859336870366,0.9455463589723654],"rightRingProximal":[-0.07653349544593865,-0.012962203704855091,0.4050803188039844,0.9109799891696868],"rightRingIntermediate":[-0.019548739790044137,0.0007195967007207226,0.4992977024470672,0.8662096358759175],"rightRingDistal":[-0.004812542099452486,0.002703366316662668,0.36569746599276287,0.9307174085701692],"rightLittleProximal":[-0.0732159845615687,-0.0035383449420556905,0.2833525622593213,0.9562103456775757],"rightLittleIntermediate":[-0.01363735106095132,0.0036615794339500663,0.3857955947188282,0.9224762189821669],"rightLittleDistal":[-0.005795004334348117,0.0010145709249991962,0.3801905743876984,0.924889461350574]}};
const gripBook245=new WeakMap();
function carry245(){
 const kind=readHand245();
 if(kind&&table246[kind]){if(!touch?.active&&!['openKagura','openServe'].includes(state.take))hold246(kind);return}
 if(!kind||touch?.active||['sing','guest','micReady','openFan','openMic'].includes(state.take)||kind==='fan'&&state.outfit==='inari'&&['idle','festival'].includes(state.take))return;
 if(!gripBook245.has(avatar)){
  const all={};
  for(const [name,grip]of Object.entries(grips245))all[name]=Object.entries(grip).map(([key,val])=>[key,avatar.humanoid.getNormalizedBoneNode(key),new T.Quaternion().fromArray(val)]);
  gripBook245.set(avatar,all)
 }
 const swing=Math.sin((actor?.time||0)*Math.PI/3+.31);
 const wide=state.outfit==='inari'||state.outfit==='shrine';
 for(const [key,b,q]of gripBook245.get(avatar)[kind]){
  if(!b)continue;
  b.quaternion.copy(q);
  if(key==='rightUpperArm'){
    b.rotateZ((kind==='mic'?-.009:.009)*swing+(wide&&kind==='mic'?-.133:0));
    if(kind==='mic'&&wide)b.rotateY(.051)
  }
  if(key==='rightLowerArm')b.rotateX(.009*swing);
  if(key==='rightHand'&&kind==='fan')b.rotateX(.014*swing)
 }
}
function objects245(v,check=false){
 const m=handheld242.get(v);
 if(!m)return;
 const held=readHand245(),on=held==='mic',was=m.visible;display246(v,held);
 if(!m.userData.boom){
  const boom=[];v.scene.traverse(o=>{if(o.isMesh&&/Headset_Boom/.test(o.name))boom.push(o)});m.userData.boom=boom
 }
 if(check||on!==was)for(const o of m.userData.boom)o.visible=!on&&!state.bare&&!!state.Audio&&(o.userData.styleId===undefined||o.userData.styleId===state.hair);
 m.visible=on;
 if(on)m.scale.setScalar(1);
 const ctx=vTables.get(v);
 if(ctx){
  ctx.held245??=ctx.objects.filter(o=>o.userData.module==='InariFan');
  for(const o of ctx.held245)o.visible=held==='fan'
 }
}
function fit245(id){
 if(id==='micReady'||id==='sing')wear245('mic',true);
 if(id==='guest')wear245('fan',true);
 if(id==='beret'){
  if(!allowed245('hat'))chooseCut245(3);
  wear245('hat',true)
 }
}
function setup245(){
 start246();
 const name=location.hash.slice(1).split('/')[0],outfit=name==='neko'?'practice':name;
 applySet245(Object.hasOwn(presets245,outfit)?outfit:'cafe');
 palette245();
 const saved=restoreChoice();
 if(saved && saved.outfit===state.outfit && Number.isInteger(saved.cut) && saved.cut>=0 && saved.cut<6){
  chooseCut245(saved.cut);
  if(Array.isArray(saved.worn)) {
   for(const k of wearable245)state[k]=allowed245(k)&&saved.worn.includes(k);
  }
  state.cafeTrim=!!(state.wheat||state.hat);
  if(typeof saved.tint==='string')dye245(saved.tint,false);
  if(lamps246.includes(saved.lit))state.lit=saved.lit;
 }
 snapshotLook=()=>({outfit:state.outfit,cut:cut245(),worn:wearable245.filter(k=>!!state[k]),tint:hex245,lit:state.lit});
}

const colours245=[
 ['墨黑','#171724'],['银白','#f7f5f1'],['栗棕','#85513c'],['蜂蜜金','#f7c76b'],['蔷薇红','#bc334e'],
 ['樱粉','#ff9dbd'],['藤紫','#a48aeb'],['湖蓝','#4474dd'],['青碧','#1bbab3'],['鼠尾草绿','#8da87c']
];
const pristine245='#32b8be',tintPref245='miku.salon.hair245';
const pigment245={value:new T.Vector4(0,0,0,0)};
let hex245='';
function dye245(input,save=true){
 let value=String(input||'').trim().toLowerCase();
 if(value&&/^#?[a-f0-9]{6}$/.test(value))value='#'+value.replace('#','');else if(value)return;
 hex245=value;
 const key=value||pristine245,code=parseInt(key.slice(1),16);
 pigment245.value.set((code>>16)/255,((code>>8)&255)/255,(code&255)/255,value?1:0);
 const hex=$('#hex245');
 if(document.activeElement!==hex||!value)hex.value=value?value.toUpperCase():'';
 hex.setAttribute('aria-invalid','false');
 $('#dye245').value=key;
 for(const b of $$('[data-tint245]'))button(b,b.dataset.tint245===value);
 $('#undoDye245').setAttribute('aria-label',value?'重置发色':'当前为原始发色');
 dirty=true;
 if(save)try{if(value)localStorage.setItem(tintPref245,value);else localStorage.removeItem(tintPref245)}catch{}
 if(avatar&&paint)draw()
}
function palette245(){
 for(const [name,tint]of colours245){
  const b=document.createElement('button');b.dataset.tint245=tint;b.style.setProperty('--chip245',tint);
  b.title=name+' '+tint.toUpperCase();b.setAttribute('aria-label',name);$('#swatches245').append(b);
  b.addEventListener('click',()=>dye245(tint))
 }
 let old='';try{old=localStorage.getItem(tintPref245)||''}catch{}
 dye245(/^#[0-9a-f]{6}$/i.test(old)?old:'',false);
 const colour=$('#dye245'),code=$('#hex245');
 colour.oninput=()=>dye245(colour.value);colour.onchange=()=>dye245(colour.value);
 $('#undoDye245').onclick=()=>dye245('');
 code.addEventListener('focus',()=>code.select());
 code.addEventListener('input',()=>{
  if(/^#?[0-9a-f]{6}$/i.test(code.value))dye245(code.value);
  else code.setAttribute('aria-invalid',String(!/^#?[0-9a-f]{0,6}$/i.test(code.value)))
 });
 code.addEventListener('blur',()=>{
  let txt=code.value.trim().replace(/^#/,'');
  if(/^[0-9a-f]{3}$/i.test(txt))txt=txt.split('').map(x=>x+x).join('');
  if(/^[0-9a-f]{6}$/i.test(txt))dye245(txt);
  else if(txt==='')dye245('');
  else {code.value=hex245.toUpperCase();code.setAttribute('aria-invalid','false')}
 });
 code.addEventListener('keydown',e=>{
   if(e.key==='Escape')code.value=hex245.toUpperCase();
   if(e.key==='Enter'||e.key==='Escape'){e.preventDefault();code.blur()}
   e.stopPropagation()
 })
}
function dyeOriginal245(v){
 // PBR and studio passes share only the pigment uniform. Never paint a texture in place.
 const seen=new Set();
 v.scene.traverse(o=>{
  if(!o.isMesh||!['Hair','InariHair','Ears'].includes(o.userData.module))return;
  for(const mat of [].concat(o.material)){
   if(!mat||seen.has(mat)||mat.name!=='Fur.Teal242'&&mat.name!=='Fur.Petal242'&&!/^Hair(?:\.|$)|^Nape$|^Miko\.Ivory(Aqua|HairFill)$|^Ume\.(Tail|Crown)$/.test(mat.name))continue;
   seen.add(mat);
   const hook=mat.onBeforeCompile,cache=mat.customProgramCacheKey?.();
   mat.onBeforeCompile=function(shader,renderer){
     hook.call(this,shader,renderer);
     const end=['#include <opaque_fragment>','#include <output_fragment>','#include <tonemapping_fragment>','#include <colorspace_fragment>'].find(k=>shader.fragmentShader.includes(k));
     if(!end)return;
     const dest=/opaque|output_/.test(end)?'outgoingLight':'gl_FragColor.rgb';
     shader.uniforms.fibre245=pigment245;
     shader.fragmentShader='uniform vec4 fibre245;\n'+"// Rebuild a painted ramp from the shaded fibre luminance. Source data stay intact.\nvec3 ink245(vec3 source,vec3 dye,float centre){\n float v=clamp(dot(source,vec3(.237,.655,.108)),0.,1.3);\n float low=clamp(v/centre,0.,1.);\n float peak=clamp((v-centre)/(1.04-centre),0.,1.);\n float light=dot(dye,vec3(.26,.62,.12));\n float sat=max(dye.r,max(dye.g,dye.b))-min(dye.r,min(dye.g,dye.b));\n float ebony=1.-smoothstep(.018,.32,light);\n vec3 darkColour=dye*mix(vec3(.33,.265,.385),vec3(.39,.398,.45),smoothstep(.4,.95,light))+.013*vec3(.66,.73,1.1);\n vec3 mid=dye*(1.-.19*smoothstep(.59,1.0,light)) + ebony*vec3(.098,.103,.123);\n vec3 hi=mix(vec3(1.035,1.022,1.),dye,sat*.14);\n vec3 base=mix(darkColour,mid,low*mix(.65,1.,low));\n float t=pow(peak,1.22);\n vec3 sheen=mix(mid,hi,t*(1.-.39*ebony));\n // Reintroduce fibre relief without any of the original cyan in very light and very dark tints.\n float glint=max(source.r-max(.075,.66*v),.0);\n vec3 col=mix(base,sheen,step(centre,v));\n col+=vec3(.032,.033,.04)*ebony*(v+.02);\n return max(vec3(.0),mix(col,hi,.24*glint));\n}\n"+'\n'+shader.fragmentShader.replace(end,'if(fibre245.w>.5){vec3 live245=pow(max(vec3(0.),'+dest+'),vec3(.454545));'+dest+'=pow(ink245(live245,fibre245.rgb,.65),vec3(2.2));}\n'+end)
   };
   mat.customProgramCacheKey=()=>String(cache)+'-hair245v1';mat.needsUpdate=true
  }
 })
}

// This single local recording is used only by the four taps on the accessory.
const music245={hits:0,last:0,deadline:null,active:false,url:'',cool:0,muted:false,run:0,progress:0};
function resetMic245(){
 const m=music245;clearTimeout(m.deadline);m.hits=0;m.last=0;
 const b=$('#pulse245');if(b)b.hidden=true
}
function finishConcert245(){
 const m=music245;resetMic245();
 if(!m.active)return;
 ++m.run;m.active=false;const a=$('#sound245');a.pause();
 $('#concert245').hidden=true
}
function showMute245(){
 const muted=music245.muted;
 const b=$('#concert245');b.setAttribute('aria-pressed',String(muted));
 b.querySelector('span').textContent=muted?'恢复声音':'舞台彩蛋';
 b.title=muted?'恢复声音':'静音';
 $('#sound245').muted=muted
}
function micHit245(px,py){
 const x=music245,now=performance.now();
 x.cool=now+920;
 if(!avatar||busy||seeking||!state.mic||state.outfit!=='dress'||touch?.active||readHand245()!=='mic'||x.active){resetMic245();return}
 if(x.last&&now-x.last>820)resetMic245();
 x.last=now;
 if(++x.hits<4){
   const b=$('#pulse245');b.hidden=false;
   b.style.left=Math.max(64,Math.min(main.clientWidth-64,px))+'px';
   b.style.top=Math.max(53,py-14)+'px';
   [...b.querySelectorAll('i')].forEach((e,i)=>e.classList.toggle('on',i<x.hits));
   b.setAttribute('aria-label','已点话筒 '+x.hits+' 次');
   clearTimeout(x.deadline);x.deadline=setTimeout(resetMic245,830);return
 }
 resetMic245();
 const a=$('#sound245');
 if(!x.url){
  const raw=convertBytes(book241().stage245);
  x.url=URL.createObjectURL(new Blob([raw],{type:'audio/mp4'}));a.src=x.url;a.load()
 }
 const mark=++x.run;
 a.currentTime=0;a.volume=.76;a.loop=false;a.playbackRate=1;x.active=true;
 x.progress=0;
 showMute245();
 $('#concert245').hidden=false;
 const start=a.play();
 if(start)start.catch(e=>{if(x.run===mark&&x.active&&e.name!=='AbortError')say('无法播放声音，点左上角的音符重试')})
 state.face='auto';
 // When another pose was running, freeze and return to a natural held-mic idle at the end.
 touch.react('sing').then(ok=>{if(!ok&&x.run===mark)finishConcert245()}).catch(e=>{finishConcert245();fail(e)});
 last=performance.now()
}
function concertDelta245(dt){
 const x=music245;
 if(!x.active||touch?.key!=='sing')return dt;
 const a=$('#sound245');
 if(a.readyState<3&&!a.error)return 0;
 if(a.seeking)return 0;
 if(a.paused||a.ended)return dt;
 const diff=a.currentTime-touch.time;
 return Math.max(0,Math.min(.34,Math.abs(diff-dt)>.055?diff:dt*.32+.68*diff))
}
function observe245(){
 const x=music245;
 if(!x.active)return;
 if(touch?.key!=='sing'||state.outfit!=='dress'||!state.mic){finishConcert245();return}
 const a=$('#sound245');
 if(!a.paused&&!a.seeking&&a.readyState>2&&Math.abs(a.currentTime-touch.time)>.195)a.currentTime=touch.time
}
function bindConcert245(){
 const b=$('#concert245'),a=$('#sound245');
 b.addEventListener('click',e=>{
  e.stopPropagation();
  if(!music245.active)return;
  if(a.paused){a.currentTime=touch.time;a.play().catch(()=>{});music245.muted=false}
  else music245.muted=!music245.muted;
  showMute245()
 });
 document.addEventListener('pointerdown',e=>{if(e.target!==canvas)resetMic245()},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)finishConcert245()});
 window.addEventListener('pagehide',()=>{touch?.stop(true);finishConcert245()})
}

function drawControls(){
 update246();
 updateEntry242();
 for(const prop of ['hair','view','face','take','lit','tone'])for(const e of $$('[data-'+prop+']'))button(e,e.dataset[prop]===String(state[prop]));
 for(const id of ['springs','hq','alpha','loop'])button($('#'+id),state[id]);
 button($('#plainCheek'),!state.cheekInk);button($('#cheekInk'),state.cheekInk);
 $('#lookName').textContent=state.cheekInk?'B · 保留装饰':'C · 淡妆';
 $('#neko').disabled=state.bare;
 if(state.bare)for(const e of $$('[data-hair]'))button(e,false);
 for(const id of ['dress','practice','shrine','inari','cafe'])button($('#'+id),state.outfit===id);
 document.body.classList.toggle('shrine',['inari','shrine'].includes(state.outfit));
 $('#hairName').textContent='0'+(state.hair+1)+' / 03';
 $('#neko').textContent=state.Tail&&state.Ears?'取下套装':'猫咪套装';
 $('#play').innerHTML=svg(state.play?'pause':'play');
 $('#play').setAttribute('aria-label',state.play?'暂停':'播放');
 $('#play').disabled=$('#seek').disabled=$('#speed').disabled=!clip;
 $('#speed').value=String(state.speed).replace(/^0\./,'.');
 $('#faceName').textContent=faces[state.face];
 $('#regional').hidden=state.face!=='mixed';
 if(state.face==='mixed')for(const [r,[k,w]] of Object.entries(state.blend)){
  $('#reg_'+r).value=k;
  range($('#amt_'+r),w);
  $('#pct_'+r).textContent=Math.round(w*100)+'%';
 }
 $('#status').textContent=state.take==='idle'?names239():inEntry242()?'登场 · '+outfitEntry242()[1]:takes[state.take]?.[0]||poses[state.take]||custom?.name||'本地动作';
 $('#status').title=$('#status').textContent;
 $('#amount').textContent=Math.round(state.weight*100)+'%';
 $('#lightText').textContent=(state.angle<0?'左侧 ':state.angle>0?'右侧 ':'正前 ')+Math.abs(state.angle)+'°';
 if(fixedKey())$('#lightText').textContent=studyKey==='left'?'固定左侧光':'固定右侧光';range($('#weight'),state.weight);range($('#azimuth'),state.angle);
 main.classList.toggle('night',state.tone==='night');
 if(avatar){
   let tri=0,mats=new Set();
   avatar.scene.traverseVisible(o=>{if(o.isMesh){tri+=(o.geometry.index?.count||o.geometry.getAttribute('position').count)/3;mats.add(o.material)}});
   $('#details').textContent='当前可见 '+tri.toLocaleString('zh-CN')+' 个三角面，使用 '+mats.size+' 个材质。精细采样会增加显卡负载。';
   $('#foot').textContent='VRM 1.0　·　'+avatar.expressionManager.expressions.length+' 组表情';
   $('#tag').textContent=(isHD?'高清':'流畅')+' · ETHER';
 }
 updateFestivalUI();updateTurntableUI();updateCafe();syncShelf();touch?.update();updatePosition();dirty=true
}
function updatePosition(){
 let t=actor?.time||0,d=clip?.duration||0;
 if(!seeking)range($('#seek'),d?t/d:0);
 $('#times').textContent=d?t.toFixed(1)+' / '+d.toFixed(1)+' s':'定姿';
}
async function unpack(){
 manifest={};
}
const clips240=edition.moves;
function read(key){
 const clip=clips240[key];
 if(!clip)throw Error('找不到动作 '+key);
 return clip.slice(0);
}

function wardrobe(skipUpdate=false){
 if(avatar&&state.take==='beret'&&!hat241()&&cachedIdle239)cancelProp241();
 avatar.scene.traverse(o=>{
  let k=o.userData.module;
  if(!k)return;
  const cut=o.userData.styleId;
  if(cut!==undefined&&cut!==state.hair&&!(o.userData.shortTail&&state.hair===2)){o.visible=false;return}
  // The two short cuts share an Audio switch, each with its own fitted rest shape.
  if(o.userData.fitSwitch)o.userData.fitSwitch(o.userData.fitKind==='CafeSeat'?cafeOn():hat241());const release=o.morphTargetDictionary?.HeadsetOff;
  if(k==='Hair'&&release!==undefined)o.morphTargetInfluences[release]=state.Audio?0:1;
  const positionKey=o.morphTargetDictionary?.OriginalSpacing;
  if(positionKey!==undefined)o.morphTargetInfluences[positionKey]=state.placeNew?0:1;
  const part=wearVisible245(k);
  if(part!==null){o.visible=part;return}
  const practice=state.outfit==='practice';
  let show=true;
  if(cafeOn())show=cafeBody(o,k);else if(state.outfit==='inari')show=festivalBody(o,k);else if(k==='Shrine')show=state.outfit==='shrine';
  else if(state.outfit==='shrine'&&!(k in addon))show=!shrineHidden(o.name,k);
  else if(k.endsWith('.alt'))show=practice;
  else if(stageWear.has(k)||o.name.startsWith('Leg_')||o.name.startsWith('Frame_Arm_'))show=!practice;
  else if(k in addon)show=state[k];

  o.visible=show&&flowVisible(o,k)&&festivalShow(o,k)&&!(state.bare&&['Hair','Audio','Ears','Bands','Ume'].includes(k));
 });
 equipMic242(avatar,true);dressCuffs242(avatar);if(paint)paint.enable(avatar.scene,art246());if(skipUpdate)return;dressing(avatar,0,state.springs,controls.getAzimuthalAngle());festivalMotion(avatar);
 dirty=true
}

function mountLighting(){
 dyeOriginal245(avatar);paint=atelier(env.renderer,env.scene,env.camera);
 paint.uniforms.hair245=pigment245;env.hitStage246=run=>paint.inspect246(run);
 paint.enable(avatar.scene,art246());
 paint.cheeks(state.cheekInk?null:$('#quietRose'));
 env.key.intensity=2.22;env.edge.intensity=1.26;env.hemi.intensity=1.6;env.fill.intensity=.51;
}
const clay=new T.MeshStandardMaterial({color:0xb4b5c2,roughness:.68,side:T.DoubleSide});
const normal=new T.MeshNormalMaterial({side:T.DoubleSide});
// Coordinates are sculpted in mm, Y up, +Z towards the audience.
// Each moving piece has a physical hinge. Both the runtime and Blender export
// evaluate this exact model, including the sleeve and leek contact.
function buildDoll248(T){
 const v=(...p)=>new T.Vector3(...p),tau=Math.PI*2,pi=Math.PI,cos=Math.cos,sin=Math.sin,pow=Math.pow;
 const c=x=>new T.Color(x),mix=(a,b,t)=>c(a).lerp(c(b),T.MathUtils.clamp(t,0,1));
 const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
 const ease=(x,a,b)=>T.MathUtils.smoothstep(x,a,b),sp=(x,e)=>Math.sign(x)*Math.pow(Math.abs(x),e);
 const ink='#212347',liner='#292746',cel='#82d9da',light='#a6efea',turq='#52c8c5',shade='#56b4c5';
 const grey='#525972',pewter='#3c405a',gun='#444967',edge='#70e0da',pearl='#f8f8fc',blush='#f49699',skin='#fff3ed';
 const group=(parent,name,x=0,y=0,z=0)=>{const g=new T.Group();g.name=name;g.position.set(x,y,z);parent?.add(g);return g};
 const root=group(null,'Pico248'),seat=group(root,'Seat'),tummy=group(seat,'Breath',0,68,0),neck=group(tummy,'Neck',0,202,14),head=group(neck,'Crown',0,140,0);
 const materials=new Map(),mats=(outline,width=0,gloss=0)=>{
   const code=[outline,width,gloss].join('/');
   if(materials.has(code))return materials.get(code);
   const mat=new T.ShaderMaterial({
     side:outline?T.BackSide:T.FrontSide,vertexColors:true,toneMapped:false,
     uniforms:{edgeInk:{value:c(ink)},power:{value:gloss},width:{value:width}},
     vertexShader:`varying vec3 vp,vn,vc;uniform float width;
     void main(){
       vec3 n=normalize(normalMatrix*normal);
       vec4 p=modelViewMatrix*vec4(position,1.);
       vn=n;vc=color;vp=position;
       p.xyz+=n*width*.001;
       gl_Position=projectionMatrix*p;
     }`,
     fragmentShader:`varying vec3 vp,vn,vc;uniform float power,width;uniform vec3 edgeInk;
     void main(){
       vec3 n=normalize(vn),rgb=vc;
       if(width>0.)rgb=edgeInk;
       else if(power>=0.){
        float lux=dot(n,normalize(vec3(-.38,.65,.8)));
        float s=.63*smoothstep(-.6,.84,lux)+.37*smoothstep(-.16,-.09,lux);
        float k=pow(max(0.,dot(n,normalize(vec3(-.35,.59,.85)))),17.);
        float rim=pow(1.-max(0.,n.z),3.)*max(0.,n.y+n.x*.73);
        rgb=vc*mix(vec3(.64,.726,.853),vec3(1.015,1.008,1.),s);
        rgb+=vec3(.96,.984,1.)*(.061*k*power+.145*rim);
        rgb+=pow(max(0.,dot(n,normalize(vec3(-.51,.56,.817)))),110.)*vec3(.16,.17,.157)*power;
       }
       gl_FragColor=vec4(rgb,1.);
       #include <colorspace_fragment>
     }`
   });
   mat.name=outline?'Pico · Blue ink '+width:'Pico · Glaze '+gloss;
   materials.set(code,mat);return mat
 };
 function mesh(g,name,geo,col,w=0,gloss=.5){
  const pos=geo.attributes.position;
  if(!geo.attributes.normal)geo.computeVertexNormals();
  const arr=new Float32Array(pos.count*3),q=v();
  for(let i=0;i<pos.count;i++)(typeof col==='function'?col(q.fromBufferAttribute(pos,i),i):c(col)).toArray(arr,3*i);
  geo.setAttribute('color',new T.BufferAttribute(arr,3));
  const m=new T.Mesh(geo,mats(false,0,gloss));m.name=name;g.add(m);
  if(w){
    const sh=new T.Mesh(geo,mats(true,w));sh.name='Line_'+name;sh.userData.ink=w;m.add(sh)
  }
  return m
 }
 function geoGrid(nx,ny,fun,wrap=true,rev=false){
   const xyz=[],index=[],n=nx+(wrap?0:1);
   for(let j=0;j<=ny;j++)for(let i=0;i<n;i++){
     xyz.push(...fun(i/nx,j/ny));
     if(j>=ny||i>=nx)continue;
     const a=j*n+i,b=j*n+((i+1)%n);
     if(rev)index.push(a,a+n,b,b,a+n,b+n);
     else index.push(a,b,a+n,b,b+n,a+n)
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(index);return g
 }
 function oval(g,name,p,r,col,w=0,gloss=.5,exp=1,segments=44){
   const b=geoGrid(segments,Math.max(14,segments/2),(u,t)=>{
    const a=u*tau,b=(t-.5)*(pi-.0005),d=sp(cos(b),exp);
    return [r[0]*sp(sin(a),exp)*d,r[1]*sp(sin(b),exp),r[2]*sp(cos(a),exp)*d]
   });
   const m=mesh(g,name,b,col,w,gloss);m.position.set(...p);return m
 }
 function spline(path,tn){
    const a=clamp(tn)*(path.length-1),b=Math.min(path.length-2,Math.floor(a)),t=a-b;
    const q=path[Math.max(0,b-1)],s=path[b],e=path[b+1],r=path[Math.min(b+2,path.length-1)];
    return s.map((v,k)=>v+.5*t*((e[k]-q[k])+t*(2*q[k]-5*v+4*e[k]-r[k]+t*(-q[k]+3*v-3*e[k]+r[k]))))
 }
 // Variable cross-section lofts. Parallel transport is used for curves whose
 // tangent turns through the viewing axis (shoe tips, elbows and leaves).
 function loft(g,name,path,col,w=0,gloss=.5,seg=30,ny=0,normal=[0,0,1]){
   ny=ny||Math.max(12,(path.length-1)*5);
   let prev=v(...normal);const data=[];
   for(let i=0;i<=ny;i++){
     const t=i/ny,s=spline(path,t),d=v(...spline(path,t+.00013)).sub(v(...spline(path,t-.00013))).normalize();
     let a=prev.clone().cross(d);
     if(a.lengthSq()<1e-7)a=v(1,0,0).cross(d);
     a.normalize();
     const b=d.clone().cross(a);prev=b;
     data.push({p:v(...s),u:a.multiplyScalar(Math.max(.02,s[3])),v:b.clone().multiplyScalar(Math.max(.02,s[4]??s[3]))})
   }
   return mesh(g,name,geoGrid(seg,ny,(x,t)=>{
     const q=data[Math.round(t*ny)];
     return q.p.clone().addScaledVector(q.u,cos(x*tau)).addScaledVector(q.v,sin(x*tau)).toArray()
   },true,false),typeof col==='function'?((p,i)=>col(p,i%seg/seg,Math.floor(i/seg)/ny)):col,w,gloss)
 }
 function line(g,label,pts,r,col,gloss=-1){
   const a=pts.map(q=>[...q.slice(0,3),q[3]??r]);
   const m=loft(g,label,a,col,0,gloss,12,Math.max(9,pts.length*4));
   for(const [i,k]of [a[0],a.at(-1)].entries())if(k[3]>1.2)oval(g,label+'_End'+i,k.slice(0,3),[k[3],k[3],k[3]],col,0,gloss,1,14);
   return m
 }
 // A domed round cheek with the eyes laid onto its actual curved surface.
 const face=group(head,'Face',4,-3,39),rx=214,ry=148,rz=161,E=.79;
 const chin=(x,y)=>rz*pow(Math.max(.001,1-pow(Math.abs(x/rx),2/E)-pow(Math.abs(y/ry),2/E)),E/2);
 oval(face,'Mochi',[0,0,0],[rx,ry,rz],p=>{
   const q=pow((Math.abs(p.x)-129)/67,2)+pow((p.y+104)/44,2);
   return mix(skin,'#ffaca9',.77*Math.exp(-q))
 },5.2,.075,E,100);
 const cheekLine=(g,label,a,col,r=2,d=3)=>line(g,label,a.map(([x,y,w])=>[x,y,chin(x,y)+d,w??r]),r,col);
 const eyes=[],tails=[],feet=[],bows=[];
 for(const s of [-1,1]){
   const side=s>0?'L':'R';
   for(const [i,x]of [115,138].entries()){
     const y=-111+i*2;
     cheekLine(face,'Blush_'+side+i,[[s*(x-2),y-3],[s*x,y+4]],'#f08891',4.7,2.1);
   }
   const a=group(face,'Eye_'+side,s*92,-54,chin(s*92,-54));
   a.rotation.order='YXZ';a.rotation.y=s*.247;a.rotation.x=.269;
   const open=group(a,'Lagoon_'+side);
   oval(open,'Lash_'+side,[0,1,.6],[54,52,14],ink,0,-1,.97,60);
   oval(open,'Iris_'+side,[0,-1,4],[45.6,43.4,13],p=>{
     let b=mix('#395780','#26264e',ease(p.y,1,19));
     b.lerp(c('#73d9e0'),1-ease(p.y,-13,-10+.063*s*p.x));
     b.lerp(c('#9ff2f1'),.75*(1-ease(p.y,-39,-14)));
     return b
   },0,-1,.97,64);
   const pupil=group(open,'Gaze_'+side,0,6,0);
   oval(pupil,'Pupil_'+side,[0,13,16.1],[29,21,4.5],ink,0,-1,1,44);
   oval(pupil,'Pearl_'+side,[-2,18,20],[17.8,10.85,2.6],'#fffefe',0,-1,.98,40).rotation.z=.15;
   oval(pupil,'Dew_'+side,[1,-37,13.7],[14.7,8,2.8],'#deffff',0,-1,.94,34);
   oval(pupil,'Dust_'+side,[23,3,15.7],[3.9,3.7,2.2],'#fffefe',0,-1,1,22);
   const lid=group(a,'Lid_'+side);
   line(lid,'Smile_'+side,[[-42,-4,7,3],[-24,8,11,6],[0,14,14,7],[25,10,11,6],[43,-2,7,3]],6,ink);
   const brow=group(a,'Brow_'+side);
   line(brow,'Upper_'+side,[[-35,57,3,3.8],[-20,65,7,5.6],[10,68,7,5.8],[33,62,6,4.1]],5,ink);
   line(brow,'BrowMark_'+side,[[-14,86,-1,3.4],[1,88,-1,4],[10,86,-1,2.9]],3,'#c87b86');
   eyes.push({s,open,lid,brow,pupil})
 }
 const lips=group(face,'Mouth',3,-102,chin(3,-102)+5);lips.rotation.x=.55;
 line(lips,'Pout',[[-11,4,0,3.5],[-6,-3,0,4],[1,-3,1,4],[11,-1,0,4]],4,'#b95c72');
 oval(lips,'Lip',[0,-7,0],[5.2,7.4,3.7],'#b95c72',0,-1,.85,28);
 // The fringe is a continuous shell around the skull, with hand placed
 // hanging corners, a curved hairline and a separate left and right lock.
 const edgeCurve=[[-pi,-1.38],[-2.82,-1.30],[-2.48,-1.24],[-2.04,-1.15],[-1.63,-.91],[-1.29,-.77],[-1.01,-.61],[-.866,-.541],[-.695,-.423],[-.50,-.25],[-.36,-.083],[-.318,-.058],[-.286,-.089],[-.18,-.294],[-.07,-.431],[-.016,-.489],[.007,-.473],[.076,-.424],[.146,-.325],[.19,-.213],[.218,-.067],[.237,.033],[.27,-.017],[.338,-.066],[.531,-.225],[.737,-.419],[.99,-.70],[1.258,-.78],[1.66,-.91],[2.04,-1.15],[2.48,-1.24],[2.82,-1.30],[pi,-1.38]];
 function low(a){
   let i=edgeCurve.findIndex(q=>q[0]>a);if(i<0)return edgeCurve.at(-1)[1];
   i=Math.max(1,i);const q=edgeCurve[i-1],b=edgeCurve[i],t=(a-q[0])/(b[0]-q[0]);
   return q[1]+(b[1]-q[1])*t
 }
 const hairPoint=(a,t)=>{
   const b=low(a)*(1-t)+t*(pi/2-.0004),f=cos(b),q=sin(a),r=cos(a),dip=1-0.030*Math.exp(-pow((a-.18)*8,2))*(1-t*.25);
   const centreX=-6+3*sin(3*t)*f;
   return [centreX+262*q*sp(f,.93),79+(207+12*r*f)*sin(b)*(dip+(1-dip)*t*t)+2.48*cos(5*a)*f,6+231*r*sp(f,.91)+16*ease(r,.3,.88)*(1-ease(t,0,.73))]
 };
 const dye=(p,a,t)=>{const k=t>.94?0:cos((a-.01)*tau*7)*.021;
   return mix('#70cdd4','#8ae0df',.27+.731*ease(p.y,-46,247)+k)
 };
 const capGeo=geoGrid(216,45,(x,t)=>hairPoint(x*tau-pi,t));
 const crown=mesh(head,'Seafoam',capGeo,(p,i)=>dye(p,(i%216)/216,Math.floor(i/216)/45),5.6,.34);
 const inner=mesh(head,'Nape',capGeo.clone(),'#5bb5c2',0,.12);inner.material=inner.material.clone();inner.material.side=T.BackSide;
 // Ink and thickness around the lower rim. The back is independently closed.
 oval(head,'Nape_Curl',[0,-6,-50],[220,140,156],p=>mix('#599fb7','#78ced4',ease(p.y,-145,3)),4.9,.18,.77,72);
 const path=[];
 for(let k=0;k<edgeCurve.length-1;k++){
   const a=edgeCurve[k][0],b=edgeCurve[k+1][0],n=Math.max(1,Math.ceil(16*(b-a)));
   for(let j=0;j<n;j++)path.push([...hairPoint(a+(b-a)*j/n,0),Math.abs(a)<1.1?5.7:4.5])
 }
 path.push(path[0]);loft(head,'FringeLine',path,ink,0,-1,12,path.length*3);
 for(const s of [-1,1]){
   const tag=s===1?'L':'R';
   const curve=(src)=>src.map(([x,y,z,w,d])=>[s*x,y,z,w,d??w]);
   const lockDye=(p,x,t)=>mix('#73cfd6',cel,ease(p.y,-87,121));
   loft(head,'Bob_'+tag,curve([[152,200,20,.5],[192,151,39,49,73],[218,76,57,57,92],[218,-5,68,57,90],[200,-74,87,43,66],[182,-107,100,29,43],[164,-126,111,.15]]),lockDye,5.7,.34,48);
   loft(head,'Flick_'+tag,curve([[210,87,51,.2],[235,45,64,21,43],[259,7,64,22,34],[275,-29,65,14,22],[275,-60,65,.04,1]]),cel,4.5,.27,36);
   const stroke=[];
   for(let k=0;k<=10;k++){
     const u=k/10,p=hairPoint(s*(.79-.029*sin(pi*u)),.012+.148*u);
     stroke.push([p[0]*1.003,p[1],p[2]*1.004,1.5+1.8*sin(pi*u)]);
   }
   loft(head,'Curve_'+tag,stroke,'#397c98',0,-1,12);
   const tie=group(head,'Barrette_'+tag,s*242,147,27);tie.rotation.z=s*.063;tie.rotation.y=s*.29;
   oval(tie,'Frame_'+tag,[0,0,0],[37,83,89],pewter,5.5,.69,.325,52);
   oval(tie,'Coral_'+tag,[1,0,1],[13.6,84.2,90.7],'#f78ca4',2.1,.5,.27,50);
   oval(tie,'Stripe_'+tag,[-2,0,1],[6.3,85,92.4],'#ffb4bf',0,.3,.3,44);
   bows.push({s,tie});
   const t=group(seat,'TwinTail_'+tag,s*217,554,-41);
   const tailG=group(t,'Fall_'+tag);
   const part=loft(tailG,'Pigtail_'+tag,curve([[0,3,0,.2],[38,-4,-4,49,63],[65,-61,-10,73,85],[79,-156,-9,83,93],[82,-265,0,85,90],[81,-370,14,82,88],[82,-418,26,95,95],[79,-456,35,114,103],[73,-497,38,126,99],[70,-526,39,111,74],[69,-546,39,75,46],[69,-553,39,.2,2]]),(p,a,t)=>mix('#63bdc9','#88e0de',.41+.58*ease(p.y,-534,-100)+.027*cos(7*a*tau)),5.9,.38,56,60);
   tails.push({s,t,tailG,part});
 }
 // A pair of little glints on the lacquered hair.
 for(const [k,a,t,len] of [[0,-.78,.585,.26],[1,-.43,.596,.09],[2,.75,.45,.119]]){
    const half=[];for(let i=0;i<9;i++){const u=i/8;const p=hairPoint(a+len*u,t+u*.008);
      half.push([p[0]*1.009,p[1]*1.009,p[2]*1.010,1+4.05*sin(pi*u)])}
    loft(head,'Lustre'+k,half,'#b1f4ec',0,-1,12)
 }


 // Sitting with knees slightly apart and toes pointing up. The skirt
 // follows a pleated bell with two piped hems and a dark petticoat.
 const skirt=group(seat,'Pleats',0,60,0);
 oval(skirt,'Petticoat',[0,27,0],[143,20,109],pewter,4,.1,.76,56);
 const frill=(x,t)=>{
  const a=x*tau,r=(1-t),p=sin(13*a+.45*t),w=r*(8*p+2.21*sin(26*a+1)),d=82+82*r+w;
  return [sin(a)*d,4+77*t+5*p*r+9*pow(Math.max(0,cos(a)),4),cos(a)*d*.81]
 };
 const f=mesh(skirt,'Hem',geoGrid(156,30,frill),(p,i)=>{
  const h=Math.floor(i/156);return h>=1&&h<=5?c(edge):mix('#333950',grey,ease(p.y,4,54))
 },2.9,.25);
 for(const s of [-1,1]){
   const tag=s===-1?'R':'L';
   const leg=group(seat,'Toes_'+tag,s*48,35,59);feet.push({s,leg});
   leg.rotation.order='YXZ';
   oval(leg,'Socks_'+tag,[0,4,35],[45,35,80],pewter,4,.33,.72,38);
   oval(leg,'Boot_'+tag,[0,-3,97],[39,33,52],grey,4.6,.38,.57,46);
   oval(leg,'Trim_'+tag,[0,-3,138],[40,34,11],edge,3.1,.22,.58,42);
   oval(leg,'Sole_'+tag,[0,-4,145],[39,33,7],pewter,3,.16,.57,42);
   oval(leg,'Pad_'+tag,[0,-7,151],[27,23,2.55],grey,0,.22,.73,40)
 }
 oval(tummy,'Jacket',[0,114,2],[90,112,68],pearl,4.3,.12,.81,56);
 loft(tummy,'Flare',[[0,21,0,104,78],[0,36,1,101,76],[0,82,2,84,64],[0,151,2,82,56]],p=>p.y<28?c(grey):c(pearl),3.8,.16,56);
 oval(tummy,'Collar',[0,181,2],[86,30,74],grey,4,.3,.68,48);
 loft(tummy,'Tie',[[0,38,82,.02,3],[0,57,82,23,7],[0,96,73,13,6],[0,151,70,9,5],[0,169,69,12,5],[0,172,70,.01,.4]],turq,3.5,.61,32);
 oval(tummy,'Knot',[0,171,66],[16,14,10],edge,3.2,.39,.68,34);
 const hold=group(tummy,'Hug',0,106,43);
 for(const s of [-1,1]){
   const tag=s===-1?'R':'L';
   const fore=group(hold,'Sleeve_'+tag);
   const path=a=>a.map(([x,y,z,r,d])=>[s*x,y,z,r,d??r]);
   loft(fore,'Arms_'+tag,path([[65,58,-40,4],[81,40,-32,23],[95,11,-22,24],[99,-17,4,25],[92,-32,20,.01]]),skin,3.5,.14,34);
   loft(fore,'Mitts_'+tag,path([[98,2,-7,2],[94,-27,19,36],[77,-29,58,43],[57,-10,90,47],[39,9,110,49],[39,12,115,.1]]),(p,x,t)=>mix('#444a64','#5d6379',.19+.7*ease(p.y,-51,39)),4.8,.13,48);
   const cuff=loft(fore,'Binding_'+tag,path([[55,-9,88,46],[52,-5,94,48],[49,-2,99,50],[45,2,105,49],[42,5,109,48]]),(p,x,t)=>mix(pewter,edge,ease(t,0,.26)*(1-ease(t,.65,.76))),2.0,.22,44);
   const mitt=oval(fore,'Paws_'+tag,[s*32+10,14,120],[28,24,24],skin,3.6,.1,.8,36);
   if(s===1){fore.position.set(8,20,-1);mitt.position.set(79,11,116);mitt.rotation.y=.38}
   else {fore.position.set(10,-7,25);mitt.position.set(1,18,119);mitt.rotation.y=-.32}
 }
 const veg=group(hold,'LittleLeek',72,19,151);veg.rotation.z=.706;
 loft(veg,'White',[[0,-55,0,.1],[0,-54,0,18],[0,-48,0,26],[0,-27,0,27],[0,12,0,26],[0,39,0,26],[0,51,0,17],[0,52,0,.1]],p=>mix('#ffffe7','#c4e794',ease(p.y,-1,36)),4.7,.18,40);
 const leafs=[];
 for(const [i,x,h,rot,color] of [[0,-10,77,.222,'#aed47f'],[1,8,86,-.15,'#c1e68c'],[2,19,67,-.42,'#97c776']]){
   const leaf=group(veg,'Sprout'+i,x,19,i===1?4:-2);leaf.rotation.z=rot;leafs.push({leaf,rot});
   loft(leaf,'Leaf_'+i,[[0,-9,0,.02],[0,3,0,14],[0,26,0,17],[1,h-17,0,15],[2,h-6,0,13],[2,h,0,7],[2,h+2,0,.03]],p=>mix('#c3e594',color,ease(p.y,0,63)),3.95,.19,36)
 }
 line(veg,'Blade',[[-7,30,22],[-8,45,21],[-11,62,18]],2.6,'#7d9c51');
 // A little teal piping carries the stage costume colour down to the skirt.
 for(let i=0;i<13;i++){
   const rr=[];
   for(let j=0;j<=12;j++){
     const u=j/12;const [x,y,z]=frill((i+.65-u*.056)/13,u*.81);
     rr.push([x*1.013,y,z*1.013,.36+2.78*(1-u)])
   }
   loft(skirt,'Fold'+i,rr,'#232745',0,-1,10)
 }
 const restT=1.31;
 // q=0 is the first unobscured frame. The chin and paws come together
 // before a short blink, followed by a delayed hair and foot settle.
 function pose(q,still=false){
   const z=still?restT:q;
   const squeeze=(x,a,b,c,d)=>ease(x,a,b)*(1-ease(x,c,d));
   const hug=squeeze(z,.38,.68,.79,1.15),heave=squeeze(z,1.42,1.735,1.768,2.14);
   const hop=still?0:Math.exp(-Math.max(0,z+.16)*6.1)*sin((z+.16)*18.6);
   const inhale=sin(z*4.68-.52),wist=sin(z*3.95+2.5);
   seat.position.y=1+8*Math.max(0,-hop);seat.scale.set(1+.038*hop,1-.053*hop,1+.034*hop);
   tummy.rotation.set(0,.037+.025*sm(z),.009+.017*inhale);
   neck.rotation.order='ZXY';
   neck.rotation.set(.031+.049*hug+.043*heave+.044*hop,-.042+.052*sm(z)+.035*hug,.193+.037*sm(z-.25)-.127*hug-.061*heave+.072*hop);
   neck.position.set(-4+6*sm(z),199+4*inhale-5*hug+7*heave,3+10*hug+3*heave);
   const shut=clamp(squeeze(z,.49,.567,.622,.714)+squeeze(z,1.594,1.65,1.674,1.766));
   for(const {s,open,lid,brow,pupil}of eyes){
     open.visible=shut<.83;lid.visible=!open.visible;
     open.scale.y=1-.908*shut;open.position.y=-5.8*shut;
     brow.position.y=1.5+.8*inhale-4*hug+3*heave-9*shut;
     pupil.position.set(-s*(1.8+2*hug)-1.4*sm(z),6-3.1*hug+2.7*heave,0);
     pupil.scale.setScalar(1+.026*sm(z))
   }
   lips.scale.y=1-.15*hug+.17*heave;
   hold.rotation.set(-.024-.073*hug,.039+.043*sm(z),.019+.067*hug);
   hold.position.set(-3+6*sm(z)-4*hug,100+3*inhale-1*hug-3*heave,42+27*hug);
   veg.rotation.z=.688+.009*hug+.038*sm(z+.064);veg.rotation.x=-.11+.128*hug;
   veg.position.set(65,14,143+4*hug);
   for(const [i,{leaf,rot}]of leafs.entries())leaf.rotation.z=rot+(.031+.012*i)*sin(z*9-.19*i)+.033*hop;
   for(const {s,leg}of feet){
     const lift=squeeze(z,.99+(s+1)*.14,1.16+(s+1)*.14,1.2+(s+1)*.14,1.41+(s+1)*.14);
     leg.rotation.set(-.049-.168*lift+.017*sm(z+.21*s),.483+s*.048,.055+s*(.27+.084*lift));
   }
   head.updateWorldMatrix(true,false);
   for(const [i,{s,t,tailG}] of tails.entries()){
     const tip=v(s*214,154,-32);tip.applyMatrix4(head.matrixWorld);seat.worldToLocal(tip);
     t.position.copy(tip);const sw=.047*sin((z-.10*s)*6.62)+s*.044*hug+.066*hop;
     t.rotation.set(-.035+.027*sin(z*4.9+.1*s),-.033+s*.08+.027*sm(z),-.070*s+.48*sw+.144*neck.rotation.z);
     const d=v(68*s,-553,39).applyEuler(t.rotation);
     tailG.scale.y=clamp((t.position.y-5+d.y+553)/553,.67,1.29);
   }
   function sm(x){return Math.sin(x*4.25+2.47)}
   root.updateMatrixWorld(true)
 }
 pose(restT,true);
 return {root,pose,head,neck,seat,eyes,feet,tails,hold,veg};
}


// Y is measured in units of the visible screen height. All motifs are
// modelled meshes, including the cream cloud lobes and the turning stars.
// The shader on the doll is independent of the user's diagnostic material.
function starStage248(T,renderer,make){
 const V=(...p)=>new T.Vector3(...p),RGB=x=>new T.Color(x),tau=Math.PI*2;
 const {sin,cos,exp,pow}=Math,S=(x,a,b)=>T.MathUtils.smoothstep(x,a,b),clamp=T.MathUtils.clamp;
 const banner=new T.Scene(),room=new T.Scene(),lights=new T.Scene(),cam=new T.OrthographicCamera(-.5,.5,1,0,.01,40);
 cam.position.z=5;
 const doll=make(T);room.add(doll.root);
 const U=value=>({value}),vec3=(...t)=>new T.Vector3(...t);
 const layer=(scene,name,mesh)=>{mesh.name=name;scene.add(mesh);return mesh};
 const makeMesh=(scene,name,g,m)=>layer(scene,name,new T.Mesh(g,m));
 const material=(pars,frag,config={})=>new T.ShaderMaterial({uniforms:pars,
   vertexShader:`varying vec3 N,P;varying vec2 Q;
     void main(){N=normalize(normalMatrix*normal);P=position;Q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 N,P;varying vec2 Q;
   float sat(float x){return clamp(x,0.,1.); }float sq(float x){return x*x;}
   `+frag+'\n#include <colorspace_fragment>\n}',toneMapped:false,...config});
 const uniforms={top248:U(V()),bot248:U(V()),bright:U(1),aspect:U(1),floor248:U(.15),offset248:U(0),length248:U(.344),glow:U(0)};
 const ground=material(uniforms,`
 uniform vec3 top248,bot248;
 uniform float bright,aspect,floor248,offset248,length248,glow;
 float foot(vec2 q,float x,float w,float h){vec2 e=(q-vec2(x,0.))/vec2(w,h);return exp(-dot(e,e));}
 void main(){
    vec3 c=mix(bot248,top248,smoothstep(.03,.98,Q.y));
    vec2 v=(Q-.5)*vec2(1.,.84);
    c=mix(c,vec3(1.,.987,.989),sat(.81-1.84*dot(v,v))*.72*bright);
    c+=.038*exp(-sq((Q.x+.3*Q.y-.61)/.46))*bright;
    vec2 q=vec2((Q.x-.5)*aspect-offset248,Q.y-floor248)/length248;
    float sh=.124*foot(q,0.,.295,.029)+.085*foot(q,0.,.436,.050);
    sh+=.147*foot(q,.061,.108,.012);
    sh+=.182*foot(q,.283,.113,.013)+.182*foot(q,-.283,.107,.013);
    c-=sh*vec3(.82,.71,.49)*(.55+.45*bright);
    float R=length(q-vec2(0.,.301));
    c+=glow*(.74-.39*bright)*exp(-3.1*R*R)*vec3(.2,.169,.074);
    gl_FragColor=vec4(max(vec3(.001),c),1.);`,{depthTest:false,depthWrite:false});
 const back=makeMesh(room,'Hearth',new T.PlaneGeometry(1,1),ground);back.position.set(0,.5,-1.7);back.renderOrder=-100;
 const tones={night:[[.049,.067,.16],[.20,.237,.355],.093],plum:[[.865,.818,.846],[.994,.954,.943],.94],mint:[[.488,.805,.817],[.897,.948,.966],.77],paper:[[.715,.75,.846],[.824,.846,.901],1]};
 // Rounded 5-point star medallion with a honey bevel and a moving highlight.
 function starGeometry(){
   const outline=[],shape=new T.Shape();
   for(let i=0;i<10;i++){
    const a=Math.PI/2+i*tau/10,r=i%2?.525:1;
    outline.push(new T.Vector2(r*cos(a),r*sin(a)))
   }
   for(let i=0;i<10;i++){
    const p=outline[i],sm=i%2?.086:.195,prev=p.clone().lerp(outline[(i+9)%10],sm),next=p.clone().lerp(outline[(i+1)%10],sm);
    if(i)shape.lineTo(prev.x,prev.y);else shape.moveTo(prev.x,prev.y);
    shape.quadraticCurveTo(p.x,p.y,next.x,next.y)
   }
   shape.closePath();
   const g=new T.ExtrudeGeometry(shape,{steps:1,depth:.14,curveSegments:5,bevelSegments:4,bevelThickness:.092,bevelSize:.086});
   g.translate(0,0,-.07);return g
 }
 const starGeo=starGeometry();
 const gold=material({},`void main(){
   vec3 n=normalize(N);float face=smoothstep(.44,.94,abs(n.z));
   float y=smoothstep(-.85,.93,P.y-.19*P.x);
   vec3 c=mix(vec3(1.,.365,.006),vec3(1.,.956,.205),y);
   c=mix(mix(vec3(.87,.185,.018),vec3(1.,.76,.076),smoothstep(-.69,.71,n.y)),c,face);
   vec2 d=(P.xy-vec2(-.18,.32))*vec2(.64,1.26);d.y+=.57*d.x;
   c+=vec3(.50,.46,.747)*(1.-smoothstep(.054,.106,length(d)));
   c+=pow(max(dot(normalize(vec3(-.45,.64,.86)),n),0.),8.)*vec3(.25,.33,.53);
   gl_FragColor=vec4(c,1.);`);
 const glowGeometry=new T.PlaneGeometry(1,1);
 const glowMat=material({},`void main(){vec2 p=(Q-.5)*2.;float soft=exp(-4.8*dot(p,p));
    gl_FragColor=vec4(1.,.596,.06,soft*.335);`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending});
 const star=(scene,name)=>{
   const obj=layer(scene,name,new T.Group()),coin=makeMesh(obj,name+'_Face',starGeo,gold),shine=makeMesh(obj,name+'_Halo',glowGeometry,glowMat);
   shine.scale.set(4.65,4.65,1);shine.position.z=-.41;return {obj,coin,shine}
 };
 const stars=Array.from({length:4},(_,i)=>star(banner,'Spin'+i)),flares=Array.from({length:6},(_,i)=>star(lights,'Honey'+i));
 const streaks=[];
 for(let i=0;i<4;i++){
   const a=new Float32Array(35*3),u=[],f=[];
   for(let j=0;j<35;j++){u.push(j/34,0)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));
   const o=new T.Line(g,new T.LineBasicMaterial({color:0xf0aa36,transparent:true,depthWrite:false}));
   o.frustumCulled=false;layer(banner,'Arc'+i,o);streaks.push(o)
 }
 const glim=new T.Shape();glim.moveTo(0,1);
 glim.bezierCurveTo(.107,.192,.163,.1,.68,0);glim.bezierCurveTo(.163,-.1,.107,-.192,0,-1);
 glim.bezierCurveTo(-.107,-.192,-.163,-.1,-.68,0);glim.bezierCurveTo(-.163,.1,-.107,.192,0,1);
 const geoGlim=new T.ShapeGeometry(glim,6);
 const gleams=Array.from({length:28},(_,i)=>makeMesh(lights,'Glint'+i,geoGlim,new T.MeshBasicMaterial({color:[0xffbd35,0xfff094,0xffffff,0xffc134,0x60dcca][i%5],side:T.DoubleSide,toneMapped:false})));
 // Soap-soft but opaque transition. Three rings split into separate puffs.
 const petal=new T.SphereGeometry(1,36,26);
 const foam=material({},`void main(){
  vec3 n=normalize(N);float y=n.y-.3*n.x;float l=dot(n,normalize(vec3(-.521,.85,.515)));
  float warmth=smoothstep(-.59,.61,l);
  vec3 c=mix(vec3(.568,.567,.846),vec3(1.,.964,.895),warmth);
  c=mix(c,vec3(.436,.832,.929),smoothstep(.10,.78,n.x)*.45*(1.-warmth));
  c+=.024*smoothstep(.25,.86,l);
  c=mix(c,vec3(.564,.404,.771),.543*(1.-smoothstep(.10,.307,n.z))*(1.-warmth*.68));
  c=mix(c,vec3(1.,1.,1.),.7*smoothstep(.82,.99,l));
  gl_FragColor=vec4(c,1.);`);
 const puffs=Array.from({length:43},(_,i)=>makeMesh(lights,'Mallow'+i,petal,foam));
 // A few curls picked out on different lobes of the cloud.
 for(const i of [2,5,8,11,13,17,22]){
  const g=puffs[i],pts=[];
  for(let j=0;j<=42;j++){
    let a=j/42,r=.046+.48*a,theta=1.15+i+a*6.742;
    const x=.08+r*cos(theta),y=.045+r*sin(theta);
    pts.push(V(x,y,Math.sqrt(1-x*x-y*y)+.001))
  }
  const q=new T.TubeGeometry(new T.CatmullRomCurve3(pts),44,.022,7,false);
  makeMesh(g,'Curl'+i,q,new T.MeshBasicMaterial({color:0xfaf3ff,transparent:true,opacity:.773,depthWrite:false}));
 }
 // Behind the curls a vertically elongated centre seals the silhouette at
 // the hand-off, even if the skirt, twin tails or a long prop extend sideways.
 const heart=makeMesh(lights,'Plume',petal,foam);
 const radii=(i)=>.875+.108*sin(2.735*i)+.063*sin(6.77*i);
 const rays=Array.from({length:13},(_,i)=>makeMesh(lights,'Dash'+i,petal,new T.MeshBasicMaterial({color:[0xffbd35,0xffe18d,0xfefbff,0x7ce0df][i%4],toneMapped:false})));
 const alive=(o,r)=>o.visible=r>.00015;
 const set=(o,x,y,z,r,ry=r,rz=r)=>{
    if(!alive(o,r))return;
    o.position.set(x,y,z);o.scale.set(r,ry,rz)
 };
 function orbit(t,pos){
   const on=S(t,0,.157)*(1-S(t,.793,1.027)),speed=t*8.4-.36*t*t;
   const [x,y,r]=pos;
   const point=(a,k=1)=>[x+r*k*cos(a),y+r*k*(.138*cos(a)+.184*sin(a))+.008*sin(t*7.15),.5+r*k*sin(a)];
   for(const [i,{obj,coin,shine}]of stars.entries()){
    const a=speed+i*tau/4+.36,amt=on*r*(.147+.027*sin(a)+.023*sin(t*20.3+i))*(1.34-.27*S(t,.15,.219));
    set(obj,...point(a),amt);
    coin.rotation.set(.247*sin(8*t+i),.29*cos(a*3),.261*sin(6*t+i)-.53*a);
    const arc=streaks[i];arc.visible=amt>.0001;
    if(arc.visible){
     arc.material.opacity=on*.88;
     const p=arc.geometry.attributes.position;
     for(let j=0;j<p.count;j++)p.setXYZ(j,...point(a-.142-j*.021,1+.08*j/(p.count-1)));
     p.needsUpdate=true
    }
   }
 }

 function smoke(t,small){
  const returning=t>2.5,age=t-(returning?10/3:.8),u=age/(returning?.646666667:8/15);
  const show=u>=0&&u<1;
  const h=.499-(returning?.274:.057)*(1-S(u,0,returning?.404:.357))+.057*S(u,.4,1);
  const bridge=S(u,.137,.371)*(1-S(u,.478,.651));
  set(heart,0,h,.018,.352*bridge,.417*bridge,.131*bridge);
  for(const [i,p]of puffs.entries()){
   if(!show){p.visible=false;continue}
   const first=i===0,inside=i<10,middle=i>=10&&i<25;
   const unit=inside?i-1:middle?i-10:i-25;
   const a=(inside?unit/9:middle?unit/15:unit/18)*tau+.15+.302*sin(i*2.76)+.18*u+(returning?.223:0);
   const theta=inside||middle?a-.18*sin(i*2.76):a;
   const lag=.062*(.5+.5*sin(i*3.28+.134));
   const birth=(first?0:inside?.017:middle?.067:.213)+lag,release=(first?.449:inside?.482:middle?.56:.621)+lag;
   const pwr=S(u,birth,first?.311:inside?.34:middle?.354:.54+lag);
   const out=S(u,release,(first?.68:inside?.805:middle?.91:1.)-lag);
   const base=first?.244:inside?.185:middle?.136:.053;
   const size=base*pwr*(1.-out)*(first?1:radii(i));
   const group=first?0:inside?.176:middle?.313:.443;
   const spread=group*(.31+.69*pwr)+out*(first?0:inside?.373:middle?.18:.091);
   const tr=theta+.13*out;
   const x=spread*cos(tr)*.884,y=h+spread*sin(tr)*1.051+.061*out*out;
   set(p,x,y,(first?.22:inside?.359:middle?.351:.34)+.056*cos(i*5.56+1.42),size,size*(first?1.235:1.083),size*.88);
  }
  const wind=S(u,.224,.96);
  for(const [i,p]of rays.entries()){
    const a=i/13*tau+.113+(returning?.54:0),w=S(u,.20,.35)*(1-S(u,.377,.88));
    const offset=(.198+.356*wind)*(.96+.11*sin(25.78*i));
    set(p,.84*offset*cos(a),h+offset*sin(a),.915,w*(.0036+.0011*sin(i)),w*(.028+.015*cos(i*11)),.003);
    p.rotation.z=a-Math.PI/2
  }
  for(const [i,{obj,coin}]of flares.entries()){
    const a=i/6*tau+.284+.45*wind;
    const f=S(u,.227,.477)*(1-S(u,.672,1.234));
    const off=(.128+.283*wind+.04*sin(4*i));
    set(obj,.91*off*cos(a),h+.836*off*sin(a)+.06*wind,1,.021*f*(1+.27*cos(2*i)));
    coin.rotation.set(.12*cos(a),.292*sin(4*u+i),a+u*4.2)
  }
  for(const [i,o]of gleams.entries()){
    const a=i*2.3999+.239*wind,rate=.185+.218*(i%3);
    const sparkling=S(u,.22,.54+rate*.19)*(1-S(u,.74+rate*.12,1.125+rate*.384));
    let r=.019*pow(.59+.41*cos(8*u+i),1.07)*sparkling;
    const off=.1+.43*wind*(.89+.18*sin(i+1.3));
    let x=.852*off*cos(a),y=h+.87*off*sin(a)+wind*wind*.047;
    o.rotation.z=.16*wind+.42*sin(a);
    if(t<.974){
      const a=i*2.39994+t*.57;
      r=.012*S(t,.081,.29)*(1-S(t,.72,.953))*pow(.5+.5*sin(t*19.5+i),3.2);
      x=orbitLoc[0]+orbitLoc[2]*1.15*cos(a);
      y=orbitLoc[1]+orbitLoc[2]*(.32*sin(a)+.19*cos(3.3*a));
    }else if(t>1.59&&t<10/3+.123){
      const q=t-4/3;
      const tick=(q-.389-.093*i)%1.29;
      r=tick>0&&i<8?.010*S(tick,0,.164)*(1-S(tick,.18,.479))*(1-S(q,1.71,1.984)):0;
      x=groundX+dollSize*((i%2?1:-1)*(.452+.079*cos(i*2.84))+.024*sin(q*4.3+i));
      y=groundY+dollSize*(.431+.257*cos(i*1.74)+.082*tick)
    }
    set(o,x,y,1.05,r,r,.001)
  }
 }
 let orbitLoc=[0,.88,.156],dollSize=.349,groundY=.14,groundX=0;
 function sample(t,aspect,pos,angle=0,span=2.0,floor=[0,.14],knee=.490){
   const mini=t>=31/30&&t<3.6,q=t-4/3;
   const fall=Math.max(0,Math.min(1,1-S(q,-.242,-.015)));
   // The sitting figure is 696 mm high in model units. Use the measured ground-to-knee
   // length and the unmodified world scale. Only translate down to the floor at the reveal.
   dollSize=knee/.696/span;
   groundX=floor[0];groundY=floor[1]+(.291*fall*fall)/span;
   lights.position.set(0,0,0);lights.scale.setScalar(1);
   doll.root.visible=mini;
   if(mini){
    doll.root.rotation.y=angle+.025+.058*sin(q*3.2+.74)+.134*fall;
    doll.root.position.set(groundX+.039*dollSize,groundY,0);doll.root.scale.setScalar(.001*dollSize);doll.pose(q)
   }
   orbitLoc=pos;
   orbit(t,pos);smoke(t,mini);
   if(t>.8&&(t<1.61||t>3.33)){
    const scale=2./span;
    lights.position.set(groundX,floor[1]-.11*scale,0);lights.scale.set(scale,scale,1);
    if(t<.974)for(const o of gleams){o.position.x=(o.position.x-groundX)/scale;o.position.y=(o.position.y-lights.position.y)/scale}
   }
   return mini
 }
 function draw(t,camera,avatar,tone,alpha,original){
   const size=renderer.getDrawingBufferSize(new T.Vector2());
   const aspect=size.x/size.y;
   const save=renderer.autoClear;
   cam.left=-aspect*.5;cam.right=-cam.left;cam.updateProjectionMatrix();
   const zenith=avatar.humanoid.getRawBoneNode('head').localToWorld(V(0,.057,.022));
   const snap=camera.position.clone(),zoom=camera.zoom;
   const originalSpan=(camera.top-camera.bottom)/zoom;
   const anchor=V(0,0,0).project(camera),off=anchor.y<-.886||anchor.y>.18||Math.abs(anchor.x)>.38;
   const smoothing=S(t,0,.299)*(1-S(t,3.91,4.4));
   const widen=S(t,.603,.959)*(1-S(t,3.614,4.139));
   const fit=Math.max(1.897,1.264/aspect);
   const span=originalSpan+Math.max(0,fit-originalSpan)*widen;
   camera.zoom=(camera.top-camera.bottom)/span;
   camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
   const focus=V(0,.774,0).project(camera);
   const y=zenith.clone().project(camera).y;
   const adjust=Math.max(0,.5*y+Math.min(.138,.235/span)-.438);
   
   const dy=adjust*smoothing*(1-widen)+(off?widen*(focus.y*.5-.024):0);
   const dx=off?widen*focus.x*aspect*.5:0;
   camera.position.add(V(dx*span,dy*span,0).applyQuaternion(camera.quaternion));camera.updateMatrixWorld(true);
   const uv=zenith.clone().project(camera),radius=clamp(.319/span,.124,Math.min(.276,aspect*.351));
   const pos=[uv.x*aspect*.5,Math.min(.978-radius*.476,uv.y*.5+.50+clamp(.214/span,.071,.151)),radius];
   const at=V(0,0,0).project(camera);
   const knee=T.MathUtils.clamp((avatar.humanoid.getRawBoneNode('rightLowerLeg').getWorldPosition(V()).y+avatar.humanoid.getRawBoneNode('leftLowerLeg').getWorldPosition(V()).y)*.5,.484,.498);
   const mini=sample(t,aspect,pos,0,span,[at.x*aspect*.5,.5+.5*at.y],knee);
   try{
     if(!mini)original();
     else{
       const [a,b,f]=tones[tone]||tones.plum;
       uniforms.top248.value.fromArray(a);uniforms.bot248.value.fromArray(b);uniforms.bright.value=f;
       uniforms.aspect.value=aspect;uniforms.offset248.value=groundX;uniforms.floor248.value=groundY;uniforms.length248.value=dollSize;
       uniforms.glow.value=.3+.6*S(t,1.,1.333)*(1-S(t,1.33,1.96));
       back.scale.x=aspect;back.visible=!alpha;
       renderer.autoClear=true;renderer.setRenderTarget(null);renderer.setClearColor(0,0);renderer.render(room,cam)
     }
     renderer.autoClear=false;
     renderer.clearDepth();
     if(t<1.032)renderer.render(banner,cam);
     renderer.clearDepth();renderer.render(lights,cam)
   }finally{
     renderer.autoClear=save;
     camera.position.copy(snap);camera.zoom=zoom;camera.updateProjectionMatrix();camera.updateMatrixWorld(true)
   }
 }
 return {doll,draw,sample,room,banner,lights,starGeo,geoGlim,puffs,stars,streaks,flares,gleams,rays,heart}
}

let layer248;
function getStage248(){
 if(!layer248)layer248=starStage248(T,env.renderer,buildDoll248);
 return layer248
}
function draw(alpha=false,saving=false){
 if(!env||!avatar||!paint)return;
 if(touch?.key!=='pico')return drawBase248(alpha,saving);
 const fx=getStage248();
 fx.draw(touch.time,env.camera,avatar,state.tone,alpha,()=>drawBase248(alpha,saving));
 dirty=false
}

function drawBase248(alpha=false,saving=false){
 if(!env||!avatar||!paint)return;
 paint.uniforms.look246.value=state.lit==='ink'?1:state.lit==='pearl'?2:0;
 const cel=art246(),a=rad*state.angle,key=[Math.sin(a),.623,Math.cos(a)];
 env.scene.overrideMaterial=state.lit==='clay'?clay:state.lit==='normal'?normal:null;
 if(cel){
   const screen=env.renderer.getDrawingBufferSize(new T.Vector2());
   let ratio=Math.min(saving?1.32:state.hq?2.02:1.47,Math.sqrt(7400000/(screen.x*screen.y)));
   paint.render({flowMatch:state.hair===0,lustre:level(),tone:state.tone,key,scale:Math.max(.83,ratio),alpha});
 }else{
   env.key.position.fromArray(key).applyQuaternion(env.camera.quaternion).multiplyScalar(4.5);
   env.scene.background=alpha?null:new T.Color({night:0x30354c,mint:0xb5ebe9,paper:0xe8ecf7,plum:0xf3eaec}[state.tone]);
   env.renderer.setClearColor(0,0);paint.inspect246(studyRender)
 }
 accents241();dirty=false;
}
function release(){
 touch?.stop(true);
 if(!avatar)return;
 mixer?.stopAllAction();mixer?.uncacheRoot(avatar.scene);
 paint?.enable(avatar.scene,false);paint?.dispose();paint=null;
 env.scene.remove(avatar.scene);
 let used=new Set();
 const del=o=>{if(o&&!used.has(o)){used.add(o);o.dispose?.()}};
 avatar.scene.traverse(n=>{
   del(n.geometry);del(n.skeleton);
   if(!n.material)return;
   for(const m of [].concat(n.material)){for(let k in m)if(m[k]?.isTexture){const tex=m[k];if(!used.has(tex))tex.image?.close?.();del(tex)}del(m)}
 });
 const lastSet=vTables.get(avatar);if(lastSet?.top){del(lastSet.top.old);del(lastSet.top.fresh)}vTables.delete(avatar);env.renderer.renderLists.dispose();
 avatar=null;mixer=null;actor=null;clip=null;expressionState.clear()
}
function advance(dt,hold=false,wall=dt,deferFabric=false){
 if(!avatar)return;
 if(!hold&&dt>0&&state.play&&inEntry242()&&actor&&actor.time>=clip.duration-1e-5)afterEntry242();
 undoSilk248();freeGaze248();filmCarry247.restore(avatar);pre241(avatar);const dressed240=!!(touch?.active&&baseIdle);if(!dressed240)clearDressedPose();touch?.restorePose();
 const face=avatar.expressionManager;
 if(expressionState.size){
   for(const [expr,w] of expressionState)expr.weight=w;
   expressionState.clear();
 }
 const moving240=!!(state.play&&touch?.additive&&['walk','run','stride'].includes(state.take));
 if(mixer){
   mixer.update(hold||touch?.active&&!moving240?0:dt*(moving240?state.speed:1));
   if(state.play&&!state.loop&&actor?.time>=clip.duration-1e-5){state.play=false;drawControls()}
 }
 if(state.face!=='auto'&&!touch?.active){
  for(const expr of face.expressions){expressionState.set(expr,expr.weight);expr.weight=0}
  if(state.face==='mixed'){
   for(const [r,[k,w]] of Object.entries(state.blend))if(k!=='clear')face.setValue(localKey(r,k),state.weight*w);
  }else if(state.face!=='clear'&&!book241().faces.keys.includes(state.face))face.setValue(state.face,state.weight)
 }
 renderStudyFace(face);attention240(face,dt,hold,moving240);if(moving240)touch.rebase();
 touch?.step(dt);if(dressed240&&!touch?.active)clearDressedPose();saveDressedPose();setFestivalPose();stance239();carry245();followLook240();lookCamera248(wall);
 let physics=avatar.springBoneManager;
 if(!state.springs)avatar.springBoneManager=null;
 const field=before239(avatar,wall);
 if(state.springs&&(turn?.active||field.timer>0))turn.body(wall,()=>stepAir240(avatar,dt));
 else stepAir240(avatar,dt);
 if(!state.springs)avatar.springBoneManager=physics;
 advance239(avatar,wall);
 correctShoulders(avatar,wall,state.springs,controls.getAzimuthalAngle(),deferFabric);hingePose239(avatar);festivalMotion(avatar,wall,deferFabric);cafePhysics(avatar,wall);teaHair239(avatar,wall,deferFabric);finishEmotion241(avatar);eyes242(avatar,book241().starGaze);perk242(avatar,dt,wall,hold);equipMic242(avatar);swing246(avatar,wall);filmCarry247.apply(avatar,state.take,actor?.time||0,state.springs,cut245()===4);if(!deferFabric)shapeSilk248();
 dirty=true
}
function springReset(count=0){
 if(avatar)filmCarry247.restore(avatar);
 settle246(avatar);
 clearKit242(avatar);
 reset239(avatar);turn?.reset(controls.getAzimuthalAngle());zeroTurn(avatar,controls.getAzimuthalAngle(),controls.target);
 avatar.humanoid.update();avatar.scene.updateMatrixWorld(true);
 avatar.springBoneManager?.reset();
 advance(0);
 if(state.springs&&count){clearKit242(avatar);for(let i=0;i<count;i++)stepAir240(avatar,1/60);perk242(avatar,0,0,true)}
 dressing(avatar,0,state.springs,controls.getAzimuthalAngle());festivalMotion(avatar);
 dirty=true
}
function looping(){
 if(!actor)return;
 const repeat=state.loop&&!inEntry242();
 actor.setLoop(repeat?T.LoopRepeat:T.LoopOnce,repeat?Infinity:1);
 actor.clampWhenFinished=!repeat;
 if(actor.paused&&actor.time>=clip.duration-.0001&&state.play)actor.reset().play();
}
function skipTo(t,settle=true){
 touch?.stop(true);
 if(!actor)return;
 actor.reset().play();
 if(settle&&state.springs){
  let n=Math.min(24,Math.floor(Math.max(0,t)*60));
  actor.time=Math.max(0,t-n/60);time240=actor.time;advance(0);springReset(8);
  for(let i=0;i<n;i++)advance(1/60,false,1/60,i+1<n);
 }else{
  actor.time=t;time240=t;advance(0);springReset()
 }
 updatePosition()
}
async function take(id,at=0,play=true,ready=null){
 const ticket=++requested239;
 touch?.stop(true);
 let next=ready;
 if(!poses[id]&&!next){
    if(id==='custom')next=await imported(custom.name,custom.bytes,avatar);
    else next=await preparedAction(id,avatar);
 }
 if(ticket!==requested239)return;
 if(id==="idle")cachedIdle239=next;
 clearDressedPose();mixer?.stopAllAction();mixer?.uncacheRoot(avatar.scene);
 avatar.expressionManager.resetValues();avatar.humanoid.resetNormalizedPose();expressionState.clear();
 state.take=id;state.play=!!next&&play;
 actor=null;mixer=null;clip=next;
 if(clip){
   mixer=new T.AnimationMixer(avatar.scene);actor=mixer.clipAction(clip);
   looping();actor.play();skipTo(Math.min(Math.max(0,at),clip.duration-.0001));
   if(at<.08)springReset(29)
 }else{if(id==='rest')pose241(avatar);else repose(avatar,id);springReset(33)}
 drawControls();last=performance.now()
}
function pause(){
 if(!clip)return;
 state.play=!state.play;
 if(state.play&&actor.time>=clip.duration-1e-4)skipTo(0);
 last=performance.now();drawControls()
}
async function switchHair(n,reset=false){
 if(busy||!reset&&avatar&&state.hair===n)return;
 if(avatar){
     clearDressedPose();state.hair=n;
     if(reset){
        paint.cheeks(null);wardrobe(true);await take('idle',0,true);focus('full')
     }else{wardrobe(true);advance(0)}
     drawControls();draw();last=performance.now();return
   }
   setBusy(true,'准备衣装和发型…');
 const time=reset?2.8:actor?.time||0;
 try{
   const fresh=await getAvatar(first246());
   for(const j of [1,0,2])await mountSections(fresh,j);await equipInari(fresh,1);for(const j of [0,2])await attachTurntable(fresh,j);await updateFoundation(fresh);await mountFit(fresh);mapSections(avatar,"base");release();avatar=fresh;state.hair=n;mapSections(avatar,revision);flowBinding.delete(avatar);turn=turnResponse(avatar);
   env.scene.add(avatar.scene);
   dressNeko242(avatar,book241().fur);createMic242(avatar,book241().mic);install246(avatar);installCuffs242(avatar);await preload242(avatar);wardrobe();mountLighting();await take(state.take,time,state.play);
   if(reset)focus('full');releaseInitialPayload();
   drawControls();draw();
 }catch(e){
   console.error(e);
   if(!avatar)throw e;
   say('切换失败，'+e.message);
 }finally{setBusy(false)}
}
function focus(mode){
 state.view=mode;state.spin=false;controls.autoRotate=false;
 const w=main.clientWidth,h=main.clientHeight,clean=document.body.classList.contains('clean');
 const foot=clean?.03:Math.min((innerWidth<766?65:112)/h,.22);
 const head=clean?.028:Math.min((innerWidth<766?49:29)/h,.13);
 let view={x:0,y:.793,z:0,yaw:0,span:1.69/(1-foot-head)};
 if(mode==='full'&&state.outfit==='inari'&&['idle','festival'].includes(state.take))view.pitch=4.25;const inspect=false;
 if(mode==='story240'){const portrait=state.take==='notice';view.span=(portrait?.437:.869)/(1-head-foot);view.y=portrait?1.39:1.185;view.z=.055;}
 if(mode==='full'&&(state.take==='tiles'||touch?.key==='tiles')){view.span=1.86/(1-foot-head);view.y=.845;view.x=-.021}
 if(mode==='cat243'){view.y=1.206;view.z=-.14;view.pitch=5.;view.yaw=141;view.span=1.033/(1-foot-head)}
 const bound=mode==='cat243'?.85:mode==='story240'?(state.take==='notice'?.408:.99):studyAngles[mode]?studyAngles[mode][5]:inspect?.30:mode==='face'?.47:mode==='bust'?.71:(state.take==='T'||state.take==='tiles'||touch?.key==='tiles'?1.64:1.27);
 view.span=Math.max(view.span,bound*h/w);
 view.y-=view.span*(foot-head)*.5;
 env.camera.zoom=1;
 env.view({...view,width:w,height:h});
 controls.target.set(view.x,view.y,view.z);
 controls.update();reset239(avatar);turn?.reset(controls.getAzimuthalAngle());zeroTurn(avatar,controls.getAzimuthalAngle(),controls.target);drawControls()
}
function resize(){
 let w=main.clientWidth,h=main.clientHeight;
 if(!w||!h)return;
 let r=Math.min(devicePixelRatio||1,1.75,Math.sqrt((state.hq?2950000:2020000)/(w*h)));
 env.renderer.setSize(Math.round(w*r),Math.round(h*r),false);
 if(state.view&&!state.spin)focus(state.view);
 else{
  const c=env.camera;c.left=-c.top*w/h;c.right=-c.left;c.updateProjectionMatrix();
 }
 dirty=true
}
function tick(ts){
 requestAnimationFrame(tick);
 let raw=Math.max(0,(ts-last)/1000);last=ts;
 if(busy||!avatar||document.hidden)return;
 let dt=concertDelta245(Math.min(raw,touch?.key==='pico'?.4:.15));
 if(controls.update(dt)||state.spin)dirty=true;
 const airMoving239=input239(avatar,controls.getAzimuthalAngle(),controls.target,dt,state.springs&&!seeking);
 const clothMoving=rollCloth(avatar,controls.getAzimuthalAngle(),controls.target,dt,(state.outfit==='shrine'||state.outfit==='inari'||(state.Ume&&state.hair===0))&&state.springs&&!seeking);
 const moving=turn?.orbit(controls.getAzimuthalAngle(),dt,state.springs&&!seeking)||clothMoving||airMoving239||(state.springs&&bowMoving(avatar));
 if(touch?.updating&&!seeking){
  let n=Math.max(1,Math.ceil(dt*60-1e-5));for(let i=0;i<n;i++)advance(dt/n,!state.play,dt/n,i+1<n);
  updatePosition()
 }else if(state.play&&actor&&!seeking){
  let amount=dt*state.speed;
  const count=Math.max(1,Math.ceil(Math.max(amount,dt)*60-1e-5));
  for(let i=0;i<count;i++)advance(amount/count,false,dt/count,i+1<count);
  updatePosition()
 }else if((moving||dirty&&idleGaze248())&&!seeking){
  const count=Math.max(1,Math.ceil(dt*60-1e-5));
  for(let i=0;i<count;i++)advance(dt/count,true,dt/count,i+1<count)
 }
 observe245();if(dirty)draw()
}
async function savePNG(){
 const ren=env.renderer,s=ren.getSize(new T.Vector2()),side=2400/Math.max(s.x,s.y);
 try{
  ren.setSize(Math.round(s.x*side),Math.round(s.y*side),false);
  draw(state.alpha,true);
  const image=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(!image)throw Error('浏览器无法创建 PNG');
  const a=document.createElement('a');
  a.download='Miku_'+cuts[state.hair]+'_'+state.take+'_'+state.lit+'.png';a.href=URL.createObjectURL(image);a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  say(state.alpha?'透明 PNG 已导出':'PNG 已导出')
 }finally{
  ren.setSize(s.x,s.y,false);last=performance.now();draw()
 }
}


function nav(tab){
 for(const b of $$('[data-tab]'))b.classList.toggle('current',b.dataset.tab===tab);
 for(const a of $$('article'))a.hidden=a.id!=='tab-'+tab;
 $('.tabs').scrollTop=0
}
function clean(){
 document.body.classList.toggle('clean');
 if(document.body.classList.contains('clean'))document.body.classList.remove('open');
 resize()
}
async function click(e){
 let b=e.target.closest('button');
 if(!b||busy||b.disabled)return;
 const d=b.dataset,id=b.id;
 if(id==='openSwitch242')return setEntry242();if(id==='replay242')return startEntry242(true);if(d.tab)return nav(d.tab);
 if(d.set245)return changeSet(d.set245,false,true);
 if(d.slot)return selectPart245(d.slot);
 if(id==='neko')return neko245();
 if(id==='loose'||id==='umeTwin'||id==='umeBob')return selectCut245(({loose:3,umeTwin:4,umeBob:5})[id]);
 if(d.hair!==undefined)return selectCut245(+d.hair);
 if(d.tint245||id==='undoDye245')return;
 if(id==='homeView')return focus('full');
 if(b.closest('#tab-touch'))return;
 if(d.face||d.take||d.hair||d.slot||['dress','practice','shrine','inari','cafe'].includes(id))touch.stop();
 if(d.hair){state.weave=false;state.bare=false;state.loose=false;if(state.hair===Number(d.hair)){wardrobe();advance(0);drawControls();draw();return}return switchHair(Number(d.hair))}
 if(d.take)return takeFromShelf(d.take);
 if(d.face){state.face=d.face;advance(0)}
 if(id==='plainCheek'||id==='cheekInk'){
   state.cheekInk=id==='cheekInk';
   paint.cheeks(state.cheekInk?null:$('#quietRose'));
 }
 if(d.lit)return change246(d.lit);
 if(d.tone)state.tone=d.tone;
 if(['shrine','practice','dress','inari','cafe'].includes(id))return changeSet(id);
 if(id==='import')return $('#file')?.click();
 if(id==='snap')return savePNG();
 if(id==='play')return pause();
 if(id==='clean'||id==='return')return clean();
 if(id==='drawer'){
  const open=document.body.classList.toggle('open');
  b.textContent=open?'收起':'试装';b.setAttribute('aria-expanded',open)
 }
 if(id==='reset'){
   touch.stop(true);say('');
   const before=state.hair;state=defaults();applySet245('cafe');store246('cel');dye245('');formerLight=null;studyKey='left';nav('style');
   if(before!==state.hair)return switchHair(state.hair,true);
   wardrobe();paint.enable(avatar.scene,true);paint.cheeks(null);await take('idle',0,true);focus('full')
 }
 if(['alpha','hq','loop','springs'].includes(id)){
   state[id]=!state[id];
   if(id==='springs')springReset(40);
   if(id==='loop')looping();
   if(id==='hq')resize()
 }
 drawControls()
}
async function addFile(file){
 if(!file||busy)return;
 setBusy(true,'正在将动作映射到角色骨骼…');
 try{
  const bytes=await file.arrayBuffer();
  const source=await imported(file.name,bytes,avatar);
  if(!(source.duration>0)||!source.tracks.length)throw Error('动作没有可用的轨道');
  const next={name:file.name,bytes};
  await take('custom',0,true,source);
  custom=next;
  $('#custom').innerHTML='<button data-take="custom" class="row">'+svg('motion')+'<strong></strong><i>'+clip.duration.toFixed(1)+' s</i></button>';
  $('#custom strong').textContent=file.name;
  $('#custom button').title=file.name;
  drawControls();nav('motion');
  say('已载入 '+file.name+' · '+clip.tracks.length+' 条轨道')
 }catch(e){say('未能载入，'+e.message,6500)}
 finally{if($('#file'))$('#file').value='';setBusy(false)}
}
function fail(e){console.error(e);say(e.message||'操作未完成，请重试')}
function bind(){
 touch=interactions({canvas,env,read:k=>read(k==='sing'?'angel245':variant240(k)),ward:live241,story:story241,hitMic:micHit245,resetMic:resetMic245,stopSound:finishConcert245,concert:()=>{if(state.view==="full")focus("full")},prepare:id=>fit241(id,true),sync:drawControls,get:()=>!busy&&!seeking&&avatar,say,refresh:()=>advance(0)});
 controls=new OrbitControls(env.camera,canvas);
 controls.enableDamping=true;controls.dampingFactor=.17;controls.minZoom=.33;controls.maxZoom=24;
 controls.minPolarAngle=.035;controls.maxPolarAngle=Math.PI-.035;controls.autoRotateSpeed=1.03;
 controls.zoomToCursor=true;controls.screenSpacePanning=true;
 controls.addEventListener('change',()=>{dirty=true});
 controls.addEventListener('start',()=>{state.view='';state.spin=controls.autoRotate=false;drawControls()});
 document.addEventListener('click',e=>click(e).catch(fail));
 document.addEventListener('keydown',e=>{
  if(busy||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.code==='Space'&&!['SELECT','BUTTON','INPUT'].includes(e.target.tagName)){e.preventDefault();pause()}
  if(e.code==='KeyV'&&!['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return selectPart245('fan');if(e.code==='KeyH'||(e.code==='Escape'&&document.body.classList.contains('clean')))clean()
 });
 canvas.addEventListener('dblclick',()=>{if(!touch.active&&!touch.headTaps)focus('full')});
 $('#seek').addEventListener('input',e=>{
  if(!clip)return;
  seeking=true;const at=Number(e.target.value);range(e.target,at);
  skipTo(at*(clip.duration-.0001),false);
 });
 const finish=()=>{if(seeking){seeking=false;skipTo(actor.time);last=performance.now()}};
 $('#seek').addEventListener('change',finish);
 $('#seek').addEventListener('pointercancel',finish);
 $('#seek').addEventListener('blur',finish);
 $('#weight').addEventListener('input',e=>{state.weight=Number(e.target.value);advance(0);drawControls()});
 $('#azimuth').addEventListener('input',e=>{state.angle=Number(e.target.value);if(fixedKey())studyKey='follow';drawControls()});
 $('#speed').addEventListener('change',e=>{state.speed=Number(e.target.value);drawControls()});
 $('#file')?.addEventListener('change',e=>addFile(e.target.files?.[0]));
 document.body.addEventListener('dragover',e=>e.preventDefault());
 document.body.addEventListener('drop',e=>{e.preventDefault();const files=[...e.dataTransfer.files];
  if(files.length&&files.every(f=>/\.(wav|mp3|m4a|ogg|flac|aac)$/i.test(f.name))){nav('touch');touch.importLines(files).catch(fail)}else addFile(files[0])});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)touch.stop();last=performance.now()});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();setBusy(true,'显卡上下文丢失，请刷新页面后重试。')});
 new ResizeObserver(resize).observe(main)
}
async function start(){
 state.play=true;if(location.hash==='#neko'){Object.assign(state,{outfit:'practice',Ears:true,Tail:true,Bands:false,Audio:false,fox:false,Ume:false,loose:true,hair:1})}if(location.hash==='#shrine'){state.play=true;document.title='初音未来 · 朱绳红梅 · 五套衣装'}if(location.hash==='#inari'){state.play=true;document.title='初音未来 · 稻荷铃祭 · 五套衣装'}setup245();setupUI();startShelf();bindConcert245();setBusy(true,'正在装配人物与服装…');
 env=studio(canvas,main.clientWidth,main.clientHeight);
 bind();
 await Promise.all([unpack(),$('#quietRose').decode()]);
 busy=false;await switchHair(state.hair,true);
 if(!avatar)throw Error('角色文件载入失败');
 resize();if(location.hash==='#neko'){focus('cat243');draw()}requestAnimationFrame(tick)
}
// The research pass borrows R233's existing regional expressions.
// Save the evaluated action before overriding anything. In particular the
// AnimationMixer may skip a channel which is constant across adjacent frames.
let look={light:2,eyes:2,base:false};
const inStudy=()=>state.face==='auto' && ['idle','festival','A'].includes(state.take);
const level=()=>look.base||!look.light?0:1;
function renderStudyFace(face){
 if(!inStudy() || !look.eyes || look.base)return;
 const idle=state.take==='idle',a=(actor?.time||0)*Math.PI/3;
 const blink=face.getValue('blink')||0,side=face.getValue('lookRight')||0;
 const u=idle?.5+.5*Math.cos(a+.34):.52;
 const open=1-Math.min(1,blink*1.15);
 const set=(key,value)=>{
   const x=face.getExpression(key);if(!x)return;
   if(!expressionState.has(x))expressionState.set(x,x.weight);
   x.weight=value;
 };
 set('smile',0);
 // Slight rotation of each brow, without contracting the eyelid.
 set('browsPout',.265+.018*u);
 set('browUp',.232+.029*u);
 set('eyesCheer',.105*open);
 set('eyesSurprised',(.236+.045*u)*open);
 set('lookUp',.067*open);
 set('lookRight',side*.32*open);
 set('mouthSmile',.772+.182*u);
}

// Keep the exact B version on the same skeleton. The four additional
// locks move with the original hair joints. The two fitted states remain
// controlled by the wardrobe and the original headset switch.
const flowLibrary=edition.flow;
const flowBinding=new WeakMap();
let revision='current',reveal=false;
function addSections(v,idx){
 const raw=once246(flowLibrary.sections,cuts[idx]);
 const bytes=new Uint8Array(raw);
 const block=bytes.buffer;
 const size=new DataView(block).getUint32(0,true);
 const spec=JSON.parse(new TextDecoder().decode(new Uint8Array(block,4,size)));
 const attr=(a,n)=>new T.BufferAttribute(new ({f:Float32Array,i:Uint16Array})[a[0]](block,4+size+a[1],a[2]),n);
 for(const m of spec){
   const proto=v.scene.getObjectByName(idx===1?m.link:'Wardrobe'+cuts[idx]+'_'+m.link);
   if(!proto?.isSkinnedMesh)throw Error('找不到发束 '+m.link);
   const obj=proto.clone(false);
   obj.name='Section'+idx+'_'+m.name;obj.userData.flowSide='current';obj.userData.styleId=idx;
   const g=obj.geometry=new T.BufferGeometry();
   g.setIndex(attr(m.I,1));
   for(const [channel,key,n] of [['position','P',3],['normal','N',3],['uv','UV',2],['skinIndex','J',4],['skinWeight','W',4]])g.setAttribute(channel,attr(m[key],n));
   const packedBoneTable=flowLibrary.slotMaps[cuts[idx]];
   const source=g.attributes.skinIndex.array;
   for(let a=0;a<source.length;a++){const v=packedBoneTable[source[a]];if(v==null)throw Error('缺少发型骨骼 '+idx+' '+source[a]);source[a]=v}
   g.attributes.skinIndex.needsUpdate=true;
   if(m.D){
     g.morphTargetsRelative=true;
     for(const [channel,key] of [['position','D'],['normal','DN']]){
       const a=attr(m[key],3);a.name='HeadsetOff';g.morphAttributes[channel]=[a]
     }
     obj.updateMorphTargets()
   }
   if(m.replace){
     if(m.replace!==m.link)throw Error('对照发束不匹配');
     proto.userData.flowSide='original'
   }
   proto.parent.add(obj)
 }
}
async function mountSections(v,idx){
 const bound=new Map();
 v.scene.traverse(o=>{
    if(o.userData.module!=='Hair'||o.userData.styleId!==idx||o.userData.flowSide==='current')return;
    for(const mat of [].concat(o.material||[])){
       const k=mat.name?.replace(/^Hair\./,'');
       const tag=['Frame','Folio'].includes(k)?k+'_'+cuts[idx]:k;
       if(!Object.hasOwn(flowLibrary.original,tag))continue;
       if(!mat.map)throw Error('缺少底色 '+tag);
       bound.set(mat.map,{tag,base:mat.map.image})
    }
 });
 if(new Set([...bound.values()].map(x=>x.tag)).size!==(idx?2:5))throw Error('发色图谱不完整');
 await Promise.all([...bound.values()].map(async x=>{
   const image=async data=>maps246(await photo(data));
   x.original=Object.hasOwn(flowLibrary.current,x.tag)?null:await image(flowLibrary.original[x.tag]);
   x.current=Object.hasOwn(flowLibrary.current,x.tag)?await image(flowLibrary.current[x.tag]):x.original
 }));
 const existing=flowBinding.get(v)||new Map();for(const [tex,entry]of bound)existing.set(tex,entry);flowBinding.set(v,existing);
 addSections(v,idx);
}
function mapSections(v,kind){
 const bound=flowBinding.get(v);if(!bound)return;
 for(const [tex,x] of bound){
  if(tex.image!==x[kind]){tex.image=x[kind];tex.needsUpdate=true}
 }
 dirty=true
}
function flowVisible(o,k){
 if(o.userData.flowSide&&o.userData.flowSide!==revision)return false;
 if(reveal&&state.hair===0){
    if(['Ume','Bands','Audio','Ears'].includes(k))return false;
    if(k==='Hair'&&(o.userData.cutPart||o.name).startsWith('Twin_Ribbon_'))return false;
 }
 return true
}

let commonFitPromise;
// Foundation offsets are baked before simplification and re-indexing.
async function updateFoundation(){}
let correctiveBuffer;
async function mountFit(v){
 const cfg=flowLibrary.tailoring;
 if(!correctiveBuffer)correctiveBuffer=cfg.data;
 const buffer=await correctiveBuffer;
 let count=0;
 v.scene.traverse(o=>{
  if(!o.isMesh)return;
  const id=o.name.replace(/^Shiroume_/,'');
  const row=cfg.map[id];if(!row)return;
  const m=o.geometry,p=m.attributes.position,n=m.attributes.normal;
  if(p.count!==row.verts)throw Error('配对数量 '+id+' '+p.count+'/'+row.verts);
  const {offset,n:len,key}=row;
  const index=new Uint32Array(buffer,offset,len),values=new Float32Array(buffer,offset+4*len,6*len);
  const baseP=p.clone(),baseN=n.clone(),fitP=p.clone(),fitN=n.clone();
  for(let j=0;j<len;j++){
   let k=j*6,i=index[j];
   fitP.setXYZ(i,p.getX(i)+values[k],p.getY(i)+values[k+1],p.getZ(i)+values[k+2]);
   if(key==='BeretFit')fitN.setXYZ(i,n.getX(i)+values[k+3],n.getY(i)+values[k+4],n.getZ(i)+values[k+5]);
   else fitN.setXYZ(i,values[k+3],values[k+4],values[k+5]);
  }
  if(key==='CafeSeat'){
   const limb=/^(Frame_Calf_|Leg_)/.test(id);
   const tone=limb?0xffdbcd:id==='Stage_Lining'?0x643b37:id==='Frame_Torso'?0xefdcd1:0xffe3d8;
   o.userData.teaFabric=new T.MeshStandardMaterial({name:limb?'Miko.CafeHoseSkin':id==='Stage_Lining'?'Miko.CafePantaloon':id==='Frame_Torso'?'Miko.CafeUnder':'Palm',color:tone,side:T.DoubleSide,roughness:.72});
  }
  o.userData.fitSwitch=on=>{
   o.userData.teaWorn=!!on;
   if(m.userData.fitOn===on)return;
   p.copyArray(on?fitP.array:baseP.array);n.copyArray(on?fitN.array:baseN.array);
   p.needsUpdate=true;n.needsUpdate=true;m.userData.fitOn=on;m.computeBoundingSphere()
  };
  o.userData.fitKind=key;count++
 });
 v.scene.userData.seatCount=count;mountHinges239(v);attachFaces241(v,book241().faces);
}

import {GLTFLoader as UmeLoader} from './vendor.js';
async function attachTurntable(v,idx,localFile){
 if(idx!==0&&idx!==2)return;
 const file=idx===0?'Twin':'Bob', raw=v.scene.getObjectByName('Shiro_Kosode_Ivory');
 const skin=raw.skeleton, joints=new Map(skin.bones.map((b,j)=>[b.name,j]));
 const buf=await readArchive(once246(flowLibrary.ume,file));
 const model=await new UmeLoader().parseAsync(buf,'');
 const parts=[];
 model.scene.traverse(o=>{
   if(!o.isSkinnedMesh)return;
   const g=o.geometry,indices=g.getAttribute('skinIndex');
   const names=o.skeleton.bones.map(b=>b.name);
   const map=names.map(n=>joints.get((n.startsWith('Nape')?file+'Cap_':'')+n));
   if(map.some(q=>q==null))throw Error('发型缺少骨骼 '+names.filter((n,i)=>map[i]==null).join(','));
   const ji=indices.array;
   for(let i=0;i<ji.length;i++)ji[i]=map[ji[i]];
   indices.needsUpdate=true;
   const mat=o.material.clone();
   mat.name=o.name.includes('Tail_')?'Ume.Tail':'Ume.Crown';
   const piece=new T.SkinnedMesh(g,mat);
   piece.name='Shiroume_'+(idx===2&&o.name==='Ume_Seams'?'Ume_BobSeams':o.name);piece.userData.styleId=idx;
   piece.frustumCulled=false;
   piece.userData.module='Hair';piece.userData.isGuestHair=true;
   piece.bind(skin,raw.bindMatrix);piece.visible=false;raw.parent.add(piece);parts.push(piece)
 });
 if(parts.length<(idx===0?6:2))throw Error('发型分件数量异常');
 v.scene.updateMatrixWorld(true)
}
function turntableActive(){
 return state.weave&&(state.hair===0||state.hair===2)
}
function updateTurntableUI(){
 const active=turntableActive()&&!state.bare;
 for(const [k,n]of [['umeTwin',0],['umeBob',2]])button($('#'+k),active&&state.hair===n);
 if(active)for(const e of $$('[data-hair]'))button(e,false);
 const i=state.bare?0:active?(state.hair===0?5:6):useFlare()?4:state.hair+1;
 $('#hairName').textContent='0'+i+' / 06';
 if(active&&state.outfit==='shrine')$('#foxTag').textContent='朱绳红梅　/　'+(state.hair===0?'双马尾':'波波头')
}
async function tryTurntable(idx,isNew){
 touch.stop(true);
 state.weave=isNew;state.loose=false;state.bare=false;
 if(isNew&&idx===0&&state.outfit==='shrine'){state.Ume=true;state.Audio=state.Bands=state.Ears=false}
 if(isNew&&idx===2){state.Audio=false;state.Ears=false}
 if(idx!==state.hair)await switchHair(idx);
 wardrobe();advance(0);drawControls();draw()
}
// Attach one fitted set to the real R233 skin. No secondary character or
// replacement body. Extra suspension pivots live on the same armature.
let festivalPack=null;
const vTables=new WeakMap();
function convertBytes(raw){
 if(raw instanceof ArrayBuffer)return raw;
 if(Uint8Array.fromBase64)return Uint8Array.fromBase64(raw).buffer;
 return Uint8Array.from(atob(raw),x=>x.charCodeAt(0)).buffer
}
function tableOf(buf){
 const n=new DataView(buf).getUint32(0,true);
 const entries=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n)));
 const array=v=>new ({f:Float32Array,i:Uint16Array})[v[0]](buf,4+n+v[1],v[2]);
 const att=(v,n)=>new T.BufferAttribute(array(v),n);
 return {entries,array,att}
}
// Azimuthal equidistant unwrap from the bind pose. No new vertices: all
// corrective fitting, armature weights and cap boundaries remain identical.
function part250(g,name){
 const a=g.attributes,pos=a.position,N=pos.count;
 const uv=new Float32Array(2*N);
 if(a.color)g.setAttribute('color',a.color.clone());
 for(let i=0;i<N;i++){
  const x=pos.getX(i),y=pos.getY(i)-1.424,z=pos.getZ(i)+.003;
  const r=Math.hypot(x,z),f=Math.atan2(r,y)/(Math.PI*(340/180)*Math.max(1e-8,r));
  uv[2*i]=.5+f*x;uv[2*i+1]=.5+f*z;
  if(a.color){
    const old=a.color,cap=name.includes('Back_')?.68:name.includes('_Turn')?.90:name.endsWith('_Layer')?Math.min(1.065,.81+.19*old.getY(i)):1;
    old.setXYZ(i,cap,cap,cap)
  }
 }
 g.setAttribute('uv',new T.BufferAttribute(uv,2))
}

async function addFestival(v,cut,load){
 const cfg=await load('config.json',true),buf=await load('Inari.pak');
 const {entries,array,att}=tableOf(buf);
 const raw=v.scene.getObjectByName('Shiro_Kosode_Ivory');
 const skins=raw.skeleton;
 const bones=skins.bones.slice(),inverses=skins.boneInverses.map(k=>k.clone());
 const local=new Map(bones.map((k,i)=>[k.name,i]));
 const any=[],dynamic=[],allMat=new Map();
 const ctx={v,objects:any,materials:allMat,bones:dynamic,profiles:cfg.ease};
 for (const a of cfg.anchors){
   const parent=bones[local.get(a.parent)];
   if(!parent||local.has(a.name))throw Error('安装点 '+a.name);
   const b=new T.Bone();b.name=a.name;
   const xyz=new T.Vector3().fromArray(a.origin).multiplyScalar(.001);
   b.position.copy(xyz).applyMatrix4(inverses[local.get(a.parent)]);
   local.set(a.name,bones.length);parent.add(b);
   inverses.push(new T.Matrix4().makeTranslation(-xyz.x,-xyz.y,-xyz.z));bones.push(b);
   dynamic.push({...a,b,rest:b.position.clone(),p:new T.Vector3(),w:new T.Vector3()})
 }
 ctx.skeleton=new T.Skeleton(bones,inverses);
 const ids=cfg.bones.map(k=>local.get(k));
 const maps={};
 await Promise.all([...new Set(Object.values(cfg.maps))].map(async file=>{
   const bytes=await load(file),im=new Image(),url=URL.createObjectURL(new Blob([bytes],{type:textureMime(bytes)}));
   try{im.src=url;await im.decode()}finally{URL.revokeObjectURL(url)}
   const map=new T.Texture(await maps246(im));map.flipY=false;map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.needsUpdate=true;
   for(const [k,source] of Object.entries(cfg.maps))if(source===file)maps[k]=map
 }));
 if(cut===1){
  const pic=await photo(once246(flowLibrary.garment,"hana"));
  const ink=new T.Texture(await maps246(pic));ink.flipY=false;ink.colorSpace=T.SRGBColorSpace;ink.wrapS=T.RepeatWrapping;ink.needsUpdate=true;maps.IvoryAqua=maps.IvoryHairFill=ink;
 }
 for(const m of entries){
    if(m.group==='InariHair'&&cut!==1)continue;
    const g=new T.BufferGeometry();
    g.setIndex(att(m.I,1));
    for(const [channel,key,width] of [['position','P',3],['normal','N',3],['uv','UV',2],['skinWeight','W',4],['color','C',3]])if(m[key])g.setAttribute(channel,att(m[key],width));
    const j=array(m.J),w=array(m.W);
    const remap=new Uint16Array(j.length);
    for(let i=0;i<j.length;i++){
      const a=ids[j[i]];if(a===undefined&&w[i]>.00001)throw Error('缺少骨骼 '+cfg.bones[j[i]]);
      remap[i]=a??0;
    }
    g.setAttribute('skinIndex',new T.BufferAttribute(remap,4));
    const profile=Object.keys(m).filter(k=>k.startsWith('d')&&m['n'+k.slice(1)]).map(k=>k.slice(1));
    if(profile.length){
      g.morphTargetsRelative=true;
      for(const [channel,prefix] of [['position','d'],['normal','n']]){
        if(!profile.every(k=>m[prefix+k]))continue;
        g.morphAttributes[channel]=profile.map(k=>{const a=att(m[prefix+k],3);a.name=k;return a})
      }
    }
    if(m.group==='InariHair')part250(g,m.name);
    const matID=m.mat+!!m.C;
    if(!allMat.has(matID)){
      const gold=/Brass|Stamen|Light/.test(m.mat);
      const mat=new T.MeshStandardMaterial({name:'Miko.'+m.mat,color:new T.Color(m.group==='InariHair'?0xffffff:'#'+cfg.materials[m.mat]),side:T.DoubleSide,
          metalness:gold?.54:m.mat==='Lacquer'?.21:0,roughness:gold?.30:m.mat==='Lacquer'?.32:m.mat==='IvoryMesh'?.36:/Ivory(Inari|Twill|Trim|Stitch)/.test(m.mat)?.79:.704,vertexColors:!!m.C,map:maps[m.mat]||null});
      allMat.set(matID,mat)
    }
    const o=new T.SkinnedMesh(g,allMat.get(matID));
    o.name=m.name;o.frustumCulled=false;
    o.userData.module=m.group;
    o.userData.isFestival=true;
    o.bind(ctx.skeleton,raw.bindMatrix);
    raw.parent.add(o);any.push(o)
 }
 v.scene.updateMatrixWorld(true);vTables.set(v,ctx);

 return ctx
}
function useFlare(){return state.hair===1&&state.loose}
function useFan(){return readHand245()==='fan'}
function festivalShow(o,k){
 if(k==='Cafe')return cafeOn();
 if(k==='Inari'&&cafeOn())return false;if(k==='Hair'&&(o.userData.cutPart||o.name).startsWith('Twin_Elastic_')&&state.hair===0&&state.weave)return !state.Ume&&!state.Bands;if(k==='Hair'&&(state.hair===0||state.hair===2))return !!o.userData.isGuestHair===!!state.weave;
 if(k==='InariHair')return useFlare()&&!state.bare;
 if(k==='Hair'&&useFlare())return false;
 if(k==='InariFox'){o.position.set(0.,0.,0.);}
 if(k==='Inari')return state.outfit==='inari';
 if(k==='InariFox')return state.outfit==='inari'&&state.fox&&!state.bare;
 if(k==='InariFan')return useFan();
 return true
}
function festivalBody(o,k){
 if(k==='Shrine')return o.name==='Shiro_Kosode_Ivory'||o.name==='Shiro_Foundation';
 if(k==='Foundation')return o.name.startsWith('Frame_Arm_');
 if(k==='Body')return /^(Pinna_|Head_Neck|Hand_)/.test(o.name);
 if(k==='Lining')return o.name==='Stage_Lining';
 if(k in addon)return state[k]&&k!=='Ume';
 if(k==='Hair' || k==='Base' || k==='Face')return true;
 return !!o.userData.isFestival;
}
// Small pose accents live on the normalized humanoid, before VRM transfer.
const clipInari=(x,l,h)=>Math.max(l,Math.min(h,x));
const V3=(x=0,y=0,z=0)=>new (avatar.scene.position.constructor)(x,y,z);
function setFestivalPose(){
 if(state.outfit!=='inari'||touch?.active||!['idle','festival'].includes(state.take))return;
 const design238=garmentDesign();if(design238)return applyFestival(avatar,design238,(actor?.time||0)*Math.PI/3);
 const rot=(k,x,y,z)=>avatar.humanoid.getNormalizedBoneNode(k)?.rotation.set(x*(Math.PI/180),y*(Math.PI/180),z*(Math.PI/180),'YXZ');
 const t=state.take==='idle'?(actor?.time||0)*Math.PI/3:0;
 // Fix both soles to the tatami while the upper body breathes. Each
 // original thigh and calf length is respected by the two-link solution.
 const bone=k=>avatar.humanoid.getNormalizedBoneNode(k);
 const Hip=bone('hips');
 if(state.take==='idle')Hip.position.x=.012+.006*Math.sin(t+.61);
 function put(n,q){
    n.quaternion.copy(n.parent.getWorldQuaternion(q.clone()).invert().multiply(q));
    n.updateMatrixWorld(true)
 }
 const q0=Hip.quaternion.clone().identity();
 Hip.updateWorldMatrix(true,true);
 for(const [name,sign] of [['right',-1],['left',1]]){
    const fem=bone(name+'UpperLeg'),tibia=bone(name+'LowerLeg'),foot=bone(name+'Foot');
    const up=fem.getWorldPosition(V3()),aim=V3(sign<0?-.042:.081,.100,sign<0?-.003:-.076);
    const lower=foot.position.clone(),upper=tibia.position.clone();
    const axis=aim.clone().sub(up),dist=axis.length();axis.normalize();
    const h=(upper.lengthSq()+dist*dist-lower.lengthSq())/(2*dist);
    const out=Math.sqrt(Math.max(0.,upper.lengthSq()-h*h));
    const front=V3(sign<0?.404:-.584,0,1);
    const thigh=axis.clone().multiplyScalar(h).addScaledVector(front.addScaledVector(axis,-front.dot(axis)).normalize(),out);
    const shin=aim.clone().sub(up).sub(thigh);
    const turn=q0.clone().setFromAxisAngle(V3(0,1,0),sign<0?.086:-.167);
    const guide=(a,b)=>q0.clone().setFromUnitVectors(a.normalize().applyQuaternion(turn),b.normalize()).multiply(turn);
    put(fem,guide(upper,thigh));put(tibia,guide(lower,shin));
    put(foot,q0.clone().setFromAxisAngle(V3(0,1,0),sign*.135));
 }
 const roll=(key,deg)=>avatar.humanoid.getNormalizedBoneNode(key).rotateX(deg*Math.PI/180);
 rot('leftUpperArm',0,-6.37,-59.36+1.1*Math.sin(t));roll('leftUpperArm',14.58);rot('leftLowerArm',0,-9.76,107.06);roll('leftLowerArm',-32.2);rot('leftHand',-16.94,28.57,-10.86+1.5*Math.sin(t));
 rot('rightUpperArm',0,20.76,66.58+.81*Math.sin(t+.6));roll('rightUpperArm',42.02);rot('rightLowerArm',0,10.83,-110.08);roll('rightLowerArm',-41.65);rot('rightHand',-30.27,-33.66,-7.30);
 roll('leftHand',47.4);
 for(const [i,n] of ['Index','Middle','Ring','Little'].entries()){
    rot('left'+n+'Proximal',0,-4+2.4*i,6.36-i*2.61);rot('left'+n+'Intermediate',0,0,-12.12-i*5.7);rot('left'+n+'Distal',0,0,-7.5-i*2.14);
    rot('right'+n+'Proximal',0,1-i, state.fan?42+i*1.7:9+i*2);rot('right'+n+'Intermediate',0,0,state.fan?61-i*1.8:12+i*2);rot('right'+n+'Distal',0,0,state.fan?44:7);
 }
 rot('rightThumbMetacarpal',-25,-19,17);rot('rightThumbProximal',-19,-26,12);rot('rightThumbDistal',-12,-14,13);
 rot('leftThumbMetacarpal',-7,12,-4);
 if(state.take==='festival')rot('head',1.,-3.,-4.);
}
// Only the span buried in the festival sleeve overlaps when bowing.
// Use an alternate draw index in that shot. Keep the fitted wrist and the
// bare shoulder exactly as modelled, including the seam shared with the hand.
const inside248=new WeakMap();
function lining248(v){
 const on=state.outfit==='inari'&&state.take==='openPalm';
 let bank=inside248.get(v);
 if(!bank&&!on)return;
 if(!bank){
  const items=[];
  for(const side of ['L','R']){
   const o=v.scene.getObjectByName('Inari_Wrist_'+side);
   if(!o?.geometry?.index)continue;
   const g=o.geometry,p=g.getAttribute('position'),source=g.index,ind=source.array,keep=[];
   const end=i=>{const x=Math.abs(p.getX(i));return x<.242||x>.469};
   for(let i=0;i<ind.length;i+=3){
    if(end(ind[i])&&end(ind[i+1])&&end(ind[i+2]))keep.push(ind[i],ind[i+1],ind[i+2])
   }
   items.push({g,source,inner:new T.BufferAttribute(new ind.constructor(keep),1)})
  }
  bank={on:false,items};inside248.set(v,bank)
 }
 if(bank.on!==on){
   bank.on=on;for(const {g,source,inner}of bank.items)g.setIndex(on?inner:source)
 }
}

function festivalMotion(v,dt=0,defer=false){
 lining248(v);
 if(!v)return;
 rollJoint242(v);
 alignCuffs242(v);
 const ctx=vTables.get(v);
 if(!ctx)return;
 if(!ctx.top){
    const item=ctx.objects.find(o=>o.name==='Inari_Kosode'),orig=v.scene.getObjectByName('Shiro_Kosode_Ivory');
    if(item&&orig){
      const fresh=orig.geometry.clone();for(const attr of ['position','normal','color','skinIndex','skinWeight'])fresh.setAttribute(attr,item.geometry.getAttribute(attr));
      const slots=Object.keys(orig.morphTargetDictionary||{}).sort((a,b)=>orig.morphTargetDictionary[a]-orig.morphTargetDictionary[b]);
      if(item.morphTargetDictionary&&slots.every(k=>k in item.morphTargetDictionary)){
         for(const attr of ['position','normal'])if(item.geometry.morphAttributes[attr])fresh.morphAttributes[attr]=slots.map(k=>item.geometry.morphAttributes[attr][item.morphTargetDictionary[k]]);
      }
      fresh.computeBoundingSphere();ctx.top={item,orig,fresh,old:orig.geometry};
      ctx.bound=ctx.objects.filter(a=>a!==item&&a.morphTargetDictionary&&a.morphTargetInfluences?.length);
      ctx.inside=ctx.objects.some(o=>o.name==='Inari_Wrist_R')?['L','R'].map(k=>v.scene.getObjectByName('Frame_Arm_'+k)):[]
    }
 }
 if(ctx.top){
    ctx.top.item.visible=false;
    ctx.top.orig.geometry=state.outfit==='inari'?ctx.top.fresh:ctx.top.old
 }
 fitSilk(v,ctx,dt,defer);
 if(ctx.silkState&&!defer){const {id,t,w}=stage241();easeCloth242(v,ctx.silkState,id,t,w)}
 if(state.outfit!=='inari'){ctx.ready=false;return}
 // Keep the full base mesh in the wardrobe. Inside these wide sleeves
 // the fitted wrist ends precisely on the existing seam of each hand.
 for(const o of ctx.inside||[])if(o)o.visible=false;
 // Evaluate each arm once, both for the raised panel and the short
 // run of cord that rolls with the upper arm in a forward-reaching pose.
 const held=(touch?.active?touch.key==='guest':['idle','festival','guest','openFan','openPalm'].includes(state.take));
 const smooth=t=>{const a=clipInari(t,0,1);return a*a*(3-2*a)};
 const local=ctx.silkState.chest.getWorldQuaternion(v.scene.quaternion.clone()).invert();
 const values=ctx.silkPose||(ctx.silkPose={});
 for(const {arm,elbow,id} of ctx.silkState.arms){
   const axis=elbow.getWorldPosition(V3()).sub(arm.getWorldPosition(V3())).normalize();
   const q=elbow.quaternion;
   values['SleeveBend_'+id]=held?clipInari((2.*(q.y*q.y+q.z*q.z)-.04)/1.08,0,1):0;
   values['SleeveLift_'+id]=held?0:smooth((axis.y+.905)/.57);
   axis.applyQuaternion(local);
   values['SleeveFront_'+id]=held?0:smooth((axis.z-.20)/.47)*smooth((axis.y+.85)/.44);
 }
 values.FestivalRest=held?1:0;softenDrape(v,ctx,held);
 for(const o of ctx.bound||[]){
    for(const [k,i] of Object.entries(o.morphTargetDictionary)){
       o.morphTargetInfluences[i]=k in values?values[k]:(ctx.top.orig.morphTargetInfluences[ctx.top.orig.morphTargetDictionary[k]]||0)
    }
 }
 const fan=useFan();
 for(const it of ctx.objects)if(it.userData.module==='InariFan')it.visible=fan;
 const az=controls.getAzimuthalAngle();
 if(!ctx.skirtPoints){
    const cloth=ctx.objects.find(a=>a.name==='Inari_Hakama_Skirt');
    const pos=cloth.geometry.getAttribute('position'),cols=[];
    for(let i=0;i<pos.count;i++){
       if(pos.getY(i)>.835&&pos.getY(i)<.994&&pos.getZ(i)>.07&&Math.abs(pos.getX(i))<.096)cols.push(i)
    }
    ctx.skirtPoints={cloth,cols}
 }
 const {cloth,cols}=ctx.skirtPoints;
 const drape=V3(),space=v.humanoid.getRawBoneNode('spine').matrixWorld.clone().invert().multiply(cloth.matrixWorld);
 const hem=ctx.samples||(ctx.samples=cols.map(()=>V3()));
 for(let i=0;i<cols.length;i++)cloth.getVertexPosition(cols[i],hem[i]).applyMatrix4(space);
 const step=state.springs&&ctx.ready?Math.min(dt,.08):0;
 const speed=!step?0:clipInari(Math.atan2(Math.sin(az-ctx.yaw),Math.cos(az-ctx.yaw))/Math.max(step,.012),-6.,6.);
 ctx.yaw=az;
 for(const joint of ctx.bones){
   const {b,kind,amount}=joint;
   if(kind==='fixed'||kind==='bow')continue;
   const parent=b.parent;
   const q=parent.getWorldQuaternion(new (avatar.scene.quaternion.constructor)());
   const gravity=V3(0,-1,0).applyQuaternion(q.invert());
   const t=actor?.time||0;
   const target=V3();
   const tab=kind==='ribbon',slack=tab?.13:.42;
   const a=amount*(tab?.023:.041);const waves=touch239.get(v);
   target.z=clipInari(gravity.x*slack,-.31,.31)*amount-speed*a;
   target.x=-clipInari(gravity.z*slack,-.22,.22)*amount;
   if(!tab)target.z+=.017*amount*Math.sin(t*2.094+joint.origin[0]*.31);
   if(kind==='bell'&&waves&&state.springs){
      const sign=joint.origin[0]>0?1:-1;
      target.z=amount*sat239(.565*gravity.x+.404*waves.bell+.046*Math.sin(2.0943951*t+sign*.54),.53);
      target.x=amount*sat239(-.48*gravity.z+.195*waves.chime-.073*Math.abs(waves.bell)+sign*.024*waves.bell,.29);
   }
   if(!step){joint.p.copy(target);joint.w.set(0,0,0)}
   else{
      const rate=tab?10:kind==='bell'?(joint.origin[0]>0?12.9:13.9):16;
      const n=Math.ceil(step*120),h=step/n;
      for(let i=0;i<n;i++){
        joint.w.addScaledVector(target.clone().sub(joint.p),h*rate*rate).multiplyScalar(Math.exp(-(kind==='bell'?1.013:1.42)*rate*h));
        joint.p.addScaledVector(joint.w,h)
      }
   }
   let tip=joint.p.x;
   if(kind==='bell'){
      const sign=joint.origin[0]>0?1:-1;
      // Pivot the cord about its true mount so the bell does not sink into
      // the raised pleats when walking or crouching.
      const initial=V3(sign*.0181,-.0692+sign*.0002,.0312);
      const q=b.quaternion.clone();
      for(let k=0;k<4;k++){
         const pos=drape.copy(initial).applyQuaternion(q.setFromEuler(b.rotation.clone().set(tip,0,joint.p.z))).add(b.position);
         let offset=0;
         for(const p of hem){
            const dx=p.x-pos.x,dy=p.y-pos.y,range=.000791-dx*dx-dy*dy;
            if(range>0)offset=Math.max(offset,p.z+Math.sqrt(range)-pos.z)
         }
         if(offset<.0002)break;
         tip=Math.max(-1.07,tip-Math.min(.34,offset/.080));
      }
   }
   b.rotation.set(tip,0,joint.p.z);
   b.updateMatrixWorld(true)
 }
 ctx.ready=true
}
function updateFestivalUI(){
 const active=state.outfit==='inari';
 button($('#inari'),active);
 button($('#loose'),useFlare()&&!state.bare);
 if(useFlare()&&!state.bare)button($('[data-hair="1"]'),false);
 $('#foxTag').textContent=active?'04　/　稻荷铃祭':'衣装　/　R233';
 const title=document.querySelector('aside h1');if(title)title.textContent=active?'稻荷铃祭':'造型试装间';
}
// Secondary motion for the lined sleeves. One fixed guide at each of the 17
// sewn stations, then shorter links towards the cuff, with a progressively
// larger freedom of rotation below the forearm. No animation data is changed.
function fitSilk(v,ctx,dt,defer=false) {
  const wide=state.outfit==='inari',plain=state.outfit==='shrine';
  if(!wide&&!plain){ctx.silkState=null;return}
  if(!ctx.silkState||ctx.silkState.dress!==state.outfit){
    const byName=new Map(ctx.skeleton.bones.map(b=>[b.name,b]));
    const raw=k=>v.humanoid.getRawBoneNode(k);
    const arms=[['left','L',1],['right','R',-1]].map(([side,id,sign])=>{
      const points=Array.from({length:17},(_,i)=>{
        const [top,mid,tip]=Array.from('SVH',a=>byName.get('Miko'+id+a+String(i).padStart(2,'0')));
        return {top,mid,tip,t:i/16,now:[V3(),V3(),V3()],m:V3(),h:V3(),dm:V3(),dh:V3(),tmp:V3()}
      });
      return {points,sign,hand:raw(side+'Hand'),elbow:raw(side+'LowerArm'),arm:raw(side+'UpperArm'),id}
    });
    ctx.silkState={dress:state.outfit,arms,spine:raw('spine'),hips:raw('hips'),chest:raw('upperChest'),history:false,time:0}
  }
  const bag=ctx.silkState;
  if(defer){bag.time=Math.min(.07,bag.time+dt);return}
  dt=dt?Math.min(.08,bag.time+dt):0;bag.time=0;
  const hard=wide&&(touch?.active?touch.key==='guest':['idle','festival','guest','openFan','openPalm'].includes(state.take));
  const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
  const origin=bag.hips.getWorldPosition(V3()),q=v.scene.quaternion.clone();
  const front=V3(0,0,1).applyQuaternion(bag.hips.getWorldQuaternion(q));front.y=0;front.normalize();
  const right=V3(front.z,0,-front.x);
  const scratch=V3(),tmp=V3(),tmp2=V3();
  const space=v.scene.matrixWorld.clone();
  const place=(b,goal)=>{b.position.copy(goal).applyMatrix4(space.copy(b.parent.matrixWorld).invert());b.updateMatrixWorld(true)};
  for(const {sign:s,arm,elbow,hand,points:ps,id} of bag.arms){
     const P=arm.getWorldPosition(V3()),E=elbow.getWorldPosition(V3()),H=hand.getWorldPosition(V3());
     const lower=H.clone().sub(E).normalize(),up=E.clone().sub(P).normalize();
     const down=smooth(.15,.86,-lower.y),reach=smooth(.23,.89,lower.y);
     const bent=smooth(.8,-.16,lower.dot(up));
     const raise=smooth(-.05,.72,up.y);
     const limit=hard?0:wide?1:.44;
     for(let k=0;k<=16;k++){
       const j=ps[k],t=j.t;
       j.top.getWorldPosition(j.now[0]);j.mid.getWorldPosition(j.now[1]);j.tip.getWorldPosition(j.now[2]);
       const [a,b,c]=j.now;
       j.m.copy(b);j.h.copy(c);
       // Closer to the elbow the arm supports the cloth. Below it, the
       // front of the cuff rolls toward the viewer and the back drops free.
       const allow=limit*smooth(.12,.48,t);
       const wrist=smooth(.57,.995,t);
       const away=(wide?.019+.052*wrist:.022+.065*wrist)*down;
       const depth=(.011+.023*wrist)*down;
       j.h.addScaledVector(right,s*allow*away);
       j.h.y-=allow*depth;
       j.h.addScaledVector(front,allow*down*(.021+.064*wrist));
       // Give the angular inside of the hanging panel some room when
       // the elbow is lifted, without moving the binding at the wrist.
       const sag=(.011+.021*reach)*(1-.53*wrist);
       j.h.y-=allow*sag;
       j.h.addScaledVector(right,s*allow*((.01+.016*raise)*(1-wrist)*(1.-down)));
       j.m.lerp(scratch.copy(a).lerp(j.h,.436),allow*(.39+.13*down-.12*bent));
       j.m.addScaledVector(right,allow*s*.006*(1.-wrist));
       j.m.y-=allow*.004;
       if(wide){j.m.addScaledVector(right,s*allow*down*wrist*.005);j.m.addScaledVector(front,.004*down*wrist*allow)}
       const high=wide&&!hard?smooth(-.76,-.17,up.y)*reach*(1.-.78*raise):0;
       const inner=smooth(.06,.335,t)*(1.-smooth(.416,.761,t));
       const spread=high*inner;
       j.h.addScaledVector(right,s*.074*spread);
       j.m.addScaledVector(right,s*.034*spread);
       j.h.y+=high*(.012*inner+.034*smooth(.245,.538,t)*(1.-smooth(.61,.992,t)));
       j.m.y+=high*(.005*inner+.012*smooth(.24,.63,t)*(1.-smooth(.62,.95,t)));
       j.dm.subVectors(j.m,b);j.dh.subVectors(j.h,c);
     }
     for(let k=0;k<5;k++){
       for(let i=2;i<16;i++){
         const j=ps[i];j.tmp.copy(j.dm).multiplyScalar(.5).addScaledVector(ps[i-1].dm,.25).addScaledVector(ps[i+1].dm,.25);
       }
       for(let i=2;i<16;i++)ps[i].dm.copy(ps[i].tmp);
     }
     bag.summary=bag.summary||{};
     bag.summary[id]=silkMotion(ps,bag,dt,wide,hard,s,right,front,origin);
     const planar=ps[16].h.clone().sub(origin);
     const phi=-s*Math.atan2(planar.dot(front),Math.max(.125,planar.dot(right)*s));
     const normalYaw=q.clone().setFromAxisAngle(V3(0,1,0),Math.atan2(front.x,front.z)+phi*.88);
     for(const j of ps){
       if(j.t<.08)continue;
       const panel=wide&&!hard?smooth(.16,.43,j.t)*(1.-smooth(.56,.92,j.t)):0;
       const twirl=panel*(.67*reach*(1.-.22*raise)+.52*raise*(1.-reach));
       if(twirl>.0001){
          for(const [bone,tune]of [[j.mid,.56],[j.tip,1.]]){
             const frame=bone.getWorldQuaternion(q.clone()).slerp(normalYaw,twirl*tune);
             bone.quaternion.copy(bone.parent.getWorldQuaternion(q).invert().multiply(frame));
             bone.updateMatrixWorld(true)
          }
       }
       place(j.mid,j.now[1].add(j.dm));
       const pos=j.now[2].add(j.dh);
       // Rotate the lower embroidered border toward gravity about the knot,
       // independently of the wrist's pronation. Keep the sewn corner fixed.
       const wrist=smooth(.57,.995,j.t);
       const turn=limit*smooth(.37,.85,j.t)*(.84*down+.45*reach+.04);
       if(turn>.0001){
          const rot=j.tip.getWorldQuaternion(q.clone());
          const local=V3(-s*.32,-1.,-.115).normalize().applyQuaternion(rot);
          const aligned=V3(.025*s,-1.,-.056).normalize();
          const dr=q.clone().setFromUnitVectors(local,aligned);
          const to=q.clone().identity().slerp(dr,turn).multiply(rot);
          const pivot=V3(s*(-.022-.014*wrist),-.013-.016*wrist,-.010-.038*wrist);
          pos.add(tmp.copy(pivot).applyQuaternion(rot)).sub(tmp2.copy(pivot).applyQuaternion(to));
          j.tip.quaternion.copy(j.tip.parent.getWorldQuaternion(q).invert().multiply(to))
       }
       place(j.tip,pos);
     }
     if(wide&&!hard)relaxBias(ps,arm,hand,s,right,front,down,bent,reach,smooth,q);
     if(wide){
        settleClothHistory(bag,ps,id,dt,hard,P,E,H,state.springs);
        sode239(v,bag,ps,id,dt,hard,P,E,H,right,front,place)
     }
  }
  bag.clip=state.take;bag.history=true
}

// In a rapid bend a short run of support stations must follow the same arc.
// Filter frames in the same quaternion hemisphere, not in Euler angles.
function relaxBias(ps,arm,hand,sign,right,front,down,bent,reach,smooth,q){
 const weights=[1,6,15,20,15,6,1];
 const P=V3(),frame=q.clone(),dest=q.clone(),r=V3(),normal=V3(),tmp=V3();
 const mat=arm.matrixWorld.clone();
 const mixFrame=(track,i,band)=>{
   const center=track[i];let x=0,y=0,z=0,w=0;
   P.set(0,0,0);
   for(let j=0;j<7;j++){
       const k=i+j-3,other=track[Math.max(0,Math.min(k,16))];
       let a=weights[j]/64;
       P.addScaledVector(other.at,a);
       if(center.rot.dot(other.rot)<0)a=-a;
       x+=a*other.rot.x;y+=a*other.rot.y;z+=a*other.rot.z;w+=a*other.rot.w;
   }
   const t=i/16,m=smooth(.05,.32,t)*(1.-smooth(.79,1.,t));
   const strong=(.7+.22*bent);
   const loose=band==='top'?.54:band==='mid'?.89:.83;
   center.p.copy(center.at).lerp(P,loose*strong*m);
   frame.set(x,y,z,w).normalize();
   center.f.copy(center.rot).slerp(frame,(band==='top'?.44:.83)*m);
   if(band==='mid'&&t>.53&&down>.01){
       const active=down*smooth(.53,.91,t);
       const eased=ps[i].top.getWorldQuaternion(frame).slerp(ps[i].tip.getWorldQuaternion(dest),.48);
       center.f.slerp(eased,active*.48);
   }
   if(band==='tip'&&t>.53&&down>.01){
       const active=down*smooth(.53,.91,t);
       
       dest.setFromAxisAngle(V3(0,1,0),Math.atan2(front.x,front.z)-sign*.379);
       center.f.slerp(dest,active*.136)
   }
 };
 for(const band of ['top','mid','tip']){
    const track=ps[band+'Strip']||(ps[band+'Strip']=ps.map(o=>({b:o[band],at:V3(),rot:q.clone(),p:V3(),f:q.clone()})));
    for(const b of track){b.b.getWorldPosition(b.at);b.b.getWorldQuaternion(b.rot)}
    for(let i=0;i<=16;i++)mixFrame(track,i,band);
    for(let i=2;i<=16;i++){
       const {b,f,p}=track[i];
       b.quaternion.copy(b.parent.getWorldQuaternion(q).invert().multiply(f));
       b.position.copy(p).applyMatrix4(mat.copy(b.parent.matrixWorld).invert());
       b.updateMatrixWorld(true)
    }
 }
}
// Soft lining under the embroidered silk. The arm fixes the leading edge.
// The trailing edge is a damped, vertically linked surface. A separate rest
// arc is read from each outfit, so their different drops remain independent.
function silkMotion(ps,bag,dt,wide,rest,sign,right,front,origin) {
  const n=14,split=6,first=2,count=17;
  const temp=V3(),set=V3(),rel=V3(),push=V3();
  const smooth=(a,b,t)=>{const f=Math.min(1,Math.max(0,(t-a)/(b-a)));return f*f*(3-2*f)};
  const prepare=()=>Array.from({length:n+1},(_,k)=>({
    p:V3(),v:V3(),x:V3(),goal:V3(),last:V3(),t:V3(),w:k/n,inv:k===0?0:.28+1.10*k/n,
    ease:smooth(0,1,k/n)
  }));
  let reset=!bag.history||!dt||!state.springs||bag.clip!==state.take;
  let maxDelta=0,maxShift=0;
  // Quadratic through the two suspended rails; the opening tracks the hand.
  for(let i=first;i<count;i++){
    const j=ps[i];
    if(!j.nodes){j.nodes=prepare();reset=true}
    const spine=j.nodes,anchor=j.now[0];
    j.m.copy(j.now[1]).add(j.dm);j.h.copy(j.now[2]).add(j.dh);
    const f=split/n;
    set.copy(j.m).addScaledVector(anchor,-((1-f)**2)).addScaledVector(j.h,-f*f).multiplyScalar(1/(2*f*(1-f)));
    for(let r=0;r<=n;r++){
      const node=spine[r],w=node.w;
      const target=node.goal.copy(anchor).multiplyScalar((1-w)**2).addScaledVector(set,2*w*(1-w)).addScaledVector(j.h,w*w);
      if(target.distanceToSquared(node.last)>.125)reset=true;
    }
  }
  if(reset){
    for(let i=first;i<count;i++)for(const o of ps[i].nodes){o.last.copy(o.goal);o.p.copy(o.goal);o.v.set(0,0,0)}
    return {maxDelta,maxShift};
  }
  const steps=Math.max(1,Math.ceil(dt*120-1e-5)),h=dt/steps;
  for(let st=1;st<=steps;st++){
    const ratio=st/steps;
    for(let i=first;i<count;i++){
      const j=ps[i],spine=j.nodes;
      const movable=smooth(.08,.64,j.t);
      for(let k=0;k<=n;k++){
        const o=spine[k];
        o.x.copy(o.p);o.t.copy(o.last).lerp(o.goal,ratio);
        if(!k){o.p.copy(o.t);continue}
        const free=movable*o.ease;
        // The sewn upper third is firm, and the bottom takes longer to settle.
        const rate=(wide?50:54)-(wide?36:39)*free;
        o.v.addScaledVector(temp.subVectors(o.t,o.p),rate*rate*h);
        o.v.y-=h*2.24*free;
        o.v.multiplyScalar(Math.exp(-1.38*rate*h)).clampLength(0,2.35);
        o.p.addScaledVector(o.v,h);
        rel.subVectors(o.p,o.t).clampLength(0,.001+.077*free);
        o.p.copy(o.t).add(rel);
      }
    }
    // Pin the links' arc lengths, limit acceleration of neighbouring hems.
    // Both edges of a fold receive the same correction at the next substep.
    for(let it=0;it<4;it++){
      for(let i=first;i<count;i++){
        const spine=ps[i].nodes;
        for(let j=1;j<=n;j++){
          const k=it%2?n-j+1:j,o=spine[k],a=spine[k-1];
          const d=rel.subVectors(o.p,a.p).length(),len=o.t.distanceTo(a.t);
          if(d<.00001)continue;
          const strain=d-len;
          const krel=(strain>0?.845:.68)*strain/(d*(o.inv+a.inv));
          o.p.addScaledVector(rel,-krel*o.inv);a.p.addScaledVector(rel,krel*a.inv);
        }
      }
      // Crosswise correction uses the difference from the rest arc, so the
      // original curved weave has zero restoring force at rest.
      for(let i=first;i<count;i++){
        const spine=ps[i].nodes;
        const L=ps[Math.max(first,i-1)].nodes,R=ps[Math.min(16,i+1)].nodes;
        for(let k=1;k<=n;k++){
           const o=spine[k];
           const damp=.14-.065*o.w;
           push.subVectors(L[k].p,L[k].t).add(R[k].p).sub(R[k].t)
               .addScaledVector(o.p,-2).addScaledVector(o.t,2).multiplyScalar(damp);
           if(k<n){
              push.addScaledVector(spine[k-1].p,.105).addScaledVector(spine[k-1].t,-.105)
                  .addScaledVector(spine[k+1].p,.105).addScaledVector(spine[k+1].t,-.105)
                  .addScaledVector(o.p,-.210).addScaledVector(o.t,.210);
           }
           o.p.add(push);
        }
      }
    }
    for(let i=first;i<count;i++){
       const j=ps[i],spine=j.nodes;
       for(let r=1;r<=n;r++){
         const node=spine[r];
         // The layer close to the arm may only deviate a little from its
         // guide. Allow lateral drift lower down. Stop a fast reversal from
         // snapping one cross-section over another.
         const rod=temp.subVectors(node.t,spine[r-1].t);
         const span=rod.length();
         const cur=set.subVectors(node.p,spine[r-1].p);
         if(span>.00003&&cur.lengthSq()>.00000001){
            const cap=(.145+.395*node.w)*span;
            rel.subVectors(cur,rod).clampLength(0,cap);
            node.p.copy(spine[r-1].p).add(rod).add(rel);
         }
         node.v.subVectors(node.p,node.x).multiplyScalar(1/h).clampLength(0,2.65);
       }
    }
  }
  for(let i=first;i<count;i++){
     const j=ps[i],a=j.nodes;
     const scale=smooth(.09,.47,j.t)*(rest?.21:(wide?.718:.51));
     const lag=(k,out,amount)=>{
        const mv=rel.subVectors(a[k].p,a[k].goal).multiplyScalar(scale*amount);
        const f=smooth(.09,.56,j.t);
        mv.clampLength(0,(k===n?.042:.019)*f);
        out.add(mv);maxDelta=Math.max(maxDelta,mv.length());
     };
     lag(split,j.dm,.74);lag(n,j.dh,1);
     for(const o of a)o.last.copy(o.goal);
     maxShift=Math.max(maxShift,j.dh.length());
  }
  return {maxDelta,maxShift}
}
// Pose-space smoothing, using relative limb frames and actual moving
// rails. The weights are continuous through arm reversals. No clip times.
function softenDrape(v,ctx,held){
  const channel=ctx.silkPose;
  const dict=ctx.profiles||profiles;
  if(!dict)return;
  const q=v.scene.quaternion.clone();
  for(const {arm,elbow,hand,id,points:ps} of ctx.silkState.arms){
    const matches=dict[id];
    if(held){
      for(const item of matches)channel[item.name]=0;
      continue;
    }
    const o=arm.getWorldPosition(V3()),e=elbow.getWorldPosition(V3()),h=hand.getWorldPosition(V3());
    const X=[];
    const add=a=>X.push(a.x,a.y,a.z);
    add(e.clone().sub(o).normalize()); add(h.sub(e).normalize());
    for(const bone of [arm,elbow])add(V3(0,0,.36).applyQuaternion(bone.getWorldQuaternion(q)));
    for(const bone of [ps[6].mid,ps[10].mid,ps[7].tip,ps[12].tip,ps[16].tip]){
        add(bone.getWorldPosition(V3()).sub(o).multiplyScalar(.91));
    }
    let sum=0,near=1e3;
    for(const {name,axis} of matches){
        let d=0;for(let i=0;i<X.length;i++){const f=X[i]-axis[i];d+=f*f}
        near=Math.min(near,d);
        const a=1/((d+.044)**1.62);
        channel[name]=a;sum+=a;
    }
    const coverage=1/(1+near*near*.77);
    for(const item of matches)channel[item.name]*=coverage/sum
  }
}
const profiles={"L":[{"name":"SilkEase_L00","match":"s4","axis":[1.0,0.0,0.0,1.0,0.0,-0.0,0.0,0.0,0.36,0.0,0.0,0.36,0.15714618,-0.08995627,0.0,0.25023229,-0.12878366,0.0,0.18390061,-0.23210352,-9.8E-07,0.29567917,-0.31203111,-2.676E-05,0.38181373,-0.31084961,-5.676E-05]},{"name":"SilkEase_L01","match":"s3","axis":[0.45103732,-0.89219201,0.02363786,0.47556557,-0.81731995,0.3253083,-0.01884094,0.0,0.35950663,-0.06679556,0.09658343,0.34030867,0.06566013,-0.21884854,-0.0054387,0.11154305,-0.32849106,-0.02097763,0.08653177,-0.37549069,-0.05084409,0.1648894,-0.50661211,-0.02463526,0.24375385,-0.55310432,0.04538486]},{"name":"SilkEase_L02","match":"s7","axis":[0.28008995,-0.55524448,0.78310484,-0.01938759,0.97532263,0.21993155,-0.33798684,0.00422655,0.12388314,-0.29809185,-0.05002092,0.19554834,0.05370953,-0.15397384,0.10834261,0.09445097,-0.15797052,0.21087609,0.09285553,-0.29790033,0.1442964,0.18708404,-0.27224924,0.32114762,0.21759541,-0.17890589,0.348474]},{"name":"SilkEase_L03","match":"s8","axis":[0.4305933,-0.87131304,0.23537843,-0.6489219,0.15720052,0.74443829,-0.16738674,0.0033739,0.31870095,-0.10063408,0.30986492,-0.15315519,0.06914399,-0.19589595,-0.01544788,0.10254996,-0.28032994,0.09304877,0.11586543,-0.34337688,-0.02862688,0.08763186,-0.46276883,0.16426228,0.0134026,-0.45431376,0.22428313]},{"name":"SilkEase_L04","match":"s9","axis":[0.7140066,-0.53304765,0.45393256,0.50991407,-0.11432804,0.85259412,-0.18239263,0.01947725,0.30976373,-0.28650877,0.11285223,0.18648619,0.10544452,-0.16762071,0.06424762,0.16694573,-0.23952085,0.1331991,0.12730954,-0.3201621,0.0726039,0.19197904,-0.42884247,0.18627441,0.23321389,-0.43825902,0.26519449]},{"name":"SilkEase_L05","match":"a15","axis":[0.51462578,0.85041999,0.10929846,0.42978573,0.84420791,0.32030801,-0.08454017,0.00619156,0.34987801,-0.12404903,-0.06283616,0.33205941,0.11794268,0.05030982,0.03023725,0.17620086,0.0947455,0.0658046,0.17825779,-0.07852744,0.0532527,0.26839053,-0.04021106,0.13799425,0.31208724,0.05008617,0.1809313]},{"name":"SilkEase_L06","match":"a29","axis":[0.31377952,-0.56539009,0.76280827,-0.07026653,0.97648978,0.20378991,-0.33494412,-0.00819934,0.13170122,-0.29188074,-0.06297157,0.20109753,0.05802619,-0.15367745,0.10332027,0.09764359,-0.15919147,0.20291549,0.09861965,-0.29801209,0.13758503,0.18591538,-0.27717701,0.31049577,0.20956964,-0.185676,0.33726986]},{"name":"SilkEase_L07","match":"a35","axis":[0.14920085,-0.49737486,0.85460947,0.11021801,0.10746346,0.98808076,-0.09217212,0.29353502,0.18692643,0.19017287,0.30087398,-0.05393631,0.01293693,-0.15402517,0.14008563,0.04172402,-0.21996246,0.23150584,0.03459129,-0.30899009,0.17166488,0.0458354,-0.3950358,0.305197,0.04436552,-0.38210064,0.39751346]},{"name":"SilkEase_L08","match":"a37","axis":[0.51921231,-0.82024199,-0.24004511,-0.04235059,-0.41511401,0.90878313,0.01907821,-0.0897952,0.3480989,-0.21035995,0.26931588,0.11321505,0.07441167,-0.19011509,-0.09009189,0.12516859,-0.29296511,-0.05822311,0.11817225,-0.33463293,-0.14265665,0.15762748,-0.4884811,-0.05352933,0.15885881,-0.52381076,0.02385741]},{"name":"SilkEase_L09","match":"a17","axis":[0.87835873,-0.44014927,0.18642574,0.85485682,-0.37181512,0.36190237,-0.06812408,0.01366364,0.35323139,-0.12378906,0.04189021,0.33544222,0.1371658,-0.15397238,0.03121841,0.22190543,-0.22884363,0.05943078,0.17191421,-0.30410493,0.04450214,0.28147297,-0.42394482,0.09271622,0.36877577,-0.45453692,0.13388763]},{"name":"SilkEase_L10","match":"a34","axis":[0.3233804,-0.77763349,0.53917647,0.17206179,-0.32741275,0.92908322,-0.21516884,0.09859938,0.27125732,-0.0568772,0.33183639,0.12747389,0.04603432,-0.19652723,0.0618527,0.09184364,-0.28632879,0.1124812,0.10807029,-0.34087099,-0.02299648,0.14528503,-0.47536588,0.07218121,0.17861761,-0.49190709,0.13496895]},{"name":"SilkEase_L11","match":"a13","axis":[0.92667264,0.32094653,0.19563014,0.84993099,0.35823948,0.38637,-0.07823558,0.01182133,0.35119717,-0.14468931,-0.01201406,0.32942475,0.15592399,-0.04115315,0.03544976,0.24221825,-0.04957812,0.06472127,0.19242516,-0.17852596,0.04664561,0.29160239,-0.2211344,0.09083968,0.36296127,-0.18890976,0.12438498]},{"name":"SilkEase_L12","match":"a19","axis":[0.41244771,-0.81478614,-0.40744378,0.37784425,-0.92338193,0.06781983,0.09635484,-0.1148884,0.32728642,0.0066627,0.02907642,0.358762,0.04718767,-0.20400833,-0.07076753,0.08654667,-0.31385572,-0.11041042,0.05725393,-0.35912155,-0.11055852,0.13343075,-0.49428624,-0.10722723,0.20751857,-0.54546287,-0.05714398]},{"name":"SilkEase_L13","match":"a30","axis":[0.53063612,-0.82119634,0.20990924,0.81022353,-0.4110142,0.41785782,-0.13838608,-0.00447875,0.33230894,-0.15544885,0.02286284,0.32390268,0.07908592,-0.20687843,0.02318461,0.14304195,-0.30520484,0.07037629,0.1071307,-0.36289203,0.01367253,0.18409247,-0.49831238,0.15026464,0.25958109,-0.52413515,0.22845886]},{"name":"SilkEase_L14","match":"a38","axis":[0.51670451,-0.80454802,0.29277796,-0.12495123,-0.15721359,0.97962803,-0.15403761,0.01927175,0.3248092,-0.23319613,0.27389343,0.01421114,0.07410065,-0.19756883,0.01884155,0.13362965,-0.28829302,0.11421187,0.1422935,-0.3536062,0.00897566,0.13105808,-0.4848446,0.1736879,0.08551069,-0.50035731,0.23391574]}],"R":[{"name":"SilkEase_R00","match":"s4","axis":[-1.0,0.0,0.0,-1.0,0.0,-0.0,0.0,0.0,0.36,0.0,0.0,0.36,-0.15714618,-0.08995627,0.0,-0.25023229,-0.12878366,0.0,-0.18390061,-0.23210352,-9.8E-07,-0.29567917,-0.31203111,-2.676E-05,-0.38181373,-0.31084961,-5.676E-05]},{"name":"SilkEase_R01","match":"s3","axis":[-0.45103732,-0.89219201,0.02363786,-0.47556557,-0.81731995,0.3253083,0.01884094,0.0,0.35950663,0.06679556,0.09658343,0.34030867,-0.06669105,-0.21974277,-0.00481513,-0.11232372,-0.32887013,-0.02096424,-0.08647515,-0.37599602,-0.05034926,-0.16477766,-0.50663606,-0.02473596,-0.24375385,-0.55310432,0.04538486]},{"name":"SilkEase_R02","match":"s7","axis":[-0.45407608,-0.73298044,0.50651218,-0.35660023,0.86429346,0.3547296,0.25364957,0.01891496,0.25476287,0.22565551,-0.02167652,0.27966001,-0.06660632,-0.18426598,0.06746717,-0.15056062,-0.21147455,0.14479907,-0.11279176,-0.34018872,0.06438455,-0.26373945,-0.35025843,0.21385817,-0.31509869,-0.26573061,0.24374628]},{"name":"SilkEase_R03","match":"s8","axis":[-0.41816412,-0.87192863,0.25471401,0.15898536,-0.20551829,0.96565309,0.13089254,0.03466907,0.33356438,0.18363565,0.30762996,0.03523854,-0.05261015,-0.20143689,0.00408649,-0.11953054,-0.29896259,0.08544019,-0.10014864,-0.35897724,-0.02449348,-0.12844622,-0.49826366,0.16314439,-0.07084875,-0.52065258,0.23991683]},{"name":"SilkEase_R04","match":"s9","axis":[-0.66940161,-0.73073317,0.13390492,-0.83733504,-0.22851417,0.49664001,0.07267211,-0.00196269,0.3525832,0.15719314,0.09614723,0.30926692,-0.09500671,-0.1945526,0.00923788,-0.17188194,-0.28333223,0.04892548,-0.11620602,-0.34995262,-0.00233304,-0.21512355,-0.47882446,0.08519987,-0.28773767,-0.49897544,0.13308099]},{"name":"SilkEase_R05","match":"a2","axis":[-0.71616487,-0.59980323,0.35685285,-0.79227643,0.33323978,0.51112553,0.16687032,-0.00954534,0.31884664,0.20083653,0.02028726,0.2980824,-0.10397122,-0.17620517,0.04074468,-0.18794095,-0.23467397,0.08981434,-0.12259267,-0.33014267,0.02966009,-0.22568607,-0.41203569,0.10242889,-0.29398586,-0.38384799,0.14061179]},{"name":"SilkEase_R06","match":"a4","axis":[-0.71843588,-0.29874906,0.62817106,-0.03894666,0.98737246,0.15355386,0.24410739,-0.03578344,0.26216623,0.26270351,-0.02767475,0.24458327,-0.14182638,-0.11739892,0.09600982,-0.22122006,-0.09873766,0.16182195,-0.22330784,-0.24060018,0.12435356,-0.34921112,-0.19111201,0.22217065,-0.37286666,-0.10818374,0.22853212]},{"name":"SilkEase_R07","match":"a29","axis":[-0.41328989,-0.74496052,0.52366524,-0.42197843,0.81445279,0.39824723,0.26019569,0.02931769,0.24706007,0.23437086,-0.01205606,0.27299258,-0.05929658,-0.18983973,0.07474355,-0.13772031,-0.22326694,0.15551233,-0.10584656,-0.34950196,0.07575447,-0.21995353,-0.37733421,0.23127258,-0.25992033,-0.30245516,0.27015106]},{"name":"SilkEase_R08","match":"a38","axis":[-0.05784501,-0.95261616,-0.2986242,-0.62258335,-0.32461857,0.71204828,-0.23290621,-0.0691358,0.26565944,0.0127047,0.32303922,0.15838008,0.02845252,-0.21231539,-0.06762505,-0.05607231,-0.326265,-0.07242585,0.01883078,-0.37535855,-0.11557222,-0.11508315,-0.52907888,-0.0185997,-0.16106517,-0.55890786,0.08056669]},{"name":"SilkEase_R09","match":"a37","axis":[-0.52064967,-0.85220523,-0.05167361,-0.42694868,-0.23765069,0.87248895,-0.05160518,0.00993305,0.35614357,0.1575661,0.28439651,0.15456891,-0.05771901,-0.19849909,-0.02506466,-0.15723062,-0.29529483,0.02351596,-0.09922428,-0.35634021,-0.05380953,-0.18077755,-0.48899236,0.10821566,-0.18005209,-0.5074959,0.20802115]},{"name":"SilkEase_R10","match":"a21","axis":[-0.37169053,-0.80919073,-0.45503463,-0.38929672,-0.92086199,0.02147706,-0.12829604,-0.11816184,0.31492524,-0.04476853,0.02723279,0.35616591,-0.0391682,-0.20426138,-0.07946001,-0.07287468,-0.31388915,-0.12457615,-0.04078547,-0.3608319,-0.12424045,-0.11098792,-0.49738068,-0.12566768,-0.18505656,-0.54917512,-0.08127151]},{"name":"SilkEase_R11","match":"a25","axis":[-0.82118001,-0.46158341,0.33556543,-0.61193948,-0.09653068,0.78499165,0.14016027,-0.00836353,0.33148929,0.27237057,0.07839207,0.22196611,-0.11999125,-0.15763845,0.04736508,-0.19103045,-0.22436009,0.1018025,-0.1371086,-0.30821314,0.05417554,-0.21334287,-0.41237582,0.13580595,-0.26319701,-0.41988033,0.19965597]},{"name":"SilkEase_R12","match":"a19","axis":[-0.58112303,-0.79917616,0.1536668,-0.23838547,-0.68656904,0.68687358,0.15848328,-0.05396094,0.31870247,0.13729011,0.21033888,0.25789335,-0.08098387,-0.19741636,0.00472901,-0.13489607,-0.29777321,0.01960344,-0.11886084,-0.35322065,-0.03187559,-0.18889793,-0.48460047,0.02457453,-0.23958724,-0.52889413,0.11385384]},{"name":"SilkEase_R13","match":"a3","axis":[-0.74284343,-0.43845493,0.50590603,-0.44678011,0.79812437,0.40420914,0.21064951,-0.02090633,0.29118673,0.23684094,-0.00470739,0.27107971,-0.12744526,-0.14766671,0.06786945,-0.21145524,-0.16684302,0.13094785,-0.16921688,-0.29631791,0.07324372,-0.28117061,-0.32196481,0.16958083,-0.32244043,-0.26025546,0.2005224]},{"name":"SilkEase_R14","match":"a8","axis":[-0.57376732,-0.81842544,0.03115857,-0.76815698,-0.57162346,0.28841198,0.07671116,-0.04047736,0.34939516,0.11514562,0.01714382,0.34065756,-0.08180634,-0.20677989,-0.00708249,-0.15173023,-0.30991093,0.01398101,-0.10579584,-0.36452661,-0.01496803,-0.21486814,-0.50525462,0.07346138,-0.31149608,-0.54093839,0.14084214]}]};
const quietCloth={"held":{"L":{"a":[0.45231092,-0.8900418,0.05692466],"b":[0.67776808,0.68617791,0.26417856],"offset":[[0,0,0],[-0.01968743,-0.0105252,-0.00813407],[-0.04474415,-0.02392091,-0.01848651],[0,0,0],[-0.02212518,-0.01498725,-0.00991059],[-0.04959993,-0.03512394,-0.02258903],[0,0,0],[-0.02171917,-0.02614802,-0.01269273],[-0.04013897,-0.06393433,-0.0298353],[0,0,0],[-0.01699952,-0.04442217,-0.01208984],[0.00193433,-0.107815,-0.03695158],[0.00039114,0.00020778,0.00114715],[-0.00191266,-0.06762802,-0.00101634],[0.02391807,-0.14391411,-0.04569425],[-0.00141003,0.00246291,0.0056812],[-0.00366156,-0.08487213,-0.00659081],[0.03438474,-0.16960691,-0.06231473],[-0.00472732,0.01053934,0.01194452],[-0.00029929,-0.09635421,-0.00912057],[0.04894486,-0.19020157,-0.06785944],[-0.00218989,0.02728946,0.01452954],[0.01419523,-0.09229221,-0.00513196],[0.06059298,-0.20042613,-0.05052586],[0.00812499,0.03859664,0.00978019],[0.04908561,-0.08455055,0.00085273],[0.07682249,-0.21307929,-0.02699232],[0.01192707,0.03109624,0.00849309],[0.05576883,-0.086863,0.01565875],[0.0886479,-0.24177301,0.00268194],[0.00974368,0.01472932,0.00491957],[0.05728813,-0.10978577,0.01899387],[0.09988134,-0.27649753,0.02224412],[0.00165817,0.00485682,0.00095036],[0.05176691,-0.12553192,0.01952738],[0.11068334,-0.29624792,0.03783881],[-0.00046793,0.00025895,-0.00011695],[0.0548145,-0.1334976,0.02146189],[0.11876971,-0.30827838,0.04571465],[-0.00238644,-0.00235558,-0.00092482],[0.05619215,-0.13895704,0.02314512],[0.12276152,-0.31602372,0.05041288],[-0.00554036,-0.00560764,-0.00215938],[0.05418301,-0.14299943,0.02362336],[0.12169193,-0.32102994,0.05238341],[-0.00871544,-0.00882358,-0.00339708],[0.05006063,-0.14530325,0.02294704],[0.11682684,-0.32228907,0.05205837],[-0.0105049,-0.01063525,-0.00409457],[0.04583692,-0.14547042,0.02177252],[0.1110095,-0.31936914,0.05045495]]},"R":{"a":[-0.30056686,-0.94303523,0.1426328],"b":[-0.34987672,0.58032783,0.73539505],"offset":[[0,0,0],[0.01001905,-0.006309,-0.02059982],[0.02277058,-0.01433863,-0.04681778],[0,0,0],[0.01157341,-0.00996208,-0.02407226],[0.02609666,-0.02372,-0.05441006],[0,0,0],[0.0127414,-0.02022427,-0.02745644],[0.02367465,-0.05133319,-0.0629073],[0,0,0],[0.00703417,-0.03936989,-0.0247155],[-0.00920539,-0.10007683,-0.0775376],[-0.00186864,0.00080186,0.00158689],[0.00541984,-0.05348872,-0.03459967],[-0.00173956,-0.13616294,-0.07837008],[-0.00145292,0.00610362,0.0054953],[0.02390267,-0.06667672,-0.02752331],[0.01254638,-0.16067234,-0.0923323],[0.00742731,0.01801238,0.01430627],[0.03064466,-0.07534956,-0.03544267],[0.00816652,-0.18434365,-0.09160566],[0.0106107,0.03071846,0.01898439],[0.02130683,-0.07718192,-0.03717918],[-0.00171856,-0.19786579,-0.0708009],[-0.00221689,0.03739144,0.0223984],[-0.02286912,-0.08232007,-0.00271611],[-0.01802543,-0.21410787,-0.04057407],[-0.00520894,0.02870946,0.02331767],[-0.02357421,-0.09110901,0.01556543],[-0.03223116,-0.246151,-0.00278557],[-0.00603085,0.01416535,0.01648746],[-0.02554306,-0.11588614,0.01716601],[-0.04582528,-0.28340218,0.02588246],[-0.00266199,0.00711487,0.00652732],[-0.02889457,-0.12996409,0.02672645],[-0.05694746,-0.30526573,0.05327308],[0.00029648,0.00081697,-0.00017706],[-0.0300219,-0.1386986,0.03300118],[-0.06376835,-0.31838254,0.07023446],[0.0013132,-0.00203397,-0.00271126],[-0.03007961,-0.14440418,0.03603642],[-0.06727909,-0.32645369,0.0794455],[0.00304105,-0.00503798,-0.00638982],[-0.02884991,-0.14816813,0.03533475],[-0.06710062,-0.33103061,0.08132879],[0.00478372,-0.00793451,-0.01005472],[-0.02658804,-0.14994709,0.03224273],[-0.06450073,-0.33158006,0.07841805],[0.00576594,-0.00956375,-0.01211924],[-0.02420656,-0.14965499,0.02864421],[-0.06121037,-0.32804422,0.0738606]]}},"rest":{"L":{"a":[0.45103732,-0.89219201,0.02363786],"b":[0.47556557,-0.81731995,0.3253083],"offset":[[0,0,0],[-0.02116943,-0.01073135,-0.00110944],[-0.04811234,-0.02438944,-0.00252146],[0,0,0],[-0.02408609,-0.01514099,-0.00176867],[-0.05413856,-0.03543095,-0.00421705],[0.00001312,-0.00002438,0.00000122],[-0.0235754,-0.02717917,-0.00418427],[-0.04742225,-0.06468787,-0.01081206],[0.00000689,0.00001705,0.00001412],[-0.01831086,-0.04442572,-0.00710781],[-0.01787111,-0.10832851,-0.02120208],[0.00004273,0.00014263,0.0001261],[-0.01179371,-0.0604209,-0.00672812],[-0.00750548,-0.14792662,-0.0281208],[0.00020111,0.00074409,0.00069425],[-0.006669,-0.07631166,-0.00713167],[-0.00016881,-0.18428932,-0.03804263],[0.00017817,0.00224237,0.0023378],[-0.00339476,-0.09105074,-0.00993594],[0.00482959,-0.21603982,-0.04928492],[-0.00050929,0.00409954,0.00631453],[-0.0044502,-0.10266039,-0.01419877],[0.00824941,-0.240361,-0.05923578],[-0.00128397,0.00403335,0.00947517],[-0.0046833,-0.11200079,-0.02188729],[0.009635,-0.25684477,-0.06857714],[-0.00123567,0.00226726,0.00894899],[-0.00260846,-0.11930064,-0.03304996],[0.01305923,-0.26802668,-0.07677907],[-0.00117176,0.00072289,0.00529585],[0.00036081,-0.12481487,-0.04305545],[0.01646934,-0.27531539,-0.08038985],[-0.00078228,0.00023052,0.00217921],[0.00251697,-0.12834192,-0.04699341],[0.02417032,-0.27876486,-0.07464067],[-0.0002509,0.00005987,0.00064053],[0.00459227,-0.13019473,-0.04682793],[0.03494933,-0.2793319,-0.06372158],[-0.00006112,0.00001426,0.00013992],[0.00599287,-0.13050186,-0.04438516],[0.04688425,-0.27700788,-0.05122383],[-0.00005525,0.00008269,-0.00001579],[0.00812522,-0.12925002,-0.04066873],[0.05917509,-0.2718478,-0.03849658],[-0.00012308,0.00021102,-0.00008334],[0.01051586,-0.12575702,-0.03676165],[0.06924887,-0.26201107,-0.02718447],[-0.0000019,0.00000327,-0.0000013],[0.0130485,-0.12065876,-0.03283523],[0.07358144,-0.24787292,-0.01963253]]},"R":{"a":[-0.45103732,-0.89219201,0.02363786],"b":[-0.47556557,-0.81731995,0.3253083],"offset":[[0,0,0],[0.02116943,-0.01073135,-0.00110944],[0.04811234,-0.02438944,-0.00252146],[0,0,0],[0.02408609,-0.01514099,-0.00176867],[0.05413856,-0.03543095,-0.00421705],[-0.0000131,-0.0000241,0.00000146],[0.02357477,-0.02715726,-0.00418746],[0.04766327,-0.06468988,-0.01025879],[-0.00000812,0.00002296,0.00001666],[0.01816756,-0.04437588,-0.00708006],[0.01799825,-0.10835273,-0.01936486],[-0.00005739,0.00018943,0.00013743],[0.01125676,-0.0604958,-0.00650171],[0.00586104,-0.14809187,-0.02752752],[-0.00027793,0.00098468,0.00075132],[0.00566941,-0.07683338,-0.00658512],[-0.00112529,-0.18470852,-0.03761402],[-0.00058679,0.00288433,0.0021736],[0.00226189,-0.09203341,-0.0092507],[-0.0054406,-0.21660178,-0.04882216],[-0.00029153,0.00503294,0.00571353],[0.0035374,-0.10389795,-0.0136869],[-0.00818718,-0.24091631,-0.05869201],[0.00058095,0.00486975,0.00956598],[0.00379839,-0.11327741,-0.02155322],[-0.00927092,-0.25722436,-0.06810124],[0.0004295,0.00293589,0.00921008],[0.00170431,-0.12021174,-0.03301895],[-0.01247444,-0.26826055,-0.07649171],[-0.00016714,0.00126035,0.00483096],[-0.00121869,-0.12523142,-0.04304074],[-0.0160763,-0.27544234,-0.08029725],[-0.00002608,0.00048363,0.0017802],[-0.00326446,-0.12853886,-0.04696253],[-0.02385069,-0.27881035,-0.07471754],[-0.00000897,0.00014072,0.00049102],[-0.00516658,-0.13025539,-0.04674774],[-0.03482654,-0.27935821,-0.06383225],[-0.00000163,0.00003254,0.00010219],[-0.00640729,-0.13047902,-0.04426945],[-0.04686455,-0.2770168,-0.05129855],[0.00004718,0.00008498,-0.00002106],[-0.00811541,-0.12920717,-0.04072529],[-0.05915919,-0.27184929,-0.03854143],[0.00012275,0.00021112,-0.00008357],[-0.0104702,-0.12573976,-0.03679695],[-0.06923787,-0.26201119,-0.02719318],[0.0000019,0.00000327,-0.0000013],[-0.0130485,-0.12065876,-0.03283523],[-0.07358144,-0.24787292,-0.01963253]]}}};
// Suppress discontinuous body-contact offsets without low-passing the hand.
// A cloth point follows the moving bones immediately. Only the small offset
// from the two arm segments is filtered in a torso-local coordinate frame.
function settleOffsets(history,key,owner,step,posed,held,arm,elbow,wrist,Q,read,write){
 const s=key==='L'?1:-1, inv=Q.clone().invert();
 const a=elbow.clone().sub(arm).normalize(),b=wrist.clone().sub(elbow).normalize();
 const localA=a.clone().applyQuaternion(inv),localB=b.clone().applyQuaternion(inv);
 const ref=quietCloth[held?'held':'rest'][key];
 const q=V3(),root=V3(),contact=V3(),previous=V3(),blend=V3();
 const smooth=(l,h,z)=>{const t=Math.min(1,Math.max(0,(z-l)/(h-l)));return t*t*(3.-2.*t)};
 const delta=localA.distanceToSquared(q.fromArray(ref.a))+.65*localB.distanceToSquared(q.fromArray(ref.b));
 const passive=held?.973:Math.exp(-4.9*delta)*smooth(.4,.79,-localA.y)*smooth(.26,.82,-localB.y);
 const active=history.enabled&&(step>0&&step<.09)&&history.owner===owner&&history.held===held;
 const rate=held?19:27;
 const dt=Math.max(.0005,step),x=rate*dt,decay=Math.exp(-x);
 if(!history.rows)history.rows=[];
 const all=history.rows;
 for(let i=2;i<=16;i++){
   const t=i/16;
   root.copy(arm).addScaledVector(a,.016+.404*t);
   root.lerp(q.copy(elbow).addScaledVector(b,.404*t-.206506),smooth(.376,.645,t));
   for(let j=0;j<3;j++){
      const idx=i*3+j;
      const w=smooth(.055,.25,t)*(1.-smooth(j===0?.72:.79,1.,t));
      if(!w)continue;
      const state=all[idx]||(all[idx]={value:V3(),velocity:V3(),sample:V3()});
      const now=read(i,j);
      contact.copy(now).sub(root).applyQuaternion(inv);
      const amount=passive*w*(held?1:[.986,.693,.37][j]);
      contact.lerp(q.fromArray(ref.offset[idx]),amount);
      if(!active||contact.distanceToSquared(state.sample)>.0225){
         state.value.copy(contact);state.velocity.set(0,0,0)
      }else{
         // Closed form of a critically damped oscillator. A non-zero
         // offset in excess of the cap never feeds back into the elbow.
         previous.copy(state.value).sub(contact);
         blend.copy(state.velocity).addScaledVector(previous,rate).multiplyScalar(dt);
         state.velocity.addScaledVector(blend,-rate).multiplyScalar(decay);
         previous.add(blend).multiplyScalar(decay);
         previous.clampLength(0,[.013,.0135,.017][j]);
         state.value.copy(contact).add(previous);
      }
      state.sample.copy(contact);
      const response=held?.967:[.917,.736,.56][j];
      q.copy(contact).lerp(state.value,response*w).applyQuaternion(Q).add(root);
      write(i,j,q)
   }
 }
 history.owner=owner;history.enabled=posed;history.held=held;
}
function settleClothHistory(bag,ps,id,dt,held,P,E,H,springs){
 const surface=['top','mid','tip'],matrix=bag.chest.matrixWorld.clone();
 const q=bag.chest.getWorldQuaternion(bag.chest.quaternion.clone());
 const v=V3();
 if(!ps.glide)ps.glide={};
 settleOffsets(ps.glide,id,state.take,springs?dt:0,springs,held,P,E,H,q,
    (i,j)=>ps[i][surface[j]].getWorldPosition(v),
    (i,j,p)=>{const b=ps[i][surface[j]];b.position.copy(p).applyMatrix4(matrix.copy(b.parent.matrixWorld).invert());b.updateMatrixWorld(true)}
 );
}
async function equipInari(v,idx){
 const load=async (key,json)=>{
    if(json)return flowLibrary.garment[key];
    if(key==='Inari.pak')return archive246(once246(flowLibrary.garment,key));
    return convertBytes(once246(flowLibrary.garment,key));
 };
 await addFestival(v,idx,load)
}
async function toggleProp(id){
 if(id==='loose'){state.bare=false;state.loose=true;if(state.hair!==1)return switchHair(1);wardrobe();advance(0);drawControls();draw();return}
 if(state.outfit!=='inari')return;
 if(id==='fan'){
   if(['openFan','openPalm'].includes(state.take)){state.fan=!state.fan;idleSwitch239();wardrobe();drawControls();return}if(state.take==='guest'){state.fan=false;idleSwitch239();wardrobe();drawControls();return}
    const carrying=useFan();
   touch.stop(true);state.fan=!carrying;
   if(!carrying&&!['festival','idle'].includes(state.take))await take('idle',2.8,false)
 }else{
  state[id]=!state[id];
  if(id==='fox'&&state.fox)state.Audio=state.Bands=state.Ume=state.Ears=false;
 }
 wardrobe();advance(0);drawControls();draw()
}
function cafeOn(){return state.outfit==='cafe'}
function cafeHatAllowed(){return !state.bare&&state.cafeTrim&&!state.Audio&&!state.Ears&&!state.Bands}
function teaBob(){return state.hair===2&&state.weave}
function teaTwin(){return state.hair===0&&state.weave}
function cafeBody(o,k){
 if(k==='Body')return /^(Pinna_|Head_Neck|Hand_|Deltoid_|Leg_)/.test(o.name);
 if(k==='Foundation')return /^(Frame_Arm_|Frame_Torso|Frame_Calf_)/.test(o.name);
 if(k==='Lining')return o.name==='Stage_Lining';
 if(k in addon)return state[k]&&k!=='Ume';
 return k==='Hair'||k==='Base'||k==='Face'||k==='InariHair'||k.startsWith('Cafe')
}
function cafePose(){
 if(!cafeOn()||touch?.active||state.take!=='idle')return;
 const bone=n=>avatar.humanoid.getNormalizedBoneNode(n),s=(actor?.time||0)*Math.PI/3;
 const cfg=flowLibrary.garment['config.json'].cafeRest;
 bone('hips').position.set(0,.853,0);
 for(const key of ['hips','spine','chest','upperChest','neck','head','leftShoulder','rightShoulder'])bone(key)?.quaternion.identity();
 for(const side of ['left','right'])for(const f of ['Thumb','Index','Middle','Ring','Little'])for(const part of ['Metacarpal','Proximal','Intermediate','Distal'])bone(side+f+part)?.quaternion.identity();
 for(const [k,q]of Object.entries(cfg))bone(k)?.quaternion.fromArray(q);
 bone('upperChest').rotateY(.005*Math.sin(s));bone('head').rotateX(.006*Math.cos(s));bone('head').rotateY(-.01*Math.sin(s));
}
function cafePhysics(v,dt){
 if(!cafeOn())return;
 const ctx=vTables.get(v);if(!ctx)return;
 if(!ctx.cafe)ctx.cafe={rails:ctx.bones.filter(b=>b.name.startsWith('CafeSk_')),ties:ctx.bones.filter(b=>b.name.startsWith('CafeTie_')),clip:flowLibrary.garment['config.json'].cafeMotion};
 const {rails,ties,clip:curves}=ctx.cafe,now=actor?.time||0;
 // The sleeves must follow a paused pose and manual posing, even with secondary motion turned off.
 if(!ctx.cafe.sleeves)ctx.cafe.sleeves=ctx.objects.filter(o=>o.name.startsWith('Cafe_')&&o.morphTargetInfluences?.length);
 const angleCorrectives={};
 const world=n=>v.humanoid.getRawBoneNode(n).getWorldPosition(new T.Vector3());
 const up=world('neck').sub(world('upperChest')).normalize();
 const forward=world('leftShoulder').sub(world('rightShoulder')).normalize().cross(up);
 for(const [lr,side] of [['L','left'],['R','right']]){
   const elbow=world(side+'LowerArm'),upper=elbow.clone().sub(world(side+'UpperArm')).normalize();
   const forearm=world(side+'Hand').sub(elbow).normalize();
   const start=world(side+'UpperArm'),swing=forward.dot(upper);
   const contact=start.clone().lerp(elbow,.35).sub(world(side+'Shoulder')).dot(up)/Math.max(start.distanceTo(elbow),.001);
   angleCorrectives['CafeClose_'+lr]=T.MathUtils.smoothstep(-contact,.296,.366);
   angleCorrectives['CafeFront_'+lr]=T.MathUtils.smoothstep(swing,.155,.485);
   angleCorrectives['CafeBack_'+lr]=T.MathUtils.smoothstep(-swing,.045,.292);
   angleCorrectives['CafeLift_'+lr]=T.MathUtils.smoothstep(upper.dot(up),-.83,.24);
   angleCorrectives['CafeFold_'+lr]=T.MathUtils.smoothstep(-forearm.dot(upper),-.68,.345)
 }
 for(const o of ctx.cafe.sleeves)for(const [k,i] of Object.entries(o.morphTargetDictionary)){
   if(k in angleCorrectives)o.morphTargetInfluences[i]=angleCorrectives[k]
 }
 ctx.cafe.correctives=angleCorrectives;
 const known=Object.hasOwn(curves,state.take)||state.take==='run'||state.take==='stride',tape=state.take==='run'||state.take==='stride'?curves.walk:known?curves[state.take]:curves.step;let phase=now*30,weight=known?1:state.take==='idle'?.046:.24;
 if(state.take==='idle')phase=now*20;
 if(state.take==='walk'||state.take==='run'){phase=now*tape.length/(state.take==='run'?17/24:1.125);weight=state.take==='run'?1:.80}
 if(state.take==='stride'){const [step,move,fast]=stride240();phase=step*tape.length;weight=.04+move*(.76+.2*fast)}
 if(state.take==='notice'||story241[state.take]){phase=now*30;weight=.053}
 const a=Math.floor(phase)%tape.length,b=(a+1)%tape.length,f=phase%1;
 const aux=new T.Quaternion(),identity=new T.Quaternion(),q=new T.Quaternion(),r=new T.Quaternion();
 const g=v.humanoid.getRawBoneNode('hips');g.updateWorldMatrix(true,false);
 const axis=new T.Vector3(0,-1,0).applyQuaternion(g.getWorldQuaternion(q).invert());
 const gravityX=-axis.z,gravityZ=axis.x;
 const speed=touch239.get(v)?.rate||0;
 const free=state.springs&&state.take!=='T'&&state.take!=='A';
 if(!free)weight=0;
 const damp=(it,x,z,rate)=>{
    if(dt>0&&dt<.25){
       const step=Math.ceil(dt*120),h=dt/step;
       for(let j=0;j<step;j++){
          it.w.x+=(x-it.p.x)*h*rate*rate;it.w.z+=(z-it.p.z)*h*rate*rate;
          it.w.multiplyScalar(Math.exp(-h*rate*1.26));it.p.addScaledVector(it.w,h)
       }
    }else{it.p.set(x,0,z);it.w.set(0,0,0)}
 };
 const lift242=supportTea242(v,g);
 for(let j=0;j<rails.length;j++){
    const it=rails[j],row=j%4;
    const val=known||!free?0:row*.057;
    damp(it,gravityX*val*1.17,gravityZ*val*1.17,10.6);
    it.b.quaternion.fromArray(tape[a][j]).slerp(aux.fromArray(tape[b][j]),f).slerp(identity,1-weight);
    if(val>0)it.b.quaternion.multiply(r.setFromEuler(new T.Euler(it.p.x,0,it.p.z)));
    if(free)flounce239(v,it,row,j,known,r);
    clearKnees242(lift242,it,row,j);
    if(state.take==='openTea')liftTea242(it,row,now,T,T.MathUtils.smoothstep);
 }
 const head=v.humanoid.getRawBoneNode('head');head.updateWorldMatrix(true,false);
 const down=new T.Vector3(0,-1,0).applyQuaternion(head.getWorldQuaternion(q).invert());
 for(const it of ties){
   const dir=it.origin[0]<0?-1:1;
   damp(it,free?-.43*down.z:0,free?down.x*.51-.029*speed+dir*.022*Math.sin(now*3):0,13.);
   it.b.rotation.set(it.p.x,0,it.p.z)
 }
 for(let i=0;i<rails.length;i+=4)rails[i].b.updateMatrixWorld(true);
 for(const it of ties)it.b.updateMatrixWorld(true)
}
function updateCafe(){}
async function cafeControl(id){
 if(id==='cafeTrim'){
   const had=cafeHatAllowed();state.cafeTrim=!had;
   if(!had)state.Audio=state.Bands=state.Ears=state.Ume=false;
 }else if(id==='cafeShort'||id==='cafePair'||id==='cafeBob'){
   const short=id==='cafeShort';state.loose=short;state.weave=!short;state.bare=false;
   state.cafeTrim=true;state.Audio=state.Bands=state.Ears=state.Ume=false;
   const idx=id==='cafeBob'?2:+short;
   if(state.hair!==idx)await switchHair(idx)
 }else{
  const key=({cafeWalk:'walk',cafeWave:'salute',cafeReach:'crane',cafeStep:'tiles',cafeMain:'idle'})[id];
  if(!key)return;touch.stop(true);await take(key,key==='idle'?2.8:0,true);focus('full');
 }
 wardrobe();advance(0);drawControls();draw()
}

// One mounted wardrobe per active avatar. Changing clothes reuses the current mixer, time and camera.
async function archive246(raw){return raw}
function once246(book,key){const value=book[key];delete book[key];return value}
function first246(){return once246(edition,'main')}
const readArchive=archive246;
const actionBank=new WeakMap();
let baseIdle=null;
async function preparedAction(id,character){
 id=variant240(id);
 let a=actionBank.get(character);
 if(!a){a=new Map();actionBank.set(character,a)}
 if(!a.has(id)){
   const job=getAction(read(id),character).catch(e=>{a.delete(id);throw e});a.set(id,job)
 }
 return a.get(id)
}
function clearDressedPose(){
 if(baseIdle&&baseIdle.rig===avatar){
    for(const [bone,p,q]of baseIdle.bones){bone.position.copy(p);bone.quaternion.copy(q)}
 }
 baseIdle=null
}
function saveDressedPose(){
 if(!avatar||touch?.active||!['idle','festival'].includes(state.take))return;
 const pack=[];
 for(const n of Object.values(avatar.humanoid.normalizedHumanBones)){
   const b=n.node;pack.push([b,b.position.clone(),b.quaternion.clone()])
 }
 baseIdle={rig:avatar,bones:pack}
}
function syncShelf(){
 const names=['演出服','练习服','朱绳红梅','稻荷铃祭','蜜栗茶会'];
 const i=['dress','practice','shrine','inari','cafe'].indexOf(state.outfit);
 const t=document.querySelector('aside h1');
 t.textContent=names[i];
 $('#foxTag').textContent='MIKU　/　0'+(i+1);
 $('#hairName').textContent=hairTitles245[cut245()];
 const label239=names239();
 const slot239=$('#takeMenu').querySelector('option[value="idle"]');if(slot239)slot239.textContent=label239;
 for(const b of $$('[data-take="idle"]')){b.title=label239;const txt=b.querySelector('strong,span');if(txt)txt.textContent=label239;else if(!b.children.length)b.textContent=label239}
 $('#takeMenu').value=Object.hasOwn(takes,state.take)?state.take:'other';
 $('#takeMenu').options[0].textContent=$('#status').textContent;
 $('#tip').textContent='拖动旋转　·　滚轮缩放　·　右键平移　·　双击复位';
 syncParts245();
 $('#tag').textContent=(isHD?'高清':'流畅')+' · ETHER';
}
async function takeFromShelf(id){
 if(!id||id==='other')return;
 if(story241[id])await fit241(id);
 touch?.stop(true);
 await take(id,id==='idle'?2.8:0,true);
 wardrobe();advance(0);
 if(id==='notice')focus('story240');else if(story241[id]||['full','story240'].includes(state.view))focus('full');
 drawControls();dirty=true
}
const attentionJoints242=new WeakMap();
function eyes242(v,track){
 const {id,t,w}=stage241();
 if(id!=='tiles'||w<.0001||!track||state.face!=='auto'&&!touch?.active)return;
 const i=Math.min(599.9999,Math.max(0,t*60)),k=i|0;
 const read=key=>T.MathUtils.lerp(track[key][k],track[key][k+1],i-k);
 const m=1-read('_squint'),sx=read('_aimX')*m,sy=read('_aimY')*m;
 let pair=attentionJoints242.get(v);
 if(!pair){pair=['L','R'].map(side=>v.scene.getObjectByName('Eyes_'+side+'_Lagoon'));attentionJoints242.set(v,pair)}
 for(const o of pair){
  const lookup=o.morphTargetDictionary,val=o.morphTargetInfluences;
  for(const [key,z] of [['lookLeft',sx],['lookRight',-sx],['lookUp',sy],['lookDown',-sy]]){
   const ix=lookup[key]; if(ix!==undefined)val[ix]=T.MathUtils.lerp(val[ix],Math.max(0,z),w)
  }
 }
}

// An opaque inner knit under the concert gauntlet at the bend. The strip is
// the same skinned surface as the arm with a thin offset along its normals.
// No original face or vertex is discarded, including under the costume.
function lineCuffs242(v){
 const inserted=[];
 for(const side of ['L','R']){
  const arm=v.scene.getObjectByName('Frame_Arm_'+side);
  const mesh=arm.geometry.clone(),p=mesh.getAttribute('position'),idx=mesh.getIndex(),norm=mesh.getAttribute('normal');
  const inside=[],n=idx?.count??p.count,at=i=>idx?idx.getX(i):i;
  const factor=T.MathUtils.smoothstep;
  for(let j=0;j<n;j+=3){
   const face=[at(j),at(j+1),at(j+2)];
   if(face.every(i=>Math.abs(p.getX(i))>.236&&Math.abs(p.getX(i))<.441))inside.push(...face)
  }
  mesh.setIndex(inside);mesh.clearGroups();mesh.setDrawRange(0,inside.length);
  const d=new T.Vector3();
  for(let j=0;j<p.count;j++){
   const x=Math.abs(p.getX(j)),width=.0042*factor(x,.236,.261)*(1.-factor(x,.41,.448));
   d.fromBufferAttribute(norm,j).multiplyScalar(width);
   p.setXYZ(j,p.getX(j)+d.x,p.getY(j)+d.y,p.getZ(j)+d.z)
  }
  const shade=new T.MeshStandardMaterial({color:0x2d3149,roughness:.68,metalness:.036,side:T.DoubleSide});
  shade.name='Gauntlet242.Inner';
  const child=arm.clone(false);
  child.geometry=mesh;child.material=shade;child.name='Gauntlet242_Lining_'+side;
  child.userData={};child.morphTargetInfluences=arm.morphTargetInfluences;child.skeleton=arm.skeleton;
  child.visible=state.outfit==='dress';child.frustumCulled=false;
  arm.parent.add(child);inserted.push(child);
 }
 return inserted
}

const cuffState242=new WeakMap();
function installCuffs242(v){
 if(cuffState242.has(v))return;
 rebindCuff242(v,bindElbows242(v));
 const cuffs=['L','R'].map(s=>v.scene.getObjectByName('Sleeve_'+s));
 const suppress=cuffs.map(o=>Object.entries(o.morphTargetDictionary||{}).filter(([k])=>k.startsWith('Elbow')).map(([k,i])=>i));
 cuffState242.set(v,{cuffs,suppress,liners:lineCuffs242(v)});
 dressCuffs242(v)
}
function dressCuffs242(v){
 const data=cuffState242.get(v);if(!data)return;
 const stage=state.outfit==='dress';
 for(const ob of data.liners)ob.visible=stage;
 coverCostume242(v,stage)
}
function alignCuffs242(v){
 const info=cuffState242.get(v);
 if(!info||state.outfit!=='dress')return;
 for(let k=0;k<2;k++)for(const j of info.suppress[k])info.cuffs[k].morphTargetInfluences[j]=0
}

function rebindCuff242(v,models){
 const restore=[];
 for(const {sign,hub,carriers}of models){
  const ob=v.scene.getObjectByName('Sleeve_'+(sign===1?'L':'R'));
  if(!ob)continue;
  const original=ob.skeleton,I=ob.geometry.getAttribute('skinIndex'),W=ob.geometry.getAttribute('skinWeight'),pos=ob.geometry.getAttribute('position');
  if(original.bones.some(b=>b.name.startsWith('Bend242_')))continue;
  const inverses=original.boneInverses.slice(),base=original.bones.length;
  for(const off of section242)inverses.push(new T.Matrix4().makeTranslation(-hub.x-sign*off*.001,-hub.y,-hub.z));
  const S=new T.Skeleton(original.bones.concat(carriers),inverses);
  const idx=new T.Uint16BufferAttribute(new Uint16Array(I.array),4),weight=new T.Float32BufferAttribute(new Float32Array(W.array),4);
  const xs=section242,N=xs.length;
  for(let n=0;n<pos.count;n++){
    const t=(pos.getX(n)-hub.x)*1000*sign;
    if(t<=-75||t>=113.)continue;
    const portion=T.MathUtils.smoothstep(t,-75,-37)*(1-T.MathUtils.smoothstep(t,61.,113.));
    let m=0;while(m<N-2&&t>=xs[m+1])m++;
    const x=(t-xs[m])/(xs[m+1]-xs[m]),l=1-x;
    const w=[l*l*l/6,(4-6*x*x+3*x*x*x)/6,(1+3*x+3*x*x-3*x*x*x)/6,x*x*x/6];
    const buf=[];
    for(let j=0;j<4;j++){
     buf.push([base+m-1+j,w[j]*portion]);
     buf.push([I.array[4*n+j],W.array[4*n+j]*(1.-portion)])
    }
    buf.sort((a,b)=>b[1]-a[1]);
    const frame=buf.slice(0,4),sum=frame.reduce((s,x)=>s+x[1],0);
    idx.setXYZW(n,...frame.map(p=>p[0]));weight.setXYZW(n,...frame.map(p=>p[1]/sum))
  }
  ob.geometry.setAttribute('skinIndex',idx);ob.geometry.setAttribute('skinWeight',weight);ob.skeleton=S;
  restore.push(()=>{ob.skeleton=original;ob.geometry.setAttribute('skinIndex',I);ob.geometry.setAttribute('skinWeight',W);S.dispose()})
 }
 return ()=>restore.forEach(f=>f())
}

// Never remove any vertices from the source arm. Swap only the render
// index of the fully opaque part under the stage costume's gauntlets.
const concertCoverage242=new WeakMap();
function coverCostume242(v,enabled){
 let data=concertCoverage242.get(v);
 if(!data){
  data=[];
  for(const lab of ['L','R']){
    const ob=v.scene.getObjectByName('Frame_Arm_'+lab),g=ob.geometry;
    const p=g.getAttribute('position'),idx=g.getIndex();
    if(g.groups.length>1)throw Error('Unexpected arm material groups');
    const visible=[],n=idx?.count??p.count,at=i=>idx?idx.getX(i):i;
    for(let i=0;i<n;i+=3){
      const f=[at(i),at(i+1),at(i+2)];
      if(f.every(k=>{const x=Math.abs(p.getX(k));return x>.258&&x<.434}))continue;
      visible.push(...f)
    }
    data.push({g,original:idx,active:new T.Uint16BufferAttribute(visible,1)})
  }
  concertCoverage242.set(v,data)
 }
 for(const r of data){
   const idx=enabled?r.active:r.original;
   if(r.g.getIndex()!==idx)r.g.setIndex(idx)
 }
}

// Overlay reference-derived heading only during the travelling hop.
// Restore simulation matrices before every spring step, including paused seeks.
const winds242=new WeakMap();
function clearWind242(v){
 const rec=winds242.get(v);
 if(!rec?.active)return;
 for(const x of rec.items)if(x.saved){x.j.quaternion.copy(x.local);if(x.type)x.j.position.copy(x.base)};
 for(const j of rec.roots)j.updateMatrixWorld(true);
 rec.active=false;
}
function driveWind242(v,tape){
 const {id,t,w}=stage241();if(id!=='tiles'||!w||!state.springs)return;
 const f=t*24+10,S=T.MathUtils.smoothstep;
 let cache=winds242.get(v);
 if(!cache){
  const roots=[],items=[];
  const add=(name,type,i,side)=>{
    const j=v.scene.getObjectByName(name);if(!j)return;
    if(!i)roots.push(j);
    items.push({i,side,j,type,base:new T.Vector3(),local:new T.Quaternion(),world:new T.Quaternion()})
  };
  for(const s of ['L','R'])for(let i=0;i<13;i++)add('Twin'+s+'_'+String(i).padStart(2,'0'),0,i,s);
  for(let p=0;p<14;p++)for(let i=0;i<3;i++)add('Pleat'+String(p).padStart(2,'0')+'_0'+i,1,i,p);
  for(let i=0;i<6;i++)add('Tie_0'+i,2,i,0);
  winds242.set(v,cache={roots,items,active:false})
 }
 const h=w*S(f,26,48)*(1-S(f,211,235))*(state.outfit==='dress'||state.outfit==='practice'?.976:.849);
 const sample=Math.min(599.99999,t*60),k=sample|0,a=sample-k;
 const target=new T.Quaternion(),parent=new T.Quaternion(),r=new T.Quaternion();
 const offset=v.scene.getWorldQuaternion(new T.Quaternion());
 const g=(at,sig)=>Math.exp(-.5*((f-at)/sig)**2);
 const pressure=w*(.957*g(168.42,3.49)+1.046*g(187.71,3.74));
 const air=.92*g(184.31,1.84)+.31*g(177.42,2.8);
 for(const it of cache.items){
   it.saved=it.type?state.outfit==='dress':state.hair===0&&h>.001;
   if(it.saved){if(it.type)it.base.copy(it.j.position);it.local.copy(it.j.quaternion);it.j.getWorldQuaternion(it.world)}
 }
 for(const {j,i,side,type,world,saved}of cache.items){
  if(!saved)continue;
  if(type===2){
    // The knot stays at the collar. The body of the tie lifts away from
    // the blouse; the tip trails the shoulder acceleration by several frames.
    const lean=g(165.8+.439*i,3.93)+.85*g(186.1+.316*i,3.23);
    const jump=w*(S(f,154,161)*(1.-S(f,197,207)));
    const sway=jump*(.94*lean-.31*g(176.34+.44*i,4.)-.29*g(196.7+.33*i,4.6));
    const rad=-[.072,.241,.451,.749,1.013,1.06][i]*sway;
    const out=-[.018,.098,.178,.251,.31,.31][i]*lean*jump;
    target.setFromEuler(new T.Euler(out,0,rad,'ZXY')).premultiply(offset);
    const gain=jump*(.51+.48*S(lean,.04,.91));
    target.copy(world).slerp(r.setFromEuler(new T.Euler(out,0,rad,'ZXY')).premultiply(offset),gain);
    j.quaternion.copy(j.parent.getWorldQuaternion(parent).invert()).multiply(target)
  }else if(type){
    const u=side*2*Math.PI/14,ax=V3(-Math.cos(u),0,Math.sin(u));
    const front=S(Math.cos(u),.13,.879),sideW=S(Math.abs(Math.sin(u)),.45,.983);
    const fold=(.058*front+.023*sideW+.007)*pressure;
    const rise=(.036+.076*sideW)*air;
    const lock=S(pressure+.32*air,.086,.766);
    j.quaternion.slerp(new T.Quaternion(),lock*(.52+.48*front));
    const theta=(fold+rise)*[.93,1.05,.48][i];
    j.quaternion.premultiply(target.setFromAxisAngle(ax,theta));
    const spread=pressure+.29*air;
    const forward=spread*front*[.012,.028,.037][i];
    const floating=w*(.79*g(184.67,1.62)+.226*g(166.33,2.72));
    const y=spread*(-.009*front-.003*sideW)+floating*[.008,.032,.036][i];
    const sideLift=spread*Math.sin(u)*(.007+.008*front)*[.53,.97,.89][i]+Math.sin(u)*floating*[.004,.012,.017][i];
    j.position.add(V3(sideLift,y,forward));
  }else{
    const guide=tape[side];

    const blend=h*(i===0?.572:i===1?.835:1.);
    target.copy(world).slerp(r.fromArray(guide[k],4*i).slerp(parent.fromArray(guide[k+1],4*i),a).premultiply(offset),blend);
    j.quaternion.copy(j.parent.getWorldQuaternion(parent).invert()).multiply(target)
  }
  j.updateMatrix();j.updateWorldMatrix(false,false)
 }
 for(const j of cache.roots)j.updateMatrixWorld(true);
 cache.active=true
}

const handheld242=new WeakMap();
function floats242(k,Class){return new Class(convertBytes(k).slice(0))}

function createMic242(v,parts){
 if(handheld242.has(v))return handheld242.get(v);
 const m=new T.Group();m.name='Miku_StageMic242';
 for(const [name,data]of Object.entries(parts)){
  const [hex,roughness,metalness,type]=data.meta;
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(floats242(data.v,Float32Array),3));
  g.setIndex(new T.BufferAttribute(floats242(data.f,Uint16Array),1));g.computeVertexNormals();
  g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
  const a=new T.MeshStandardMaterial({color:'#'+hex,roughness,metalness,side:T.DoubleSide});
  if(type==='Lamp'){a.emissive.set('#'+hex);a.emissiveIntensity=.38}
  a.name='Audio.'+type+'242_'+name;
  const o=new T.Mesh(g,a);o.frustumCulled=false;o.name='Aria242_'+name;o.castShadow=o.receiveShadow=true;
  m.add(o)
 }
 v.humanoid.getRawBoneNode('rightHand').add(m);m.visible=false;handheld242.set(v,m);return m
}
function equipMic242(v,recheck=false){objects245(v,recheck)}
function dressNeko242(v,parts,hot=false){
 const targets=[],pairs=[];
 const gamma=Array.from({length:256},(_,i)=>i<=10?i/3294.6:Math.pow((i/255.+.055)/1.055,2.4));
 v.scene.traverse(o=>{if(o.isSkinnedMesh&&/Neko_(?:Ear_[LR]_(?:Midnight|Milk|Lining)|Tail_Midnight)$/.test(o.name))targets.push(o)});
 for(const src of targets){
  const cat=src.name,outer=cat.includes('Midnight'),ear=cat.includes('Neko_Ear'),twin=cat.includes('WardrobeTwin'),bob=cat.includes('WardrobeBob'),right=ear&&cat.includes('_R_');
  const style=twin?'Twin':bob?'Bob':'Layer';
  const key=ear?(outer?'Ear'+style:cat.endsWith('Milk')?'Tuft':'Lining'+style):'Tail'+(twin?'Twin':'Layer');
  const entry=parts[key];if(!entry)throw Error('Fur missing '+key);
  const unpack=(key,Type)=>floats242(entry[key],Type);
  const P=unpack('p',Float32Array),N=unpack('n',Int16Array),F=unpack('f',Uint16Array),C=unpack('c',Uint8Array),U=unpack('u',Uint16Array),J=unpack('j',Uint8Array),W=unpack('w',Float32Array);
  if(right){
   for(let j=0;j<P.length;j+=3){P[j]*=-1;N[j]*=-1}
   for(let i=0;i<F.length;i+=3){let h=F[i+1];F[i+1]=F[i+2];F[i+2]=h}
  }
  const bones=src.skeleton.bones,numeric=Array.from({length:ear?3:10},(_,j)=>{
    const name=ear?j?'Ear'+(right?'R':'L')+'_0'+(j-1):'head':j?(twin?'TwinCap_':'')+'Tail_0'+(j-1):'hips';
    let idx=bones.findIndex(o=>o.name===name);
    if(idx<0&&twin&&!ear)idx=bones.findIndex(o=>o.name==='LongTail_0'+(j-1));
    if(idx<0)throw Error('Plush attachment '+name);return idx
  });
  const clr=new Float32Array(C.length);for(let j=0;j<C.length;j++)clr[j]=gamma[C[j]];
  const skin=Uint16Array.from(J,i=>numeric[i]);
  const g=new T.BufferGeometry();
  for(const [name,data,size,norm]of [['position',P,3,false],['normal',N,3,true],['uv',U,2,true],['color',clr,3,false],['skinIndex',skin,4,false],['skinWeight',W,4,false]])g.setAttribute(name,new T.BufferAttribute(data,size,norm));
  g.setIndex(new T.BufferAttribute(F,1));g.computeBoundingSphere();
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.75,metalness:0,side:T.DoubleSide});
  mat.name='Fur.'+(ear?outer?'Teal242':key==='Tuft'?'Milk242':'Petal242':'Mint243');
  const o=src.clone(false);o.geometry=g;o.material=mat;o.frustumCulled=false;
  const parent=src.parent;parent.remove(src);parent.add(o);
  pairs.push({parent,src,o});
 }
 return ()=>{for(const {parent,src,o} of pairs){
  parent.remove(o);o.geometry.dispose();o.material.dispose();parent.add(src)
 }}
}

// All offsets are in the original VRM joint coordinates. Restore them
// before running the spring solver, even on a seek or a change of hairstyle.
const kitMotion243=new WeakMap();
function clearKit242(v){
 const b=kitMotion243.get(v);if(!b?.active)return;
 for(const j of b.nodes){j.b.quaternion.copy(j.rest);j.b.updateMatrix()}
 for(const j of b.roots)j.b.updateMatrixWorld(true);
 b.active=false
}
function track243(v){
 const nodes=[],roots=[];
 v.scene.traverse(b=>{
   if(!b.isBone)return;
   const m=/^(?:TwinCap_|BobCap_)?(EarL|EarR|Tail|LongTail)_0([0-8])$/.exec(b.name);
   if(!m||m[1].startsWith('Ear')&&+m[2]>1)return;
   const j={b,key:m[1],n:+m[2],rest:b.quaternion.clone(),twin:m[1]==='LongTail'||b.name.startsWith('TwinCap_')};
   nodes.push(j);if(!j.n)roots.push(j)
 });
 const rec={nodes,roots,active:false,clock:0,fade:0,push:empty239(),spring:empty239(),dip:empty239(),tilt:empty239(),qt:new T.Quaternion(),euler:new T.Euler()};
 kitMotion243.set(v,rec);return rec
}
function twitch243(s,n,clock){
 // Two independent pinnae. Silence between glances is part of the gesture.
 const phase=clock-12*Math.floor(clock/12);
 const burst=(anchor,spread)=>{
   const x=(phase-anchor-.021*n)/spread,rb=(x-1.79)/1.03;
   if(x< -4||x>6.6)return 0;
   return Math.exp(-.5*x*x)-.316*Math.exp(-.5*rb*rb)
 };
 return s>0?.139*burst(1.67,.070)+.046*burst(1.987,.05)+.054*burst(5.246,.09)+.145*burst(9.23,.089):
             .045*burst(1.837,.108)+.155*burst(5.061,.082)+.105*burst(9.304,.079)+.055*burst(9.612,.071)
}
function firstFlick243(t,s,n){
 // 24 fps. The ear on screen right turns first. The left drops lower
 // and catches up on the rebound. This beat precedes the movement blend.
 let f=t*24-.24*n-(s>0?0:.67);
 if(f<=.49||f>=8.2)return 0;
 const herm=(a,b)=>T.MathUtils.smoothstep(f,a,b);
 let a=herm(.49,3.21)*(1-herm(3.37,5.71));
 a-=.102*herm(4.81,5.71)*(1-herm(5.71,7.34));
 return (s>0?.293:.368)*a
}
// Limit sudden loss of curl during a fast change in pelvis speed.
// The solver keeps its own free state, while the rendered chain retains
// part of the resting curvature and the tip receives the impulse last.
function lagTail243(j,rec,dt) {
 const q=j.b.quaternion;
 const a=2*Math.acos(Math.min(1,Math.abs(q.w)));
 const lim=.102-.0037*j.n, y=a/lim;
 if(y>.0001)q.slerp(rec.qt.identity(),1-.803*Math.atan(y)/y);
 if(!j.filtered||dt<=0)j.filtered=q.clone();
 else{
  j.filtered.slerp(q,1-Math.exp(-dt*(34-1.72*j.n)));
  q.copy(j.filtered)
 }
}
const kitYaw243=[.22,.275,.224,.164,.089,.042,-.046,-.087,-.136];
const kitRoll243=[.051,.127,.179,.208,.17,.135,.086,.055,-.025];
const kitLift243=[.12,.177,.17,.134,.084,.003,-.131,-.16,-.11];
function moveTail243(j,rec,t,id,actionWeight,wind,dip,coast,lift){
 const n=j.n,twin=j.twin,phase=rec.clock*Math.PI/6;
 const follow=phase-.045*n,cycle=2*follow+.307;
 const tip=n/8,flutter=tip*tip;
 // The root turns toward the new direction before the tip uncoils.
 const turn=Math.sin(cycle)+.137*Math.sin(3*follow+.41)-.081*Math.sin(5*follow-.13);
 const wave=Math.sin(2*phase-.188*n-.53)+.28*Math.sin(5*phase-.281*n+.4);
 const arch=Math.sin(4*follow-.52)+.343*Math.sin(phase+.17*n);
 const idle=rec.fade;
 const lag=wind+(coast-wind)*tip, soft=dip+(lift-dip)*tip;
 const short=j.twin?0:1;
 let yaw=kitYaw243[n]*((.086*short+(twin?.335:.405)*turn)*idle+(twin?.279:.35)*lag);
 let pitch=kitLift243[n]*(.116*arch*idle+.221*soft);
 let roll=kitRoll243[n]*(.176*wave*idle+.181*lag);
 yaw+=flutter*(.035*Math.sin(3*phase-.108*n)*idle-.053*lag);
 pitch+=flutter*(.034*Math.sin(4*phase-.34*n+.736)*idle-.028*soft);
 roll+=flutter*(.052*Math.sin(2*phase-.11*n-1.46)*idle+.045*(coast-wind));
 if(id==='kitten'){
   const u=actionWeight*T.MathUtils.smoothstep(t,.08,.57)*(1-T.MathUtils.smoothstep(t,6.29,7.131));
   const flick=Math.sin(4.13*t-.347*n)+.64*Math.sin(7.13*t-.574*n+.34);
   pitch+=.032*u*flick;
   yaw+=.039*u*Math.sin(3.07*t-n*.362+1.03);
   roll-=.011*u*flick;
 }
 j.b.quaternion.multiply(rec.qt.setFromEuler(rec.euler.set(pitch,yaw,roll,'YXZ')))
}
function perk242(v,dt,wall,hold){
 const {id,t,w}=stage241();
 let rec=kitMotion243.get(v);
 if(!state.Tail&&!state.Ears){
   if(rec){rec.fade=rec.clock=0;rec.on=false}
   return
 }
 if(!rec)rec=track243(v);
 const physics=state.springs,regular=id==='idle'||id==='rest'||id==='festival'||id==='micReady';
 const field=touch239.get(v),h=physics?Math.min(Math.max(wall||0,0),.065):0;
 const advance=h&&!hold&&(state.play||touch?.active)?Math.min(dt,.065):0;
 if(!rec.on||!physics||rec.dress!==state.outfit||rec.cut!==state.hair){
   rec.on=true;rec.dress=state.outfit;rec.cut=state.hair;rec.fade=0;rec.clock=0;
   for(const p of [rec.push,rec.spring,rec.dip,rec.tilt])p.x=p.v=0
 }
 if(advance){
   rec.clock=(rec.clock+advance)%12;
   const target=regular?1:0;
   if(Math.abs(target-rec.fade)>.00001)rec.fade+=(target-rec.fade)*(1-Math.exp(-advance*(target===1?4.6:9.6)));
   else rec.fade=target
 }
 const accel=field?.pa,vel=field?.pvel,q=field?.torso;
 const drive=physics&&field?sat239(.294*field.rate+1.31*field.x-.218*q.y-.426*vel.x-.042*accel.x):0;
 const up=physics&&field?sat239(-.63*vel.y-.095*accel.y-.138*q.x+.082*vel.z):0;
 const damp=(p,x,s,b)=>h?response239(p,x,h,s,b):p.x;
 const push=damp(rec.push,drive,11.45,.691),wave=damp(rec.spring,push,8.95,.625);
 const dip=damp(rec.dip,up,13.1,.73),bob=damp(rec.tilt,dip,9.15,.61);
 for(const j of rec.nodes){
  j.rest.copy(j.b.quaternion);
  if(j.key.startsWith('Ear')){
   if(!state.Ears)continue;
   const s=j.key==='EarL'?1:-1,n=j.n;
   let beat=physics?rec.fade*twitch243(s,n,rec.clock):0,roll=0;
   if(id==='kitten'){
    beat+=firstFlick243(t,s,n);
    const hit=(a,b)=>{
      const x=(t-a-.031*n)/b;
      return Math.exp(-.5*x*x)-.304*Math.exp(-.5*(x-1.881)**2)
    };
    const reach=hit(2.786+.365*s,.108)+.76*hit(4.398,.108);
    roll=w*(.073*hit(.715+.07*s,.084)+.048*reach);
    beat+=w*(.059*hit(1.033-.05*s,.084)+.095*hit(4.18,.23)+.128*hit(5.59,.353))
   }
   const a=n?.474:1.;
   const z=s*a*(roll-beat)+.012*push*(n?.56:1);
   j.b.quaternion.multiply(rec.qt.setFromEuler(rec.euler.set(-.259*a*beat,.163*s*a*beat,z,'ZXY')))
  }else if(state.Tail){
   if(physics)lagTail243(j,rec,h);
   moveTail243(j,rec,t,id,w,push,dip,wave,bob)
  }
 }
 // VRM spring bones deliberately have matrixAutoUpdate disabled.
 for(const j of rec.nodes)j.b.updateMatrix();
 for(const j of rec.roots)j.b.updateMatrixWorld(true);
 rec.active=true
}

const arms242=new WeakMap();
const section242=[-116,-100,-87,-76,-66,-57,-49,-42,-35,-28,-22,-16,-10,-5,0,5,10,16,22,28,35,42,49,57,66,76,87,99,112,124,136,146];
function bindElbows242(v){
 if(arms242.has(v))return arms242.get(v);
 const pairs=[];
 for(const [side,sign,label]of [['left',1,'L'],['right',-1,'R']]){
  const o=v.scene.getObjectByName('Frame_Arm_'+label);if(!o)throw Error('Missing arm '+label);
  const upper=v.humanoid.getRawBoneNode(side+'UpperArm'),fore=v.humanoid.getRawBoneNode(side+'LowerArm');
  const sk=o.skeleton,base=sk.bones.length,org=sk.boneInverses[sk.bones.indexOf(fore)].clone().invert();
  const hub=new T.Vector3().setFromMatrixPosition(org),pos=o.geometry.attributes.position;
  const carriers=[],inverses=sk.boneInverses.slice();
  for(const [j,t]of section242.entries()){
   const b=new T.Bone();b.name='Bend242_'+label+String(j).padStart(2,'0');
   const offset=hub.clone();offset.x+=sign*t*.001;
   b.position.copy(offset);v.scene.add(b);carriers.push(b);
   inverses.push(new T.Matrix4().makeTranslation(-offset.x,-offset.y,-offset.z))
  }
  const joint=new T.Skeleton(sk.bones.concat(carriers),inverses);
  const prevI=o.geometry.getAttribute('skinIndex'),prevW=o.geometry.getAttribute('skinWeight');
  const idx=new T.Uint16BufferAttribute(new Uint16Array(prevI.array),4),wt=new T.Float32BufferAttribute(new Float32Array(prevW.array),4);
  const xs=section242,N=xs.length;
  for(let n=0;n<pos.count;n++){
   const v=(pos.getX(n)-hub.x)*1000*sign;
   if(v<xs[0]||v>=xs[N-1])continue;
   let m=0;while(m<N-2&&v>=xs[m+1])m++;
   const x=(v-xs[m])/(xs[m+1]-xs[m]);
   const l=1.-x;
   // Endpoint-concentrated cubic weighting distributes the load over
   // four neighbouring cross sections and exactly preserves a straight bone.
   const w=[l*l*l/6,(4-6*x*x+3*x*x*x)/6,(1+3*x+3*x*x-3*x*x*x)/6,x*x*x/6];
   const i=[Math.max(m-1,0),m,m+1,Math.min(m+2,N-1)];
   idx.setXYZW(n,...i.map(k=>k+base));wt.setXYZW(n,...w);
  }
  o.geometry.setAttribute('skinIndex',idx);o.geometry.setAttribute('skinWeight',wt);
  o.skeleton=joint;
  const oldSlots=Object.entries(o.morphTargetDictionary||{}).filter(([k])=>/^(Elbow|SleeveArc239|WaveArc239)/.test(k)).map(a=>a[1]);
  pairs.push({o,sign,upper,fore,carriers,oldSlots,hub,sk,prevI,prevW})
 }
 arms242.set(v,pairs);
 return pairs
}
function rollJoint242(v,design={}){
 const set=bindElbows242(v);
 const qU=new T.Quaternion(),qF=new T.Quaternion(),delta=new T.Quaternion(),twist=new T.Quaternion(),swing=new T.Quaternion(),ct=new T.Vector3(),rot=new T.Quaternion(),factor=T.MathUtils.smoothstep;
 for(const {o,sign:s,upper,fore,carriers,oldSlots}of set){
   for(const i of oldSlots)o.morphTargetInfluences[i]=0;
   upper.getWorldQuaternion(qU);fore.getWorldQuaternion(qF);fore.getWorldPosition(ct);
   delta.copy(qU).invert().multiply(qF).normalize();
   const c=Math.max(1.e-6,Math.min(1,Math.hypot(delta.w,delta.x))),sn=Math.hypot(delta.y,delta.z);
   const h=Math.atan2(sn,c),theta=Math.atan2(delta.x*(delta.w<0?-1:1),Math.abs(delta.w));
   twist.set(-delta.x/c,0,0,delta.w/c);swing.copy(delta).multiply(twist);
   const uy=sn>1e-6?swing.y/sn:1,uz=sn>1e-6?swing.z/sn:0;
   const cos=Math.cos(h),sin=Math.sin(h);
   const radius=Math.min((design.radius??.032)+.0017*factor(h,.82,1.24),.106*cos/Math.max(1e-7,sin));
   const D=Math.min(.106,radius*Math.tan(h));
   const shift=Math.min(design.limit??.023,(design.pull??.56)*radius*(1./cos-1));
   const foreX=Math.cos(2*h),foreN=Math.sin(2*h);
   for(let m=0;m<section242.length;m++){
    const b=carriers[m],t=section242[m]*.001;
    let X=t,Y=0,a=0;
    if(t>=D&&D>1.e-7){X=t*foreX;Y=t*foreN;a=h}
    else if(t>-D&&D>1.e-7){
      const u=t/D,side=u*u;
      const bend=h*u*(1.-Math.min(.32,Math.max(0,(Math.tan(h)/h-1)*.466))*(1.-side));
      const x=radius*Math.sin(bend),y=radius*(1/cos-Math.cos(bend))-shift*(1-side)*(1-side);
      X=x*cos-y*sin;Y=x*sin+y*cos;a=(h+bend)*.5
    }
    const turn=theta*factor(t,design.start??-.023,design.stop??.135);
    const sa=Math.sin(a),ca=Math.cos(a),sb=Math.sin(turn),cb=Math.cos(turn);
    rot.set(ca*sb,sa*(uy*cb+uz*sb),sa*(uz*cb-uy*sb),ca*cb);
    b.position.set(X*s,Y*s*uz,-Y*s*uy).applyQuaternion(qU).add(ct);
    b.quaternion.multiplyQuaternions(qU,rot);b.updateMatrixWorld(false)
   }
 }
}

function easeCloth242(v,bag,key,t,w=1,opts={}){
 if(!bag||!w||!['sulk','secret','wish'].includes(key))return;
 const wide=bag.dress==='inari',ss=T.MathUtils.smoothstep;
 const c=(start,rise,hold,end)=>w*ss(t,start,rise)*(1-ss(t,hold,end));
 const C=bag.chest.getWorldQuaternion(new T.Quaternion()),right=V3(1,0,0).applyQuaternion(C),front=V3(0,0,1).applyQuaternion(C);
 const inv=new T.Matrix4(),place=(b,y,z,s,a)=>{
   if(Math.abs(y)+Math.abs(z)<1.e-7)return;
   const pos=b.getWorldPosition(V3()).addScaledVector(right,y*s*a).addScaledVector(front,z*a);
   b.position.copy(pos).applyMatrix4(inv.copy(b.parent.matrixWorld).invert());b.updateMatrixWorld(false)
 };
 const fold=c(2.36,2.987,7.188,7.752);
 for(const {points,sign:s}of bag.arms){
  const L=s===1;
  for(let i=2;i<=16;i++){
   const {top,mid,tip}=points[i];
   const panel=ss(i,3,7),hem=ss(i,8,15),inner=ss(i,2,5)*(1-ss(i,7,10));
   if(key==='wish'&&!wide){
    const weight=c(1.87,2.38,6.33,6.88);
    place(top,.008*hem,.001*hem,s,weight);
    place(mid,.019*hem,.026*panel+.006*hem,s,weight);
    place(tip,.016*hem,.025*panel,s,weight)
   }
   if(key==='sulk'&&wide){
    const pose=c(1.001,1.269,2.198,2.532);
    place(mid,.042*inner,.018*inner,s,pose);place(tip,.034*inner,.019*inner,s,pose)
   }
   if(key==='sulk'&&fold){
    const tor=ss(i,1,3)*(1-ss(i,5,9));
    const snap=(1-ss(t,2.88,3.27))+ss(t,6.90,7.36);
    const free=ss(i,4,10);
    place(top,.017*tor,(L?.002:.021)*free+.021*tor,s,fold);
    if(L){
      place(mid,.036*tor,(wide?.011:.041)*panel+.021*tor+snap*.025*hem,s,fold);
      place(tip,.048*tor,(wide?.013:.041)*panel+.026*tor+snap*.021*hem,s,fold)
    }else{
      place(mid,.028*tor,(wide?.045:.081)*panel+.018*hem+.019*tor+snap*.024*hem,s,fold);
      place(tip,.039*tor,(wide?.042:.083)*panel+.018*hem+.021*tor+snap*.017*hem,s,fold)
    }
   }
   if(key==='secret'&&wide){
    const w2=c(.94,1.343,L?7.09:2.82,L?7.68:3.234);
    place(mid,.036*panel,.012*hem,s,w2);
    place(tip,.062*panel,.139*ss(i,6,14),s,w2)
   }
  }
 }
}

const welcomes242={
 dress:['openStage','踩拍亮相'],
 shrine:['openUme','红梅奉礼'],
 inari:['openFan','扇后藏笑'],
 cafe:['openTea','提裙回礼']
};
const entryClips242=new Map();
const outfitEntry242=()=>state.outfit==='shrine'&&state.kagura?['openKagura','听铃开袖']:state.outfit==='cafe'&&state.teacup?['openServe','奉一盏红茶']:state.outfit==='dress'&&state.mic?['openMic','看见你了']:state.outfit==='inari'&&!state.fan?['openPalm','回眸迎客']:welcomes242[state.outfit];
const inEntry242=()=>state.take===outfitEntry242()?.[0];
const preference242='miku.salon.playEntrance';
let playEntry242=true;
try{playEntry242=localStorage.getItem(preference242)!=='0'}catch{}
function updateEntry242(){
 const active=inEntry242(),on=$('#openSwitch242'),again=$('#replay242'),opt=outfitEntry242();
 on.setAttribute('aria-checked',String(playEntry242));
 again.disabled=!avatar||!opt;
 again.textContent=opt?'重播 · '+opt[1]:'练习服无登场';
 $('#loop').disabled=active;
 if(active){
  $('#status').textContent='登场 · '+opt[1];
  $('#status').title=$('#status').textContent;
  const list=$('#takeMenu');list.value='other';list.options[0].textContent=$('#status').textContent
 }
}
async function preload242(v){
 Object.assign(book241().feel,{"openMic":{"happy":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.00255,0.01307,0.0303,0.05265,0.07854,0.10641,0.13467,0.16175,0.18607,0.20605,0.22012,0.22671,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.227,0.22411,0.21223,0.19294,0.16815,0.13977,0.10972,0.0799,0.05224,0.02865,0.01103,0.00131,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"smile":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.00213,0.0079,0.01642,0.02675,0.038,0.04925,0.05958,0.0681,0.07387,0.076,0.076,0.076,0.076,0.076,0.076,0.076,0.076,0.076,0.076,0.076,0.076,0.076,0.076,0.076,0.076,0.07462,0.07079,0.06497,0.05763,0.04925,0.04028,0.03119,0.02246,0.01454,0.0079,0.00302,0.00036,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},"openPalm":{"smile":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.00066,0.00257,0.00563,0.00974,0.01482,0.02075,0.02744,0.03479,0.04271,0.05109,0.05984,0.06886,0.07805,0.08732,0.09656,0.10568,0.11458,0.12315,0.13132,0.13896,0.146,0.15232,0.15783,0.16244,0.16604,0.16854,0.16983,0.17,0.17,0.17,0.17,0.17,0.17,0.17,0.17,0.16902,0.16621,0.16174,0.15579,0.14855,0.14018,0.13088,0.12081,0.11016,0.09911,0.08783,0.07651,0.06533,0.05445,0.04407,0.03437,0.02551,0.01768,0.01106,0.00583,0.00217,0.00025,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"happy":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.00055,0.00467,0.0122,0.0224,0.03454,0.04788,0.06168,0.07521,0.08772,0.09847,0.10674,0.11178,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.113,0.11255,0.11061,0.10731,0.10281,0.09726,0.09084,0.0837,0.07602,0.06794,0.05964,0.05128,0.04301,0.03502,0.02745,0.02048,0.01426,0.00896,0.00474,0.00177,0.0002,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}});
 entryClips242.clear();
 await Promise.all([...Object.values(welcomes242),['openPalm'],['openMic'],['openKagura'],['openServe']].map(async([id])=>{
   const action=await preparedAction(id,v);
   entryClips242.set(id,action)
 }))
}
function startEntry242(replay=false){
 const opt=outfitEntry242(),id=opt?.[0],prepared=entryClips242.get(id);
 if(!opt||!prepared||(!playEntry242&&!replay))return idleSwitch239();
 touch?.stop(true);state.play=true;state.loop=true;
 take(id,0,true,prepared);wardrobe();advance(0);
 updatePosition();drawControls();draw();last=performance.now()
}
function afterEntry242(){
 // Switch mixers only. The visible skeleton retains its current spring and
 // cloth state, and the last keyed frame already matches this costume's idle.
 ++requested239;
 clearDressedPose();mixer.stopAllAction();mixer.uncacheRoot(avatar.scene);
 avatar.expressionManager.resetValues();expressionState.clear();
 avatar.humanoid.resetNormalizedPose();
 state.take='idle';state.play=true;state.loop=true;
 time240=0;clip=cachedIdle239;
 mixer=new T.AnimationMixer(avatar.scene);actor=mixer.clipAction(clip);looping();actor.play();
 wardrobe(true);drawControls()
}
function setEntry242(){
 playEntry242=!playEntry242;
 try{localStorage.setItem(preference242,playEntry242?'1':'0')}catch{}
 if(!playEntry242&&inEntry242())idleSwitch239();
 updateEntry242()
}
function liftTea242(it,row,t,T,ss){
 const weight=ss(t,.65,1.52)*(1-ss(t,1.813,2.485));
 if(weight<.0001)return;
 const [x,y,z]=it.origin;
 const reach=Math.abs(x)/Math.max(.001,Math.hypot(x,z));
 const p=weight*ss(reach,.61,.975)*(.35+.65*ss(z,-.177,.012));
 const angle=[.171,.068,-.086,-.036][row]*Math.sign(x)*p;
 it.b.quaternion.multiply(new T.Quaternion().setFromAxisAngle(V3(0,0,1),angle))
}

// The tea skirt is carried by twenty radial chains. Move only the section
// supported by a rising knee. The apron shares the same bones.
function supportTea242(v,hips){
 const inverse=hips.matrixWorld.clone().invert();
 const pushes=[];
 for(const side of ['left','right']){
  const knee=v.humanoid.getRawBoneNode(side+'LowerLeg').getWorldPosition(V3()).applyMatrix4(inverse);
  if(knee.z<=.113)continue;
  const n=Math.hypot(knee.x*.79,knee.z);
  const p=T.MathUtils.smoothstep(n,.155,.246)*T.MathUtils.smoothstep(knee.y,-.344,-.267);
  if(p>0)pushes.push([Math.atan2(knee.x,knee.z),p])
 }
 return pushes
}
function clearKnees242(pushes,it,row,j){
 const theta=2*Math.PI*Math.floor(j/4)/20;
 let impact=0;
 for(const [target,gain] of pushes){
  const w=Math.cos(theta-target);
  if(w>.468)impact=Math.max(impact,T.MathUtils.smoothstep(w,.468,.977)*gain)
 }
 if(impact<.0001)return;
 const tilt=impact*[.099,.122,.108,-.092][row];
 it.b.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(V3(-Math.cos(theta),0,Math.sin(theta)),tilt))
}

function startShelf(){
 const menu=$('#takeMenu');
 for(const [id,[label]]of Object.entries(takes))menu.add(new Option(story241[id]?label+(story241[id].outfit?' · '+story241[id].group:''):label,id));
 menu.addEventListener('change',()=>takeFromShelf(menu.value));
 canvas.addEventListener('dblclick',e=>{if(performance.now()>music245.cool)focus('full');else e.preventDefault()});
}


// Upload all wardrobe panels while the initial cover is still up. No action, camera or accessory state changes.
function releaseInitialPayload(){
   if(manifest.Studio){
   const split=manifest.Studio.size;
   if(manifest.Studio.spans.length!==1||manifest.Studio.spans[0][1]!==0)return;
   for(const [n,k]of Object.entries(manifest))if(n!=='Studio'&&k.spans.some(s=>s[1]<split))return;
   archive=archive.slice(split);
   delete manifest.Studio;
   for(const k of Object.values(manifest))for(const span of k.spans)span[1]-=split;
   }
   for(const k of ['sections','slotMaps','original','current','ume','foundation','tailoring'])delete flowLibrary[k];
   flowLibrary.garment={'config.json':flowLibrary.garment['config.json']};
   commonFitPromise=null;correctiveBuffer=null;
 }
 function primePanels(){
 if(lite246||!paint||!avatar||!art246())return;
 const opened=[];
 avatar.scene.traverse(o=>{
   if(o.isMesh&&!o.visible&&o.userData.module&&o.isSkinnedMesh&&o.userData.flowSide!=='original'&&!(o.userData.module==='Hair'&&o.userData.styleId!==undefined&&!o.userData.turntable)){
     o.visible=true;opened.push(o)
   }
 });
 try{paint.render({flowMatch:state.hair===0,lustre:level(),tone:state.tone,key:[-.47,.62,.75],scale:.25})}
 finally{for(const o of opened)o.visible=false}
}

function applyFestival(v,design,t){
  const bone=n=>v.humanoid.getNormalizedBoneNode(n);
  const hip=bone('hips');
  hip.position.fromArray(design.hips);
  for(const [name,q]of Object.entries(design.local)){
    const b=bone(name);if(!b)continue;
    b.quaternion.fromArray(q)
  }
  if(!state.fan){
     for(const [name,q]of Object.entries(design.relax||{}))bone(name)?.quaternion.fromArray(q)
  }
  if(state.take==='idle'&&design.breath){
    const f=design.breath*Math.PI/180,sw=Math.sin(t),air=Math.cos(t-.3);
    bone('chest').rotateX(-.48*sw*f);
    bone('upperChest').rotateX(-.26*sw*f);
    bone('spine').rotateZ(.45*sw*f);
    bone('neck').rotateX(.43*sw*f);
    bone('head').rotateY(.91*air*f);bone('head').rotateZ(.45*sw*f);
    for(const [side,k] of [['left',1],['right',-1]]){
      bone(side+'Shoulder').rotateZ(k*.80*sw*f);
      bone(side+'UpperArm').rotateZ(-k*.66*sw*f);
      bone(side+'LowerArm').rotateZ(k*.92*air*f)
    }
    bone('leftHand').rotateZ(1.34*Math.sin(t+.51)*f);
    bone('rightHand').rotateX(.54*Math.cos(t+.34)*f)
  }
}
function garmentDesign(){
 return flowLibrary.garment['config.json'].festival238
}


// The broad tea dress extends well outside the earlier shrine collider.
// Morph the contact rails used by the two bound tail meshes. The VRM solver
// still integrates the original links, with no contact displacement feedback.
const hem239cache=new WeakMap();
const supportLevels239=[.535,.593,.646,.711,.774,.837,.897,.95,.991];
function hairGuard239(v){
 const scene=v.scene,ring=supportLevels239,N=32;
 const table=ring.map(h=>Array.from({length:N},(_,i)=>({
    x:Math.sin(i*2*Math.PI/N),z:Math.cos(i*2*Math.PI/N),r:-2,h,p:V3(),radial:0,high:h
 })));
 for(const key of ['Cafe_03_FlutedSkirt','Cafe_03_TeaSkirt']){
   const o=scene.getObjectByName(key),p=o.geometry.attributes.position;
   for(let i=0;i<p.count;i+=2){
     const y=p.getY(i),x=p.getX(i),z=p.getZ(i);
     for(let row=0;row<ring.length;row++){
       const h=ring[row];if(Math.abs(y-h)>.016)continue;
       for(const q of table[row]){
         const r=x*q.x+z*q.z-.24*Math.abs(y-h)+.46*(y-h);
         if(r>q.r){q.r=r;q.o=o;q.i=i;q.bias=h-y}
       }
     }
   }
 }
 const sides=[];
 for(const [id,s]of [['L',1],['R',-1]]){
    const links=Array.from({length:8},(_,j)=>scene.getObjectByName('MikoGuard'+id+String(j+5).padStart(2,'0')));
    const hair=[];
    const want=new RegExp('^(WardrobeTwin_Twin_Ribbon_'+id+'_.*|Shiroume_Ume_Tail_'+id+')$');
    scene.traverse(o=>{
      if(!o.isMesh||!want.test(o.name))return;
      const g=o.geometry,p=g.attributes.position,ix=g.attributes.skinIndex,weight=g.attributes.skinWeight;
      // Support of the inner, forward side of the tail in 8 mm intervals.
      const bins=new Map(),a=Array.from({length:7},(_,j)=>[Math.sin(.12+.225*j),Math.cos(.12+.225*j)]);
      for(let i=0;i<p.count;i++){
        const y=p.getY(i);
        if(y<.305||y>1.16)continue;
        const row=Math.floor(y*125),x=p.getX(i)*s,z=p.getZ(i);
        for(let j=0;j<a.length;j++){
           const k=row*10+j,[dx,dz]=a[j],d=x*dx-z*dz;
           const old=bins.get(k);if(!old||d<old.d)bins.set(k,{d,i});
        }
      }
      const samples=[];
      for(const i of new Set([...bins.values()].map(q=>q.i))){
        const idx=[];
        for(let k=0;k<4;k++){
          if(weight.array[4*i+k]<.036)continue;
          const j=links.indexOf(o.skeleton.bones[ix.array[4*i+k]]);
          if(j>=0)idx.push(j)
        }
        if(idx.length)samples.push({i,idx})
      }
      hair.push({o,samples})
    });
    sides.push({id,s,links,hair,offset:new Float64Array(8),needs:new Float64Array(8),last:new Float64Array(8),speed:new Float64Array(8),ready:false,dir:V3()});
 }
 return {sides,table,v,n:N,spent:0,active:false}
}
function teaHair239(v,dt,defer=false){
 const active=cafeOn()&&state.hair===0&&!state.bare;
 let c=hem239cache.get(v);
 if(!active){
   if(c?.active){
      if(state.outfit!=='shrine'&&state.outfit!=='inari')for(const s of c.sides)for(const j of s.links){j.position.set(0,0,0);j.updateMatrixWorld(true)}
      c.active=false;c.spent=0
   }
   return
 }
 if(!c){c=hairGuard239(v);hem239cache.set(v,c)}
 if(defer){c.spent+=dt;return}
 dt=dt>0?Math.min(.12,dt+c.spent):0;c.spent=0;
 const {table,sides}=c,H=table.length,hips=v.humanoid.getRawBoneNode('hips');
 const Q=hips.getWorldQuaternion(new T.Quaternion()),root=hips.getWorldPosition(V3());
 const front=V3(0,0,1).applyQuaternion(Q);front.y=0;front.normalize();
 const right=V3(front.z,0,-front.x);
 const world=V3(),inv=Q.clone();
 let ground=1,ceiling=-3;
 for(const row of table){
   for(const q of row){
     if(!q.o)continue;
     q.o.getVertexPosition(q.i,world).applyMatrix4(q.o.matrixWorld).sub(root);
     q.high=world.y+q.bias;q.radial=q.x*world.dot(right)+q.z*world.dot(front)-.47*q.bias;
     ground=Math.min(ground,q.high);ceiling=Math.max(ceiling,q.high)
   }
 }
 for(const one of sides){
    const {s,links,hair,offset,needs,speed,last}=one;
    needs.fill(0);
    for(const j of links){j.position.set(0,0,0);j.updateMatrixWorld(true)}
    const dx=.573*s,dz=-.81956,fan=[];
    for(let i=0;i<c.n;i++){
       const q=table[0][i],dot=q.x*dx+q.z*dz;
       if(dot>.245)fan.push({i,inv:1/dot,x:q.x,z:q.z})
    }
    let smallest=0;
    for(const {o,samples} of hair){
       if(!o.visible)continue;
       for(const {i,idx}of samples){
         const p=o.getVertexPosition(i,world).applyMatrix4(o.matrixWorld).sub(root);
         if(p.y>ceiling+.02||p.y<ground-.093)continue;
         const px=p.dot(right),pz=p.dot(front);
         let miss=1.2;
         for(const ray of fan){
            let a=table[0][ray.i],r=a.radial;
            if(p.y>a.high){
              for(let l=1;l<H;l++){
                 const b=table[l][ray.i];r=b.radial;
                 if(p.y<=b.high){
                    r=a.radial+(b.radial-a.radial)*Math.max(0,Math.min(1,(p.y-a.high)/Math.max(.002,b.high-a.high)));
                    break
                 }
                 a=b
              }
            }
            miss=Math.min(miss,(r+.0204-ray.x*px-ray.z*pz)*ray.inv);
            if(miss<=-.02)break
         }
         if(miss<=-.02)continue;
         const gap=(miss<.02?(miss+.02)**2/.08:miss)*T.MathUtils.smoothstep(p.y-ground,-.093,-.014);
         for(const n of idx)needs[n]=Math.max(needs[n],gap);
       }
    }
    // Continue past the lowest contact so there is no corner at the skirt hem.
    for(let k=6;k>=0;k--)needs[k]=Math.max(needs[k],needs[k+1]*[.31,.55,.7,.841,.896,.96,.97][k]);
    for(let k=1;k<8;k++)needs[k]=Math.max(needs[k],needs[k-1]*(k>5?.94:.82));
    const t=one.dir.copy(right).multiplyScalar(dx).addScaledVector(front,dz);
    for(let i=0;i<8;i++){
       const raw=Math.min(needs[i],.252*T.MathUtils.smoothstep(i+.5,-.5,4.55));
       const j=links[i];
       if(!c.active||!dt||c.custom!==state.weave||!state.springs){
          offset[i]=raw;speed[i]=0
       }else{
          const h=1-Math.exp(-dt*27);
          const forecast=T.MathUtils.clamp((raw-last[i])/dt,-.64,.82);
          speed[i]+=(forecast-speed[i])*h;
          const to=raw+.032*Math.max(0,speed[i]);
          const ease=1-Math.exp(-dt*(to>offset[i]?29:9.8));
          offset[i]=Math.max(raw-.0055,offset[i]+(to-offset[i])*ease)
       }
       last[i]=raw;
       j.position.copy(t).multiplyScalar(offset[i]).applyQuaternion(j.parent.getWorldQuaternion(inv).invert());
       j.updateMatrixWorld(true)
    }
 }
 c.active=true;c.custom=state.weave
}

// One measured motion sample per presentation frame. Substeps integrate the
// same input continuously, including scrubbing pauses, without multiplying yaw.
const touch239=new WeakMap();
const angle239=x=>Math.atan2(Math.sin(x),Math.cos(x));
const sat239=(x,s=1)=>s*Math.tanh(x/s);
const response239=(p,aim,dt,w,damp,limit=1.2)=>{
 if(!dt){p.x=0;p.v=0;return 0}
 const n=Math.max(1,Math.ceil(dt*180-.0001)),h=dt/n;
 for(let i=0;i<n;i++){
   p.v+=(w*w*(aim-p.x)-2*w*damp*p.v)*h;
   p.x+=p.v*h;
   if(Math.abs(p.x)>limit){p.x=Math.sign(p.x)*limit;p.v*=.34}
 }
 return p.x
};
const empty239=()=>({x:0,v:0});
function reset239(v){
 if(!v)return;
 const a=controls.getAzimuthalAngle();
 const m={a,target:controls.target.clone(),timer:0,yaw:0,pan:0,x:0,rate:0,head:V3(),
  wind:empty239(),catch:empty239(),flounce:empty239(),turn:empty239(),knot:empty239(),roll:empty239(),flutter:empty239(),gravity:empty239(),
  face:[empty239(),empty239(),empty239()],arms:{L:{},R:{}},hair:{x:0,y:0,z:0,advance:0,restrained:0,shown:[]},ready:false,torso:V3(),pa:V3(),pvel:V3(),spin:0,lag:0,fold:0,bell:0,chime:0};
 touch239.set(v,m);
 v.scene.userData.yarn239={pull:0,slide:0};
 v.scene.traverse(o=>{if(o.isMesh&&/^(?:(?:WardrobeTwin_|WardrobeBob_)?Fringe(?:_|$)|Section[012]_(?:Rooted_Fringe|Layered_Veil)|Inari_Hana_(?:Layer|Repair|Turn|Cap)|Shiroume_Ume_(?:Crown|Cheek|Veil|Bob))/.test(o.name))o.userData.wisp239=m.hair});
 return m
}
function input239(v,a,point,dt,enabled=true){
 if(!v)return false;
 let m=touch239.get(v);
 if(!m)m=reset239(v);
 const da=angle239(a-m.a),dp=(point.x-m.target.x)*Math.cos(a)-(point.z-m.target.z)*Math.sin(a);
 m.a=a;m.target.copy(point);
 if(!enabled||dt<=0||dt>.22||Math.abs(da)>1.56||Math.abs(dp)>.4){
   const live=m.timer>0;
   if(live||m.ready&&!enabled)reset239(v);
   return live
 }
 if(Math.abs(dp)>.000004||Math.abs(da)>.000012)m.timer=2.92;
 else m.timer=Math.max(0,m.timer-dt);
 m.yaw=sat239(da/Math.max(.0035,dt),7.1);m.pan=sat239(dp/Math.max(.0035,dt),1.6);
 return m.timer>0
}
function before239(v,dt){
 let m=touch239.get(v);
 if(!m)m=reset239(v);
 const o=v.scene.userData.yarn239;
 if(!dt||!state.springs){
   o.pull=o.slide=0;return m
 }
 const yaw=m.yaw, pan=m.pan, h=1-Math.exp(-dt*21);
 m.rate+=(yaw-m.rate)*h;m.x+=(pan-m.x)*h;
 const push=sat239(.35*m.rate+1.85*m.x);
 o.slide=response239(m.catch,sat239(2.45*m.x),dt,8.9,.52);
 o.pull=response239(m.wind,push,dt,9.8,.5);
 return m
}
function advance239(v,dt){
 const m=touch239.get(v);
 if(!m)return;
 const now=actor?.time||0;
 const bone=n=>v.humanoid.getRawBoneNode(n),hd=bone('head'),pelvis=bone('hips'),waist=bone('spine');
 const hp=hd.getWorldPosition(V3()),hq=hd.getWorldQuaternion(new T.Quaternion()),gi=hq.clone().invert();
 const cp=pelvis.getWorldPosition(V3()),cq=waist.getWorldQuaternion(new T.Quaternion()),ci=cq.clone().invert();
 const step=state.springs&&dt>0&&dt<=.097;
 let reset=!m.ready||!step||m.pose!==state.take||m.suit!==state.outfit||m.cut!==state.hair||
            m.hp.distanceToSquared(hp)>.0196||hq.angleTo(m.hq)>.82;
 const delta=(now,old)=>{
    const r=old.clone().invert().multiply(now);
    return V3(r.x,r.y,r.z).multiplyScalar((r.w<0?-2:2)/Math.max(dt,.003)).clampLength(0,9);
 };
 if(reset){m.rate=m.x=0;m.angular=V3();m.hvel=V3();m.pvel=V3();m.pa=V3();m.torso=V3();m.hacc=V3()}
 else{
    const s=1-Math.exp(-23*dt);
    m.angular.lerp(delta(hq,m.hq),s);
    m.torso.lerp(delta(cq,m.cq),s);
    const h=hp.clone().sub(m.hp).multiplyScalar(1/dt).applyQuaternion(gi).clampLength(0,2.62);
    const p=cp.clone().sub(m.cp).multiplyScalar(1/dt).applyQuaternion(ci).clampLength(0,1.92);
    m.pa.lerp(p.clone().sub(m.pvel).multiplyScalar(s/dt).clampLength(0,10),s);
    m.hacc.lerp(h.clone().sub(m.hvel).multiplyScalar(s/dt).clampLength(0,12),s);
    m.pvel.lerp(p,s);m.hvel.lerp(h,s)
 }
 const h=reset?0:dt,side=m.x,rate=m.rate;
 const face=m.hair,tilt=V3(0,-1,0).applyQuaternion(gi);
 const flick=.356*rate+1.63*side-.48*m.angular.y-.42*m.angular.z-.103*m.hacc.x-.81*m.hvel.x+.67*tilt.x;
 face.x=response239(m.face[0],sat239(flick),h,16.4,.48);
 face.y=response239(m.face[1],sat239(.92*flick-.19*m.angular.z),h,12.85,.54);
 face.z=response239(m.face[2],sat239(-.73*m.angular.x-.133*m.hacc.z-.56*m.hvel.z+.27*tilt.z),h,17.4,.52);
 face.restrained=Number(hat241());
 face.advance++;
 const wind=.36*rate+1.68*side;
 const wake=-.77*m.pvel.x-.068*m.pa.x-.235*m.torso.y;
 m.spin=response239(m.turn,sat239(wind+wake),h,9.65,.48);
 m.lag=response239(m.flounce,sat239(.78*wind+.53*wake),h,7.8,.447);
 m.fold=response239(m.roll,sat239(-.39*m.pvel.z-.056*m.pa.z-.093*m.torso.x+.042*rate),h,8.2,.54);
 m.bell=sat239(.287*rate+1.454*side-.071*m.pa.x-.59*m.torso.y-.72*m.pvel.x);
 m.chime=sat239(-.042*m.pa.z-.36*m.pvel.z-.23*m.torso.x);
 m.enabled=!!h;m.ready=!!step;m.pose=state.take;m.cut=state.hair;m.suit=state.outfit;
 m.hp=hp;m.hq=hq;m.cq=cq;m.cp=cp;
}
// Correct the shell about its moving hip *after* the baked Ruri rotations.
// Lift grows down the skirt. Adjacent pleat strips share the same phase field.
function flounce239(v,it,row,j,known,r){
 const m=touch239.get(v);if(!m?.enabled)return;
 const a=Math.floor(j/4)*Math.PI/10,depth=row/3;
 const drive=(known?.56:1)*[.012,.293,.485,.589][row];
 const phase=.63*m.spin+.37*m.lag;
 const flow=m.spin*.76+m.lag*.24;
 const twist=.114*phase,drift=.065*flow;
 const tide=.019*Math.abs(flow)*depth;
 const dx=drive*(Math.cos(a)*twist+drift+tide*Math.sin(a)+.014*Math.sin(2*a+.42)*m.lag);
 const dz=drive*(-Math.sin(a)*twist+.071*m.fold+tide*Math.cos(a)+.012*Math.cos(a-.34)*m.spin);
 r.set(-dz*.5,0,dx*.5,1).normalize();
 it.b.quaternion.multiply(r)
}
// Only the two hanging rails receive inertia. The upper rail, the cuff and
// the stitched root remain controlled by their true elbow and wrist pose.
function sode239(v,bag,points,id,step,held,P,E,H,right,front,place){
 const m=touch239.get(v);if(!m)return;
 const a=m.arms[id],s=id==='L'?1:-1;
 const ref=P.clone().lerp(H,.65).lerp(E,.32);
 const off=!m.enabled||!a.ref||!step||!state.springs||step>.098||ref.distanceToSquared(a.ref)>.028;
 if(off){a.vel=V3();a.drift=empty239();a.depth=empty239();a.hang=empty239()}
 const h=off?0:step;
 if(h)a.vel.lerp(ref.clone().sub(a.ref).multiplyScalar(1/h).clampLength(0,1.74),1-Math.exp(-h*17));
 a.ref=ref;
 const fan=.88*m.rate+3.01*m.x;
 const x=sat239(.455*fan-1.29*a.vel.dot(right)-.17*m.torso.y+.035*m.spin);
 const z=sat239(-s*fan*.366-1.42*a.vel.dot(front)+.23*m.torso.x);
 const d=response239(a.drift,x,h,9.25+(id==='L'?.28:0),.54);
 const b=response239(a.depth,z,h,8.64,.5);
 const y=response239(a.hang,sat239(-1.85*a.vel.y),h,10.26,.58);
 const low=H.y<E.y-.048,extent=held?1:low?.64:.87;
 const p=V3(),q=V3(),t=V3();
 for(let i=2;i<=16;i++){
   const j=points[i],w=T.MathUtils.smoothstep(j.t,.11,.91)*extent;
   const pos=j.tip.getWorldPosition(p),pin=j.top.getWorldPosition(t);
   const radius=Math.max(.098,pin.distanceTo(pos));
   const donor=pos.clone().sub(pin);
   q.copy(right).multiplyScalar((.039*d+.012*m.lag)*w)
    .addScaledVector(front,(.053*b-.010*s*m.spin)*w);
   q.y+=y*.020*w;
   // Arc-length projection inhibits stretching of the embroidery.
   const dist=donor.length();donor.add(q);
   if(dist>.025)donor.setLength(dist+.16*(donor.length()-dist));
   q.copy(pin).add(donor).sub(pos);
   place(j.tip,pos.add(q));
   const mid=j.mid.getWorldPosition(p);
   place(j.mid,mid.addScaledVector(q,.403+.036*j.t));
 }
}
function telemetry239(v){
 const m=touch239.get(v);if(!m)return null;
 return {rate:m.rate,pan:m.pan,spin:m.spin,lag:m.lag,wind:v.scene.userData.yarn239?.pull,bell:m.bell,
  born:m.enabled,face:[m.hair.x,m.hair.y,m.hair.z],samples:m.hair.shown||[]}
}

// Pose-space volume corrections. Deltas are in pre-skin coordinates so
// normals, landmarks and the shadow pass share the same elbow cross section.
const hinge239=new WeakMap();
function mountHinges239(v){
 const table={},pack=flowLibrary.garment['config.json'].hinges239;
 for(const [key,side] of [['L','left'],['R','right'],['WR','right'],['WL','left']]){
   const s=key.slice(-1);
   const o=v.scene.getObjectByName('Frame_Arm_'+s);
   if(!o?.geometry?.morphAttributes?.position)continue;
   const g=o.geometry,m=g.morphAttributes,count=g.attributes.position.count;
   const id=(key[0]==='W'?'WaveArc239_':'SleeveArc239_')+s;
   const slot=m.position.length;
   if(m.normal.length!==slot)throw Error('arm targets');
   for(const k of ['position','normal']){
     const u=new T.BufferAttribute(new Float32Array(count*3),3);u.name=id;m[k].push(u)
   }
   // GLTFLoader stores the named corrective map on the mesh, not always on the attributes.
   const prior=o.morphTargetDictionary||{},weights=o.morphTargetInfluences;
   o.morphTargetDictionary={...prior,[id]:slot};
   if(weights&&Array.isArray(weights)&&weights.length===slot)weights.push(0);
   else o.morphTargetInfluences=Array.from({length:slot+1},(_,i)=>weights?.[i]||0);
   table[key]={o,slot,fold:prior['ElbowFold_'+s],wave:key[0]==='W',fore:v.humanoid.getRawBoneNode(side+'LowerArm')};
 }
 hinge239.set(v,table);if(pack)updateHinge239(v,pack)
}
function updateHinge239(v,info){
 const table=hinge239.get(v);if(!table)return;
 for(const [s,it]of Object.entries(table)){
    const {o,slot}=it,geometry=o.geometry,keys=geometry.morphAttributes;
    const src=info?.[s];
    for(const k of ['position','normal']){
       const to=keys[k][slot];
       if(src)to.array.set(new Float32Array(convertBytes(src[k])));
       else to.array.fill(0);
       to.needsUpdate=true;geometry.attributes[k].needsUpdate=true;
    }
    it.enabled=!!src
 }
}
function hingePose239(v){
 const table=hinge239.get(v);if(!table)return;
 for(const {o,slot,enabled,wave,fold,fore} of Object.values(table)){
   const on=enabled&&state.outfit==='cafe';
   let amount=0;
   if(on&&wave){
    // The longitudinal axis is X. Its cosine is invariant to forearm twist.
    const q=fore.quaternion,cos=1-2*(q.y*q.y+q.z*q.z);
    const bend=Math.min(1,Math.max(0,(.55-cos)/.923));
    const gate=Math.min(1,Math.max(0,((o.morphTargetInfluences[fold]||0)-.35)/.57));
    amount=gate*gate*(3-2*gate)*bend*bend;
   }else if(on&&state.take==='idle'&&(!touch?.active||touch.additive)) amount=1-(touch?.fade||0);
   o.morphTargetInfluences[slot]=amount
 }
}

// All five presets use the loaded six-second breathing clock. Local limb
// rotations are rebuilt from the sampled neutral pose every time, never added
// to the previous frame. No additional character, animation or HTTP load.
const idleTitles239={dress:'舞台待机',practice:'练习待机',shrine:'红梅垂袖',inari:'铃祭执扇',cafe:'茶会迎宾'};
const names239=()=>state.outfit==='inari'&&!state.fan?'铃祭空手':idleTitles239[state.outfit]||'呼吸待机';
let cachedIdle239,requested239=0;
function idleSwitch239(){
 touch?.stop(true);
 state.loop=true;state.play=true;
 if(state.take==='idle'&&actor&&clip){
   requested239++;
   actor.reset().play();looping();
   actor.time=0.;reset239(avatar);turn?.reset(controls.getAzimuthalAngle());zeroTurn(avatar,controls.getAzimuthalAngle(),controls.target);
   avatar.springBoneManager?.reset();
   advance(0);
   for(let i=0;i<6&&state.springs;i++)avatar.update(1/60);
   advance(0);
 }else {
   // The boot path stores this clip before the shelf is made interactive.
   take('idle',0,true,cachedIdle239)
 }
 updatePosition();drawControls();draw();last=performance.now()
}
let posture239={};
function tune239(o){posture239=o||{}}
function stance239(){
 if(state.take!=='idle'||touch?.active||state.outfit==='inari')return;
 const wear=state.outfit,b=n=>avatar.humanoid.getNormalizedBoneNode(n);
 const k=(actor?.time||0)*Math.PI/3,D=Math.PI/180;
 const s1=Math.sin(k),s2=Math.sin(k*2+.7),air=Math.cos(k-.38),sway=Math.sin(k+.76);
 const A=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(D*x,D*y,D*z,'ZYX'));
 const add=(n,x,y,z)=>b(n)?.quaternion.multiply(A(x,y,z));
 const rot=(n,x,y,z)=>b(n)?.quaternion.copy(A(x,y,z));
 const glide=(s,deg,a,roll)=>A(roll,-s*a,s*deg);
 const handKeys=['Index','Middle','Ring','Little'];
 function fingers(id,s,close,fan,phase,thumb=1){
   // Independent MCP, PIP, DIP and opposing thumb. Mirror the curl,
   // not the absolute bone rotations, around each hand's local palm.
   for(let i=0;i<4;i++){
    const key=id+handKeys[i],flex=[9.,13.,16.4,20.][i]*close;
    const drift=.78*Math.sin(k+.5*i+phase);
    const extension=wear==='cafe'&&id==='left'?(posture239.cascade||[0,-.8,2.82,13.14])[i]:0;
    rot(key+'Proximal',s*(i-1.6)*1.6,s*[-5.2,-1.35,1.62,5.4][i]*fan,-s*(flex+drift-extension));
    rot(key+'Intermediate',0,0,-s*(flex*.89+2.4+.71*drift));
    rot(key+'Distal',0,0,-s*(flex*.5+1.2+.35*drift))
   }
   const t=posture239[id+'Thumb']||(wear==='cafe'&&id==='left'?[6.3,12.4,.75,8.73,-2.37,1.62,-4.8]:[7.2,7.7,-2.75,5.4,-3.1,2.6,-4.4]);
   rot(id+'ThumbMetacarpal',t[0]*thumb,s*t[1]*thumb,s*(t[2]*thumb+.37*air));
   rot(id+'ThumbProximal',1.1*thumb,s*t[3]*thumb,s*t[4]*thumb);
   rot(id+'ThumbDistal',0,s*t[5]*thumb,s*t[6]*thumb)
 }
 function arm(id,s,t,grip){
   // Directions in shoulder-parent space keep the elbow away from a
   // mirrored side bend while allowing anatomical forearm pronation.
   const [bank,upper,reach,roll,lower,lift,pron,hand,depth,palm]=t;
   const qs=A(0,0,bank*s),qu=glide(s,upper,reach,roll),ql=glide(s,lower,lift,pron),qh=glide(s,hand,depth,palm);
   b(id+'Shoulder').quaternion.copy(qs);
   b(id+'UpperArm').quaternion.copy(qs.clone().invert().multiply(qu));
   b(id+'LowerArm').quaternion.copy(qu.clone().invert().multiply(ql));
   b(id+'Hand').quaternion.copy(ql.clone().invert().multiply(qh));
   fingers(id,s,...grip)
 }
 if(wear==='dress'){
   // Preserve the stage idle and its face cue.
   add('head',.48*air,1.3*sway,.35*air);add('leftHand',.6*s2,0,1.3*air);return
 }
 if(wear==='practice'){
   add('chest',-1.1+.57*air,-4.6+1.2*sway,1.1);
   add('head',-1.+.57*s1,5.6+.8*air,-4.6+.59*s2);
   add('rightUpperArm',-8.9,-3.5,3.75+.75*s1);
   add('rightLowerArm',3.1,2.6,-1.2+1.02*air);
   add('leftUpperArm',9.2,-4.1,2.14+.76*air);
   add('leftLowerArm',17.1,-24.,31.3+1.49*s1);
   add('leftHand',8.3,-4.6,-2.8+1.25*air);
   fingers('left',1,.76,.53,1.6,.96);fingers('right',-1,.45,.76,.3,.51);return
 }
 if(wear==='shrine'){
   add('spine',-.42*air,2.4+.74*air,-.35*sway);
   add('neck',1.56+.65*s1,-2.8-.46*sway,1.35);
   add('head',.54*air,1.35*s1,2.35+.6*air);
   add('rightUpperArm',-1.88,1.6,-9.5-.58*air);
   add('rightLowerArm',-1.,1.8,-5.8-.8*sway);
   add('rightHand',13.,-2.,-6.1-1.14*air);
   add('leftUpperArm',3.8,2.6,6.15+.5*s1);
   add('leftLowerArm',-3.,-2.8,5.5+.84*air);
   add('leftHand',5.2,1.7,8.9+1.26*sway);
   fingers('left',1,.47,1.02,.4);fingers('right',-1,.31,1.06,1.7);return
 }
 if(wear!=='cafe')return;
 const p=posture239;
 // Leg placement is the measured shoe pose. The upper body has a
 // separate balance and a soft, asymmetric greeting.
 b('hips').position.set(0,.853,0);
 for(const key of ['hips','spine','chest','upperChest','neck','head'])b(key)?.quaternion.identity();
 for(const [n,a] of Object.entries(flowLibrary.garment['config.json'].cafeRest))if(/Leg|Foot/.test(n))b(n).quaternion.fromArray(a);
 rot('spine',.28*s1,-1.72+.5*sway,.3*air);
 rot('chest',-.66*s1,-.63,.21*air);
 rot('upperChest',-.37*s1,.49*air,.13*air);
 rot('neck',1.4+.25*s1,.84,1.4);
 rot('head',.56*air,2.25+1.11*sway,2.8+.55*s2);
 const L=p.L||[-.85,-59.2,10.4,11.4,23.1,23.3,24.,16.7,13.42,31.4];
 const R=p.R||[-2.16,-61.7,3.16,11.,-43.92,10.9,24.72,-47.52,8.63,50.74];
 arm('left',1,[L[0]+.35*s1,L[1]+.66*s1,L[2]-.65*air,L[3],L[4]+1.84*s1+.36*s2,L[5]+1.1*air,L[6],L[7]+2.42*s1+.59*s2,L[8]+air,L[9]+.87*sway],p.lf||[.43,.64,1.22,.84]);
 arm('right',-1,[R[0]+.26*s1,R[1]-.42*air,R[2]+.48*sway,R[3],R[4]-.71*air,R[5]+.92*s1,R[6],R[7]-.89*sway,R[8],R[9]],p.rf||[.39,1.07,.28,.82])
}

// Measure one step in clip time. Motion data and all wardrobe panels remain in memory.
const profile240=[[0.5,0,0],[0.514562,0,0],[0.529129,0.001726,0],[0.543702,0.007385,0],[0.55828,0.016772,0],[0.572864,0.029669,0],[0.587453,0.045857,0],[0.602048,0.06512,0],[0.616648,0.087238,0],[0.631254,0.111994,0],[0.645865,0.13917,0],[0.660481,0.168547,0],[0.675103,0.199909,0],[0.689731,0.233036,0],[0.704364,0.267711,0],[0.719002,0.303716,0],[0.733646,0.340832,0],[0.748295,0.378843,0],[0.76295,0.417529,0],[0.77761,0.456673,0],[0.792275,0.496057,0],[0.806946,0.535462,0],[0.821622,0.574672,0],[0.836304,0.613467,0],[0.850991,0.65163,0],[0.865684,0.688943,0],[0.880381,0.725188,0],[0.895085,0.760146,0],[0.909793,0.7936,0],[0.924507,0.825332,0],[0.939226,0.855124,0],[0.953951,0.882758,0],[0.968681,0.908015,0],[0.983416,0.930678,0],[0.998157,0.950529,0],[1.012908,0.96735,0],[1.027675,0.980922,0],[1.042458,0.991028,0],[1.057256,0.99745,0],[1.072067,0.99997,0],[1.086891,1,0],[1.101727,1,0],[1.116572,1,0],[1.131427,1,0],[1.146289,1,0],[1.161159,1,0],[1.176035,1,0],[1.190915,1,0],[1.205799,1,0],[1.220686,1,0],[1.235575,1,0],[1.250463,1,0],[1.265351,1,0],[1.280238,1,0],[1.295121,1,0],[1.31,1,0],[1.324875,1,0],[1.339743,1,0],[1.354604,1,0],[1.369457,1,0],[1.3843,1,0],[1.399133,1,0],[1.413954,1,0],[1.428763,1,0],[1.443557,1,0],[1.458337,1,0],[1.473101,1,0],[1.487848,1,0],[1.502576,1,0],[1.517281,1,0],[1.531961,1,0],[1.546617,1,0],[1.561253,1,0],[1.575869,1,0],[1.590467,1,0],[1.60505,1,0],[1.619618,1,0],[1.634174,1,0],[1.648719,1,0],[1.663256,1,0],[1.677785,1,0],[1.692309,1,0],[1.70683,1,0],[1.721349,1,0],[1.735868,1,0],[1.750389,1,0],[1.764914,1,0],[1.779444,1,0],[1.793981,1,0],[1.808528,1,0],[1.823085,1,0],[1.837654,1,0],[1.852238,1,0],[1.866838,1,0],[1.881456,1,0],[1.896094,1,0],[1.910753,1,0],[1.925435,1,0],[1.940143,1,0],[1.954877,1,0],[1.96964,1,0],[1.984433,1,0],[1.999258,1,0],[2.014123,1,0],[2.029034,1,0],[2.043988,1,0],[2.058981,1,0],[2.074011,1,0],[2.089075,1,0],[2.104169,1,0],[2.11929,1,0],[2.134435,1,0],[2.149601,1,0],[2.164785,1,0],[2.179984,1,0],[2.195194,1,0],[2.210413,1,0],[2.225638,1,0],[2.240864,1,0],[2.25609,1,0],[2.271312,1,0],[2.286527,1,0],[2.301732,1,0],[2.316923,1,0],[2.332098,1,0],[2.347253,1,0],[2.362386,1,0],[2.377493,1,0],[2.392571,1,0],[2.407618,1,0],[2.422629,1,0],[2.437602,1,0],[2.452533,1,0],[2.46742,1,0],[2.48226,1,0],[2.497049,1,0],[2.511782,1,0],[2.526459,1,0],[2.541082,1,0],[2.555655,1,0],[2.570181,1,0],[2.584664,1,0],[2.599109,1,0],[2.613517,1,0],[2.627893,1,0],[2.642241,1,0],[2.656564,1,0],[2.670866,1,0],[2.68515,1,0],[2.69942,1,0],[2.71368,1,0],[2.727932,1,0],[2.742182,1,0],[2.756432,1,0],[2.770686,1,0],[2.784947,1,0],[2.799219,1,0],[2.813507,1,0],[2.827812,1,0],[2.84214,1,0],[2.856493,1,0],[2.870876,1,0],[2.885291,1,0],[2.899742,1,0],[2.914234,1,0],[2.928769,1,0],[2.943351,1,0],[2.957985,1,0],[2.972672,1,0],[2.987418,1,0],[3.002225,1,0],[3.017097,1,0],[3.032032,1,0],[3.047025,1,0],[3.062072,1,0],[3.077171,1,0],[3.092317,1,0],[3.107507,1,0],[3.122736,1,0],[3.138001,1,0],[3.153298,1,0],[3.168624,1,0],[3.183973,1,0],[3.199344,1,0],[3.214731,1,0],[3.230131,1,0],[3.245541,1,0],[3.260956,1,0],[3.276373,1,0],[3.291787,1,0],[3.307196,1,0],[3.322595,1,0],[3.33798,1,0],[3.353348,1,0],[3.368695,1,0],[3.384017,1,0],[3.39931,1,0],[3.414571,1,0],[3.429795,1,0],[3.444979,1,0],[3.460119,1,0],[3.475212,1,0],[3.490253,1,0],[3.50524,1,0],[3.520186,1,0],[3.535099,1,0],[3.549979,1,0],[3.564829,1,0],[3.57965,1,0],[3.594445,1,0],[3.609214,1,0],[3.623961,1,0],[3.638687,1,0],[3.653394,1,0],[3.668084,1,0],[3.682758,1,0],[3.697419,1,0],[3.712068,1,0],[3.726708,1,0],[3.74134,1,0],[3.755967,1,0],[3.770589,1,0],[3.78521,1,0],[3.79983,1,0],[3.814452,1,0],[3.829078,1,0],[3.843709,1,0],[3.858347,1,0],[3.872995,1,0],[3.887655,1,0],[3.902327,1,0],[3.917014,1,0],[3.931719,1,0],[3.946442,1,0],[3.961185,1,0],[3.975952,1,0],[3.990742,1,0],[4.005558,1,0],[4.020382,1,0],[4.035211,1,0],[4.050044,1,0],[4.064882,1,0],[4.079725,1,0],[4.094573,1,0],[4.109426,1,0],[4.124285,1,0],[4.139149,1,0],[4.15402,1,0],[4.168896,1,0],[4.183779,1,0],[4.198669,1,0],[4.213565,1,0],[4.228468,1,0],[4.243378,1,0],[4.258295,1,0],[4.27322,1,0],[4.288152,1,0],[4.303092,1,0],[4.31804,1,0],[4.332997,1,0],[4.347962,1,0],[4.362935,1,0],[4.377918,1,0],[4.392909,1,0],[4.40791,1,0],[4.422919,1,0],[4.437939,1,0],[4.452968,1,0],[4.468008,1,0],[4.483057,1,0],[4.498117,1,0],[4.513166,1,0],[4.528173,1,0],[4.543142,1,0],[4.558079,1,0],[4.572989,1,0],[4.587877,1,0],[4.602748,1,0],[4.617607,1,0],[4.632458,1,0],[4.647308,1,0],[4.662161,1,0],[4.677023,1,0],[4.691897,1,0],[4.70679,1,0],[4.721707,1,0],[4.736652,1,0],[4.751631,1,0],[4.766648,1,0],[4.781709,1,0],[4.796819,1,0],[4.811983,1,0],[4.827206,1,0],[4.842493,1,0],[4.857849,1,0],[4.873279,1,0.000003],[4.888789,1,0.000338],[4.904383,1,0.001225],[4.920066,1,0.002653],[4.935843,1,0.00461],[4.951721,1,0.007085],[4.967702,1,0.010068],[4.983794,1,0.013548],[5,1,0.017514],[5.01628,1,0.021955],[5.032593,1,0.02686],[5.048944,1,0.032218],[5.06534,1,0.038018],[5.081785,1,0.044249],[5.098286,1,0.050901],[5.114847,1,0.057962],[5.131475,1,0.065421],[5.148174,1,0.073268],[5.164951,1,0.081492],[5.181811,1,0.090082],[5.19876,1,0.099026],[5.215802,1,0.108315],[5.232944,1,0.117936],[5.250192,1,0.127879],[5.26755,1,0.138134],[5.285024,1,0.148689],[5.302621,1,0.159533],[5.320344,1,0.170656],[5.338201,1,0.182046],[5.356196,1,0.193692],[5.374335,1,0.205584],[5.392624,1,0.217712],[5.411068,1,0.230062],[5.429673,1,0.242626],[5.448444,1,0.255392],[5.467387,1,0.268349],[5.486507,1,0.281485],[5.505816,1,0.294792],[5.525407,1,0.308256],[5.545297,1,0.321868],[5.565468,1,0.335616],[5.585905,1,0.34949],[5.60659,1,0.363479],[5.627507,1,0.377571],[5.648638,1,0.391756],[5.669968,1,0.406023],[5.691478,1,0.420361],[5.713153,1,0.434759],[5.734975,1,0.449206],[5.756928,1,0.463691],[5.778995,1,0.478204],[5.801159,1,0.492733],[5.823403,1,0.507267],[5.84571,1,0.521796],[5.868064,1,0.536309],[5.890448,1,0.550794],[5.912845,1,0.565241],[5.935238,1,0.579639],[5.95761,1,0.593977],[5.979945,1,0.608244],[6.002226,1,0.622429],[6.02456,1,0.636521],[6.047018,1,0.65051],[6.069592,1,0.664384],[6.092272,1,0.678132],[6.115048,1,0.691744],[6.137912,1,0.705208],[6.160855,1,0.718515],[6.183866,1,0.731651],[6.206936,1,0.744608],[6.230057,1,0.757374],[6.253219,1,0.769938],[6.276413,1,0.782288],[6.299629,1,0.794416],[6.322858,1,0.806308],[6.346091,1,0.817954],[6.369318,1,0.829344],[6.39253,1,0.840467],[6.415718,1,0.851311],[6.438872,1,0.861866],[6.461984,1,0.872121],[6.485044,1,0.882064],[6.508046,1,0.891685],[6.531038,1,0.900974],[6.554032,1,0.909918],[6.577029,1,0.918508],[6.600028,1,0.926732],[6.623028,1,0.934579],[6.646029,1,0.942038],[6.669031,1,0.949099],[6.692032,1,0.955751],[6.715033,1,0.961982],[6.738033,1,0.967782],[6.761032,1,0.97314],[6.784028,1,0.978045],[6.807022,1,0.982486],[6.830012,1,0.986452],[6.853,1,0.989932],[6.875983,1,0.992915],[6.898961,1,0.99539],[6.921935,1,0.997347],[6.944903,1,0.998775],[6.967865,1,0.999662],[6.99082,1,0.999997],[7.013775,1,1],[7.036754,1,1],[7.059756,1,1],[7.082777,1,1],[7.10581,1,1],[7.128853,1,1],[7.1519,1,1],[7.174947,1,1],[7.197988,1,1],[7.22102,1,1],[7.244037,1,1],[7.267035,1,1],[7.290009,1,1],[7.312955,1,1],[7.335867,1,1],[7.358742,1,1],[7.381574,1,1],[7.40436,1,1],[7.427093,1,1],[7.44977,1,1],[7.472386,1,1],[7.494936,1,1],[7.517412,1,1],[7.539806,1,1],[7.562125,1,1],[7.584377,1,1],[7.606567,1,1],[7.628703,1,1],[7.650791,1,1],[7.672839,1,1],[7.694853,1,1],[7.71684,1,1],[7.738807,1,1],[7.76076,1,1],[7.782708,1,1],[7.804656,1,1],[7.826611,1,1],[7.848581,1,1],[7.870571,1,1],[7.89259,1,1],[7.914644,1,1],[7.936739,1,1],[7.958883,1,1],[7.981082,1,1],[8.003343,1,1],[8.025646,1,1],[8.047977,1,1],[8.070332,1,1],[8.092712,1,1],[8.115114,1,1],[8.137537,1,1],[8.159978,1,1],[8.182437,1,1],[8.204912,1,1],[8.2274,1,1],[8.249901,1,1],[8.272412,1,1],[8.294933,1,1],[8.31746,1,1],[8.339994,1,1],[8.362531,1,1],[8.385071,1,1],[8.407612,1,1],[8.430151,1,1],[8.452688,1,1],[8.475221,1,1],[8.497748,1,1],[8.520256,1,1],[8.54273,1,1],[8.565178,1,1],[8.587604,1,1],[8.610015,1,1],[8.632416,1,1],[8.654812,1,1],[8.677211,1,1],[8.699617,1,1],[8.722037,1,1],[8.744475,1,1],[8.766939,1,1],[8.789434,1,1],[8.811965,1,1],[8.834538,1,1],[8.85716,1,1],[8.879836,1,1],[8.902571,1,1],[8.925373,1,1],[8.948245,1,1],[8.971195,1,1],[8.994228,1,1],[9.017362,1,1],[9.040624,1,1],[9.064003,1,1],[9.087487,1,1],[9.111062,1,1],[9.134718,1,1],[9.15844,1,1],[9.182218,1,1],[9.206038,1,1],[9.229889,1,1],[9.253757,1,1],[9.277631,1,1],[9.301497,1,1],[9.325344,1,1],[9.349159,1,1],[9.37293,1,1],[9.396645,1,1],[9.42029,1,1],[9.443854,1,1],[9.467323,1,1],[9.490687,1,1],[9.513944,1,1],[9.537137,1,1],[9.560274,1,1],[9.583359,1,1],[9.606397,1,1],[9.62939,1,1],[9.652343,1,1],[9.675259,1,1],[9.698141,1,1],[9.720995,1,1],[9.743823,1,1],[9.766628,1,1],[9.789416,1,1],[9.812189,1,1],[9.834951,1,1],[9.857707,1,1],[9.880459,1,1],[9.903211,1,1],[9.925968,1,1],[9.948732,1,1],[9.971508,1,1],[9.994299,1,1],[10.017094,1,1],[10.039858,1,1],[10.062593,1,1],[10.085303,1,1],[10.107992,1,1],[10.130664,1,1],[10.153323,1,1],[10.175973,1,1],[10.198617,1,1],[10.221259,1,1],[10.243904,1,1],[10.266555,1,1],[10.289216,1,1],[10.311891,1,1],[10.334584,1,1],[10.357299,1,1],[10.380039,1,1],[10.402809,1,1],[10.425612,1,1],[10.448452,1,1],[10.471334,1,1],[10.494261,1,1],[10.517232,1,1],[10.54024,1,1],[10.56328,1,1],[10.586352,1,1],[10.609453,1,1],[10.632581,1,1],[10.655734,1,1],[10.67891,1,1],[10.702107,1,1],[10.725324,1,1],[10.748557,1,1],[10.771805,1,1],[10.795066,1,1],[10.818338,1,1],[10.841618,1,1],[10.864905,1,1],[10.888197,1,1],[10.911492,1,1],[10.934787,1,1],[10.958081,1,1],[10.981372,1,1],[11.004658,1,1],[11.027974,1,1],[11.051333,1,1],[11.07473,1,1],[11.098157,1,1],[11.12161,1,1],[11.145082,1,1],[11.168567,1,1],[11.192059,1,1],[11.215553,1,1],[11.239042,1,1],[11.26252,1,1],[11.285981,1,1],[11.30942,1,1],[11.33283,1,1],[11.356206,1,1],[11.379541,1,1],[11.40283,1,1],[11.426066,1,1],[11.449244,1,1],[11.472357,1,1],[11.4954,1,1],[11.518356,1,1],[11.541207,1,1],[11.563962,1,1],[11.586634,1,1],[11.609232,1,1],[11.631769,1,1],[11.654255,1,1],[11.676702,1,1],[11.69912,1,1],[11.721521,1,1],[11.743916,1,1],[11.766317,1,1],[11.788733,1,1],[11.811177,1,1],[11.83366,1,1],[11.856192,1,1],[11.878786,1,1],[11.901451,1,1],[11.9242,1,1],[11.947043,1,1],[11.969991,1,1],[11.993056,1,1],[12.016249,1,1],[12.039573,1,1],[12.063014,1,1],[12.086561,1,1],[12.110202,1,1],[12.133924,1,1],[12.157715,1,1],[12.181564,1,1],[12.205457,1,1],[12.229382,1,1],[12.253329,1,1],[12.277283,1,1],[12.301233,1,1],[12.325167,1,1],[12.349073,1,1],[12.372938,1,1],[12.39675,1,1],[12.420496,1,1],[12.444166,1,1],[12.467746,1,1],[12.491224,1,1],[12.514601,1,1],[12.537917,1,1],[12.561181,1,1],[12.584396,1,1],[12.607566,1,1],[12.630696,1,1],[12.653787,1,1],[12.676846,1,1],[12.699874,1,1],[12.722877,1,1],[12.745857,1,1],[12.76882,1,1],[12.791768,1,1],[12.814705,1,1],[12.837635,1,1],[12.860562,1,1],[12.883491,1,1],[12.906423,1,1],[12.929364,1,1],[12.952317,1,1],[12.975286,1,1],[12.998275,1,1],[13.021262,1,1],[13.04422,1,1],[13.067151,1,1],[13.09006,1,1],[13.112951,1,1],[13.135829,1,1],[13.158697,1,1],[13.181561,1,1],[13.204423,1,1],[13.227289,1,1],[13.250163,1,1],[13.273049,1,1],[13.29595,1,1],[13.318872,1,1],[13.341819,1,1],[13.364794,1,1],[13.387803,1,1],[13.410849,1,1],[13.433936,1,1],[13.457069,1,1],[13.480252,1,1],[13.503489,1,1],[13.526784,1,1],[13.550135,1,1],[13.573536,1,1],[13.596983,1,1],[13.620472,1,1],[13.643998,1,1],[13.667556,1,1],[13.691143,1,1],[13.714752,1,1],[13.738381,1,1],[13.762024,1,1],[13.785676,1,1],[13.809334,1,1],[13.832992,1,1],[13.856647,1,1],[13.880293,1,1],[13.903926,1,1],[13.927541,1,1],[13.951134,1,1],[13.974701,1,1],[13.998236,1,1],[14.021759,1,1],[14.045297,1,1],[14.068846,1,1],[14.092404,1,1],[14.115968,1,1],[14.139535,1,1],[14.163102,1,1],[14.186665,1,1],[14.210221,1,1],[14.233768,1,1],[14.257303,1,1],[14.280822,1,1],[14.304323,1,1],[14.327802,1,1],[14.351257,1,1],[14.374683,1,1],[14.398079,1,1],[14.421442,1,1],[14.444767,1,1],[14.468053,1,1],[14.491296,1,1],[14.514519,1,1],[14.537814,1,0.999738],[14.561176,1,0.998753],[14.584587,1,0.997052],[14.608031,1,0.994652],[14.631494,1,0.991569],[14.654958,1,0.98782],[14.678408,1,0.983421],[14.701828,1,0.97839],[14.725202,1,0.972742],[14.748513,1,0.966496],[14.771746,1,0.959666],[14.794885,1,0.95227],[14.817913,1,0.944325],[14.840816,1,0.935847],[14.863576,1,0.926853],[14.886177,1,0.91736],[14.908605,1,0.907383],[14.930842,1,0.896941],[14.952872,1,0.886049],[14.974681,1,0.874724],[14.996251,1,0.862983],[15.017618,1,0.850842],[15.038872,1,0.838319],[15.060014,1,0.82543],[15.081045,1,0.812191],[15.101965,1,0.798619],[15.122773,1,0.784731],[15.14347,1,0.770543],[15.164054,1,0.756072],[15.184527,1,0.741336],[15.204887,1,0.726349],[15.225135,1,0.71113],[15.245271,1,0.695694],[15.265294,1,0.680059],[15.285204,1,0.664241],[15.305002,1,0.648257],[15.324687,1,0.632123],[15.344258,1,0.615856],[15.363717,1,0.599473],[15.383062,1,0.58299],[15.402294,1,0.566425],[15.421412,1,0.549793],[15.440416,1,0.533111],[15.459307,1,0.516396],[15.478083,1,0.499665],[15.496746,1,0.482935],[15.515296,1,0.466221],[15.533738,1,0.449541],[15.552075,1,0.432911],[15.570309,1,0.416349],[15.588442,1,0.39987],[15.606475,1,0.383491],[15.624412,1,0.367229],[15.642253,1,0.351101],[15.660002,1,0.335123],[15.677661,1,0.319312],[15.695231,1,0.303684],[15.712714,1,0.288257],[15.730114,1,0.273047],[15.747431,1,0.25807],[15.764668,1,0.243344],[15.781827,1,0.228884],[15.798911,1,0.214708],[15.815921,1,0.200832],[15.832859,1,0.187273],[15.849728,1,0.174048],[15.86653,1,0.161173],[15.883267,1,0.148664],[15.89994,1,0.13654],[15.916553,1,0.124815],[15.933107,1,0.113507],[15.949604,1,0.102633],[15.966047,1,0.092209],[15.982437,1,0.082251],[15.998776,1,0.072777],[16.015048,1,0.063804],[16.031229,1,0.055347],[16.047322,1,0.047423],[16.06333,1,0.04005],[16.079258,1,0.033243],[16.095109,1,0.02702],[16.110886,1,0.021397],[16.126593,1,0.016391],[16.142233,1,0.012018],[16.15781,1,0.008295],[16.173328,1,0.005239],[16.188789,1,0.002866],[16.204199,1,0.001193],[16.219559,1,0.000238],[16.234874,1,0],[16.250146,1,0],[16.265381,1,0],[16.280581,1,0],[16.295749,1,0],[16.31089,1,0],[16.326006,1,0],[16.341102,1,0],[16.35618,1,0],[16.371245,1,0],[16.3863,1,0],[16.401348,1,0],[16.416393,1,0],[16.431439,1,0],[16.446488,1,0],[16.461546,1,0],[16.476614,1,0],[16.491697,1,0],[16.506792,1,0],[16.521862,1,0],[16.536899,1,0],[16.551906,1,0],[16.566883,1,0],[16.581833,1,0],[16.596756,1,0],[16.611655,1,0],[16.626531,1,0],[16.641385,1,0],[16.65622,1,0],[16.671037,1,0],[16.685836,1,0],[16.700621,1,0],[16.715392,1,0],[16.730151,1,0],[16.744899,1,0],[16.759639,1,0],[16.774372,1,0],[16.789098,1,0],[16.803821,1,0],[16.818541,1,0],[16.83326,1,0],[16.84798,1,0],[16.862702,1,0],[16.877427,1,0],[16.892158,1,0],[16.906895,0.998777,0],[16.921642,0.993917,0],[16.936398,0.985538,0],[16.951165,0.973837,0],[16.965946,0.959011,0],[16.980741,0.941257,0],[16.995553,0.920771,0],[17.010378,0.89775,0],[17.025205,0.872391,0],[17.040032,0.844892,0],[17.05486,0.815448,0],[17.069688,0.784256,0],[17.084518,0.751514,0],[17.099348,0.717417,0],[17.114178,0.682164,0],[17.129009,0.64595,0],[17.143841,0.608973,0],[17.158673,0.571428,0],[17.173507,0.533514,0],[17.18834,0.495427,0],[17.203175,0.457363,0],[17.21801,0.41952,0],[17.232846,0.382094,0],[17.247682,0.345282,0],[17.262519,0.30928,0],[17.277357,0.274287,0],[17.292195,0.240497,0],[17.307034,0.208109,0],[17.321874,0.177319,0],[17.336714,0.148324,0],[17.351555,0.12132,0],[17.366396,0.096504,0],[17.381239,0.074074,0],[17.396082,0.054226,0],[17.410925,0.037156,0],[17.425769,0.023062,0],[17.440614,0.012141,0],[17.45546,0.004588,0],[17.470306,0.000602,0],[17.485153,0,0],[17.5,0,0]];
function stride240(){
  const n=Math.min(899.999999,Math.max(0,(actor?.time||0)*60)),i=Math.floor(n),a=n-i;
  return [0,1,2].map(k=>profile240[i][k]*(1-a)+profile240[i+1][k]*a)
}
function variant240(id){
 if(story241[id]&&Object.hasOwn(clips240,id+'_'+state.outfit))return id+'_'+state.outfit;
 return (id==='walk'||id==='run'||id==='stride')&&state.outfit!=='dress'?id+'_'+state.outfit:id
}
const airBook240=new WeakMap(),aero240={walk:.152,run:1.48};
function stepAir240(v,dt){clearWind242(v);releaseTips241(v);nativeStep241(v,dt);guideTips241(v,dt);driveWind242(v,book241().wind)}
function nativeStep241(v,dt){
 const active=(state.take==='walk'||state.take==='run'||state.take==='stride')&&state.springs;
 const flight=active&&(state.hair===0||state.outfit==='dress');
 v.scene.userData.gait240=active?state.take:'';
 if(!flight||!v.springBoneManager||dt<=0)return v.update(dt);
 let list=airBook240.get(v);
 if(!list){
  list=[];
  for(const j of v.springBoneManager.joints||[]){
    const m=j.bone.name.match(/^(Twin|Pleat|Tie)(?:L|R|\d+)?_(\d+)$/);
    if(m)list.push({j,k:m[1],index:+m[2],axis:V3()});
  }
  airBook240.set(v,list)
 }
 const run=state.take==='run';
 const [rate,rise,jog]=state.take==='stride'?stride240():[actor?.time/(run?17/24:1.125)||0,1,+run];
 const wind=rise*(aero240.walk+jog*(aero240.run-aero240.walk))*(state.outfit==='shrine'?.78:state.outfit==='cafe'||state.outfit==='inari'?.91:1);
 for(const p of list){
   const s=p.j.settings,k=p.k,num=p.index,depth=num/12;
   p.axis.copy(s.gravityDir);p.power=s.gravityPower;
   const a=s.gravityDir.multiplyScalar(s.gravityPower);
   if(k==='Twin'){
    p.stiff=s.stiffness;p.d=s.dragForce;
    s.stiffness*=1+rise*(.21+1.38*jog);s.dragForce+=(.645+.040*jog-s.dragForce)*rise;
    const x=wind*(.33+.74*T.MathUtils.smoothstep(depth,0,.74));
    a.z-=x*(1+.061*Math.sin(4*Math.PI*(rate-.15*depth)));
    a.y+=x*(.18+.19*depth+.042*Math.sin(4*Math.PI*(rate-.17*depth)));
    a.x+=x*.08*Math.sin(2*Math.PI*(rate-.14*depth))
   }else if(k==='Pleat'){
    a.z-=wind*.12;a.y+=wind*.049
   }else if(k==='Tie'){a.z+=wind*.124;a.x+=wind*.054*Math.sin(2*Math.PI*rate)}
   s.gravityPower=a.length();if(s.gravityPower>1e-8)a.normalize()
 }
 try{return v.update(dt)}
 finally{for(const p of list){const s=p.j.settings;s.gravityPower=p.power;s.gravityDir.copy(p.axis);if(p.k==='Twin'){s.stiffness=p.stiff;s.dragForce=p.d}}}
}

// Eye contact leads the head by a few frames. Time for blinks runs over
// multiple strides so a loop does not make the eyelids beat with the feet.
let time240=0;
const ramp240=(x,a,b)=>T.MathUtils.smoothstep(x,a,b);
const arc240=(x,a,b,c,d)=>ramp240(x,a,b)*(1-ramp240(x,c,d));
function attention240(face,dt,hold,moving){
 if(!hold&&(!touch?.active||moving))time240+=dt*(moving?state.speed:1);
 if(state.face!=='auto'||(touch?.active&&!moving))return;
 const set=(name,w)=>{
  const x=face.getExpression(name);if(!x)return;
  if(!expressionState.has(x))expressionState.set(x,x.weight);x.weight=Math.min(1,Math.max(0,w))
 };
 const t=actor?.time||0;
 if(state.take==='idle'&&look.eyes&&!look.base){
   const l=arc240(t,1.631,1.79,2.54,2.88),r=arc240(t,4.52,4.67,4.96,5.24);
   const happy=arc240(t,2.54,3.21,3.65,4.82),g=arc240(t,.285,.73,1.12,1.34);
   const amp=({dress:1,shrine:.71,practice:1.12,inari:.78,cafe:.98})[state.outfit]||1;
   const close=face.getValue('blink')||0,free=(1-Math.min(1,close*1.08));
   set('lookRight',(.23*l+.014*g)*amp*free);set('lookLeft',.161*amp*free*r);
   set('lookDown',(.080*l+.143*g)*amp*free);set('lookUp',.076*(1-l)*(1-g)*free);
   set('eyesCheer',(.082+.188*happy)*free);
   set('eyesRelaxed',(.044*l+.125*g)*free);set('eyesSurprised',(.204+.075*r+.039*l-.065*happy)*free);
   set('mouthSmile',.708+.15*happy-.066*l+.04*Math.sin(t*Math.PI/3));
   set('browUp',.197+.065*l+.081*r);set('browsHappy',.158*happy)
 }else if(state.take==='walk'||state.take==='run'){
   const run=state.take==='run',dur=run?17/24:1.125;
   const now=time240%(4*dur),peak=run?1.78:2.62;
   const b=arc240(now,peak-.102,peak,peak+.036,peak+(run?.162:.203)),room=1-b;
   set('blink',b);
   set('lookRight',(run?.073:.184)*arc240(now,.37,.64,1.13,1.52)*room);
   set('lookUp',room*(run?.108:.05));set('eyesCheer',room*(.058+.038*Math.sin(2*Math.PI*t/dur)));
   set('eyesSurprised',.163*room)
 }
}
// Work in the normalized head rest frame and use the viewing direction of the
// orthographic lens. Aim the eyes the rest of the way after a limited turn.
// No camera-position vector: on the full-length view that points at her feet.
const gaze248={last:null,tag:'',yaw:0,pitch:0,lag:0};
// A continuous arm curve supports the fabric through the greeting. All
// adjustments are on the existing 17 triples of sleeve support joints.
function relax248(T,v,ctx,sec){
 const bag=ctx.silkState;if(bag?.dress!=='inari')return;
 const smooth=T.MathUtils.smoothstep,S=(x,a,b)=>smooth(x,a,b);
 const strength=1.-smooth(sec,4.343,5.52);
 if(strength<.00001)return;
 const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion();
 const hip=bag.hips.getWorldPosition(V()),front=V(0,0,1).applyQuaternion(bag.hips.getWorldQuaternion(Q()));front.y=0;front.normalize();
 const right=V(front.z,0,-front.x);
 for(const {points:stations,sign,arm,elbow,hand}of bag.arms){
  const P=arm.getWorldPosition(V()),E=elbow.getWorldPosition(V()),H=hand.getWorldPosition(V());
  const start=arm.getWorldQuaternion(Q()),final=elbow.getWorldQuaternion(Q());
  const E0=P.clone().lerp(H,.5),loaded=S(.026+E.y-H.y,0,.165);
  const lateral=right.clone().multiplyScalar(sign);
  const pose=(bone,pos,rot,amt)=>{
    const parent=bone.parent;
    bone.position.lerp(parent.worldToLocal(pos),amt);
    const q=parent.getWorldQuaternion(Q()).invert().multiply(rot);
    bone.quaternion.slerp(q,amt);bone.updateMatrixWorld(false)
  };
  for(const row of ['top','mid','tip']){
   const track=stations.map(s=>({bone:s[row],pos:s[row].getWorldPosition(V()),rot:s[row].getWorldQuaternion(Q())}));
   for(let k=2;k<=16;k++){
    const {bone,pos,rot}=track[k],u=k/16,mid=row==='mid',top=row==='top';
    const w=S(u,.107,.30)*(top?1.-S(u,.685,.991):1.);
    const blend=w*strength*(.764+.223*loaded);
    if(blend<.00001)continue;
    const average=V(),qa=Q().set(0,0,0,0);
    let total=0;
    for(let j=2;j<=16;j++){
     const s=track[j],a=Math.exp(-.5*((k-j)/1.78)**2);
     const b=s.rot.dot(rot)>0?a:-a;
     average.addScaledVector(s.pos,a);total+=a;
     qa.x+=s.rot.x*b;qa.y+=s.rot.y*b;qa.z+=s.rot.z*b;qa.w+=s.rot.w*b
    }
    average.multiplyScalar(1/total);qa.normalize();
    const arch=E.clone().sub(E0);
    const ribbon=P.clone().lerp(H,u).addScaledVector(arch,4*u*(1-u)*.484);
    const q0=start.clone().slerp(final,S(u,.202,.781));
    if(top){
      const angle=qa.clone().slerp(q0,.472);
      const pad=ribbon.clone().lerp(average,.265);
      pad.addScaledVector(lateral,.004*Math.sin(u*Math.PI));
      pose(bone,pad,angle,blend)
    }else{
      const lower=S(u,.25,.994),curve=S(u,.26,.64)*(1-S(u,.73,.99));
      const soft=average.clone().lerp(pos,.263+.515*S(u,.81,.993));
      const f=mid?.46:1.;
      soft.addScaledVector(lateral,f*(.008*curve-.008*lower+.009*S(u,.74,.994)));
      soft.addScaledVector(front,f*(.032*lower+.031*curve-.035*S(u,.778,.993)));
      soft.y-=f*(.012*curve+.01*lower);
      pose(bone,soft,qa.clone().slerp(rot,.39),blend)
    }
   }
  }
 }
 const balance=S(sec,1.04,2.27)*(1-S(sec,3.72,4.61));
 if(balance>0){
   const C=Q().setFromUnitVectors(V(0,0,1),front),inv=C.clone().invert();
   const arms=bag.arms.map(a=>a.points);
   const mirrorQ=q=>Q().set(q.x,-q.y,-q.z,q.w);
   for(let i=3;i<17;i++){
    for(const row of ['top','mid','tip']){
     const amt=balance*S(i,2,6)*(row==='top'?.197*(1-S(i,11,16)):row==='tip'?.476:.457-.158*S(i,13,16));
     const nodes=arms.map(a=>a[i][row]);
     const pos=nodes.map(o=>o.getWorldPosition(V()).sub(hip).applyQuaternion(inv));
     const rots=nodes.map(o=>o.getWorldQuaternion(Q()).premultiply(inv));
     for(let j=0;j<=1;j++){
       const b=nodes[j],a=pos[1-j].clone();a.x*=-1;
       const aim=pos[j].clone().lerp(a,amt).applyQuaternion(C).add(hip);
       if(row!=='top'){
        const s=j?-1:1,bend=S(sec,2.32,2.88)*(1-S(sec,3.01,3.59));
        const f=S(i,5,13),d=S(i,12,16),c=S(i,7,15);
        const target=V(0,aim.y,0);
        if(row==='tip'){
          target.x=s*(.204+.029*f-.096*d);
          target.z=.081+.096*c+.073*d+.041*bend;
          target.y=aim.y-.014*f+.003*d;
        }else{
          target.x=s*(.165+.016*f-.07*d);
          target.z=.116+.069*c+.018*d+.029*bend;
        }
        aim.lerp(target,balance*(row==='tip'?.879:.67)*S(i,5,11))
       }
       const q=rots[j].clone().slerp(mirrorQ(rots[1-j]),amt).premultiply(C);
       b.position.copy(b.parent.worldToLocal(aim));b.quaternion.copy(b.parent.getWorldQuaternion(Q()).invert().multiply(q));b.updateMatrixWorld(false)
     }
    }
   }
 }
}

let silkState248;
function undoSilk248(){
 const box=silkState248;if(!box?.used)return;
 for(const [b,p,q]of box.saved){b.position.copy(p);b.quaternion.copy(q);b.updateMatrix()}
 box.used=false
}
function shapeSilk248(){
 if(state.outfit!=='inari'||state.take!=='openPalm'||touch?.active)return;
 const ctx=vTables.get(avatar),s=ctx?.silkState;
 if(s?.dress!=='inari')return;
 if(silkState248?.s!==s){
   const saved=[];
   for(const arm of s.arms)for(const row of arm.points)for(const k of ['top','mid','tip']){
     const b=row[k];saved.push([b,b.position.clone(),b.quaternion.clone()])
   }
   silkState248={s,saved,used:false}
 }
 for(const [b,p,q]of silkState248.saved){p.copy(b.position);q.copy(b.quaternion)}
 silkState248.used=true;
 relax248(T,avatar,ctx,actor?.time||0)
}

function freeGaze248(){
 const last=gaze248.last;
 if(last&&last.head.quaternion.angleTo(last.final)<.000001)last.head.quaternion.copy(last.original);
 gaze248.last=null
}
function idleGaze248(){
 return !!(avatar&&env&&state.face==='auto'&&!touch?.active&&!look.base&&look.eyes&&['idle','festival','micReady','rest'].includes(state.take))
}
function lookCamera248(dt){
 const isIdle=idleGaze248(),endcap=!!(inEntry242()&&!touch?.active&&state.face==='auto'&&clip&&actor);
 const join=endcap?T.MathUtils.smoothstep(actor.time,clip.duration-.387,clip.duration-.016):0;
 if(!isIdle&&!join){gaze248.tag='';return}
 const weight=isIdle?1:join,mode=state.outfit+(isIdle?'idle':'entry');
 const v=avatar,h=v.humanoid.getNormalizedBoneNode('head');
 if(!h)return;
 const q=h.getWorldQuaternion(new T.Quaternion()),e=new T.Euler().setFromQuaternion(q,'YXZ');
 const direction=new T.Vector3(0,0,1).applyQuaternion(env.camera.quaternion);
 const yaw=Math.atan2(direction.x,direction.z),pitch=-Math.asin(T.MathUtils.clamp(direction.y,-1,1));
 const atten=1-T.MathUtils.smoothstep(Math.abs(yaw),.906,1.89);
 const targetY=atten*.248*Math.tanh(yaw*2.38);
 const targetX=atten*.173*Math.tanh(pitch*3.52);
 if(gaze248.tag!==mode||!dt||dt>.15){gaze248.yaw=targetY;gaze248.pitch=targetX}
 else{
   const k=1-Math.exp(-dt*13.1);
   gaze248.yaw+=(targetY-gaze248.yaw)*k;gaze248.pitch+=(targetX-gaze248.pitch)*k
 }
 gaze248.tag=mode;
 const micro=(actor?.time||0)*Math.PI/3;
 const aimed=!!(endcap&&state.take==='openMic');
 const desired=new T.Euler((aimed?e.x:-.009+.209*e.x+.004*Math.cos(micro+.61))+gaze248.pitch,(aimed?e.y:.285*e.y)+gaze248.yaw,e.z,'YXZ');
 const q2=h.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(new T.Quaternion().setFromEuler(desired));
 const original=h.quaternion.clone();h.quaternion.slerp(q2,weight);
 gaze248.last={head:h,original,final:h.quaternion.clone()};
 const loc=direction.clone().applyQuaternion(h.getWorldQuaternion(new T.Quaternion()).invert());
 const face=v.expressionManager;
 const open=1.-Math.min(1,Math.max(face.getValue('blink')||0,face.getValue('eyesHappy')||0)*1.21);
 const hx=atten*Math.atan2(loc.x,Math.max(.1,loc.z)),hy=atten*Math.asin(T.MathUtils.clamp(loc.y,-1,1));
 const x=.69*Math.tanh(hx*3.8)+.012*Math.sin(2*micro+.13);
 const y=.117+.622*Math.tanh(hy*4.19)+.007*Math.sin(micro*2-.24);
 for(const [k,val]of [['lookUp',y],['lookDown',-y],['lookLeft',x],['lookRight',-x]]){
  const expr=face.getExpression(k);if(!expr)continue;
  if(!expressionState.has(expr))expressionState.set(expr,expr.weight);
  expr.weight=T.MathUtils.lerp(expr.weight,Math.max(0,val)*open,weight)
 }
}

function followLook240(){
 if(state.take!=='idle'||state.face!=='auto'||touch?.active||look.base||!look.eyes)return;
 const t=actor?.time||0;
 const left=arc240(t,1.765,2.17,2.661,3.19),right=arc240(t,4.63,4.99,5.17,5.72);
 const bow=arc240(t,.46,.91,1.08,1.4),smile=arc240(t,2.97,3.38,3.57,4.25);
 const q=avatar.humanoid.getNormalizedBoneNode('head').quaternion;
 q.multiply(new T.Quaternion().setFromEuler(new T.Euler(.014*left+.026*bow-.013*smile,-.037*left+.025*right,-.019*left+.012*smile,'YXZ')))
}

// Keep the simulated swing but remove cumulative roll at the far end of
// the long chains on the fast head and elbow actions. Never scale a bone.
const tips241=new WeakMap();
function releaseTips241(v){
 const g=tips241.get(v);
 if(!g?.applied)return;
 for(const it of g.parts)it.bone.quaternion.copy(it.local);
 for(const root of g.roots)root.updateMatrixWorld(true);
 g.applied=false
}
function guideTips241(v,dt,limits={}){
 const {id,t,w}=stage241();
 const L=T.MathUtils;
 const weight=state.hair===0&&state.springs&&['sulk','magic','doze','secret'].includes(id)?
   L.smoothstep(t,.04,.49)*(1-L.smoothstep(t,8.92,9.821))*w:0;
 if(weight<.0001){const b=tips241.get(v);if(b)b.valid=false;return}
 const quat=()=>new T.Quaternion(),vec=()=>new T.Vector3();
 let g=tips241.get(v);
 if(!g){
  g={parts:[],roots:[],valid:false,head:v.humanoid.getRawBoneNode('head'),body:v.humanoid.getRawBoneNode('upperChest')};
  for(const s of ['L','R'])for(let i=0;i<14;i++){
   const bone=v.scene.getObjectByName('Twin'+s+'_'+('0'+i).slice(-2));if(!bone)continue;
   if(!i)g.roots.push(bone);
   g.parts.push({bone,i,s,local:quat(),sim:quat(),last:quat(),smoothed:quat()})
  }
  tips241.set(v,g);
 }
 const Q=g.head.getWorldQuaternion(quat()),B=g.body.getWorldQuaternion(quat());
 const yaw=q=>{const z=vec().set(0,0,1).applyQuaternion(q);return quat().setFromAxisAngle(vec().set(0,1,0),Math.atan2(z.x,z.z))};
 const Y=yaw(Q),C=yaw(B),neutral=quat(),out=quat(),parent=quat(),delta=quat(),ease=quat(),axis=vec();
 for(const it of g.parts){it.bone.getWorldQuaternion(it.sim);it.local.copy(it.bone.quaternion)}
 const cut=!g.valid||g.id!==id||dt<=0||dt>.088||Math.abs(g.time-t)>.107;
 const breathe=arc240(t,id==='magic'?1.94:.945,id==='magic'?2.96:1.52,id==='magic'?4.391:6.23,id==='magic'?5.288:7.16);
 const behind=(id==='magic'||id==='secret')&&!['inari','shrine'].includes(state.outfit)?breathe:0;
 // In the upper sections the tied hair follows the skull. The hanging mass
 // progressively aligns with gravity, retaining sideways inertia and twist.
 for(const it of g.parts){
   const {bone,i,sim,last}=it,depth=i/13;
   const u=L.smoothstep(i,1,6.8),low=L.smoothstep(i,4,12);
   neutral.copy(Q).slerp(Y,.937*u).slerp(C,u*(.27+.41*low));
   const air=behind*u;
   if(air>.0001)neutral.multiply(delta.setFromAxisAngle(axis.set(1,0,0),air*(.14-.15*low)));
   const angle=neutral.angleTo(sim);
   const twist=touch239.get(v),airGain=twist?.timer>0?.44:0;
   const soften=limits.weight??((id==='magic'?1.245:id==='sulk'?1.36:1.421)+airGain),cap=soften*(.051+.064*u+.125*low);
   const limit=angle<1e-5?1:cap*Math.tanh(angle/cap)/angle;
   out.copy(neutral).slerp(sim,limit);
   if(cut)last.copy(out);
   else {
    const decay=(limits.response??1)*(43-31*L.smoothstep(depth,.1,.89));
    last.slerp(out,1-Math.exp(-decay*dt))
   }
   parent.copy(bone.parent.getWorldQuaternion(parent)).invert();
   bone.quaternion.copy(parent).multiply(out.copy(sim).slerp(last,weight));
   bone.updateMatrix();bone.updateWorldMatrix(false,false)
 }
 for(const root of g.roots)root.updateMatrixWorld(true);
 g.id=id;g.valid=true;g.applied=true;g.time=t
}

const masks241=new WeakMap();
function attachFaces241(v,book){
 const present=masks241.get(v);
 const items=[];
 for(const [name,entry]of Object.entries(book.objects)){
  const o=v.scene.getObjectByName(name);
  if(!o?.morphTargetInfluences||o.geometry.attributes.position.count!==entry.n)throw Error('表情网格不匹配 '+name);
  const attrs=o.geometry.morphAttributes;
  const slots=[];
  for(let i=0;i<book.keys.length;i++){
   const key='Study241_'+book.keys[i],old=o.morphTargetDictionary[key];
   const ix=old??attrs.position.length;
   if(old==null){
    for(const k of ['position','normal']){
     const a=new T.BufferAttribute(new Float32Array(entry.n*3),3);a.name=key;
     if(!attrs[k]&&k==='normal')continue;
     if(attrs[k].length!==ix)throw Error('表情通道不匹配 '+name+' '+k+' '+ix+' '+attrs[k].length);
     attrs[k].push(a)
    }
    o.morphTargetInfluences.push(0);o.morphTargetDictionary[key]=ix;
   }
   const p=attrs.position[ix],n=attrs.normal?.[ix]||{array:new Float32Array(entry.n*3)};
   const values=new Int16Array(convertBytes(entry.deltas[i]));p.array.fill(0);n.array.fill(0);
   for(let j=0;j<values.length;j+=7){
    const at=(values[j]&65535)*3;
    for(let k=0;k<3;k++){p.array[at+k]=values[j+1+k]*1e-6;n.array[at+k]=values[j+4+k]/15000}
   }
   p.needsUpdate=n.needsUpdate=true;
   slots.push(ix)
  }
  items.push({o,slots})
 }
 masks241.set(v,{items,keys:book.keys})
}
function paintFaces241(v,preset,amount=0){
 const data=masks241.get(v);if(!data)return;
 const index=data.keys.indexOf(preset);
 for(const {o,slots} of data.items)for(let i=0;i<slots.length;i++)o.morphTargetInfluences[slots[i]]=i===index?amount:0
}

const book241=()=>flowLibrary.garment['config.json'].edition241;
const hat241=()=>!!state.hat&&allowed245('hat');
function live241(){
 const keys=["crane","sneeze","tiles","salute","kitten","magic","doze","shutter","mist"], outfit=state.outfit,auto=state.face==='auto',motion=state.take;
 let prompt='点前臂放飞纸鹤，点鼻尖打喷嚏，点鞋子踩星格。长按半秒画猫。';
 let primary=({cafe:'secret',shrine:'wish',dress:'sulk'})[outfit];
 if(primary)keys.unshift(primary);if(outfit==='dress'&&state.mic&&readHand245()==='mic')keys.push('sing');
 if(hat241())keys.push('beret');
 if(useFan()){keys.unshift('guest');if(outfit==='inari')primary='guest'}
 if(!primary)primary='shutter';
 return {keys,primary,prompt,auto,motion,outfit}
}
function pose241(v){
 const cfg=book241().rest[state.outfit];
 for(const [bone,a] of Object.entries(cfg)){
  const o=v.humanoid.getNormalizedBoneNode(bone==='T'?'hips':bone);
  if(!o)continue;
  if(bone==='T')o.position.fromArray(a);else o.quaternion.fromArray(a)
 }
}
function pre241(v){clearWind242(v);clearKit242(v);
 const rec=masks241.get(v);if(!rec)return;
 if(rec.saved){for(const o of rec.items)o.o.morphTargetInfluences.splice(0,o.orig.length,...o.orig);rec.saved=false}
 paintFaces241(v,'',0);
}
function stage241(){
 const active=touch?.active;
 return {id:active?touch.key:state.take,t:active?touch.time:actor?.time||0,w:active?touch.fade:1,star:active?touch.star:'L',choice:active?touch.choice:''}
}
function finishEmotion241(v){
 const rec=masks241.get(v);if(!rec)return;
 if(state.face!=='auto'&&!touch?.active){
   paintFaces241(v,state.face,state.weight);return
 }
 const {id,t,w,choice,star}=stage241();
 const cues=book241().feel[id];
 if(!cues)return;
 let name='',level=0;
 for(const [key,values]of Object.entries(cues)){
  const f=Math.max(0,Math.min(t*60,values.length-1.0001)),k=Math.floor(f),a=T.MathUtils.lerp(values[k],values[k+1],f-k)*w;
  if(a>level){name=key;level=a}
 }
 if(id==='magic'&&choice&&choice!==star&&t>=6.45&&t<7.66){
  const p=arc240(t,6.46,6.77,7.09,7.6);
  if(p>.33){name='smile';level=.81*p}
 }
 if(!name||level<.0001)return;
 for(const item of rec.items){
  const arr=item.o.morphTargetInfluences;
  (item.orig??=[]).length=arr.length;
  const keep=item.o.morphTargetDictionary?.OriginalSpacing;
  for(let i=0;i<arr.length;i++){item.orig[i]=arr[i];if(i!==keep)arr[i]*=1-level}
 }
 rec.saved=true;paintFaces241(v,name,level)
}
async function fit241(id,forTest=false){
 const meta=story241[id];if(!meta)return;
 touch?.stop(true);state.face='auto';
 if(meta.outfit&&state.outfit!==meta.outfit)changeSet(meta.outfit,true);
 fit245(id);
 if(forTest){
  if(!['rest','idle','walk','run','stride'].includes(state.take)||id==='guest'&&state.take!=='idle')await take('idle',.01,true,cachedIdle239);
  wardrobe();advance(0);drawControls();
  if(['full','story240'].includes(state.view))focus('full')
 }
}
function cancelProp241(){
 if(state.take==='beret'&&!hat241()||state.take==='guest'&&!state.fan){
  idleSwitch239();return true
 }
 return false
}

// The pane lives in the same world as the wrist. Store the first contact time
// with a signed-width field for the eight strokes, so a seek redraws the same line.
function condensation241(stage,book){
 const rows=book.curves,centre=new T.Vector3().fromArray(book.centre).multiplyScalar(.001);
 const W=512,H=448,du=.0008,width=W*du,height=H*du,atlas=new Map();
 function trace(k){
  if(atlas.has(k))return atlas.get(k);
  const cells=new Uint8Array(W*H*4);
  for(let s=0;s<rows[k].length;s++){
   const path=rows[k][s];
   for(let i=0;i<path.length-1;i++){
    const [t,x,y]=path[i],[v,u,w]=path[i+1];
    const a=(x-centre.x)/du+W/2,b=(y-centre.y)/du+H/2,e=(u-x)/du,f=(w-y)/du;
    const len=e*e+f*f||.0001;
    const r=(s===0?5.64:s>3?3.77:4.94)*(1-.158*Math.cos(2*Math.PI*(i+.5)/path.length));
    for(let iy=Math.floor(b+Math.min(f,0))-10;iy<Math.ceil(b+Math.max(f,0))+11;iy++){
     for(let ix=Math.floor(a+Math.min(e,0))-10;ix<Math.ceil(a+Math.max(e,0))+11;ix++){
      if(ix<0||iy<0||ix>=W||iy>=H)continue;
      const u=ix+.5-a,z=iy+.5-b,g=Math.max(0,Math.min(1,(u*e+z*f)/len)),d=Math.hypot(u-e*g,z-f*g);
      const n=(iy*W+ix)*4,alpha=Math.round(Math.min(1,Math.max(0,.515+(r-d)/6.7))*255);
      if(alpha>cells[n]){
        const seconds= cells[n]>=70?Math.min((cells[n+1]<<8)|cells[n+2], Math.round((t+(v-t)*g)*6000)): Math.round((t+(v-t)*g)*6000);
        cells[n]=alpha;cells[n+1]=seconds>>8;cells[n+2]=seconds&255;cells[n+3]=255;
      }
     }
    }
   }
  }
  const tex=new T.DataTexture(cells,W,H,T.RGBAFormat);
  tex.minFilter=T.LinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;atlas.set(k,tex);return tex
 }
 const uniforms={clock:{value:0},pen:{value:null}};
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:true,side:T.DoubleSide,toneMapped:false,uniforms,
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`
 uniform float clock;uniform sampler2D pen;varying vec2 vUv;
 float hash(vec2 p){vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float noise(vec2 p){vec2 c=floor(p),s=fract(p);s=s*s*(3.-2.*s);return mix(mix(hash(c),hash(c+vec2(1,0)),s.x),mix(hash(c+vec2(0,1)),hash(c+vec2(1)),s.x),s.y);}
 float stroke(vec2 at){
    vec4 d=texture2D(pen,at);float t=(d.g*256.+d.b)*255./6000.;
    return smoothstep(t-.021,t+.027,clock)*d.r;
 }
 void main(){
    float fog=smoothstep(1.28,2.43,clock),decay=smoothstep(8.2,9.53,clock);
    vec2 uv=(vUv-.5)*vec2(2.,2.23);uv+=vec2(-.086,.022)*(1.-fog);
    float rim=.09*noise(uv*5.+.114*clock)+.053*noise(uv*13.)+.025*noise(uv*25.)-.075;
    float dist=length(uv)+rim;
    float width=.075+.817*pow(fog,.76);
    float body=(1.-smoothstep(width*.42,width,dist))*smoothstep(.03,.43,fog);
    float milk=(.355+.123*noise(uv*7.+.1*sin(clock))+.062*noise(uv*30.))*body*(1.-.43*smoothstep(2.06,2.66,clock)+.14*smoothstep(7.1,7.53,clock));
    float line=stroke(vUv),lower=stroke(vUv+vec2(-.002,.0045)),strokeA=smoothstep(.22,.62,line);
    float highlight=max(0.,lower-line);
    float fade=(1.-smoothstep(.0,1.,decay+.2*(1.-body)*decay));
    vec3 colour=mix(vec3(.87,.967,.987),vec3(1.,.993,.955),noise(uv*3.5));
    vec2 drop=vUv*vec2(59.,51.);
    float speck=step(.93,hash(floor(drop)))*(1.-smoothstep(.045,.182,length(fract(drop)-vec2(.5))));
    colour+=speck*.084;
    float alpha=milk+speck*.32*body;
    colour=mix(colour,vec3(1.,1.,.99),smoothstep(.06,.34,highlight));
    colour=mix(colour,vec3(.081,.431,.432),strokeA);
    alpha=max(alpha,max(.896*strokeA,.93*smoothstep(.09,.42,highlight)));
    if(alpha*fade<.012)discard;
    gl_FragColor=vec4(colour,alpha*fade);
 }`});
 const sheet=new T.Mesh(new T.PlaneGeometry(width,height),material);
 sheet.renderOrder=7;sheet.frustumCulled=false;sheet.position.copy(centre);sheet.position.z-=.005;
 stage.add(sheet);
 return function(id,time,dress){
  sheet.visible=id==='mist'&&time>1.28&&time<9.56;
  if(sheet.visible){uniforms.clock.value=time;uniforms.pen.value=trace(dress)}
  return sheet.visible
 }
}

let sparks241;
function newAccents241(){
 const c=book241().fx,stage=new T.Scene(),items={},matrix=new T.Matrix4(),sq=new T.Quaternion(),p=new T.Vector3(),r=new T.Vector3();
 const mist=condensation241(stage,book241().glass);
 const blocker=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false,depthWrite:true,toneMapped:false});
 const surface=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false});
 for(const [id,m]of Object.entries(c.parts)){
  const g=new T.BufferGeometry(),v=new Float32Array(m.v.flat()),cl=new Float32Array(v.length);
  const col=new T.Color();
  for(let i=0;i<m.c.length;i++){
   col.set('#'+m.c[i]);for(let k=0;k<3;k++)col.toArray(cl,9*i+3*k)
  }
  g.setAttribute('position',new T.BufferAttribute(v,3));g.setAttribute('color',new T.BufferAttribute(cl,3));g.computeBoundingSphere();
  const a=items[id]=new T.Mesh(g,surface);stage.add(a);a.frustumCulled=false
 }
 const dust=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
  transparent:true,depthWrite:false,depthTest:true,side:T.DoubleSide,toneMapped:false,
  vertexShader:'varying vec2 vxy;varying vec3 vc;void main(){vxy=uv*2.-1.;vc=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 vxy;varying vec3 vc;void main(){vec2 a=abs(vxy);float r=length(a);float s=exp(-5.*r*r);float l=exp(-23.*min(a.x,a.y))*pow(max(0.,1.-max(a.x,a.y)),2.);float b=exp(-47.*r*r);gl_FragColor=vec4(mix(vc,vec3(1.,.985,.85),clamp(l+1.5*b,0.,1.)),min(1.,.46*s+1.825*l+b));}'
 }),256);
 dust.setColorAt(0,new T.Color(0xffed97));dust.frustumCulled=false;dust.renderOrder=20;
 stage.add(dust);
 const color=new T.Color(),pin=new T.Object3D(),cold=new T.Color('#66decf'),hot=new T.Color('#ffd166'),light=new T.Color('#fffadb');
 function spark(x,y,z,r,gold=1){
   if(r<.001||dust.count>=256)return;
   pin.position.set(x,y,z);pin.scale.setScalar(r);pin.quaternion.copy(env.camera.quaternion);pin.updateMatrix();
   dust.setMatrixAt(dust.count,pin.matrix);dust.setColorAt(dust.count++,color.copy(cold).lerp(hot,gold))
 }
 function sample(key,t,o){
   const tape=c.tracks[key],f=T.MathUtils.clamp(t*60,0,tape.length-1.0001),i=Math.floor(f),s=f-i;
   const a=tape[i],b=tape[i+1];
   p.fromArray(a).lerp(r.fromArray(b),s);
   if(o){const sc=T.MathUtils.lerp(a[7],b[7],s);o.position.copy(p);o.quaternion.fromArray(a,3).slerp(sq.fromArray(b,3),s);o.scale.setScalar(sc);o.visible=sc>.0001}
   return p
 }
 const ribbon=new T.BufferGeometry();
 const trailSize=115,line=new T.BufferAttribute(new Float32Array(trailSize*6),3);
 ribbon.setAttribute('position',line);
 const rows=[];
 for(let i=0;i<trailSize-1;i++){const j=2*i;rows.push(j,j+1,j+3,j,j+3,j+2)}
 ribbon.setIndex(rows);
 const band=new T.Mesh(ribbon,new T.MeshBasicMaterial({color:0xffde81,side:T.DoubleSide,depthWrite:false,transparent:true,toneMapped:false}));
 band.frustumCulled=false;band.renderOrder=17;stage.add(band);
 const sin=Math.sin,cos=Math.cos;
 const rand=j=>{const x=sin(j*746.31+5.179)*432.677;return x-Math.floor(x)};
 function trail(key,t,life,scale,weight,q,space=0){
   for(let i=1;i<=q;i++){
    const f=i/q,z=t-f*life,point=sample(key,z);
    const b=f*space;
    spark(point.x+sin(i*3.93)*b,point.y+b*cos(i*6.9),point.z+sin(i*3.6)*b,scale*weight*(1-f)**.67,.83)
   }
 }
 function draw({id,t,w,star,choice}){
   for(const obj of Object.values(items))obj.visible=false;
   dust.count=0;band.visible=false;
   const fog=mist(id,t,state.outfit);
   const suit=state.outfit,tag=key=>c.tracks[key+'_'+suit]?key+'_'+suit:key;
   if(id==='crane'){
     for(const name of ['Origami','FoldL','FoldR'])sample(tag(name),t,items[name]);
     const bird=items.Origami,light=bird.scale.x,pos=bird.position;
     const born=arc240(t,1.456,1.947,2.347,3.33);
     const out=arc240(t,4.824,5.382,8.673,9.187);
     if(born>.001)for(let j=0;j<25;j++){
      const a=2.399*j+t,h=.068+.041*rand(j);
      spark(pos.x+h*Math.cos(a),pos.y+.062+.072*Math.sin(a),pos.z+.091*(rand(j+13)-.48),.028*born*(.42+.58*rand(j+2)),.86)
     }
     trail(tag('Origami'),t,.49,.026,out,38,.044);
     if(out>.002)for(let j=0;j<18;j++){
      const u=.61*rand(j+5),b=sample(tag('Origami'),t-u);
      spark(b.x+.044*sin(j*2.45),b.y-.042*u+.039*cos(3*j),b.z+.029*cos(.918*j),.027*out*(1-u)*(.51+.49*cos(6*j+t*9)),.34+.62*rand(j))
     }
   }else if(id==='tiles'){
     const marks=[69.23,81.07,95.16,107.611,118.67,129.42,159.8,183.2,183.2];
     for(let i=0;i<marks.length;i++){
       const ring=items['Tile'+i],star=items['Flare'+i];
       sample(tag('Tile'+i),t,ring);sample(tag('Flare'+i),t,star);
       const dt=t-(marks[i]-10.)/24.,strength=star.scale.x,sc=ring.scale.x;
       if(strength>.004){
        const c=star.position;
        spark(c.x,c.y,c.z+.009,.202*strength,.005);spark(c.x,c.y,c.z+.006,.133*strength,.02);
        for(let n=0;n<5;n++){
          const phi=2*Math.PI*n/5.+1.571;
          spark(c.x+.034*strength*cos(phi),c.y+.034*strength*sin(phi),c.z+.012,(.029+.013*cos(9*t+n*2))*strength,.06)
        }
       }
       const b=ring.position;
       if(sc>.01&&dt>=-.01){
        for(let n=0;n<12;n++){
         const theta=2*Math.PI*n/12.+t*.527;
         const r=sc*.098;
         spark(b.x+r*sin(theta),b.y+.002-.013*sc*cos(theta),b.z+r*cos(theta),sc*(.041+.007*cos(n*1.74+t*11)),.01)
        }
       }
       if(i===7&&dt>=-.01&&dt<=1.03){
        const life=T.MathUtils.smoothstep(dt,-.084,.099)*(1-T.MathUtils.smoothstep(dt,.469,1.01));
        const phase=T.MathUtils.smoothstep(dt,-.068,.502);
        for(let g=0;g<2;g++)for(let j=0;j<47;j++){
          const phi=2*Math.PI*j/47+g*.7+dt*.23;
          const radius=.226+.121*phase+.063*g;
          spark(radius*Math.sin(phi),.008+g*.001+.022*(1.-Math.cos(phi)),.131+.61*radius*Math.cos(phi),life*(.035-.016*g)*(.89+.09*Math.sin(j*4.06)),.037);
        }
       }
       const life=i>=7?.649:.431;
       if(dt<0||dt>life)continue;
       const a=dt/life;
       for(let n=0;n<18;n++){
        const phi=2.4*n+.17*i,ext=.021+(.058+.096*rand(i*18+n))*Math.pow(a,.624);
        const y=b.y+.005+(.073+.147*rand(n*29))*(i>=7?1.31:1.)*sin(a*2.69);
        const size=.049*(1.-a*a)*(.397+.58*rand(n*13+i+1))*(.747+.245*cos(t*22.+n));
        spark(b.x+ext*sin(phi),y,b.z+ext*cos(phi),size,n%4===0?.91:.04)
       }
     }
   }else if(id==='guest'){
    const o=items.Butterfly;
    for(const k of ['Butterfly','WingL','WingR'])sample(k,t,items[k]);
    const b=o.position,u=o.scale.x;
    spark(b.x,b.y,b.z-.014,.078*u);
    trail('Butterfly',t,.315,.012,u*(1-arc240(t,1.47,1.865,4.719,5.083)),11,.026)
   }else if(id==='magic'){
    const o=items.PaperStar,k=tag('Star'+star);sample(k,t,o);
    const b=o.position,u=o.scale.x;
    spark(b.x,b.y,b.z-.008,.14*u);
    for(let i=0;i<13;i++){
      const f=i/13,a=i*2.4+1.43*t,h=(.043+rand(i)*.039)*u,amp=(.013+.031*rand(i+16))*u*(.56+.44*cos(6*t+i));
      spark(b.x+h*cos(a),b.y+h*sin(a)+h*.4*sin(i*37+t),b.z+.035*(f-.5),amp,i%3?.92:.23)
    }
    if(t>7.33)trail(k,t,.27,.026,u,24,.018);
    if(t>8.034&&t<8.974){
      const a=sample(k,8.11),s=(t-8.034)/.94;
      for(let i=0;i<28;i++){
       const v=(.086+.19*rand(i))*s;
       spark(a.x+sin(i*2.43)*v,a.y+cos(i*2.43)*v-.172*s*s,a.z+v*.24*cos(i),(.011+.04*rand(i*3))*(1-s),rand(i+5))
      }
    }
   }else if(id==='shutter'){
    const open=arc240(t,1.745,2.263,5.295,5.856),snap=arc240(t,5.096,5.221,5.26,5.614);
    const hand=n=>avatar.humanoid.getRawBoneNode(n).getWorldPosition(new T.Vector3());
    const left=hand('leftIndexDistal'),right=hand('rightIndexDistal'),bottom=hand('rightThumbDistal').lerp(hand('leftThumbDistal'),.5);
    const top=right.clone().lerp(left,.5),dx=left.clone().sub(right),dy=top.clone().sub(bottom);
    for(let i=0;i<4;i++){
     const h=(i%2?1:-1),v=(i>1?1:0);
     const p=bottom.clone().addScaledVector(dx,(.428+.115*snap)*h).addScaledVector(dy,v*1.1-.036);
     const full=open*(.68+.25*cos(t*8+.35*i));
     spark(p.x,p.y,p.z+.019,.038*full+.061*snap,.29);
     for(let j=1;j<=5;j++){
      const k=p.clone().addScaledVector(dx,-h*j*.024),q=p.clone().addScaledVector(dy,(v?-1:1)*j*.041);
      spark(k.x,k.y,k.z+.019,.0097*full,.17);spark(q.x,q.y,q.z+.019,.0097*full,.17)
     }
    }
    spark(right.x,right.y+.013,right.z+.03,.15*snap,.85);
   }else if(id==='wish'){
    const o=items.Wish,k=tag('Wish');sample(k,t,o);
    const b=o.position,u=o.scale.x;
    spark(b.x,b.y,b.z,.128*u);
    trail(k,t,.519,.023,u,67,.0008);
    const previous=b.clone(),forward=env.camera.getWorldDirection(new T.Vector3()),tangent=new T.Vector3();
    for(let i=0;i<trailSize;i++){
      const f=i/(trailSize-1),p=sample(k,t-(f+.002)*.68);
      tangent.copy(previous).sub(p).cross(forward).normalize().multiplyScalar(.00237*(1-f)**.74);
      line.setXYZ(i*2,p.x-tangent.x,p.y-tangent.y,p.z-tangent.z);
      line.setXYZ(i*2+1,p.x+tangent.x,p.y+tangent.y,p.z+tangent.z);
      previous.copy(p)
    }
    band.visible=u>.015;band.material.opacity=.88*u;line.needsUpdate=true;
    for(let i=0;i<108;i++){
      const offset=rand(i)*1.345,f=offset/1.345,at=t-offset;
      const n=sample(k,at),g=i*2.36+1.134*t,z=.091*f;
      const v=(.011+.047*rand(i*2))*(.61+.38*cos(i*5+t*8))*u*(1-f*.49)*ramp240(at,2.406,2.815);
      spark(n.x+z*cos(g),n.y+z*sin(2.92*g)-.112*f*f,n.z+.079*f*cos(g*.717),v,.82+.18*rand(i+14))
    }
    for(const beat of [2.467,3.32,6.338]){
      const x=(t-beat)/.58;
      if(x>0&&x<1)for(let i=0;i<21;i++){
       let dist=.016+x*(.09+.135*rand(i+17));
       spark(sin(i*2.46)*dist,1.155+cos(i*2.46)*dist-.041*x,.288+.058*sin(i*6.6),.031*(1-x))
      }
    }
   }
   if(!fog&&!dust.count&&!Object.values(items).some(v=>v.visible))return;
   dust.visible=dust.count>0;dust.instanceMatrix.needsUpdate=true;if(dust.instanceColor)dust.instanceColor.needsUpdate=true;
   // Cel compositing clears the camera depth. Restore the actual skin depth,
   // including hands and cloth, so the light can pass behind the character.
   const {camera,scene,renderer:ren}=env,bg=scene.background,override=scene.overrideMaterial,ac=ren.autoClear,rt=ren.getRenderTarget();
   try{
    ren.autoClear=false;ren.setRenderTarget(null);ren.clearDepth();
    scene.background=null;scene.overrideMaterial=blocker;ren.render(scene,camera);
    ren.render(stage,camera)
   }finally{ren.autoClear=ac;ren.setRenderTarget(rt);scene.background=bg;scene.overrideMaterial=override}
 }
 return draw
}
function accents241(){
 const s=stage241();
 if(s.w<.008||!['guest','magic','wish','shutter','mist','crane','tiles'].includes(s.id))return;
 if(s.id==='shutter'&&(s.t<1.739||s.t>5.86))return;
 if(s.id==='guest'&&!useFan())return;
 if(s.id==='wish'&&(s.t<2.361||s.t>8.83))return;
 if(s.id==='magic'&&(s.t<.81||(s.t>2.203&&s.t<6.508)||s.t>9.))return;
 (sparks241??=newAccents241())(s)
}

start().catch(e=>{console.error(e);setBusy(true,'载入失败。请检查浏览器硬件加速。'+e.message);$('.loader').hidden=true;$('#retryRoom').hidden=false;$('#retryRoom').onclick=()=>location.reload()})
