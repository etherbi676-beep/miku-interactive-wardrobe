// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// The obi is tied to the body. Only the folded wings and the four hanging
// passes are dynamic. Solver coordinates are metres and radians.
import * as T from './vendor.js';
const V=(...v)=>new T.Vector3(...v),Q=()=>new T.Quaternion();
const clamp=T.MathUtils.clamp,ss=T.MathUtils.smoothstep;
const Y=V(0,1,0),Z=V(0,0,1),X=V(1,0,0);
const anchors={spine:V(0,.956,-.004),chest:V(0,1.058,-.002)};
const mid=V(0,1.035,.1318);
function oscillator(){
 return {theta:0,rate:0};
}
function relax(c,target,omega,zeta,limit,dt){
 if(!dt){c.theta=0;c.rate=0;return 0}
 const n=Math.max(1,Math.ceil(dt*180)),h=dt/n;
 for(let k=0;k<n;k++){
    c.rate+=(omega*omega*(target-c.theta)-2*zeta*omega*c.rate)*h;
    c.theta+=c.rate*h;
    if(Math.abs(c.theta)>limit){c.theta=Math.sign(c.theta)*limit;c.rate*=.55}
 }
 return c.theta;
}
function band(j,p){
 const chest=ss(p.y,.996,1.108);
 return p.clone().sub(anchors.spine).applyQuaternion(j.qs).add(j.ps)
  .lerp(p.clone().sub(anchors.chest).applyQuaternion(j.qc).add(j.pc),chest);
}
function attitude(j,p){return j.qs.clone().slerp(j.qc,ss(p.y,.996,1.108))}
function vector(x,y,z,frame){
 return V(x,y,z).applyQuaternion(frame);
}
function control(v,name){
 const bone=v.scene.getObjectByName(name);
 if(!bone)throw Error('Missing musubi joint '+name);
 return {bone,rest:bone.position.clone().add(V(0,.853,0)),bend:oscillator(),swing:oscillator(),turn:oscillator()};
}
export function makeMusubi(v){
 if(!v.scene.getObjectByName('MikoLoopL0'))return null;
 const o={spine:v.humanoid.getRawBoneNode('spine'),chest:v.humanoid.getRawBoneNode('chest'),wing:[],panels:[],velocity:V(),speed:V(),last:null,filter:V(),energy:0};
 for(const [s,l] of [[1,'L'],[-1,'R']]){
   o.wing.push({s,bones:[0,1,2].map(i=>control(v,'MikoLoop'+l+i))});
   for(const level of [0,1]){
      const root=V(s*.015,1.019,level?.139:.116);
      const bones=[0,1,2,3,4].map(i=>control(v,'MikoTape'+l+level+i));
      let previous=root;
      for(const j of bones){
         j.vector=j.rest.clone().sub(previous);
         j.length=j.vector.length();
         previous=j.rest;
      }
      o.panels.push({s,level,bones,root,curve:[]});
   }
 }
 return o;
}
function moveWings(m,dt,sw,up,fore,spin,bind,body){
 for(const {s,bones} of m.wing){
    const pin=V(s*.014,1.035,.125);
    const fixed=band(m,pin);
    for(let i=0;i<bones.length;i++){
       const j=bones[i],u=(i+1)/3;
       const freq=(29.-8.75*u)*(1.+s*.028);
       // A short, stiff fold lifts at its outside edge. The opposite wing
       // takes the load a fraction later, producing a small rocking motion.
       const angle=relax(j.swing,(.20*sw+.09*spin+s*up*.104)*u,freq,.58,.142,dt);
       const flutter=relax(j.bend,(-.29*spin-.21*sw-s*.16*fore)*u,freq*.87,.59,.118,dt);
       const fold=relax(j.turn,(up*.084+.093*fore+s*.165*sw)*u,freq*1.07,.54,.104,dt);
       const local=Q().setFromEuler(new T.Euler(fold,flutter,angle,'ZXY'));
       const pose=attitude(m,j.rest).multiply(local);
       const goal=j.rest.clone().sub(pin).applyQuaternion(pose).add(fixed);
       // Leave a small gap between the returned loop and the obi.
       const offset=goal.clone().sub(band(m,j.rest)).dot(body.forward);
       if(offset<-.006)goal.addScaledVector(body.forward,-.006-offset);
       bind(j.bone,goal,pose);
    }
 }
}
function frontAt(curve,height){
 let i=1;
 while(i+1<curve.length&&curve[i].y>height)i++;
 const a=curve[i-1],b=curve[i];
 const t=clamp((a.y-height)/Math.max(.0001,a.y-b.y),0,1);
 return a.z+(b.z-a.z)*t;
}
export function solveMusubi(o,dt,origin,yaw,bind){
 const m=o.bow;if(!m)return;
 m.qs=m.spine.getWorldQuaternion(Q());m.qc=m.chest.getWorldQuaternion(Q());
 m.ps=m.spine.getWorldPosition(V());m.pc=m.chest.getWorldPosition(V());
 const pivot=band(m,mid),turn=o.inertia;
 const lateral=vector(1,0,0,yaw),forward=vector(0,0,1,yaw);
 const reverse=yaw.clone().invert(),chassis=attitude(m,mid);
 if(!m.last||!dt||pivot.distanceToSquared(m.last)>.032){
   m.speed.setScalar(0);m.filter.setScalar(0);
   m.last=pivot.clone();dt=0;
 }
 if(dt>0){
   const old=m.speed.clone();
   m.velocity.subVectors(pivot,m.last).divideScalar(dt).clampLength(0,1.58);
   m.speed.lerp(m.velocity,1.-Math.exp(-17*dt));
   const acceleration=m.speed.clone().sub(old).divideScalar(dt).clampLength(0,8.);
   m.filter.lerp(acceleration,1.-Math.exp(-33*dt));
   m.last.copy(pivot);
 }
 const accel=m.filter.clone().applyQuaternion(reverse);
 const pan=turn?.active?turn.shift*turn.right.dot(lateral):0.;
 const spin=turn?.active?turn.twist:0.;
 const opening=turn?.active?turn.fan:0.;
 const sway=clamp(-.111*accel.x+.62*spin+1.84*pan,-.50,.50);
 const lift=clamp(-.115*accel.y+.23*opening,-.67,.80);
 const fore=clamp(-.119*accel.z+.061*opening,-.49,.53);
 moveWings(m,dt,sway,lift,fore,spin,bind,{forward});
 let energy=0;
 for(const [no,pass] of m.panels.entries()){
   const {s,level,bones,root,curve}=pass;
   const inside=level?m.panels[no-1].curve:null;
   const transforms=[];
   const rootPos=band(m,root);
   let anchor=rootPos;
   const frontRing=o.shell.rings[0];
   curve.length=0;
   curve.push(anchor.clone().sub(origin).applyQuaternion(reverse));
   let upstream=0.,upCurl=0.;
   for(let i=0;i<bones.length;i++){
      const j=bones[i],u=(i+1)/5;
      const omega=(level?22.5-8.0*u:17.4-8.6*u)*(1.+.024*s);
      const lag=level?.86:1.;
      const open=.064*opening+.058*Math.abs(sway)+.05*Math.max(0.,lift);
      const desired=lag*sway*(.5+.64*u)+s*open;
      const angle=relax(j.swing,i?.69*desired+.31*upstream:desired,omega,.53+.033*level,.432,dt);
      const release=Math.max(-.043,.55*fore+.078*opening+.12*Math.max(0,lift));
      const curl=relax(j.bend,(release*(.52+.73*u)+upCurl*.31),omega*1.11,.58,.292,dt);
      const twist=relax(j.turn,(-.51*sway+s*.32*fore)*u,omega*1.17,.61,.174,dt);
      upstream=angle;upCurl=curl;
      const pose=chassis.clone().slerp(yaw,.34+.66*u);
      pose.multiply(Q().setFromEuler(new T.Euler(-curl,twist,angle,'ZXY')));
      const step=j.vector.clone().applyQuaternion(pose);
      const end=anchor.clone().add(step);
      const loc=end.clone().sub(origin).applyQuaternion(reverse);
      const prior=curve[curve.length-1];
      // The outer pair is folded double. It rides above the long pair, which
      // in turn rides over the current ridge height of the pleated skirt.
      const pad=.013+Math.abs(twist)*.025;
      const clearance=level?.030:pad;
      let front=frontRing.at(loc.y)+clearance;
      if(inside)front=Math.max(front,frontAt(inside,loc.y)+.0158+.012*Math.abs(twist));
      const targetZ=Math.max(front,loc.z);
      const dz=clamp(targetZ-prior.z,-.62*j.length,.81*j.length);
      const dx=clamp(loc.x-prior.x,-.72*j.length,.72*j.length);
      // Conserve the length of each span, allowing only the small amount of
      // stretch needed when an advancing knee takes up all the slack.
      const dl=Math.max(.55*j.length,Math.sqrt(Math.max(0,j.length*j.length-dx*dx-dz*dz)));
      loc.y=prior.y-dl;loc.z=Math.max(targetZ,prior.z+dz);loc.x=prior.x+dx;
      curve.push(loc);
      anchor=loc.clone().applyQuaternion(yaw).add(origin);
      transforms.push(pose);
      energy=Math.max(energy,Math.abs(angle),Math.abs(curl),Math.abs(twist),.065*Math.abs(j.swing.rate),.06*Math.abs(j.bend.rate));
   }
   // A knee can push a single station up abruptly. Distribute that load
   // without retreating behind the raised outer pleat or changing the knot.
   for(let step=0;step<3;step++){
      for(let i=1;i<bones.length;i++){
         const prev=curve[i-1],p=curve[i],next=curve[i+1];
         const rise=Math.max(0.,(prev.z+next.z)*.5-p.z);
         p.z+=Math.min(.005,rise*.62);
      }
   }
   for(let i=0;i<bones.length;i++){
       const pose=transforms[i],j=bones[i];
       const before=curve[i],end=curve[i+1],next=curve[Math.min(5,i+2)];
       const actual=next.clone().sub(before).normalize().applyQuaternion(yaw);
       const expect=j.vector.clone().normalize().applyQuaternion(pose);
       const correction=Q().setFromUnitVectors(expect,actual);
       const weight=level===1?.48:.58;
       const amount=Math.min(weight,.37/Math.max(.001,correction.angleTo(Q())));
       pose.premultiply(Q().slerp(correction,amount));
       bind(j.bone,end.clone().applyQuaternion(yaw).add(origin),pose);
   }
 }
 m.energy=energy;
}
