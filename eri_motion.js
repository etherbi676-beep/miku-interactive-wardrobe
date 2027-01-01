// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// The red cord is stitched along the outside of the collar. Only its two
// short ends can move. All positions are local to the animated upper chest.
import * as T from './vendor.js';
const V=(...v)=>new T.Vector3(...v),Q=()=>new T.Quaternion();
const clamp=T.MathUtils.clamp;
export function eriMounts(v){
 const anchors=v.scene.userData.himoRoots;
 if(!anchors)return null;
 const c={tips:[],last:null,velocity:V(),force:V(),energy:0};
 for(const [s,lr] of [[1,'L'],[-1,'R']]){
    const root=V().fromArray(anchors[lr]);
    const hang={s,root,items:[]};
    let a=root;
    for(let i=0;i<3;i++){
       const bone=v.scene.getObjectByName('MikoHimo'+lr+i);
       const b=bone.position.clone();
       hang.items.push({bone,rest:b,link:b.clone().sub(a),angle:V(),vel:V()});
       a=b;
    }
    c.tips.push(hang);
 }
 return c;
}
function reset(c){
 c.velocity.set(0,0,0);c.force.set(0,0,0);c.energy=0;
 for(const a of c.tips)for(const j of a.items){
    j.angle.set(0,0,0);j.vel.set(0,0,0);
    j.bone.position.copy(j.rest);j.bone.quaternion.identity();j.bone.updateMatrixWorld(true);
 }
}
export function settleEri(o,dt){
 const c=o.eri;if(!c)return;
 const rot=o.upper.getWorldQuaternion(Q()),inv=rot.clone().invert();
 const p=c.tips[0].root.clone().applyQuaternion(rot).add(o.upper.getWorldPosition(V()));
 if(!dt||!c.last||c.last.distanceToSquared(p)>.044){reset(c);c.last=p;return}
 const v=p.clone().sub(c.last).multiplyScalar(1./dt).clampLength(0,1.9);
 c.last.copy(p);const original=c.velocity.clone();
 c.velocity.lerp(v,1.-Math.exp(-25*dt));
 const impulse=c.velocity.clone().sub(original).multiplyScalar(1./dt).clampLength(0,16);
 c.force.lerp(impulse,1.-Math.exp(-32*dt));
 const force=c.force.clone().applyQuaternion(inv);
 const down=V(0,-1,0).applyQuaternion(inv);
 const spin=o.inertia?.active?o.inertia.twist:0;
 const pan=o.inertia?.active?o.inertia.shift:0;
 const side=clamp(.57*down.x-.048*force.x+.61*spin+1.95*pan,-.27,.27);
 const front=clamp(.66*down.z-.04*force.z+.10*Math.abs(spin)+.057*Math.abs(side),-.033,.38);
 const count=Math.ceil(dt*230),h=dt/count;
 c.energy=0;
 for(const a of c.tips){
    let from=a.root.clone();
    for(const [i,j] of a.items.entries()){
       const ease=[.31,.72,.97][i];
       const w=(1.-a.s*.045)*[35.1,26.4,20.25][i];
       const target=V(-front*(1.+a.s*.13),a.s*front*.43+side*.31,side).multiplyScalar(ease);
       for(let k=0;k<count;k++){
          j.vel.addScaledVector(j.angle.clone().sub(target),-w*w*h).multiplyScalar(1.-1.05*w*h);
          j.angle.addScaledVector(j.vel,h);
       }
       c.energy=Math.max(c.energy,j.vel.length());
       const q=Q().setFromEuler(new T.Euler(j.angle.x,j.angle.y,j.angle.z,'ZXY'));
       const d=j.link.clone().applyQuaternion(q);
       // Keep the flat braid just outside the blouse, with separate left
       // and right lanes where the tails emerge from the knot.
       const z=Math.max(j.rest.z-from.z-.00083,d.z);
       const x=a.s*Math.max(.00465-a.s*from.x,a.s*d.x);
       const y=-Math.sqrt(Math.max(1.e-8,j.link.lengthSq()-x*x-z*z));
       const swing=Q().setFromUnitVectors(d.clone().normalize(),d.set(x,y,z).normalize());
       from.add(d.multiplyScalar(j.link.length()));
       j.bone.position.copy(from);
       j.bone.quaternion.copy(swing).multiply(q);
       j.bone.updateMatrixWorld(true);
    }
 }
}
