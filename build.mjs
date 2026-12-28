import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {PROFILES} from './src/assets/codec.js';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {pageMarkdown} from './scripts/page-markdown.mjs';
import {guideFigurePath,hasGuideExample,loadTechnicalGuides,writeGuideExample} from './scripts/technical-guides.mjs';
const root=path.dirname(fileURLToPath(import.meta.url));
process.chdir(root);
const config=JSON.parse(fs.readFileSync('site.config.json','utf8'));
export const languages=config.languages,pages=config.pages;
const siteOrigin=(process.env.SITE_ORIGIN||config.origin).replace(/\/$/,'');
const rawBase=process.env.BASE_PATH??config.basePath??'';
const basePath=rawBase==='/'?'':rawBase.replace(/\/$/,'');
if(basePath&&!/^\/[A-Za-z0-9._~-]+(?:\/[A-Za-z0-9._~-]+)*$/.test(basePath))throw Error('Invalid BASE_PATH');
const origin=siteOrigin+basePath;
if(!/^https:\/\/[^/]+$/.test(siteOrigin))throw Error('SITE_ORIGIN must be an HTTPS origin, without a path.');
const indexable=process.env.INDEXABLE===undefined?config.indexable:process.env.INDEXABLE==='1';
const gtmContainerId=process.env.GTM_CONTAINER_ID??config.gtmContainerId??'';
if(gtmContainerId&&!/^GTM-[A-Z0-9]+$/.test(gtmContainerId))throw Error('Invalid GTM_CONTAINER_ID');
const gtmHead=gtmContainerId?`<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmContainerId}');</script>
<!-- End Google Tag Manager -->`:'';
const gtmBody=gtmContainerId?`<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtmContainerId}"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->`:'';
export const route=(lang,page,guide)=>`${lang==='en'?'':`/${lang}`}/${guide?`guide/${guide.pages[lang].slug}/`:page==='home'?'':page+'/'}`;
const technicalGuides=loadTechnicalGuides(languages);
const guideById=new Map(technicalGuides.map(guide=>[guide.id,guide]));
const navigationRoutes=languages.flatMap(lang=>pages.map(page=>({lang,page,path:route(lang,page)})));
const articleRoutes=technicalGuides.flatMap(guide=>languages.filter(lang=>guide.pages[lang])
 .map(lang=>({lang,page:'article',article:guide.id,path:route(lang,'article',guide)})));
const siteRoutes=[...navigationRoutes,...articleRoutes];
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json=v=>JSON.stringify(v).replace(/</g,'\\u003c');
const catalogs=Object.fromEntries(languages.map(l=>[l,JSON.parse(fs.readFileSync(`src/locales/${l}.json`,'utf8'))]));
const keys=Object.keys(catalogs.en).sort();
for(const [lang,d] of Object.entries(catalogs)){
 if(JSON.stringify(Object.keys(d).sort())!==JSON.stringify(keys))throw Error(`Incomplete catalog: ${lang}`);
 for(const k of keys)if(JSON.stringify((d[k].match(/\{\w+\}/g)||[]).sort())!==JSON.stringify((catalogs.en[k].match(/\{\w+\}/g)||[]).sort()))throw Error(`Placeholder mismatch ${lang}/${k}`);
}
const assetHash=createHash('sha256');
for(const file of ['build.mjs','src/assets/app.js','src/assets/style.css']){
 assetHash.update(fs.readFileSync(file));
}
const assetVersion=assetHash.update(JSON.stringify({basePath,catalogs,technicalGuides})).digest('hex').slice(0,16);
const sprite=fs.readFileSync('src/cassette.svg','utf8');
const icon=(type)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${{encode:'M2 5h3v5h8V6l6 6-6 6v-4H5v5H2zM21 3h2v18h-2z',decode:'M1 3h2v18H1zM19 5h3v14h-3v-5h-8v4l-6-6 6-6v4h8z',studio:'M3 4h18v16H3zM6 8v8h4V8zm8 0v8h4V8z'}[type]}"/></svg>`;
function alternatives(page,guide){
 const available=guide?languages.filter(l=>guide.pages[l]):languages;
 const entries=available.map(l=>[l,origin+route(l,page,guide)]);
 return [...entries,['x-default',origin+route('en',page,guide)]];
}

