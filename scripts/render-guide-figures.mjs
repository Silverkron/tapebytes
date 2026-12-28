// Rebuild the localized figures with Node.js 22+, @resvg/resvg-js and ImageMagick 7.
// All numerical figures use the codec or derive the formula shown in the guide.
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {BLOCK_BYTES, RATE, blockLocations, capacity, encodeWav, layout, pack} from '../src/assets/codec.js';
import {turboSideBytes} from '../src/assets/turbo-archive.js';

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

function encoding(it,fmt){
 const headings=it?['File originale','Archivio','Blocco numerato','Modulatore FSK','Campioni PCM','File WAV']:
  ['Original file','Archive','Indexed block','FSK modulator','PCM samples','WAV file'];
 const unit=it?'byte':'bytes';
 const detail=[`${file.size} ${unit}`,`${archive.payload.length} ${unit}`,it?'1 blocco · CRC32':'1 block · CRC32',
  `${fmt(1200)} / ${fmt(2400)} Hz`,it?'48 kHz · 16 bit':'48 kHz · 16-bit',`${fmt(demo.duration,3)} s · mono`];
 const columns=[47,362,677],rows=[177,338],cards=[];
 for(let i=0;i<6;i++)cards.push(card(columns[i<3?i:5-i],rows[i<3?0:1],276,114,headings[i],detail[i],i===5?color.amber:color.cyan));
 return title(it?'Dal file al WAV':'From file bytes to WAV',it?'Percorso reale del WAV di prova scaricabile':'Actual path of the downloadable test WAV')+
  cards.join('')+arrow(328,234,356,234)+arrow(643,234,671,234)+arrow(815,294,815,331)+
  arrow(671,395,643,395)+arrow(356,395,328,395)+
  text(48,509,it?'I byte diventano toni. Il WAV conserva i valori dei campioni PCM.':'Bytes become tones. WAV stores the values of the PCM samples.',{size:23,fill:color.muted});
}

function pcm(it,fmt){
 const n=24,x=i=>100+i*35,y=value=>302-124*value/.55;
 const samples=Array.from(demoAudio.subarray(demoStart,demoStart+n),value=>value/32768);
 let plot=title(it?'Campioni PCM a 48 kHz':'PCM samples at 48 kHz',it?'Primi 24 campioni del primo simbolo dati del WAV di prova':'First 24 samples of the first data symbol in the test WAV')+
  rect(47,139,906,333,color.panel);
 for(const value of [-.5,0,.5])plot+=line(100,y(value),920,y(value))+text(88,y(value)+8,fmt(value,value===0?0:1),{size:21,anchor:'end',fill:color.muted});
 plot+=path(samples.map((v,i)=>[x(i),y(v)]),color.violet,2);
 for(const [i,v] of samples.entries())plot+=line(x(i),y(0),x(i),y(v),color.cyan,2)+dot(x(i),y(v));
 for(const i of [0,5,10,15,20,23])plot+=text(x(i),442,i,{size:22,anchor:'middle'});
 return plot+text(47,516,it?'Indice campione · 20,83 µs fra campioni · ampiezza normalizzata':'Sample index · 20.83 µs between samples · normalized amplitude',{size:23,fill:color.muted});
}

