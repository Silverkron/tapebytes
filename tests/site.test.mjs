import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../dist/'+p,import.meta.url),'utf8');
const siteConfig=JSON.parse(fs.readFileSync(new URL('../site.config.json',import.meta.url),'utf8'));
const expectedArticles=['encode-audio','wav-pcm','decode-audio','capacity','fsk','timing','stereo','redundancy','reed-solomon','dqpsk'];
const guidePage=route=>route.article
 ? JSON.parse(fs.readFileSync(new URL('../src/guides/'+route.article+'.json',import.meta.url),'utf8')).pages[route.lang]
 : null;
test('local and CI defaults enable public indexing',()=>{
 const config=JSON.parse(fs.readFileSync(new URL('../site.config.json',import.meta.url),'utf8'));
 assert.equal(config.indexable,true);
 const workflow=fs.readFileSync(new URL('../.github/workflows/static-pages.yml',import.meta.url),'utf8');
 assert.ok(workflow.includes("vars.INDEXABLE || '1'"));
});
test('AI discovery links reach all localized Markdown pages with the same public content',()=>{
 const info=JSON.parse(read('build-info.json')),routes=JSON.parse(read('routes.json'));
 const index=read('llms.txt'),full=read('llms-full.txt');
 assert.equal((index.match(/index\.md\)/g)||[]).length,routes.length);
 for(const r of routes){
  const url=info.origin+info.basePath+r.path,html=read(r.path.slice(1)+'index.html'),markdown=read(r.path.slice(1)+'index.md');
  const strings=JSON.parse(html.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]).strings;
  assert.ok(html.includes(`rel="alternate" type="text/markdown" href="${url}index.md"`));
  assert.ok(index.includes(`(${url}index.md)`));
  assert.ok(markdown.includes(`Source: ${url}`));
  assert.match(markdown,/^# .+/m);
  assert.ok(full.includes(markdown));
  assert.doesNotMatch(markdown,/<\/?(?:script|svg|input|button|canvas)\b/);
  if(r.page==='guide')for(const key of ['capacityText','equipmentText','compatibilityText','limitsText','dqpskText','dqpskSteps','worksText'])assert.ok(markdown.includes(strings['guide.'+key]));
  for(const [,href] of markdown.matchAll(/\]\((https:\/\/[^)]+)\)/g)){
   if(r.page==='guide'&&href==='https://github.com/Silverkron/tapebytes/blob/main/docs/README.md')continue;
   if(guidePage(r)?.sources.some(source=>source.url===href))continue;
   assert.ok(href.startsWith(info.origin+info.basePath+'/'),href);
   const target=new URL(href);
   const local=target.pathname.slice(info.basePath.length+1);
   assert.ok(fs.existsSync(new URL('../dist/'+local+(target.pathname.endsWith('/')?'index.html':''),import.meta.url)),href);
   if(target.pathname===new URL(url).pathname&&target.hash)assert.ok(html.includes(`id="${target.hash.slice(1)}"`));
  }
 }
 assert.ok(index.includes(`(${info.origin}${info.basePath}/llms-full.txt)`));
 assert.ok(!fs.existsSync(new URL('../dist/404.md',import.meta.url)));
});
test('localized pages with reciprocal SEO and valid internal links',()=>{
 const info=JSON.parse(read('build-info.json')),routes=JSON.parse(read('routes.json'));
 const site=info.origin+info.basePath,paths=new Set(routes.map(r=>info.basePath+r.path));
 const titles=new Set(),descriptions=new Set();
 const sitemapEntries=new Map(Array.from(read('sitemap.xml').matchAll(/<url><loc>([^<]+)<\/loc>(.*?)<\/url>/g),match=>match.slice(1)));
 assert.equal(routes.length,siteConfig.languages.length*(siteConfig.pages.length+expectedArticles.length));
 assert.equal(sitemapEntries.size,routes.length);
 for(const r of routes){
  const html=read(r.path.slice(1)+'index.html');
  assert.ok(html.includes(`lang="${r.lang}"`));
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1);
  const title=html.match(/<title>(.*?)<\/title>/)[1];
  const description=html.match(/<meta name="description" content="([^"]+)">/)[1];
  assert.ok(!titles.has(title));
  assert.ok(!descriptions.has(description));
  titles.add(title);
  descriptions.add(description);
  const equivalents=routes.filter(target=>target.page===r.page&&target.article===r.article).map(target=>[target.lang,site+target.path]);
  const defaultUrl=equivalents.find(([lang])=>lang==='en')[1];
  const alternates=Array.from(html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g),match=>match.slice(1));
  assert.deepEqual(alternates,[...equivalents,['x-default',defaultUrl]]);
  const sitemapEntry=sitemapEntries.get(site+r.path);
  assert.ok(sitemapEntry);
  const sitemapAlternates=Array.from(sitemapEntry.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g),match=>match.slice(1));
  assert.deepEqual(sitemapAlternates,alternates);
  assert.ok(html.includes(`name="robots" content="${info.indexable?'index,follow':'noindex,nofollow'}"`));
  assert.ok(html.includes(`rel="canonical" href="${site+r.path}"`));
  for(const [,href] of html.matchAll(/<a[^>]*data-route[^>]*href="([^"]+)"/g))assert.ok(paths.has(href),href);
 }
 assert.equal((read('sitemap.xml').match(/<loc>/g)||[]).length,routes.length);assert.ok(read('robots.txt').includes(info.indexable?'Allow: /':'Disallow: /'));assert.match(read('404.html'),/noindex/);
});
test('all five localized voice assets contain PCM audio',()=>{for(const l of ['en','it','es','de','fr']){const b=fs.readFileSync(new URL(`../dist/audio/${l}.wav`,import.meta.url));assert.equal(b.toString('ascii',0,4),'RIFF');assert.ok(b.length>192000);}});
test('capture flush ends processing at exact sample boundary without duplication',()=>{
 let Processor;const messages=[];class Base{constructor(){this.port={postMessage:v=>messages.push(typeof v==='string'?v:Array.from(v))};}}
 vm.runInNewContext(read('capture.js'),{AudioWorkletProcessor:Base,registerProcessor:(_,c)=>Processor=c,Float32Array});
 for(const length of [0,128,4096,4224]){messages.length=0;const p=new Processor(),samples=Float32Array.from({length},(_,i)=>i);p.process([[samples]]);p.port.onmessage({data:'flush'});assert.equal(p.process([[new Float32Array(128)]]),false);p.port.onmessage({data:'flush'});assert.equal(messages.filter(x=>x==='flushed').length,1);assert.deepEqual(messages.filter(Array.isArray).flat(),Array.from(samples));}
});

