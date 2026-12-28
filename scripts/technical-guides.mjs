import fs from 'node:fs';
import {encodeWav, pack} from '../src/assets/codec.js';

const guideIds=['encode-audio','wav-pcm','decode-audio','capacity','fsk','timing','stereo','redundancy','reed-solomon','dqpsk'];
const guideDirectory=new URL('../src/guides/',import.meta.url);
const slugPattern=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const guideFigurePath=(id,lang)=>`/guide-figures/${id}-${lang}.webp`;

export function loadTechnicalGuides(languages){
 const guides=guideIds.map(id=>{
  const guide=JSON.parse(fs.readFileSync(new URL(id+'.json',guideDirectory),'utf8'));
  if(guide.id!==id||!Array.isArray(guide.related)||guide.related.some(link=>link===id||!guideIds.includes(link))){
   throw Error('Invalid guide metadata: '+id);
  }
  return guide;
 });
 const slugs=new Set();
 for(const guide of guides)for(const lang of languages){
  const page=guide.pages[lang];
  const slug=lang+'/'+page?.slug;
  if(!page||!slugPattern.test(page.slug)||slugs.has(slug)||!page.title||!page.description||!page.lead||!Array.isArray(page.sections)||page.sections.length<5||!page.sources?.length){
   throw Error('Invalid guide page: '+guide.id+' / '+lang);
  }
  slugs.add(slug);
  if(!page.sections.some(section=>section.figure&&!section.figure.asset)){
   throw Error('Missing article figure: '+guide.id+' / '+lang);
  }
  const sourceUrls=new Set();
  for(const source of page.sources){
   if(!source.label||new URL(source.url).protocol!=='https:')throw Error('Invalid guide source: '+guide.id+' / '+lang);
   sourceUrls.add(source.url);
  }
  for(const section of page.sections){
   if(!section.title||!section.paragraphs?.length||section.table?.rows.some(row=>row.length!==section.table.headers.length)){
    throw Error('Invalid guide section: '+guide.id+' / '+lang);
   }
   for(const row of section.table?.rows??[])for(const cell of row){
    if(typeof cell!=='string'&&(!cell?.label||!sourceUrls.has(cell.url))){
     throw Error('Invalid guide table link: '+guide.id+' / '+lang+' / '+section.title);
    }
   }
   if(section.figure){
    const {asset=guide.id,alt,caption}=section.figure;
    if(typeof asset!=='string'||!slugPattern.test(asset)||!alt?.trim()||!caption?.trim()||
       !fs.existsSync(new URL('../src/assets'+guideFigurePath(asset,lang),import.meta.url))){
     throw Error('Invalid guide figure: '+guide.id+' / '+lang+' / '+section.title);
    }
   }
  }
 }
 return guides;
}

export const hasGuideExample=id=>['encode-audio','wav-pcm','decode-audio'].includes(id);

export async function writeGuideExample(){
 const name='tapebytes-demo';
 const bytes='TapeBytes demo\n';
 const archive=await pack([new File([bytes],name+'.txt',{type:'text/plain'})]);
 const {wav}=encodeWav(archive.payload,undefined,undefined,{profile:'fsk1200'});
 fs.mkdirSync('dist/examples',{recursive:true});
 fs.writeFileSync('dist/examples/'+name+'.txt',bytes);
 fs.writeFileSync('dist/examples/'+name+'.wav',new Uint8Array(wav));
}
