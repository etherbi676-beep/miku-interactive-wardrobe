// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// ETHER · Wardrobe runtime. File layout and attribute decoding are documented in README.md.
const types={u1:Uint8Array,u2:Uint16Array,u4:Uint32Array,i1:Int8Array,i2:Int16Array,f4:Float32Array};
export async function unpackRoom(bytes) {
  const n=new DataView(bytes).getUint32(0,true);
  const [blocks,manifest]=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,4,n)));
  const cached=new Map();
  function raw(key) {
    const [at,len]=blocks[key];
    return new Uint8Array(bytes,4+n+at,len);
  }
  function decode(idx){
    if(cached.has(idx))return cached.get(idx);
    const [at,len,type,op,w,count,scale]=blocks[idx],src=raw(idx);
    if(op===0)return src;
    const full=count*w,buffer=new types[type](full);
    if(op===6){
      // Full-detail positions, UVs, normals, skin weights and morphs.
      // Add signed deltas modulo 2^32 on the original IEEE-754 bit patterns.
      if(len!==4*full||buffer.BYTES_PER_ELEMENT!==4)throw Error('Invalid attribute size');
      const bits=new Uint32Array(buffer.buffer);
      for(let c=0,i=0;c<w;c++){
        let previous=0;
        for(let j=c;j<full;j+=w,i++){
          previous=(previous+(src[i]|src[i+full]<<8|src[i+full*2]<<16|src[i+full*3]<<24))>>>0;
          bits[j]=previous;
        }
      }
    }else if(op===3){
      let prev=0,p=0;
      for(let j=0;j<full;j++){
        let val=src[p++],z=val&127,bits=7;
        while(val&128){if(bits>28||p>=src.length)throw Error('Invalid triangle data');val=src[p++];z|=(val&127)<<bits;bits+=7}
        prev+=(z>>>1)^-(z&1);buffer[j]=prev;
      }
    }else{
      const two=op===2,sgn=(type==='f4')&&op!==5;
      let p=0;
      for(let k=0;k<w;k++){
        let acc=0;
        for(let j=k;j<full;j+=w){
          let q=src[p];if(two)q|=src[p+full]<<8;p++;
          acc=(acc+q)&(two?65535:255);
          if(sgn)buffer[j]=(two?acc<<16>>16:acc<<24>>24)/scale;
          else buffer[j]=acc/scale;
        }
      }
    }
    const array=new Uint8Array(buffer.buffer);
    if (op!==6) cached.set(idx,array);
    return array
  }
  function materialize(item){
    if(!item||typeof item!=='object')return item;
    if(Array.isArray(item.pack)&&item.pack.length===3){
      const [idx,n,parts]=item.pack,head=raw(idx),result=new Uint8Array(head.length+n);
      if(head.length)result.set(head);
      for(const [offset,k] of parts)result.set(decode(k),offset+head.length);
      return result.buffer;
    }
    if(typeof item.blob==='number')return decode(item.blob).slice().buffer;
    for(const key of Object.keys(item))item[key]=materialize(item[key]);
    return item
  }
  const root=materialize(manifest);
  cached.clear();return root
}