test('stereo reference defaults and removal of the Test screen in all languages',()=>{
 const routes=JSON.parse(read('routes.json'));assert.ok(routes.every(r=>r.page!=='benchmark'));
 for(const lang of ['en','it','es','de','fr']){const prefix=lang==='en'?'':lang+'/';for(const page of ['encode','decode']){const html=read(prefix+page+'/index.html');assert.match(html,new RegExp('id="reference-'+page+'" type="checkbox" checked'));assert.ok(!html.includes('href="/'+prefix+'benchmark/"'));}}
 const app=read('app.js');assert.match(app,/reference:true,referenceDecode:true/);
});

test('static resources and manifests respect the deployment base path',()=>{
 const {basePath,origin,assetVersion}=JSON.parse(read('build-info.json'));
 assert.match(assetVersion,/^[a-f0-9]{16}$/);
 for(const {path} of JSON.parse(read('routes.json'))){
  const html=read(path.slice(1)+'index.html');
  for(const [,url] of html.matchAll(/(?:href|src)="(\/[^"#]*)"/g)){
   assert.ok(url.startsWith(basePath+'/'),url);
   const local=url.slice(basePath.length+1);
   assert.ok(fs.existsSync(new URL('../dist/'+local+(url.endsWith('/')?'index.html':''),import.meta.url)),url);
  }
  const data=JSON.parse(html.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
  assert.equal(data.basePath,basePath);
  assert.equal(data.assetVersion,assetVersion);
  assert.ok(html.includes(`href="${basePath}/style.css?v=${assetVersion}"`));
  assert.ok(html.includes(`src="${basePath}/app.js?v=${assetVersion}"`));
 }
 assert.ok(read('style.css').includes(`url('${basePath}/fonts/`));
 assert.equal(JSON.parse(read('site.webmanifest')).start_url,basePath+'/');
 assert.ok(read('sitemap.xml').includes(origin+basePath+'/it/decode/'));
});

test('public identity, structured data and voice destination agree across all locales',()=>{
 for(const route of JSON.parse(read('routes.json'))){
  const {path,lang,page}=route;
  const article=guidePage(route);
  const html=read(path.slice(1)+'index.html');
  assert.doesNotMatch(html,/TapeVault|TAPEVAULT|tapevault\.com/);
  const graph=JSON.parse(html.match(/type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  assert.equal(graph.find(x=>x['@type']==='WebSite').name,'TapeBytes');
  assert.equal(graph.find(x=>x['@type']==='WebApplication').offers.price,'0');
  const data=JSON.parse(html.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
  assert.match(data.strings['voice.text'],/tapebytes.*lucasciacca/);
  const webPage=graph.find(x=>x['@type']==='WebPage');
  const canonical=html.match(/rel="canonical" href="([^"]+)"/)[1];
  assert.equal(webPage.url,canonical);
  assert.equal(webPage.inLanguage,lang);
  assert.equal(webPage.name,article?article.title+' — TapeBytes':data.strings['seo.'+page]);
  assert.equal(webPage.description,article?.description??data.strings['desc.'+page]);
  const breadcrumbs=graph.find(x=>x['@type']==='BreadcrumbList');
  if(page==='home')assert.equal(breadcrumbs,undefined);
  else{
   assert.equal(webPage.breadcrumb['@id'],breadcrumbs['@id']);
   assert.deepEqual(breadcrumbs.itemListElement.map(item=>item.position),article?[1,2,3]:[1,2]);
   assert.equal(breadcrumbs.itemListElement.at(-1).item,canonical);
  }
  if(page==='guide'){
   assert.ok(html.includes(data.strings['guide.capacity']));
   assert.ok(html.includes(data.strings['guide.dqpsk']));
   assert.ok(html.includes(`<h2>${data.strings['guide.works']}</h2>`));
   assert.ok(html.includes('https://github.com/Silverkron/tapebytes/blob/main/docs/README.md'));
  }
 }
 const info=JSON.parse(read('build-info.json'));
 if(info.origin==='https://tapebytes.lucasciacca.com')assert.equal(read('CNAME').trim(),'tapebytes.lucasciacca.com');
});


test('all technical guides are indexed in each site language with localized figures and working cross-links',()=>{
 const routes=JSON.parse(read('routes.json')),info=JSON.parse(read('build-info.json'));
 const articles=routes.filter(r=>r.article);
 assert.deepEqual([...new Set(articles.map(r=>r.article))].sort(),[...expectedArticles].sort());
 for(const lang of siteConfig.languages){
  const guide=routes.find(r=>r.lang===lang&&r.page==='guide');
  const index=read(guide.path.slice(1)+'index.html');
  assert.equal(articles.filter(r=>r.lang===lang).length,expectedArticles.length);
  for(const entry of articles.filter(r=>r.lang===lang)){
   const current=guidePage(entry);
   const html=read(entry.path.slice(1)+'index.html'),markdown=read(entry.path.slice(1)+'index.md');
   assert.ok(index.includes(`href="${info.basePath+entry.path}"`),entry.path);
   const headings=Array.from(html.matchAll(/<h2 id="(section-\d+)">/g),match=>match[1]);
   assert.equal(headings.length,current.sections.length,entry.path);
   const english=guidePage(articles.find(route=>route.article===entry.article&&route.lang==='en'));
   assert.deepEqual(current.sections.map(figureAsset),english.sections.map(figureAsset),entry.path);
   assert.ok(headings.length>=5,entry.path);
   for(const id of headings)assert.ok(html.includes(`href="#${id}"`),entry.path);
   if(current.sections.some(section=>section.table))assert.match(markdown,/^\| --- \|/m);
   const graph=JSON.parse(html.match(/type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
   const techArticle=graph.find(node=>node['@type']==='TechArticle');
   assert.equal(techArticle.headline,current.title);
   assert.deepEqual(techArticle.citation,current.sources.map(source=>source.url));
   assert.equal(techArticle.image,`${info.origin+info.basePath}/guide-figures/${entry.article}-${lang}.webp`);
   const chapters=[...html.matchAll(/<section aria-labelledby="section-(\d+)">([\s\S]*?)<\/section>/g)];
   const figures=current.sections.filter(section=>section.figure);
   assert.equal((html.match(/<img data-guide-figure /g)||[]).length,figures.length);
   for(const [index,{figure,table}] of current.sections.entries()){
    const chapter=chapters[index][2];
    for(const cell of table?.rows.flat()??[]){
     if(typeof cell==='string')continue;
     assert.ok(chapter.includes(`href="${cell.url}"`));
     assert.ok(markdown.includes(`[${cell.label}](${cell.url})`));
    }
    assert.equal(chapter.includes('<img data-guide-figure '),Boolean(figure));
    if(!figure)continue;
    const figurePath=`/guide-figures/${figure.asset??entry.article}-${lang}.webp`;
    const figureUrl=info.origin+info.basePath+figurePath;
    assert.ok(chapter.includes(`src="${info.basePath+figurePath}"`));
    assert.ok(chapter.includes(`alt="${figure.alt.replaceAll('&','&amp;')}"`));
    assert.ok(chapter.includes(figure.caption));
    assert.ok(markdown.includes(`![${figure.alt}](${figureUrl})`));
    assert.ok(markdown.includes(figure.caption));
    const image=fs.readFileSync(new URL('../dist'+figurePath,import.meta.url));
    assert.equal(image.toString('ascii',8,12),'WEBP');
   }
   if(['encode-audio','wav-pcm','decode-audio'].includes(entry.article)){
    for(const extension of ['txt','wav'])assert.ok(html.includes(`href="${info.basePath}/examples/tapebytes-demo.${extension}"`));
   }
  }
 }
 assert.equal(articles.length,expectedArticles.length*siteConfig.languages.length);
});

function figureAsset({figure}){
 return figure ? (figure.asset??'article') : null;
}

test('the published documentation example decodes to the downloadable text',async()=>{
 const {decode,unpack}=await import('../dist/codec.js');
 const bytes=fs.readFileSync(new URL('../dist/examples/tapebytes-demo.wav',import.meta.url));
 const wav=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 assert.equal(wav.getUint16(22,true),1);
 assert.equal(wav.getUint32(24,true),48000);
 assert.equal(wav.getUint16(34,true),16);
 const samples=Float32Array.from({length:(bytes.length-44)/2},(_,i)=>wav.getInt16(44+2*i,true)/32768);
 const decoded=decode(samples);
 assert.equal(decoded.profile,'fsk1200');
 assert.equal(decoded.redundancy,1);
 const [file]=await unpack(decoded.payload);
 assert.equal(file.name,'tapebytes-demo.txt');
 assert.equal(new TextDecoder().decode(file.bytes),read('examples/tapebytes-demo.txt'));
});
