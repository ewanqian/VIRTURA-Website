// WEB-14. Four isolated homepage studies, all drawing on the public R02 records.
const fromWork = id => SITE.projects.find(a=>a.id===id);
const fromName = id => SITE.people.find(a=>a.id===id);
const ref = (id,n) => fromWork(id).media[n];
const toProject = (id,label,cls='')=>link('case/'+id,label,cls);
const toArtist = (id,label,cls='')=>link('person/'+id,label,cls);
const ph=(id,n,fast=false)=>{const m=ref(id,n);return imageTag(m.path,en?m.en:m.caption,!fast)};
const headName=p=>nameOf(p);
const named=id=>headName(fromName(id));
const itemTitle=id=>({titan:'TITAN',timer:t('控时者','TIMER'),'drop-flow':t('滴流','Drop Flow'),'ai-gala':t('中国·AI 盛典','China AI Gala'),'ufo-circular-series':t('环幕音画系列','Circular screen series'),'control-uptime-protocol':t('控制：续航协议','The Uptime Protocol'),'circular-matrix-screen':'CONTROL CLUB / MISSING SIGNALS','natgeo-crystal':t('矿晶空间影像','Crystal Landscape'),'system-ersha':'SYSTEM × ERSHA'})[id]||bi(fromWork(id),'title');
const altNames=()=>[t('作品现场','On stage'),t('创作网络','People'),t('制作过程','Process'),t('图像档案','Plates')];
const ids=['a','b','c','d'];

