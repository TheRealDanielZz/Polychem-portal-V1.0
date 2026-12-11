(function(){
'use strict';
var D=document,H=D.documentElement,$=function(s,r){return (r||D).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var L=H.lang==='en'?'en':'fa';
var SALES='Sales@polychemmb.com';
var FORM_ENDPOINT='';
var t2=function(f,e){return {fa:f,en:e}};
var tx=function(o){return o==null?'':(typeof o==='string'?o:o[L])};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var enD=function(s){return String(s).replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)})};
var desk=function(){return innerWidth>=810};
var UI={
 req:t2('این قسمت را پر کنید.','This field is required.'),
 badphone:t2('شماره را کامل بنویسید؛ مثلاً 0912 000 0000.','Enter the full number, e.g. 0912 000 0000.'),
 bademail:t2('ایمیل درست نیست.','Check the email address.'),
 badfmt:t2('قالب این قسمت درست نیست.','Check the format of this field.'),
 copied:t2('کپی شد','Copied'),
 doneT:t2('درخواست شما آماده است','Your request is ready'),
 doneP:t2('این نسخه پیش‌نمایش هنوز به سرور وصل نیست. متن را کپی کنید و به ایمیل ما بفرستید، یا دکمه ایمیل را بزنید.','This preview isn’t connected to a server yet. Copy the text and email it to us, or use the email button.'),
 sentT:t2('پیام‌تان به دست ما رسید','Message sent'), sentP:t2('در ساعات کاری با شما تماس می‌گیریم.','We’ll get back to you during working hours.')
};
var smooth=!RM&&matchMedia('(pointer:fine)').matches;
var tgt=scrollY,cur=scrollY,running=false,last=0,locked=false;
function maxY(){return H.scrollHeight-innerHeight}
function loop(now){var dt=Math.min(64,now-(last||now-16.67));last=now;var a=1-Math.pow(.9,dt/16.67);cur+=(tgt-cur)*a;if(Math.abs(tgt-cur)<.5)cur=tgt;scrollTo(0,cur);if(cur!==tgt&&running)requestAnimationFrame(loop);else{running=false;last=0}}
function run(){if(!running){running=true;last=0;requestAnimationFrame(loop)}}
function scrollToY(y){y=Math.max(0,Math.min(maxY(),y));if(!smooth){scrollTo({top:y,behavior:RM?'auto':'smooth'});return}if(!running)cur=scrollY;tgt=y;run()}
if(smooth){
 addEventListener('wheel',function(e){
  if(e.ctrlKey||locked)return;
  if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
  if(e.target.closest&&e.target.closest('textarea,select,.done pre,.menu,.tl-track'))return;
  e.preventDefault();
  var d=e.deltaY*(e.deltaMode===1?40:e.deltaMode===2?innerHeight:1);
  if(!running){cur=scrollY;tgt=scrollY}
  tgt=Math.max(0,Math.min(maxY(),tgt+d));run();
 },{passive:false});
 addEventListener('scroll',function(){if(running&&Math.abs(scrollY-cur)>4){running=false;tgt=cur=scrollY}},{passive:true});
}
D.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href');if(id.length<2)return;
 var t=D.getElementById(id.slice(1));if(!t)return;e.preventDefault();closeMenu();scrollToY(t.getBoundingClientRect().top+scrollY-(id==='#top'?0:70));
});
var hooks=[];
function setAttrs(){$$('[data-attrs]').forEach(function(el){el.dataset.attrs.split(',').forEach(function(a){var v=el.getAttribute('data-'+a+'-'+L);if(v!=null)el.setAttribute(a,v)})})}
function setTitle(){var t=H.getAttribute('data-title-'+L);if(t)D.title=t}
function setLang(l){
 L=l;H.lang=l;H.dir=l==='fa'?'rtl':'ltr';
 try{localStorage.setItem('pc-lang2',l)}catch(e){}
 setTitle();setAttrs();
 $$('[data-n]').forEach(function(el){if(el.dataset.done)setNum(el)});
 hooks.forEach(function(f){f()});
}
$$('#langBtn,[data-lang-toggle]').forEach(function(b){b.addEventListener('click',function(){setLang(L==='fa'?'en':'fa')})});
var nav=$('#nav'),secs=$$('[data-nav]'),lastY=scrollY,menuOpen=false;
function navTone(){
 var y=scrollY,probe=(nav.offsetHeight||70)/2,tone='light';
 for(var i=0;i<secs.length;i++){var r=secs[i].getBoundingClientRect();if(r.top<=probe&&r.bottom>probe){tone=secs[i].dataset.nav;break}}
 if(menuOpen)tone='light';
 nav.classList.toggle('light',tone==='light');nav.classList.toggle('solid',tone==='dark');
 if(!menuOpen){if(y>lastY+4&&y>140)nav.classList.add('hide');else if(y<lastY-4||y<140)nav.classList.remove('hide')}
 lastY=y;
}
var menu=$('#menu'),mbtn=$('#menuBtn'),scrim=$('#scrim');
function openMenu(){menuOpen=true;menu.classList.add('open');scrim.classList.add('on');nav.classList.add('menu-open');nav.classList.remove('hide');mbtn.setAttribute('aria-expanded','true');menu.setAttribute('aria-hidden','false');$('.mb-l',mbtn).hidden=true;$('.mb-c',mbtn).hidden=false;locked=true;navTone();var f=$('.mi',menu);if(f)f.focus({preventScroll:true})}
function closeMenu(){if(!menuOpen)return;menuOpen=false;menu.classList.remove('open');scrim.classList.remove('on');nav.classList.remove('menu-open');mbtn.setAttribute('aria-expanded','false');menu.setAttribute('aria-hidden','true');$('.mb-l',mbtn).hidden=false;$('.mb-c',mbtn).hidden=true;locked=false;navTone()}
mbtn.addEventListener('click',function(){menuOpen?closeMenu():openMenu()});
scrim.addEventListener('click',closeMenu);
D.addEventListener('keydown',function(e){if(e.key==='Escape'&&menuOpen){closeMenu();mbtn.focus()}});
addEventListener('resize',function(){if(innerWidth>=1200)closeMenu()});
var faD=function(s){return String(s).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]})};
function fmt(el,v){var dec=+(el.dataset.dec||0),s=v.toFixed(dec);return (el.dataset.pre||'')+(L==='fa'&&el.hasAttribute('data-fadigits')?faD(s):s)+(el.dataset.suf||'')}
function setNum(el,shown){var to=+el.dataset.n;el.innerHTML='<span class="cu"><span class="g">'+fmt(el,to)+'</span><span class="c">'+fmt(el,shown==null?to:shown)+'</span></span>';return $('.c',el)}
function countUp(el,delay){
 var to=+el.dataset.n;el.dataset.done=1;if(RM){setNum(el);return}
 var c=setNum(el,0),t0=performance.now()+(delay||0),dur=1600;
 (function f(now){var p=Math.min(1,Math.max(0,(now-t0)/dur)),e=1-Math.pow(1-p,4);c.textContent=fmt(el,to*e);if(p<1)requestAnimationFrame(f)})(performance.now());
}
$$('.d.h2.rv,.d.h1.rv').forEach(function(h){if(h.classList.contains('run'))return;h.classList.add('lr');
 $$('.fa,.en',h).forEach(function(lang){var k=0;Array.prototype.forEach.call(lang.children,function(ln){var li=D.createElement('span');li.className='li';li.style.setProperty('--k',k++);while(ln.firstChild)li.appendChild(ln.firstChild);ln.appendChild(li);ln.classList.add('lm')})});
});
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;el.classList.add('in');io.unobserve(el);
 $$('[data-n]',el).forEach(function(n,i){if(!n.dataset.done)countUp(n,200+i*120)});
})},{rootMargin:'0px 0px -8% 0px',threshold:.01}):null;
function watch(root){if(io)$$('.rv',root||D).forEach(function(el){if(!el.classList.contains('in'))io.observe(el)});else $$('.rv',root||D).forEach(function(el){el.classList.add('in');$$('[data-n]',el).forEach(function(n){setNum(n)})})}
watch();
function wrapWords(root){var out=[],tw=D.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,list=[];while((n=tw.nextNode()))list.push(n);
 list.forEach(function(t){var f=D.createDocumentFragment();t.nodeValue.split(/(\s+)/).forEach(function(part){if(!part)return;if(/^\s+$/.test(part)){f.appendChild(D.createTextNode(part));return}var w=D.createElement('span');w.className='w';w.textContent=part;f.appendChild(w);out.push(w)});t.parentNode.replaceChild(f,t)});
 return out}
