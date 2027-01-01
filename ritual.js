// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
/* Secondary motion is confined to the auxiliary wardrobe bones.
 * World coordinates are metres. Fabric points keep damped inertia while poses
 * supply the shoulder and waist anchors. Garment constraints are solved per step. */
import * as T from './vendor.js';
import {garmentSpace,curveContacts,releaseContacts,hairContacts} from './fabric_space.js';
import {drapeContact} from './drape_contact.js';
import {foldOverElbow} from './sleeve_bend.js';
import {holdEnvelope} from './sleeve_cells.js';
import {hairBend,locksMoving} from './hair_bend.js';
import {eriMounts,settleEri} from './eri_motion.js';
import {plumMounts,swayPlum} from './ume_motion.js';
import {makeMusubi,solveMusubi} from './musubi_motion.js';
import {turnState,panelTurn} from './hem_motion.js';
import {legSpace} from './hem_space.js';
const V=(...v)=>new T.Vector3(...v),Q=()=>new T.Quaternion();
const smooth=(v,a,b)=>T.MathUtils.smoothstep(v,a,b),clamp=T.MathUtils.clamp;
const maps=new WeakMap(),Y=V(0,1,0);
const id=i=>String(i).padStart(2,'0');
function fittings(v){
 if(maps.has(v))return maps.get(v);
 const raw=k=>v.humanoid.getRawBoneNode(k);
 const o={set:[],upper:raw('upperChest'),hips:raw('hips'),head:raw('head'),hem:[],bow:makeMusubi(v),eri:eriMounts(v),plums:plumMounts(v),feet:[],anchor:v.scene.getObjectByName('Shiro_Kosode_Ivory')||v.scene.getObjectByName('Hi_Hakama_Silk'),a:0,rate:0,ready:false};
 for(const [side,s,l] of [['left',1,'L'],['right',-1,'R']]){
   const n=(k,i)=>v.scene.getObjectByName('Miko'+l+k+id(i));
   const arm=raw(side+'UpperArm'),elbow=raw(side+'LowerArm');
   o.feet.push({leg:raw(side+'LowerLeg'),ankle:raw(side+'Foot'),toe:raw(side+'Toes'),s});
   for(let i=0;i<=16;i++){
     const top=n('S',i),bottom=n('H',i),mid=n('V',i);
     if(!top||!bottom)continue;
     const t=i/16,x=.115+.404*t;
     o.set.push({top,bottom,mid,s,t,x,arm,elbow,thumb:raw(side+'ThumbDistal'),hand:raw(side+'Hand'),depth:top.position.y-bottom.position.y});
   }

 }
 o.spine=raw('spine');
 for(let layer=0;layer<9;layer++)for(let i=0;i<20;i++){
   const bone=v.scene.getObjectByName('MikoSk'+layer+id(i));
   if(bone)o.hem.push({bone,i,layer,rest:bone.position.clone()});
 }
 o.guards=curveContacts(v);o.railData=v.scene.userData.sodeProbes;o.space=legSpace(v);o.tune=v.tune;o.sodeGrid=v.scene.userData.sodeGrid;o.sodeFine=v.scene.userData.sodeFine;maps.set(v,o);return o;
}
function bind(b,pos,rot){
 const parent=b.parent;
 b.position.copy(pos).applyMatrix4(new T.Matrix4().copy(parent.matrixWorld).invert());
 b.quaternion.copy(parent.getWorldQuaternion(Q()).invert().multiply(rot));
 b.updateMatrixWorld(true);
}
// A stable damped point with a finite radius around its animated goal.
function follow(j,target,freq,damping,limit,dt,sideways){
 if(dt<=0||!j.p||j.p.distanceToSquared(target)>.45){
   j.p=target.clone();j.vel=V();return j.p;
 }
 const step=Math.ceil(dt*100);
 const h=dt/step;
 for(let k=0;k<step;k++){
   const a=target.clone().sub(j.p).multiplyScalar(freq*freq).addScaledVector(j.vel,-2*damping*freq);
   if(sideways)a.add(sideways);
   j.vel.addScaledVector(a,h).clampLength(0,2.25);j.p.addScaledVector(j.vel,h);
   const d=j.p.clone().sub(target);
   if(d.lengthSq()>limit*limit){d.setLength(limit);j.p.copy(target).add(d);j.vel.multiplyScalar(.77)}
 }
 return j.p;
}
// The angle of the hip is distinct from the inclination of suspended cloth.
function hem(o,dt,yaw,origin,hip,turn){
 const local=yaw.clone().invert(),outward=V(1,0,0).applyQuaternion(yaw),front=V(0,0,1).applyQuaternion(yaw);
 const legs=[];
 for(const {leg,ankle,s} of o.feet){
   const knee=leg.getWorldPosition(V()).sub(origin).applyQuaternion(local);
   const ank=ankle.getWorldPosition(V()).sub(origin).applyQuaternion(local);
   legs.push({knee,ank,s});
 }
 if(!o.space)return;
 o.space.pose(origin,yaw);
 const bend=clamp(.853-origin.y,-.10,.27);
 const floor=.039;
 const f=origin.y;
 const all=o.hem;
 // Solve the contact requirement first, before inertia is integrated. A fold
 // riding on a knee has to carry its neighbours instead of growing a hard corner.
 for(const j of all){
    const k=j.layer,i=j.i,axis=o.space.axes[k][i];
    const {dir:normal,v}=axis;
    const frame=yaw.clone().slerp(hip,Math.pow(1-v,2.4)*.98);
    const base=j.rest.clone().applyQuaternion(frame).add(origin);
    const baseLocal=base.clone().sub(origin).applyQuaternion(local);
    const rest=normal.dot(baseLocal);
    const height=Math.max(floor,base.y+bend*v*v*.65)-f;
    const pressure=o.space.min(axis,height,rest);
    const direction=normal.clone().applyQuaternion(yaw);
    let forward=0,lateral=0,carry=0;
    for(const {knee,ank,s} of legs){
       const weight=smooth(normal.x*s,-.69,.69);
       const step=smooth(v,.21,.89);
       const lift=smooth(ank.y,-.758,-.58);
       const shin=ank.z+.034;
       forward+=weight*((knee.z-.006)*.105*smooth(v,.11,.56)+shin*(.153+.059*lift)*step);
       lateral+=weight*((ank.x-s*.118)*.19+.015*s*lift)*step;
       carry+=weight*lift*step*(.011+.029*Math.max(0,normal.z));
    }
    const flow=front.clone().multiplyScalar(forward).addScaledVector(outward,lateral);
    j.axis=axis;j.restR=rest;j.base=base;j.rot=frame;j.dir=direction;
    j.stop=Math.max(pressure,-.006-.061*v*v);
    j.pressure=Math.max(0,pressure-flow.dot(direction));
    j.flow=flow;j.carry=carry;
 }
 for(let rep=0;rep<5;rep++){
    for(const j of all){
      const k=20*j.layer,idx=k+j.i;
      const prev=all[k+(j.i+19)%20].pressure,next=all[k+(j.i+1)%20].pressure;
      const higher=k>0?all[idx-20].pressure:0,lower=k===160?j.pressure:all[idx+20].pressure;
      j.spread=Math.max(j.pressure,.39*j.pressure+.115*(prev+next)+.19*(higher+lower));
    }
    for(const j of all)j.pressure=j.spread;
 }
 for(const j of all){
    const {v,dir:normal}=j.axis;
    const tangent=V(normal.z,0,-normal.x).applyQuaternion(yaw);
    const torque=tangent.multiplyScalar(turn*(o.inertia?.active?.04:.055+1.65*v*v));
    const goal=j.base.clone().add(j.flow).addScaledVector(j.dir,j.pressure);
    goal.y=Math.max(floor,j.base.y+bend*v**2*.65+j.pressure*(.076+.165*v)+j.carry+Math.abs(turn)*.0027*v*v);
    const p=follow(j,goal,35.-26.8*v,.49+.21*(1.-v),.015+.14*v*v,dt,torque);
    j.delta=p.clone().sub(j.base);
    j.stop=Math.max(j.stop,o.space.min(j.axis,Math.max(goal.y,p.y)-f,j.restR));
 }
 // A closed 20 x 9 panel grid. Curvature relaxes smoothly across neighbouring
 // panels, but free hem points can continue swinging after the legs have stopped.
 for(let rep=0;rep<5;rep++){
    for(const j of all){
      const k=20*j.layer,idx=k+j.i;
      const a=all[k+(j.i+19)%20].delta,b=all[k+(j.i+1)%20].delta;
      const d=j.filtered||(j.filtered=V());
      d.copy(j.delta).multiplyScalar(.61).addScaledVector(a,.078).addScaledVector(b,.078);
      if(k>0)d.addScaledVector(all[idx-20].delta,.117);
      d.addScaledVector(k===160?j.delta:all[idx+20].delta,.117);
      d.addScaledVector(j.dir,Math.max(0,j.stop-d.dot(j.dir)));
      d.y=Math.max(d.y,floor-j.base.y);
    }
    for(const j of all)j.delta.copy(j.filtered);
 }
 for(const j of all){
    j.p.copy(j.base).add(j.delta);
    if(j.vel&&j.delta.dot(j.dir)<j.stop+.0004)j.vel.addScaledVector(j.dir,-Math.min(0,j.vel.dot(j.dir)));

 }
 panelTurn(o,origin);
 for(const j of all)bind(j.bone,j.display,j.displayRot);
 const shell=garmentSpace(o,origin,yaw);
 o.shell=shell;
 solveMusubi(o,dt,origin,yaw,bind);
}
export function bowMoving(v){
 const wardrobe=maps.get(v);
 return locksMoving(v)||(wardrobe?.eri?.energy||0)>.015||(wardrobe?.bow?.energy||0)>.001||(wardrobe?.plums?.energy||0)>.015;
}
export function dressing(v,dt=0,enabled=true,angle=0,deferFabric=false){
 const o=fittings(v);
 hairBend(v,dt,enabled,angle);
 if(o.plums)swayPlum(o,dt,enabled,turnState(v));
 if(!o.set.length||!o.anchor?.visible){if(o.ready)releaseContacts(o);if(o.bow)o.bow.energy=0;if(o.eri)o.eri.energy=0;o.ready=false;return}
 v.scene.updateMatrixWorld(true);
 const axis=o.upper.getWorldQuaternion(Q()),centre=o.hips.getWorldPosition(V());
 const right=V(1,0,0).applyQuaternion(axis),toward=V(0,0,1).applyQuaternion(axis);
 const hip=o.hips.getWorldQuaternion(Q()),forward=V(0,0,1).applyQuaternion(hip);
 const yaw=Q().setFromAxisAngle(Y,Math.atan2(forward.x,forward.z));
 dt=(o.ready&&enabled)?clamp(dt,0,.05):0;
 const speed=dt>0?clamp(Math.atan2(Math.sin(angle-o.a),Math.cos(angle-o.a))/Math.max(dt,.009),-5.,5.):0;
 o.rate=dt>0?T.MathUtils.lerp(o.rate,speed,1-Math.exp(-13*dt)):0;
 o.a=angle;o.ready=true;o.plain239=(o.cloth239??=v.scene.getObjectByName('Hi_Hakama_Silk'))?.visible;
 o.inertia=enabled?turnState(v):null;
 settleEri(o,dt);
 hem(o,dt,yaw,centre,hip,o.rate);
 for(const item of o.set){
    const {top,bottom,s,t,x,arm,elbow,depth}=item;
    let f=smooth(t,.376,.645);
    const av=arm.getWorldQuaternion(Q()),bv=elbow.getWorldQuaternion(Q());
    const a=V(s*(x-.099),0,0).applyQuaternion(av).add(arm.getWorldPosition(V()));
    const b=V(s*(x-.32151),0,0).applyQuaternion(bv).add(elbow.getWorldPosition(V()));
    const moving=a.lerp(b,f);
    const root=V(s*x,.061,-.008).applyQuaternion(axis).add(o.upper.getWorldPosition(V()));
    const flex=1.;
    const center=root.lerp(moving,flex);
    const dir=V(s,0,0).applyQuaternion(av.slerp(bv,f));
    const rot=axis.clone().slerp(Q().setFromUnitVectors(right.clone().multiplyScalar(s),dir).multiply(axis),flex);
    rot.slerp(arm.getWorldQuaternion(Q()),1.-smooth(t,.159,.42));
    const down=V(0,-1,0).applyQuaternion(rot);
    let drop=V(0,-1,0),lean=Math.max(0,-dir.y);
    const raised=smooth(dir.y,.22,.995)*smooth(t,.38,.88);
    // When the wrist drops, the lower part of the opening falls inside the hand.
    // At a raised elbow the whole cuff can open outward.
    const heavy=smooth(lean,.27,.89);
    const lip=smooth(t,.558,1.);
    const narrow=(1.-smooth(moving.clone().sub(centre).dot(right)*s,.156,.278));
    item.narrow=narrow;
    item.flat=heavy*(.39+.61*narrow)*smooth(t,.19,.54)*(1.-smooth(t,.69,1.)*.74);
    drop.addScaledVector(right,s*(.073*lean+(.163*lip-.059)*heavy+.16*Math.max(0,dir.y)));
    drop.addScaledVector(toward,.085*Math.abs(dir.y)+.074*dir.z-heavy*(.265+.46*Math.max(0,dir.z)+.044*lip));
    drop.addScaledVector(down,.53*raised);
    drop.addScaledVector(toward,.215*raised);
    drop=down.clone().lerp(drop.normalize(),smooth(t,.0,.295));
    let pin=center.clone().addScaledVector(down,.024*smooth(t,.045,.46));
    const reserve=heavy*(.097*smooth(t,.26,.82)+.094*smooth(t,.82,1.));
    const length=Math.max(0,depth-.024*smooth(t,.045,.46))*(1.-reserve);
    const goal=pin.clone().addScaledVector(drop.normalize(),length);
    let p=follow(item,goal,23-12*t,.57,.01+t*.162,dt,toward.clone().multiplyScalar(-s*o.rate*(.9+1.4*t)));
    if(t<.11)p.lerp(goal,1.-smooth(t,.015,.11));
    const rel=p.clone().sub(centre),inside=.161-.21*rel.y;
    const gap=inside-rel.dot(right)*s;
    if(gap>0&&Math.abs(rel.dot(toward))<.27&&rel.dot(right)*s>0){
      const mix=(1-smooth(Math.abs(rel.dot(toward)),.11,.27))*(1-smooth(rel.y,.08,.32))*smooth(t,.08,.46);
      p.addScaledVector(right,s*gap*mix);
      p.addScaledVector(toward,.69*gap*mix);
    }
    item.pin=pin;item.goal=goal;item.center=center;item.rot=rot;item.span=length;item.raised=raised;item.heavy=heavy;
    item.off=p.clone().sub(goal);
 }
 for(let pass=0;pass<3;pass++){
    const smoothOff=o.set.map((j,i)=>(i%17>0&&i%17<16)
      ?j.off.clone().multiplyScalar(.5).addScaledVector(o.set[i-1].off,.25).addScaledVector(o.set[i+1].off,.25):j.off);
    o.set.forEach((j,i)=>j.off=smoothOff[i]);
 }
 for(const item of o.set){
    const {top,bottom,mid,pin,rot,depth,center,goal,off,s,t}=item;
    let p=goal.clone().add(off).sub(pin).setLength(item.span).add(pin);
    item.p.copy(p);
    const down=V(0,-1,0).applyQuaternion(rot);
    const fold=-s*down.dot(right);
    const ease=smooth(t,.12,.275)*(1-smooth(t,.34,.59));
    const shift=p.clone().sub(center).addScaledVector(down,-depth);
    const middle=center.clone().addScaledVector(down,.44*depth).addScaledVector(shift,.367);
    // The relaxed fold lies behind the hand, the open end rolls outward below it.
    const pinched=1.-smooth(center.clone().sub(centre).dot(right)*s,.138,.244);
    const release=(o.tune?.[5]??-.048)*pinched*smooth(t,.179,.414)*(1.-smooth(t,.492,.80));
    middle.addScaledVector(toward,-item.heavy*(.040*smooth(t,.31,1.)+release));
    p.addScaledVector(toward,-item.heavy*release*.48);
    middle.addScaledVector(right,-s*.012*item.heavy*smooth(t,.34,.97));
    middle.addScaledVector(toward,.002*ease*Math.abs(fold));
    item.upper=center;
    item.middle=middle;
    item.lower=p;
 }
 // The cloth springs must advance at the fixed time step. The last step
 // alone needs the surface projections: they never feed back into j.p.
 o.elapsed=dt>0?Math.min(.18,(o.elapsed||0)+dt):0;
 if(!deferFabric){
 foldOverElbow(o,axis);
 // As the wrist descends, the weighted opening rolls a little towards the
 // front. Keep the upper sleeve on the arm and let the two lower rails turn.
 for(const j of o.set){
    const omega=-j.s*(.062+.52*j.heavy)*smooth(j.t,.38,.99);
    const heading=V(1,0,0).applyQuaternion(j.rot);
    const lift=heading.dot(V(0,1,0).applyQuaternion(axis));
    const angle=Math.atan2(lift,Math.max(.16,heading.dot(right)));
    const flat=axis.clone().multiply(Q().setFromAxisAngle(V(0,0,1),angle));
    const amount=(o.tune?.[8]??.55)*j.flat;
    const turned=j.rot.clone().slerp(flat,amount);
    j.frames=[j.rot.clone().slerp(flat,amount*.66),Q().setFromAxisAngle(Y,omega*.58).multiply(turned),Q().setFromAxisAngle(Y,omega).multiply(turned)];
    const ease=(o.tune?.[9]??.058)*j.heavy*j.narrow*smooth(j.t,.17,.56);
    j.middle.addScaledVector(toward,-ease);j.lower.addScaledVector(toward,-ease*1.2);
 }
 if(o.inspect)o.before=o.set.map(j=>[j.upper.toArray(),j.middle.toArray(),j.lower.toArray()]);
 for(const j of o.set){
    j.startAnchor=j.upper.clone();
 }
 if(o.plain239)cachePins239(o);
 drapeContact(o);
 for(const j of o.set){
    const cap=(o.tune?.[10]??.013)+.029*smooth(j.t,.27,.48);
    j.upper.sub(j.startAnchor).clampLength(0,cap).add(j.startAnchor);
 }
 // Spread the impulse along the two sewn edges before solving local clearances.
 const damping=o.tune?.[11]??.79;
 for(let step=0;step<3;step++){
    for(let i=0;i<o.set.length;i++){
       const j=o.set[i],c=i%17;
       if(c<4||c>15)continue;
       const strength=damping*smooth(j.t,.17,.41)*(1.-.58*smooth(j.t,.72,1.));
       const prev=o.set[i-1],next=o.set[i+1];
       for(const key of ['upper','middle','lower']){
         const dest=key+'Mean';
         (j[dest]||(j[dest]=V())).copy(prev[key]).lerp(next[key],.5).lerp(j[key],1.-strength*(key==='upper'?.26:1.));
       }
    }
    for(let i=0;i<o.set.length;i++){
       if(i%17<4||i%17>15)continue;
       for(const key of ['upper','middle','lower'])o.set[i][key].copy(o.set[i][key+'Mean']);
    }
 }
 // The first garment stations share the R231 upper-arm carrier in the file.
 // Keep the contact estimate on that same transform at the first free fold.
 for(const j of o.set){
    if(j.t>.18751)continue;
    const exact=j.arm.getWorldQuaternion(Q());
    j.upper.set(j.s*(j.x-.099),0,0).applyQuaternion(exact).add(j.arm.getWorldPosition(V()));
    j.frames[0].copy(exact);
 }
 holdEnvelope(o);
 if(o.plain239)dampPins239(o,o.elapsed,enabled);
 hairContacts(o,o.shell,o.elapsed);o.elapsed=0;
 for(const j of o.set){
    const {top,bottom,mid,upper,middle,lower,rot}=j;
    bind(top,upper,j.frames[0]);
    if(mid)bind(mid,middle,j.frames[1]);
    bind(bottom,lower,j.frames[2]);
 }
 }
}
export function observeCloth(v){
 const o=fittings(v);
 o.inspect=true;
 return ()=>({before:o.before,after:o.set.map(j=>[j.upper.toArray(),j.middle.toArray(),j.lower.toArray()])});
}
export function offering(v){
 const rot=(k,a,b,c)=>v.humanoid.getNormalizedBoneNode(k)?.rotation.set(a*Math.PI/180,b*Math.PI/180,c*Math.PI/180,'YXZ');
 rot('leftUpperArm',0,-25,-55);rot('leftLowerArm',0,-13,66);rot('leftHand',-39,6,-2);
 rot('rightUpperArm',0,17,54);rot('rightLowerArm',0,8,-10);rot('rightHand',-42,-4,1);
 rot('head',1,-8,1.7);rot('neck',0,-3,0);
 for(const [n,k] of ['Index','Middle','Ring','Little'].entries()){
    rot('left'+k+'Proximal',0,-5+n*4,5-4*n);rot('left'+k+'Intermediate',0,0,-7-5*n);rot('left'+k+'Distal',0,0,-5-n*2);
    rot('right'+k+'Proximal',0,2-n*2,4+n*4);rot('right'+k+'Intermediate',0,0,6+n*3);rot('right'+k+'Distal',0,0,6+n*1.2);
 }
 rot('rightThumbProximal',-4,-7,5);
}
export const shrineHidden=(n,k)=>['Top','Skirt','Sleeves','Boots','Tie'].includes(k)||(k==='Lining'&&n!=='Stage_Lining')||(k==='Foundation'&&n==='Frame_Torso')||k.endsWith('.alt')||(k==='Body'&&!/^(Pinna_|Head_Neck|Hand_|Deltoid_|Leg_)/.test(n));

