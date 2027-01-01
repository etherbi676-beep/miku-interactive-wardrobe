'use strict';
const startLang = document.documentElement.lang === 'en' ? 1 : 0;
// ETHER · Noncommercial study and modification. See LICENSE.
// Images are grouped by chapter. A chapter that revisits an earlier shot
// can request that group without downloading the entire visual archive.
const available = new Map();
const pendingGroups = new Map();
const marker = '#frame-';
const pixel = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';
function hydrateFrames() {
  for (const img of document.images) {
    const ref = img.getAttribute('src') || '';
    if (!ref.startsWith(pixel + marker)) continue;
    const key = ref.slice(pixel.length + marker.length);
    if (available.has(key)) img.src = available.get(key);
  }
}
async function loadFrames(group) {
  const file = './journal-media-' + String(group).padStart(2,'0') + '.json';
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(file, {cache: attempt ? 'reload' : 'default'});
      if (!response.ok) throw new Error('Image group ' + response.status);
      const data = await response.json();
      for (const [key, encoded] of Object.entries(data)) {
        if (available.has(key)) continue;
        const bytes = Uint8Array.from(atob(encoded), byte => byte.charCodeAt(0));
        available.set(key, URL.createObjectURL(new Blob([bytes], {type:'image/webp'})));
      }
      hydrateFrames();
      return;
    } catch (err) {
      if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 850 * (attempt+1)));
      else {
        pendingGroups.delete(group);
        const retry = document.getElementById('retryMedia');
        retry.hidden = false;
        retry.onclick = () => {
          retry.hidden = true;
          for (const img of document.images) {
            const key = (img.getAttribute('src') || '').split(marker)[1];
            if (key) img.src = journalImage(key);
          }
        };
      }
    }
  }
}
function journalImage(key) {
  if (available.has(key)) return available.get(key);
  const group = app.groups[key];
  if (!Number.isInteger(group)) throw new Error('Missing journal image ' + key);
  if (!pendingGroups.has(group)) pendingGroups.set(group, loadFrames(group));
  return pixel + marker + key;
}


