// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// The turntable moves the camera, so raw hip motion alone cannot drive a long
// skirt. Couple measured yaw and lateral pan to two damped garment modes.
// A change of camera preset resets the reference, never kicks the cloth.
import * as T from './vendor.js';
const V=(...p)=>new T.Vector3(...p),Q=()=>new T.Quaternion(),Y=V(0,1,0);
const clamp=T.MathUtils.clamp,ss=T.MathUtils.smoothstep;
const states=new WeakMap();
function clear(o){
 o.twist=0;o.w=0;o.shift=0;o.speed=0;o.fan=0;o.time=0;o.active=false;
}
export function zeroTurn(v,angle,target){
 if(!v)return;
 let o=states.get(v);
 if(!o){o={right:V(1,0,0),target:V()};states.set(v,o)}
 clear(o);o.a=angle;o.target.copy(target);
}
export function rollCloth(v,angle,target,dt,enabled=true){
 if(!v)return false;
 const o=states.get(v);
 if(!o||!enabled||dt<=0.||dt>.25){zeroTurn(v,angle,target);return false}
 o.right.set(Math.cos(angle),0,-Math.sin(angle));
 const step=Math.atan2(Math.sin(angle-o.a),Math.cos(angle-o.a));
 const lateral=target.clone().sub(o.target).dot(o.right);
 o.a=angle;o.target.copy(target);
 if(Math.abs(step)>1.53||Math.abs(lateral)>.32){zeroTurn(v,angle,target);return false}
 if(Math.abs(step)>.000025||Math.abs(lateral)>.00002)o.time=2.7;
 else o.time=Math.max(0.,o.time-dt);
 if(o.time===0){const old=o.active;clear(o);return old}
 o.active=true;
 const n=Math.max(1,Math.ceil(dt*180)),h=dt/n;
 const spin=6.8*Math.tanh(step/(6.8*dt));
 const pan=1.76*Math.tanh(lateral/(1.76*dt));
 for(let i=0;i<n;i++){
    // The accelerating torso moves away from the hanging cloth. Momentum
    // then carries the hem through its neutral position on release.
    o.w+=(-8.6*8.6*o.twist-7.64*o.w)*h;
    o.twist+=h*(o.w+.825*spin);
    if(Math.abs(o.twist)>.32){o.twist=clamp(o.twist,-.32,.32);o.w*=.966}
    o.speed+=(-6.55*6.55*o.shift-5.11*o.speed)*h;
    o.shift+=h*(o.speed+.143*spin+.79*pan);
    if(Math.abs(o.shift)>.075){o.shift=clamp(o.shift,-.075,.075);o.speed*=.958}
    const free=Math.min(1.,.021*spin*spin+.32*Math.abs(o.w)+.23*Math.abs(pan));
    o.fan+=(free-o.fan)*(1.-Math.exp(-h*(free>o.fan?10.:4.9)));
 }
 return true;
}
export function turnState(v){return states.get(v)}
export function panelTurn(o,origin){
 const m=o.inertia;
 const axis=Q(),rel=V(),delta=V();
 for(const j of o.hem){
   const pos=j.display||(j.display=V()),rot=j.displayRot||(j.displayRot=Q());
   pos.copy(j.p);rot.copy(j.rot);
   if(!m?.active)continue;
   const v=j.axis.v;
   const free=ss(v,.155,1.)**1.42,side=j.dir.dot(m.right);
   if(free<.0001)continue;
   // The waist stays sewn to the obi. The longer lower panels move furthest.
   const lag=m.twist*(.82+.18*v);
   const tide=free*m.shift,extra=free*m.fan*(.015+.017*v);
   const phase=j.i*Math.PI/10,soft=.135*Math.sin(2*phase+.5)*m.twist;
   axis.setFromAxisAngle(Y,(lag+soft)*free);
   rel.subVectors(pos,origin);
   delta.copy(rel).applyQuaternion(axis).sub(rel);
   delta.addScaledVector(m.right,tide).addScaledVector(j.dir,extra);
   // A raised corner on the leading side and the recovery wave on release.
   delta.y+=free*(m.fan*.019+m.shift*.37*side+.005*m.w*Math.cos(phase));
   const clearance=j.delta.dot(j.dir)+delta.dot(j.dir)-j.stop;
   if(clearance<0)delta.addScaledVector(j.dir,-clearance);
   pos.add(delta);pos.y=Math.max(.039,pos.y);rot.premultiply(axis);
 }
}