function fail(error){
  const msg=document.getElementById('progress');
  if(msg)msg.textContent='资源未能载入。请检查网络或换用支持 WebGL 2 的浏览器。';
  const retry=document.getElementById('retryRoom');
  if(retry){retry.hidden=false;retry.onclick=()=>location.reload()}
  document.querySelector('#loading .loader')?.setAttribute('hidden','');
  console.error(error?.message||error);
}
export async function openRoom(files){
 try{
  const status=document.getElementById('progress'),bar=document.getElementById('progressLine');
  const sizes=Object.values(files),total=sizes.reduce((s,n)=>s+n,0);
  const progress={}, data={},queue=Object.keys(files);
  // Overlap network transfers but keep at most one decompressed package in flight.
  // The meshes cost much more in memory than their transfer size.
  let decoding=Promise.resolve(),lastUpdate=-1;
  function inflate(source) {
   const current=decoding.then(async()=>{
    const body=new Blob([source]).stream().pipeThrough(new DecompressionStream('gzip'));
    return unpackRoom(await new Response(body).arrayBuffer());
   });
   decoding=current.then(()=>{},()=>{});
   return current;
  }
  function display(name,bytes){
   progress[name]=bytes;let sum=Object.values(progress).reduce((a,n)=>a+n,0),pct=Math.floor(sum/total*100);
   const step=Math.floor(sum/100000);
   if(step===lastUpdate&&pct<100)return;
   lastUpdate=step;
   if(bar)bar.style.width=pct+'%';
   if(status)status.textContent=pct>=100?'正在整理衣装和动作…':'载入中 '+pct+'%　'+(sum/1e6).toFixed(1)+' / '+(total/1e6).toFixed(1)+' MB';
  }
  async function next(){
   while(queue.length){
    const key=queue.shift();
    display(key,0);
    let error=null;
    for(let attempt=0;attempt<3;attempt++){
     try{
      const file=await fetch('./'+key+'.bin',{cache:attempt?'reload':'default'});
      if(!file.ok)throw Error('Missing '+key+' ('+file.status+')');
      const source=new Uint8Array(files[key]),rd=file.body.getReader();let offset=0;
      for(;;){
        const r=await rd.read();if(r.done)break;
        source.set(r.value,offset);offset+=r.value.byteLength;display(key,offset)
      }
      if(offset!==files[key])throw Error('Incomplete '+key);
      const result=await inflate(source);
      Object.assign(data,result);error=null;break
     }catch(e){error=e;if(attempt<2)await new Promise(r=>setTimeout(r,700*(attempt+1)))}
    }
    if(error)throw error
   }
  }
  const slots=navigator.connection?.saveData ? 2 : 5;
  await Promise.all(Array.from({length:Math.min(queue.length,slots)},()=>next()));
  const {main,Twin,Bob,looks,moves,onion,cfg,garment,...rest}=data;
  garment['config.json']=cfg;
  return {main,moves,onion,flow:{garment,...rest,ume:{Twin,Bob}}};
 }catch(e){fail(e);throw e}
}
export async function photo(data){
 const url=URL.createObjectURL(new Blob([data],{type:textureMime(data)}));
 try{const im=new Image();im.src=url;await im.decode();return im}finally{URL.revokeObjectURL(url)}
}



