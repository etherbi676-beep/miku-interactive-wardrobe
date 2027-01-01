// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// Build a rounded elbow path with a transported transverse frame. The forearm
// stays inside the sleeve even when the hand rises close to the face.
import * as T from './vendor.js';
const V=(...a)=>new T.Vector3(...a),Q=()=>new T.Quaternion();
const ss=(x,a,b)=>T.MathUtils.smoothstep(x,a,b);
export function foldOverElbow(o,axis){
 const [roll,lift,radius,midBlend,lowerBlend]=o.tune||[.54,.42,.167,.825,.44];
 for(let start of [0,17]){
   const {arm,elbow,hand,s}=o.set[start];
   const A=arm.getWorldPosition(V()),E=elbow.getWorldPosition(V()),W=hand.getWorldPosition(V());
   const a=E.clone().sub(A).normalize(),b=W.clone().sub(E).normalize();
   const arc=Math.acos(T.MathUtils.clamp(a.dot(b),-1,1));
   const flex=ss(arc,.72,1.56),deep=ss(arc,1.55,2.43);
   if(flex<1e-5)continue;
   const up=V(0,1,0).applyQuaternion(axis),side=V(s,0,0).applyQuaternion(axis),front=V(0,0,1).applyQuaternion(axis);
   const normal=a.clone().cross(b).normalize(),inward=normal.clone().cross(a);
   const length=.404;
   const arcMid=(.32151-.115)/length,half=radius+((o.tune?.[12]??.411)-radius)*deep;
   const early=arcMid-half,late=arcMid+half;
   const key0=E.clone().addScaledVector(a,-length*half),key1=E.clone().addScaledVector(b,length*half);
   // Hold the inner lip slightly short of the wrist.
   for(let i=1;i<=16;i++){
     const j=o.set[start+i],t=i/16,mix=ss(t,.165,.348)*flex;
     const fraction=T.MathUtils.clamp((t-early)/(late-early),0,1);
     const phase=ss(t,.206,.942);
     const along=arc*T.MathUtils.lerp(fraction,phase,deep*(o.tune?.[13]??.21));
     const X=a.clone().multiplyScalar(Math.cos(along)).addScaledVector(inward,Math.sin(along));
     const Y=normal.clone().cross(X).normalize();
     const zAxis=normal.clone().multiplyScalar(s);
     const rotation=Q().setFromRotationMatrix(new T.Matrix4().makeBasis(X.clone().multiplyScalar(s),Y,zAxis));
     let P;
     if(t<early)P=E.clone().addScaledVector(a,length*(t-arcMid));
     else if(t>late)P=E.clone().addScaledVector(b,length*(t-arcMid));
     else P=key0.clone().lerp(E,fraction).lerp(E.clone().lerp(key1,fraction),fraction);
     P.addScaledVector(b,-(.012+.012*deep)*ss(t,.74,1.));
     const r=ss(t,.13,.42)*(1.-ss(t,.55,.98)*(.79-.48*deep));
     // The wider lower half has room for the outside of the elbow. The mouth
     // falls away from the palm and is free to lag on an ordinary gesture.
     const orient=(roll+(1.-roll)*deep)*Math.max(.1,r);
     j.rot.slerp(rotation,mix*orient*((1.-deep)+deep*ss(t,.246,.487)));
     const inside=deep*(o.tune?.[14]??-.004)*Math.sin(Math.PI*fraction)**2;
     P.addScaledVector(Y,-inside);
     const width=V(0,0,1).applyQuaternion(j.rot);
     const down=j.lower.clone().sub(j.upper).normalize();
     const convex=Y.clone().negate();
     const gravity=V(0,-1,0).addScaledVector(front,.13).addScaledVector(side,.13).normalize();
     const near=ss(t,.40,.91);
     const want=convex.clone().lerp(gravity,(.2+.54*near)*deep).normalize();
     const hang=down.lerp(want,r*(lift+(1.-lift)*deep)).normalize();
     const d=j.depth;
     const correction=width.clone().multiplyScalar(.012*deep);
     const mid=P.clone().addScaledVector(hang,d*.44).add(correction);
     const bottom=P.clone().addScaledVector(hang,d).addScaledVector(correction,.9);
     const diff=P.clone().sub(j.upper);
     j.upper.copy(P.clone().lerp(j.upper,1.-mix));
     j.middle.addScaledVector(diff,mix).lerp(mid,mix*(midBlend+(1.-midBlend)*deep));
     j.lower.addScaledVector(diff,mix).lerp(bottom,mix*(lowerBlend+(1.-lowerBlend)*deep));
   }
 }
}