var stmts=$$('.statement').map(function(s){return {el:s,ws:$$('.fa,.en',s).map(wrapWords),k:[-1,-1]}});
var px=$$('[data-px]'),sc=$$('[data-scale]');
var qc=$('#qc'),formSec=$('#contact');
var prog=$('#readBar'),article=$('.prose');
var ticking=false;
function onScroll(){
 ticking=false;var y=scrollY,vh=innerHeight;
 if(!RM){
  px.forEach(function(el){var r=el.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var k=+el.dataset.px||.2;el.style.transform='translate3d(0,'+((r.top)*-k).toFixed(1)+'px,0)'});
  sc.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;var p=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height)));el.style.setProperty('--sc',(1.18-.18*p).toFixed(4))});
 }
 stmts.forEach(function(s){var r=s.el.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;var p=RM?1:Math.min(1,Math.max(0,(vh*.9-r.top)/(vh*.4+r.height)));s.ws.forEach(function(ws,j){var k=Math.round(p*ws.length);if(k!==s.k[j]){s.k[j]=k;ws.forEach(function(w,i){w.classList.toggle('on',i<k)})}})});
 if(qc)qc.classList.toggle('show',y>vh*.7&&(!formSec||formSec.getBoundingClientRect().top>vh*.6)&&H.scrollHeight-y-vh>500);
 if(prog&&article){var r=article.getBoundingClientRect();var p=Math.min(1,Math.max(0,(vh*.3-r.top)/(r.height-vh*.5)));prog.style.transform='scaleX('+p.toFixed(4)+')'}
 tocSpy&&tocSpy();
 navTone();
}
addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener('resize',function(){requestAnimationFrame(onScroll)});
function copyText(txt,btn,el){
 var l=btn.querySelector('.cl');
 var ok=function(){if(!l)return;var o=l.innerHTML;l.textContent=tx(UI.copied);setTimeout(function(){l.innerHTML=o},1600)};
 var sel=function(){if(!el)return;var r=D.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r)};
 try{navigator.clipboard.writeText(txt).then(ok,sel)}catch(e){sel()}
}
$$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){copyText(b.dataset.copy,b,b.previousElementSibling)})});
$$('[data-copy-url]').forEach(function(b){b.addEventListener('click',function(){copyText(location.href.split('#')[0],b,null)})});
$$('.wcard').forEach(function(c){if(!matchMedia('(hover:hover)').matches)return;var q=0,ex=0,ey=0;
 c.addEventListener('pointermove',function(e){ex=e.clientX;ey=e.clientY;if(q)return;q=requestAnimationFrame(function(){q=0;var r=c.getBoundingClientRect();c.style.setProperty('--mx',(ex-r.left).toFixed(0)+'px');c.style.setProperty('--my',(ey-r.top).toFixed(0)+'px')})});
});
function setErr(inp,msg){var fw=inp.closest('.f'),e=fw&&fw.querySelector('.err');inp.setAttribute('aria-invalid',msg?'true':'false');if(e){e.textContent=msg||'';e.hidden=!msg}}
function checkField(inp){
 var v=(inp.type==='file'?inp.files.length:inp.value.trim());
 if(inp.required&&!v)return tx(UI.req);
 if(inp.type==='checkbox'&&inp.required&&!inp.checked)return tx(UI.req);
 if(inp.type==='tel'&&v&&String(inp.value).replace(/[^\d۰-۹]/g,'').length<10)return tx(UI.badphone);
 if(inp.type==='email'&&v&&!/^\S+@\S+\.\S+$/.test(inp.value.trim()))return tx(UI.bademail);
 if(inp.pattern&&v&&!new RegExp('^(?:'+inp.pattern+')$').test(enD(inp.value.trim())))return tx(UI.badfmt);
 return '';
}
function lt(el){var k=el.querySelector('.'+L);return (k||el).textContent.trim()}
function hid(inp){var h=inp.closest('[hidden]');return !!h&&!h.classList.contains('wz-step')}
function wireForm(form){
 var box=form.closest('.in')||form.parentNode,done=$('.done',box);
 form.addEventListener('submit',function(e){
  e.preventDefault();var first=null;
  $$('input,select,textarea',form).forEach(function(inp){if(hid(inp)||!inp.name)return;var m=checkField(inp);setErr(inp,m);if(m&&!first)first=inp});
  if(first){first.focus();return}
  var subj=form.dataset['subj'+(L==='fa'?'Fa':'En')]||'Polychem',lines=[];
  var picked={};
  $$('input,select,textarea',form).forEach(function(inp){if(hid(inp)||!inp.name||inp.type==='hidden'||inp.disabled)return;
   if(inp.type==='checkbox'){var cg=inp.closest('.cats');if(cg&&inp.checked){var gk=cg.getAttribute('aria-label')||inp.name;if(!picked[gk]){picked[gk]=[];lines.push(gk)}picked[gk].push(lt(inp.closest('label')))}return}
   var v=inp.type==='file'?(inp.files[0]?inp.files[0].name:''):(inp.tagName==='SELECT'?(inp.value?(inp.options[inp.selectedIndex]||{}).text:''):inp.value.trim());
   if(inp.type==='radio'){if(!inp.checked)return;v=lt(inp.closest('label').querySelector('b')||inp.closest('label'))}
   if(!v)return;var lab=inp.id&&form.querySelector('label[for="'+inp.id+'"]'),grp=inp.closest('[role=radiogroup]');lines.push((lab?lt(lab).replace(/\*|^\d+\.\s*/g,'').trim():(grp&&grp.getAttribute('aria-label'))||inp.name)+': '+v)});
  lines=lines.map(function(l){return picked[l]?l+': '+picked[l].join(L==='fa'?'، ':', '):l});
  var body=lines.join('\n'),to=form.dataset.to||SALES;
  var fin=function(sent){form.hidden=true;done.hidden=false;
   $('.done-t',done).textContent=tx(sent?UI.sentT:UI.doneT);$('.done-p',done).textContent=tx(sent?UI.sentP:UI.doneP)+(form.dataset.noteFa&&!sent?' '+form.dataset['note'+(L==='fa'?'Fa':'En')]:'');
   $('pre',done).textContent=body;$('pre',done).hidden=sent;$('.row',done).hidden=sent;
   $('.mailReq',done).href='mailto:'+to+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
   $('.copyReq',done).onclick=function(){copyText(to+'\n\n'+body,$('.copyReq',done),$('pre',done))};
   var r=box.getBoundingClientRect();if(r.top<0)scrollToY(scrollY+r.top-100)};
  if(FORM_ENDPOINT){var fd=new FormData(form);fd.append('_subject',subj);fetch(FORM_ENDPOINT,{method:'POST',body:fd,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;fin(true)}).catch(function(){fin(false)})}
  else fin(false);
 });
 var again=done&&$('.again',done);if(again)again.addEventListener('click',function(){form.reset();form.hidden=false;done.hidden=true;form.dispatchEvent(new Event('reset-ui'));var f=$('input:not([type=hidden])',form);if(f)f.focus()});
}
$$('form[data-mail]').forEach(wireForm);
(function(){try{var q=new URLSearchParams(location.search);q.forEach(function(v,k){var el=D.querySelector('[data-q="'+k+'"]');if(!el)return;if(el.tagName==='SELECT'){var o=$$('option',el).filter(function(o){return o.value===v})[0];if(o)el.value=v}else el.value=v})}catch(e){}})();
var page=D.body.dataset.page;
$$('[data-filter-group]').forEach(function(g){
 var target=$(g.dataset.filterGroup),items=$$('[data-cat]',target),chips=$$('.chip',g),ind=D.createElement('i');ind.className='chip-ind';g.appendChild(ind);
 function move(instant){var on=$('.chip.on',g);if(!on)return;if(instant)ind.style.transition='none';ind.style.width=on.offsetWidth+'px';ind.style.transform='translateX('+(on.offsetLeft)+'px)';if(instant){void ind.offsetWidth;ind.style.transition=''}}
 chips.forEach(function(c){c.addEventListener('click',function(){
  chips.forEach(function(x){x.classList.toggle('on',x===c);x.setAttribute('aria-pressed',x===c)});move();
  var f=c.dataset.f,k=0;target.classList.add('out');
  setTimeout(function(){items.forEach(function(it){var show=f==='all'||it.dataset.cat.split(' ').indexOf(f)>=0;it.hidden=!show;if(show&&!RM){it.style.setProperty('--sd',(k++*.06)+'s');it.classList.remove('enter');void it.offsetWidth;it.classList.add('enter')}});target.classList.remove('out')},RM?0:220);
 })});
 move(true);addEventListener('resize',function(){move(true)});hooks.push(function(){move(true)});
 try{var qf=new URLSearchParams(location.search).get('f'),qc0=qf&&chips.filter(function(c){return c.dataset.f===qf})[0];if(qc0)qc0.click()}catch(e){}
 if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){move(true)});
});
var tocSpy=null;
(function(){var toc=$('#toc');if(!toc||!article)return;var hs=$$('h2',article);
 function build(){toc.innerHTML=hs.filter(function(h){return h.offsetParent}).map(function(h,i){if(!h.id)h.id='s'+i+'-'+L;return '<a href="#'+h.id+'">'+esc(h.textContent.replace(/^\d+\.\s*/,''))+'</a>'}).join('')}
 build();hooks.push(build);
 tocSpy=function(){var cur=null;hs.forEach(function(h){if(h.offsetParent&&h.getBoundingClientRect().top<innerHeight*.35)cur=h});$$('a',toc).forEach(function(a){a.classList.toggle('on',cur&&a.getAttribute('href')==='#'+cur.id)})};
})();
(function(){var tl=$('#timeline');if(!tl)return;var track=$('.tl-track',tl),bar=$('.tl-bar b',tl),items=$$('.tl-item',tl);
 function size(){if(!desk()||RM){tl.style.height='';track.style.transform='';return}var extra=track.scrollWidth-innerWidth+parseFloat(getComputedStyle(D.documentElement).getPropertyValue('--gut'))*2;tl.style.height=(innerHeight+Math.max(0,extra))+'px';tl._extra=Math.max(0,extra)}
 function upd(){if(!desk()||RM){items.forEach(function(it){it.classList.add('on')});return}var r=tl.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/((tl._extra||1))));track.style.transform='translate3d('+(p*(tl._extra||0)*-(H.dir==='rtl'?-1:1)).toFixed(1)+'px,0,0)';if(bar)bar.style.transform='scaleX('+p.toFixed(4)+')';items.forEach(function(it,i){it.classList.toggle('on',p>=i/(items.length)-.02)})}
 size();upd();addEventListener('resize',function(){size();upd()});addEventListener('scroll',upd,{passive:true});hooks.push(function(){size();upd()});
 if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){size();upd()});
})();
(function(){var rail=$('.rail');if(!rail)return;var prev=$('.rail-prev'),next=$('.rail-next');
 function step(d){var c=rail.firstElementChild;var w=c?c.getBoundingClientRect().width+16:300;rail.scrollBy({left:d*w*(H.dir==='rtl'?-1:1),behavior:RM?'auto':'smooth'})}
 if(prev)prev.addEventListener('click',function(){step(-1)});if(next)next.addEventListener('click',function(){step(1)});
})();
(function(){var wz=$('#wizard');if(!wz)return;var steps=$$('.wz-step',wz),dots=$$('.wz-dots li',wz),i=0,form=$('form',wz);
 function show(n){i=n;steps.forEach(function(s,k){s.hidden=k!==n;s.classList.toggle('enter',k===n&&!RM)});dots.forEach(function(d,k){d.classList.toggle('on',k<=n);d.classList.toggle('cur',k===n)});$('.wz-n',wz).textContent=(L==='fa'?faD(n+1):n+1)+' / '+(L==='fa'?faD(steps.length):steps.length);
  $$('[data-for-type]',wz).forEach(function(el){var t=($('input[name=stype]:checked',wz)||{}).value||'company';el.hidden=el.dataset.forType!==t;$$('input,select,textarea',el).forEach(function(x){x.disabled=el.hidden})});
  var r=wz.getBoundingClientRect();if(r.top<0)scrollToY(scrollY+r.top-100)}
 $$('.wz-next',wz).forEach(function(b){b.addEventListener('click',function(){var bad=null;$$('input,select,textarea',steps[i]).forEach(function(inp){if(inp.closest('[hidden]')||!inp.name||inp.disabled)return;var m=checkField(inp);setErr(inp,m);if(m&&!bad)bad=inp});if(bad){bad.focus();return}show(i+1)})});
 $$('.wz-back',wz).forEach(function(b){b.addEventListener('click',function(){show(i-1)})});
 form.addEventListener('reset-ui',function(){show(0)});
 hooks.push(function(){show(i)});show(0);
})();
(function(){var el=$('#openNow');if(!el)return;
 function upd(){var now=new Date(),utc=now.getTime()+now.getTimezoneOffset()*60000,t=new Date(utc+3.5*3600000),d=t.getDay(),m=t.getHours()*60+t.getMinutes();
  var close=(d===4||d===5)?16*60:17*60,open=m>=8*60&&m<close;el.classList.toggle('open',open);
  $('.on-t',el).textContent=tx(open?t2('الان باز هستیم','Open now'):t2('الان بسته‌ایم','Closed now'));
  $('.on-s',el).textContent=tx(open?t2('تا ساعت '+faD(close/60)+' جواب می‌دهیم','Answering until '+(close/60)+':00'):t2('فردا از ساعت ۸ صبح جواب می‌دهیم','Back at 8:00 tomorrow (Tehran time)'))}
 upd();setInterval(upd,60000);hooks.push(upd);
})();
$$('.file input').forEach(function(inp){var lab=inp.closest('.file').querySelector('.file-n');var o=lab.innerHTML;inp.addEventListener('change',function(){lab.textContent=inp.files[0]?inp.files[0].name:'';if(!inp.files[0])lab.innerHTML=o})});
var ld=$('#loader');
function hideLoader(){if(!ld)return;ld.classList.add('done');setTimeout(function(){ld.remove()},1200)}
if(ld){var seen=false;try{seen=sessionStorage.getItem('pc-loaded')==='1';sessionStorage.setItem('pc-loaded','1')}catch(e){}
 if(seen||RM)ld.remove();else{var t0=performance.now();addEventListener('load',function(){setTimeout(hideLoader,Math.max(0,1900-(performance.now()-t0)))});setTimeout(hideLoader,4500)}}
function optText(){$$('option[data-fa]').forEach(function(o){o.textContent=o.getAttribute('data-'+L)})}
hooks.push(optText);optText();
setTitle();setAttrs();onScroll();
requestAnimationFrame(function(){requestAnimationFrame(function(){H.classList.add('ready')})});
})();
