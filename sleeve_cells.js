// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// Oriented volume constraints on the actual two-sided sleeve. A separation
// vector joins the lining to the outer cloth at each sample. Its signed
// product with the two cell tangents must stay positive under cross-fades.
// The solve moves only garment bones; the pose and hands are read-only.
import * as T from './vendor.js';
import {fineGrid,readFine} from './sode_tangent.js';
const keys=['upper','middle','lower'];
const vec=()=>new T.Vector3();
function netFor(o,offset) {
 const s=offset===0?1:-1, rows=o.sodeGrid, steps=rows[0][0].length;
 const carriers=[],points=[],cells=[];
 for(let m=0;m<rows.length;m++){
   const station=o.set[offset+m+17-rows.length];
   const {depth,t}=station;
   for(let k=0;k<3;k++){
     const free=k===0?.071*(1-T.MathUtils.smoothstep(t,.72,1.)):k===1?.91:.96;
     carriers.push({station,k,free:free*(k===2?T.MathUtils.smoothstep(t,.137,.239):T.MathUtils.smoothstep(t,.194,.292))});
   }
   const arr=[];
   for(let i=0;i<steps;i++){
     const models=rows[m].map(row=>row[i]);
     const term=models.map(d=>[0,.44,1].map((factor,k)=>new T.Vector3(s*d[0],d[1]+depth*factor,d[2]).multiplyScalar(d[3+k])));
     arr.push({term,station,models,first:m*3,mid:vec(),thick:vec(),p:vec(),v:vec(),tmp:vec()});
   }
   points.push(arr);
 }
 const v=vec(),x=vec(),y=vec(),normal=vec();
 for(let m=0;m<rows.length-1;m++){
    for(let i=0;i<steps;i++){
      const u=(i+1)%steps;
      const quad=[points[m][i],points[m][u],points[m+1][i],points[m+1][u]];
      for (const f of [.025,.975]) {
      // Each of the three vectors is affine in the six local carrier positions.
      const coeff=new Float64Array(18);
      x.set(0,0,0);y.set(0,0,0);normal.set(0,0,0);
      for(let n=0;n<4;n++){
         const across=n<2?1-f:f;
         const mx=n<2?-.5:.5,my=(n%2?1:-1)*across,base=n<2?0:3;
         const r=quad[n],j=r.station;
         for(let k=0;k<3;k++){
            const av=(r.models[0][k+3]+r.models[1][k+3])*.5;
            coeff[k+base]+=mx*av;
            coeff[k+base+6]+=my*av;
            coeff[k+base+12]+=s*(r.models[0][k+3]-r.models[1][k+3])*across*.5;
         }
         for(let k=0;k<2;k++){
            const d=r.models[k];
            v.set(s*j.x+s*d[0],d[1],d[2]);
            x.addScaledVector(v,.5*mx);y.addScaledVector(v,.5*my);
            normal.addScaledVector(v,s*(k===0?across*.5:-across*.5));
         }
      }
      const vol=Math.max(1e-9,v.crossVectors(y,x).dot(normal));
      cells.push({quad,f,coeff,vol,x:vec(),y:vec(),d:vec(),first:m*3});
      }
    }
 }
 const net={s,carriers,points:points.flat(),cells,shift:new Float64Array(carriers.length*3),tmp:new Float64Array(18)};
 fineGrid(o,net);
 return net;
}
function update(net){
 net.shift.fill(0);
 for(const c of net.carriers)if(c.xf)c.xf.makeRotationFromQuaternion(c.station.frames[c.k]).setPosition(c.station[keys[c.k]]);
 for(const r of net.points){
    const {station:j,term,tmp,p,q,v}=r;
    for(let side=0;side<2;side++){
      const put=side===0?p:v;put.set(0,0,0);
      for(let k=0;k<3;k++){
         if(r.models[side][k+3]===0.)continue;
         put.add(tmp.copy(term[side][k]).applyQuaternion(j.frames[k])).addScaledVector(j[keys[k]],r.models[side][k+3]);
      }
    }
    r.mid.addVectors(p,v).multiplyScalar(.5);
    r.thick.subVectors(p,v);
 }
 for(const c of net.cells){
    if(c.offset){readFine(net,c);continue}
    const [a,b,d,e]=c.quad;
    c.x.addVectors(d.mid,e.mid).sub(a.mid).sub(b.mid).multiplyScalar(.5);
    c.y.subVectors(b.mid,a.mid).multiplyScalar(1.-c.f).addScaledVector(e.mid,c.f).addScaledVector(d.mid,-c.f);
    c.d.addVectors(a.thick,b.thick).multiplyScalar(1.-c.f).addScaledVector(d.thick,c.f).addScaledVector(e.thick,c.f).multiplyScalar(.5*net.s);
 }
}
function againstSkirt(o,net){
 const {origin,right,front}=o.shell;
 const {points,shift,carriers,s}=net;
 const tmp=vec(),dx=vec(),dv=vec(),axis=vec(),ax2=vec();
 const base=carriers[0].station;
 const arm=base.arm.getWorldPosition(vec()),elbow=base.elbow.getWorldPosition(vec()),hand=base.hand.getWorldPosition(vec());
 const upper=elbow.clone().sub(arm),lower=hand.clone().sub(elbow);
 const U=upper.lengthSq(),L=lower.lengthSq();
 const thumb=base.thumb?.getWorldPosition(vec()),pin=vec();
 function correct(q,dir,push){
   let norm=0;const w=q.models[0];
   for(let j=0;j<3;j++)norm+=carriers[q.first+j].free*w[j+3]*w[j+3];
   if(norm<.007)return;
   for(let j=0;j<3;j++){
     const k=3*(q.first+j),c=carriers[q.first+j].free;
     const scale=Math.min(.020,c*w[j+3]*push*.93/norm);
     shift[k]+=dir.x*scale;shift[k+1]+=dir.y*scale;shift[k+2]+=dir.z*scale;
   }
 }
 for(let n=0;n<points.length;n+=2){
    const q=points[n],ii=3*q.first,w=q.models[0];
    tmp.copy(q.p);
    for(let j=0;j<3;j++){
       if(!w[j+3])continue;
       dx.fromArray(shift,ii+j*3);tmp.addScaledVector(dx,w[j+3]);
    }
    if(q.first>0){
       axis.subVectors(tmp,arm);
       const u=T.MathUtils.clamp(axis.dot(upper)/U,0,1);
       axis.addScaledVector(upper,-u);
       ax2.subVectors(tmp,elbow);
       const v=T.MathUtils.clamp(ax2.dot(lower)/L,0,1);
       ax2.addScaledVector(lower,-v);
       const a=.032+.0065*(1-u)-axis.length(),b=.031-.003*v-ax2.length();
       if(a>0||b>0)correct(q,(a>b?axis:ax2).normalize(),Math.max(a,b));
       if(thumb&&q.first>=24&&q.models[0][1]<-.064){
          const radius=.0258-pin.subVectors(tmp,thumb).length();
          if(radius>0)correct(q,pin.normalize(),radius);
       }
    }
    tmp.sub(origin);
    if(tmp.y>.24||tmp.y<-.71||Math.abs(tmp.dot(right))>.401||Math.abs(tmp.dot(front))>.401)continue;
    const [d,u,v]=o.shell.measure(tmp,s);
    if(d<-.0155)continue;
    const pad=(d+.0155)*(1.-T.MathUtils.smoothstep(tmp.y,.162,.24));
    correct(q,dx.copy(right).multiplyScalar(u).addScaledVector(front,v),pad);
 }
}
function solve(o,net,passes,ratio){
 const {cells,carriers,shift,tmp}=net;
 const x=vec(),y=vec(),d=vec(),dx=vec(),dy=vec(),dd=vec();
 for(let it=0;it<passes;it++){
    let count=0;
    for(let idx=0;idx<cells.length;idx++){
       const cell=cells[it%2===0?idx:cells.length-1-idx];
       const {first,coeff:w}=cell;
       x.copy(cell.x);y.copy(cell.y);d.copy(cell.d);
       for(let q=0;q<6;q++){
          const i=3*(first+q),a=shift[i],b=shift[i+1],c=shift[i+2];
          x.x+=w[q]*a;x.y+=w[q]*b;x.z+=w[q]*c;
          y.x+=w[q+6]*a;y.y+=w[q+6]*b;y.z+=w[q+6]*c;
          d.x+=w[q+12]*a;d.y+=w[q+12]*b;d.z+=w[q+12]*c;
       }
       dd.crossVectors(y,x);
       const miss=ratio*cell.vol-dd.dot(d);
       if(miss<1.e-11)continue;
       dx.crossVectors(d,y);dy.crossVectors(x,d);
       let denom=1.e-18;
       for(let q=0;q<6;q++){
          const a=w[q],b=w[q+6],c=w[q+12],i=3*q;
          const u=dx.x*a+dy.x*b+dd.x*c,g=dx.y*a+dy.y*b+dd.y*c,h=dx.z*a+dy.z*b+dd.z*c;
          const free=carriers[first+q].free;
          denom+=free*(u*u+g*g+h*h);
          tmp[i]=u*free;tmp[i+1]=g*free;tmp[i+2]=h*free;
       }
       const step=Math.min(.76*miss/denom,.024/Math.sqrt(denom));
       for(let i=0;i<18;i++)shift[first*3+i]+=step*tmp[i];
       count++;
    }
    if(it%2===0||it===passes-1||!count)againstSkirt(o,net);
    if(!o.plain239&&!count&&it>0)break;
 }
 for(let i=0;i<carriers.length;i++){
    const k=carriers[i];
    x.fromArray(shift,i*3).clampLength(0,k.k===0?.043:.152);
    k.station[keys[k.k]].add(x);
 }
}
export function holdEnvelope(o){
 if(!o.sodeGrid)return;
 if(!o.cellMesh)o.cellMesh=[netFor(o,0),netFor(o,17)];
 for(const net of o.cellMesh){
   update(net);
   solve(o,net,o.tune?.[6]??14,o.tune?.[7]??.218);
   // If the last body contact or displacement limit reached a crease, recheck
   // the cells on the committed transforms. Refine only those frames.
   if(!o.tune){
     const axis=vec();
     update(net);
     const thin=net.cells.some(c=>axis.crossVectors(c.y,c.x).dot(c.d)<.027*c.vol);
     if(!o.plain239&&thin)solve(o,net,9,.118);
   }
 }
}
