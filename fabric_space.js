// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
import * as T from './vendor.js';
const V=(...a)=>new T.Vector3(...a), Q=()=>new T.Quaternion(), clamp=T.MathUtils.clamp;
const smooth=(x,a,b)=>T.MathUtils.smoothstep(x,a,b), tau=2*Math.PI;
const count=32,step=tau/count;
export function garmentSpace(o,origin,yaw) {
  // Horizontal support functions sampled on each deformed ring let the skirt
  // act as a collider for the completely independent sleeve, tie and hair controls.
  const right=V(1,0,0).applyQuaternion(yaw),front=V(0,0,1).applyQuaternion(yaw);
  const centre=o.spine.getWorldPosition(V()).sub(origin);
  const hub=V(0,.088,.02).applyQuaternion(o.spine.getWorldQuaternion(Q())).add(centre);
  const rings=Array.from({length:count},(_,i)=>{
    const a=i*step,x=Math.sin(a),z=Math.cos(a);
    const axis=right.clone().multiplyScalar(x).addScaledVector(front,z);
    const h=new Float64Array(11),r=new Float64Array(11);
    h[0]=hub.y+.065; h[1]=hub.y-.044;
    r[0]=hub.dot(axis)+Math.hypot(.103*x,.089*z);
    r[1]=hub.dot(axis)+Math.hypot(.106*x,.082*z);
    for(let k=0;k<9;k++){
      const start=20*k;let dist=-1,sample=0;
      for(let j=start;j<start+20;j++){
        const q=o.hem[j].display||o.hem[j].p;
        const d=q.dot(axis);
        if(d>dist){dist=d;sample=q.y-origin.y}
      }
      const edge=k/8;
      r[k+2]=dist-origin.dot(axis)+.0108+.009*edge+.012*edge*edge;
      h[k+2]=Math.min(h[k+1]-.035,sample);
    }
    const at=y=>{
      if(y>=h[0])return r[0];
      for(let k=1;k<h.length;k++)if(y>=h[k]){
        const f=(h[k-1]-y)/(h[k-1]-h[k]);
        return r[k-1]+(r[k]-r[k-1])*f;
      }
      return r[10];
    };
    return {axis,at,x,z,h,r};
  });
  return {right,front,origin,rings,
   measure(p,s){
      const x=s*p.dot(right),z=p.dot(front),y=p.y;
      let dx=1,ax=0,az=0;
      // The minimum support gap is the distance to the nearest tangent.
      for(let j=-4;j<=13;j++){
        const d=rings[(j*s+count)%count];
        const depth=d.at(y)-(x*d.x*s+z*d.z);
        if(depth<-.017)return [-.018,0,0];
        if(depth<dx){dx=depth;ax=d.x;az=d.z;}
      }
      if(o.plain239&&dx>=-.017){
        let nx=0,nz=0;
        for(let j=-4;j<=13;j++){
          const d=rings[(j*s+count)%count],gap=d.at(y)-(x*d.x*s+z*d.z)-dx;
          const w=Math.max(0,1-gap/.00425)**2;
          nx+=w*d.x;nz+=w*d.z;
        }
        const len=Math.max(.0001,Math.sqrt(nx*nx+nz*nz));ax=nx/len;az=nz/len
      }
      return [dx,ax,az];
   }
  };
}
export function curveContacts(v){
 const out=[],data=v.scene.userData.sleeveSpace;
 if(data)for(const [l,s] of [['L',1],['R',-1]]){
    const links=data[l].anchors.map((a,i)=>{
      const orig=v.scene.getObjectByName('Twin'+l+'_'+String(i).padStart(2,'0'));
      const dest=v.scene.getObjectByName('MikoGuard'+l+String(i).padStart(2,'0'));
      return {from:new T.Matrix4().makeTranslation(-a[0],-a[1],-a[2]),m:new T.Matrix4(),orig,dest,offset:0.,min:0.};
    });
    out.push({s,links,cloud:data[l].samples});
 }
 return out;
}
export function releaseContacts(o){
 for(let tail of o.guards)for(const j of tail.links)if(j.dest){j.dest.position.set(0,0,0);j.dest.updateMatrixWorld(true);j.offset=0;j.lag239=undefined;}
}
export function hairContacts(o,shell,dt) {
 const {right,front,origin,rings}=shell;
 for(const {s,links,cloud,cuff} of o.guards){
   const dx=s*.76,dz=-.65;
   const dir=right.clone().multiplyScalar(dx).addScaledVector(front,dz);
   const fan=[];
   for(let j=3;j<=17;j++){
     const id=rings[(j*s+count)%count],gain=dx*id.x+dz*id.z;
     if(gain>.22)fan.push([id,1./gain]);
   }
   for(const j of links){j.m.multiplyMatrices(j.orig.matrixWorld,j.from);j.min=0.}
   const a=V(),b=V();
   for(const q of cloud){
     a.set(0,0,0);
     for(let k=3;k<q.length;k+=2)a.addScaledVector(b.set(q[0],q[1],q[2]).applyMatrix4(links[q[k]].m),q[k+1]);
     a.sub(origin);
     const x=a.dot(right),z=a.dot(front);
     if(a.y>.075||Math.abs(x)>.64||z<-.61)continue;
     let gap=1;
     for(const [r,scale] of fan){
        const d=(r.at(a.y)+.012-x*r.x-z*r.z)*scale;
        if(d<gap)gap=d;
        if(gap<=0)break;
     }
     if(cuff){
        const u=.65*s*x+.76*z,r=.76*s*x-.65*z;
        const h=Math.floor((a.y+.75)/.022),col=Math.floor((u+.51)/.022);
        if(col>0&&col<57&&h>0&&h<49){
          const hit=cuff[h*58+col]-r;
          if(hit>0&&hit<.195)gap=Math.max(gap,hit);
        }
     }
     if(gap<=0)continue;
     for(let k=3;k<q.length;k+=2)if(q[k+1]>.004&&q[k]>=5)links[q[k]].min=Math.max(links[q[k]].min,gap);
   }
   // Spread a tip contact smoothly through the chain. No change to the pomtail
   // shape in the source file or to the transforms that the VRM springs integrate.
   for(let k=11;k>=5;k--)links[k].min=Math.max(links[k].min,links[k+1].min*(k>=9?.87:.63));
   for(let k=6;k<=12;k++)links[k].min=Math.max(links[k].min,links[k-1].min*.91);
   for(let k=5;k<=12;k++){
     const j=links[k],cap=.33*smooth(k,4,10);
     let target=Math.min(cap,j.min);
     // Smooth contact hand-off between adjacent samples of the sleeve guard.
     if(!(dt>0)||j.lag239===undefined){
       j.offset=target;j.lag239=0;j.last239=target
     }else{
       const rate=28.,k=rate*dt,decay=Math.exp(-k);
       const lead=Math.min(.023,Math.max(0,(target-j.last239)/dt)*.036);
       const goal=target+lead+.008*T.MathUtils.smoothstep(target,0,.028);
       const error=j.offset-goal,step=(j.lag239+rate*error)*dt;
       j.lag239=(j.lag239-rate*step)*decay;
       j.offset=Math.max(target-.015,goal+(error+step)*decay);
       j.last239=target;
     }
     const inv=j.orig.getWorldQuaternion(Q()).invert();
     j.dest.position.copy(dir).multiplyScalar(j.offset).applyQuaternion(inv);
     j.dest.updateMatrixWorld(true);
   }
 }
}
