// Converts the generator's controlled, static main content, not arbitrary HTML.
export function pageMarkdown(html,{url,title,description,lang}){
 const content=html.match(/<main\b[^>]*>([\s\S]*?)<section id="operation"/)[1];
 const plain=s=>s.replace(/<[^>]*>/g,' ').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
 const links=s=>s.replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g,(_,href,body)=>` [${plain(body).trim()}](${new URL(plain(href),url).href}) `);
 const text=content
  .replace(/<(svg|canvas|script|select|button)\b[^>]*>[\s\S]*?<\/\1>/g,'')
  .replace(/<(span|i)\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/\1>/g,'')
  .replace(/<input\b[^>]*>/g,'')
  .replace(/<img\b[^>]*src="([^"]+)"[^>]*alt="([^"]+)"[^>]*>/g,(_,src,alt)=>
   `\n\n![${plain(alt)}](${new URL(plain(src),url).href})\n\n`)
  .replace(/<br\s*\/?\s*>/g,' ')
  .replace(/<table\b[^>]*>([\s\S]*?)<\/table>/g,(_,table)=>{
   const rows=Array.from(table.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g),row=>
    Array.from(row[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/g),cell=>plain(links(cell[1])).trim().replace(/\|/g,'\\|')));
   if(!rows.length)return '';
   const border=rows[0].map(()=> '---');
   return '\n\n'+[rows[0],border,...rows.slice(1)].map(row=>'| '+row.join(' | ')+' |').join('\n')+'\n\n';
  })
  .replace(/<a\b[^>]*href="[^"]+"[^>]*>[\s\S]*?<\/a>/g,links)
  .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g,(_,level,body)=>`\n\n${'#'.repeat(Number(level))} ${plain(body)}\n\n`)
  .replace(/<li\b[^>]*>/g,'\n- ')
  .replace(/<\/(?:p|div|section|aside|details|summary|ol|ul|label|progress|figcaption)>/g,'\n\n')
  .replace(/<[^>]*>/g,' ');
 return `<!-- Language: ${lang} -->\n\nSource: ${url}\n\n${title}\n\n${description}\n\n${plain(text).replace(/[ \t]+/g,' ').replace(/ *\n */g,'\n').replace(/\n{3,}/g,'\n\n').trim()}\n`;
}
