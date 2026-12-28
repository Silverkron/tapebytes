import {channelWav} from './reference.js';
import {RATE,pack,sha,wav,PROFILES,capacity} from './codec.js';
const $=id=>document.getElementById(id),offline=window.TAPEVAULT_OFFLINE;
let config=JSON.parse($('page-data').textContent);
const S={files:[],generated:null,studioWav:null,recovered:null,decodedOffset:0,benchRows:[],hardware:null,captured:null,capturedURL:null,fileURLs:[],operation:null,lastStage:null,playing:null,capture:null,monitor:null,listen:false,audio:null,gain:null,analyser:null,volume:100,output:'',input:'',voice:true,side:30,profile:'fsk300',redundancy:1,stereo:true,decodeStereo:true,decodeModeManual:false,decodeReferenceManual:false,reference:true,referenceDecode:true,decodedProfile:null,decodedDetails:null,autoSpeed:true,autoStop:true,autoStopSeconds:1,devices:[]};
const turbo={rate:6000,prepared:null,sides:[],status:''};
let id=0,messageTimer,raf=0,lastFrame=0,navId=0,deviceScanId=0;
const colorScheme=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(choice=document.documentElement.dataset.themeChoice||'system',persist=false){if(!['light','dark','system'].includes(choice))choice='light';const theme=choice==='system'?(colorScheme.matches?'dark':'light'):choice;document.documentElement.dataset.themeChoice=choice;document.documentElement.dataset.theme=theme;if($('theme-mode'))$('theme-mode').value=choice;const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=theme==='dark'?'#101322':'#f4f2f8';if(persist)try{localStorage.setItem('tapevault.theme',choice);}catch{}}
colorScheme.addEventListener('change',()=>{if(document.documentElement.dataset.themeChoice==='system')applyTheme();});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const t=(key,values={})=>(config.strings[key]||key).replace(/\{(\w+)\}/g,(_,k)=>values[k]??`{${k}}`);
const format=n=>n.toLocaleString(config.strings.locale),time=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(Math.floor(n%60)).padStart(2,'0')}`;
const route=(lang,page)=>`${config.basePath||''}${lang==='en'?'':`/${lang}`}/${page==='home'?'':page+'/'}`;
const fail=code=>{throw Error(code);},aborted=()=>new DOMException('Cancelled','AbortError');
function check(signal){if(signal?.aborted)throw aborted();}
function errorText(e){const native={NotAllowedError:'permission',NotFoundError:'device',NotReadableError:'device',OverconstrainedError:'device',SecurityError:'browser'};const codes={E_ARCHIVE:'archive',E_TRUNCATED:'truncated',E_SIGNAL:'signal',E_CRC:'crc',E_LIMIT:'limit',E_META:'meta',E_SHA:'sha',E_VOICE:'voice',E_AUDIO:'audio',E_WORKER:'worker',E_BROWSER:'browser',E_DEVICE:'device',E_REFERENCE:'reference',E_CAPTURE:'capture',E_PROFILE:'profile',E_FORMAT:'format',E_MEMORY:'memory',E_BLOCKS:'blocks',E_PILOT:'pilot',E_STEREO_MONO:'stereoMono',E_PILOT_CHANNELS:'pilotChannels'};if(e.message==='E_TURBO_SIZE')return t('turbo.sizeError');if(e.message==='E_TURBO_COMPRESSION')return t('turbo.compressionError');return t('error.'+(e.name==='RangeError'?'memory':native[e.name]||codes[e.message]||'generic'),e.details||{});}
function notify(text,error=false){clearTimeout(messageTimer);const el=$('message');if(!el)return;el.textContent=text;el.classList.toggle('error',error);el.hidden=false;messageTimer=setTimeout(()=>{if($('message'))$('message').hidden=true;},error?12000:6500);}
function on(id,event,fn){const el=$(id);if(el)el.addEventListener(event,fn);}
function text(id,value){if($(id))$(id).textContent=value;}
function controls(){const locked=!!(S.operation||S.playing||S.capture);for(const id of ['generate','demo','bench','bench-wav','devices','input-devices','calibrate','capture','roundtrip','files','folder','voice','wav-input','studio-wav','bench-input','tape-length','modulation','redundancy','reference-encode','reference-decode','auto-speed','output','input','monitor-start','encode-stereo','encode-mono','decode-stereo','decode-mono','auto-stop-seconds'])if($(id))$(id).disabled=locked;if($('reference-encode'))$('reference-encode').disabled=locked||!S.stereo;if($('reference-decode'))$('reference-decode').disabled=locked||!S.decodeStereo;if($('auto-speed'))$('auto-speed').disabled=locked||S.referenceDecode;if($('monitor-start'))$('monitor-start').hidden=!!S.monitor;if($('monitor-stop')){$('monitor-stop').hidden=!S.monitor;$('monitor-stop').disabled=locked;}if($('input-playback'))$('input-playback').disabled=!S.monitor;if($('generate'))$('generate').disabled=locked||!S.files.length;if($('roundtrip'))$('roundtrip').disabled=locked||!S.generated;renderRecordControls(locked);if($('capture-stop'))$('capture-stop').disabled=!S.capture||S.capture.stopping;if($('output')&&!globalThis.AudioContext?.prototype.setSinkId)$('output').disabled=true;for(const button of $('file-list')?.querySelectorAll('.file-remove')||[])button.disabled=locked;renderTurbo(locked);}
function stage(name,value=null,extra={}){S.lastStage={name,value,...extra};const el=$('operation');if(!el)return;el.hidden=false;el.dataset.state=name;text('operation-label',t('state.'+name));text('operation-value',extra.received!==undefined?t('decode.blockProgress',extra):extra.total?t('dynamic.test',extra):value===null?'':`${Math.round(value*100)}%`);const p=$('operation-progress');p.hidden=value===null&&reduced.matches;if(value===null)p.removeAttribute('value');else p.value=value;$('cancel').hidden=!S.operation;}
function cancel(){if(!S.operation)return;const op=S.operation;S.operation=null;op.controller.abort();stage('cancelled');controls();notify(t('process.cancelled'));}
async function run(initial,fn,allowCapture=false){if(S.operation||S.playing||(S.capture&&!allowCapture))return;const op={id:++id,controller:new AbortController()};S.operation=op;stage(initial);controls();try{const result=await fn(op.controller.signal);check(op.controller.signal);if(S.operation===op){S.operation=null;stage(result==='capturing'?'capturing':'complete',result==='capturing'?null:1);}}catch(e){if(S.operation===op){S.operation=null;stage(e.name==='AbortError'?'cancelled':'error');if(e.name!=='AbortError')notify(errorText(e),true);}}finally{if(S.operation===op)S.operation=null;controls();}}
function task(op,data,signal){return new Promise((resolve,reject)=>{check(signal);const requestId=++id,worker=new Worker(offline?offline.workerURL:new URL('./worker.js',import.meta.url),{type:'module'});let settled=false;const finish=(err,result)=>{if(settled)return;settled=true;signal?.removeEventListener('abort',abort);worker.terminate();err?reject(err):resolve(result);};const abort=()=>finish(aborted());signal?.addEventListener('abort',abort,{once:true});worker.onerror=()=>finish(Error('E_WORKER'));worker.onmessage=({data:d})=>{if(d.id!==requestId||signal?.aborted)return;if(d.progress){stage(d.progress.stage,d.progress.value,d.progress);if(d.progress.row){S.benchRows.push(d.progress.row);renderBench();}return;}finish(d.error?Object.assign(Error(d.error),{details:d.details}):null,d.result);};worker.postMessage({id:requestId,op,...data});});}
function download(data,name,type='application/octet-stream'){const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}
function benchmarkFile(){return new File([Uint8Array.from({length:256},(_,i)=>(i*73+19)&255)],'tapevault-benchmark.bin',{type:'application/octet-stream'});}
function envelope(samples){const out=new Float32Array(640),bucket=samples.length/640;for(let x=0;x<640;x++){let peak=0;const step=Math.max(1,Math.floor(bucket/32));for(let p=Math.floor(x*bucket);p<(x+1)*bucket;p+=step)peak=Math.max(peak,Math.abs(samples[p]||0));out[x]=peak;}return out;}
const fileExtensions={
 image:'apng avif bmp gif heic heif ico jpeg jpg png raw svg tif tiff webp',
 audio:'aac aiff alac flac m4a mid midi mp3 oga ogg opus wav',
 video:'avi m4v mkv mov mp4 mpeg mpg ogv webm wmv',
 model:'3ds 3mf blend dae fbx glb gltf iges igs obj ply scad skp step stl stp usd usda usdc usdz wrl x3d',
 archive:'7z bz2 gz rar tar tgz xz zip',
 pdf:'pdf',
 table:'csv numbers ods tsv xls xlsx',
 code:'bat c cpp css go h hpp html ini java js json jsx php py rb rs sh sql swift toml ts tsx xml yaml yml',
 text:'doc docx log md odt rtf txt'
};
const extensionKinds=new Map(Object.entries(fileExtensions).flatMap(([kind,extensions])=>
 extensions.split(' ').map(extension=>[extension,kind])
));
const mimeKinds=new Map([
 ['application/pdf','pdf'],
 ['application/zip','archive'],['application/gzip','archive'],
 ['application/x-7z-compressed','archive'],['application/vnd.rar','archive'],
 ['text/csv','table'],['application/json','code'],['application/xml','code']
]);
function getFileKind(file,extension){
 const mime=file.type.toLowerCase();
 const family=mime.split('/')[0];
 return extensionKinds.get(extension.toLowerCase())||mimeKinds.get(mime)
  ||(['image','audio','video','model','text'].includes(family)?family:'generic');
}
function renderFiles(){
 const list=$('file-list');
 if(!list)return;
 text('file-count',format(S.files.length));
 text('file-total',format(S.files.reduce((total,file)=>total+file.size,0))+' B');
 $('files-empty').hidden=!!S.files.length;
 list.replaceChildren();
 for(const [index,file] of S.files.entries()){
  const row=list.insertRow();
  const name=row.insertCell(),extension=row.insertCell(),size=row.insertCell(),actions=row.insertCell();
  const fileLabel=document.createElement('span'),icon=document.createElement('span');
  const filename=document.createElement('span'),details=document.createElement('small'),remove=document.createElement('button');
  const path=file.webkitRelativePath||file.name;
  const lastDot=file.name.lastIndexOf('.');
  const suffix=lastDot>0&&lastDot<file.name.length-1?file.name.slice(lastDot+1):'';
  const displayExtension=suffix?'.'+suffix:'—';
  const displaySize=format(file.size)+' B';
  icon.className='document-icon';
  icon.dataset.kind=getFileKind(file,suffix);
  icon.setAttribute('aria-hidden','true');
  filename.textContent=suffix?path.slice(0,-displayExtension.length):path;
  details.className='file-details-inline';
  details.textContent=suffix?displayExtension+' · '+displaySize:displaySize;
  fileLabel.className='file-label';
  fileLabel.append(filename,details);
  name.append(icon,fileLabel);
  extension.className='file-detail';
  extension.textContent=displayExtension;
  size.className='file-detail file-size';
  size.textContent=displaySize;
  remove.type='button';
  remove.className='button subtle file-remove';
  remove.textContent=t('ui.removeFile');
  remove.setAttribute('aria-label',t('ui.removeNamedFile',{name:path}));
  remove.addEventListener('click',()=>{
   if(S.operation||S.playing||S.capture)return;
   setFiles(S.files.filter((_,position)=>position!==index));
   const buttons=list.querySelectorAll('.file-remove');
   const next=buttons[Math.min(index,buttons.length-1)]||$('files');
   next?.focus();
  });
  actions.append(remove);
 }
}
function invalidate(){S.generated=null;S.lastStage=null;if($('operation'))$('operation').hidden=true;renderGenerated();controls();}
function setFiles(files){
 S.files=files;
 turbo.prepared=null;
 renderFiles();
 invalidate();
}
function addFiles(selected){
 if(S.operation||S.playing||S.capture)return;
 const files=Array.from(selected);
 if(files.length)setFiles([...S.files,...files]);
}
function codecOptions(){return {profile:S.profile,redundancy:S.redundancy,reference:S.reference,stereoData:S.stereo&&!S.reference};}
function profileLabel(id=S.profile,redundancy=S.redundancy){return `${PROFILES.find(p=>p.id===id)?.label||id} · ×${redundancy}`;}
function estimate(){if(!$('estimate'))return;try{const c=capacity(S.files,S.side*60,S.generated?.introSamples??(S.voice?config.voiceSamples:0),codecOptions()),seconds=S.generated?.duration??c.duration,remainingSeconds=S.side*60-seconds;const size=n=>Number((Math.abs(n)/1024).toFixed(2)).toLocaleString(config.strings.locale);text('estimate',t('capacity.summary',{used:size(c.raw),total:size(c.budget),duration:time(seconds),side:time(S.side*60),percent:(seconds/(S.side*60)*100).toFixed(1)}));text('capacity-remaining',t(c.remaining<0?'capacity.over':'capacity.free',{bytes:size(c.remaining),duration:time(Math.abs(remainingSeconds))}));text('capacity-rate',t('capacity.rate',{rate:Number((PROFILES.find(p=>p.id===S.profile).rate/S.redundancy*(S.stereo&&!S.reference?2:1)).toFixed(1)).toLocaleString(config.strings.locale),wav:size(S.reference?44+(c.wavBytes-44)*2:c.wavBytes)}));if($('capacity-progress'))$('capacity-progress').value=Math.min(1,seconds/(S.side*60));$('capacity-remaining')?.classList.toggle('error',remainingSeconds<0);text('selected-profile',profileLabel());text('summary-duration',time(seconds));text('summary-side',time(S.side*60));text('summary-size',c.raw<1024?format(c.raw)+' B':size(c.raw)+' KiB');text('summary-mode',t(S.reference?'reference.stereo':S.stereo?'reference.dual':'reference.mono'));}catch(e){text('estimate',errorText(e));}}
function renderRecordControls(locked){
 const record=$('record'),stop=$('stop');
 if(!record||!stop)return;
 const available=!!(S.studioWav||S.generated),playing=!!S.playing;
 record.hidden=playing||!available;
 record.disabled=locked||!available;
 stop.hidden=!playing;
 stop.disabled=!playing;
 $('studio-record-controls').hidden=!available&&!playing;
 $('studio-record-live').hidden=!playing;
 $('studio-record-hint').hidden=playing||!available;
}
function renderRecordStatus(state,count){
 text('transport-status',t('state.'+state));
 const local=$('studio-record-status');
 const localKey=state==='countdown'?'studio.starting':state==='playing'||state==='calibrating'?'studio.'+state:'state.'+state;
 const status=t(localKey);
 if(local&&local.textContent!==status)local.textContent=status;
 text('studio-record-countdown',count?time(count):'');
 const progress=$('studio-record-progress');
 if(progress)progress.hidden=state!=='playing'&&state!=='calibrating';
}
function renderStudioTrack(){
 if(!$('studio-wav'))return;
 const imported=S.studioWav,track=imported?.buffer||S.generated;
 $('studio-empty').hidden=!!track;
 $('studio-record-empty').hidden=!!track;
 $('studio-record-file').hidden=!track;
 text('studio-wav-label',t(track?'studio.replaceWav':'studio.openWav'));
 text('studio-wav-name',imported?.name||(S.generated?'tapebytes.wav':''));
 const channels=imported?imported.buffer.numberOfChannels:(S.generated?.reference||S.generated?.stereoData?2:1);
 text('studio-wav-meta',track?time(track.duration)+' · '+t(channels===2?'studio.stereoWav':'studio.monoWav'):'');
 if(imported){
  const stereo=imported.buffer.numberOfChannels===2;
  text('studio-format',t(stereo?'studio.stereoWav':'studio.monoWav'));
  text('studio-channel-mode',stereo?'STEREO / PCM':'MONO / PCM');
 }else{
  text('studio-format',S.generated?t(S.generated.reference?'reference.stereo':S.generated.stereoData?'reference.dual':'reference.mono'):'');
 }
 const routing=document.querySelector('.studio-routing');
 if(routing)routing.hidden=!!imported;
 text('transport-status',t(track?'state.idle':'studio.noFile'));
 text('elapsed',`00:00 / ${time(track?.duration||0)}`);
 $('play-progress').value=0;
 drawWave(0);
}
function renderGenerated(){
 renderTransportMode();
 renderStudioTrack();
 text('generate',t(S.generated?'ui.regenerate':'encode.generate'));if($('encode-result'))$('encode-result').hidden=!S.generated;if(S.generated){const r=S.generated,secs=r.duration;text('encoded-info',t('dynamic.encoded',{duration:time(secs),size:(r.wav.byteLength/1048576).toFixed(2),count:r.entries.length})+` [${r.language.toUpperCase()}]`);text('encoded-profile',profileLabel(r.profile,r.redundancy)+' · '+t(r.reference?'reference.stereo':r.stereoData?'reference.dual':'reference.mono'));}
 estimate();
}
async function resample(samples,rate,signal){check(signal);if(rate===RATE)return samples.slice();const offlineCtx=new OfflineAudioContext(1,Math.ceil(samples.length*RATE/rate),RATE),buffer=offlineCtx.createBuffer(1,samples.length,rate),node=offlineCtx.createBufferSource();buffer.copyToChannel(samples,0);node.buffer=buffer;node.connect(offlineCtx.destination);node.start();const rendered=await offlineCtx.startRendering();check(signal);return rendered.getChannelData(0).slice();}
async function readAudioBuffer(buffer,signal){
 check(signal);
 try{
  const ctx=new OfflineAudioContext(2,1,RATE);
  const audio=await ctx.decodeAudioData(buffer);
  check(signal);
  return audio;
 }catch(error){
  if(error.name==='AbortError'||/^E_/.test(error.message))throw error;
  if(error instanceof RangeError)fail('E_MEMORY');
  fail('E_AUDIO');
 }
}
async function readAudio(buffer,signal,allChannels=false){
 const audio=await readAudioBuffer(buffer,signal);
 const count=allChannels?Math.min(2,audio.numberOfChannels):1;
 const channels=Array.from({length:count},(_,i)=>audio.getChannelData(i).slice());
 return allChannels?channels:channels[0];
}
async function loadStudioWav(file,signal){
 const header=new DataView(await file.slice(0,12).arrayBuffer());
 check(signal);
 if(header.byteLength<12||header.getUint32(0)!==0x52494646||header.getUint32(8)!==0x57415645)fail('E_AUDIO');
 const buffer=await readAudioBuffer(await file.arrayBuffer(),signal);
 if(buffer.numberOfChannels>2)fail('E_AUDIO');
 const peaks=envelope(buffer.getChannelData(0));
 S.studioWav={name:file.name,buffer,peaks};
 renderStudioTrack();
}
async function intro(signal){stage('voice');try{const r=await fetch(offline?offline.voices[config.lang]:`${config.basePath||''}/audio/${config.lang}.wav`,{signal});if(!r.ok)fail('E_VOICE');return await readAudio(await r.arrayBuffer(),signal);}catch(e){if(e.name==='AbortError')throw e;fail('E_VOICE');}}
async function generate(signal){const voice=S.voice?await intro(signal):new Float32Array();const r=await task('encode',{files:S.files,intro:voice,options:codecOptions()},signal);check(signal);S.generated={...r,language:config.lang,introSamples:voice.length,...codecOptions()};S.studioWav=null;renderGenerated();notify(t('message.generated'));}
function revokeFiles(){S.fileURLs.forEach(URL.revokeObjectURL);S.fileURLs=[];}
function renderRecovered(){if(!$('decode-result'))return;revokeFiles();$('recovered').replaceChildren();$('decode-result').hidden=!S.recovered;if(!S.recovered)return;text('decode-details',(S.decodedDetails?.turbo?t('turbo.recovered',{count:S.decodedDetails.repaired}):t('decode.details',S.decodedDetails||{}))+(S.decodedDetails?.reference?' · '+t('reference.applied'):''));text('decode-summary',t('dynamic.summary',{count:S.recovered.length,offset:(S.decodedOffset/RATE).toFixed(2)})+' · '+(S.decodedDetails?.turbo?'DQPSK':profileLabel(S.decodedProfile?.profile,S.decodedProfile?.redundancy)));for(const f of S.recovered){const row=document.createElement('div');row.className='file-row';const label=document.createElement('span'),small=document.createElement('small'),a=document.createElement('a');label.textContent=f.name;small.textContent=`${f.size} B · SHA-256 ${f.sha256}`;label.append(small);const url=URL.createObjectURL(new Blob([f.bytes],{type:'application/octet-stream'}));S.fileURLs.push(url);a.href=url;a.download=f.name.split(/[\\/]/).pop()||'file';a.textContent='↓ '+t('download');a.className='button';row.append(label,a);$('recovered').append(row);}}
async function recover(samples,signal,hardware=false,reference=S.referenceDecode){const channels=Array.isArray(samples)?samples:[samples];if(!hardware){S.recovered=null;renderRecovered();}const r=await task('decode',{samples:channels[0],pilot:S.decodeStereo===false?undefined:channels[1],reference,autoSpeed:S.autoSpeed},signal);check(signal);if(r.turbo&&!hardware)return recoverTurbo(r.turbo,signal);if(hardware){const f=benchmarkFile(),digest=await sha(await f.arrayBuffer());check(signal);if(r.files.length!==1||r.files[0].name!==f.name||r.files[0].sha256!==digest)fail('E_REFERENCE');S.hardware={ok:true};text('hardware-result',t('message.hardware'));return;}S.recovered=r.files;S.decodedOffset=r.offset;S.decodedProfile={profile:r.profile,redundancy:r.redundancy};S.decodedDetails={blocks:r.blocks,recovered:r.recoveredCopies,speed:(r.reference?r.referenceSpeed:r.speedOffset).toFixed(3),version:r.version,reference:r.reference};renderRecovered();notify(t('message.recovered'));}
async function loadWav(file,signal,hardware=false){if(!file)return;if(!hardware){S.recovered=null;renderRecovered();}else{S.hardware=null;text('hardware-result',t('state.scanning'));}try{if(!hardware){const {turbo:sides}=await task('turbo-read',{file},signal);if(sides.length)return await recoverTurbo(sides,signal);}
const samples=await readAudio(await file.arrayBuffer(),signal,true);check(signal);await recover(samples,signal,hardware,hardware?S.reference:S.referenceDecode);}catch(e){if(hardware){S.hardware={name:e.name,message:e.message,details:e.details};text('hardware-result',e.name==='AbortError'?t('state.cancelled'):errorText(e));}throw e;}}
function renderTurbo(locked=!!(S.operation||S.playing||S.capture)){
 const p=turbo.prepared;
 if($('turbo-prepare'))$('turbo-prepare').disabled=locked||!S.files.length;
 for(const id of ['turbo-rate','turbo-calibration'])if($(id))$(id).disabled=locked;
 for(const [side,id] of ['turbo-side-a','turbo-side-b'].entries()){
  if(!$(id))continue;
  $(id).hidden=!p?.plan[side];
  $(id).disabled=locked;
 }
 if($('turbo-plan'))$('turbo-plan').hidden=!p;
 text('turbo-plan',p?t('turbo.plan',{
  original:format(p.archive.metadata.reduce((sum,f)=>sum+f.size,0)),stored:format(p.archive.bytes.length),
  duration:p.plan.map(side=>time(side.duration)).join(' / ')
 }):'');
 if($('turbo-decode-status')){
  $('turbo-decode-status').hidden=!turbo.status;
  text('turbo-decode-status',turbo.status?t('turbo.waiting',{side:turbo.status}):'');
 }
}
function turboTestFile(){
 let seed=0x638d2bc9;
 const bytes=Uint8Array.from({length:2000000},()=>{
  seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed&255;
 });
 return new File([bytes],'tapebytes-c60-test.bin',{type:'application/octet-stream'});
}
async function prepareTurbo(files,signal){
 turbo.prepared=null;
 const seconds=S.side*60;
 const result=await task('turbo-prepare',{files,seconds,rate:turbo.rate},signal);
 check(signal);
 turbo.prepared={...result,seconds,rate:turbo.rate};
 renderTurbo();
}
async function downloadTurbo(side,signal){
 const p=turbo.prepared;
 if(!p?.plan[side])return;
 const result=await task('turbo-encode',{archive:p.archive,seconds:p.seconds,rate:p.rate,side},signal);
 check(signal);
 download(result.wav,'tapebytes-c60-'+String.fromCharCode(65+side)+'.wav','audio/wav');
}
async function recoverTurbo(sides,signal){
 for(const side of sides){
  if(turbo.sides[0]?.hash!==side.hash)turbo.sides=[];
  turbo.sides=turbo.sides.filter(other=>other.number!==side.number);
  turbo.sides.push(side);
 }
 const first=turbo.sides[0];
 if(turbo.sides.length<first.total){
  turbo.status=String.fromCharCode(65+first.number);
  renderTurbo();
  return;
 }
 turbo.status='';
 renderTurbo();
 const files=await task('turbo-unpack',{sides:turbo.sides},signal);
 check(signal);
 S.recovered=files;
 S.decodedOffset=0;
 S.decodedDetails={turbo:true,repaired:turbo.sides.reduce((sum,side)=>sum+side.repaired,0)};
 turbo.sides=[];
 renderRecovered();
 notify(t('message.recovered'));
}
function bindTurbo(){
 if($('turbo-rate'))$('turbo-rate').value=String(turbo.rate);
 on('turbo-rate','change',e=>{turbo.rate=Number(e.target.value);turbo.prepared=null;renderTurbo();});
 on('turbo-prepare','click',()=>run('preparing',signal=>prepareTurbo(S.files,signal)));
 on('turbo-calibration','click',()=>run('preparing',signal=>prepareTurbo([turboTestFile()],signal)));
 on('turbo-side-a','click',()=>run('encoding',signal=>downloadTurbo(0,signal)));
 on('turbo-side-b','click',()=>run('encoding',signal=>downloadTurbo(1,signal)));
}
function renderBench(){if(!$('bench-results'))return;const table=document.createElement('table'),head=document.createElement('tr');for(const key of ['benchmark.scenario','benchmark.integrity']){const th=document.createElement('th');th.scope='col';th.textContent=t(key);head.append(th);}table.append(head);for(const row of S.benchRows){const tr=document.createElement('tr');for(const value of [t('benchmark.case.'+row.key),t(row.ok?'benchmark.pass':'benchmark.fail')]){const td=document.createElement('td');td.textContent=value;tr.append(td);}table.append(tr);}$('bench-results').replaceChildren(table);}
function isSelectableDevice(device){
 return device.deviceId&&device.deviceId!=='default';
}
async function refreshAudioDevices(signal){
 const picker=$('output')||$('input');
 const media=navigator.mediaDevices;
 if(!picker||(!signal&&S.operation)||!media?.enumerateDevices)return;
 const kind=picker.id==='output'?'audiooutput':'audioinput';
 const scan=++deviceScanId;
 let stream;
 try{
  let available=(await media.enumerateDevices()).filter(d=>d.kind===kind);
  check(signal);
  if(signal&&!available.some(isSelectableDevice)&&media.getUserMedia){
   stream=await media.getUserMedia({audio:true});
   check(signal);
   available=(await media.enumerateDevices()).filter(d=>d.kind===kind);
   check(signal);
  }
  if(scan!==deviceScanId||$(picker.id)!==picker)return;
  S.devices=[...S.devices.filter(d=>d.kind!==kind),...available];
  renderDevices();
 }catch(error){
  if(signal)throw error;
 }finally{
  stream?.getTracks().forEach(track=>track.stop());
 }
}
function renderDevices(){
 for(const [id,kind] of [['input','audioinput'],['output','audiooutput']]){
  const picker=$(id);
  if(!picker)continue;
  const list=S.devices.filter(d=>d.kind===kind);
  const selectable=list.filter(isSelectableDevice);
  const defaultName=list.find(d=>d.deviceId==='default')?.label;
  picker.replaceChildren(new Option(defaultName||t('studio.default'),''));
  for(const d of selectable)picker.add(new Option(d.label||t(id==='output'?'studio.device':'decode.input'),d.deviceId));
  if(S[id]&&!selectable.some(d=>d.deviceId===S[id])){
   const unavailable=new Option(t('audio.deviceUnavailable'),S[id]);
   unavailable.disabled=true;
   picker.add(unavailable);
  }
  picker.value=S[id];
  if(id==='input'){
   $('input-device-note').hidden=!!selectable.length;
  }else{
   const supported=!!globalThis.AudioContext?.prototype.setSinkId;
   text('sink-note',!supported?t('sink.fallback'):selectable.length?'':t('sink.supported'));
  }
 }
}
async function ensureAudio(){if(!S.audio||S.audio.state==='closed'){S.audio=new AudioContext({sampleRate:RATE});S.gain=S.audio.createGain();S.analyser=S.audio.createAnalyser();S.analyser.fftSize=256;S.gain.connect(S.analyser);S.analyser.connect(S.audio.destination);}S.gain.gain.value=S.volume/100;await S.audio.resume();if(S.audio.setSinkId)await S.audio.setSinkId(S.output);else if(S.output)fail('E_DEVICE');return S.audio;}
function stopPlayback(completed=false){const p=S.playing;if(!p)return;const restoreFocus=document.activeElement===$('stop');S.playing=null;p.controller.abort();if(p.source){p.source.onended=null;try{p.source.stop();}catch{}p.source.disconnect();}const deck=document.querySelector('.deck');if(deck)deck.dataset.state=completed?'complete':'stopped';text('rec-led','■ '+t('state.idle'));$('rec-led')?.classList.remove('live');renderRecordStatus(completed?'complete':'stopped');text('countdown','');if(completed){text('elapsed',`${time(p.duration)} / ${time(p.duration)}`);if($('play-progress'))$('play-progress').value=1;drawWave(1);notify(t(p.kind==='playing'?'message.played':'message.calibrated'));}drawSpectrum($('vu'),null);controls();if(restoreFocus)$(p.kind==='playing'?'record':'calibrate')?.focus();loopVisuals();}
function wait(ms,signal){return new Promise((resolve,reject)=>{check(signal);const timer=setTimeout(()=>{signal.removeEventListener('abort',abort);resolve();},ms);const abort=()=>{clearTimeout(timer);reject(aborted());};signal.addEventListener('abort',abort,{once:true});});}
async function play(audio,countdown){const tone=ArrayBuffer.isView(audio);if(S.operation||S.playing||S.capture)return;const focusStop=countdown&&document.activeElement===$('record');const p={controller:new AbortController(),source:null,start:0,duration:tone?audio.length/RATE:audio.duration,kind:countdown?'playing':'calibrating',peaks:tone?envelope(audio):S.studioWav?.peaks||S.generated?.peaks,started:false};S.playing=p;renderRecordStatus(countdown?'countdown':'calibrating');if($('studio-record-progress'))$('studio-record-progress').value=0;controls();if(focusStop)$('stop')?.focus();try{const ctx=await ensureAudio();check(p.controller.signal);if(countdown){document.querySelector('.deck').dataset.state='countdown';for(let n=3;n>0;n--){renderRecordStatus('countdown',n);text('countdown',String(n));await wait(1000,p.controller.signal);}}check(p.controller.signal);const buffer=tone?ctx.createBuffer(1,audio.length,RATE):audio;if(tone)buffer.copyToChannel(audio,0);p.source=ctx.createBufferSource();p.source.buffer=buffer;p.source.connect(S.gain);p.start=ctx.currentTime;p.started=true;p.source.onended=()=>{if(S.playing===p)stopPlayback(true);};p.source.start();text('countdown','');renderRecordStatus(p.kind);text('rec-led','● '+t('state.'+p.kind));$('rec-led')?.classList.add('live');document.querySelector('.deck').dataset.state=p.kind;loopVisuals();}catch(e){if(S.playing===p)stopPlayback();if(e.name!=='AbortError')notify(errorText(e),true);}}
function drawSpectrum(canvas,analyser,maxHz=Infinity){if(!canvas)return;const ctx=canvas.getContext('2d');ctx.fillStyle='#0c1020';ctx.fillRect(0,0,640,64);let data;if(analyser){data=new Uint8Array(analyser.frequencyBinCount);analyser.getByteFrequencyData(data);}for(let i=0;i<32;i++){const bins=data?Math.min(data.length,Math.ceil(maxHz/(analyser.context?.sampleRate||S.monitor?.ctx.sampleRate||RATE)*analyser.fftSize)):0;let magnitude=0;if(data)for(let k=Math.floor(i*bins/32);k<Math.floor((i+1)*bins/32);k++)magnitude=Math.max(magnitude,data[k]);const level=Math.round(magnitude/255*10);for(let y=0;y<10;y++){ctx.fillStyle=y<level?(y>7?'#ff8296':'#67dde6'):'#252c45';ctx.fillRect(i*20+2,58-y*5,15,3);}}}
function drawWave(progress){const canvas=$('waveform');if(!canvas)return;const ctx=canvas.getContext('2d');ctx.fillStyle='#0c1020';ctx.fillRect(0,0,640,70);const peaks=S.playing?.peaks||S.studioWav?.peaks||S.generated?.peaks;if(!peaks)return;for(let x=0;x<640;x++){ctx.fillStyle=x<640*progress?'#ff8296':'#8171ac';const h=Math.max(1,peaks[x]*60);ctx.fillRect(x,35-h/2,1,h);}ctx.fillStyle='#f3f2fa';ctx.fillRect(Math.floor(progress*638),0,2,70);}
function loopVisuals(){cancelAnimationFrame(raf);raf=0;const visible=!document.hidden,play=S.playing?.started&&config.page==='studio',capture=S.monitor&&config.page==='decode';if(!visible||(!play&&!capture))return;const tick=now=>{if(document.hidden)return;if(now-lastFrame> (reduced.matches?250:40)){lastFrame=now;if(S.playing?.started&&config.page==='studio'){const p=S.playing,elapsed=Math.min(p.duration,Math.max(0,S.audio.currentTime-p.start));text('elapsed',`${time(elapsed)} / ${time(p.duration)}`);for(const id of ['play-progress','studio-record-progress'])if($(id))$(id).value=elapsed/p.duration;drawSpectrum($('vu'),S.analyser);drawWave(elapsed/p.duration);}if(S.monitor&&config.page==='decode'){drawInput();if(S.capture)text('capture-status',t('dynamic.capture',{duration:time(S.capture.size/S.capture.ctx.sampleRate)}));}}if((S.playing?.started&&config.page==='studio')||(S.monitor&&config.page==='decode'))raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);}
function renderMonitor(){if($('input-diagnostics')){const m=S.monitor,setting=m?.settings||{},state=v=>t(v===false?'decode.filterOff':v===true?'decode.filterOn':'decode.filterUnknown');$('input-diagnostics').textContent=m?t('decode.audioRates',{input:setting.sampleRate||'?',context:m.ctx.sampleRate})+' · '+t('decode.captureChannels',{channels:setting.channelCount>=2?2:1})+'\n'+['echoCancellation','noiseSuppression','autoGainControl','voiceIsolation'].map(k=>t('decode.'+k)+': '+state(setting[k])).join(' · '):t('decode.audioPending');}if($('monitor-led'))$('monitor-led').classList.toggle('active',!!S.monitor);text('monitor-status',t(S.monitor?'decode.monitorLive':'decode.monitorOff'));if($('input-playback'))$('input-playback').checked=S.listen;controls();if(!S.monitor)drawInput();}
function setInputPlayback(enabled){S.listen=!!enabled&&!!S.monitor;const m=S.monitor;if(m){m.playback.gain.cancelScheduledValues(m.ctx.currentTime);m.playback.gain.setValueAtTime(S.listen?1:0,m.ctx.currentTime);}if($('input-playback'))$('input-playback').checked=S.listen;}
async function stopMonitor(){const m=S.monitor;setInputPlayback(false);S.monitor=null;if(m){for(const track of m.stream.getTracks()){track.onended=null;track.stop();}for(const node of [m.source,m.splitter,m.input,m.analyser,m.rightAnalyser,m.rightSilent,m.playback])try{node.disconnect();}catch{}if(m.ctx.state!=='closed')await m.ctx.close().catch(()=>{});}renderMonitor();loopVisuals();}
async function startMonitor(signal){if(S.monitor){await S.monitor.ctx.resume();check(signal);return S.monitor;}if(!navigator.mediaDevices?.getUserMedia)fail('E_BROWSER');let stream,ctx;try{stream=await navigator.mediaDevices.getUserMedia({audio:{deviceId:S.input?{exact:S.input}:undefined,echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:{ideal:2}}});check(signal);const settings=stream.getAudioTracks()[0].getSettings();ctx=new AudioContext({sampleRate:settings.sampleRate||RATE,latencyHint:'playback'});await ctx.resume();check(signal);const source=ctx.createMediaStreamSource(stream),splitter=ctx.createChannelSplitter(2),input=ctx.createGain(),analyser=ctx.createAnalyser(),playback=ctx.createGain();source.connect(splitter);splitter.connect(input,0,0);analyser.fftSize=2048;playback.gain.value=0;input.connect(analyser);analyser.connect(playback);playback.connect(ctx.destination);const rightAnalyser=settings.channelCount>=2?ctx.createAnalyser():null,rightSilent=rightAnalyser?ctx.createGain():null;if(rightAnalyser){rightAnalyser.fftSize=8192;rightAnalyser.smoothingTimeConstant=.3;rightSilent.gain.value=0;splitter.connect(rightAnalyser,1,0);rightAnalyser.connect(rightSilent);rightSilent.connect(ctx.destination);}const m={stream,ctx,source,splitter,input,analyser,rightAnalyser,rightSilent,playback,settings};S.monitor=m;S.listen=false;applyInputChannels(settings.channelCount);for(const track of stream.getTracks())track.onended=()=>{if(S.monitor!==m)return;if(S.capture&&!S.capture.stopping){Promise.resolve(stopCapture()).finally(()=>{if(S.monitor===m)stopMonitor();});}else if(!S.capture)stopMonitor();};renderMonitor();loopVisuals();return m;}catch(e){stream?.getTracks().forEach(t=>t.stop());if(ctx&&ctx.state!=='closed')await ctx.close().catch(()=>{});throw e;}}
function referenceFrequency(samples,rate){let power=0;const crossings=[];for(let i=0;i<samples.length;i++){power+=samples[i]*samples[i];if(i&&samples[i-1]<0&&samples[i]>=0)crossings.push(i-1-samples[i-1]/(samples[i]-samples[i-1]));}if(Math.sqrt(power/samples.length)<.002||crossings.length<20)return null;const periods=crossings.slice(1).map((x,i)=>x-crossings[i]),mean=periods.reduce((a,b)=>a+b,0)/periods.length,f=rate/mean;const variation=Math.sqrt(periods.reduce((a,x)=>a+(x-mean)**2,0)/periods.length)/mean;return f>=2400&&f<=3600&&variation<.08?f:null;}
function drawInputChannel(analyser,waveId,meterId,levelId){drawSpectrum($(meterId),analyser,8000);const data=new Float32Array(analyser?.fftSize||2048);analyser?.getFloatTimeDomainData(data);const canvas=$(waveId);if(canvas){const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;ctx.fillStyle='#0c1020';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#67dde6';ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<w;x++){const y=h/2-data[Math.floor(x*data.length/w)]*(h/2-4);x?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}let peak=0;for(const v of data)peak=Math.max(peak,Math.abs(v));const db=peak>0?Math.max(-96,20*Math.log10(peak)):-96;const vu=$(waveId==='input-wave-right'?'input-vu-right':'input-vu');if(vu){const c=vu.getContext('2d');c.fillStyle='#0c1020';c.fillRect(0,0,80,240);for(let n=0;n<30;n++){const threshold=-60+n*2;c.fillStyle=db>=threshold?(threshold>=-6?'#ff8296':threshold>=-12?'#c4adff':'#67dde6'):'#252c45';c.fillRect(8,218-n*7,26,5);}c.fillStyle='#a6b6d4';c.font='12px monospace';for(const [label,y] of [['0',18],['−12',60],['−24',102],['−36',144],['−48',186],['−60',228]])c.fillText(label,40,y);}text(levelId,peak>0?db.toFixed(1)+' dBFS':'−∞ dBFS');return data;}
function drawInput(){const m=S.monitor;drawInputChannel(m?.analyser,'input-wave','input-meter','input-level');const right=drawInputChannel(m?.rightAnalyser,'input-wave-right','input-meter-right','input-level-right');const frequency=m?.rightAnalyser?referenceFrequency(right,m.ctx.sampleRate):null;text('reference-frequency',frequency===null?'— Hz':frequency.toFixed(1)+' Hz');text('reference-frequency-note',t(!m?'decode.referenceWaiting':!m.rightAnalyser?'decode.rightMissing':frequency===null?'decode.referenceAbsent':'decode.referenceMeasured'));}

async function cleanupCapture(c){if(!c)return;c.node.port.onmessage=null;try{c.input.disconnect(c.node);}catch{}for(const node of [c.node,c.silent])try{node.disconnect();}catch{}if(S.capture===c)S.capture=null;if(S.monitor&&!S.monitor.stream.active)await stopMonitor();loopVisuals();}
async function startCapture(signal){let c;try{const m=await startMonitor(signal),{ctx,analyser,stream}=m,channels=S.decodeStereo!==false&&m.settings.channelCount>=2?2:1,input=channels===2?m.source:m.input;if(S.referenceDecode&&channels!==2)fail('E_PILOT_CHANNELS');check(signal);await ctx.audioWorklet.addModule(offline?offline.captureURL:new URL('./capture.js',import.meta.url));check(signal);if(S.monitor!==m||!stream.active)fail('E_DEVICE');const node=new AudioWorkletNode(ctx,'pcm-recorder',{channelCountMode:'max',processorOptions:{channels}}),silent=ctx.createGain();silent.gain.value=0;input.connect(node);node.connect(silent);silent.connect(ctx.destination);c={stream,ctx,node,input,silent,analyser,chunks:[],channels,reference:!!S.referenceDecode,size:0,stopping:false};S.capture=c;node.port.onmessage=({data})=>{if(data==='missing-channel'){c.error='E_PILOT_CHANNELS';notify(t('error.pilotChannels'),true);}else if((data instanceof Float32Array||Array.isArray(data))&&!c.stopping){c.chunks.push(data);c.size+=Array.isArray(data)?data[0].length:data.length;checkAutoStop(c,data);}};notify(t('message.capture'));loopVisuals();return 'capturing';}catch(e){if(c)await cleanupCapture(c);throw e;}}
function renderCapture(){if($('capture-download'))$('capture-download').hidden=!S.captured;if($('captured-player')){if(S.captured){if(!S.capturedURL)S.capturedURL=URL.createObjectURL(new Blob([S.captured],{type:'audio/wav'}));$('captured-player').src=S.capturedURL;$('captured-player').hidden=false;}else $('captured-player').hidden=true;}}
function stopCapture(){const c=S.capture;if(!c||c.stopping||S.operation)return;c.stopping=true;controls();return run('wav',async signal=>{try{if(c.error)fail(c.error);await new Promise((resolve,reject)=>{let done=false;const end=e=>{if(done)return;done=true;clearTimeout(timer);signal.removeEventListener('abort',abort);e?reject(e):resolve();};const timer=setTimeout(()=>end(Error('E_CAPTURE')),2500),abort=()=>end(aborted());signal.addEventListener('abort',abort,{once:true});c.node.port.onmessage=({data})=>{if(data==='flushed')end();else if(data==='missing-channel'){c.error='E_PILOT_CHANNELS';end(Error(c.error));}else if(data instanceof Float32Array||Array.isArray(data)){c.chunks.push(data);c.size+=Array.isArray(data)?data[0].length:data.length;}};c.node.port.postMessage('flush');});check(signal);const rate=c.ctx.sampleRate;await cleanupCapture(c);if(!c.size)fail('E_CAPTURE');const all=Array.from({length:c.channels},()=>new Float32Array(c.size));let pos=0;for(const chunk of c.chunks){const channels=Array.isArray(chunk)?chunk:[chunk];channels.forEach((a,i)=>all[i].set(a,pos));pos+=channels[0].length;}const channels=await Promise.all(all.map(a=>resample(a,rate,signal))),samples=c.channels===2?channels:channels[0];check(signal);S.captured=c.channels===2?channelWav(channels):wav(samples);if(S.capturedURL)URL.revokeObjectURL(S.capturedURL);S.capturedURL=null;renderCapture();text('capture-status',t('dynamic.captured',{duration:time(channels[0].length/RATE)})+' · '+t('decode.captureChannels',{channels:c.channels}));await recover(samples,signal,false,c.reference);}finally{await cleanupCapture(c);}},true);}
function motion(){document.body.classList.toggle('motion-paused',reduced.matches);document.body.classList.toggle('is-hidden',document.hidden);if(S.lastStage)stage(S.lastStage.name,S.lastStage.value,S.lastStage);loopVisuals();}
async function navigate(href,push=true){if(S.operation){notify(t('process.wait'));return false;}if(S.playing||S.capture){notify(t('process.stopFirst'));return false;}const url=new URL(href,location.href),pathname=url.pathname,localPath=config.basePath&&pathname.startsWith(config.basePath+'/')?pathname.slice(config.basePath.length):pathname;if(config.basePath&&!pathname.startsWith(config.basePath+'/'))return false;if(!/^\/(?:it\/|es\/|de\/|fr\/)?(?:(?:encode|studio|decode|benchmark|guide(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?)\/)?$/.test(localPath))return false;const token=++navId;try{const html=offline?offline.pages[pathname]:await fetch(pathname).then(r=>{if(!r.ok)throw Error();return r.text();});if(!html)throw Error();if(token!==navId)return false;await stopMonitor();if(token!==navId)return false;const doc=new DOMParser().parseFromString(html,'text/html'),next=JSON.parse(doc.getElementById('page-data').textContent);
 if(!offline&&next.assetVersion!==config.assetVersion){
  if(push)location.assign(url.href);
  else location.replace(url.href);
  return true;
 }
 clearTimeout(messageTimer);revokeFiles();document.querySelector('header').replaceWith(doc.querySelector('header'));document.querySelector('main').replaceWith(doc.querySelector('main'));document.querySelector('footer').replaceWith(doc.querySelector('footer'));document.querySelector('.skip').textContent=next.strings.skip;for(const old of [...document.head.querySelectorAll('meta:not([charset]),link[rel=canonical],link[rel=alternate],script[type="application/ld+json"]')])old.remove();for(const meta of doc.head.querySelectorAll('meta:not([charset]),link[rel=canonical],link[rel=alternate],script[type="application/ld+json"]'))document.head.append(meta);document.title=doc.title;document.documentElement.lang=next.lang;document.documentElement.dataset.page=next.page;config=next;$('page-data').textContent=JSON.stringify(next);if(push)history.pushState({path:pathname},'',offline?'#'+pathname:pathname);S.lastStage=null;bind();window.scrollTo(0,0);$('main').focus({preventScroll:true});return true;}catch{notify(t('error.generic'),true);return false;}}
function bindGuideAssets(){
 if(!offline)return;
 for(const link of document.querySelectorAll('a[download][href^="/examples/"]')){
  const path=link.getAttribute('href');
  if(!offline.examples?.[path])continue;
  link.href=offline.examples[path];
  link.download=path.split('/').pop();
 }
 for(const figure of document.querySelectorAll('img[data-guide-figure]')){
  const src=offline.guideFigures?.[figure.getAttribute('src')];
  if(src)figure.src=src;
 }
}
function bind(){applyTheme();bindTurbo();bindGuideAssets();if($('auto-stop'))$('auto-stop').checked=S.autoStop;if($('auto-stop-seconds'))$('auto-stop-seconds').value=String(S.autoStopSeconds);on('auto-stop','change',e=>{S.autoStop=e.target.checked;if(S.capture){S.capture.autoState=null;S.capture.autoTriggered=false;}});on('auto-stop-seconds','change',e=>{S.autoStopSeconds=Number(e.target.value);});bindAudioModes();bindDecodeTabs();for(const slot of ['encode-operation','decode-operation','studio-operation'])if($(slot)&&$('operation'))$(slot).append($('operation'));if($('reference-encode'))$('reference-encode').checked=S.reference;if($('reference-decode'))$('reference-decode').checked=S.referenceDecode;on('reference-encode','change',e=>{S.reference=e.target.checked;invalidate();estimate();});on('reference-decode','change',e=>{S.decodeReferenceManual=true;S.referenceDecode=e.target.checked;renderTransportMode();controls();});on('theme-mode','change',e=>applyTheme(e.target.value,true));renderFiles();estimate();renderGenerated();renderRecovered();renderBench();renderCapture();renderDevices();void refreshAudioDevices();if(S.hardware)text('hardware-result',S.hardware.ok?t('message.hardware'):S.hardware.name==='AbortError'?t('state.cancelled'):errorText(S.hardware));if($('auto-speed'))$('auto-speed').checked=S.autoSpeed;if($('modulation'))$('modulation').value=S.profile;if($('redundancy'))$('redundancy').value=String(S.redundancy);if($('voice'))$('voice').checked=S.voice;if($('tape-length'))$('tape-length').value=String(S.side);if($('volume'))$('volume').value=S.volume;text('volume-value',S.volume+'%');on('cancel','click',cancel);on('auto-speed','change',e=>{S.autoSpeed=e.target.checked;});for(const id of ['files','folder'])on(id,'change',e=>{addFiles(e.target.files);e.target.value='';});on('demo','click',()=>addFiles([new File([t('demo.text')],'memories.txt',{type:'text/plain'})]));on('voice','change',e=>{S.voice=e.target.checked;invalidate();estimate();});on('tape-length','change',e=>{S.side=Number(e.target.value);turbo.prepared=null;renderTurbo();S.generated?renderGenerated():estimate();});on('modulation','change',e=>{S.profile=e.target.value;invalidate();S.benchRows=[];renderBench();estimate();});on('redundancy','change',e=>{S.redundancy=Number(e.target.value);invalidate();S.benchRows=[];renderBench();estimate();});on('generate','click',()=>run('preparing',generate));on('download-wav','click',()=>{if(S.generated)download(S.generated.wav,'tapebytes.wav','audio/wav');});on('wav-input','change',e=>{const f=e.target.files[0];if(f)run('scanning',signal=>loadWav(f,signal));});on('roundtrip','click',()=>run('scanning',async signal=>{if(S.generated){S.decodeStereo=S.generated.channels===2;S.referenceDecode=!!S.generated.reference;syncAudioModes();if($('reference-decode'))$('reference-decode').checked=S.referenceDecode;renderTransportMode();await recover(await readAudio(S.generated.wav.slice(0),signal,true),signal,false,S.generated.reference);}}));on('bench','click',()=>{S.benchRows=[];renderBench();run('benchmark',async signal=>{const r=await task('benchmark',{files:[benchmarkFile()],options:codecOptions()},signal);check(signal);S.benchRows=r.rows;renderBench();notify(t('message.bench'));});});on('bench-wav','click',()=>run('preparing',async signal=>{const voice=await intro(signal),r=await task('encode',{files:[benchmarkFile()],intro:voice,options:codecOptions()},signal);check(signal);download(r.wav,'tapevault-benchmark.wav','audio/wav');notify(t('message.reference'));}));on('bench-input','change',e=>{const f=e.target.files[0];if(f)run('scanning',signal=>loadWav(f,signal,true));});for(const id of ['devices','input-devices'])on(id,'click',()=>run('permission',refreshAudioDevices));on('output','change',e=>{S.output=e.target.value;});on('input','change',e=>{S.input=e.target.value;S.decodeModeManual=false;if(S.monitor)run('permission',async signal=>{await stopMonitor();await startMonitor(signal);});});on('monitor-start','click',()=>run('permission',startMonitor));on('monitor-stop','click',stopMonitor);on('input-playback','change',e=>setInputPlayback(e.target.checked));on('volume','input',e=>{S.volume=Number(e.target.value);text('volume-value',S.volume+'%');if(S.gain)S.gain.gain.value=S.volume/100;});on('studio-wav','change',e=>{const file=e.target.files[0];e.target.value='';if(file)run('preparing',signal=>loadStudioWav(file,signal));});
 on('record','click',()=>{
  if(S.studioWav){void play(S.studioWav.buffer,true);return;}
  if(S.generated)run('preparing',async signal=>{
   const audio=await readAudioBuffer(S.generated.wav.slice(0),signal);
   check(signal);
   S.operation=null;
   S.lastStage=null;
   if($('operation'))$('operation').hidden=true;
   await play(audio,true);
  });
 });on('stop','click',()=>stopPlayback());on('calibrate','click',()=>play(Float32Array.from({length:RATE*5},(_,i)=>.5*Math.sin(2*Math.PI*1000*i/RATE)),false));on('capture','click',()=>run('permission',startCapture));on('capture-stop','click',stopCapture);on('capture-download','click',()=>{if(S.captured)download(S.captured,'tapebytes-capture.wav','audio/wav');});const drop=$('drop');if(drop){drop.ondragover=e=>{e.preventDefault();drop.classList.add('drag');};drop.ondragleave=e=>{if(!drop.contains(e.relatedTarget))drop.classList.remove('drag');};drop.ondrop=e=>{e.preventDefault();drop.classList.remove('drag');addFiles(e.dataTransfer.files);};}drawSpectrum($('vu'),null);renderMonitor();drawInput();controls();motion();}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-route],a[data-guide-section],a.skip');
 if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const href=a.getAttribute('href');
 if(!a.hasAttribute('data-route')){
  if(!offline)return;
  const target=$(href.slice(1));
  if(!target)return;
  e.preventDefault();
  target.tabIndex=-1;
  target.focus({preventScroll:true});
  target.scrollIntoView();
  return;
 }
 e.preventDefault();
 navigate(href);
});
window.addEventListener('popstate',async()=>{if(!offline&&location.pathname===config.path)return;if(S.operation)cancel();if(S.playing)stopPlayback();if(S.capture)await cleanupCapture(S.capture);await stopMonitor();await navigate(offline?location.hash.slice(1)||'/':location.pathname,false);});
navigator.mediaDevices?.addEventListener?.('devicechange',()=>void refreshAudioDevices());
window.addEventListener('focus',()=>void refreshAudioDevices());
document.addEventListener('visibilitychange',motion);reduced.addEventListener('change',motion);
window.addEventListener('pagehide',()=>{cancel();stopPlayback();if(S.capture)cleanupCapture(S.capture);stopMonitor();if(S.audio?.state!=='closed')S.audio?.close().catch(()=>{});clearTimeout(messageTimer);cancelAnimationFrame(raf);revokeFiles();if(S.capturedURL){URL.revokeObjectURL(S.capturedURL);S.capturedURL=null;}});
window.addEventListener('pageshow',e=>{if(e.persisted){renderRecovered();renderCapture();controls();motion();}});
bind();
const legacy=location.hash.slice(1);if(offline&&legacy.startsWith('/'))navigate(legacy,false);if(['home','encode','studio','decode','benchmark','guide'].includes(legacy))navigate(route(config.lang,legacy));

function selectDecodeSource(source,focus=false){S.decodeSource=source;for(const name of ['tape','file']){const tab=$('decode-tab-'+name),panel=$('decode-source-'+name);if(!tab||!panel)continue;const selected=name===source;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;panel.hidden=!selected;if(selected&&focus)tab.focus();}if(source==='tape')drawInput();}
function bindDecodeTabs(){if(!$('decode-tab-tape'))return;for(const name of ['tape','file']){on('decode-tab-'+name,'click',()=>selectDecodeSource(name));on('decode-tab-'+name,'keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();selectDecodeSource(e.key==='Home'?'tape':e.key==='End'?'file':name==='tape'?'file':'tape',true);});}selectDecodeSource(S.decodeSource||'tape');}

function renderTransportMode(){text('studio-channel-mode',S.generated&&!S.generated.reference&&!S.generated.stereoData?'MONO / PCM':'STEREO / PCM');text('encode-mode-note',t(!S.stereo?'audio.monoNote':S.reference?'reference.modeNote':'reference.dualNote'));text('right-channel-label',t(S.referenceDecode?'decode.channelRight':'decode.channelRightData'));if($('reference-console'))$('reference-console').hidden=!S.referenceDecode;text('decode-mode-note',t(S.referenceDecode?'reference.modeNote':S.decodeStereo?'reference.dualNote':'audio.monoNote'));text('studio-right-role',S.generated&&!S.generated.reference?(S.generated.stereoData?t('setup.data'):'—'):t('setup.reference')+' · 3 kHz');}

function syncAudioModes(){for(const scope of ['encode','decode']){const stereo=scope==='encode'?S.stereo:S.decodeStereo;for(const mode of ['stereo','mono'])if($(scope+'-'+mode))$(scope+'-'+mode).checked=stereo===(mode==='stereo');}if($('reference-encode'))$('reference-encode').checked=S.reference;if($('reference-decode'))$('reference-decode').checked=S.referenceDecode;}
function bindAudioModes(){syncAudioModes();for(const scope of ['encode','decode'])for(const mode of ['stereo','mono'])on(scope+'-'+mode,'change',()=>{const stereo=mode==='stereo';if(scope==='encode'){S.stereo=stereo;S.reference=stereo;invalidate();}else{S.decodeModeManual=true;S.decodeStereo=stereo;S.referenceDecode=stereo;renderTransportMode();}syncAudioModes();controls();});}

function applyInputChannels(count){if(S.decodeModeManual||!Number.isInteger(count)||count<1)return;S.decodeStereo=count>=2;if(!S.decodeStereo)S.referenceDecode=false;else if(!S.decodeReferenceManual)S.referenceDecode=true;syncAudioModes();renderTransportMode();}

function checkAutoStop(c,data){if(!S.autoStop||c.stopping||c.autoTriggered||S.capture!==c)return;const channels=Array.isArray(data)?data:[data],seconds=channels[0].length/c.ctx.sampleRate;let level=0;for(const samples of channels){let sum=0,power=0;for(const x of samples){sum+=x;power+=x*x;}level=Math.max(level,Math.sqrt(Math.max(0,power/samples.length-(sum/samples.length)**2)));}const state=c.autoState??={heard:false,active:0,quiet:0};if(!state.heard){state.active=level>=Math.pow(10,-36/20)?state.active+seconds:0;if(state.active>=.25)state.heard=true;return;}state.quiet=level<Math.pow(10,-42/20)?state.quiet+seconds:0;if(state.quiet>=S.autoStopSeconds&&!S.operation){c.autoTriggered=true;notify(t('decode.autoStopped'));void stopCapture();}}
