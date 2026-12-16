import {strict as assert} from 'node:assert';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname} from 'node:path';
const server=createServer(async(req,res)=>{
 const file=req.url==='/'?'index.html':req.url?.slice(1);
 if (!['look.css','look.js'].includes(file)&&!/^(index\.html|media\/[0-9a-f]+\.(?:jpg|jpeg|gif|webp|png))$/.test(file||'')){res.writeHead(404).end();return}
 const mime={'.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.webp':'image/webp','.html':'text/html; charset=utf-8'};
 try{const buf=await readFile('release/'+file);res.writeHead(200,{'content-type':mime[extname(file)]});res.end(buf)}catch{res.writeHead(404).end()}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
let browser;
try{
 browser=await chromium.launch({headless:true});
 for(const width of [375,768,1440]){
  const page=await browser.newPage({viewport:{width,height:920}}),errors=[];
  page.setDefaultTimeout(8000);page.on('pageerror',e=>errors.push(e.message));
  const base='http://127.0.0.1:'+server.address().port+'/';
  await page.goto(base);
  for(const lang of ['zh-CN','en']){
   if(lang==='en') await page.locator('#lang').click();
   assert.equal(await page.locator('html').getAttribute('lang'),lang);
   for(const route of ['top','work','case/timer','case/drop-flow','case/titan','case/control-uptime-protocol','case/desire-machining-center','case/observation-and-symbiosis','case/ai-gala','case/natgeo-crystal','case/ufo-circular-series','case/circular-matrix-screen','case/system-ersha','people','person/ewan','practice','license','apply','project-inquiry','sign-in','privacy']){
    await page.goto(base+'#'+route);
    const selector=route.startsWith('case/')?'.detail img':({top:'#featured',work:'#results .arttile',people:'.people .personlink','person/ewan':'.artistbody',practice:'.skills',license:'#workflow',apply:'#brief', 'project-inquiry':'#brief','sign-in':'.note',privacy:'.info'})[route];
    await page.locator(selector).first().waitFor();
    await page.evaluate(async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))});
    if(route==='case/titan'){
     assert.equal(await page.locator('.album img').count(),4);
     await page.locator('.detail button').click();await page.locator('dialog[open] #next').click();
     await page.locator('dialog #photo img').evaluate(el=>el.decode());await page.keyboard.press('Escape');
    }
    if(route==='people')assert.equal(await page.locator('.people .personlink').count(),12);
    if(route==='work')assert.equal(await page.locator('#results a').count(),11);
    assert.equal(await page.locator('video,audio,iframe,canvas').count(),0);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,lang+' '+width+' '+route);
    if(['top','work','license','people','sign-in','case/titan'].includes(route))await page.screenshot({path:'qa/'+lang+'-'+width+'-'+route.replace('/','-')+'.png',fullPage:true});
   }
   for(const mode of ['a','b','c','d']){
    await page.goto(base+'#'+mode);await page.locator('.edition03').first().waitFor();
    await page.locator('#edbar a[href="#'+mode+'"][aria-current=page]').waitFor();
    const verify=async where=>{
     const results=await page.evaluate(async()=>{
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      await document.fonts.ready;
      await Promise.all([...document.images].map(im=>{im.loading='eager';return im.decode()}));
      return [document.documentElement.scrollWidth,innerWidth,document.querySelectorAll('video,audio,canvas,iframe').length,document.body.innerText.includes('undefined'),[...document.querySelectorAll('main img')].filter(i=>getComputedStyle(i).objectFit==='cover'||!i.naturalWidth).length]
     });
     console.log(width,lang,where,results);assert(results[0]<=results[1]+1);assert.deepEqual(results.slice(2),[0,false,0]);
    };
    await verify(mode);
    const bg=await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor);
    assert.equal(bg,({a:'rgb(11, 11, 11)',b:'rgb(246, 243, 235)',c:'rgb(233, 239, 246)',d:'rgb(252, 252, 250)'})[mode]);
    await page.screenshot({path:'qa/'+lang+'-'+width+'-'+mode+'.png',fullPage:true});
    if(mode==='a'){
     await page.locator('#nextA').click();await page.locator('[data-part="1"][aria-pressed=true]').waitFor();
     await page.locator('#prevA').click();await page.locator('.photoA').click();await page.locator('dialog[open] #next').click();await page.keyboard.press('Escape');await page.locator('.storyA a').click();await page.locator('.detail').waitFor();await page.goBack();await page.locator('.screenA').waitFor();
    }else if(mode==='b'){
     await page.locator('#indexB [data-name="sihui"]').click();
     await page.locator('[data-piece="drop-flow"]').click();await page.locator('.crossB [data-name="hao"]').click();await page.locator('[data-piece="drop-flow"][aria-pressed=true]').waitFor();await verify('cross-link');
     await page.locator('#indexB [data-name="lin"]').click();await page.locator('.typeB').waitFor();await verify('profile');
    }else if(mode==='c'){
     for(let i=0;i<6;i++){
      await page.locator('[data-doc="'+i+'"]').click();await page.locator('[data-stage="3"]').click();await verify('plate '+i)
     }
    }else{
     assert.equal(await page.locator('[data-sheet]').count(),24);
     for(const filter of ['live','study','detail','all']){
      await page.locator('[data-kind="'+filter+'"]').click();await verify(filter)
     }
     await page.locator('[data-sheet="0"]').click();await page.locator('dialog #next').click();await page.keyboard.press('Escape')
    }
   }
   console.log('checked',width,lang,'21 views');
  }
  assert.deepEqual(errors,[]);await page.close()
 }
}finally{await browser?.close();server.close()}
