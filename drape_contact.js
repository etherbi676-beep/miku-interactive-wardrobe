// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// A small set of samples on the sewn surface. Project against the actual posed
// arm capsules and the pleated dress, then distribute corrections along the grain.
import * as T from './vendor.js';
const vec=(...r)=>new T.Vector3(...r);
const smooth=(v,a,b)=>T.MathUtils.smoothstep(v,a,b);
const clamp=T.MathUtils.clamp;
const axes=['upper','middle','lower'];
function orientation(probes,net,tmp){
 for(let n=0;n<probes.length;n++){
    const q=probes[n].data,p=probes[n].offset;
    p.set(0,0,0);
    for(let i=3;i<q.length;i+=5){
      const c=net[q[i]];
      p.addScaledVector(tmp.fromArray(q,i+2).applyQuaternion(c.station.frames[c.k]),q[i+1]);
    }
 }
}
function sample(probe,net,p){
 const q=probe.data;
 p.copy(probe.offset);
 for(let i=3;i<q.length;i+=5){
    const c=net[q[i]];
    p.addScaledVector(c.station[c.axis],q[i+1]);
 }
}
function capsule(p,a,b,v,r){
 v.subVectors(b,a);
 const t=clamp((p.dot(v)-a.dot(v))/v.lengthSq(),0,1);
 v.multiplyScalar(t).add(a).sub(p).negate();
 const d=v.length();
 if(d>=r)return 0;
 if(d>1e-6)v.multiplyScalar(1/d);
 return r-d;
}
function distribute(points,net,normal,size,arm){
 let sum=0;
 for(let i=3;i<points.length;i+=5){
   const j=net[points[i]];sum+=points[i+1]*(arm?j.mobA:j.mob);
 }
 if(sum<.16)return;
 const step=size/Math.max(sum,.52);
 for(let i=3;i<points.length;i+=5){
   const j=net[points[i]];
   let z=step*(arm?j.mobA:j.mob)*Math.min(1,points[i+1]*4.5);
   if(z<=.000001)continue;
   const value=normal.dot(j.fix);
   j.fix.addScaledVector(normal,Math.max(0,z-value));
 }
}
function init(o){
 o.fabric=o.railData?['L','R'].map((name,i)=>{
    const rows=o.set.slice(17*i,17*(1+i));
    const net=[];
    for(const r of rows)for(let k=0;k<3;k++){
       const mobA=smooth(r.t,.136,.263)*[.64,.97,1.][k];
       const mob=smooth(r.t,.135,.265)*[.07,.86,1.][k];
       net.push({station:r,k,axis:axes[k],mob,mobA,fix:vec(),tmp:vec()});
    }
    return {net,probes:o.railData[name].map(data=>({data,offset:vec()})),s:i?-1:1,arm:rows[0].arm,elbow:rows[0].elbow,hand:rows[0].hand};
 }):[];
}
export function drapeContact(o){
 if(!o.fabric)init(o);
 const shell=o.shell,{right,front,origin}=shell;
 const p=vec(),scratch=vec(),gap=vec(),dir=vec(),tmp=vec(),outward=vec(),radial=vec();
 for(const {net,probes,s,arm,elbow,hand} of o.fabric){
    const a=arm.getWorldPosition(vec()),b=elbow.getWorldPosition(vec()),w=hand.getWorldPosition(vec());
    orientation(probes,net,scratch);
    const start=vec().lerpVectors(a,b,.319);
    const fingertip=vec(.114*s,0,0).applyQuaternion(hand.getWorldQuaternion(new T.Quaternion())).add(w);
    for(let it=0;it<(o.tune?.[15]??4);it++){
       for(const c of net)c.fix.set(0,0,0);
       let hits=0;
       for(const probe of probes){
          const q=probe.data;
          sample(probe,net,p);
          if(Math.abs(q[0])<.47||q[1]<1.18){
             let v=capsule(p,start,b,dir,.039);
             let size=capsule(p,b,w,tmp,.038);
             if(o.plain239 && size>0&&v>0){
                const m=smooth(size-v,-.007,.007);
                dir.lerp(tmp,m).normalize();v=v*(1-m)+size*m;
             }else if(size>v){v=size;dir.copy(tmp)}
             if(q[1]<1.159&&Math.abs(q[0])>.369){
                size=capsule(p,w,fingertip,tmp,.044);
                if(size>v){v=size;dir.copy(tmp)}
             }
             if(v>0){
               // Near the upper arm the nearest-point normal can switch by 180 degrees
               // during a deep sway. Retain the surface's rest-side orientation.
               if(Math.abs(q[0])<(o.plain239?.513:.308)){
                  radial.set(0,q[1]-1.228,(q[2]+.015)*.83).normalize();
                  outward.set(0,0,0);
                  for(let b=3;b<q.length;b+=5){
                    tmp.copy(radial).applyQuaternion(net[q[b]].station.rot);
                    outward.addScaledVector(tmp,q[b+1]);
                  }
                  outward.normalize();
                  const agreement=dir.dot(outward);
                  const blend=o.plain239?(.6+.4*smooth(v,.001,.017))*(1.-smooth(agreement,.15,.95))*(1-smooth(Math.abs(q[0]),.413,.513))
                      :(1-smooth(agreement,.10,.72))*smooth(v,.005,.023);
                  dir.lerp(outward,blend).normalize();
               }
               distribute(q,net,dir,v+.0012*(o.plain239?smooth(v,0,.0035):1),true);hits++;
             }
          }
          gap.subVectors(p,origin);
          if(gap.y>.27||Math.abs(q[0])<.128)continue;
          if(Math.abs(gap.dot(right))>.324||Math.abs(gap.dot(front))>.355)continue;
          let [d,dx,dz]=shell.measure(gap,s);
          const push=d+.016;
          if(push<=0)continue;
          dir.copy(right).multiplyScalar(dx).addScaledVector(front,dz);
          distribute(q,net,dir,push*smooth(.27-gap.y,0,.085),false);
          hits++;
       }
       if(!hits)break;
       // Share a contact over neighbouring loops to avoid buckling at one control.
       for(let i=0;i<net.length;i++){
          const c=net[i],near=net[i>=3?i-3:i],far=net[i+3<net.length?i+3:i];
          c.tmp.copy(c.fix).multiplyScalar(.74).addScaledVector(near.fix,.17).addScaledVector(far.fix,.17);
          if(o.plain239&&c.k===0){
              const a=smooth(c.station.t,.20,.37)*(1-smooth(c.station.t,.72,.97));
              c.tmp.multiplyScalar(1.-.65*a);c.tmp.clampLength(0,.042-.036*a)
          }else c.tmp.clampLength(0,.042);
       }
       for(const c of net)c.station[c.axis].add(c.tmp);
    }
    // Store the outside of the hanging sleeve in the same direction used
    // to ease the tips of the twin tails past the skirt. Only a 22mm grid
    // of the loose portion below the waist participates.
    if(o.guards.length){
       const guard=o.guards[s>0?0:1];
       const map=guard.cuff||(guard.cuff=new Float32Array(58*50));
       map.fill(-1);
       for(const probe of probes){
          const q=probe.data;
          if(Math.abs(q[0])<.21)continue;
          sample(probe,net,p);p.sub(origin);
          if(p.y>.12||p.y<-.69)continue;
          const x=p.dot(right)*s,z=p.dot(front);
          const u=.65*x+.76*z,r=.76*x-.65*z;
          const h=Math.floor((p.y+.75)/.022),col=Math.floor((u+.51)/.022);
          if(col<2||col>55||h<2||h>47)continue;
          for(let dy=-2;dy<=2;dy++)for(let du=-2;du<=2;du++){
             const ix=(h+dy)*58+col+du;
             const value=r+.019-.0052*(du*du+dy*dy);
             if(value>map[ix])map[ix]=value;
          }
       }
    }
 }
}
