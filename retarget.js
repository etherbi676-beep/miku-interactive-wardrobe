// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
/* Read a local skeletal clip only. Textures, networks, and scene import are not required. */
import {THREE as T,getAction} from './studio.js';
import {BVHLoader} from './vendor.js';
import {FBXLoader} from './vendor.js';
const template={"Head":[1e-8,1.59980019,-0.01739997,0.01448468,-1.5e-7,0,0.99989509],"pelvis":[1e-8,0.94910001,-0.04299996,0.14236402,-1.5e-7,2e-8,0.98981437],"spine_01":[0,1.07200013,-0.00690006,0.05084158,-1.5e-7,1e-8,0.99870673],"spine_02":[0,1.17779974,0.00389998,0.01126754,-1.5e-7,0,0.99993652],"spine_03":[0,1.31090008,0.00689998,-0.11300079,-1.5e-7,-2e-8,0.9935949],"neck_01":[1e-8,1.52049972,-0.04140003,0.14641389,-1.5e-7,2e-8,0.98922342],"clavicle_l":[0.03139999,1.49529984,0.03350006,-0.60038285,-0.3737547,-0.3739688,0.59999593],"upperarm_l":[0.21201162,1.45549993,-0.06539992,-0.01073057,0.01067236,-0.70702535,0.70702625],"lowerarm_l":[0.46301172,1.45549996,-0.07299985,0.01103297,-0.01103111,-0.70702018,0.70702126],"hand_l":[0.70648745,1.45550051,-0.06539979,-6e-7,-8.2e-7,-0.70710759,0.70710597],"index_01_l":[0.82388999,1.44834071,-0.02475639,-0.50580541,-0.49377719,0.51309946,-0.48690237],"index_02_l":[0.85647522,1.44709419,-0.02521812,-0.50556754,-0.49406424,0.51334047,-0.4866041],"index_03_l":[0.88436286,1.44602714,-0.02564303,-0.50547321,-0.49416001,0.51342898,-0.48651146],"index_04_leaf_l":[0.90845238,1.44510546,-0.02601903,0.52284405,0.49572341,0.49572335,-0.48492346],"middle_01_l":[0.82192624,1.45081749,-0.05028637,-0.50334006,-0.49617348,0.51551601,-0.48446249],"middle_02_l":[0.85941402,1.4493834,-0.05118219,-0.50439813,-0.4951709,0.5144871,-0.48548052],"middle_03_l":[0.88950264,1.4482322,-0.05177751,-0.50366651,-0.49587221,0.51519143,-0.48477683],"middle_04_leaf_l":[0.91999223,1.44706612,-0.05246744,0.52452535,0.49395445,0.49395445,-0.48671465],"pinky_01_l":[0.80502884,1.44946229,-0.10001714,-0.50153909,-0.49786043,0.51726249,-0.48273496],"pinky_02_l":[0.83662162,1.4482539,-0.10099227,-0.50080767,-0.49868958,0.51797281,-0.48187607],"pinky_03_l":[0.86401663,1.44720587,-0.10192385,-0.50097007,-0.49838784,0.51781972,-0.48218387],"pinky_04_leaf_l":[0.88551238,1.44638326,-0.10263477,0.52698776,0.49131397,0.49131385,-0.48939266],"ring_01_l":[0.81588807,1.4507484,-0.07776993,0.51070147,0.48903016,-0.50823061,0.49166568],"ring_02_l":[0.85186222,1.44937198,-0.07758601,0.51198219,0.48790881,-0.50693944,0.49277948],"ring_03_l":[0.88014031,1.4482903,-0.0773056,0.51020014,0.48951814,-0.50873285,0.4911809],"ring_04_leaf_l":[0.9092207,1.44717786,-0.07721443,0.51835765,0.50041653,0.50041642,-0.48007504],"thumb_01_l":[0.7403009,1.42801879,-0.02433658,0.84006442,0.49434166,0.19299909,0.11255866],"thumb_02_l":[0.77140728,1.40881508,-0.00932193,0.84006174,0.49434537,0.19300279,0.11255601],"thumb_03_l":[0.79934274,1.39157005,0.00416216,0.84006867,0.49434014,0.19297746,0.11257073],"thumb_04_leaf_l":[0.82654403,1.37477801,0.01729152,0.70225933,0.49978734,0.49978744,-0.08518778],"clavicle_r":[-0.03140001,1.49529984,0.03350004,-0.60038296,0.37375452,0.37396863,0.59999604],"upperarm_r":[-0.21201159,1.45549979,-0.06540005,-0.01073086,-0.01067249,0.70702534,0.70702625],"lowerarm_r":[-0.46301165,1.45549984,-0.07300013,0.01103277,0.0110309,0.70702018,0.70702126],"hand_r":[-0.70648722,1.45550038,-0.0654002,-9.3e-7,5.5e-7,0.70710759,0.70710597],"index_01_r":[-0.82389009,1.44834083,-0.02475689,0.50580534,-0.49377735,0.51309954,0.48690218],"index_02_r":[-0.85647518,1.44709414,-0.02521863,0.50556733,-0.49406442,0.51334066,0.48660391],"index_03_r":[-0.8843629,1.44602709,-0.02564357,0.50547303,-0.49416015,0.51342914,0.48651131],"index_04_leaf_r":[-0.90845231,1.44510552,-0.02601959,0.52284421,-0.49572326,-0.49572317,-0.4849236],"middle_01_r":[-0.82192624,1.45081754,-0.05028686,0.50333989,-0.49617361,0.51551617,0.48446234],"middle_02_r":[-0.85941405,1.44938344,-0.0511827,0.5043979,-0.49517101,0.51448738,0.48548032],"middle_03_r":[-0.88950256,1.44823219,-0.05177804,0.50366639,-0.49587237,0.51519147,0.48477674],"middle_04_leaf_r":[-0.9199922,1.44706608,-0.05246798,0.52452547,-0.49395427,-0.4939542,-0.48671495],"pinky_01_r":[-0.80502872,1.4494624,-0.10001763,0.50153892,-0.49786057,0.51726264,0.48273481],"pinky_02_r":[-0.83662155,1.44825395,-0.10099277,0.50080732,-0.49868981,0.51797322,0.48187574],"pinky_03_r":[-0.86401636,1.44720591,-0.10192437,0.5009701,-0.49838804,0.51781942,0.48218394],"pinky_04_leaf_r":[-0.88551246,1.44638332,-0.10263532,0.52698778,-0.49131381,-0.49131365,-0.48939297],"ring_01_r":[-0.81588801,1.45074835,-0.07777042,0.51070132,-0.48903031,0.50823075,0.49166554],"ring_02_r":[-0.85186226,1.4493719,-0.07758652,0.5119819,-0.48790914,0.50693969,0.4927792],"ring_03_r":[-0.88014044,1.44829036,-0.07730615,0.51020011,-0.4895182,0.50873295,0.49118077],"ring_04_leaf_r":[-0.90922057,1.44717775,-0.07721497,0.51835768,-0.50041659,-0.50041642,-0.48007493],"thumb_01_r":[-0.74030097,1.42801883,-0.02433702,0.84006418,-0.4943421,-0.19299925,0.11255828],"thumb_02_r":[-0.77140749,1.40881513,-0.00932239,0.84006249,-0.49434452,-0.19300147,0.11255644],"thumb_03_r":[-0.7993427,1.39156996,0.00416165,0.84006831,-0.49434064,-0.19297786,0.11257048],"thumb_04_leaf_r":[-0.82654386,1.37477766,0.01729118,0.70225888,-0.49978772,-0.49978764,-0.08518815],"thigh_l":[0.11430516,0.97120001,-0.03599998,0.99999999,0,1.5e-7,-0.00011677],"calf_l":[0.11430514,0.54239998,-0.03609999,0.99842485,-1e-8,1.4e-7,-0.05610538],"foot_l":[0.11430515,0.08649999,-0.08749988,0.85094661,1.9e-7,4.8e-7,0.52525219],"ball_l":[0.11430511,0.01519999,0.05469989,-1.2e-7,0.70710687,0.7071067,1e-7],"thigh_r":[-0.11430514,0.97120001,-0.03600005,0.99999999,0,1.5e-7,-0.00011677],"calf_r":[-0.11430513,0.54239992,-0.03610006,0.99842485,2e-8,1.7e-7,-0.05610538],"foot_r":[-0.11430509,0.08649999,-0.08749996,0.85094661,-3.5e-7,-2.2e-7,0.52525219],"ball_r":[-0.11430515,0.01519999,0.05469982,-1e-7,0.70710687,0.7071067,1.2e-7]};
const map=new Map();
function register(target,...keys){for(const k of [target,...keys])map.set(k.toLowerCase().replace(/[^a-z0-9]/g,''),target)}
register('hips','pelvis','hip','bip01pelvis','jhips','rootpelvis');
register('spine','abdomen','spine01','spinelower');
register('chest','spine1','spine02','abdomen2','thorax');
register('upperChest','spine2','spine03','chest2','spineupper');
register('neck','neck1','neck01','neckbase');
register('head','head01');
for(let [s,l] of [['left','l'],['right','r']]){
 register(s+'Shoulder',s+'collar',l+'collar','clavicle'+l,l+'shoulder',s+'clavicle');
 register(s+'UpperArm',s+'Arm',l+'arm',l+'upperarm',s+'Shldr','upperarm'+l);
 register(s+'LowerArm',s+'ForeArm',l+'forearm',s+'Elbow',l+'elbow','lowerarm'+l);
 register(s+'Hand',s+'Wrist',l+'hand','hand'+l,l+'wrist');
 register(s+'UpperLeg',s+'UpLeg',l+'upleg',l+'thigh',s+'thigh','thigh'+l,s+'hip');
 register(s+'LowerLeg',s+'Leg',l+'leg',s+'knee','calf'+l,l+'shin',s+'shin');
 register(s+'Foot',s+'Ankle',l+'foot','foot'+l,l+'ankle');
 register(s+'Toes',s+'ToeBase',l+'toebase','ball'+l,s+'toe');
 for(let digit of ['Thumb','Index','Middle','Ring','Little']){
  let d=digit==='Little'?'Pinky':digit;
  for(let i=1;i<4;i++)register(s+digit+(digit==='Thumb'?['Metacarpal','Proximal','Distal']:['Proximal','Intermediate','Distal'])[i-1],
   s+'Hand'+d+i,s+'Hand'+digit+i,s+d+i,d+'0'+i+l)
 }
}
const clean=n=>n.split(/[:|]/).pop().replace(/[^a-zA-Z0-9]/g,'').toLowerCase().replace(/^(mixamorig\d*|bip0*1|armature|jbip)/,'');
const pos=n=>n.getWorldPosition(new T.Vector3());
const quat=n=>n.getWorldQuaternion(new T.Quaternion());
export async function imported(name,bytes,v){
 if(/\.vrma$/i.test(name))return getAction(bytes,v);
 let root,clip,fbx;
 if(/\.bvh$/i.test(name)){
  const text=new TextDecoder().decode(bytes).trim().replace(/(ROOT|JOINT)\s+mixamorig:/gi,'$1 mixamorig');
  if(!/HIERARCHY[\s\S]*ROOT[\s\S]*MOTION[\s\S]*Frames:/i.test(text))throw Error('BVH 缺少骨架或动作帧');
  const data=new BVHLoader().parse(text);
  root=new T.Group();root.add(data.skeleton.bones[0]);clip=data.clip;
 }else if(/\.fbx$/i.test(name)){
  const manager=new T.LoadingManager();
  manager.setURLModifier(()=> 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==');
  root=new FBXLoader(manager).parse(bytes,'');
  clip=root.animations.filter(a=>a.tracks.length).sort((a,b)=>b.duration-a.duration)[0];
  fbx=true;
 }else{throw Error('请选择 VRMA、BVH 或 FBX 动作文件')}
 if(!(clip?.duration>0)||!Number.isFinite(clip.duration))throw Error('文件里没有可播放的动作');
 if(clip.duration>1800)throw Error('单段动作过长，请按曲目拆分');
 const src={},target=v.humanoid.normalizedHumanBones;
 root.updateMatrixWorld(true);
 root.traverse(o=>{
   const k=map.get(clean(o.name));
   if(k&&target[k]&&(!src[k]||o.isBone))src[k]=o;
 });
 if(!src.hips||Object.keys(src).length<9||!src.head)throw Error('未识别到标准人形骨骼，请检查命名和根节点');
 const right=src.rightUpperArm||src.rightShoulder||src.rightUpperLeg;
 const left=src.leftUpperArm||src.leftShoulder||src.leftUpperLeg;
 if(!right||!left)throw Error('源文件缺少左右关节');
 const useTemplate=!!(fbx&&Object.keys(src).length>=46&&Object.values(src).every(n=>template[n.name])
    &&Math.abs(pos(src.leftUpperArm).distanceTo(pos(src.leftLowerArm))-.251)<.003
    &&Math.abs(pos(src.rightLowerArm).distanceTo(pos(src.rightHand))-.243)<.004);
 const up=pos(src.head).sub(pos(src.hips)).normalize();
 const lr=pos(left).sub(pos(right)).normalize();
 const front=lr.clone().cross(up).normalize();lr.copy(up).cross(front).normalize();
 const C=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(lr,up,front)).invert();
 if(useTemplate)C.identity();
 const Cin=C.clone().invert();
 const foot=src.leftFoot||src.rightFoot;
 const ref=pos(src.hips);
 const h=foot?Math.abs(ref.clone().sub(pos(foot)).dot(up)):pos(src.head).distanceTo(ref)*1.59;
 const hips=target.hips.node;
 const rest=v.humanoid.normalizedRestPose;
 const base=new T.Vector3().fromArray(rest.hips?.position||[0,.853,0]);
 const factor=(foot ? .753 : .77)/(useTemplate?.863:Math.max(h,.0001));
 const order=Object.keys(src);
 const byNode=new Map(order.map(k=>[target[k].node,k]));
 const parent={},inv={},out={},relative={},correction={};
 for(let key of order){
   let n=target[key].node.parent;
   while(n&&!byNode.has(n))n=n.parent;
   parent[key]=byNode.get(n);
   inv[key]=(useTemplate?new T.Quaternion().fromArray(template[src[key].name],3):quat(src[key])).invert();
   out[key]=[];correction[key]=new T.Quaternion()
 }
 if(fbx&&!useTemplate){
  // Meshless FBX commonly stores frame 0 in its default transforms, even
  // when frame 0 is a bent-arm pose. Solve each rest axis geometrically.
  const relativeDir=(a,b)=>pos(src[b]).sub(pos(src[a])).applyQuaternion(C).normalize();
  function align(k,child,reference,parent){
   if(!src[k])return;
   const q=correction[k];
   if(parent&&correction[parent])q.copy(correction[parent]);
   if(!src[child])return;
   const dir=relativeDir(k,child);
   if(dir.lengthSq()<.9)return;
   let from=new T.Vector3(...reference);
   if(rest[child]?.position&&target[child].node.parent===target[k].node)from.fromArray(rest[child].position);
   const original=from.clone().normalize().applyQuaternion(q);
   if(original.lengthSq()>.9)q.premultiply(new T.Quaternion().setFromUnitVectors(original,dir)).normalize()
  }
  for(let [s,sign] of [['left',1],['right',-1]]){
   const across=[sign,0,0];
   align(s+'UpperArm',s+'LowerArm',across);
   align(s+'LowerArm',s+'Hand',across,s+'UpperArm');
   align(s+'Hand',s+'MiddleProximal',across,s+'LowerArm');
   const down=[0,-1,0];
   align(s+'UpperLeg',s+'LowerLeg',down);
   align(s+'LowerLeg',s+'Foot',down,s+'UpperLeg');
   align(s+'Foot',s+'Toes',[0,-.3,1]);
   if(correction[s+'Toes'])correction[s+'Toes'].copy(correction[s+'Foot']||new T.Quaternion());
   for(const digit of ['Index','Middle','Ring','Little','Thumb']){
    const seq=(digit==='Thumb'?['Metacarpal','Proximal','Distal']:['Proximal','Intermediate','Distal']).map(z=>s+digit+z);
    for(let i=0;i<seq.length;i++)align(seq[i],seq[i+1],across,i===0?s+'Hand':seq[i-1]);
   }
  }
 }
 const mixer=new T.AnimationMixer(root);
 const act=mixer.clipAction(clip).setLoop(T.LoopOnce,1);act.clampWhenFinished=true;act.play();
 const frames=Math.max(1,Math.round(clip.duration*30)),times=[],xyz=[],first=new T.Vector3();
 // The mannequin bind pose has a substantial reverse curve at spine_03.
 // Apply corrections in world orientation before differencing the hierarchy.
 const pitch={hips:3,spine:0,chest:-3.2,upperChest:-25.4,neck:-1,head:-12.9,leftShoulder:-12.5,rightShoulder:-12.5};
 if(useTemplate)for(let [k,a] of Object.entries(pitch))if(correction[k])correction[k].setFromAxisAngle(new T.Vector3(1,0,0),a*Math.PI/180);
 for(let i=0;i<=frames;i++){
  const t=clip.duration*i/frames;times.push(t);mixer.setTime(t);
  root.updateMatrixWorld(true);
  let motion=pos(src.hips).applyQuaternion(C);
  if(!i)first.copy(motion);
  motion.sub(first).multiplyScalar(factor).add(base);
  xyz.push(...motion.toArray());
  for(let k of order)relative[k]=C.clone().multiply(quat(src[k])).multiply(inv[k]).multiply(Cin).multiply(correction[k]).normalize();
  for(let k of order){
    const q=parent[k]?relative[parent[k]].clone().invert().multiply(relative[k]):relative[k];
    let a=out[k];
    if(i&&(a[a.length-4]*q.x+a[a.length-3]*q.y+a[a.length-2]*q.z+a[a.length-1]*q.w)<0)a.push(-q.x,-q.y,-q.z,-q.w);
    else a.push(q.x,q.y,q.z,q.w);
  }
 }
 const tracks=order.map(k=>new T.QuaternionKeyframeTrack(target[k].node.uuid+'.quaternion',times,out[k]));
 tracks.push(new T.VectorKeyframeTrack(hips.uuid+'.position',times,xyz));
 if(tracks.some(a=>a.values.some(x=>!Number.isFinite(x))))throw Error('源动作包含无效变换');
 mixer.stopAllAction();mixer.uncacheRoot(root);
 return new T.AnimationClip(name,clip.duration,tracks)
}
