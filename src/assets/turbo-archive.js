import {RATE,crc32,sha} from './codec.js';
import {TURBO_BYTES,encodeTurboPcm,readTurboPackets,turboSlotSamples} from './turbo-modem.js';

const DATA_SHARDS=64, PARITY_SHARDS=8, INTERLEAVE_DEPTH=4;
const VOLUME_HEADER=40, MAX_ORIGINAL=64*1024*1024;
const MAX_VOLUME=4*1024*1024;
const archiveEncoder=new TextEncoder(),archiveDecoder=new TextDecoder();
const exponent=new Uint8Array(512),logarithm=new Uint8Array(256);
for(let i=0,x=1;i<255;i++){
 exponent[i]=x;logarithm[x]=i;
 x<<=1;
 if(x&256)x^=0x11d;
}
for(let i=255;i<512;i++)exponent[i]=exponent[i-255];

function multiply(a,b){return a&&b?exponent[logarithm[a]+logarithm[b]]:0;}
function inverse(a){return exponent[255-logarithm[a]];}
// A systematic Cauchy matrix lets any 64 of the 72 shards reconstruct a full group.
function coefficient(row,column){return inverse((DATA_SHARDS+row)^column);}

function addScaled(target,source,scale){
 for(let i=0;i<source.length;i++)target[i]^=multiply(scale,source[i]);
}

function erasureGroups(bytes){
 const total=Math.ceil(bytes.length/TURBO_BYTES),groups=[];
 for(let base=0;base<total;base+=DATA_SHARDS){
  const count=Math.min(DATA_SHARDS,total-base),group=groups.length,shards=[];
  for(let index=0;index<count;index++){
   const shard=new Uint8Array(TURBO_BYTES),offset=(base+index)*TURBO_BYTES;
   shard.set(bytes.subarray(offset,offset+TURBO_BYTES));
   shards.push({group,index,count,bytes:shard});
  }
  for(let index=0;index<PARITY_SHARDS;index++){
   const shard=new Uint8Array(TURBO_BYTES);
   for(let column=0;column<count;column++)addScaled(shard,shards[column].bytes,coefficient(index,column));
   shards.push({group,index:index+count,count,bytes:shard});
  }
  groups.push(shards);
 }
 const interleaved=[];
 for(let start=0;start<groups.length;start+=INTERLEAVE_DEPTH){
  const window=groups.slice(start,start+INTERLEAVE_DEPTH);
  for(let i=0;i<window[0].length;i++)for(let j=0;j<window.length;j++){
   const block=window[(i+j)%window.length][i];
   if(block)interleaved.push(block);
  }
 }
 return interleaved;
}

function repairGroup(shards,count){
 const lost=[];
 for(let i=0;i<count;i++)if(!shards.has(i))lost.push(i);
 if(!lost.length)return 0;
 const repairs=[...shards.keys()].filter(index=>index>=count).slice(0,lost.length);
 if(repairs.length<lost.length)return null;

 const matrix=repairs.map(index=>Uint8Array.from(lost,i=>coefficient(index-count,i)));
 const right=repairs.map(index=>{
  const result=shards.get(index).slice();
  for(let column=0;column<count;column++){
   const shard=shards.get(column);
   if(shard)addScaled(result,shard,coefficient(index-count,column));
  }
  return result;
 });
 for(let i=0;i<lost.length;i++){
  const pivot=matrix.findIndex((row,index)=>index>=i&&row[i]);
  if(pivot<0)return null;
  [matrix[i],matrix[pivot]]=[matrix[pivot],matrix[i]];
  [right[i],right[pivot]]=[right[pivot],right[i]];
  const scale=inverse(matrix[i][i]);
  for(let j=i;j<lost.length;j++)matrix[i][j]=multiply(matrix[i][j],scale);
  for(let j=0;j<TURBO_BYTES;j++)right[i][j]=multiply(right[i][j],scale);
  for(let j=0;j<lost.length;j++){
   if(j===i||!matrix[j][i])continue;
   const factor=matrix[j][i];
   addScaled(matrix[j],matrix[i],factor);
   addScaled(right[j],right[i],factor);
  }
 }
 for(let i=0;i<lost.length;i++)shards.set(lost[i],right[i]);
 return lost.length;
}

export function turboSideBytes(seconds,rate){
 const slots=Math.max(0,Math.floor((seconds-1.75)*RATE/turboSlotSamples(rate)))*2;
 const group=DATA_SHARDS+PARITY_SHARDS;
 return Math.min(MAX_VOLUME,(Math.floor(slots/group)*DATA_SHARDS+Math.max(0,slots%group-PARITY_SHARDS))*TURBO_BYTES);
}

