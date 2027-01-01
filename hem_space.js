// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// Convex supports of both clothed legs in the moving hip frame.
// Sparse probes follow the original skinned vertices and the divided hakama.
// Each angular support is computed on a continuous vertical interval.
import * as T from './vendor.js';
const V=()=>new T.Vector3();
export function legSpace(v){
 const data=v.scene.userData.hakamaBody;
 if(!data)return null;
 const samples=data.samples;let short=false,shortPanel,active=false;
 const bones=data.bones.map(({key,rest})=>({
    bone:v.humanoid.getRawBoneNode(key)||v.scene.getObjectByName(key),
    inv:new T.Matrix4().makeTranslation(-rest[0],-rest[1],-rest[2]),m:new T.Matrix4()
 }));
 const xyz=new Float32Array(3*samples.length),unit=V().set(1,1,1),mat=new T.Matrix4();
 const p=V(),q=V(),out=V();
 const axes=data.levels.map(([v,w,d,c],k)=>Array.from({length:20},(_,i)=>{
    const angle=i*Math.PI/10;
    const dir=V().set(Math.sin(angle)/w,0,Math.cos(angle)/d).normalize();
    // Depth of a pressed return, including the fabric thickness, interpolation error
    // and the signed offset of the lower, asymmetric cut from its suspension hoop.
    const pad=.0097+.025*v+.0066*Math.sin(v*Math.PI)+.012*v**3;
    return {dir,v,pad};
 }));
 return {
    axes,pose(origin,yaw){active=!!v.scene.userData.gait240;short=active&&(shortPanel??=v.scene.getObjectByName('Inari_Hakama_Skirt'))?.visible;
       mat.compose(origin,yaw,unit).invert();
       for(const item of bones)item.m.multiplyMatrices(mat,item.bone.matrixWorld).multiply(item.inv);
       let n=0;
       for(const row of samples){
          p.fromArray(row);out.set(0,0,0);
          for(let i=3;i<row.length;i+=2)out.addScaledVector(q.copy(p).applyMatrix4(bones[row[i]].m),row[i+1]);
          out.toArray(xyz,n);n+=3;
       }
    },
    min(axis,y,rest){
       const {x,z}=axis.dir,v=axis.v;
       let max=-1;
       for(let i=0;i<xyz.length;i+=3){
          const delta=y-xyz[i+1];
          if(delta>.59||delta<-.62)continue;
          const projection=x*xyz[i]+z*xyz[i+2];
          const slope=delta>0?.162+.17*v:.10+.13*v;
          const skirtDistance=short?Math.max(0,-.255-xyz[i+1]):0;
          const penalty=delta*slope+delta*delta*(delta>0?2.31:1.78)+48.*skirtDistance*skirtDistance;
          max=Math.max(max,projection-penalty);
       }
       return max+axis.pad-rest;
    }
 };
}