const state03={part:0,who:'sihui',piece:'timer',process:0,filter:'all',current:'a'};
const chosen=(cond)=>' aria-pressed="'+String(!!cond)+'"';
const readMore=(id,label)=>toProject(id,label+' <i>↗</i>','goto');
const titleRow=(l,r)=>`<div class="tit03"><h2>${l}</h2>${r}</div>`;
const jumpBtn=(arr,k,v,name)=>`<button type="button" data-${k}="${v}"${chosen(arr===v)}>${name}</button>`;
const roster=arr=>arr.map(k=>toArtist(k,named(k))).join('<span> / </span>');
const org=()=>t('由青年艺术家主导的跨学科艺术团队与创意网络。','An interdisciplinary collective and creative network led by young artists.');
const editionsBar=()=>{
 const active=state03.current;
 
 $('#edbar').innerHTML=`<div class="proofin"><span class="issue">R03　/　${t('选稿','PREVIEW')}</span><div>${ids.map((k,i)=>`<a href="#${k}" ${k===active?'aria-current="page"':''}><strong>${k.toUpperCase()}</strong>${altNames()[i]}</a>`).join('')}</div><a class="previous" href="#top">R02 ↗</a></div>`;
};
const nav03=()=>{
 $('#bar').innerHTML=`<a class="sig03" href="#${state03.current}"><img src="${asset('assets/virtura-logo-white.png')}" alt=""><span>VIRTURA <em>Collective</em></span></a>
 <nav aria-label="${t('主导航','Main')}">${navs().map(x=>link(x[0],x[1])).join('')}</nav>
 <div class="extra03"><button id="lang" type="button">${t('EN','中文')}</button>${link('sign-in','VIRTURA ID ↗')}</div>`;
 $('#lang').onclick=()=>{en=!en;try{localStorage.setItem('virtura-en',JSON.stringify(en))}catch{}render()};
 document.documentElement.lang=t('zh-CN','en');
 $('footer').innerHTML=`<span>VIRTURA Collective　©　Shanghai</span><span>${link('privacy',t('资料使用','Privacy'))}　　 <a href="mailto:${email}">${email}</a></span><button id="up">↑ ${t('顶部','Top')}</button>`;
 $('#up').onclick=()=>window.scrollTo(0,0)
};
function end03(){
 return `<section class="closing03"><div><h2>VIRTURA Collective</h2><p>${org()} ${t('我们的合作从一件作品、一段声音或一处场地开始。','Our collaborations start with a work, a sound, or a site.')}</p></div><div>${link('people',t('认识创作者','Meet the artists')+' ↗')+link('practice',t('实践与合作方式','Practice')+' ↗')+link('license','VJ Driver License ↗')+link('project-inquiry',t('发起合作','Start a project')+' ↗')}</div></section>`
}
function setHandlers(key,action){document.querySelectorAll('[data-'+key+']').forEach(btn=>btn.onclick=()=>action(btn.dataset[key],btn))}
function openPhotos(key,rows){setHandlers(key,s=>openImages(rows,Number(s)))}
function keepFocus(selector){document.querySelector(selector)?.focus({preventScroll:true})}
function threeWorks(rows){
 return `<section class="next03">${titleRow(t('继续看作品','More works'),link('work',t('全部 11 项','All 11 entries')+' ↗'))}<div class="moreGrid">${rows.map(([id,n],j)=>toProject(id,`<figure>${ph(id,n)}</figure><div class="below"><span>${itemTitle(id)}</span><i>↗</i></div><small>${typeOf(fromWork(id))}　/　${cat(fromWork(id))}</small>`)).join('')}</div></section>`
}
const film=[
 {photo:2,name:['UFO Terminal 创作营','UFO Terminal Creation Camp'],sub:['环幕与舞台','Panorama and stage'],zh:'站在环幕中央，屏幕的上沿也进入视野。影像需要绕过观众，接上身后的那段风景。',en:'From the middle of the room you can see the top edge of the screen. The landscape has to meet itself behind the audience.'},
 {photo:0,name:['UFO Terminal × PRE','UFO Terminal × PRE'],sub:['Rooooooom719 现场','Rooooooom719 live'],zh:'红色的线条穿过舞台。换到观众的位置，表演者和屏幕之间的距离也成了构图的一部分。',en:'Red lines cross the stage. From the floor, the space between the performer and the screen becomes part of the composition.'},
 {photo:1,name:['杭州双年展','Hangzhou Biennale'],sub:['开幕演出与展览','Opening performance and exhibition'],zh:'舞者俯身，手掌贴地。身后的白色颗粒从肩膀附近散开，屏幕的边界消失在黑场里。',en:'The dancer leans down, one hand on the floor. White particles fan out behind the shoulders. The edge of the screen dissolves into black.'}
];
function A(){
 const k=state03.part,q=film[k],p=fromWork('drop-flow');
 app.innerHTML=`<section class="screenA">
 <div class="copyA">
 <div class="ey03"><b></b>${t('作品特写','FEATURE')}　/　2025</div>
 <h1>Drop<br><span class="breakA" style="color:inherit">Flow</span><span>.</span></h1>
 <div class="storyA"><h2>${t('滴流','滴流　/　Drop Flow')}</h2><p>${t('杭州的舞者、环幕下的观众、舞台上的表演者。《滴流》在三个现场有了三种尺度。','One work, seen beside a dancer in Hangzhou and inside a screen that surrounds the audience.')}</p>
 ${readMore('drop-flow',t('查看完整作品','View the work'))}</div></div>
 <div class="filmA"><button class="photoA" data-film="${k}" aria-label="${t('放大现场图','Enlarge')}">${ph('drop-flow',q.photo,true)}</button>
 <div class="filmline"><div><span>${pad(k+1)} / 03</span><h3>${q.name[+en]}</h3></div><div class="stepA"><button id="prevA" aria-label="${t('上一张','Previous')}">←</button><button id="nextA" aria-label="${t('下一张','Next')}">→</button></div></div>
 <div class="frames">${film.map((r,i)=>jumpBtn(k,'part',i,ph('drop-flow',r.photo,true)+`<span>${pad(i+1)}　${r.sub[+en]}</span>`)).join('')}</div></div>
 </section>
 <section class="notesA"><div><div class="ey03">${t('创作','ARTISTS')}</div><div class="aNames">${roster(p.people.slice(0,3))}</div></div><div><div class="ey03">${t('现场笔记','FIELD NOTE')}　/　${pad(k+1)}</div><p aria-live="polite">${q[en?'en':'zh']}</p></div><div>${link('b',t('查看合作关系','View collaborations')+' ↗')}</div></section>
 ${threeWorks([['timer',0],['titan',2],['observation-and-symbiosis',1]])}${end03()}`
 function step(n,key){state03.part=(n+3)%3;A();keepFocus(key)}
 $('#nextA').onclick=()=>step(k+1,'#nextA');$('#prevA').onclick=()=>step(k-1,'#prevA');
 setHandlers('part',v=>step(+v,'[data-part="'+v+'"]'));
 openPhotos('film',film.map(z=>({...ref('drop-flow',z.photo),caption:z.name[0],en:z.name[1]})))
}
const byArt={timer:0,'drop-flow':0,'observation-and-symbiosis':1,titan:0,'control-uptime-protocol':0,'desire-machining-center':0};
const orderB=['sihui','ewan','hao','xuan-shen','murphy','xiaoyao','minxuan','cui','xxhyz','yitong','cory','lin'];
function B(){
 const k=state03.who,p=fromName(k),id=p.workIds.includes(state03.piece)?state03.piece:p.workIds[0],w=fromWork(id);
 const works=p.workIds.map(key=>jumpBtn(id,'piece',key,itemTitle(key))).join('');
 const others=w?w.people.filter(v=>v!==k):[];
 const list=orderB.map((a,i)=>jumpBtn(k,'name',a,`<em>${pad(i+1)}</em><span>${named(a)}</span><small>${en?E(fromName(a).name):E(fromName(a).en)}</small><i>↗</i>`)).join('');
 const mark=w&&id==='drop-flow'&&['xiaoyao','minxuan'].includes(k)?t('协作','Collaborator'):w&&w.type==='collective'?t('核心创作','Core artist'):w&&w.type==='independent'?t('独立作品','Independent work'):t('参与项目','Project credit');
 app.innerHTML=`<section class="leadB"><div><div class="ey03">VIRTURA　/　12 ${t('位创作者','PROFILES')}</div><h1>${t('创作网络','Creative network')}<em>${t('People & Works','创作网络')}</em></h1></div><p>${org()}</p></section>
 <section class="directoryB"><div class="indexB"><div class="ey03">${t('创作者索引','ARTIST INDEX')} ↓</div><div id="indexB">${list}</div></div>
 <article class="spreadB" aria-live="polite"><header><div>${p.photo?imageTag(p.photo,p.name,false):''}<div><h2>${toArtist(p.id,named(p.id)+' ↗')}</h2><span>${bi(p,'role')}</span></div></div>${w?`<small>${p.workIds.length} ${t('项作品','WORKS')}</small>`:''}</header>
 ${w?`<div class="worksB">${works}</div><button data-bphoto="0" class="pictureB" aria-label="${t('打开作品图','View image')}">${ph(id,byArt[id]||0,true)}</button><div class="captB"><div>${readMore(id,itemTitle(id))}<small>${mark}　/　${w.year}</small></div><div>${others.length?`<small>${t('同一作品中的其他创作者','ALSO CREDITED')}</small><div class="crossB">${others.map(a=>jumpBtn(k,'name',a,named(a)+' ↗')).join('')}</div>`:`<small>${typeOf(w)}</small>`}</div></div>`:`<div class="typeB">${E(en?p.name:p.en)}</div>`}
 <div class="bioB"><p>${bi(p,'bio')}</p>${toArtist(k,t('个人档案　↗','Profile　↗'))}</div></article>
 </section><div class="sideB">${link('work',t('按作品查看','Browse by work')+' →')}${link('people',t('全部创作者','All artists')+' →')}</div>${end03()}`;
 setHandlers('name',(a,btn)=>{const keep=!!btn.closest('.crossB');state03.who=a;state03.piece=keep?id:fromName(a).workIds[0];B();
 const sel=$('#indexB [aria-pressed=true]');sel?.focus({preventScroll:true});if(sel&&window.innerWidth<901)sel.scrollIntoView({block:'nearest',inline:'center'})});
 setHandlers('piece',a=>{state03.piece=a;B();keepFocus('[data-piece="'+a+'"]')});
 if(w)openPhotos('bphoto',[ref(id,byArt[id]||0)])
}

