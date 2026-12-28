// Rebuild the localized figures with Node.js 22+, @resvg/resvg-js and ImageMagick 7.
// All numerical figures use the codec or derive the formula shown in the guide.
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {BLOCK_BYTES, BLOCK_FIXED, BLOCK_HEADER_BYTES, BLOCK_PREAMBLE, PROFILES, RATE, blockLocations, capacity, encodeWav, layout, pack} from '../src/assets/codec.js';
import {turboSideBytes} from '../src/assets/turbo-archive.js';
import {encodeTurboPcm, TURBO_BYTES} from '../src/assets/turbo-modem.js';

const {languages}=JSON.parse(fs.readFileSync(new URL('../site.config.json',import.meta.url),'utf8'));
const labels=JSON.parse(fs.readFileSync(new URL('./guide-figure-labels.json',import.meta.url),'utf8'));
const {Resvg}=createRequire(import.meta.url)('@resvg/resvg-js');
const directory=fileURLToPath(new URL('../src/assets/guide-figures/',import.meta.url));
const width=1000,height=560;
const color={background:'#101426',panel:'#191f34',grid:'#3d4665',ink:'#f3f5ff',muted:'#bbc1d9',cyan:'#6de5e7',violet:'#c0aaff',amber:'#f2c783',pink:'#f794ab'};
const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
const rect=(x,y,w,h,fill,stroke='none',radius=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" stroke="${stroke}"/>`;
const text=(x,y,label,{size=25,fill=color.ink,anchor='start',bold=false}={})=>
 `<text x="${x}" y="${y}" font-family="Arial" font-size="${size}" font-weight="${bold?'bold':'normal'}" fill="${fill}" text-anchor="${anchor}">${escape(label)}</text>`;
const line=(x,y,x2,y2,stroke=color.grid,thickness=2,dash='')=>
 `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${thickness}"${dash?` stroke-dasharray="${dash}"`:''}/>`;
const path=(points,stroke=color.cyan,thickness=4)=>
 `<polyline fill="none" stroke="${stroke}" stroke-width="${thickness}" stroke-linejoin="round" points="${points.map(([x,y])=>`${x.toFixed(2)},${y.toFixed(2)}`).join(' ')}"/>`;
const dot=(x,y,fill=color.cyan,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const arrow=(x,y,toX,toY)=>{
 const angle=Math.atan2(toY-y,toX-x),end=10;
 return line(x,y,toX,toY,color.violet,3)+path([
  [toX-end*Math.cos(angle-.5),toY-end*Math.sin(angle-.5)],[toX,toY],
  [toX-end*Math.cos(angle+.5),toY-end*Math.sin(angle+.5)],
 ],color.violet,3);
};
const title=(name,detail)=>text(47,65,name,{size:35,bold:true})+text(48,105,detail,{size:23,fill:color.muted});

function signal(wav){
 const view=new DataView(wav);
 return Int16Array.from({length:(wav.byteLength-44)/2},(_,i)=>view.getInt16(44+2*i,true));
}

const file=new File(['TapeBytes demo\n'],'tapebytes-demo.txt',{type:'text/plain'});
const archive=await pack([file]);
const demoOptions={profile:'fsk1200'};
const demo=encodeWav(archive.payload,undefined,undefined,demoOptions);
const demoAudio=signal(demo.wav);
const demoStart=blockLocations(archive.payload.length,0,demoOptions)[0].data;

function card(x,y,w,h,heading,detail,accent=color.cyan){
 return rect(x,y,w,h,color.panel,color.grid)+rect(x,y,5,h,accent,'none',1)+
  text(x+23,y+39,heading,{size:24,bold:true})+text(x+23,y+73,detail,{size:21,fill:color.muted});
}

function encoding(t,fmt){
 const headings=[t('Original file'),t('Archive'),t('Indexed block'),t('FSK modulator'),t('PCM samples'),t('WAV file')];
 const unit=t('bytes');
 const detail=[`${file.size} ${unit}`,`${archive.payload.length} ${unit}`,t('1 block · CRC32'),
  `${fmt(1200)} / ${fmt(2400)} Hz`,t('48 kHz · 16-bit'),`${fmt(demo.duration,3)} s · mono`];
 const columns=[47,362,677],rows=[177,338],cards=[];
 for(let i=0;i<6;i++)cards.push(card(columns[i<3?i:5-i],rows[i<3?0:1],276,114,headings[i],detail[i],i===5?color.amber:color.cyan));
 return title(t('From file bytes to WAV'),t('Actual path of the downloadable test WAV'))+
  cards.join('')+arrow(328,234,356,234)+arrow(643,234,671,234)+arrow(815,294,815,331)+
  arrow(671,395,643,395)+arrow(356,395,328,395)+
  text(48,509,t('Bytes become tones. WAV stores the values of the PCM samples.'),{size:23,fill:color.muted});
}

function pcm(t,fmt){
 const n=24,x=i=>100+i*35,y=value=>302-124*value/.55;
 const samples=Array.from(demoAudio.subarray(demoStart,demoStart+n),value=>value/32768);
 let plot=title(t('PCM samples at 48 kHz'),t('First 24 samples of the first data symbol in the test WAV'))+
  rect(47,139,906,333,color.panel);
 for(const value of [-.5,0,.5])plot+=line(100,y(value),920,y(value))+text(88,y(value)+8,fmt(value,value===0?0:1),{size:21,anchor:'end',fill:color.muted});
 plot+=path(samples.map((v,i)=>[x(i),y(v)]),color.violet,2);
 for(const [i,v] of samples.entries())plot+=line(x(i),y(0),x(i),y(v),color.cyan,2)+dot(x(i),y(v));
 for(const i of [0,5,10,15,20,23])plot+=text(x(i),442,i,{size:22,anchor:'middle'});
 return plot+text(47,516,t('Sample index · 20.83 µs between samples · normalized amplitude'),{size:23,fill:color.muted});
}

function decoding(t){
 const headings=[t('PCM capture'),t('Preamble'),t('Block header'),t('Read tones'),t('Block CRC'),t('Verify file')];
 const notes=[t('WAV or audio input'),t('Find the start'),t('Index, profile, CRC'),t('Timing and symbols'),t('Accept a valid copy'),t('Archive and SHA-256')];
 const columns=[47,362,677],rows=[171,331];
 let plot=title(t('How the decoder recovers files'),t('From audio capture to checks before download'));
 for(let i=0;i<6;i++)plot+=card(columns[i<3?i:5-i],rows[i<3?0:1],276,113,headings[i],notes[i],i>=4?color.amber:color.cyan);
 return plot+arrow(328,227,356,227)+arrow(643,227,671,227)+arrow(815,290,815,325)+
  arrow(671,387,643,387)+arrow(356,387,328,387)+
  text(47,505,t('A failed read can be retried or replaced by another recording of the block.'),{size:21,fill:color.muted});
}

function bars(name,detail,rows,{max,ticks,fmt,axis,colors=[color.cyan,color.violet],note}){
 const x0=235,w=590,lane=rows.length===4?66:109,first=rows.length===4?161:191;
 let plot=title(name,detail);
 for(const tick of ticks){
  const pos=x0+tick*w/max;
  plot+=line(pos,145,pos,first+(rows.length-1)*lane+58)+
   text(pos,first+(rows.length-1)*lane+94,fmt(tick, tick%1?1:0),{size:22,anchor:'middle',fill:color.muted});
 }
 for(const [{label,value},i] of rows.map((row,index)=>[row,index])){
  const y=first+i*lane,end=value*w/max;
  plot+=text(46,y+30,label,{size:23,bold:i===0})+rect(x0,y,end,44,colors[i%colors.length],'none',7)+
   text(x0+end+13,y+30,fmt(value,3),{size:23,bold:true});
 }
 return plot+text(48,508,axis,{size:23,bold:true})+
  text(48,540,note,{size:19,fill:color.muted});
}

function capacityFigure(t,fmt){
 const rows=[];
 for(const [tape,seconds] of [['C60',1800],['C90',2700]])for(const copies of [1,2]){
  const result=capacity([],seconds,0,{profile:'4fsk2400',stereoData:true,redundancy:copies});
  rows.push({label:`${tape} · ${copies} ${copies===1?t('copy'):t('copies')}`,value:(result.budget+result.overhead)/1e6});
 }
 return bars(t('Data capacity per cassette side'),
  t('4-FSK · 2,400 bit/s per channel · stereo data'),rows,{
   max:1.3,ticks:[0,.3,.6,.9,1.2],fmt,axis:t('Archive budget · MB per side'),
   note:t('1 MB = 1,000,000 bytes. Estimate without voice, before file metadata.')});
}

function fsk(t,fmt){
 const options={profile:'4fsk2400'};
 const tones=[1200,2400,3600,4800];
 const {wav}=encodeWav(Uint8Array.of(0x1b),undefined,undefined,options);
 const start=blockLocations(1,0,options)[0].data;
 const chunk=signal(wav).subarray(start,start+160),x=i=>85+5.25*i,y=v=>311-v/32768*208;
 let plot=title(t('Four tones, four symbols'),
  t('4-FSK 2,400 bit/s · example byte 0x1B'));
 for(let i=0;i<4;i++){
  const left=x(40*i);
  plot+=rect(left,154,210,270,i%2?color.background:color.panel,color.grid,0)+
   text(left+105,190,`${i.toString(2).padStart(2,'0')} · ${fmt(tones[i])} Hz`,{size:23,bold:true,anchor:'middle'});
 }
 plot+=line(x(0),y(0),x(160),y(0))+path(Array.from(chunk,(v,i)=>[x(i),y(v)]));
 for(let i=0;i<=4;i++)plot+=text(x(40*i),457,fmt(40*i*1000/RATE,i===0?0:2),{size:22,anchor:'middle',fill:color.muted});
 return plot+text(47,520,t('Time [ms] · waveform produced by the codec'),{size:23,bold:true});
}

function timing(t,fmt){
 const rate=1200,fraction=.0006,duration=BLOCK_BYTES*8/rate;
 const x=seconds=>120+seconds/duration*760,y=ms=>444-64*ms;
 let plot=title(t('How a 0.06% speed offset accumulates'),
  t('Calculated example · FSK 1,200 bit/s · 1 KiB'));
 for(let i=0;i<=4;i++)plot+=line(x(0),y(i),x(duration),y(i))+text(104,y(i)+8,i,{size:22,anchor:'end',fill:color.muted});
 for(const sec of [0,2,4,6,duration])plot+=line(x(sec),y(0),x(sec),y(4.5))+
  text(x(sec),480,fmt(sec,sec===duration?2:0),{size:22,anchor:'middle',fill:color.muted});
 const symbol=1000/rate,final=duration*fraction*1000;
 plot+=line(x(0),y(symbol),x(duration),y(symbol),color.amber,2,'10 8')+
  text(x(duration)-12,y(symbol)-9,t('1 symbol lasts 0.83 ms'),{size:22,fill:color.amber,anchor:'end'})+
  line(x(0),y(0),x(duration),y(final),color.cyan,5)+dot(x(duration),y(final),color.cyan,7)+
  text(x(duration)-14,y(final)-13,t('4.10 ms ≈ 5 symbols'),{anchor:'end',size:24,bold:true});
 return plot+text(47,520,t('Time in block [s] · vertical axis: accumulated offset [ms]'),{size:22,fill:color.muted});
}

function stereo(t,fmt){
 const bytes=2828,settings={profile:'fsk1200',stereoData:true,redundancy:2};
 const original=blockLocations(bytes,0,{...settings,stereoVersion:4}),crossed=blockLocations(bytes,0,settings);
 const originalStart=original[0].start,maximum=Math.max(...original.map(slot=>slot.end))-originalStart;
 const x=sample=>148+(sample-originalStart)/maximum*798;
 let plot=title(t('The stereo tail, before and after'),
  t('3 blocks · 2 copies · FSK 1,200 bit/s'));
 for(const {slots,y,label,length} of [
  {slots:original,y:203,label:'TVBLK004',length:layout(bytes,0,{...settings,stereoVersion:4}).duration},
  {slots:crossed,y:374,label:'TVBLK005',length:layout(bytes,0,settings).duration},
 ]){
  plot+=text(48,y-22,label,{size:24,bold:true})+text(945,y-22,`${fmt(length,2)} s`,{size:26,bold:true,anchor:'end'});
  for(let lane=0;lane<2;lane++){
   plot+=text(62,y+lane*52+30,t(lane?'R':'L'),{size:25,bold:true});
   plot+=rect(148,y+lane*52,798,41,color.panel,color.grid,5);
   for(const slot of slots.filter(s=>s.channel===lane)){
    const left=x(slot.start),span=x(slot.end)-left;
    plot+=rect(left,y+lane*52,span-3,41,[color.cyan,color.violet,color.amber][slot.index],'none',6)+
     text(left+span/2,y+lane*52+29,`${'ABC'[slot.index]}${slot.copy+1}`,{size:23,anchor:'middle',bold:true,fill:color.background});
   }
  }
 }
 return plot+text(48,530,t('L/R = channels. Totals include the opening tone and trailing padding.'),{size:22,fill:color.muted});
}

function redundancy(t){
 const titles=[t('Copy A₁'),t('Copy A₂'),t('Block A'),t('Received data'),t('Valid parity'),t('Restored group')];
 const notes=[t('CRC failed'),t('CRC passed'),t('One usable copy'),t('60 valid / 4 missing'),t('8 packets'),t('64 data packets')];
 let plot=title(t('Repeating and repairing data'),
  t('Two distinct ways to recover blocks'))+
  text(48,155,t('FSK · copies'),{size:26,bold:true})+
  text(48,333,t('DQPSK · Reed–Solomon example'),{size:26,bold:true});
 for(let i=0;i<6;i++){
  const colors=[color.pink,color.cyan,color.cyan,color.pink,color.amber,color.cyan];
  plot+=card([47,362,677][i%3],i<3?175:353,276,106,titles[i],notes[i],colors[i]);
 }
 return plot+arrow(644,228,671,228)+text(343,414,'+',{size:25,anchor:'middle',fill:color.violet,bold:true})+arrow(643,404,670,404)+
  text(48,522,t('Archive and file integrity checks come after block recovery.'),{size:22,fill:color.muted});
}

function dqpsk(t,fmt){
 // The turboSideBytes value includes the 40-byte volume header.
 const rows=[4800,6000].map(rate=>({label:`${fmt(rate)} bit/s`,value:(turboSideBytes(1800,rate)-40)/1e6}));
 return bars(t('DQPSK budget on one C60 side'),
  t('Two channels · per-channel profiles · 30 min per side'),rows,{
   max:2.4,ticks:[0,.5,1,1.5,2],fmt,axis:t('Packed MB per side'),
   note:t('Planner estimate after subtracting the volume header.')});
}

function blockAnatomy(t,fmt){
 const headerRate=PROFILES[0].rate;
 const dataRate=PROFILES.find(profile=>profile.id==='4fsk2400').rate;
 const fixed=BLOCK_FIXED/RATE,data=BLOCK_BYTES*8/dataRate;
 const x=48,w=904,split=x+w*fixed/(fixed+data);
 const seconds=value=>fmt(value,3)+' s';
 const stages=[
  [t('Gap'),fmt((fixed-(BLOCK_PREAMBLE+BLOCK_HEADER_BYTES*8)/headerRate)*1000)+' ms'],
  [t('Start pattern'),seconds(BLOCK_PREAMBLE/headerRate)],
  [t('Header'),seconds(BLOCK_HEADER_BYTES*8/headerRate)],
  [t('Block data'),fmt(BLOCK_BYTES)+t(' bytes')],
 ];
 let plot=title(t('What takes time in a block?'),
  t('Full block · one channel · 4-FSK at 2,400 bit/s'));
 plot+=rect(x,174,split-x-4,106,color.violet)+rect(split,174,x+w-split,106,color.cyan);
 plot+=text((x+split)/2,214,t('Before the data'),{size:24,anchor:'middle',fill:color.background,bold:true});
 plot+=text((x+split)/2,252,seconds(fixed),{size:25,anchor:'middle',fill:color.background});
 plot+=text((split+x+w)/2,214,t('Sending the data'),{size:24,anchor:'middle',fill:color.background,bold:true});
 plot+=text((split+x+w)/2,252,seconds(data),{size:25,anchor:'middle',fill:color.background});
 for(const [i,[name,value]] of stages.entries()){
  plot+=card(48+i*229,351,217,101,name,value,i===3?color.cyan:color.violet);
 }
 return plot+text(48,520,t('The bar is to scale. The first three cards explain the purple segment.'),{size:21,fill:color.muted});
}

const binaryOptions={profile:'fsk1200'};
const binaryDemo=encodeWav(Uint8Array.of(0x40),undefined,undefined,binaryOptions);
const binaryLocation=blockLocations(1,0,binaryOptions)[0];
const binaryProfile=PROFILES.find(profile=>profile.id===binaryOptions.profile);
const samplesPerBit=RATE/binaryProfile.rate;
const binarySamples=signal(binaryDemo.wav).subarray(binaryLocation.data,binaryLocation.data+samplesPerBit*3);

function binaryTones(t,fmt){
 const barWidth=288,start=68,center=340;
 const x=i=>start+i*barWidth/samplesPerBit;
 let plot=title(t('From 0, 1, 0 to three tones'),
  t('First three bits of a byte sent in binary FSK'));
 for(const [i,bit] of [0,1,0].entries()){
  const tone=binaryProfile.tones[bit];
  plot+=rect(x(i*samplesPerBit),148,barWidth,283,i%2?color.background:color.panel,color.grid,0);
  plot+=text(x((i+.5)*samplesPerBit),193,`${bit}  ·  ${fmt(tone)} Hz`,{size:29,anchor:'middle',bold:true});
 }
 plot+=line(start,center,start+barWidth*3,center)+path(Array.from(binarySamples,(value,i)=>[x(i),center-value/32768*142]));
 for(let i=0;i<4;i++)plot+=text(x(i*samplesPerBit),468,fmt(i*1000/binaryProfile.rate,i?2:0),{size:22,anchor:'middle',fill:color.muted});
 return plot+text(48,520,t('Time [ms] · waveform produced by the codec'),{size:22,bold:true});
}

function wavHeader(t,fmt){
 const header=new DataView(demo.wav);
 const offsets=[0,12,36,44];
 const values=[
  [t('Identifies the file'),'RIFF / WAVE'],
  [t('Describes the sound'),'fmt'],
  [t('Size of the samples'),'data'],
  [t('The samples'),fmt(header.getUint32(40,true))+t(' bytes')],
 ];
 let plot=title(t('Where does audio start in the sample WAV?'),
  t('Positions are counted from the start of the file, beginning at zero'));
 for(const [i,[name,value]] of values.entries()){
  const x=48+i*229;
  plot+=text(x+14,199,t('Byte')+' '+offsets[i],{size:22,fill:color.muted});
  plot+=rect(x,223,215,166,i===3?color.cyan:color.panel,color.grid);
  plot+=text(x+14,273,value,{size:26,bold:true,fill:i===3?color.background:color.ink});
  plot+=text(x+14,320,name,{size:21,fill:i===3?color.background:color.muted});
 }
 return plot+text(48,511,t('Layout of the TapeBytes WAV. Other files can have extra sections.'),{size:21,fill:color.muted});
}

function missingBlock(t){
 const rows=[
  [t('First copy'),[true,false,true]],
  [t('Second copy'),[true,true,false]],
  [t('Result'),[true,true,true]],
 ];
 let plot=title(t('Two copies, three distinct blocks'),
  t('Example with three positions in the archive'));
 for(const [row,[label,status]] of rows.entries()){
  const y=188+row*104;
  plot+=text(48,y+47,label,{size:26,bold:true});
  for(const [i,ok] of status.entries()){
   const x=295+i*216;
   const fill=row===2&&i===1?color.violet:ok?color.cyan:color.pink;
   plot+=rect(x,y,200,74,color.panel,fill);
   plot+=text(x+16,y+46,'ABC'[i],{size:30,bold:true,fill});
   plot+=text(x+58,y+46,t(ok?(row===2?'Recovered':'Valid'):'Unreadable'),{size:21,fill});
  }
 }
 return plot+text(48,518,t('B comes from the second copy. A and C were already valid in the first.'),{size:22,fill:color.muted});
}

function phaseShift(t){
 const x0=80,width=832,period=width/2;
 const traces=[
  [225,0,color.cyan,t('Before: starting phase')],
  [395,Math.PI/2,color.violet,t('After: 90° ahead')],
 ];
 let plot=title(t('What changes when the phase shifts?'),
  t('An example with one DQPSK tone'));
 for(const [y,phase,accent,label] of traces){
  plot+=rect(x0-10,y-49,width+20,139,color.panel,color.grid,10);
  plot+=text(x0+10,y-9,label,{size:23,bold:true});
  const center=y+42;
  plot+=line(x0,center,x0+width,center);
  plot+=path(Array.from({length:161},(_,i)=>[x0+i*width/160,center-30*Math.sin(i*Math.PI/40+phase)]),accent);
  const firstPeak=x0+(Math.PI/2-phase)*period/(2*Math.PI);
  plot+=dot(firstPeak,center-30,accent,6);
 }
 plot+=line(x0,138,x0,487,color.grid,2,'5 7');
 return plot+text(48,528,t('Both curves complete two cycles. The first peak moves.'),{size:22,fill:color.muted});
}

function packetStart(t,fmt){
 const block={group:0,index:0,count:1,bytes:new Uint8Array(TURBO_BYTES)};
 const volume={id:1,length:TURBO_BYTES,crc:0,number:0,total:1,parity:8,rate:6000};
 const {wav}=encodeTurboPcm([block],volume);
 const audio=new DataView(wav);
 const intervalSamples=RATE/150;
 const peaks=Array.from({length:22},(_,i)=>{
  let peak=0;
  for(let n=0;n<intervalSamples;n++){
   const frame=RATE+i*intervalSamples+n;
   peak=Math.max(peak,Math.abs(audio.getInt16(44+frame*4,true))/32768);
  }
  return peak;
 });
 const x=i=>64+40*i,y=402;
 let plot=title(t('How a DQPSK packet begins'),
  t('Signal peak per interval · generated codec output'));
 for(const [i,peak] of peaks.entries()){
  plot+=rect(x(i),y-peak*245,36,Math.max(3,peak*245),i<16?color.violet:color.cyan,'none',1);
 }
 plot+=line(x(16),190,x(16),434,color.grid,2,'5 6');
 plot+=text(x(6),220,t('Burst 1'),{size:22,anchor:'middle',bold:true});
 plot+=text(x(9.5),291,t('Gap'),{size:21,anchor:'middle',fill:color.muted});
 plot+=text(x(13),220,t('Burst 2'),{size:22,anchor:'middle',bold:true});
 plot+=text(x(19),220,t('Tones + pilot'),{size:22,anchor:'middle',bold:true,fill:color.cyan});
 for(const i of [0,4,8,12,16,20]){
  plot+=text(x(i),451,fmt(i*intervalSamples/RATE*1000,i?1:0),{size:20,anchor:'middle',fill:color.muted});
 }
 return plot+text(48,519,t('Time from start of packet [ms] · one channel'),{size:22,bold:true});
}

function stereoConnections(t){
 const rows=[
  [t('Record'),t('Computer / interface'),t('Tape deck'),'LINE OUT','LINE IN'],
  [t('Capture'),t('Tape deck'),t('Computer / interface'),'LINE OUT','LINE IN'],
 ];
 let plot=title(t('From computer to tape deck and back'),
  t('Stereo connection · two separate channels'));
 for(const [i,[step,from,to,out,input]] of rows.entries()){
  const y=160+175*i;
  plot+=text(48,y,step,{size:23,bold:true});
  plot+=card(48,y+17,275,109,from,out,color.violet);
  plot+=card(673,y+17,279,109,to,input,color.cyan);
  for(const [offset,label,accent] of [[48,t('L → L'),color.cyan],[98,t('R → R'),color.amber]]){
   plot+=line(330,y+offset,668,y+offset,accent,3);
   plot+=path([[656,y+offset-7],[668,y+offset],[656,y+offset+7]],accent,3);
   plot+=rect(454,y+offset-18,90,35,color.background,'none',2);
   plot+=text(499,y+offset+7,label,{size:21,anchor:'middle',bold:true,fill:accent});
  }
 }
 return plot+text(48,520,t('L = left, R = right. Each channel stays on its own track.'),{size:21,fill:color.muted});
}

function timingWindows(t){
 const start=74,slot=280,base=292;
 const correct=start+slot,late=correct+slot*.54,width=slot*.88;
 let plot=title(t('Shifting the reading window onto the right tone'),
  t('Slowed-down diagram · the tones themselves are unchanged'));
 for(const [i,bit] of [0,1,0].entries()){
  const x=start+i*slot;
  plot+=rect(x,166,slot,300,i%2?color.background:color.panel,color.grid,0);
  plot+=text(x+slot/2,210,String(bit),{size:25,anchor:'middle',bold:true});
  plot+=path(Array.from({length:81},(_,sample)=>[x+slot*sample/80,base+35*Math.sin(2*Math.PI*(bit+1)*sample/80)]));
 }
 plot+=rect(late,352,width,35,color.pink)+rect(correct+16,411,width,35,color.violet);
 plot+=text(late+width/2,377,t('Late reading'),{size:21,anchor:'middle',fill:color.background,bold:true});
 plot+=text(correct+16+width/2,436,t('Realigned reading'),{size:21,anchor:'middle',fill:color.background,bold:true});
 return plot+text(48,522,t('The pink window spans two tones. The purple window stays on the middle tone.'),{size:21,fill:color.muted});
}

function signalDamage(t){
 const bands=[
  [t('Original'),value=>value,color.cyan],
  [t('Clipping'),value=>Math.max(-.49,Math.min(.49,value)),color.pink],
  [t('Dropout'),(value,i)=>i>=62&&i<=85?0:value,color.amber],
 ];
 let plot=title(t('How does the signal shape change?'),
  t('Illustrative examples using the same tone'));
 for(const [i,[label,shape,accent]] of bands.entries()){
  const center=206+i*114;
  plot+=rect(288,center-47,664,94,color.panel,color.grid,8);
  plot+=text(48,center+8,label,{size:24,bold:true});
  plot+=line(302,center,935,center);
  plot+=path(Array.from({length:150},(_,n)=>[302+n*4.25,center-shape(Math.sin(n*2*Math.PI/30),n)*32]),accent);
 }
 return plot+text(48,518,t('Compare the flattened peaks with the stretch where the wave disappears.'),{size:22,fill:color.muted});
}

function reedSolomonResend(t){
 const x=310, step=210;
 let plot=title(t('The cost of “send it again”'),t('Voyager 2 at Uranus · hypothetical resend'));
 const rows=[
  {y:195,label:'First reception',segments:['Original signal']},
  {y:327,label:'If a resend is needed',segments:['Original signal','Request back','Signal repeated']},
 ];
 const colors=[color.cyan,color.violet,color.amber];
 for(const {y,label,segments} of rows){
  plot+=text(48,y+31,t(label),{size:24,bold:true});
  for(const [i,segment] of segments.entries()){
   const left=x+i*step;
   plot+=rect(left,y,step-7,83,colors[i],'none',8);
   plot+=text(left+(step-7)/2,y+31,t(segment),{size:20,anchor:'middle',bold:true,fill:color.background});
   plot+=text(left+(step-7)/2,y+64,'2 h 45 min',{size:20,anchor:'middle',fill:color.background});
  }
 }
 plot+=line(x+step,295,x+3*step-7,295,color.violet,3);
 plot+=text(x+2*step,280,t('5 h 30 min more'),{size:22,anchor:'middle',bold:true,fill:color.violet});
 return plot+text(48,521,t('The estimate counts only radio travel time.'),{size:22,fill:color.muted});
}

function reedSolomonLine(t){
 let plot=title(t('Two points are enough'),t('A straight-line example of data recovery'));
 const values=[1,3,5,7];
 for(const [panel,[left,heading]] of [[48,'Before a loss'],[515,'After both originals are lost']].entries()){
  const x=i=>left+66+101*i,y=value=>444-30*value;
  plot+=rect(left,145,437,348,color.panel,color.grid);
  plot+=text(left+18,178,t(heading),{size:24,bold:true});
  for(const [i,value] of values.entries()){
   plot+=line(x(i),y(0),x(i),y(7));
   plot+=line(x(0),y(value),x(3),y(value));
   plot+=text(x(0)-15,y(value)+7,value,{size:20,anchor:'end',fill:color.muted});
   plot+=text(x(i),y(0)+26,i,{size:20,anchor:'middle',fill:color.muted});
  }
  plot+=line(x(0),y(0),x(3)+18,y(0),color.muted)+line(x(0),y(0),x(0),y(7)-10,color.muted);
  plot+=line(x(0),y(values[0]),x(3),y(values[3]),color.violet,4,panel?'6 6':'');
  for(const [i,value] of values.entries()){
   const recovered=panel===1&&i<2;
   plot+=recovered
    ? dot(x(i),y(value),color.cyan,9)+dot(x(i),y(value),color.panel,5)
    : dot(x(i),y(value),i<2?color.cyan:color.amber,8);
  }
 }
 return plot+dot(63,529,color.cyan,7)+text(79,536,t('Original value'),{size:20})+
  dot(314,529,color.amber,7)+text(330,536,t('Repair value'),{size:20})+
  dot(572,529,color.cyan,8)+dot(572,529,color.background,4)+text(588,536,t('Recovered value'),{size:20});
}

function reedSolomonLoss(t){
 const colors=[color.cyan,color.cyan,color.amber,color.amber];
 const rows=[
  {label:'Sent',values:['1','3','5','7']},
  {label:'Two known gaps',values:['?','?','5','7']},
  {label:'One hidden error',values:['1','6','5','7']},
 ];
 let plot=title(t('Missing or changed?'),t('Same data, same repair values: 5 and 7'));
 for(const [rowIndex,row] of rows.entries()){
  const y=166+108*rowIndex;
  plot+=text(48,y+48,t(row.label),{size:25,bold:true});
  for(const [i,value] of row.values.entries()){
   const x=339+i*150,accent=value==='?'||value==='6'?color.pink:colors[i];
   plot+=rect(x,y,126,76,color.panel,accent,10);
   plot+=text(x+63,y+50,value,{size:34,bold:true,anchor:'middle',fill:accent});
  }
 }
 return plot+text(48,520,t('The reader must locate the changed value before correcting it.'),{size:22,fill:color.muted});
}

const figures={
 'encode-audio':encoding,'wav-pcm':pcm,'decode-audio':decoding,capacity:capacityFigure,fsk,timing,stereo,redundancy,dqpsk,
 'block-anatomy':blockAnatomy,'binary-tones':binaryTones,'wav-header':wavHeader,'missing-block':missingBlock,
 'phase-shift':phaseShift,'packet-start':packetStart,'stereo-connections':stereoConnections,
 'timing-windows':timingWindows,'signal-damage':signalDamage,
 'reed-solomon':reedSolomonLine,'reed-solomon-loss':reedSolomonLoss,'reed-solomon-resend':reedSolomonResend,
};
fs.mkdirSync(directory,{recursive:true});
for(const [id,render] of Object.entries(figures))for(const lang of languages){
 const t=english=>{
  const value=lang==='en'?english:labels[english]?.[lang];
  if(!value)throw Error('Missing figure label: '+lang+' / '+english);
  return value;
 };
 const fmt=(number,digits=0)=>new Intl.NumberFormat(lang==='en'?'en-US':lang,{minimumFractionDigits:digits,maximumFractionDigits:digits}).format(number);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${rect(0,0,width,height,color.background,'none',0)}${render(t,fmt)}</svg>`;
 const filename=`${directory}${id}-${lang}.webp`;
 const png=new Resvg(svg,{font:{defaultFontFamily:'Arial'}}).render().asPng();
 const convert=spawnSync('magick',['png:-','-strip','-define','webp:lossless=true',filename],{input:png,encoding:'utf8'});
 if(convert.error||convert.status!==0)throw Error(convert.error?.message||convert.stderr);
 console.log(filename);
}
