(function(){
'use strict';
var MYPOLYCHEM_URL='https://myportal.polychemmb.com/';
var POLYBUY_URL='polybuy.html';
var D=document,H=D.documentElement;
function b(fa,en){return '<span class="fa">'+fa+'</span><span class="en">'+en+'</span>'}
var USER='<svg class="lc-u" viewBox="0 0 20 20"><circle cx="10" cy="7" r="3.5"/><path d="M3.5 17.5c.8-3.2 3.3-5 6.5-5s5.7 1.8 6.5 5"/></svg>';
var GO='<span class="lc-go" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg></span>';
var css=''+
"@font-face{font-family:'Montserrat';font-weight:600;font-display:swap;src:url(assets/fonts/montserrat-600.woff2) format('woff2');unicode-range:U+0000-00FF,U+2000-206F}"+
"@font-face{font-family:'Montserrat';font-weight:800;font-display:swap;src:url(assets/fonts/montserrat-800.woff2) format('woff2');unicode-range:U+0000-00FF,U+2000-206F}"+
'.lc-btn{display:inline-flex;align-items:center;gap:8px;height:45px;padding-inline:16px;border-radius:999px;border:1px solid rgba(255,255,255,.35);font-size:14px;font-weight:600;white-space:nowrap;transition:border-color .45s,background-color .4s,color .4s}'+
'.lc-btn:hover{background:#FFCB05;border-color:#FFCB05;color:#16181B}'+
'.nav.light .lc-btn{border-color:rgba(22,24,27,.14)}.nav.light .lc-btn:hover{border-color:#FFCB05}'+
'.lc-u{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.6;flex:none}'+
'@media (max-width:809px){.lc-btn{height:42px;padding-inline:12px}}'+
'@media (max-width:389px){.lc-btn .lc-t{display:none}.lc-btn{width:42px;justify-content:center;padding:0}}'+
'.lc{position:fixed;inset:0;z-index:200;pointer-events:none;visibility:hidden}'+
'.lc *{border-radius:0}'+
'.lc.on{pointer-events:auto;visibility:visible}'+
'.lc-p{position:absolute;inset:0;display:flex;flex-direction:column;gap:clamp(16px,2.4vw,28px);color:#fff;overflow:auto;overscroll-behavior:contain;'+
  'padding:calc(18px + env(safe-area-inset-top,0px)) clamp(16px,3vw,40px) calc(18px + env(safe-area-inset-bottom,0px));'+
  'background:radial-gradient(60% 50% at 88% 0%,rgba(255,203,5,.18),rgba(255,203,5,0) 70%),radial-gradient(50% 45% at 0% 100%,rgba(245,140,10,.12),rgba(245,140,10,0) 70%),#111315;'+
  'transform:translateY(100%);transition:transform .75s cubic-bezier(.16,1,.3,1)}'+
'.lc.on .lc-p{transform:none}'+
'.lc.drag .lc-p{transition:none}'+
'.lc-grab{display:none;width:44px;height:4px;background:#3A3D42;margin:-6px auto -4px;flex:none}'+
'.lc-h{display:flex;justify-content:space-between;align-items:center;gap:16px;flex:none}'+
'.lc-h img{height:24px;width:auto}'+
'.lc-x{width:46px;height:46px;display:grid;place-items:center;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);color:#fff;transition:background-color .3s,color .3s}'+
'.lc-x:hover{background:#fff;color:#16181B}'+
'.lc-x svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.8;transition:transform .5s cubic-bezier(.16,1,.3,1)}'+
'.lc-x:hover svg{transform:rotate(90deg)}'+
'.lc-ttl{font-family:Montserrat,var(--f-body,sans-serif);font-weight:800;font-size:clamp(30px,4.2vw,64px);line-height:1;letter-spacing:-.035em;margin:clamp(4px,2vh,24px) 0 0;flex:none}'+
'html[lang=fa] .lc-ttl{font-family:var(--f-fa);font-weight:900;letter-spacing:0;line-height:1.3}'+
'.lc-ttl em{font-style:normal;color:#77787B}'+
'.lc-g{flex:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(10px,1.4vw,18px);min-height:0}'+
'.lc-d{position:relative;overflow:hidden;isolation:isolate;min-height:260px;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(20px,2.4vw,34px);'+
  'transition:transform .6s cubic-bezier(.16,1,.3,1),box-shadow .6s cubic-bezier(.16,1,.3,1);-webkit-tap-highlight-color:transparent}'+
'.lc-d:hover{transform:translateY(-4px)}'+
'.lc-d:active{transform:scale(.985)}'+
'.lc-d img{position:absolute;z-index:-1;pointer-events:none;transition:transform 1.4s cubic-bezier(.16,1,.3,1)}'+
'.lc-d:hover img{transform:scale(1.06)}'+
'.lc-d .ln{position:absolute;z-index:-1;inset-block:0;inset-inline-end:18%;width:2px;background:currentColor;opacity:.12}'+
'.lc-d .ln::after{content:"";position:absolute;top:30%;inset-inline-start:-4px;width:10px;height:22%;background:currentColor}'+
'.lc-d.pb{color:#16181B;background:radial-gradient(120% 90% at 100% 0%,#FFE77A 0%,#FFCB05 38%,#F7A70B 78%,#EE8A0C 100%);box-shadow:0 30px 70px -30px rgba(247,167,11,.6),inset 0 1px 0 rgba(255,255,255,.55)}'+
'html[dir=rtl] .lc-d.pb{background:radial-gradient(120% 90% at 0% 0%,#FFE77A 0%,#FFCB05 38%,#F7A70B 78%,#EE8A0C 100%)}'+
'.lc-d.pb::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(155deg,rgba(255,255,255,.40) 0%,rgba(255,255,255,0) 36%),radial-gradient(80% 60% at 0% 100%,rgba(255,255,255,.16),rgba(255,255,255,0) 70%)}'+
'.lc-d.pb img{inset-block-end:-12%;inset-inline-end:-6%;width:60%;height:auto;mix-blend-mode:multiply;opacity:.36;-webkit-mask:radial-gradient(closest-side,#000 55%,transparent);mask:radial-gradient(closest-side,#000 55%,transparent)}'+
'.lc-d.pb:hover{box-shadow:0 40px 90px -30px rgba(247,167,11,.85),inset 0 1px 0 rgba(255,255,255,.55)}'+
'.lc-d.mp{background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.12);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}'+
'.lc-d.mp img{inset:0;width:100%;height:100%;object-fit:cover;opacity:.22;filter:grayscale(1);-webkit-mask:linear-gradient(0deg,transparent 10%,#000 80%);mask:linear-gradient(0deg,transparent 10%,#000 80%)}'+
'.lc-d.mp .ln{color:#FFCB05;opacity:.5;width:1px}'+
'.lc-pill{align-self:flex-start;display:inline-flex;align-items:center;gap:8px;height:32px;padding-inline:12px;font-size:13px;font-weight:600}'+
'.pb .lc-pill{background:#16181B;color:#FFCB05}'+
'.mp .lc-pill{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.16)}'+
'.lc-pill i{width:7px;height:7px;background:#FFCB05}'+
'.mp .lc-pill i{background:#77787B}'+
'.lc-ft{display:flex;align-items:flex-end;justify-content:space-between;gap:16px}'+
'.lc-nm{display:block;font-family:Montserrat,sans-serif;font-weight:800;font-size:clamp(40px,5.4vw,92px);line-height:.92;letter-spacing:-.045em;direction:ltr;unicode-bidi:isolate}'+
'.lc-sub{display:block;margin-top:10px;font-size:clamp(14px,1.1vw,17px);font-weight:600}'+
'.pb .lc-sub{color:#3B2A00}.mp .lc-sub{color:#BEBEBF}'+
'.lc-go{flex:none;width:clamp(52px,4.6vw,68px);height:clamp(52px,4.6vw,68px);display:grid;place-items:center;transition:transform .6s cubic-bezier(.16,1,.3,1),background-color .3s}'+
'.lc-go svg{width:38%;height:38%;fill:none;stroke:currentColor;stroke-width:1.8;transition:transform .6s cubic-bezier(.16,1,.3,1)}'+
'html[dir=rtl] .lc-go svg{transform:scaleX(-1)}'+
'.pb .lc-go{background:#16181B;color:#FFCB05}.mp .lc-go{background:#FFCB05;color:#16181B}'+
'.lc-d:hover .lc-go svg{transform:translate(3px,-3px)}html[dir=rtl] .lc-d:hover .lc-go svg{transform:scaleX(-1) translate(3px,-3px)}'+
'.lc-f{flex:none;display:flex;justify-content:center;flex-wrap:wrap;font-size:14px;color:#8B8C8D}'+
'.lc-f a{color:#fff;margin-inline-start:6px;border-bottom:1px solid #FFCB05;padding-bottom:1px}'+
'html.motion .lc.on .lc-rv{animation:lcr .9s cubic-bezier(.16,1,.3,1) both;animation-delay:calc(.18s + var(--i,0)*.09s)}'+
'@keyframes lcr{from{opacity:0;transform:translateY(34px)}}'+
'@media (max-width:809px){.lc-grab{display:block}.lc-g{grid-template-columns:minmax(0,1fr);grid-template-rows:1fr 1fr}.lc-d{min-height:190px}.lc-ttl{margin-top:0}}'+
'@media (max-width:809px) and (max-height:640px){.lc-d{min-height:160px}}'+
'@media (prefers-reduced-motion:reduce){.lc-p{transition:none}}';
var st=D.createElement('style');st.textContent=css;D.head.appendChild(st);
var end=D.querySelector('.nav-end');
if(end){
  var btn=D.createElement('button');btn.type='button';btn.className='lc-btn';btn.setAttribute('aria-haspopup','dialog');
  btn.innerHTML=USER+'<span class="lc-t">'+b('ورود','Login')+'</span>';
  end.insertBefore(btn,end.querySelector('.nav-cta')||end.firstChild.nextSibling);
  btn.addEventListener('click',open);
}
var mm=D.querySelector('.menu-in');
if(mm){var mi=D.createElement('button');mi.type='button';mi.className='mi';mi.style.width='100%';mi.innerHTML=b('ورود','Login')+'<svg class="ic ar"><use href="#i-arr"/></svg>';
  var first=mm.querySelector('.mi');mm.insertBefore(mi,first);mi.addEventListener('click',function(){var mb=D.getElementById('menuBtn');if(mb&&mb.getAttribute('aria-expanded')==='true')mb.click();setTimeout(open,250)})}
D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-login]');if(a){e.preventDefault();open()}});
var ov=D.createElement('div');ov.className='lc';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-hidden','true');ov.setAttribute('aria-label','Sign in');
ov.innerHTML='<div class="lc-p">'+
  '<span class="lc-grab" aria-hidden="true"></span>'+
  '<div class="lc-h"><img src="assets/img/logo-white-s.png" alt="Polychem"><button type="button" class="lc-x" aria-label="Close"><svg viewBox="0 0 14 14"><path d="M2 2l10 10M12 2 2 12"/></svg></button></div>'+
  '<h2 class="lc-ttl lc-rv">'+b('ورود <em>به پلیکم</em>','Sign in <em>to Polychem</em>')+'</h2>'+
  '<div class="lc-g">'+
    '<a class="lc-d pb lc-rv" style="--i:1" href="'+POLYBUY_URL+'"><img src="assets/img/a-pellets.webp" alt=""><i class="ln"></i>'+
      '<span class="lc-pill"><i></i>'+b('مشتریان','Clients')+'</span>'+
      '<span class="lc-ft"><span><span class="lc-nm">PolyBuy</span><span class="lc-sub">'+b('سفارش، پیگیری، جایزه','Order, track, earn')+'</span></span>'+GO+'</span></a>'+
    '<a class="lc-d mp lc-rv" style="--i:2" href="'+MYPOLYCHEM_URL+'"><img src="assets/img/hdchem-wide.webp" alt=""><i class="ln"></i>'+
      '<span class="lc-pill"><i></i>'+b('تیم پلیکم','Polychem team')+'</span>'+
      '<span class="lc-ft"><span><span class="lc-nm">MyPolychem</span><span class="lc-sub">'+b('پورتال کارکنان','Staff portal')+'</span></span>'+GO+'</span></a>'+
  '</div>'+
  '<div class="lc-f lc-rv" style="--i:3">'+b('مشتری جدید هستید؟','New to Polychem?')+'<a href="'+POLYBUY_URL+'#/apply">'+b('درخواست حساب','Apply for an account')+'</a></div>'+
'</div>';
D.body.appendChild(ov);
var P=ov.querySelector('.lc-p'),last=null;
function open(){last=D.activeElement;ov.classList.add('on');ov.setAttribute('aria-hidden','false');H.style.overflow='hidden';setTimeout(function(){var f=ov.querySelector('.lc-d');f&&f.focus({preventScroll:true})},450)}
function close(){ov.classList.remove('on');P.style.transform='';ov.setAttribute('aria-hidden','true');H.style.overflow='';if(last&&last.focus)last.focus()}
ov.querySelector('.lc-x').addEventListener('click',close);
D.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('on'))close()});
var y0=null,dy=0;
P.addEventListener('touchstart',function(e){if(P.scrollTop>0){y0=null;return}y0=e.touches[0].clientY;dy=0},{passive:true});
P.addEventListener('touchmove',function(e){if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy>0){ov.classList.add('drag');P.style.transform='translateY('+dy+'px)'}},{passive:true});
P.addEventListener('touchend',function(){if(y0==null)return;ov.classList.remove('drag');if(dy>120)close();else P.style.transform='';y0=null});
if(location.hash==='#login')open();
})();
