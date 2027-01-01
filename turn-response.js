// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
/* Tangential inertia of a turning figure in the turntable's coordinate frame.
   Measured orbit angle is the inverse of body yaw. Only spring joints see this
   transient field. Their original gravity and drag are restored after each step.
   Hair roots, cloth, hardware and the rigid humanoid remain independent. */
import {Vector3,MathUtils} from './vendor.js';
const {clamp,smoothstep}=MathUtils;
// Response frequency in rad/s, damping fraction, force near root and tip,
// acceleration coupling, tangential air resistance, outward pressure.
const profiles={
 Twin:[8.35,.514,.015,.421,.036,.337,.216],
 LayerSide:[16.8,.62,.139,.47,.020,.27,.04],
 Nape:[14.5,.58,.061,.246,.022,.27,.04],
 BobSide:[15.8,.59,.05,.213,.022,.26,.05],
 Tie:[13.7,.57,.032,.109,.022,.26,.091],
 Pleat:[15.9,.61,.058,.24,.019,.29,.13],
 Cuff:[17.2,.66,.115,.389,.024,.27,.08],
 Tail:[11.2,.66,.026,.112,.021,.22,.09],
 Ear:[20.,.69,.072,.311,.018,.27,.02]
};
export function turnResponse(vrm){
 const joints=[],sets=new Map(),root=vrm.humanoid.getRawBoneNode('hips');
 const bound=vrm.springBoneManager?.joints||[];
 for(const j of bound){
   const m=j.bone.name.replace(/^(Twin|Bob)Cap_/,'').match(/^(Twin|LayerSide|Nape|BobSide|Tie|Pleat|Cuff|Tail|Ear)(L|R|\d+)?_(\d+)$/);
   if(!m)continue;
   const k=m[1],i=Number(m[3]);
   if(!sets.has(k))sets.set(k,{p:profiles[k],count:1,x:0,dx:0});
   const s=sets.get(k);
   s.count=Math.max(s.count,i);
   joints.push({j,s,k,i,dir:j.settings.gravityDir.clone(),power:j.settings.gravityPower});
 }
 const xyz=new Vector3(),pivot=new Vector3(),a=new Vector3(),force=new Vector3();
 let prev,omega=0,remaining=0,rate=0;
 function reset(angle){
   prev=angle;omega=remaining=rate=0;
   for(const s of sets.values())s.dx=s.x=0;
 }
 function orbit(angle,dt,enabled=true){
   if(!enabled||prev===undefined||!Number.isFinite(angle)||dt<=0){
      reset(angle);return false;
   }
   const step=Math.atan2(Math.sin(angle-prev),Math.cos(angle-prev));
   prev=angle;
   const angleSpeed=step/Math.max(dt,1/180);
   rate=7.6*Math.tanh(angleSpeed/7.6);
   if(Math.abs(step)>.000025)remaining=2.55;
   else remaining=Math.max(0,remaining-dt);
   if(!remaining&&omega!==0)reset(angle);
   return remaining>0;
 }
 function body(dt,simulate){
   const tw=vrm.scene.userData.yarn239;
   if(dt<=0||(remaining<=0&&Math.abs(tw?.slide||0)<.00001)||!bound.size){simulate();return}
   // Integrate in real time, including when the motion clip is paused.
   const count=Math.max(1,Math.ceil(dt*130));
   const h=dt/count;
   for(let t=0;t<count;t++){
     const last=omega;
     omega+=(rate-omega)*(1-Math.exp(-h*21));
     const alpha=(omega-last)/h;
     for(const s of sets.values()){
       const [f,damp,,,acc,drag]=s.p;
       const target=Math.tanh(acc*alpha+drag*omega);
       s.dx+=h*(f*f*(target-s.x)-2*damp*f*s.dx);
       s.x=clamp(s.x+s.dx*h,-1.22,1.22);
     }
   }
   root.getWorldPosition(pivot);
   for(const {j,s,i,k,dir,power} of joints){
     const set=j.settings;
     xyz.setFromMatrixPosition(j.bone.matrixWorld).sub(pivot);
     const radius=Math.max(.04,Math.hypot(xyz.x,xyz.z));
     const u=i/s.count;
     const strength=s.p[2]+(s.p[3]-s.p[2])*smoothstep(u,0,1);
     const outward=strength*s.p[6]*Math.min(1,omega*omega*.067);
     const tangent=strength*s.x;
     force.copy(dir).multiplyScalar(power);
     a.set(xyz.z*tangent+xyz.x*outward,0,-xyz.x*tangent+xyz.z*outward);
     a.multiplyScalar(1/radius);
     if(k==='Tie')a.z=Math.max(0,a.z)+.091*Math.abs(tangent);
     if(k==='Pleat')a.y=.076*Math.abs(tangent)+.19*outward;
     if(k==='Twin'){
        const z=tw?.slide||0;
        a.x+=strength*(-.49*s.x+.94*z);
        a.z-=.147*strength*z;
        a.y=.105*Math.abs(tangent)+.048*strength*Math.abs(z)
     }
     force.add(a);
     set.gravityPower=force.length();
     if(set.gravityPower>1e-8)set.gravityDir.copy(force).normalize();
   }
   try{simulate()}finally{
     for(const {j,dir,power} of joints){
       j.settings.gravityPower=power;j.settings.gravityDir.copy(dir)
     }
   }
 }
 return {reset,orbit,body,get active(){return remaining>0},get groups(){return [...sets.keys()]}};
}
