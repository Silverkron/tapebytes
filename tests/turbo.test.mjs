import test from 'node:test';
import assert from 'node:assert/strict';
import {RATE} from '../src/assets/codec.js';
import {turboSlotSamples,turboWavChannels} from '../src/assets/turbo-modem.js';
import {encodeTurboSide,packTurboArchive,recoverTurboSides,turboSideBytes,turboVolumePlan,unpackTurboSides} from '../src/assets/turbo-archive.js';

function randomBytes(length){
 let seed=42;
 return Uint8Array.from({length},()=>{
  seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;
  return seed&255;
 });
}

function erase(wav,rate,start,count,lane){
 const slot=turboSlotSamples(rate),pcm=new Int16Array(wav,44);
 for(let i=RATE+start*slot;i<RATE+(start+count)*slot;i++){
  if(lane===undefined||lane===0)pcm[2*i]=0;
  if(lane===undefined||lane===1)pcm[2*i+1]=0;
 }
}

function fluctuate(wav){
 const input=turboWavChannels(wav),factor=.98;
 const output=input.map(channel=>new Float32Array(Math.floor(channel.length*factor)));
 let offset=0;
 for(let i=0;i<output[0].length;i++){
  const at=Math.floor(offset),part=offset-at,noise=.002*Math.sin(i*1.35);
  for(let lane=0;lane<2;lane++){
   const a=input[lane].get(at);
   output[lane][i]=.6*(a+(input[lane].get(at+1)-a)*part)+noise;
  }
  offset+=1/(factor*(1+.006*Math.sin(i/RATE*Math.PI*4)));
 }
 return output;
}

test('turbo planning fits 4 MB on a C60 at 6000 bit/s per channel',()=>{
 const plan=turboVolumePlan(4000000,1800,6000);
 assert.equal(plan.length,2);
 assert.ok(plan.every(side=>side.duration<=1800));
 assert.ok(turboSideBytes(1800,4800)*2<4000000);
 assert.throws(()=>turboVolumePlan(5000000,1800,6000),/E_TURBO_SIZE/);
});

test('both turbo rates restore two volumes out of order after dropouts and verify every file',async()=>{
 const raw=randomBytes(45000),text='lossless text '.repeat(400);
 const archive=await packTurboArchive([new File([raw],'seed.bin'),new File([text],'notes.txt')]);
 assert.equal(archive.metadata[0].method,'raw');
 assert.ok(['gzip','brotli'].includes(archive.metadata[1].method));
 for(const rate of [4800,6000]){
  const seconds=38,plan=turboVolumePlan(archive.bytes.length,seconds,rate);
  assert.equal(plan.length,2);
  const sides=[1,0].map((number,i)=>{
   const {wav,duration}=encodeTurboSide(archive,seconds,rate,number);
   assert.equal(duration,plan[number].duration);
   erase(wav,rate,1,2,i===0?0:undefined);
   const decoded=recoverTurboSides(turboWavChannels(wav));
   assert.ok(decoded[0].repaired>=2);
   return decoded[0];
  });
  assert.equal(await unpackTurboSides([sides[0]]),null);
  const [file,notes]=await unpackTurboSides(sides);
  assert.deepEqual(file.bytes,raw);
  assert.equal(new TextDecoder().decode(notes.bytes),text);
  await assert.rejects(unpackTurboSides([sides[0],{...sides[1],hash:'0'.repeat(64)}]),/E_ARCHIVE/);
 }
});

test('the per-channel pilot tracks speed and flutter in a warped stereo recording',async()=>{
 const bytes=randomBytes(16000),archive=await packTurboArchive([new File([bytes],'speed.bin')]);
 const {wav}=encodeTurboSide(archive,1800,6000,0);
 const [file]=await unpackTurboSides(recoverTurboSides(fluctuate(wav)));
 assert.deepEqual(file.bytes,bytes);
});

test('an unrecoverable volume reports missing blocks instead of returning files',async()=>{
 const archive=await packTurboArchive([new File([randomBytes(45000)],'loss.bin')]);
 const {wav}=encodeTurboSide(archive,1800,6000,0);
 erase(wav,6000,2,10);
 assert.throws(()=>recoverTurboSides(turboWavChannels(wav)),error=>error.message==='E_BLOCKS'&&error.details.received<error.details.total);
});

test('the worker prepares, generates, imports and verifies a turbo WAV through the application operations',async()=>{
 let result;globalThis.self={postMessage:message=>{if(!message.progress)result=message;}};
 try{
  await import('../src/assets/worker.js');
  const bytes=randomBytes(3500);
  await self.onmessage({data:{id:1,op:'turbo-prepare',files:[new File([bytes],'app.bin')],seconds:1800,rate:6000}});
  assert.equal(result.error,undefined);
  await self.onmessage({data:{id:2,op:'turbo-encode',archive:result.result.archive,seconds:1800,rate:6000,side:0}});
  assert.equal(result.error,undefined);
  await self.onmessage({data:{id:3,op:'turbo-read',file:new File([result.result.wav],'side-a.wav')}});
  assert.equal(result.result.turbo.length,1);
  await self.onmessage({data:{id:4,op:'turbo-unpack',sides:result.result.turbo}});
  assert.deepEqual(result.result[0].bytes,bytes);
 }finally{delete globalThis.self;}
});
