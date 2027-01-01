// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// Suspended white-plum ornaments. The two braids share three pivots. The
// metal bell turns about the last knot, not the centre of the head.
import * as T from './vendor.js';
const V=(...a)=>new T.Vector3(...a),Q=()=>new T.Quaternion();
const clamp=T.MathUtils.clamp;
const headRest=V(0,1.331,-.006);
function relax(state,goal,omega,damp,h){
  const n=Math.max(1,Math.ceil(h*200)),sub=h/n;
  for(let i=0;i<n;i++){
     state.v+=(omega*omega*(goal-state.angle)-2*damp*omega*state.v)*sub;
     state.angle=clamp(state.angle+sub*state.v,-.62,.62);
  }
  return state.angle;
}
const hinge=()=>({angle:0,v:0});
export function plumMounts(v){
 const roots=v.scene.userData.umeRoots,plate=v.scene.getObjectByName('Ume_L_Brass');
 if(!roots||!plate)return null;
 const sides=[];
 for(const [l,s] of [['L',1],['R',-1]]){
   const hanger=v.scene.getObjectByName('MikoDrop'+l);
   if(!hanger)return null;
   const knot=V().fromArray(roots[l]).sub(headRest);
   const chain=[];let last=knot;
   const hinges=[];
   for(let i=0;i<3;i++){
      const bone=v.scene.getObjectByName('MikoCord'+l+i);
      const rest=bone.position.clone();
      chain.push({bone,rest,link:rest.clone().sub(last)});
      last=rest;
   }
   for(let i=0;i<4;i++)hinges.push({x:hinge(),z:hinge(),yaw:hinge()});
   const handSide=l==='L'?'left':'right';
   const fingers=['Index','Middle','Ring','Little'].map(k=>v.humanoid.getRawBoneNode(handSide+k+'Distal')).filter(Boolean);
   sides.push({s,hanger,knot,chain,hinges,fingers,pressure:0,vel:V(),acc:V(),at:null});
 }
 return {plate,sides,energy:0,started:false};
}
function reset(p){
 p.pressure=0;p.vel.set(0,0,0);p.acc.set(0,0,0);
 for(const a of p.hinges)for(const key of ['x','z','yaw'])a[key].v=a[key].angle=0;
 for(const j of p.chain){
    j.bone.position.copy(j.rest);j.bone.quaternion.identity();j.bone.updateMatrixWorld(true);
 }
 p.hanger.position.copy(p.chain[2].rest);p.hanger.quaternion.identity();p.hanger.updateMatrixWorld(true);
}
// Keep the contact on the outer side of the measured temple. Conserve the
// length between stations, including at the very last rotation of the bell.
function protect(link,a,sign,limit,press,depth,free){
 const len=link.length();
 const y=link.y;
 let x=clamp(sign*link.x,limit-sign*a.x,.174-sign*a.x)*sign;
 let z=clamp(link.z,-.060-a.z,.056-a.z);
 if(press>0){
    const d=free-depth;
    // Smooth unilateral contact. Once the hand lets go, the individual
    // links recover, with the mass at the end releasing last.
    z=Math.min(z,free-a.z-press*.5*(d+Math.hypot(d,.0015)));
 }
 const u=Math.hypot(x,z),cap=len*.93;
 if(u>cap){z*=cap/u;x*=cap/u;}
 return link.set(x,Math.sign(y)*Math.sqrt(Math.max(0,len*len-x*x-z*z)),z);
}
export function swayPlum(o,dt,enabled,turn){
 const set=o.plums;if(!set)return;
 const active=set.plate.visible;
 if(!active){
    if(set.started)for(const p of set.sides){reset(p);p.at=null;}
    set.energy=0;set.started=false;return;
 }
 const spin=turn?.active?turn.twist:0;
 const lateral=turn?.active?turn.shift:0;
 const fan=turn?.active?turn.fan:0;
 const head=o.head.getWorldQuaternion(Q()),origin=o.head.getWorldPosition(V());
 const inv=head.clone().invert(),gravity=V(0,-1,0).applyQuaternion(inv);
 const step=enabled&&set.started?clamp(dt,0,.05):0;
 set.started=true;set.energy=0;
 for(const p of set.sides){
   const {s,knot,chain,hanger,hinges}=p;
   const world=knot.clone().applyQuaternion(head).add(origin);
   const resume=!step||!p.at||p.at.distanceToSquared(world)>.0289;
   if(resume){reset(p);p.at=world;}
   const h=resume?0:step;
   const v=world.clone().sub(p.at).multiplyScalar(h?1./h:0).clampLength(0,1.8);
   const prev=p.vel.clone();
   p.vel.lerp(v,1.-Math.exp(-23*step));
   p.acc.lerp(p.vel.clone().sub(prev).multiplyScalar(h?1./h:0).clampLength(0,12.),1.-Math.exp(-40.*step));
   p.at.copy(world);
   const guard=V(s*.1295,.047,-.005);
   let dist=.2;
   for(const finger of p.fingers){
      const at=finger.getWorldPosition(V()).sub(origin).applyQuaternion(inv);
      if(at.z<-.038)continue;
      dist=Math.min(dist,guard.distanceTo(at));
   }
   const push=1.-T.MathUtils.smoothstep(dist,.03,.141);
   p.pressure=Math.max(push,p.pressure*Math.exp(-12*step));
   if(!h&&!p.pressure)continue;
   const local=p.acc.clone().applyQuaternion(inv);
   // Turntable acceleration, head tilt, and the real motion of each mount
   // contribute independently. No oscillation is played during a still pose.
   const x=clamp(.83*gravity.x-.071*local.x+.37*spin+2.85*lateral+s*.064*fan,-.39,.39);
   const z=clamp(-.247*p.pressure+.69*gravity.z-.062*local.z-s*.87*spin+.19*lateral,-.46,.46);
   const sw=clamp(-s*local.x*.018-.116*spin,-.28,.28);
   let anchor=knot.clone(),free=knot.z,ox=x,oz=z;
   for(let i=0;i<4;i++){
      const b=hinges[i],omega=[23.2,16.3,11.2,21.4][i]*(1.+s*.026);
      const fraction=[.45,.73,1.04,1.12][i];
      const damp=[.64,.49,.35,.44][i];
      const ax=relax(b.x,(x*.73+ox*.27)*fraction,omega,damp,h);
      const az=relax(b.z,(z*.73+oz*.27)*fraction,omega*1.052,damp+.02,h);
      const twist=relax(b.yaw,sw*fraction,omega*.80,.5,h);
      ox=ax;oz=az;
      set.energy=Math.max(set.energy,Math.abs(b.x.v),Math.abs(b.z.v),Math.abs(b.yaw.v));
      const localQ=Q().setFromEuler(new T.Euler(-az,twist,ax,'ZXY'));
      if(i<3){
         const j=chain[i];
         const span=j.link.clone().applyQuaternion(localQ);
         free+=span.z;
         const safe=protect(span,anchor,s,[.1015,.110,.116][i],p.pressure,[-.012,-.013,-.0215][i],free);
         const cone=Q().setFromUnitVectors(j.link.clone().normalize(),safe.clone().normalize());
         anchor.add(safe);
         j.bone.position.copy(anchor);j.bone.quaternion.copy(cone);
         j.bone.updateMatrixWorld(true);
      }else{
         const arm=V(0,-.0198,0),offset=arm.clone().applyQuaternion(localQ);
         free+=offset.z;
         protect(offset,anchor,s,.1158,p.pressure,-.0255,free);
         const align=Q().setFromUnitVectors(arm.normalize(),offset.normalize());
         hanger.position.copy(anchor);
         hanger.quaternion.copy(align).multiply(Q().setFromAxisAngle(V(0,1,0),twist));
         hanger.updateMatrixWorld(true);
      }
   }
 }
 if(panStill(turn)&&set.energy<.001)set.energy=0;
}
function panStill(turn){return !turn?.active}
