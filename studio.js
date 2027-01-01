// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
import * as THREE from './vendor.js';
import {dressing,offering} from './ritual.js';
import {GLTFLoader} from './vendor.js';
import {VRMLoaderPlugin} from './vendor.js';
import {VRMAnimationLoaderPlugin,createVRMAnimationClip,VRMLookAtQuaternionProxy} from './vendor.js';
import {OrbitControls} from './vendor.js';
export {THREE,GLTFLoader,VRMLoaderPlugin,VRMAnimationLoaderPlugin,createVRMAnimationClip,OrbitControls};
export function readB64(b64){let d=atob(b64);let a=new Uint8Array(d.length);for(let i=0;i<a.length;i++)a[i]=d.charCodeAt(i);return a.buffer}
export async function getAvatar(bytes){
 const l=new GLTFLoader();
 l.register(p=>new VRMLoaderPlugin(p));
 let g=await l.parseAsync(bytes,'');
 let v=g.userData.vrm;
 if(!v)throw Error('VRM parse failed');
 if(v.lookAt){v.lookAt.autoUpdate=false;const proxy=new VRMLookAtQuaternionProxy(v.lookAt);proxy.name='VRMLookAtQuaternionProxy';v.scene.add(proxy)}
 v.scene.traverse(n=>{n.frustumCulled=false});
 return v
}
export async function getAction(bytes,avatar){
 const l=new GLTFLoader();l.register(p=>new VRMAnimationLoaderPlugin(p));
 const g=await l.parseAsync(bytes,'');
 if(!g.userData.vrmAnimations?.[0])throw Error('VRMA data missing');
 return createVRMAnimationClip(g.userData.vrmAnimations[0],avatar)
}
export function studio(canvas,w,h,opts={}){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 renderer.setSize(w,h,false);renderer.setPixelRatio(1);renderer.outputColorSpace=THREE.SRGBColorSpace;
 const scene=new THREE.Scene();
 const camera=new THREE.OrthographicCamera(-w/h*.95,w/h*.95,.95,-.95,.01,30);
 const key=new THREE.DirectionalLight(0xfff6f1,1.45);key.position.set(-2.8,4.8,4.7);
 const edge=new THREE.DirectionalLight(0xaff6ff,.83);edge.position.set(2.4,3.1,-3.6);
 const hemi=new THREE.HemisphereLight(0xfffbff,0xffeaf4,1.05);
 const fill=new THREE.DirectionalLight(0xd7f3ff,.28);fill.position.set(2.9,.9,3.1);
 scene.add(key,edge,hemi,fill);
 function view({yaw=0,pitch=0,x=0,y=.825,z=0,span=1.9,dist=4,width=w,height=h}={}){
  yaw*=Math.PI/180;pitch*=Math.PI/180;
  camera.position.set(x+dist*Math.sin(yaw)*Math.cos(pitch),y+dist*Math.sin(pitch),z+dist*Math.cos(yaw)*Math.cos(pitch));
  camera.left=-span*width/height*.5;camera.right=-camera.left;camera.top=span*.5;camera.bottom=-camera.top;
  camera.lookAt(x,y,z);camera.updateProjectionMatrix();
 }
 view();
 return {renderer,scene,camera,view,key,edge,hemi,fill,render:()=>renderer.render(scene,camera)}
}
export const rad=Math.PI/180;
export function repose(v,mode='rest'){
 const h=v.humanoid;h.resetNormalizedPose();
 if(mode==='offering')return offering(v);
 if(mode==='A' && v.scene.userData.sourcePose){
   for(let [key,quat] of Object.entries(v.scene.userData.sourcePose))h.getNormalizedBoneNode(key)?.quaternion.fromArray(quat);
   return;
 }
 const rot=(n,a,b,c)=>h.getNormalizedBoneNode(n)?.rotation.set(a*rad,b*rad,c*rad,'YXZ');
 for(let [l,s] of [['left',1],['right',-1]]){
   if(mode==='T')continue;
   rot(l+'UpperArm',0,-s*3,-s*(mode==='A'?54:63.15));
   rot(l+'LowerArm',0,-s*(mode==='A'?2:17.5),s*(mode==='A'?0:4));
   rot(l+'Hand',mode==='A'?62:21,s*2,-s*3);
   for(let [i,f] of ['Index','Middle','Ring','Little'].entries()){
     for(let [j,t] of ['Proximal','Intermediate','Distal'].entries())rot(l+f+t,0,0,-s*(mode==='A'?1:(4+i*2)*(j===1?1.4:1)));
   }
 }
}