const proofs=[
 ['system-ersha',['建筑采集','Spatial capture'],['一栋建筑，怎样从外面看到里面？','How do you look through a building?'],[
 [0,'多层剖面','Floor sections','抽掉外墙，楼板、柱子和走道留在同一张图里。','With the outer walls removed, slabs, columns and corridors share a single image.'],
 [3,'立面采集','Elevation','从建筑表面的开口和转角，辨认不同楼层的位置。','Openings and corners on the facade locate the different floors.'],
 [4,'竖向空间','Vertical spaces','换到竖向视角，沿层高观察空间的连接。','A vertical view follows the connections between floors.'],
 [7,'点云整理','Point-cloud edit','清理采集数据，按层级整理点云，为镜头预演保留可调用的空间模型。','The scans are cleaned and separated into layers for camera studies.']]],
 ['ai-gala',['舞台映射','Stage mapping'],['一只手怎样伸出屏幕？','How does a hand reach beyond the screen?'],[
 [2,'结构测试','Geometry','先从主观看位确定透视。白线框标出屏幕边界，手臂在前后两个平面之间移动。','White lines mark the screen planes from the main sightline. The arm crosses the planes.'],
 [3,'角色与空间','Scale','把角色放回盒体，检查眼睛、手指和画框的相对位置。','Placing the figure inside the box reveals where its eyes and fingers sit relative to the frame.'],
 [0,'盒体舞台','Stage view','把画面投到舞台结构上，再检查每一条边的衔接。','The content is checked across the edges of the stage structure.'],
 [1,'开场画面','Opening shot','换成开场镜头，确认人物所在的位置和透视依然成立。','The opening shot keeps the same perspective and figure placement.']]],
 ['titan',['实时演出','Live visuals'],['现场的变化由谁控制？','Who controls a live image?'],[
 [0,'演出画面','Stage image','音频分析带动画面的细节，现场操作决定段落的进入和切换。','Audio analysis drives detail. The operator cues entrances and transitions.'],
 [2,'生成视觉','Generative image','粒子的疏密和运动速度随声音变化。','Particle density and speed respond to the sound.'],
 [4,'舞台适配','On-site scale','从观众席回看人物、屏幕和投影的比例。','The view from the floor puts performers and screens back in proportion.'],
 [5,'过程资料','Production notes','预演和现场监看帮助确认画面边界，并保留备用播放路径。','Previsualisation and live monitoring define playback limits and a fallback path.']]],
 ['ufo-circular-series',['环幕编排','Panoramic screens'],['一圈影像，从哪里接上？','Where does a panorama join?'],[
 [0,'环幕现场','From the floor','转身以后，观众仍在同一片景观中。15K 全景画布要照顾接缝两侧的视线。','A 15K panorama keeps the landscape continuous as the viewer turns.'],
 [3,'画面结构','Composition','先用黑白结构观察形体之间的方向和距离。','A monochrome study isolates direction and distance.'],
 [6,'空间预演','Previsualisation','在预演中检查结构转折和主观看区。','A spatial preview checks changes in direction and the main sightline.'],
 [4,'内容预演','Content study','加入植被与光线，观察景深和环形边界的关系。','Foliage and light reveal how depth reads around the edge of the room.']]],
 ['natgeo-crystal',['多屏装置','Multi-screen'],['一组晶体，如何分布到几块屏幕？','How do crystals span a room?'],[
 [0,'大堂现场','In the lobby','主屏、立柱和侧屏的比例各不相同。观众在移动中把它们连成一片。','A moving viewer brings the main screen, columns and side screens together.'],
 [4,'晶体形态','Crystal form','从单一晶簇开始，观察轮廓、折射和高光。','A single cluster brings outline, refraction and light into focus.'],
 [3,'横向画布','Wide canvas','将矿物的形态组织成长幅景观。','Individual mineral forms build a panoramic landscape.'],
 [7,'材质研究','Material study','观察色彩和材质在不同尺度下保留多少细节。','A study of how material detail holds at different scales.']]],
 ['circular-matrix-screen',['多屏叙事','Screen sequences'],['一条信号，怎么在多屏间移动？','How does a signal cross screens?'],[
 [0,'CONTROL CLUB','CONTROL CLUB','观众走进屏幕围成的内圈，转身就改变了画面的顺序。','Inside the ring, a turn changes the viewing sequence.'],
 [3,'屏幕局部','Detail','一片连续的数字景观被切分到多个画面。','A continuous digital landscape is divided between displays.'],
 [8,'MISSING SIGNALS','MISSING SIGNALS','另一件作品从机场信息屏的视觉秩序开始。','A second work begins with the order of an airport display.'],
 [6,'信号重组','Reassembly','显示与中断交替出现，屏幕之间的空隙也参与叙事。','Gaps between screens enter the story as information appears and disappears.']]]
];
function C(){
 const at=state03.process,[id,tag,question,shots]=proofs[at],q=state03.frame||0;
 const x=shots[q],p=fromWork(id);
 app.innerHTML=`<div class="manualC"><div class="nameC"><h1>${t('制作手记','Process notes')}</h1><span class="ey03">${t('空间影像与现场系统','SPATIAL MEDIA & LIVE SYSTEMS')}　/　${pad(at+1)}–06</span></div>
 <div class="tabC">${proofs.map(([k,r],n)=>jumpBtn(at,'doc',n,`<em>${pad(n+1)}</em>${r[+en]}`)).join('')}</div>
 <article class="sheetC"><div class="viewC"><button data-large="${q}" aria-label="${t('放大图像','Enlarge image')}">${ph(id,x[0],true)}</button>
 <div class="metaC" aria-live="polite"><span>FIG. ${pad(at+1)}.${pad(q+1)}　/　${x[1+Number(en)]}</span><span>${t('点击放大','Full frame')}　＋</span></div></div>
 <div class="textC"><div class="ey03">${itemTitle(id)}</div><h2>${question[+en]}</h2>
 <div class="imageNote">${x[3+Number(en)]}</div>
 <div class="stagesC">${shots.map(([j,cn,english],n)=>jumpBtn(q,'stage',n,`<i>${pad(n+1)}</i>${ph(id,j,true)}<span>${en?english:cn}</span><b>${q===n?'●':'○'}</b>`)).join('')}</div>
 ${readMore(id,t('查看项目与分工','Project and credits'))}</div></article>
 <div class="factsC">${p.facts.map(a=>`<div><small>${E(a[+en][0])}</small><p>${E(a[+en].slice(1).join(' '))}</p></div>`).join('')}</div>
 <section class="catalogC">${titleRow(t('全部手记','All studies'),link('practice',t('能力与协作流程','Studio practice')+' ↗'))}<div>${proofs.map(([k,r,h,views],i)=>jumpBtn(at,'jumpdoc',i,`<figure>${ph(k,views[0][0])}</figure><div>${pad(i+1)}　/　${r[+en]}</div><h3>${itemTitle(k)}</h3>`)).join('')}</div></section></div>${end03()}`;
 const pick=i=>{state03.process=+i;state03.frame=0;C();keepFocus('[data-doc="'+i+'"]')};
 setHandlers('doc',pick);setHandlers('jumpdoc',i=>{pick(i);window.scrollTo(0,0)});
 setHandlers('stage',i=>{state03.frame=+i;C();keepFocus('[data-stage="'+i+'"]')});
 openPhotos('large',shots.map(([n,c,e])=>({...ref(id,n),caption:c,en:e})))
}
const plates=[
 ['timer',0,'live'],['natgeo-crystal',7,'detail'],['drop-flow',0,'live'],['observation-and-symbiosis',1,'detail'],
 ['ai-gala',5,'study'],['system-ersha',0,'study'],['titan',2,'live'],['circular-matrix-screen',0,'live'],
 ['ufo-circular-series',4,'study'],['ai-gala',1,'live'],['control-uptime-protocol',0,'detail'],['natgeo-crystal',3,'detail'],
 ['desire-machining-center',0,'detail'],['ufo-circular-series',0,'live'],['ai-gala',2,'study'],['circular-matrix-screen',8,'live'],
 ['titan',0,'live'],['system-ersha',6,'study'],['drop-flow',1,'live'],['natgeo-crystal',4,'detail'],
 ['circular-matrix-screen',4,'detail'],['drop-flow',2,'live'],['titan',4,'live'],['system-ersha',7,'study']
];
function D(){
 const types=[['all',t('全部','All')],['live',t('现场','Live')],['study',t('结构','Studies')],['detail',t('作品细节','Details')]];
 const sel=state03.filter,rows=plates.filter(r=>sel==='all'||r[2]===sel);
 app.innerHTML=`<div class="bookD"><div class="mastD"><h1>VIRTURA</h1><div><h2>${t('图像档案','Image archive')}</h2><span>PLATES 001 — ${String(plates.length).padStart(3,'0')}</span><p>${org()}</p></div></div>
 <div class="filterD"><div>${types.map(([id,str])=>jumpBtn(sel,'kind',id,str+'<sup>'+pad(plates.filter(row=>id==='all'||id===row[2]).length)+'</sup>')).join('')}</div>${link('work',t('作品目录','Index')+' ↗')}</div>
 <div class="platesD" aria-live="polite">${rows.map((a,i)=>{const [id,n]=a;return `<figure><button data-sheet="${i}" aria-label="${t('看大图','Enlarge')} ${i+1}">${ph(id,n,i<4)}</button><figcaption><i>${String(plates.indexOf(a)+1).padStart(3,'0')}</i>${toProject(id,itemTitle(id)+' ↗')}</figcaption></figure>`}).join('')}</div></div>${end03()}`;
 setHandlers('kind',v=>{state03.filter=v;D();keepFocus('[data-kind="'+v+'"]')});
 openPhotos('sheet',rows.map(([id,n])=>{let a=ref(id,n),p=fromWork(id);return {...a,caption:p.title+'　/　'+a.caption,en:p.title_en+'　/　'+a.en}}))
}
function displayEdition(route){
 const act=ids.includes(route);
 if(act)state03.current=route;
 document.documentElement.dataset.edition=act?route:'';
 editionsBar();
 if(!act)return false;
 nav03();app.className='wrap edition03';document.title='VIRTURA Collective · '+altNames()[ids.indexOf(route)];
 ({a:A,b:B,c:C,d:D})[route]();
 window.scrollTo(0,0);app.focus({preventScroll:true});return true
}