function decoding(it){
 const headings=it?['Cattura PCM','Preambolo','Intestazione','Leggi i toni','CRC del blocco','Verifica file']:
  ['PCM capture','Preamble','Block header','Read tones','Block CRC','Verify file'];
 const notes=it?['WAV o ingresso audio','Trova l’inizio','Indice, profilo, CRC','Timing e simboli','Accetta copia valida','Archivio e SHA-256']:
  ['WAV or audio input','Find the start','Index, profile, CRC','Timing and symbols','Accept a valid copy','Archive and SHA-256'];
 const columns=[47,362,677],rows=[171,331];
 let plot=title(it?'Come il decoder torna ai file':'How the decoder recovers files',it?'Dalla cattura ai controlli prima del download':'From audio capture to checks before download');
 for(let i=0;i<6;i++)plot+=card(columns[i<3?i:5-i],rows[i<3?0:1],276,113,headings[i],notes[i],i>=4?color.amber:color.cyan);
 return plot+arrow(328,227,356,227)+arrow(643,227,671,227)+arrow(815,290,815,325)+
  arrow(671,387,643,387)+arrow(356,387,328,387)+
  text(47,505,it?'Un tentativo fallito può lasciare spazio a una rilettura o a un’altra copia.':'A failed read can be retried or replaced by another recording of the block.',{size:21,fill:color.muted});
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

function capacityFigure(it,fmt){
 const rows=[];
 for(const [tape,seconds] of [['C60',1800],['C90',2700]])for(const copies of [1,2]){
  const result=capacity([],seconds,0,{profile:'4fsk2400',stereoData:true,redundancy:copies});
  rows.push({label:it?`${tape} · ${copies} ${copies===1?'copia':'copie'}`:`${tape} · ${copies} ${copies===1?'copy':'copies'}`,value:(result.budget+result.overhead)/1e6});
 }
 return bars(it?'Capacità sul lato della cassetta':'Data capacity per cassette side',
  it?'4-FSK · 2.400 bit/s per canale · stereo dati':'4-FSK · 2,400 bit/s per channel · stereo data',rows,{
   max:1.3,ticks:[0,.3,.6,.9,1.2],fmt,axis:it?'Dati d’archivio · MB per lato':'Archive budget · MB per side',
   note:it?'1 MB = 1.000.000 byte. Stima a voce disattivata, prima dei metadati dei file.':'1 MB = 1,000,000 bytes. Estimate without voice, before file metadata.'});
}

function fsk(it,fmt){
 const options={profile:'4fsk2400'};
 const tones=[1200,2400,3600,4800];
 const {wav}=encodeWav(Uint8Array.of(0x1b),undefined,undefined,options);
 const start=blockLocations(1,0,options)[0].data;
 const chunk=signal(wav).subarray(start,start+160),x=i=>85+5.25*i,y=v=>311-v/32768*208;
 let plot=title(it?'Quattro toni, quattro simboli':'Four tones, four symbols',
  it?'4-FSK 2.400 bit/s · byte di esempio 0x1B':'4-FSK 2,400 bit/s · example byte 0x1B');
 for(let i=0;i<4;i++){
  const left=x(40*i);
  plot+=rect(left,154,210,270,i%2?color.background:color.panel,color.grid,0)+
   text(left+105,190,`${i.toString(2).padStart(2,'0')} · ${fmt(tones[i])} Hz`,{size:23,bold:true,anchor:'middle'});
 }
 plot+=line(x(0),y(0),x(160),y(0))+path(Array.from(chunk,(v,i)=>[x(i),y(v)]));
 for(let i=0;i<=4;i++)plot+=text(x(40*i),457,fmt(40*i*1000/RATE,i===0?0:2),{size:22,anchor:'middle',fill:color.muted});
 return plot+text(47,520,it?'Tempo [ms] · forma d’onda prodotta dal codec':'Time [ms] · waveform produced by the codec',{size:23,bold:true});
}

function timing(it,fmt){
 const rate=1200,fraction=.0006,duration=BLOCK_BYTES*8/rate;
 const x=seconds=>120+seconds/duration*760,y=ms=>444-64*ms;
 let plot=title(it?'Come si accumula uno scarto dello 0,06%':'How a 0.06% speed offset accumulates',
  it?'Esempio calcolato · FSK 1.200 bit/s · 1 KiB':'Calculated example · FSK 1,200 bit/s · 1 KiB');
 for(let i=0;i<=4;i++)plot+=line(x(0),y(i),x(duration),y(i))+text(104,y(i)+8,i,{size:22,anchor:'end',fill:color.muted});
 for(const sec of [0,2,4,6,duration])plot+=line(x(sec),y(0),x(sec),y(4.5))+
  text(x(sec),480,fmt(sec,sec===duration?2:0),{size:22,anchor:'middle',fill:color.muted});
 const symbol=1000/rate,final=duration*fraction*1000;
 plot+=line(x(0),y(symbol),x(duration),y(symbol),color.amber,2,'10 8')+
  text(x(duration)-12,y(symbol)-9,it?'Durata di 1 simbolo: 0,83 ms':'1 symbol lasts 0.83 ms',{size:22,fill:color.amber,anchor:'end'})+
  line(x(0),y(0),x(duration),y(final),color.cyan,5)+dot(x(duration),y(final),color.cyan,7)+
  text(x(duration)-14,y(final)-13,it?'4,10 ms ≈ 5 simboli':'4.10 ms ≈ 5 symbols',{anchor:'end',size:24,bold:true});
 return plot+text(47,520,it?'Tempo nel blocco [s] · asse verticale: scarto accumulato [ms]':'Time in block [s] · vertical axis: accumulated offset [ms]',{size:22,fill:color.muted});
}

function stereo(it,fmt){
 const bytes=2828,settings={profile:'fsk1200',stereoData:true,redundancy:2};
 const original=blockLocations(bytes,0,{...settings,stereoVersion:4}),crossed=blockLocations(bytes,0,settings);
 const originalStart=original[0].start,maximum=Math.max(...original.map(slot=>slot.end))-originalStart;
 const x=sample=>148+(sample-originalStart)/maximum*798;
 let plot=title(it?'La coda stereo, prima e dopo':'The stereo tail, before and after',
  it?'3 blocchi · 2 copie · FSK 1.200 bit/s':'3 blocks · 2 copies · FSK 1,200 bit/s');
 for(const {slots,y,label,length} of [
  {slots:original,y:203,label:'TVBLK004',length:layout(bytes,0,{...settings,stereoVersion:4}).duration},
  {slots:crossed,y:374,label:'TVBLK005',length:layout(bytes,0,settings).duration},
 ]){
  plot+=text(48,y-22,label,{size:24,bold:true})+text(945,y-22,`${fmt(length,2)} s`,{size:26,bold:true,anchor:'end'});
  for(let lane=0;lane<2;lane++){
   plot+=text(62,y+lane*52+30,lane?(it?'D':'R'):(it?'S':'L'),{size:25,bold:true});
   plot+=rect(148,y+lane*52,798,41,color.panel,color.grid,5);
   for(const slot of slots.filter(s=>s.channel===lane)){
    const left=x(slot.start),span=x(slot.end)-left;
    plot+=rect(left,y+lane*52,span-3,41,[color.cyan,color.violet,color.amber][slot.index],'none',6)+
     text(left+span/2,y+lane*52+29,`${'ABC'[slot.index]}${slot.copy+1}`,{size:23,anchor:'middle',bold:true,fill:color.background});
   }
  }
 }
 return plot+text(48,530,it?'S/D = canali. I totali includono tono iniziale e coda.':'L/R = channels. Totals include the opening tone and trailing padding.',{size:22,fill:color.muted});
}

function redundancy(it){
 const titles=it?['Copia A₁','Copia A₂','Blocco A','Dati ricevuti','Parità valida','Gruppo riparato']:['Copy A₁','Copy A₂','Block A','Received data','Valid parity','Restored group'];
 const notes=it?['CRC fallito','CRC valido','Una copia utile','60 validi / 4 mancanti','8 pacchetti','64 pacchetti dati']:
  ['CRC failed','CRC passed','One usable copy','60 valid / 4 missing','8 packets','64 data packets'];
 let plot=title(it?'Ripetizione e riparazione':'Repeating and repairing data',
  it?'Due meccanismi distinti per ritrovare i blocchi':'Two distinct ways to recover blocks')+
  text(48,155,it?'FSK · copie':'FSK · copies',{size:26,bold:true})+
  text(48,333,it?'DQPSK · esempio Reed–Solomon':'DQPSK · Reed–Solomon example',{size:26,bold:true});
 for(let i=0;i<6;i++){
  const colors=[color.pink,color.cyan,color.cyan,color.pink,color.amber,color.cyan];
  plot+=card([47,362,677][i%3],i<3?175:353,276,106,titles[i],notes[i],colors[i]);
 }
 return plot+arrow(644,228,671,228)+text(343,414,'+',{size:25,anchor:'middle',fill:color.violet,bold:true})+arrow(643,404,670,404)+
  text(48,522,it?'Le verifiche di archivio e file si fanno dopo il recupero dei blocchi.':'Archive and file integrity checks come after block recovery.',{size:22,fill:color.muted});
}

function dqpsk(it,fmt){
 // The turboSideBytes value includes the 40-byte volume header.
 const rows=[4800,6000].map(rate=>({label:`${fmt(rate)} bit/s`,value:(turboSideBytes(1800,rate)-40)/1e6}));
 return bars(it?'Capacità DQPSK su un lato C60':'DQPSK budget on one C60 side',
  it?'Due canali · profili per canale · 30 min per lato':'Two channels · per-channel profiles · 30 min per side',rows,{
   max:2.4,ticks:[0,.5,1,1.5,2],fmt,axis:it?'MB impacchettati per lato':'Packed MB per side',
   note:it?'Stima del pianificatore, al netto dell’intestazione del volume.':'Planner estimate after subtracting the volume header.'});
}

const figures={'encode-audio':encoding,'wav-pcm':pcm,'decode-audio':decoding,capacity:capacityFigure,fsk,timing,stereo,redundancy,dqpsk};
fs.mkdirSync(directory,{recursive:true});
for(const [id,render] of Object.entries(figures))for(const lang of ['en','it']){
 const fmt=(number,digits=0)=>new Intl.NumberFormat(lang==='it'?'it-IT':'en-US',{minimumFractionDigits:digits,maximumFractionDigits:digits}).format(number);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${rect(0,0,width,height,color.background,'none',0)}${render(lang==='it',fmt)}</svg>`;
 const filename=`${directory}${id}-${lang}.webp`;
 const png=new Resvg(svg,{font:{defaultFontFamily:'Arial'}}).render().asPng();
 const convert=spawnSync('magick',['png:-','-strip','-define','webp:lossless=true',filename],{input:png,encoding:'utf8'});
 if(convert.error||convert.status!==0)throw Error(convert.error?.message||convert.stderr);
 console.log(filename);
}
