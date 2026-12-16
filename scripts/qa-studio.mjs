import {strict as assert} from 'node:assert';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname} from 'node:path';
const server=createServer(async(req,res)=>{
 const file=req.url==='/'?'index.html':req.url?.slice(1);
 if (!/^(index\.html|media\/\d+\.(?:jpg|webp|png))$/.test(file||'')){res.writeHead(404).end();return}
 const mime={'.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.html':'text/html; charset=utf-8'};
 try{const buf=await readFile('release/'+file);res.writeHead(200,{'content-type':mime[extname(file)]});res.end(buf)}catch{res.writeHead(404).end()}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
let browser;
try{
 browser=await chromium.launch({headless:true});
 for(const width of [375,768,1440]){
  const page=await browser.newPage({viewport:{width,height:920}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port);
  const click=async h=>{await page.locator('a[href="#'+h+'"]').first().click();await page.waitForURL('**/#'+h)};
  for(const lang of ['zh-CN','en']){
   if(lang==='en') await page.locator('#lang').click();
   assert.equal(await page.locator('html').getAttribute('lang'),lang);
   for(const route of ['top','work','case/ai-gala','case/natgeo-crystal','case/ufo-circular-series','case/circular-matrix-screen','case/titan','case/system-ersha','people','license','apply','project-inquiry','sign-in','privacy']){
    if(route==='case/ai-gala')await page.locator('#results a').first().waitFor();
    await click(route);
    const selector=route.startsWith('case/')?'.detail img':({top:'#featured',work:'#results .project',people:'.people .row',license:'#workflow',apply:'#brief', 'project-inquiry':'#brief','sign-in':'.note',privacy:'.info'})[route];
    await page.locator(selector).first().waitFor();
    if(route.startsWith('case/'))await page.locator('.detail img').evaluate(el=>el.decode());
    if(route==='people')assert.equal(await page.locator('.people .row').count(),7);
    if(route==='work')assert.equal(await page.locator('#results a').count(),6);
    assert.equal(await page.locator('video,audio,iframe,canvas').count(),0);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,lang+' '+width+' '+route);
    if(['top','work','license','people','sign-in'].includes(route))await page.screenshot({path:'qa/'+lang+'-'+width+'-'+route+'.png',fullPage:true});
   }
   console.log('checked',width,lang,'14 views');
  }
  assert.deepEqual(errors,[]);await page.close()
 }
}finally{await browser?.close();server.close()}
