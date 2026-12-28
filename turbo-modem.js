import {RATE,crc32} from './codec.js';

export const TURBO_BYTES=1024;
export const TURBO_RATES=[4800,6000];

const FFT_SIZE=256, PREFIX=64, SYMBOL=FFT_SIZE+PREFIX;
const PILOT_BIN=32, PILOT_PERIOD=FFT_SIZE/PILOT_BIN, PILOT_LEVEL=.18;
const PREFIX_SYMBOLS=16, HEADER_BYTES=32, BODY_BYTES=HEADER_BYTES+TURBO_BYTES;
const TURBO_MAGIC=0x31564254; // TBV1, little endian
const ROT_X=[1,0,0,-1], ROT_Y=[0,1,-1,0];
const TONES=Array.from({length:20},(_,i)=>i+6+(i>=18?1:0));

const cos=Float64Array.from({length:FFT_SIZE},(_,i)=>Math.cos(2*Math.PI*i/FFT_SIZE));
const sin=Float64Array.from({length:FFT_SIZE},(_,i)=>Math.sin(2*Math.PI*i/FFT_SIZE));
const reverse=Uint8Array.from({length:FFT_SIZE},(_,i)=>{
 let r=0;
 for(let bit=0;bit<8;bit++){r=(r<<1)|(i&1);i>>=1;}
 return r;
});

function fft(real,imag,inverse=false){
 for(let i=0;i<FFT_SIZE;i++){
  const j=reverse[i];
  if(j<=i)continue;
  const r=real[i],q=imag[i];real[i]=real[j];imag[i]=imag[j];real[j]=r;imag[j]=q;
 }
 for(let width=2;width<=FFT_SIZE;width*=2){
  const half=width/2,stride=FFT_SIZE/width;
  for(let base=0;base<FFT_SIZE;base+=width){
   for(let j=0;j<half;j++){
    const a=base+j,b=a+half,c=cos[j*stride],s=sin[j*stride]*(inverse?1:-1);
    const r=real[b]*c-imag[b]*s,q=real[b]*s+imag[b]*c;
    real[b]=real[a]-r;imag[b]=imag[a]-q;real[a]+=r;imag[a]+=q;
   }
  }
 }
}

export function turboSlotSamples(rate=6000){
 if(!TURBO_RATES.includes(rate))throw Error('E_PROFILE');
 return (PREFIX_SYMBOLS+1+Math.ceil(BODY_BYTES/(rate/1200)))*SYMBOL;
}

function frameBytes(block,volume){
 const bytes=new Uint8Array(BODY_BYTES),view=new DataView(bytes.buffer);
 const rateIndex=TURBO_RATES.indexOf(volume.rate);
 view.setUint32(0,TURBO_MAGIC,true);view.setUint32(4,volume.id,true);
 view.setUint32(8,volume.length,true);view.setUint32(12,volume.crc,true);
 view.setUint16(16,block.group,true);view.setUint8(18,block.index);
 view.setUint8(19,block.count);view.setUint8(20,volume.number);view.setUint8(21,volume.total);
 view.setUint8(22,volume.parity);view.setUint8(23,rateIndex);
 view.setUint32(24,crc32(block.bytes),true);
 view.setUint32(28,crc32(bytes.subarray(0,28)),true);
 bytes.set(block.bytes,HEADER_BYTES);
 return bytes;
}

function encodePacket(bytes,rate,output,offset,lane){
 const real=new Float64Array(FFT_SIZE),imag=new Float64Array(FFT_SIZE);
 const tones=rate/300,perSymbol=tones/4;
 const phasesX=new Float64Array(tones).fill(1),phasesY=new Float64Array(tones);
 // Two pilot pulses with a gap provide a repeatable acquisition marker.
 for(const pulse of [4,11])for(let i=0;i<4*SYMBOL;i++){
  output[(offset+pulse*SYMBOL+i)*2+lane]=Math.round(32767*.6*sin[(i*PILOT_BIN)%FFT_SIZE]);
 }
 for(let at=-perSymbol;at<bytes.length;at+=perSymbol){
  real.fill(0);imag.fill(0);
  imag[PILOT_BIN]=-PILOT_LEVEL/2;imag[FFT_SIZE-PILOT_BIN]=PILOT_LEVEL/2;
  for(let tone=0;tone<tones;tone++){
   if(at>=0){
    const value=((bytes[at+(tone>>2)]||0)>>(2*(tone&3)))&3;
    const x=phasesX[tone],y=phasesY[tone],c=ROT_X[value],s=ROT_Y[value];
    phasesX[tone]=x*c-y*s;phasesY[tone]=x*s+y*c;
   }else{
    // Known phases avoid a high peak when all carriers start together.
    const phase=tone*tone%FFT_SIZE;
    phasesX[tone]=cos[phase];phasesY[tone]=sin[phase];
   }
   const bin=TONES[tone],gain=.017;
   real[bin]=real[FFT_SIZE-bin]=phasesX[tone]*gain;
   imag[bin]=phasesY[tone]*gain;imag[FFT_SIZE-bin]=-imag[bin];
  }
  fft(real,imag,true);
  const position=offset+(PREFIX_SYMBOLS+1+at/perSymbol)*SYMBOL;
  for(let i=0;i<SYMBOL;i++)output[(position+i)*2+lane]=Math.round(real[(i+FFT_SIZE-PREFIX)%FFT_SIZE]*32767);
 }
}

