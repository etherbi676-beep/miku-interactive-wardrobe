// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// Exact cell tangents at a fold. The chord across six quads can be positive
// while its very last triangle reverses under interpolated rotations.
// Each tangent is affine in six carrier positions, with an extra rotation term.
import * as T from './vendor.js';
const vec=()=>new T.Vector3();
const height=[0,.44,1];
export function fineGrid(o,net) {
 const grid=o.sodeGrid,fine=o.sodeFine;
 if(!fine)return;
 const {cells,carriers,s}=net;
 const steps=grid[0][0].length;
 const dx=vec(),dy=vec(),dd=vec(),corner=vec();
 for(let i=0;i<cells.length;i++){
    const c=cells[i],m=c.first/3,h=(i>>1)%steps;
    if(m<2)continue;
    const end=(i%2)===1;
    const j0=carriers[c.first].station,j1=carriers[c.first+3].station;
    const span=j1.x-j0.x;
    const coef=c.coeff;
    c.offset=new Float64Array(54);
    coef.fill(0);dx.setScalar(0);dy.setScalar(0);dd.setScalar(0);
    for(let layer=0;layer<2;layer++)for(let b=0;b<4;b++){
       const pos=(h+(b&1))%steps;
       const at=b>=2;
       const inner=at!==end;
       const row=inner?fine[m][+end][layer][pos]:grid[m+(+end)][layer][pos];
       const x=row[0]+(!inner&&end?span:0.),y=row[1],z=row[2];
       const f=[at?.25:-.25,(b%2)?.25:-.25,layer?-.25*s:.25*s];
       corner.set(s*x,y,z);
       dx.addScaledVector(corner,f[0]);dy.addScaledVector(corner,f[1]);dd.addScaledVector(corner,f[2]);
       for(let j=0;j<6;j++){
          const w=inner?row[3+j]:((j>=3)===end?row[3+(j%3)]:0.);
          if(w<1e-8)continue;
          const tx=s*(x-(j>=3?span:0)),ty=y+height[j%3]*(j>=3?j1.depth:j0.depth);
          for(let axis=0;axis<3;axis++){
             const loc=axis*6+j,p=loc*3,k=w*f[axis];
             coef[loc]+=k;
             c.offset[p]+=tx*k;c.offset[p+1]+=ty*k;c.offset[p+2]+=z*k;
          }
       }
    }
    c.vol=Math.max(1.e-10,corner.crossVectors(dy,dx).dot(dd));
 }
 for(const carrier of carriers)carrier.xf=new T.Matrix4();
}
function transform(out,net,cell,axis){
 const coefficients=cell.coeff,offsets=cell.offset,start=6*axis;
 let x=0,y=0,z=0;
 for(let j=0;j<6;j++){
   const i=start+j,p=i*3,k=coefficients[i];
   const a=offsets[p],b=offsets[p+1],c=offsets[p+2];
   if(!k&&!a&&!b&&!c)continue;
   const mat=net.carriers[cell.first+j].xf.elements;
   x+=a*mat[0]+b*mat[4]+c*mat[8]+k*mat[12];
   y+=a*mat[1]+b*mat[5]+c*mat[9]+k*mat[13];
   z+=a*mat[2]+b*mat[6]+c*mat[10]+k*mat[14];
 }
 out.set(x,y,z);
}
export function readFine(net,c){
 transform(c.x,net,c,0);transform(c.y,net,c,1);transform(c.d,net,c,2);
}