// Concatenated gzip archives are split into bounded HTTP transfers.
// Each archive is expanded and consumed before the next is decoded.
const release={
 "packs": [
  [
   "main",
   111619310
  ],
  [
   "wardrobe",
   102170282
  ],
  [
   "looks",
   20507036
  ],
  [
   "Twin",
   31651607
  ],
  [
   "Bob",
   23454935
  ],
  [
   "extras",
   6334530
  ]
 ],
 "files": [
  [
   "hd-01.bin",
   21124122,
   "78541b1b190177c3d433624445abda2f12a2d922b66f7d542d537c6ba0e311f0"
  ],
  [
   "hd-02.bin",
   21124122,
   "658c0fc35acb4f28b600037bfd33ebc2297c157212f7568aafeca008de7f1f31"
  ],
  [
   "hd-03.bin",
   21124122,
   "cf3684496a19d8aff6e48b4fe353ac0b9687f4747dbb9e74925e79066efd137e"
  ],
  [
   "hd-04.bin",
   21124122,
   "9c553d9949ab3bed2b9ba045eb89b47e5761aa872d8a99a69cd51e5aecb7a84c"
  ],
  [
   "hd-05.bin",
   21124122,
   "3c1e144ea4414ac35b17c63d74c9045248c515c17126a8bb0c40839aee0c7d7e"
  ],
  [
   "hd-06.bin",
   21124122,
   "a26e1b6d9882849cbf57a583513ef49653ec1d0af24dc25c92d004fe32a2c990"
  ],
  [
   "hd-07.bin",
   21124122,
   "2a065cb5b2a6b504c608c55f38e5d384e70ee62f3d23351dd736e255cde57d88"
  ],
  [
   "hd-08.bin",
   21124122,
   "7f7fd72edfbe841587e42ba74fae8bd8882cf45bf7fd0e75f2a555a21e5f1ee1"
  ],
  [
   "hd-09.bin",
   21124122,
   "d8b191e42765ee15e16ed9565502ca865ab10232f711e64c7447e4ab8b9e6333"
  ],
  [
   "hd-10.bin",
   21124122,
   "b377b6adee638f6fa030e7ff2a582c802fdf5b86f394bc5d40468bdb97ffbcd6"
  ],
  [
   "hd-11.bin",
   21124122,
   "f7478088d651b3cb6cc87cca2de46f34bbea4110db6a24e1c535d76a4e8a14cc"
  ],
  [
   "hd-12.bin",
   21124122,
   "65da00864e443b2a3c62f73ff8c93580aba28468130990dad497dd5f8bed53b2"
  ],
  [
   "hd-13.bin",
   21124122,
   "a9bb51166307bdae7d4241d7f497ee362e3b1b89017b4a959517b68f566ecfb1"
  ],
  [
   "hd-14.bin",
   21124114,
   "313c7ed064f39f239174d93fc9d2e99195fdbf792558515aee1af9972888eca1"
  ]
 ],
 "actionSize": 2553861
};
export function textureMime(data) {
 const b=data instanceof ArrayBuffer ? new Uint8Array(data,0,Math.min(4,data.byteLength)) : data;
 if(b[0]===137&&b[1]===80)return 'image/png';
 if(b[0]===255&&b[1]===216)return 'image/jpeg';
 return 'image/webp';
}
async function fetchVerified([name,bytes,digest],progress){
 let last;
 for(let attempt=0;attempt<3;attempt++){
  const controller=new AbortController();
  let timer;
  function watch(){clearTimeout(timer);timer=setTimeout(()=>controller.abort(),120000)}
  try{
   watch();
   const response=await fetch('./'+name,{cache:attempt?'reload':'default',signal:controller.signal});
   if(!response.ok)throw Error(name+' '+response.status);
   const arr=new Uint8Array(bytes),stream=response.body.getReader();
   let pos=0;
   while(true){
    const {value,done}=await stream.read();
    if(done)break;
    watch();arr.set(value,pos);pos+=value.byteLength;progress(name,pos,false);
   }
   if(pos!==bytes)throw Error('File length '+name);
   if(digest&&globalThis.crypto?.subtle){
    const hash=await crypto.subtle.digest('SHA-256',arr);
    if(Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')!==digest)throw Error('File integrity '+name);
   }
   return arr;
  }catch(e){
   controller.abort();last=e;
   progress(name,0,true);
   if(attempt<2)await new Promise(resolve=>setTimeout(resolve,1000*(attempt+1)));
  }finally{clearTimeout(timer)}
 }
 throw last;
}
export async function openOriginal(){
 const bar=document.getElementById('progressLine'),status=document.getElementById('progress');
 const files=release.files.concat([['actions.bin',release.actionSize,null]]);
 const total=files.reduce((sum,row)=>sum+row[1],0),received=new Map();
 let loaded=0,last=-1;
 function progress(name,n,retry){
  loaded+=n-(received.get(name)||0);received.set(name,n);
  const now=Math.trunc(loaded/100000);
  if(!retry&&last===now)return;
  last=now;
  const pct=100*loaded/total;
  if(bar)bar.style.width=pct.toFixed(2)+'%';
  if(status)status.textContent=retry?'网络波动，正在重试当前分段…':pct>=100?'正在装配高清模型…':'高清 '+pct.toFixed(1)+'%　'+(loaded/1e6).toFixed(1)+' / '+(total/1e6).toFixed(1)+' MB';
 }
 const data={},pending=[];
 let launched=0;
 function pump(){
  while(launched<files.length&&pending.length<4){
   const task=fetchVerified(files[launched++],progress);
   // Reject when the consumer reaches a failed chunk, even when an earlier
   // chunk happens to still be downloading.
   task.catch(()=>{});pending.push(task);
  }
 }
 try{
  const bounds=release.packs.concat([['actions',release.actionSize]]);
  let block=null,position=0;
  pump();
  for(const [key,bytes] of bounds){
   let missing=bytes;
   const pieces=[];
   while(missing>0){
    if(!block||position===block.length){
     block=await pending.shift();position=0;pump();
    }
    const n=Math.min(missing,block.length-position);
    pieces.push(block.subarray(position,position+n));
    missing-=n;position+=n;
   }
   const buffer=new Blob(pieces);
   pieces.length=0;
   const compressed=buffer.stream().pipeThrough(new DecompressionStream('gzip'));
   const part=await unpackRoom(await new Response(compressed).arrayBuffer());
   Object.assign(data,part);
   await new Promise(resolve=>setTimeout(resolve,0));
  }
  if(pending.length||loaded!==total||position!==block.length)throw Error('Incomplete HD data');
  const {main,Twin,Bob,moves,onion,cfg,garment,...rest}=data;
  garment['config.json']=cfg;
  return {main,moves,onion,flow:{garment,...rest,ume:{Twin,Bob}}};
 }catch(error){
  fail(error);
  if(status)status.textContent='高清资源载入中断。可重试，或切换至流畅模式。';
  throw error;
 }
}