function renderGuide(guide,lang,t){
 const {title,lead,sections,sources}=guide.pages[lang];
 const name='tapebytes-demo';
 const toc=sections.map((section,i)=>`<li><a href="#section-${i+1}" data-guide-section>${escape(section.title)}</a></li>`).join('');
 const chapters=sections.map(({title,paragraphs,bullets,table,figure},i)=>`<section aria-labelledby="section-${i+1}">
  <h2 id="section-${i+1}">${escape(title)}</h2>
  ${paragraphs.map(p=>`<p>${escape(p)}</p>`).join('')}
  ${bullets?.length?`<ul>${bullets.map(item=>`<li>${escape(item)}</li>`).join('')}</ul>`:''}
  ${table?`<div class="guide-data" role="region" aria-labelledby="section-${i+1}" tabindex="0"><table>
   <thead><tr>${table.headers.map(label=>`<th scope="col">${escape(label)}</th>`).join('')}</tr></thead>
   <tbody>${table.rows.map(row=>`<tr>${row.map(cell=>`<td>${typeof cell==='string'?escape(cell):`<a href="${escape(cell.url)}">${escape(cell.label)}</a>`}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`:''}
  ${figure?`<figure class="guide-figure">
   <div class="guide-figure-view" role="region" aria-labelledby="figure-caption-${i+1}" tabindex="0">
    <img data-guide-figure src="${guideFigurePath(figure.asset??guide.id,lang)}" alt="${escape(figure.alt)}" width="1000" height="560" loading="lazy" decoding="async">
   </div>
   <figcaption id="figure-caption-${i+1}">${escape(figure.caption)}</figcaption>
  </figure>`:''}
 </section>`).join('');
 const downloads=hasGuideExample(guide.id)?`<section class="guide-example panel">
  <h2>${t('articles.example')}</h2>
  <div class="actions">
   <a class="button" download href="/examples/${name}.txt">${t('articles.exampleFile')}</a>
   <a class="button" download href="/examples/${name}.wav">${t('articles.exampleWav')}</a>
  </div>
 </section>`:'';
 const references=sources.map(({label,url})=>`<li><a href="${escape(url)}">${escape(label)}</a></li>`).join('');
 const related=guide.related.filter(id=>guideById.get(id).pages[lang]).map(id=>{
  const target=guideById.get(id);
  return `<li><a data-route href="${route(lang,'article',target)}">${escape(target.pages[lang].title)}</a></li>`;
 }).join('');
 const tool=guide.id==='decode-audio'||guide.id==='timing'?'decode':'encode';
 return `<article class="technical-guide">
  <div class="guide-heading">
   <a data-route class="text-link" href="${route(lang,'guide')}">${t('articles.index')}</a>
   <h1>${escape(title)}</h1><p class="page-lead">${escape(lead)}</p>
  </div>
  <div class="guide-layout">
   <nav class="guide-toc" aria-labelledby="guide-toc-title"><h2 id="guide-toc-title">${t('articles.contents')}</h2><ol>${toc}</ol></nav>
   <div class="guide-prose">
    ${downloads}
    ${chapters}
    <section><h2>${t('articles.sources')}</h2><ul>${references}</ul></section>
    ${related?`<section><h2>${t('articles.related')}</h2><ul>${related}</ul></section>`:''}
    <a data-route class="button primary" href="${route(lang,tool)}">${t(tool==='encode'?'guide.calculate':'guide.decodeLink')}</a>
   </div>
  </div>
 </article>`;
}

function renderGuideLibrary(lang,t){
 const cards=technicalGuides.filter(guide=>guide.pages[lang]).map(guide=>{
  const {title,description}=guide.pages[lang];
  return `<li class="panel"><a data-route href="${route(lang,'article',guide)}">${escape(title)}</a><p>${escape(description)}</p></li>`;
 }).join('');
 if(!cards)return `<p><a data-route class="text-link" href="${route('en','guide')}">${t('articles.english')}</a></p>`;
 return `<section class="guide-library" id="technical-guide-index" aria-labelledby="technical-guides"><h2 id="technical-guides">${t('articles.index')}</h2><ul>${cards}</ul></section>`;
}

function render(lang,page,guide){
 const d=catalogs[lang],t=k=>{if(!(k in d))throw Error(`Unknown translation ${k}`);return escape(d[k]);};
 const link=(p,text,cls='button')=>`<a data-route class="${cls}" href="${route(lang,p)}">${text}</a>`;
 const button=(id,key,cls='button',disabled=false)=>`<button type="button" id="${id}" class="${cls}"${disabled?' disabled':''}>${t(key)}</button>`;
 const input=(id,key,options='')=>`<label>${t(key)}<input id="${id}" type="file" ${options}></label>`;
 const guidePanel=(title,content)=>`<section class="panel guide-topic"><div class="window-title"><h2>${title}</h2><i aria-hidden="true">▪ ▪</i></div><div class="panel-body">${content}</div></section>`;
 const cassette=sprite.replace(/aria-label="[^"]*"/,`aria-label="${t('cassette.label')}"`);
 const heading=(prefix)=>`<div class="eyebrow">${t(prefix+'.kicker')}</div><h1>${t(prefix+'.title')}</h1><p class="page-lead">${t(prefix+'.lead')}</p>`;
 const select=(id,key)=>`<label>${t(key)}<select id="${id}"><option value="">${t('studio.default')}</option></select></label>`;
 const audioMode=scope=>`<fieldset class="audio-mode"><legend>${t('audio.mode')}</legend>${['stereo','mono'].map((mode,i)=>`<label><input type="radio" name="${scope}-mode" id="${scope}-${mode}" value="${mode}"${i?'':' checked'}>${t('audio.'+mode)}</label>`).join('')}</fieldset>`;
 const codecControls=()=>`<label>${t('encode.modulation')}<select id="modulation">${PROFILES.map(p=>`<option value="${p.id}">${p.label}</option>`).join('')}</select></label><label>${t('encode.redundancy')}<select id="redundancy">${[1,2,3,5].map(n=>`<option value="${n}">${t('redundancy.'+n)}</option>`).join('')}</select></label><p class="small">${t('encode.profileNote')}</p><label class="check"><input id="reference-encode" type="checkbox" checked>${t('reference.encode')}</label><p class="small">${t('reference.encodeNote')}</p>`;
 const steps=(prefix,n)=>`<ol class="steps">${Array.from({length:n},(_,i)=>`<li>${t(prefix+'.step'+(i+1))}</li>`).join('')}</ol>`;
 let body='';
 if(page==='home')body=`<div class="hero"><div class="hero-copy page-heading"><div class="eyebrow">${t('home.kicker')}</div><h1>${t('home.title')}<br><span>${t('home.highlight')}</span></h1><p class="claim">${t('claim')}</p><p class="intro">${t('home.intro')}</p><div class="actions">${link('encode','▸ '+t('home.create'),'button primary')}${link('decode','↗ '+t('home.recover'))}</div><p class="hero-note"><span class="badge">${t('prototype')}</span>${t('home.note')}</p></div><div class="home-scene panel"><div class="window-title"><span>TAPEBYTES / DATA DECK</span><i aria-hidden="true">▪ ▪</i></div><div class="demo-display"><span>TB / FSK</span><strong>00:00</strong><span>STEREO<br>300 BIT/S</span></div>${cassette}<div class="demo-eq" aria-hidden="true">${Array.from({length:24},(_,i)=>`<i style="--i:${i};--h:${12+(i*17)%32}px"></i>`).join('')}</div><div class="scene-caption"><span>${t('home.demo')}</span></div></div></div><div class="status-strip"><span>■ ${t('local')}</span><span>1200 / 2400 Hz</span><span>CRC32 + SHA-256</span></div><div class="section-heading">${t('home.studio')}<span>01 — 03</span></div><div class="cards">${['encode','studio','decode'].map((p,i)=>`<a data-route class="card" href="${route(lang,p)}"><div class="window-title"><span>0${i+1} / ${t('nav.'+p)}</span><i aria-hidden="true">▪</i></div><div class="panel-body"><span class="card-icon">${icon(p)}</span><h2>${t('nav.'+p)}</h2><p>${t(p==='studio'?'home.cardStudio':'home.'+p)}</p><span class="card-link">${t('home.open')} ↗</span></div></a>`).join('')}</div>`;
 if(page==='encode')body=`<div class="page-heading">${heading('encode')}<div class="encode-path"><span class="current">01 ${t('nav.encode')}</span><span aria-hidden="true">→</span><span>02 ${t('nav.studio')}</span><span aria-hidden="true">→</span><span>03 ${t('nav.decode')}</span></div></div><div class="encode-workspace"><div class="encode-editor"><section class="panel encode-files" aria-labelledby="file-window-title">
 <div class="file-window-title">
  <span class="folder-icon" aria-hidden="true"></span>
  <h2 id="file-window-title">${t('encode.files').replace(/^\d+\.\s*/, '')}</h2>
 </div>
 <div class="file-window-tools">
  <label class="button file-picker"><span class="document-icon" aria-hidden="true"></span>${t('ui.pickFiles')}<input id="files" type="file" multiple aria-label="${t('ui.pickFiles')}"></label>
  <label class="button file-picker"><span class="folder-icon" aria-hidden="true"></span>${t('ui.folder')}<input id="folder" type="file" webkitdirectory multiple></label>
  ${button('demo','ui.exampleFile','button')}
 </div>
 <div class="file-window-content" id="drop">
  <label class="file-folder-view" for="files">
   <span class="open-folder" aria-hidden="true">
    <i class="open-folder-back"></i><i class="open-folder-paper"></i><i class="open-folder-front"></i>
   </span>
   <span>${t('encode.drop')}</span>
  </label>
  <div class="file-window-status" role="status" aria-atomic="true">
   <span>${t('ui.totalSize')} <strong id="file-total">0 B</strong></span>
   <span>${t('ui.files')} <strong id="file-count">0</strong></span>
  </div>
  <div class="file-window-list">
   <table class="file-table">
    <thead><tr><th scope="col">${t('ui.fileName')}</th><th scope="col" class="file-detail">${t('ui.fileExtension')}</th><th scope="col" class="file-detail file-size">${t('ui.fileSize')}</th><th scope="col"><span class="sr-only">${t('ui.removeFile')}</span></th></tr></thead>
    <tbody id="file-list"></tbody>
    <tbody id="files-empty"><tr><td colspan="4">${t('ui.emptyFolder')}</td></tr></tbody>
   </table>
  </div>
 </div>
</section>
<section class="panel encode-settings"><div class="encode-section-title"><span class="step-number">02</span><h2>${t('encode.settings').replace(/^\d+\.\s*/, '')}</h2></div><div class="panel-body"><div class="encode-fields"><label>${t('encode.length')}<select id="tape-length"><option value="30">${t('encode.c60')}</option><option value="45">${t('encode.c90')}</option><option value="15">${t('encode.c30')}</option></select></label><label>${t('encode.modulation')}<select id="modulation">${PROFILES.map(p=>`<option value="${p.id}">${p.label}</option>`).join('')}</select></label><label>${t('encode.redundancy')}<select id="redundancy">${[1,2,3,5].map(n=>`<option value="${n}">${t('redundancy.'+n)}</option>`).join('')}</select></label></div><details class="encode-help"><summary>${t('ui.profileHelp')}</summary><p>${t('encode.profileNote')}</p></details><div class="encode-option">${audioMode('encode')}<label class="check"><input id="reference-encode" type="checkbox" checked><span><strong>${t('audio.reference')}</strong><small>${t('ui.referenceShort')}</small></span></label><details class="encode-help"><summary>${t('ui.connection')}</summary><p>${t('reference.encodeNote')}</p><p>${t('reference.monoNote')}</p></details></div><p id="encode-mode-note" class="small">${t('reference.modeNote')}</p><div class="encode-option"><label class="check"><input id="voice" type="checkbox" checked><span><strong>${t('ui.voice')}</strong><small>${t('encode.voice')}</small></span></label><details class="encode-help"><summary>${t('ui.voicePreview')}</summary><p>“${t('voice.text')}”</p><p>${t('voice.disclaimer')}</p></details></div></div></section>
<details class="panel decode-options encode-turbo">
 <summary>${t('turbo.title')}</summary>
 <div>
  <p class="small">${t('turbo.help')}</p>
  <label for="turbo-rate">${t('encode.modulation')}<select id="turbo-rate"><option value="4800">DQPSK · 4800 bit/s</option><option value="6000" selected>DQPSK · 6000 bit/s</option></select></label>
  <div class="actions">${button('turbo-prepare','turbo.prepare','button primary',true)}${button('turbo-calibration','turbo.calibration','button')}</div>
  <p id="turbo-plan" class="small" role="status" hidden></p>
  <div class="actions">${button('turbo-side-a','turbo.sideA')}${button('turbo-side-b','turbo.sideB')}</div>
 </div>
</details><details class="encode-footnote"><summary>${t('ui.limits')}</summary><p>${t('encode.limitNote')}</p><p>${t('session.note')}</p></details></div><aside class="encode-summary panel" aria-label="${t('ui.summary')}"><div class="encode-section-title"><span class="step-number">03</span><h2>${t('ui.summary')}</h2></div><div class="panel-body"><div class="encode-tape" aria-hidden="true">${cassette}</div><div class="summary-display"><span>${t('ui.duration')}</span><strong id="summary-duration">00:00</strong><span id="summary-mode">${t('reference.mono')}</span></div><div class="summary-stats"><div><span>${t('ui.files')}</span><strong id="summary-size">0 B</strong></div><div><span>${t('ui.side')}</span><strong id="summary-side">30:00</strong></div></div><div class="encode-capacity" aria-live="polite"><strong id="selected-profile"></strong><div id="estimate">${t('encode.select')}</div><progress id="capacity-progress" max="1" value="0" aria-label="${t('capacity.label')}"></progress><div id="capacity-remaining"></div><details class="encode-help"><summary>${t('ui.audioDetails')}</summary><div id="capacity-rate"></div></details></div>${button('generate','encode.generate','button primary',true)}<div id="encode-operation"></div><div id="encode-result" hidden><span class="ready-badge">✓ ${t('ui.ready')}</span><p id="encoded-info"></p><p id="encoded-profile" class="sr-only"></p><div class="encode-result-actions">${link('studio',t('encode.studio'),'button primary')}${button('download-wav','encode.download')}${link('decode',t('encode.verify'),'text-link')}</div></div><p class="encode-local">✓ ${t('decode.localShort')}</p></div></aside></div>`;
 if(page==='studio')body=`<div class="page-heading">${heading('studio')}</div><div class="studio-session"><section class="panel studio-player deck"><div class="decode-panel-heading"><div><span class="decode-overline">${t('studio.output')}</span><h2>${t('studio.deck')}</h2></div><span id="rec-led" class="studio-state">■ ${t('state.idle')}</span></div><div class="panel-body"><div id="studio-empty" class="studio-empty"><span>${t('studio.noFile')}</span>${link('encode',t('nav.encode')+' →','button compact')}</div><div class="studio-stage"><div class="studio-stage-label"><span>TAPEBYTES</span><span id="studio-channel-mode">STEREO / PCM</span></div><div class="studio-cassette">${cassette}</div><div class="studio-routing"><span><b>L</b> ${t('setup.data')}</span><span><b>R</b> <span id="studio-right-role">${t('setup.reference')} · 3 kHz</span></span></div></div><div class="studio-timeline"><div class="transport-display"><span id="transport-status">${t('studio.noFile')}</span><strong id="elapsed">00:00 / 00:00</strong><span id="countdown" aria-live="assertive"></span></div><progress id="play-progress" max="1" value="0" aria-label="${t('process.progress')}"></progress><p id="studio-format" class="small">${t('reference.stereo')}</p></div><div class="studio-scopes"><div><span class="studio-scope-label">${t('studio.waveform')}</span><canvas id="waveform" width="640" height="70" role="img" aria-label="${t('studio.waveform')}"></canvas></div><div><span class="studio-scope-label">${t('studio.spectrum')}</span><canvas id="vu" width="640" height="64" role="img" aria-label="${t('studio.spectrum')}"></canvas></div></div><p class="small studio-meter-note">${t('studio.meterNote')}</p></div></section><aside class="studio-controls"><section class="panel"><div class="studio-step"><span class="step-number">01</span><h2>${t('studio.device')}</h2>${button('devices','setup.refresh','button subtle')}</div><div class="panel-body"><label for="output" class="sr-only">${t('studio.device')}</label><select id="output"><option value="">${t('studio.default')}</option></select><p id="sink-note" class="setup-hint"></p></div></section><section class="panel"><div class="studio-step"><span class="step-number">02</span><h2>${t('setup.calibration')}</h2><span class="tone-spec">1 kHz · 5 s</span></div><div class="panel-body"><div class="studio-gain"><label for="volume">${t('studio.volume')}</label><output id="volume-value" for="volume">100%</output></div><input id="volume" type="range" min="5" max="100" value="100"><div class="range-scale" aria-hidden="true"><span>5%</span><span>100%</span></div><p class="setup-hint">${t('setup.levelHint')}</p>${button('calibrate','setup.play','button studio-tone')}</div></section><section class="panel studio-record"><div class="studio-step"><span class="step-number">03</span><h2>${t('studio.recordTitle')}</h2></div><div class="panel-body"><div class="studio-wav-source">
 <span class="studio-file-icon" aria-hidden="true">∿</span>
 <div class="studio-source-info">
  <strong id="studio-record-empty">${t('studio.recordEmpty')}</strong>
  <div id="studio-record-file" hidden><strong id="studio-wav-name"></strong><small id="studio-wav-meta"></small></div>
 </div>
 <label class="button studio-wav-button"><span id="studio-wav-label">${t('studio.openWav')}</span><input id="studio-wav" type="file" accept=".wav,audio/wav,audio/x-wav"></label>
</div>
<div id="studio-operation"></div>
<div class="studio-record-controls" id="studio-record-controls" hidden>
 <p id="studio-record-hint" class="small" hidden>${t('studio.recordHint')}</p>
 <div id="studio-record-live" class="studio-record-live" hidden>
  <div class="studio-record-status-row"><span id="studio-record-status" role="status"></span><strong id="studio-record-countdown" aria-hidden="true"></strong></div>
  <progress id="studio-record-progress" max="1" value="0" aria-label="${t('process.progress')}" hidden></progress>
 </div>
 ${button('record','studio.playWav','button primary studio-record-command',true)}
 ${button('stop','studio.stop','button studio-record-command studio-stop',true)}
</div></div></section></aside></div><div class="studio-bottom"><details class="studio-connections"><summary>${t('flow.checklist')}</summary>${steps('studio',4)}<p>${t('flow.hardware')}</p></details><div class="studio-next"><div><h2>${t('flow.next')}</h2><p>${t('flow.verify')}</p></div>${link('decode',t('studio.verify')+' →','button')}</div></div><p class="small session-note">${t('studio.experimental')}</p>`;
 if(page==='decode')body=`<div class="page-heading">${heading('decode')}<div class="decode-trust"><span>✓ ${t('decode.localShort')}</span><span>CRC32 + SHA-256</span></div></div><div class="decode-configuration"><div class="decode-input-settings"><div class="monitor-device">${select('input','decode.input')}${button('input-devices','decode.devices','button compact')}</div><p id="input-device-note" class="small" hidden>${t('decode.inputAccess')}</p><div class="monitor-transport"><div class="actions">${button('monitor-start','decode.monitorStart')}${button('monitor-stop','decode.monitorStop')}</div><label class="playback-switch"><input id="input-playback" type="checkbox" disabled><span class="switch-track" aria-hidden="true"></span><span>${t('decode.playback')}</span></label></div><p id="monitor-status" class="small monitor-status" role="status">${t('decode.monitorOff')}</p></div><div class="decode-reference-setting">${audioMode('decode')}<p class="small">${t('audio.auto')}</p><label class="check"><input id="reference-decode" type="checkbox" checked>${t('audio.reference')}</label><p id="decode-mode-note" class="small">${t('reference.modeNote')}</p><details class="encode-help"><summary>${t('ui.connection')}</summary><p>${t('reference.monoNote')}</p></details></div></div><div class="decode-tabs" role="tablist" aria-label="${t('decode.source')}">${['tape','file'].map((source,i)=>`<button type="button" id="decode-tab-${source}" role="tab" aria-controls="decode-source-${source}" aria-selected="${!i}" tabindex="${i?-1:0}">${t('decode.source'+(i?'File':'Tape'))}</button>`).join('')}</div><div class="decode-workspace"><div id="decode-source-tape" role="tabpanel" aria-labelledby="decode-tab-tape"><section class="panel input-monitor"><div class="decode-panel-heading"><div><span class="decode-overline">${t('flow.live')}</span><h2>${t('decode.inputTitle')}</h2></div><span class="badge">STEREO / PCM</span></div><div class="panel-body"><div class="stereo-monitors">${['left','right'].map((ch,i)=>`<section class="signal-screen"><div class="signal-caption"><span>${i?'': '<i id="monitor-led" aria-hidden="true"></i>'}<span${i?' id="right-channel-label"':''}>${t('decode.channel'+(i?'Right':'Left'))}</span></span><strong id="input-level${i?'-right':''}">−∞ dBFS</strong></div><div class="channel-instruments"><canvas class="channel-vu" id="input-vu${i?'-right':''}" width="80" height="240" role="img" aria-label="${t('decode.meter')} · ${ch.toUpperCase()}"></canvas><div class="channel-traces"><canvas id="input-wave${i?'-right':''}" width="960" height="120" role="img" aria-label="${t('decode.wave')} · ${ch.toUpperCase()}"></canvas><canvas id="input-meter${i?'-right':''}" width="640" height="64" role="img" aria-label="${t('decode.spectrumLabel')} · ${ch.toUpperCase()}"></canvas><div class="signal-caption signal-footer"><span>${t('decode.spectrumLabel')}</span><span>0 — 8 kHz</span></div></div></div></section>`).join('')}</div><div class="reference-console" id="reference-console"><span>${t('decode.channelRight')}</span><div class="reference-value"><span>${t('decode.referenceFrequency')}</span><strong id="reference-frequency">— Hz</strong></div><p id="reference-frequency-note">${t('decode.referenceWaiting')}</p></div><div class="capture-transport"><div class="auto-stop-settings"><div class="auto-stop-toggle"><label class="check"><input id="auto-stop" type="checkbox" checked>${t('decode.autoStop')}</label><details class="auto-stop-help"><summary aria-label="${t('decode.autoStop')} · info">ⓘ</summary><p role="tooltip">${t('decode.autoStopNote')}</p></details></div><label>${t('decode.autoStopDelay')}<select id="auto-stop-seconds">${[1,3,5,10,20].map(seconds=>`<option value="${seconds}"${seconds===1?' selected':''}>${seconds} s</option>`).join('')}</select></label></div><div class="actions">${button('capture','decode.capture','button primary')}${button('capture-stop','decode.stop','button',true)}</div><p id="capture-status" class="small">${t('decode.permission')}</p><audio id="captured-player" controls hidden></audio>${button('capture-download','decode.downloadCapture','button compact')}</div></div></section></div><div id="decode-source-file" role="tabpanel" aria-labelledby="decode-tab-file" hidden><section class="panel decode-file"><div class="decode-panel-heading"><div><span class="decode-overline">${t('flow.wav')}</span><h2>${t('decode.file')}</h2></div><span class="decode-file-icon" aria-hidden="true">↥</span></div><div class="panel-body"><p>${t('decode.fileIntro')}</p><label class="drop-zone"><span class="upload-icon" aria-hidden="true">↥</span><b>${t('decode.upload')}</b><span>${t('decode.limits')}</span><input id="wav-input" type="file" accept="audio/wav,.wav"></label>${button('roundtrip','decode.roundtrip','button',true)}<p class="small">${t('decode.roundtripHint')}</p></div></section></div></div><div id="decode-operation"></div><p id="turbo-decode-status" class="small" role="status" hidden></p><div class="decode-explainer"><h2>${t('decode.afterTitle')}</h2><p>${t('decode.afterNote')}</p><span class="integrity-stamp">✓ CRC32 <span>+</span> SHA-256</span></div><details class="decode-options"><summary>${t('decode.options')}</summary><div><p>${t('decode.inputNote')}</p><p>${t('reference.decodeNote')}</p><details class="audio-diagnostics"><summary>${t('decode.audioDiagnostics')}</summary><p id="input-diagnostics" class="small"></p></details><details class="encode-help playback-help"><summary>${t('flow.listen')}</summary><p>${t('decode.playbackNote')}</p></details><p>${t('flow.hardware')}</p><label class="check"><input id="auto-speed" type="checkbox" checked>${t('decode.autoSpeed')}</label><p class="small">${t('decode.speedNote')}</p><p class="small">${t('decode.search')}</p></div></details><section id="decode-result" class="panel results" hidden><div class="window-title">${t('decode.recovered')} <span class="badge">${t('decode.verified')}</span></div><div class="panel-body"><p id="decode-summary"></p><p id="decode-details" class="small"></p><div id="recovered"></div></div></section>`;
 if(page==='guide')body=`<div class="page-heading"><div class="eyebrow">${t('guide.kicker')}</div><h1>${t('guide.title')}</h1></div>${renderGuideLibrary(lang,t)}<div class="two-col">${guidePanel(t('guide.quick'),steps('guide',4)+`<h3>${t('guide.format')}</h3><p>${t('guide.formatText')}</p><p>${t('reference.modeNote')}</p><p>${t('reference.monoNote')}</p><h3>${t('guide.privacy')}</h3><p>${t('guide.privacyText')}</p>`)}${guidePanel(t('guide.works'),`<p>${t('guide.worksText')}</p><h3>${t('guide.limits')}</h3><p>${t('guide.limitsText')}</p><h3>${t('flow.checklist')}</h3><p>${t('flow.hardware')}</p><h3>${t('flow.trouble')}</h3><p>${t('flow.troubleNote')}</p><h3>${t('guide.motion')}</h3><p>${t('guide.motionText')}</p><p class="small">${t('voice.disclaimer')}</p>`)}</div>`;
 if(guide)body=renderGuide(guide,lang,t);
 if(page==='home')body+=`<section class="seo-context"><h2>${t('guide.title')}</h2><p>${t('home.audience')}</p>${link('guide',t('home.guideLink'),'text-link')}</section>`;
 if(page==='guide')body+=`<section class="seo-context">
  <h2>${t('guide.capacity')}</h2><p>${t('guide.capacityText')}</p>
  ${link('encode',t('guide.calculate'),'text-link')}
  <h2>${t('guide.equipment')}</h2><p>${t('guide.equipmentText')}</p>
  <h2>${t('guide.compatibility')}</h2><p>${t('guide.compatibilityText')}</p>
  <h2>${t('guide.dqpsk')}</h2><p>${t('guide.dqpskText')}</p><p>${t('guide.dqpskSteps')}</p>
  <div class="actions">${link('decode',t('guide.decodeLink'),'button')}
  <a class="text-link" href="https://github.com/Silverkron/tapebytes/blob/main/docs/README.md">${t('guide.docsLink')}</a></div>
 </section>`;
 if(page==='404')body=`<div class="eyebrow">404 / TAPEBYTES</div><h1>${t('notfound.title')}</h1><p>${t('notfound.text')}</p>${link('home',t('nav.home'),'button primary')}`;
 const actualPage=page==='404'?'home':page;
 const currentPath=route(lang,actualPage,guide),url=origin+currentPath;
 const article=guide?.pages[lang];
 const title=article?article.title+' — TapeBytes':page==='404'?d['notfound.title']:d['seo.'+page];
 const description=article?.description??d['desc.'+actualPage];
 const alternateEntries=alternatives(actualPage,guide);
 const alternates=alternateEntries.map(([l,href])=>`<link rel="alternate" hreflang="${l}" href="${href}">`).join('');
 const homeUrl=origin+route(lang,'home');
 const siteId=origin+'/#website',appId=homeUrl+'#app',crumbId=url+'#breadcrumb';
 const schema={'@context':'https://schema.org','@graph':[
  {'@type':'WebSite','@id':siteId,name:'TapeBytes',url:origin+'/',inLanguage:languages},
  {'@type':'WebApplication','@id':appId,name:'TapeBytes',url:homeUrl,applicationCategory:'UtilitiesApplication',
   isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},
   operatingSystem:'Web browser',inLanguage:lang,description:d['desc.home']},
 ]};
 if(page!=='404'){
  const webPage={'@type':'WebPage','@id':url+'#webpage',url,name:title,description,inLanguage:lang,
   isPartOf:{'@id':siteId},about:{'@id':appId}};
  if(page!=='home'){
   webPage.breadcrumb={'@id':crumbId};
   schema['@graph'].push({'@type':'BreadcrumbList','@id':crumbId,itemListElement:[
    {'@type':'ListItem',position:1,name:d['nav.home'],item:homeUrl},
    {'@type':'ListItem',position:2,name:d['nav.'+(guide?'guide':page)],item:guide?origin+route(lang,'guide'):url},
    ...(guide?[{'@type':'ListItem',position:3,name:article.title,item:url}]:[]),
   ]});
  }
  if(guide){
   webPage.mainEntity={'@id':url+'#article'};
   schema['@graph'].push({'@type':'TechArticle','@id':url+'#article',headline:article.title,description,inLanguage:lang,
    mainEntityOfPage:{'@id':webPage['@id']},author:{'@type':'Organization',name:'TapeBytes',url:homeUrl},
    image:origin+guideFigurePath(guide.id,lang),citation:article.sources.map(source=>source.url)});
  }
  schema['@graph'].push(webPage);
 }
 const voiceData=fs.readFileSync(`src/assets/audio/${lang}.wav`);let voiceSamples=0;for(let i=12;i+8<=voiceData.length;){const n=voiceData.readUInt32LE(i+4);if(voiceData.toString('ascii',i,i+4)==='data'){voiceSamples=n/2;break;}i+=8+n+(n%2);}const selectedConfig={lang,page,path:page==='404'?null:basePath+currentPath,strings:d,voiceSamples,basePath,assetVersion};
 return `<!doctype html><html lang="${lang}" data-page="${page}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f4f2f8"><title>${escape(title)}</title><meta name="description" content="${escape(description)}"><meta name="robots" content="${indexable&&page!=='404'?'index,follow':'noindex,nofollow'}">${page==='404'?'':`<link rel="canonical" href="${url}">${alternates}`}<meta property="og:type" content="${guide?'article':'website'}"><meta property="og:site_name" content="TapeBytes"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="${d.locale.replace('-','_')}">${alternateEntries.filter(([l])=>l!==lang&&l!=='x-default').map(([l])=>`<meta property="og:locale:alternate" content="${catalogs[l].locale.replace('-','_')}">`).join('')}<meta property="og:image" content="${origin}/social.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="TapeBytes — ${t('claim')}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${origin}/social.png"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="manifest" href="/site.webmanifest"><script>(()=>{let choice='system';try{const saved=localStorage.getItem('tapevault.theme');if(['light','dark','system'].includes(saved))choice=saved;}catch{}document.documentElement.dataset.themeChoice=choice;document.documentElement.dataset.theme=choice==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):choice;})();</script><link rel="stylesheet" href="/style.css?v=${assetVersion}"><script type="application/ld+json">${json(schema)}</script><script id="page-data" type="application/json">${json(selectedConfig)}</script></head><body><a class="skip" href="#main">${t('skip')}</a><header><a data-route class="brand" href="${route(lang,'home')}" aria-label="TapeBytes"><span aria-hidden="true">▣</span> TAPE<span>BYTES</span></a><nav aria-label="${t('nav.label')}">${pages.map(p=>`<a data-route href="${route(lang,p)}"${p===page?' class="active" aria-current="page"':guide&&p==='guide'?' class="active"':''}>${t('nav.'+p)}</a>`).join('')}</nav><div class="header-tools"><div class="languages" role="group" aria-label="${t('nav.language')}">${languages.map(l=>`<a data-route href="${guide&&!guide.pages[l]?route(l,'guide'):route(l,actualPage,guide)}" lang="${l}" hreflang="${l}" title="${escape(catalogs[l].language)}"${l===lang?' aria-current="true"':''}>${l.toUpperCase()}</a>`).join('')}</div><label class="theme-control"><span class="theme-symbol" aria-hidden="true">◐</span><span class="sr-only">${t('theme.label')}</span><select id="theme-mode">${['light','dark','system'].map(mode=>`<option value="${mode}">${t('theme.'+mode)}</option>`).join('')}</select></label></div></header><main id="main" tabindex="-1">${body}<section id="operation" class="operation" hidden aria-live="polite"><div class="operation-line"><span class="process-icon" aria-hidden="true"></span><strong id="operation-label"></strong><span id="operation-value"></span></div><progress id="operation-progress" max="1" aria-label="${t('process.progress')}"></progress>${button('cancel','cancel','button compact')}</section><div id="message" role="status" aria-live="polite" hidden></div></main><footer><span>▣ TAPEBYTES / ${t('claim')}</span><span>${t('footer')}</span></footer><script type="module" src="/app.js?v=${assetVersion}"></script></body></html>`;
}
const withBase=html=>html.replace('<head>','<head>'+gtmHead).replace('<body>','<body>'+gtmBody).replace(/(href|src)="\/(?!\/)/g,(_,attr)=>`${attr}="${basePath}/`);
fs.mkdirSync('dist',{recursive:true});
// Dist is generated output; source assets and every route are rebuilt from src/.
for(const entry of fs.readdirSync('dist'))fs.rmSync(path.join('dist',entry),{recursive:true,force:true});
fs.cpSync('src/assets','dist',{recursive:true});
await writeGuideExample();
const markdownPages=[];
for(const entry of siteRoutes){
 const {lang,page,path:pathname}=entry,guide=guideById.get(entry.article),dir=path.join('dist',pathname),url=origin+pathname;
 const localized=guide?.pages[lang],title=localized?localized.title+' — TapeBytes':catalogs[lang]['seo.'+page];
 const description=localized?.description??catalogs[lang]['desc.'+page];
 const html=withBase(render(lang,page,guide));
 const markdown=pageMarkdown(html,{url,title,description,lang});
 fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,'index.html'),html.replace('</head>',`<link rel="alternate" type="text/markdown" href="${url}index.md"></head>`));
 fs.writeFileSync(path.join(dir,'index.md'),markdown);
 markdownPages.push({lang,url,title,description,markdown});
}
fs.writeFileSync('dist/llms.txt',`# TapeBytes\n\n> Store digital files as audio, record them on cassette and recover verified files in your browser.\n\nAll processing happens locally. Physical tape remains experimental; consult the localized guides for equipment, capacity and compatibility limitations.\n\n`+languages.map(lang=>`## ${catalogs[lang].language} (${lang})\n\n`+markdownPages.filter(p=>p.lang===lang).map(p=>`- [${p.title}](${p.url}index.md): ${p.description}`).join('\n')).join('\n\n')+`\n\n## Complete content\n\n- [All languages](${origin}/llms-full.txt): Full Markdown content for every public page.\n`);
fs.writeFileSync('dist/llms-full.txt','# TapeBytes — all localized pages\n\n'+markdownPages.map(p=>p.markdown).join('\n---\n\n'));
fs.writeFileSync('dist/404.html',withBase(render('en','404')));
fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+siteRoutes.map(r=>
 `<url><loc>${origin+r.path}</loc>${alternatives(r.page,guideById.get(r.article)).map(([l,href])=>`<xhtml:link rel="alternate" hreflang="${l}" href="${href}"/>`).join('')}</url>`
).join('')+'</urlset>');
fs.writeFileSync('dist/robots.txt',`User-agent: *\n${indexable?'Allow: /':'Disallow: /'}\nSitemap: ${origin}/sitemap.xml\n`);
fs.writeFileSync('dist/site.webmanifest',JSON.stringify({name:'TapeBytes',short_name:'TapeBytes',start_url:basePath+'/',display:'standalone',background_color:'#f4f2f8',theme_color:'#f4f2f8',icons:[{src:basePath+'/favicon.svg',sizes:'any',type:'image/svg+xml'}]}));
fs.writeFileSync('dist/favicon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#101322" d="M0 0h32v32H0z"/><path fill="#c4adff" d="M3 7h26v18H3z"/><path fill="#0c1020" d="M6 11h20v10H6z"/><path fill="#c4adff" d="M8 13h5v6H8zm11 0h5v6h-5z"/></svg>');
fs.writeFileSync('dist/routes.json',JSON.stringify(siteRoutes));
console.log(`Built ${siteRoutes.length} localized static pages. Indexable: ${indexable}. Origin: ${origin}`);

fs.writeFileSync('dist/style.css',fs.readFileSync('dist/style.css','utf8').replaceAll("url('/","url('"+basePath+"/"));
fs.writeFileSync('dist/.nojekyll','');
fs.writeFileSync('dist/build-info.json',JSON.stringify({origin:siteOrigin,basePath,indexable,assetVersion}));

if(new URL(siteOrigin).hostname==='tapebytes.lucasciacca.com')fs.writeFileSync('dist/CNAME','tapebytes.lucasciacca.com\n');
