// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// A lock is a cantilever with a single short, damped rotational joint.
// Its anchor and arclength never drift with the spring. Metres and radians.
import * as T from './vendor.js';
const V=(...p)=>new T.Vector3(...p),Q=()=>new T.Quaternion(),cache=new WeakMap();
const {clamp}=T.MathUtils;
const profile={
    back: [24.8,.78,.046,.024,.009,.0055],
    cheek:[31.5,.86,.028,.014,.006,.0033],
    nape: [19.6,.76,.081,.042,.015,.0101],
};
function make(v){
 const data=v.scene.userData.freeLocks;if(!data)return null;
 const head=v.humanoid.getRawBoneNode('head');
 const rods=data.map((p,i)=>{
   const [omega,drag,limit,drive,tilt,accel]=profile[p.kind];
   const bone=v.scene.getObjectByName(p.name);
   if(!bone)throw Error('Missing short hair pivot '+p.name);
   const link=V().fromArray(p.localEnd).normalize();
   const point=V().fromArray(p.origin).addScaledVector(link,.03);
   const axis=V(point.z-.014,0,-point.x).normalize();
   return {bone,link,axis,drag,omega:omega*(1+.031*Math.sin((p.variantIndex??i)*1.372)),limit,drive,tilt,accel,disp:V(),vel:V()};
 });
 return {head,rods,last:null,q:null,angle:0,spin:0,rot:V(),vel:V(),acc:V(),energy:0};
}
export function locksMoving(v){
 return (cache.get(v)?.energy||0)>.007;
}
export function hairBend(v,dt=0,enabled=true,yaw=0){
 if(!cache.has(v))cache.set(v,make(v));
 const state=cache.get(v);if(!state)return;
 const {head,rods}=state,q=head.getWorldQuaternion(Q()),p=head.getWorldPosition(V());
 const restart=dt<=0||dt>.120||!enabled||!state.last||state.last.distanceToSquared(p)>.017||q.angleTo(state.q)>.67;
 if(restart){
    for(const a of rods){a.disp.set(0,0,0);a.vel.set(0,0,0);a.bone.quaternion.identity();a.bone.updateMatrixWorld(true)}
    state.vel.set(0,0,0);state.acc.set(0,0,0);state.rot.set(0,0,0);
    state.energy=0;state.spin=0;state.angle=yaw;state.last=p;state.q=q;return;
 }
 const inv=q.clone().invert(),decay=1-Math.exp(-24.*dt);
 const delta=q.clone().multiply(state.q.clone().invert());
 if(delta.w<0)delta.set(-delta.x,-delta.y,-delta.z,-delta.w);
 const rot=V(delta.x,delta.y,delta.z).multiplyScalar(2/dt).clampLength(0,9);
 const local=state.rot.lerp(rot,decay).clone().applyQuaternion(inv);
 const velocity=p.clone().sub(state.last).multiplyScalar(1/dt).clampLength(0,1.8);
 let prev=state.vel.clone();state.vel.lerp(velocity,decay);
 state.acc.lerp(state.vel.clone().sub(prev).multiplyScalar(1./dt).clampLength(0,13.),decay);
 const acceleration=state.acc.clone().applyQuaternion(inv);
 let change=Math.atan2(Math.sin(yaw-state.angle),Math.cos(yaw-state.angle));
 if(Math.abs(change)>.79)change=0.;
 const rate=clamp(change/dt,-9.,9.);
 state.spin+=(rate-state.spin)*decay;
 const load=Math.tanh((state.spin-local.y)*.185);
 const lean=V(0,-1,0).applyQuaternion(inv);lean.y+=1;
 state.angle=yaw;state.last=p;state.q=q;state.energy=0;
 const steps=Math.max(1,Math.ceil(dt*215)),h=dt/steps;
 for(const a of rods){
    const target=a.axis.clone().multiplyScalar(load*a.drive);
    target.addScaledVector(lean,a.tilt);
    target.addScaledVector(acceleration,-a.accel*.43);
    target.x+=a.drive*clamp(-.16*local.z,-.69,.69);
    target.z+=a.drive*clamp(.19*local.x,-.69,.69);
    const bend=a.link.clone().cross(target).clampLength(0,a.limit*.96);
    for(let i=0;i<steps;i++){
        const force=bend.clone().sub(a.disp).multiplyScalar(a.omega*a.omega).addScaledVector(a.vel,-2.*a.drag*a.omega);
        a.vel.addScaledVector(force,h);
        a.disp.addScaledVector(a.vel,h).clampLength(0,a.limit);
    }
    const t=a.disp.length();
    if(t<1.e-8)a.bone.quaternion.identity();
    else a.bone.quaternion.setFromAxisAngle(a.disp.clone().multiplyScalar(1/t),t);
    a.bone.updateMatrixWorld(true);
    state.energy=Math.max(state.energy,a.vel.length(),a.omega*bend.distanceTo(a.disp));
 }
}
