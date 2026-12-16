// Output remains plain HTML. The authored process, full facts and contacts stay in place.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
const home=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..')
const esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pair=(zh,en)=>'<span class="lang-zh">'+esc(zh)+'</span><span class="lang-en">'+esc(en)+'</span>'
function replace(s,re,value){
  assert.equal([...s.matchAll(new RegExp(re.source,'g'))].length,1,'Missing or duplicate block '+re)
  return s.replace(re,()=>value)
}
export function renderCases(root,doc) {
  const {order,cases}=doc
  const read=f=>fs.readFileSync(path.join(root,f),'utf8')
  assert.equal(doc.schema,'studio.cases.v1')
  assert.deepEqual([...new Set(order)].sort(),Object.keys(cases).sort())
  assert.equal(order.length,Object.keys(cases).length)
  const index=read('index.html'), out={}, cards=[]
  const pattern=/<a class="project" data-project="([a-z0-9-]+)"[^>]*>[\s\S]*?<\/a>/g
  const existing=[...index.matchAll(pattern)]
  assert.equal(existing.length,order.length)
  const num=i=>String(i).padStart(2,'0')
  order.forEach((id,i)=>{
    const c=cases[id], prior=existing.find(m=>m[1]===id)?.[0]
    assert.match(c.file,/^work\/[a-z0-9-]+\.html$/)
    assert.ok(prior?.includes('href="'+c.file+'"'))
    for(const v of [c.zh,c.en,c.summary,c.summaryEn])assert.ok(typeof v==='string'&&v.trim())
    for(const media of [c.cover,c.hero,...c.images]){
      assert.ok(c.images.includes(media)&&media.startsWith('VIRTURA_WEBSITE_ASSETS/')&&!media.includes('..')&&fs.existsSync(path.join(root,media)),id+' media: '+media)
    }
    const title='<span class="lang-zh">'+esc(c.cardZh||c.zh)+'<span class="sub">'+esc(c.sub)+'</span></span><span class="lang-en">'+esc(c.cardEn||c.en)+'</span>'
    const card=replace(prior,/<div class="title">[\s\S]*?<\/div>/,'<div class="title">'+title+'</div>')
    cards.push(card.replace(/(<img\b[^>]*?\bsrc=")[^"]+"/,(_,start)=>start+esc(c.cover)+'"'))
    let page=read(c.file)
    page=replace(page,/<h1 class="hero-title">[\s\S]*?<\/h1>/,'<h1 class="hero-title"><span class="lang-zh">'+esc(c.zh)+'<span class="en">'+esc(c.heroSub||c.en)+'</span></span><span class="lang-en">'+esc(c.en)+'</span></h1>')
    page=replace(page,/<p class="intro(?: long)?">[\s\S]*?<\/p>/,page.match(/<p class="intro(?: long)?">/)[0]+pair(c.summary,c.summaryEn)+'</p>')
    page=page.replace(/(<img [^>]*class="hero-media"[^>]*src=")[^"]+"/,(_,start)=>start+'../'+esc(c.hero)+'"')
    for(const [lang,title] of [['zh',c.zh],['en',c.en]])page=page.replace(new RegExp('data-title-'+lang+'="[^"]+"'),()=> 'data-title-'+lang+'="'+esc(title)+' — VIRTURA"')
    page=replace(page,/<title>[^<]*<\/title>/,'<title>'+esc(c.en)+' — VIRTURA</title>')
    const count=num(i+1)+' / '+num(order.length)
    page=page.replace(/(<div class="hero-top"><span>)[\s\S]*?(<\/span><span class="asset-state">)/,(_,a,b)=>a+pair('项目 '+count,'Project '+count)+b)
    const neighbor=(step,label,en)=>{
      const target=cases[order[(i+step+order.length)%order.length]]
      return '<a href="'+path.basename(target.file)+'"><span class="project-nav-label">'+pair(label,en)+'</span><span class="project-nav-title">'+pair(target.zh,target.sub||target.en)+'</span></a>'
    }
    out[c.file]=replace(page,/<footer class="project-nav">[\s\S]*?<\/footer>/,'<footer class="project-nav">'+neighbor(-1,'上一个项目','Previous')+neighbor(1,'下一个项目','Next')+'</footer>')
  })
  let j=0
  out['index.html']=index.replace(pattern,()=>cards[j++])
  return out
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const files=renderCases(home,JSON.parse(fs.readFileSync(home+'/data/cases.json')))
 for(const [name,text] of Object.entries(files)){
   if(process.argv.includes('--write')) fs.writeFileSync(home+'/'+name,text)
   else assert.equal(fs.readFileSync(home+'/'+name,'utf8')===text,true,name+' out of date, run node scripts/cases.mjs --write')
 }
 console.log('Studio cases and navigation verified:',Object.keys(files).length)
}