export function encodeTurboPcm(blocks,volume,progress=()=>{}){
 const slot=turboSlotSamples(volume.rate),lead=RATE,tail=RATE*.75;
 const samples=lead+Math.ceil(blocks.length/2)*slot+tail;
 const wav=new ArrayBuffer(44+samples*4),view=new DataView(wav);
 for(const [offset,name] of [[0,'RIFF'],[8,'WAVE'],[12,'fmt '],[36,'data']]){
  for(let i=0;i<4;i++)view.setUint8(offset+i,name.charCodeAt(i));
 }
 view.setUint32(4,wav.byteLength-8,true);
 view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,2,true);
 view.setUint32(24,RATE,true);view.setUint32(28,RATE*4,true);
 view.setUint16(32,4,true);view.setUint16(34,16,true);view.setUint32(40,samples*4,true);
 const pcm=new Int16Array(wav,44);
 for(let i=0;i<blocks.length;i++){
  encodePacket(frameBytes(blocks[i],volume),volume.rate,pcm,lead+Math.floor(i/2)*slot,i%2);
  if(i%16===0)progress(i/blocks.length);
 }
 progress(1);
 return {wav,duration:samples/RATE};
}

export function turboWavChannels(buffer){
 const view=new DataView(buffer);
 if(view.byteLength<44||view.getUint32(0)!==0x52494646||view.getUint32(8)!==0x57415645)return null;
 let stereoPcm=false;
 for(let at=12;at+8<=view.byteLength;){
  const id=view.getUint32(at),length=view.getUint32(at+4,true),start=at+8;
  if(start+length>view.byteLength)return null;
  if(id===0x666d7420&&length>=16){
   stereoPcm=view.getUint16(start,true)===1&&view.getUint16(start+2,true)===2&&
    view.getUint32(start+4,true)===RATE&&view.getUint16(start+12,true)===4&&view.getUint16(start+14,true)===16;
  }
  if(id===0x64617461&&stereoPcm){
   const pcm=new Int16Array(buffer,start,Math.floor(length/2));
   return [0,1].map(lane=>({length:Math.floor(pcm.length/2),get:i=>(pcm[2*i+lane]||0)/32768}));
  }
  at=start+length+(length%2);
 }
 return null;
}

function sampleView(channel){
 return ArrayBuffer.isView(channel)?{length:channel.length,get:i=>channel[i]||0}:channel;
}

function windowPower(get,start,length){
 let power=0;
 for(let i=0;i<length;i++){const x=get(start+i);power+=x*x;}
 return power/length;
}

// Estimate a dominant pilot from the rising zero crossings and check its purity.
function markerTone(get,start){
 let first=-1,last=-1,cycles=0,power=0,previous=get(start);
 for(let i=1;i<=128;i++){
  const x=get(start+i);power+=x*x;
  if(previous<=0&&x>0){
   const at=i-1-previous/(x-previous);
   if(first<0)first=at;
   last=at;cycles++;
  }
  previous=x;
 }
 if(power<.013||cycles<14||cycles>19||last<=first)return null;
 const period=(last-first)/(cycles-1),scale=period/PILOT_PERIOD;
 if(scale<.92||scale>1.08)return null;
 const angle=2*Math.PI/period,co=Math.cos(angle),si=Math.sin(angle);
 let real=1,imag=0,r=0,q=0;
 for(let i=1;i<=128;i++){
  const x=get(start+i);r+=x*real;q+=x*imag;
  const next=real*co-imag*si;imag=real*si+imag*co;real=next;
 }
 return 2*(r*r+q*q)/(128*power)>.76?{scale,power:power/128}:null;
}