// Only anatomy corrective keys are driven here. Facial pose channels are
// evaluated independently by the VRM runtime, including imported VRMA curves.
const correctCache=new WeakMap();
export function correctShoulders(v,dt=0,enabled=true,angle=0,deferFabric=false){
 let table=correctCache.get(v);
 if(!table){
   table={orals:[],lids:[]};v.scene.traverse(n=>{
    if(n.morphTargetInfluences){
      const pairs=Object.entries(n.morphTargetDictionary).filter(([key])=>key!=='OriginalSpacing');
      if(/^Head_Neck$|^Mouth_Phonemes/.test(n.name))table.orals.push([n,pairs.map(e=>e[1])]);
      if(n.name.startsWith('Eyes_'))table.lids.push([n,pairs.filter(e=>!e[0].startsWith('look')&&!e[0].startsWith('brow')).map(e=>e[1]),
         n.name.endsWith('_Brow')?[]:pairs.filter(e=>/^(blinkLeft|blinkRight|happy|gao)$/.test(e[0])).map(e=>e[1])]);
    }
    for(const [name,i] of Object.entries(n.morphTargetDictionary||{})){
      if(/^(Shoulder|Elbow|SourceArc)/.test(name))(table[name]??=[]).push([n,i]);
    }
   });
   correctCache.set(v,table);
 }
 // Every oral seam uses a convex combination of its corresponding targets.
 // This remains valid with recordings that send several simultaneous phonemes.
 for(const category of [table.orals,table.lids]){
  for(const [n,list,closing] of category){
    const w=n.morphTargetInfluences;
    let sum=0;
    for(const ix of list)sum+=w[ix]=Math.max(0,w[ix]);
    // Seal the last tiny gap under the upper lash before the lowest point
    // of the blink. Use one Hermite ramp for both lids and the liner.
    if(closing?.length){
      let shut=0;
      for(const i of closing)shut+=w[i];
      // An explicit blink wins over an open-eye smile. Consume only the
      // unused fraction with the other shapes, identically on every layer.
      if(shut>0 && sum>1){
        const shutScale=1/Math.max(1,shut);
        const restScale=Math.max(0,1-shut)/Math.max(1e-8,sum-shut);
        for(const i of list)w[i]*=closing.includes(i)?shutScale:restScale;
        shut=Math.min(1,shut);sum=1;
      }
      if(shut>.53 && shut<1){
        let t=Math.min(1,(shut-.53)/.402),k=.402/.47;
        const sealed=.53+.47*t*(k+t*((3-2*k)+(k-2)*t));
        const opened=(1-sealed)/(1-shut);
        for(const i of list)w[i]*=closing.includes(i)?sealed/shut:opened;
        sum=sealed+opened*(sum-shut);
      }
    }
    if(sum>1)for(const ix of list)w[ix]/=sum;
  }
 }
 const direction=new THREE.Vector3(),clamp=THREE.MathUtils.clamp, smooth=THREE.MathUtils.smoothstep;
 for(let [l,s,side] of [['left',1,'L'],['right',-1,'R']]){
  const arm=v.humanoid.getRawBoneNode(l+'UpperArm');
  const shoulder=v.humanoid.getRawBoneNode(l+'Shoulder');
  const forearm=v.humanoid.getRawBoneNode(l+'LowerArm');
  const put=(key,w)=>{for(let [n,i] of table[key+'_'+side]||[])n.morphTargetInfluences[i]=w};
  direction.set(s,0,0).applyQuaternion(arm.quaternion).applyQuaternion(shoulder.quaternion);
  const a=Math.asin(clamp(direction.y,-1,1))/rad;
  put('SourceArc',smooth(-a,2,56));
  put('ShoulderLift',smooth(a,12,83));
  put('ShoulderRest',1-smooth(a,-71,-26));
  put('ShoulderOpen',smooth(a,-48,-6)*(1-smooth(a,6,67)));
  direction.set(s,0,0).applyQuaternion(forearm.quaternion);
  const elbow=Math.acos(clamp(direction.x*s,-1,1))/rad;
  const area=direction.y*direction.y+direction.z*direction.z;
  const up=Math.max(0,direction.y)**2/Math.max(.00001,area);
  const fwd=Math.max(0,direction.z)**2/Math.max(.00001,area);
  const deep=smooth(elbow,108,141);
  // Swing around a transverse axis leaves the X/W ratio of the twist.
  const q=forearm.quaternion;
  const roll=s*2*Math.atan2(q.x*Math.sign(q.w),Math.abs(q.w))/rad;
  const pronation=smooth(roll,9,56)*smooth(elbow,21,86);
  const arc=smooth(elbow,30,108);
  const press=smooth(elbow,104,147);
  put('ElbowFold',arc*up*(1-deep)*(1-pronation));
  put('ElbowHigh',deep*up*(1-pronation));
  put('ElbowRoll',arc*up*pronation*(1-press));
  put('ElbowPress',up*pronation*press);
  put('ElbowFront',smooth(elbow,27,100)*fwd);
 }
 dressing(v,dt,enabled,angle,deferFabric);
}