export function turboVolumePlan(size,seconds,rate){
 if(!Number.isSafeInteger(size)||size<=0||size>MAX_ORIGINAL*2)throw Error('E_LIMIT');
 const side=turboSideBytes(seconds,rate)-VOLUME_HEADER;
 if(side<1||size>2*side)throw Error('E_TURBO_SIZE');
 const volumes=Math.ceil(size/side),chunk=Math.ceil(size/volumes);
 return Array.from({length:volumes},(_,i)=>{
  const length=Math.min(chunk,size-i*chunk),blocks=Math.ceil((length+VOLUME_HEADER)/TURBO_BYTES);
  const frames=blocks+Math.ceil(blocks/DATA_SHARDS)*PARITY_SHARDS;
  return {offset:i*chunk,length,duration:1.75+Math.ceil(frames/2)*turboSlotSamples(rate)/RATE};
 });
}

function archiveStreamSupport(method){
 try{new CompressionStream(method);new DecompressionStream(method);return true;}
 catch{return false;}
}

async function archiveTransform(bytes,method,decompress=false,limit=bytes.length){
 const stream=new Blob([bytes]).stream().pipeThrough(decompress?new DecompressionStream(method):new CompressionStream(method));
 const reader=stream.getReader(),chunks=[];
 let length=0;
 try{
  for(;;){
   const {value,done}=await reader.read();
   if(done)break;
   length+=value.byteLength;
   if(length>limit){await reader.cancel();return null;}
   chunks.push(value);
  }
 }finally{reader.releaseLock();}
 const output=new Uint8Array(length);
 let at=0;
 for(const chunk of chunks){output.set(chunk,at);at+=chunk.length;}
 return output;
}

export async function packTurboArchive(files){
 if(!files.length||files.reduce((n,f)=>n+f.size,0)>MAX_ORIGINAL)throw Error('E_LIMIT');
 const methods=['gzip','brotli'].filter(archiveStreamSupport);
 const metadata=[],parts=[];
 for(const file of files){
  const input=new Uint8Array(await file.arrayBuffer());
  let candidate=input,method='raw';
  for(const name of methods){
   const compressed=await archiveTransform(input,name,false,candidate.length);
   if(compressed){
    const storedSize=(length,format)=>length+String(length).length+format.length;
    if(storedSize(compressed.length,name)<storedSize(candidate.length,method)){candidate=compressed;method=name;}
   }
  }
  metadata.push({name:file.webkitRelativePath||file.name,type:file.type||'application/octet-stream',
   size:input.length,stored:candidate.length,method,sha256:await sha(input)});
  parts.push(candidate);
 }
 const manifest=archiveEncoder.encode(JSON.stringify(metadata));
 const bytes=new Uint8Array(4+manifest.length+parts.reduce((sum,part)=>sum+part.length,0));
 new DataView(bytes.buffer).setUint32(0,manifest.length,true);
 bytes.set(manifest,4);
 let at=4+manifest.length;
 for(const part of parts){bytes.set(part,at);at+=part.length;}
 return {bytes,metadata,hash:await sha(bytes)};
}

async function unpackTurboArchive(bytes){
 if(bytes.length<4)throw Error('E_ARCHIVE');
 const length=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength).getUint32(0,true);
 if(length>bytes.length-4)throw Error('E_ARCHIVE');
 const manifest=JSON.parse(archiveDecoder.decode(bytes.subarray(4,4+length)));
 if(!Array.isArray(manifest)||!manifest.length)throw Error('E_ARCHIVE');
 let at=4+length,original=0;
 const files=[];
 for(const entry of manifest){
  if(!entry||typeof entry.name!=='string'||typeof entry.type!=='string'||
   !Number.isSafeInteger(entry.stored)||entry.stored<0||entry.stored>bytes.length-at||
   !Number.isSafeInteger(entry.size)||entry.size<0||
   !['raw','gzip','brotli'].includes(entry.method)||typeof entry.sha256!=='string')throw Error('E_META');
  original+=entry.size;
  if(original>MAX_ORIGINAL)throw Error('E_LIMIT');
  const stored=bytes.subarray(at,at+entry.stored);
  let file=stored;
  if(entry.method!=='raw'){
   try{new DecompressionStream(entry.method);}catch{throw Error('E_TURBO_COMPRESSION');}
   file=await archiveTransform(stored,entry.method,true,entry.size);
  }
  if(!file||file.length!==entry.size||await sha(file)!==entry.sha256)throw Error('E_SHA');
  files.push({name:entry.name,type:entry.type,size:entry.size,sha256:entry.sha256,bytes:file});
  at+=entry.stored;
 }
 if(at!==bytes.length)throw Error('E_ARCHIVE');
 return files;
}