const $=k=>document.querySelector(k),all=k=>Array.from(document.querySelectorAll(k)),
app=JSON.parse($('#journalData').textContent),chapters=app.chapters,libs=app.images,
two=x=>String(x).padStart(2,'0'),three=x=>String(x).padStart(3,'0'),
icon=(k,a='')=>'<svg aria-hidden="true" class="'+a+'"><use href="#'+k+'"/></svg>',
safe=s=>String(s).replace(/[&<>"']/g,i=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[i])),
words={
 home:['项目主页','Home'],play:['进入试装间','Open wardrobe'],retry:['重试加载图片','Retry images'],
 turn:['三次转折','Three turning points'],rounds:['逐轮回顾','The journal'],back:['回头看','What changed'],search:['搜索','Search'],index:['全部索引','Full index'],
 eyebrow:['3D 角色建模手记　·　01 — 20','A 3D character journal   /   01 — 20'],
 desc:['最早想让她能换衣服、换发型，也能动起来。后来，我们拆开过一个发框，用 80 格量过脸颊，还为一次鞠躬重排了两只手的轨迹。','We began with a character who could move, change clothes and try different hairstyles. Along the way we took apart a hair clip, measured a cheek in 80 units and reworked both hands for a single bow.'],
 start:['从第一轮读起','Start reading'],v01:['第 1 版','Build 01'],v20:['第 20 版','Build 20'],pair:['并排','Side by side'],drag:['滑动对照','Slider'],caption:['同一套演出服，两次亮相','One outfit, two builds'],slideTip:['拖动分界线查看变化','Drag to compare'],turnTxt:['点开一处变化，回到当时的讨论','Open a moment to revisit the decision.'],contents:['章节目录','Chapters'],all:['检索全部 145 条','Search all 145 entries'],
 up:['回到顶部 ↑','Back to top ↑'],endnote:['依据五段项目对话、原始制作记录和模型实录整理。章节开头摘录ETHER 原话。正文按问题合并连续反馈，试稿与最终采用的做法分开写。','Drawn from five project conversations, the original production notes and footage of the models. “You” refers to ETHER and “I” to Codex. Quotes are translated from Chinese. The public edition uses project images and omits external references.'],
 follow:['延伸检查','Follow-up check'],your:['ETHER 的反馈','Feedback from ETHER'],our:['实际调整','Changes'],judge:['最后的取舍','What we learned'],quote:['ETHER 原话','ETHER · translated'],other:['回顾','Looking back'],link:['定位本条','Permalink'],expand:['放大查看','Enlarge'],tip:['点击小图切换，点击大图放大','Choose a thumbnail or open the larger image.'],showAll:['全部章节','All chapters'],empty:['没找到这项内容，可以试试「袖子」「眼妆」或「大葱」。','No matches. Try “sleeve”, “lashes” or “leek”.'],findHint:['搜关键词或编号，如「耳机」「裙摆」「045」','Search by subject or number, e.g. “sleeves” or “045”'],
 prev:['上一章','Previous'],next:['下一章','Next'],close:['关闭','Close'],magnify:['查看细节','Zoom in'],fit:['适合窗口','Fit image'],a:['章','Chapters'],b:['条记录','Entries'],c:['张图','Images'],chapter:['第','Chapter '],nextPhoto:['下一张','Next image'],prevPhoto:['上一张','Previous image'],letters:['中','en'],notice:['流程总览','Overview'],atStart:['从头读起','Start again'],cover:['两版演出服','Comparing the stage outfits'],lead:['章首','Opening'],detail:['逐轮记录','Discussion'],feedback:['ETHER 的着眼点','Direction'],response:['制作方法','Method'],conclusion:['我们留下的经验','What stayed with us']
};
const highlights=[
 {r:28,k:'x04',h:['发框里还有一根皮筋','The elastic inside the frame'],s:['马尾根部突兀，改颜色没有用。你标出的绑点，解释了头发该怎么收拢。','Recoloring the joint did little. Your arrow pointed to the tie that actually gathered the hair.']},
 {r:42,k:'p109',h:['脸颊的弧线在哪里转？','Where does the cheek turn?'],s:['正脸已经满意，斜侧却显瘦。我们把眼线到下巴分成 80 格，找到了转折点。','We liked the face from the front. An 80-unit measurement showed why it looked thin in profile.']},
 {r:86,k:'p148',h:['整个人做一次，衣服再拆开做','One figure, separate garments'],s:['茶会服第一次试穿，裙身是斜的。重画三视图后，整人定比例，分件补细节。','A crooked skirt changed the process. The full figure set the proportions and separate parts supplied the detail.']}
];
const flat=chapters.flatMap(c=>c.cards.map(r=>({...r,ch:c.n})));
const L=k=>words[k][lang], val=a=>a[lang], src=k=>journalImage(k);
const locate=r=>flat.find(e=>e.n===Number(r)), by=(c,r)=>c.cards.find(e=>e.n===Number(r));
const find=$('#find'),light=$('#light');
let lang=startLang,active=1,current=0,paired=true,group=[],selected=0,ltitle='',touchX=0,touchY=0;
function setLanguage(){
 document.documentElement.lang=lang?'en':'zh-Hans';document.title=lang?'Hatsune Miku · A model journal, 01 to 20':'初音未来 · 从第一版到第二十版';
 document.querySelector('.logo').href=lang?'./index.html?lang=en':'./index.html';
 document.title+=' | ETHER';
 all('[data-l]').forEach(e=>e.textContent=L(e.dataset.l));
 all('[data-lng]').forEach(e=>e.setAttribute('aria-pressed',String(Number(e.dataset.lng)===lang)));
 all('[data-close]').forEach(e=>e.setAttribute('aria-label',L('close')));
 $('#title').innerHTML=lang?'Hatsune Miku<small>From build one to twenty</small>':'初音未来<small>从第一版到第二十版</small>';
 $('#stats').innerHTML=[['15','a'],['145','b'],[String(Object.keys(libs).length),'c']].map(([v,k])=>'<span><b>'+v+'</b>'+L(k)+'</span>').join('');
 $('#beforeImage').src=src('old');$('#afterImage').src=src('hero2');$('#beforeImage').alt=L('v01');$('#afterImage').alt=L('v20');
 $('#feature').innerHTML=highlights.map(h=>'<a class="tile" href="#r'+three(h.r)+'"><figure><img alt="'+safe(val(h.h))+'" src="'+src(h.k)+'"><span>CH. '+two(locate(h.r).ch)+'</span></figure><div><h3>'+val(h.h)+icon('jump')+'</h3><p>'+val(h.s)+'</p></div></a>').join('');
 $('#toc').innerHTML=chapters.map(c=>'<a href="#c'+two(c.n)+'"><i>'+two(c.n)+'</i>'+safe(val(c.name))+'</a>').join('');
 $('#q').placeholder=L('findHint');$('#q').setAttribute('aria-label',L('findHint'));find.setAttribute('aria-label',L('search'));$('#filter').setAttribute('aria-label',L('contents'));
 $('#filter').innerHTML='<option value="0">'+L('showAll')+'</option>'+chapters.map(c=>'<option value="'+c.n+'">'+two(c.n)+'　'+safe(val(c.name))+'</option>').join('');
 for(const k of ['prev','next','prevPhoto','nextPhoto'])$('#'+k).setAttribute('aria-label',L(k));
 $('#searchBtn').setAttribute('aria-label',L('search'));$('#goUp').setAttribute('aria-label',L('up'));$('#expandCompare').setAttribute('aria-label',L('expand'));$('#wipe').setAttribute('aria-label',L('slideTip'));light.setAttribute('aria-label',L('expand'));
 setCompare(paired)
}
function setCompare(side){
 paired=side;$('#twin').classList.toggle('overlay',!side);$('#sideBy').setAttribute('aria-pressed',String(side));$('#over').setAttribute('aria-pressed',String(!side));$('#wipe').hidden=side;$('#cap').textContent=L(side?'caption':'slideTip');
}
$('#sideBy').onclick=()=>setCompare(true);$('#over').onclick=()=>setCompare(false);
$('#wipe').oninput=e=>$('#twin').style.setProperty('--cut',e.target.value+'%');
function excerpt(r){
 if(!r.q)return '';
 const date=lang?'Dec '+Number(r.date.slice(3)):'12 月 '+Number(r.date.slice(3))+' 日';
 return '<details class="excerpt"><summary>'+(lang?'ETHER · translated':'原话摘录')+'<time>'+date+'</time></summary><blockquote>“'+safe(val(r.q))+'”</blockquote>'+(lang?'<p lang="zh-Hans">'+safe(r.q[0])+'</p>':'')+'</details>'
}
function setChapter(n){
 active=n;const c=chapters[n-1],top=c.cards[0].n,bottom=c.cards.at(-1).n;
 const previous=n>1?chapters[n-2]:null,next=chapters[n];
 all('#toc a').forEach((a,j)=>a.setAttribute('aria-current',String(n===j+1)));
 $('#selected').textContent=two(n)+'　'+val(c.name);$('#prev').disabled=n===1;$('#next').disabled=n===15;
 let s='<div class="opening"><div class="oplabel"><span>CH. '+two(n)+'　 /　'+safe(val(c.name))+'</span><span>'+three(top)+' — '+three(bottom)+'</span></div><h2>'+safe(val(c.title))+'</h2><div class="quote"><small>'+L('quote')+'</small><blockquote>“'+safe(val(c.quote))+'”</blockquote><p>'+safe(val(c.lede))+'</p></div></div>';
 for(const r of c.cards){
 const ids=r.media,cover=ids[0],meta=libs[cover],num=three(r.n);
 const labs=c.n===15?['feedback','response','conclusion']:['your','our','judge'];if(!r.q&&c.n!==15)labs[0]='follow';
 s+='<section class="entry" id="r'+num+'" data-n="'+r.n+'"><div class="by"><a href="#r'+num+'" title="'+L('link')+'"># '+num+'</a><i></i><span>'+safe(val(r.ref))+'</span><button data-open-index="'+r.n+'">'+icon('list')+L('index')+'</button></div><h3>'+safe(val(r.title))+'</h3><div class="folio"><div class="prose">'+val(r.body).map((v,j)=>'<h4>'+L(labs[j])+'</h4><p>'+safe(v)+'</p>'+(j===0?excerpt(r):'')).join('')+'</div><figure class="shots" data-shot="0"><button class="window" type="button" aria-label="'+L('expand')+'"><img src="'+src(cover)+'" alt="'+safe(val(meta.label))+'"><span class="zoomIcon">'+icon('open')+'</span></button>'+
 (ids.length>1?'<div class="strip">'+ids.map((k,j)=>'<button class="thumb" data-thumb="'+j+'" aria-label="'+safe(val(libs[k].label))+'" aria-pressed="'+(j===0)+'"><img src="'+src(k)+'" alt="" loading="lazy"></button>').join('')+'<span>1 / '+ids.length+'</span></div>':'')+'<figcaption>'+safe(val(meta.label))+'</figcaption></figure></div></section>'
 }
 const l=previous?'<a href="#c'+two(n-1)+'">'+icon('arr','left')+L('prev')+'<strong>'+safe(val(previous.name))+'</strong></a>':'<a href="#top">'+icon('arr','left')+L('up')+'<strong>'+L('notice')+'</strong></a>';
 const r=next?'<a href="#c'+two(n+1)+'">'+L('next')+icon('arr')+'<strong>'+safe(val(next.name))+'</strong></a>':'<a href="#top">'+L('up')+icon('arr')+'<strong>'+L('atStart')+'</strong></a>';
 s+='<div class="turning">'+l+r+'</div><div class="endlinks"><button data-search>'+icon('list')+' '+L('index')+'</button><a href="#top">'+L('up')+'</a></div>';
 $('#chapter').innerHTML=s;
 requestAnimationFrame(()=>{
  const nav=$('.scrollnav'),node=$('#toc [aria-current=true]');
  if(node && nav.clientHeight)nav.scrollTop=Math.max(0,node.offsetTop-nav.clientHeight/2)
 })
}
function route(){
 const hash=location.hash.slice(1);
 const a=/^r(\d{1,3})$/.exec(hash),b=/^c(\d{1,2})$/.exec(hash);
 let n=a?locate(a[1])?.ch:b?Number(b[1]):active;
 if(!(n>0&&n<=15))n=1;
 if(n!==active||!$('#chapter').firstChild)setChapter(n);
 const target=a?$('#r'+three(a[1])):b?$('#chapter'):hash==='read'?$('#read'):hash==='cases'?$('#cases'):null;
 if(target)target.scrollIntoView({block:'start',behavior:'instant'});else window.scrollTo(0,0);
 track()
}
function go(h){if(location.hash!==h)location.hash=h;else route()}
if('scrollRestoration'in history)history.scrollRestoration='manual';
window.addEventListener('hashchange',route);
function track(){
 let pct=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);
 $('#bar').style.width=100*Math.max(0,Math.min(1,pct))+'%';$('#goUp').hidden=scrollY<720;
 const near=all('.entry').filter(x=>x.getBoundingClientRect().top<innerHeight*.45).at(-1);
 current=near?Number(near.dataset.n):0
}
window.addEventListener('scroll',track,{passive:true});$('#goUp').onclick=()=>go('#top');
$('#prev').onclick=()=>go('#c'+two(Math.max(1,active-1)));$('#next').onclick=()=>go('#c'+two(Math.min(15,active+1)));
function openPic(ids,j,title){
 group=ids;selected=j;ltitle=title;paintPhoto();if(!light.open)light.showModal()
}
function paintPhoto(){
 const k=group[selected];$('#lightTitle').textContent=ltitle;
 $('#legend').textContent=(selected+1)+' / '+group.length+'　'+(k==='hero2'?L('v20'):val(libs[k].label));$('#bigImg').src=src(k);$('#bigImg').alt=$('#legend').textContent;
 $('.photoStage').classList.remove('zoomed');$('#zoom').textContent=L('magnify');$('#imgBox').scrollTo(0,0);
 $('#prevPhoto').disabled=$('#nextPhoto').disabled=group.length<2
}
function nextPic(delta){selected=(selected+group.length+delta)%group.length;paintPhoto()}
function zoomImage(){const z=$('.photoStage').classList.toggle('zoomed');$('#zoom').textContent=L(z?'fit':'magnify');const b=$('#imgBox');if(z)b.scrollTo((b.scrollWidth-b.clientWidth)/2,(b.scrollHeight-b.clientHeight)*.28)}
$('#bigImg').onclick=$('#zoom').onclick=zoomImage;$('#prevPhoto').onclick=()=>nextPic(-1);$('#nextPhoto').onclick=()=>nextPic(1);
$('#expandCompare').onclick=()=>openPic(['old','hero2'],1,L('cover'));
$('#imgBox').addEventListener('touchstart',e=>{touchX=e.touches[0].clientX;touchY=e.touches[0].clientY},{passive:true});
$('#imgBox').addEventListener('touchend',e=>{if($('.photoStage').classList.contains('zoomed'))return;const x=e.changedTouches[0].clientX-touchX,y=e.changedTouches[0].clientY-touchY;if(Math.abs(x)>65&&Math.abs(x)>Math.abs(y)*1.5)nextPic(x<0?1:-1)},{passive:true});
function changeShot(block,j){
 const data=locate(block.dataset.n),fig=block.querySelector('.shots'),key=data.media[j],img=fig.querySelector('.window img');
 img.src=src(key);img.alt=val(libs[key].label);fig.dataset.shot=j;
 fig.querySelectorAll('.thumb').forEach((x,i)=>x.setAttribute('aria-pressed',String(i===j)));
 fig.querySelector('figcaption').textContent=img.alt;
 if(fig.querySelector('.strip>span'))fig.querySelector('.strip>span').textContent=(j+1)+' / '+data.media.length;
}
$('#chapter').onclick=e=>{
 const t=e.target.closest('button');if(!t)return;
 const block=t.closest('.entry');const r=block?locate(block.dataset.n):null;
 if(t.dataset.thumb!=null)changeShot(block,Number(t.dataset.thumb));
 if(t.matches('.window'))openPic(r.media,Number(block.querySelector('.shots').dataset.shot),three(r.n)+'　'+val(r.title));
 if(t.hasAttribute('data-open-index')||t.hasAttribute('data-search'))openFind(false,block?.dataset.n)
};
function showResults(){
 const query=$('#q').value.trim().toLowerCase(),number=/^#?\d+$/.test(query)?Number(query.replace('#','')):0;
 const filter=Number($('#filter').value),keywords=query.split(/\s+/).filter(Boolean);
 let n=0,html='';
 for(const c of chapters){
  if(filter && c.n!==filter)continue;
  let items='';
  for(const r of c.cards){
   const fields=[...r.title,...r.body.flat(),...r.ref,...c.name,...c.title,...c.lede,...(r.q||[]),...r.media.flatMap(k=>libs[k].label)].join(' ').toLowerCase();
   if(number?number!==r.n:!keywords.every(v=>fields.includes(v)))continue;
   n++;const title=val(r.title);
   let extra=[...val(r.body),...(r.q?[val(r.q)]:[])].find(q=>keywords.some(v=>q.toLowerCase().includes(v)));
   let snippet='';
   if(extra){const key=keywords.find(v=>extra.toLowerCase().includes(v)),i=extra.toLowerCase().indexOf(key),b=Math.max(i-(lang?42:14),0),e=Math.min(i+key.length+(lang?66:23),extra.length);
    snippet='<small>'+(b?'…':'')+safe(extra.slice(b,i))+'<mark>'+safe(extra.slice(i,i+key.length))+'</mark>'+safe(extra.slice(i+key.length,e))+(e<extra.length?'…':'')+'</small>'}
   items+='<a href="#r'+three(r.n)+'"><i>'+three(r.n)+'</i><div><strong>'+safe(title)+'</strong>'+snippet+'</div>'+icon('arr')+'</a>'
  }
  if(items)html+='<h4>'+two(c.n)+'　'+safe(val(c.name))+'</h4>'+items
 }
 $('#match').textContent=lang?n+(n===1?' entry':' entries'):n+' 条记录';
 $('#results').innerHTML=html||'<p>'+safe(L('empty'))+'</p>';$('#results').scrollTop=0
}
function openFind(focusQuery=true,scrollId=0){
 $('#q').value='';$('#filter').value='0';showResults();find.showModal();
 if(focusQuery)$('#q').focus();else{
  const a=$('#results a[href="#r'+three(scrollId||chapters[active-1].cards[0].n)+'"]');
  if(a){a.focus({preventScroll:true});a.scrollIntoView({block:'center'})}
 }
}
$('#q').oninput=$('#filter').onchange=showResults;
$('#searchBtn').onclick=()=>openFind();$('#allBtn').onclick=$('.indexmini').onclick=()=>openFind(false,1);$('.compactSelect').onclick=()=>openFind(false,current);
$('#results').onclick=e=>{const a=e.target.closest('a');if(a){e.preventDefault();find.close();go(a.hash)}};
all('[data-close]').forEach(x=>x.onclick=()=>x.closest('dialog').close());
find.addEventListener('click',e=>{if(e.target===find)find.close()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&(light.open||find.open)){e.preventDefault();(light.open?light:find).close();return}
 if(light.open){if(e.key==='ArrowLeft')nextPic(-1);if(e.key==='ArrowRight')nextPic(1);return}
 if(find.open){if(e.key==='Enter'&&document.activeElement===$('#q')){$('#results a')?.click();e.preventDefault()}return}
 if(e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){e.preventDefault();openFind()}
});
function switchTo(n){
 if(lang===n)return;
 const anchor=all('.entry').find(el=>{let r=el.getBoundingClientRect();return r.bottom>130&&r.top<innerHeight*.64})||($('#read').getBoundingClientRect().top<130?$('#chapter'):$('#cases').getBoundingClientRect().top<100?$('#cases'):$('main'));
 const id=anchor.id,offset=anchor.getBoundingClientRect().top;
 const opened=all('.excerpt[open]').map(e=>e.closest('.entry').id);const pos=all('.entry').map(r=>[r.dataset.n,Number(r.querySelector('.shots').dataset.shot)]).filter(a=>a[1]);
 lang=n;setLanguage();setChapter(active);for(const oid of opened)document.getElementById(oid).querySelector('.excerpt').open=true;
 for(const [j,p] of pos)changeShot($('#r'+three(j)),p);
 const e=id?document.getElementById(id):$('main');
 window.scrollBy(0,e.getBoundingClientRect().top-offset);
 try{history.replaceState({lng:lang},'',(lang?'./journal-en.html':'./journal.html')+location.hash)}catch{}
 track()
}
all('[data-lng]').forEach(b=>b.onclick=()=>switchTo(+b.dataset.lng));
const arg=new URLSearchParams(location.search).get('lang');
if(arg)lang=arg==='en'?1:0;
setLanguage();route();

