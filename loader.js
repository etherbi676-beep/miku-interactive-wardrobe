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
    if(op===3){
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
    cached.set(idx,array);return array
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
 const url=URL.createObjectURL(new Blob([data],{type:'image/webp'}));
 try{const im=new Image();im.src=url;await im.decode();return im}finally{URL.revokeObjectURL(url)}
}