function findTurboMarker(channel,from,to){
 const {get,length}=channel;
 for(let i=Math.max(0,Math.floor(from));i<Math.min(length-4000,to);i+=160){
  const first=markerTone(get,i);
  if(!first)continue;
  const {scale,power}=first;
  const second=markerTone(get,Math.round(i+7*SYMBOL*scale));
  if(!second||Math.abs(second.scale-scale)>.025)continue;
  if(windowPower(get,Math.round(i+4*SYMBOL*scale),96)>.20*power)continue;
  // Find the end of the second pulse without depending on absolute level.
  let edge=Math.round(i+8*SYMBOL*scale);
  const limit=Math.round(i+12*SYMBOL*scale);
  while(edge<limit&&windowPower(get,edge,16)>.45*second.power)edge+=4;
  if(edge>=limit||windowPower(get,edge+24,48)>.20*second.power)continue;
  return {start:edge+8+SYMBOL*second.scale,scale:second.scale,at:i};
 }
 return null;
}

function decodePacket(channel,marker,rate){
 const tones=rate/300,perSymbol=tones/4,result=new Uint8Array(BODY_BYTES);
 const real=new Float64Array(FFT_SIZE),imag=new Float64Array(FFT_SIZE);
 const previousX=new Float64Array(tones),previousY=new Float64Array(tones);
 const {get,length}=channel;
 const symbols=Math.ceil(BODY_BYTES/perSymbol);
 let start=marker.start,step=SYMBOL*marker.scale,pilotPhase=0,header;
 for(let frame=0;frame<=symbols;frame++){
  const scale=step/SYMBOL;
  if(start+step>length+12)return null;
  for(let i=0;i<FFT_SIZE;i++){
   const t=start+(PREFIX/2+i)*scale,index=Math.floor(t),part=t-index;
   const a=get(index);real[i]=a+(get(index+1)-a)*part;imag[i]=0;
  }
  fft(real,imag);
  const phase=Math.atan2(imag[PILOT_BIN],real[PILOT_BIN]);
  if(frame===0)pilotPhase=phase;
  else if(Math.hypot(real[PILOT_BIN],imag[PILOT_BIN])>2){
   const delta=phase-pilotPhase;
   const error=Math.atan2(Math.sin(delta),Math.cos(delta))*PILOT_PERIOD/(2*Math.PI);
   start-=error*.80;
   step=Math.max(.92*SYMBOL,Math.min(1.08*SYMBOL,step-error*.09));
  }
  for(let tone=0;tone<tones;tone++){
   const bin=TONES[tone],x=real[bin],y=imag[bin];
   if(frame){
    const r=x*previousX[tone]+y*previousY[tone],q=y*previousX[tone]-x*previousY[tone];
    const value=Math.abs(r)>=Math.abs(q)?(r>=0?0:3):(q>=0?1:2);
    const byte=(frame-1)*perSymbol+(tone>>2);
    if(byte<result.length)result[byte]|=value<<(2*(tone&3));
   }
   previousX[tone]=x;previousY[tone]=y;
  }
  if(!header&&frame*perSymbol>=HEADER_BYTES){
   const view=new DataView(result.buffer);
   if(view.getUint32(0,true)!==TURBO_MAGIC||view.getUint8(23)!==TURBO_RATES.indexOf(rate)||
     crc32(result.subarray(0,28))!==view.getUint32(28,true))return null;
   header={id:view.getUint32(4,true),length:view.getUint32(8,true),crc:view.getUint32(12,true),
    group:view.getUint16(16,true),index:view.getUint8(18),count:view.getUint8(19),number:view.getUint8(20),
    total:view.getUint8(21),parity:view.getUint8(22),checksum:view.getUint32(24,true)};
  }
  start+=step;
 }
 const bytes=result.subarray(HEADER_BYTES);
 return {...header,bytes:crc32(bytes)===header.checksum?bytes:null,next:start,speed:(1/marker.scale-1)*100};
}

export function* readTurboPackets(samples){
 const channel=sampleView(samples);
 let at=0,rate;
 while(at<channel.length){
  const marker=findTurboMarker(channel,at,rate?channel.length:Math.min(channel.length,60*RATE));
  if(!marker)return;
  at=marker.at+160;
  const rates=rate?[rate,...TURBO_RATES.filter(r=>r!==rate)]:TURBO_RATES;
  for(const candidate of rates){
   const packet=decodePacket(channel,marker,candidate);
   if(!packet)continue;
   rate=candidate;at=Math.max(at,packet.next-3*SYMBOL);
   yield {...packet,rate,offset:marker.at};
   break;
  }
 }
}