function hex(bytes){return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');}

export function encodeTurboSide(archive,seconds,rate,number,progress){
 const plan=turboVolumePlan(archive.bytes.length,seconds,rate),side=plan[number];
 if(!side)throw Error('E_TURBO_SIZE');
 const payload=new Uint8Array(VOLUME_HEADER+side.length),view=new DataView(payload.buffer);
 const digest=Uint8Array.from(archive.hash.match(/../g),part=>parseInt(part,16));
 payload.set(digest);
 view.setUint32(32,archive.bytes.length,true);
 view.setUint32(36,side.offset,true);
 payload.set(archive.bytes.subarray(side.offset,side.offset+side.length),VOLUME_HEADER);
 return encodeTurboPcm(erasureGroups(payload),{id:view.getUint32(0,true),length:payload.length,crc:crc32(payload),
  number,total:plan.length,parity:PARITY_SHARDS,rate},progress);
}

export function recoverTurboSides(channels,progress=()=>{}){
 const volumes=new Map();
 let completed=0,expected=0;
 for(const channel of channels){
  for(const block of readTurboPackets(channel)){
   const {id,length,crc,group,index,count,number,total,parity}=block;
   if(!length||length<VOLUME_HEADER||length>MAX_VOLUME||number>=total||total<1||total>2||parity!==PARITY_SHARDS)continue;
   const blocks=Math.ceil(length/TURBO_BYTES);
   const expectedCount=Math.min(DATA_SHARDS,blocks-group*DATA_SHARDS);
   if(expectedCount<=0||count!==expectedCount||index>=count+parity)continue;
   const key=[id,length,crc,number,total].join('/');
   let volume=volumes.get(key);
   if(!volume){
    volume={id,length,crc,number,total,groups:new Map(),blocks,rate:block.rate,speed:block.speed};
    volumes.set(key,volume);expected+=blocks;
   }
   if(!block.bytes)continue;
   let shards=volume.groups.get(group);
   if(!shards){shards=new Map();volume.groups.set(group,shards);}
   if(!shards.has(index)&&index<count)completed++;
   shards.set(index,block.bytes);
   if((completed&63)===0)progress(Math.min(1,completed/expected));
  }
 }
 if(!volumes.size)return [];
 const sides=[];let best;
 for(const volume of volumes.values()){
  const {id,length,crc,number,total,groups,blocks,rate,speed}=volume;
  const bytes=new Uint8Array(blocks*TURBO_BYTES);
  let repaired=0,received=0;
  for(let base=0;base<blocks;base+=DATA_SHARDS){
   const count=Math.min(DATA_SHARDS,blocks-base),shards=groups.get(base/DATA_SHARDS);
   if(!shards)continue;
   const restored=repairGroup(shards,count);
   repaired+=restored??0;
   for(const [index,data] of shards){
    if(index>=count)continue;
    received++;bytes.set(data,(base+index)*TURBO_BYTES);
   }
  }
  if(!best||received>best.received)best={received,total:blocks};
  if(received!==blocks||crc32(bytes.subarray(0,length))!==crc)continue;
  const view=new DataView(bytes.buffer),archiveLength=view.getUint32(32,true),offset=view.getUint32(36,true);
  if(id!==view.getUint32(0,true)||archiveLength>MAX_ORIGINAL*2||offset+length-VOLUME_HEADER>archiveLength)continue;
  sides.push({hash:hex(bytes.subarray(0,32)),archiveLength,offset,number,total,rate,repaired,speed,
   bytes:bytes.subarray(VOLUME_HEADER,length)});
 }
 if(!sides.length)throw Object.assign(Error('E_BLOCKS'),{details:best});
 return sides;
}

export async function unpackTurboSides(sides){
 if(!sides.length)throw Error('E_SIGNAL');
 const {hash,archiveLength,total}=sides[0];
 const sorted=[...new Map(sides.map(side=>[side.number,side])).values()].sort((a,b)=>a.number-b.number);
 if(sorted.some(side=>side.hash!==hash||side.archiveLength!==archiveLength||side.total!==total))throw Error('E_ARCHIVE');
 if(sorted.length<total)return null;
 const archive=new Uint8Array(archiveLength);
 let at=0;
 for(let i=0;i<sorted.length;i++){
  const side=sorted[i];
  if(side.number!==i||side.offset!==at||at+side.bytes.length>archiveLength)throw Error('E_ARCHIVE');
  archive.set(side.bytes,at);at+=side.bytes.length;
 }
 if(at!==archiveLength||await sha(archive)!==hash)throw Error('E_SHA');
 return unpackTurboArchive(archive);
}