// Filter the change in contact offset in each moving rail's coordinates.
// The shoulder, elbow, cuff, and the inertial hem are not low-pass filtered.
const rails239=['upper','middle','lower'];
function cachePins239(o){
 for(const station of o.set){
   if(!station.pins239)station.pins239=rails239.map(()=>({from:V(),old:V(),rate:V(),goal:V(),last:V(),ready:false}));
   for(let i=0;i<3;i++)station.pins239[i].from.copy(station[rails239[i]]);
 }
}
function dampPins239(o,dt,running){
 const inv=Q(),step=V(),origin=V();
 for(const j of o.set){
  const alpha=smooth(j.t,.17,.36)*(1.-smooth(j.t,.82,1.));
  for(let i=0;i<3;i++){
    const v=j[rails239[i]],q=j.frames[i],p=j.pins239[i];
    const delta=p.goal.subVectors(v,p.from).applyQuaternion(inv.copy(q).invert());
    const cap=(i===0?.008+i*.003:i===1?.039:.055)+.016*(1-alpha);
    const len=delta.length();
    if(i===0 && len>.001){
      // Underarm contact distributes into the two free rails, the top seam stays seated.
      const soft=cap*(1+Math.tanh((len/cap-.62)*1.4)*.21);
      delta.multiplyScalar(1-alpha*.94*(1-soft*Math.tanh(len/soft)/len))
    }
    const change=p.last.distanceTo(p.from);
    if(!dt||!p.ready||!running||change>.125){
       p.old.copy(delta);p.rate.set(0,0,0);p.ready=true;
    }else{
       const speed=change/dt;
       const base=16.+44.*smooth(speed,.047,.78);
       const w=base+(1-alpha)*4.;
       // Exact critical response avoids timestep resonance at 24, 60 or 144 Hz.
       const decay=Math.exp(-w*dt);
       origin.subVectors(p.old,delta);
       step.copy(p.rate).addScaledVector(origin,w);
       p.old.copy(origin).addScaledVector(step,dt).multiplyScalar(decay).add(delta);
       p.rate.addScaledVector(step,-w*dt).multiplyScalar(decay);
       p.rate.clampLength(0,.24+speed*1.6);
       step.subVectors(p.old,delta).clampLength(0,.019+.016*alpha);
       p.old.copy(delta).add(step);
    }
    p.last.copy(p.from);
    v.copy(p.from).add(step.copy(p.old).applyQuaternion(q))
  }
 }
}
