(function(){
'use strict';
var D=document,H=D.documentElement,W=window;
var L=H.lang==='fa'?'fa':'en';
var P=W.PB_P||[],FAM=W.PB_FAM||{};
var KEY='pb-demo-v2';
function t(fa,en){return L==='fa'?fa:en}
function tx(o){return o==null?'':typeof o==='string'?o:(o[L]||o.en)}
function $(s,r){return (r||D).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function nf(x,d){return new Intl.NumberFormat(L==='fa'?'fa-IR':'en-US',{maximumFractionDigits:d==null?2:d,minimumFractionDigits:0}).format(x)}
function ic(id,c){return '<svg class="ic'+(c?' '+c:'')+'"><use href="#i-'+id+'"/></svg>'}
var ARR=ic('arr','ar');
var LINES=function(){return '<span class="lines" aria-hidden="true">'+
 '<i class="v" style="--k:0;inset-inline-start:18%;top:0;width:3px;height:100%"></i><i class="v" style="--k:1;inset-inline-start:24%;top:22%;width:10px;height:78%"></i>'+
 '<i style="--k:2;inset-inline-start:0;top:46%;width:100%;height:3px"></i><i style="--k:3;inset-inline-start:8%;top:40%;width:60%;height:10px"></i>'+
 '<i class="v" style="--k:4;inset-inline-start:62%;top:30%;width:3px;height:70%"></i><i class="y" style="--k:5;inset-inline-start:30%;top:84%;width:22%;height:12px"></i></span>'};
function money(x,short){
  if(x>=1e9)return nf(x/1e9,2)+(L==='fa'?' میلیارد':'B')+(short?'':t(' تومان',' Toman'));
  return nf(x/1e6,x>=1e8?0:1)+(L==='fa'?' میلیون':'M')+(short?'':t(' تومان',' Toman'));
}
function tons(x){return nf(x,2)+t(' تن',' t')}
var DAY=864e5;
function dt(ms,long){
  try{return new Intl.DateTimeFormat(L==='fa'?'fa-IR-u-ca-persian':'en-GB',long?{weekday:'short',day:'numeric',month:'long'}:{day:'numeric',month:'short'}).format(new Date(ms))}catch(e){return new Date(ms).toDateString()}
}
function byId(id){for(var i=0;i<P.length;i++)if(P[i].id===id)return P[i];return P[0]}
var TIERS=[
  {k:'member',fa:'عضو',en:'Member',min:0,mult:1,disc:0,perks:[['قیمت قراردادی شما در پورتال','Your contract price, online'],['۱ امتیاز برای هر ۱ میلیون تومان','1 point per 1M Toman'],['پیگیری زنده سفارش','Live order tracking']]},
  {k:'silver',fa:'نقره‌ای',en:'Silver',min:25,mult:1.1,disc:.015,perks:[['۱٫۵٪ تخفیف روی قیمت پایه','1.5% off list price'],['امتیاز ×۱٫۱','Points ×1.1'],['اولویت در بارگیری','Priority loading']]},
  {k:'gold',fa:'طلایی',en:'Gold',min:100,mult:1.25,disc:.03,perks:[['۳٪ تخفیف روی قیمت پایه','3% off list price'],['حمل رایگان تا تهران و تبریز','Free freight to Tehran & Tabriz'],['چک ۶۰ روزه','60-day cheque terms'],['امتیاز ×۱٫۲۵','Points ×1.25']]},
  {k:'black',fa:'مشکی',en:'Black',min:300,mult:1.5,disc:.05,perks:[['۵٪ تخفیف روی قیمت پایه','5% off list price'],['مدیر حساب اختصاصی','Dedicated account manager'],['رزرو ظرفیت تولید ماهانه','Reserved monthly capacity'],['امتیاز ×۱٫۵','Points ×1.5']]}
];
var REWARDS=[
  {id:'kit',cost:300,fa:'کیت نمونه ۵ گرید',en:'5-grade sample kit',dfa:'۵ نمونه ۱ کیلویی از هر گریدی که بخواهید، رایگان به کارخانه‌تان.',den:'Five 1 kg samples of any grades, shipped free to your plant.'},
  {id:'lab',cost:600,fa:'تست آزمایشگاهی رایگان',en:'Free lab trial',dfa:'گرید را روی مواد خودتان در آزمایشگاه ما تست می‌کنیم و گزارش می‌دهیم.',den:'We run the grade on your own resin in our lab and send the report.'},
  {id:'color',cost:900,fa:'تطبیق رنگ اختصاصی',en:'Custom colour match',dfa:'نمونه‌تان را بفرستید؛ رنگ دقیق را برایتان می‌سازیم.',den:'Send your swatch; we match the exact shade for you.'},
  {id:'prio',cost:1200,fa:'بارگیری فوری',en:'Express loading',dfa:'سفارش بعدی‌تان اول صف بارگیری کارخانه می‌رود.',den:'Your next order jumps to the front of the loading queue.'},
  {id:'freight',cost:1800,fa:'حمل رایگان سفارش بعدی',en:'Free freight, next order',dfa:'کرایه حمل سفارش بعدی تا هر شهر ایران با ما.',den:'We cover freight on your next order to any city in Iran.'},
  {id:'terms',cost:2500,fa:'۱۵ روز مهلت بیشتر',en:'+15 days payment terms',dfa:'سررسید چک سفارش بعدی ۱۵ روز عقب‌تر می‌رود.',den:'Push the cheque due date of your next order by 15 days.'},
  {id:'disc',cost:4000,fa:'۲٪ تخفیف سفارش بعدی',en:'2% off your next order',dfa:'تا سقف ۵۰ میلیون تومان، روی کل فاکتور.',den:'On the whole invoice, up to 50M Toman.'},
  {id:'eng',cost:6000,fa:'بازدید مهندس از خط شما',en:'Engineer visit to your line',dfa:'مهندس فرایند ما یک روز کامل کنار خط تولید شما.',den:'A full day with our process engineer at your line.'}
];
var CITIES=[
  {k:'jolfa',fa:'تحویل درب کارخانه (جلفا)',en:'Factory pickup (Jolfa)',fr:0},
  {k:'tabriz',fa:'تبریز',en:'Tabriz',fr:1.9e6},
  {k:'tehran',fa:'تهران',en:'Tehran',fr:4.2e6},
  {k:'karaj',fa:'کرج',en:'Karaj',fr:4e6},
  {k:'qazvin',fa:'قزوین',en:'Qazvin',fr:3.6e6},
  {k:'rasht',fa:'رشت',en:'Rasht',fr:4.1e6},
  {k:'qom',fa:'قم',en:'Qom',fr:4.6e6},
  {k:'arak',fa:'اراک',en:'Arak',fr:4.8e6},
  {k:'isfahan',fa:'اصفهان',en:'Isfahan',fr:5.6e6},
  {k:'mashhad',fa:'مشهد',en:'Mashhad',fr:7.4e6},
  {k:'shiraz',fa:'شیراز',en:'Shiraz',fr:7.9e6}
];
function city(k){for(var i=0;i<CITIES.length;i++)if(CITIES[i].k===k)return CITIES[i];return CITIES[2]}
var STAGES=[['ثبت شد','Submitted'],['تأیید شد','Confirmed'],['در حال تولید','In production'],['کنترل کیفیت','QC passed'],['در راه','On the way'],['تحویل شد','Delivered']];
var TRUCK=24; 
var VAT=.10;
function seed(){
  var n=Date.now();
  return {auth:false,phone:'',cart:[],points:1240,ytd:64,coupons:[],seq:24120,qseq:3022,
    co:{city:'tehran',addr:0,pay:'cheque30',date:0,po:'',note:''},
    orders:[
      {id:'PB-24117',at:n-4*DAY,lines:[{id:'polyfill-1300-ewa',q:12,pk:'jumbo'}],st:4,city:'tehran',pay:'cheque30',eta:n+1*DAY,pts:262,truck:'IR 15 · 345 E 26'},
      {id:'PB-24109',at:n-2*DAY,lines:[{id:'slipchem-e178',q:1,pk:'bag'},{id:'uvchem-mb-r18',q:.5,pk:'bag'}],st:2,city:'tabriz',pay:'cash',eta:n+4*DAY,pts:322},
      {id:'PB-24088',at:n-26*DAY,lines:[{id:'polyfill-1300-ewa',q:10,pk:'jumbo'},{id:'drychem-70',q:.5,pk:'bag'}],st:5,city:'tehran',pay:'cheque30',eta:n-21*DAY,pts:290},
      {id:'PB-24051',at:n-55*DAY,lines:[{id:'calcichem-110-frf',q:8,pk:'jumbo'}],st:5,city:'tehran',pay:'cheque30',eta:n-50*DAY,pts:184}
    ],
    quotes:[
      {id:'Q-3021',type:'color',at:n-3*DAY,st:'quoted',grade:'',q:3,fa:'آبی اختصاصی برای فیلم سفره، مطابق نمونه شما',en:'Custom blue for tablecloth film, matched to your swatch',price:74e6,valid:n+5*DAY},
      {id:'Q-3015',type:'volume',at:n-1*DAY,st:'review',grade:'polyfill-1300-ewa',q:60,fa:'۶۰ تن در ۳ ماه، تحویل ماهانه',en:'60 t over 3 months, monthly drops'},
      {id:'Q-2987',type:'trial',at:n-40*DAY,st:'accepted',grade:'calcichem-110-frf',q:8,fa:'تست روی خط رافیا، تبدیل به سفارش شد',en:'Raffia line trial, turned into an order'}
    ],
    hist:[
      {at:n-4*DAY,fa:'سفارش PB-24117',en:'Order PB-24117',p:262},
      {at:n-2*DAY,fa:'سفارش PB-24109 (نقدی، ۲۰٪ امتیاز بیشتر)',en:'Order PB-24109 (cash, +20% points)',p:322},
      {at:n-18*DAY,fa:'معرفی کارخانه نایلون آریا',en:'Referred Arya Nylon',p:500},
      {at:n-30*DAY,fa:'کیت نمونه ۵ گرید',en:'5-grade sample kit',p:-300}
    ]};
}
var S;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.orders)S=seed();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function tierOf(y){var r=TIERS[0];TIERS.forEach(function(x){if(y>=x.min)r=x});return r}
function nextTier(y){for(var i=0;i<TIERS.length;i++)if(TIERS[i].min>y)return TIERS[i];return null}
function TIER(){return tierOf(S.ytd)}
function myPrice(p){return Math.round(p.price*1000*(1-TIER().disc)/1e4)*1e4} 
function listPrice(p){return p.price*1000}
function nextReward(){for(var i=0;i<REWARDS.length;i++)if(REWARDS[i].cost>S.points)return REWARDS[i];return null}
function cartQty(){return S.cart.reduce(function(a,l){return a+l.q},0)}
function quote(lines,co){
  var sub=0,list=0,q=0;
  lines.forEach(function(l){var p=byId(l.id);sub+=myPrice(p)*l.q;list+=listPrice(p)*l.q;q+=l.q});
  var c=city(co.city),tr=TIER();
  var fr=c.fr*q;var frFree=(tr.k==='gold'||tr.k==='black')&&(c.k==='tehran'||c.k==='tabriz');
  if(S.coupons.some(function(x){return x.id==='freight'&&!x.used}))frFree=true;
  if(frFree)fr=0;
  var cash=co.pay==='cash'?Math.round(sub*.02):0;
  var vat=Math.round((sub-cash+fr)*VAT);
  var total=sub-cash+fr+vat;
  var pts=Math.floor((sub-cash)/1e6*tr.mult*(co.pay==='cash'?1.2:1));
  return {sub:sub,list:list,save:list-sub,q:q,fr:fr,frFree:frFree,cash:cash,vat:vat,total:total,pts:pts};
}
function packText(p,q,pk){
  if(pk==='jumbo')return nf(Math.ceil(q))+t(' جامبوبگ ۱ تنی',' × 1 t jumbo bags');
  var bags=Math.round(q*40);
  return nf(bags)+t(' کیسه ۲۵ کیلویی',' × 25 kg bags')+' · '+nf(Math.ceil(q))+t(' پالت',' pallet'+(Math.ceil(q)>1?'s':''));
}
function stockTag(p){
  var m={in:['موجود','In stock','t-in'],low:['موجودی محدود','Low stock','t-low'],make:['تولید سفارشی','Made to order','t-make'],'new':['جدید','New','t-new']}[p.stock];
  return '<span class="tagx '+m[2]+'"><i></i>'+t(m[0],m[1])+'</span>';
}
function leadText(p){return t('ارسال ظرف '+nf(p.lead)+' روز کاری','Ships in '+p.lead+' working days')}
var route={name:'home',arg:'',q:{}};
function parse(){
  var h=location.hash.replace(/^#\/?/,'');var qs='';
  if(h.indexOf('?')>-1){qs=h.split('?')[1];h=h.split('?')[0]}
  var parts=h.split('/');var q={};
  qs.split('&').forEach(function(kv){if(!kv)return;var a=kv.split('=');q[a[0]]=decodeURIComponent(a[1]||'')});
  return {name:parts[0]||'home',arg:parts[1]||'',q:q};
}
function go(h){if(location.hash==='#/'+h)render();else location.hash='#/'+h}
var VIEWS={};
var PUBLIC={login:1,apply:1};
function render(){
  route=parse();
  if(!S.auth&&!PUBLIC[route.name]){route={name:'login',arg:'',q:{}}}
  if(S.auth&&route.name==='login'){route={name:'home',arg:'',q:{}}}
  var v=VIEWS[route.name]||VIEWS.home;
  var app=$('#app');
  if(PUBLIC[route.name]){app.innerHTML=v();}
  else{app.innerHTML=shell(v());}
  var view=$('.view');
  if(view){view.classList.remove('in');void view.offsetWidth;view.classList.add('in');$$('.view>*').forEach(function(el,i){el.style.setProperty('--i',Math.min(i,8))})}
  W.scrollTo(0,0);
  D.title=(route.name==='login'?'PolyBuy':'PolyBuy · '+titleOf(route.name))+' | Polychem';
  after();
}
var AFTER=[];
function after(){
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    $$('[data-w]').forEach(function(el){el.style.width=el.getAttribute('data-w')});
    $$('[data-off]').forEach(function(el){el.style.strokeDashoffset=el.getAttribute('data-off')});
    $$('[data-count]').forEach(countUp);
  })});
  while(AFTER.length)AFTER.shift()();
}
function countUp(el){
  var to=+el.getAttribute('data-count');if(!H.classList.contains('motion')){el.textContent=nf(to,0);return}
  var t0=performance.now(),dur=1200;
  (function f(now){var k=Math.min(1,(now-t0)/dur);k=1-Math.pow(1-k,3);el.textContent=nf(Math.round(to*k),0);if(k<1)requestAnimationFrame(f)})(t0);
}
function titleOf(n){return {home:t('خانه','Home'),grades:t('گریدها','Grades'),grade:t('گرید','Grade'),checkout:t('ثبت سفارش','Checkout'),done:t('سفارش ثبت شد','Order placed'),orders:t('سفارش‌ها','Orders'),order:t('سفارش','Order'),quotes:t('استعلام قیمت','Quotes'),club:t('باشگاه','Club'),account:t('حساب','Account')}[n]||'PolyBuy'}
var NAVS=[['home','home','خانه','Home'],['grades','grid','گریدها و قیمت','Grades & prices'],['orders','box','سفارش‌های من','My orders'],['quotes','doc','استعلام قیمت','Quotes'],['club','star','باشگاه پلی‌بای','PolyBuy Club'],['account','user','حساب شرکت','Company account']];
function curTab(){var n=route.name;return n==='grade'?'grades':n==='order'?'orders':n==='checkout'||n==='done'?'grades':n}
function shell(inner){
  var cur=curTab(),tr=TIER(),nr=nextReward();
  var act=S.orders.filter(function(o){return o.st<5}).length;
  var nav=NAVS.map(function(n){
    var b=n[0]==='orders'&&act?'<span class="bdg">'+nf(act)+'</span>':'';
    return '<a class="nv'+(cur===n[0]?' cur':'')+'" href="#/'+n[0]+'">'+ic(n[1])+'<span>'+t(n[2],n[3])+'</span>'+b+'</a>'}).join('');
  var tabs=[['home','home','خانه','Home'],['grades','grid','گریدها','Grades'],['orders','box','سفارش‌ها','Orders'],['quotes','doc','استعلام','Quotes'],['club','star','باشگاه','Club']].map(function(n){
    var b=n[0]==='orders'&&act?'<span class="bdg">'+nf(act)+'</span>':'';
    return '<a class="'+(cur===n[0]?'cur':'')+'" href="#/'+n[0]+'">'+ic(n[1])+'<span>'+t(n[2],n[3])+'</span>'+b+'</a>'}).join('');
  var TK=['home','grades','orders','quotes','club'],li=TK.indexOf(cur),lp=window.__lensI==null?li:window.__lensI;window.__lensI=li;
  var lens=li<0?'':'<span class="lens" style="--i:'+(lp<0?li:lp)+'"></span>';
  if(li>=0&&lp!==li)AFTER.push(function(){var l=$('.tabs .lens');if(l)requestAnimationFrame(function(){requestAnimationFrame(function(){l.style.setProperty('--i',li)})})});
  var cq=S.cart.length;
  return '<aside class="side">'+
    '<div class="side-top"><a class="brand" href="index.html" title="polychemmb.com"><img src="assets/img/logo-white-s.png" alt="Polychem"><span class="tag">POLYBUY</span></a></div>'+
    '<nav>'+nav+'</nav>'+
    '<a class="side-club" href="#/club"><div class="row"><small>'+t('امتیاز شما','Your points')+' · '+tx(tr)+'</small><b class="num">'+nf(S.points,0)+'</b></div>'+
      '<div class="meter"><i data-w="'+(nr?Math.min(100,S.points/nr.cost*100):100)+'%"></i></div>'+
      '<small>'+(nr?t(nf(nr.cost-S.points,0)+' امتیاز تا «'+nr.fa+'»',nf(nr.cost-S.points,0)+' pts to “'+nr.en+'”'):t('همه جایزه‌ها باز است','Every reward unlocked'))+'</small></a>'+
    '<div class="side-bot"><span>'+t('صنایع بسته‌بندی صبا','Saba Packaging Ind.')+'</span><button class="lang" data-act="lang">'+t('EN','فا')+'</button></div>'+
  '</aside>'+
  '<div class="main">'+ribbon()+'<header class="top">'+
    '<a class="mtop-logo brand" href="#/home"><img src="assets/img/logo-ink-s.png" alt="Polychem" style="filter:none"><span class="tag">POLYBUY</span></a>'+
    '<div class="crumb"><span>PolyBuy</span><span>/</span><b>'+titleOf(route.name)+'</b></div>'+
    '<div class="top-end">'+
      '<label class="srch">'+ic('search')+'<input type="search" id="q" placeholder="'+t('جستجوی گرید، مثلاً UV','Search grades, e.g. UV')+'" value="'+esc(route.q.q||'')+'"></label>'+
      '<button class="cartb" data-act="cart" aria-label="'+t('سبد خرید','Cart')+'">'+ic('cart')+'<span class="lbl">'+t('سبد','Cart')+'</span><span class="n" id="cartn">'+nf(cq)+'</span></button>'+
      '<a class="avatar" href="#/account" title="'+t('حامد کریمی · حساب','Hamed Karimi · Account')+'"><img src="assets/img/avatar-hk.svg" alt="'+t('حامد کریمی','Hamed Karimi')+'" width="42" height="42"><i class="on"></i></a>'+
    '</div></header>'+
    '<main class="view">'+inner+'</main></div>'+
  '<nav class="tabs" aria-label="PolyBuy">'+lens+tabs+'</nav>'+
  '<span class="demo-pill">'+t('نسخه نمایشی','Demo')+'</span>';
}
function pcard(p){
  var tr=TIER();
  return '<article class="pc">'+
    '<a class="im" href="#/grade/'+p.id+'"><img src="assets/img/'+p.img+'" alt="" loading="lazy">'+stockTag(p)+'<span class="tagx fam">'+tx(FAM[p.fam])+'</span></a>'+
    '<div class="bd"><a href="#/grade/'+p.id+'" class="code">'+p.code+'</a><p class="app">'+tx(p.app)+'</p>'+
      '<div class="hl"><b>'+(typeof p.hl[0]==='string'?p.hl[0]:tx(p.hl[0]))+'</b><span>'+tx(p.hl[1])+'</span></div></div>'+
    '<div class="pr"><div class="price"><small>'+t('قیمت شما برای هر تن','Your price per ton')+'</small><b>'+money(myPrice(p))+'</b>'+(tr.disc?'<s>'+money(listPrice(p))+'</s>':'')+'</div>'+
      '<span class="lock">'+ic('clock')+'<span>'+leadText(p)+'</span></span></div>'+
    '<div class="ft"><a href="'+p.page+'" target="_blank" rel="noopener">'+ic('dl')+t('برگه فنی','Data sheet')+'</a><button class="add" data-act="quick" data-id="'+p.id+'">'+ic('cart')+t('افزودن '+tons(p.moq),'Add '+tons(p.moq))+'</button></div>'+
  '</article>';
}
var deferredPrompt=null;
W.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredPrompt=e;if(route.name==='home')render()});
function standalone(){return (W.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone}
function installBanner(){
  var off;try{off=localStorage.getItem('pb-install-off')}catch(e){}
  if(off||standalone())return '';
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  var shareIc='<svg class="share" viewBox="0 0 14 14"><path d="M7 1.5v8M4 4.5l3-3 3 3M3 7H2v5.5h10V7h-1"/></svg>';
  return '<div class="install"><img src="assets/img/polybuy-192.png" alt=""><div><b>'+t('پلی‌بای را روی گوشی نصب کنید','Install PolyBuy on your phone')+'</b><small>'+
    (ios?t('دکمه اشتراک '+shareIc+' را بزنید، بعد «افزودن به صفحه اصلی».','Tap Share '+shareIc+', then “Add to Home Screen”.'):t('مثل یک اپ، با یک لمس از صفحه اصلی.','Opens like an app, one tap from your home screen.'))+'</small></div>'+
    (!ios&&deferredPrompt?'<button class="btn btn-y btn-sm" data-act="install"><span>'+t('نصب','Install')+'</span></button>':'')+
    '<button class="x" data-act="installoff" aria-label="'+t('بستن','Dismiss')+'">'+ic('x')+'</button></div>';
}
function fa2en(s){return String(s||'').replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)})}
function phDigits(v){var d=fa2en(v).replace(/\D/g,'');if(d.indexOf('98')===0&&d.length>10)d=d.slice(2);if(d[0]==='0')d=d.slice(1);return d.slice(0,10)}
function phFmt(d){return [d.slice(0,3),d.slice(3,6),d.slice(6,10)].filter(Boolean).join(' ')}
function emOk(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v||'').trim())}
function emMask(v){var a=String(v).split('@');return a[0].slice(0,2)+'•••@'+(a[1]||'')}
function phMask(d){return '+98 '+d.slice(0,3)+' ••• '+d.slice(6,10)}
var RS=null,rsLeft=0;
function rsTick(){var el=$('#rs');if(!el){clearInterval(RS);return}
  if(rsLeft>0){el.disabled=true;el.innerHTML=t('ارسال دوباره تا ','Resend in ')+'<span class="num ltr">0:'+(rsLeft<10?'0':'')+rsLeft+'</span>';rsLeft--}
  else{el.disabled=false;el.textContent=t('ارسال دوباره کد','Resend code');clearInterval(RS)}}
function rsStart(){clearInterval(RS);rsLeft=30;rsTick();RS=setInterval(rsTick,1000)}
var FP='<svg viewBox="0 0 24 24" class="fp"><path d="M7.5 4.5A8.5 8.5 0 0 1 20.5 12M3.5 12a8.5 8.5 0 0 1 1.6-5M6.5 18.5A8.5 8.5 0 0 1 6 12a6 6 0 0 1 12 0c0 1.5-.1 3-.4 4.4M9 20.5a12 12 0 0 1-.5-8.5 3.5 3.5 0 0 1 7 0c0 3-.5 5.7-1.6 8M12 12c0 3.4-.6 6.4-1.8 9"/></svg>';
VIEWS.login=function(){
  var s=route.q.s==='otp'?'otp':route.q.s==='ok'?'ok':'phone';
  var d=phDigits(S.phone||''),em=S.via==='email';
  var bg=H.classList.contains('motion')?'<video class="bg" autoplay muted loop playsinline preload="metadata" poster="assets/img/rafcolor-wide.webp"><source src="assets/video/polychem-hero.mp4" type="video/mp4"><source src="https://polychemmb.com/Hero1.mp4" type="video/mp4"></video>':'<img class="bg" src="assets/img/rafcolor-wide.webp" alt="">';
  var card;
  if(s==='phone'){
    card='<div class="au-ic"><img src="assets/img/polybuy-192.png" alt=""></div>'+
      '<h1 class="au-h">'+t('خوش برگشتید','Welcome back')+'</h1>'+
      '<p class="au-p">'+(em?t('با ایمیل کاری‌تان وارد شوید.','Sign in with your work email.'):t('با شماره موبایل‌تان وارد شوید.','Sign in with your mobile number.'))+'</p>'+
      '<div class="au-seg" role="tablist"><button role="tab" aria-selected="'+!em+'" class="'+(em?'':'on')+'" data-act="via" data-v="phone">'+t('موبایل','Mobile')+'</button><button role="tab" aria-selected="'+em+'" class="'+(em?'on':'')+'" data-act="via" data-v="email">'+t('ایمیل','Email')+'</button><i></i></div>'+
      (em?'<label class="au-ph"><span class="cc ltr">@</span><input id="em" class="ltr" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="name@company.com" value="'+esc(S.email||'')+'" aria-label="'+t('ایمیل','Email')+'"></label>'
        :'<label class="au-ph"><span class="cc ltr">+98</span><input id="ph" class="ltr" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="912 345 6789" value="'+esc(phFmt(d))+'" aria-label="'+t('شماره موبایل','Mobile number')+'"></label>')+
      '<button class="au-btn" data-act="sendotp" id="go1"'+((em?emOk(S.email):d.length===10)?'':' disabled')+'><span>'+t('ادامه','Continue')+'</span>'+ARR+'</button>'+
      '<div class="au-or"><span>'+t('یا','or')+'</span></div>'+
      '<button class="au-alt" data-act="passkey">'+FP+'<span>'+t('ورود با اثر انگشت یا Face ID','Sign in with Face ID or fingerprint')+'</span></button>';
  }else if(s==='otp'){
    card='<button class="au-back" data-act="rephone" aria-label="'+t('بازگشت','Back')+'">'+ic('arr','ar')+'</button>'+
      '<h1 class="au-h">'+t('کد را وارد کنید','Enter the code')+'</h1>'+
      '<p class="au-p">'+(em?t('کد ۵ رقمی را به این ایمیل فرستادیم: ','We emailed a 5-digit code to '):t('کد ۵ رقمی را به این شماره پیامک کردیم: ','We texted a 5-digit code to '))+'<b><bdi dir="ltr">'+(em?emMask(S.email||'name@company.com'):phMask(d||'9123456789'))+'</bdi></b> <button class="au-link" data-act="rephone">'+t('ویرایش','Edit')+'</button></p>'+
      '<label class="au-otp"><input id="otp" class="ltr" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="5" pattern="[0-9]*" aria-label="'+t('کد تأیید','Verification code')+'">'+
        [0,1,2,3,4].map(function(i){return '<span class="c'+(i?'':' cur')+'" data-i="'+i+'"></span>'}).join('')+'</label>'+
      '<div class="au-row"><button class="au-link" id="rs" data-act="resend"></button><span class="au-demo">'+t('نسخه نمایشی: هر ۵ رقم','Demo: any 5 digits')+'</span></div>'+
      '<button class="au-btn" data-act="login" id="go2" disabled><span>'+t('تأیید و ورود','Verify')+'</span>'+ARR+'</button>'+
      '<label class="au-keep"><input type="checkbox" checked><span class="bx"></span>'+t('این دستگاه را به خاطر بسپار','Keep me signed in on this device')+'</label>';
  }else{
    card='<div class="au-ok"><svg viewBox="0 0 120 120" class="ring"><defs><linearGradient id="aug" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE77A"/><stop offset=".5" stop-color="#FFCB05"/><stop offset="1" stop-color="#EE8A0C"/></linearGradient></defs><rect x="6" y="6" width="108" height="108" class="tr"/><rect x="6" y="6" width="108" height="108" class="fl"/><path d="M38 61l15 15 30-32" class="ck"/></svg>'+
      '<h1 class="au-h">'+t('سلام آقای کریمی','Hi Hamed')+'</h1>'+
      '<p class="au-p">'+t('صنایع بسته‌بندی صبا · پیشخوان شما آماده می‌شود','Saba Packaging Ind. · getting your dashboard ready')+'</p>'+
      '<div class="au-load"><i></i></div></div>';
  }
  if(s==='otp')AFTER.push(function(){rsStart();var o=$('#otp');o&&o.focus()});
  if(s==='phone')AFTER.push(function(){var p=$('#ph')||$('#em');if(p&&W.innerWidth>809)p.focus()});
  if(s==='ok')AFTER.push(function(){setTimeout(function(){if(route.name==='login'&&route.q.s==='ok'){S.auth=true;S.justIn=true;save();go('home')}},H.classList.contains('motion')?2100:600)});
  return '<div class="au s-'+s+'">'+
    '<div class="au-bg">'+bg+'<span class="glow g1"></span><span class="glow g2"></span>'+LINES()+'</div>'+
    '<header class="au-top"><a class="au-brand" href="index.html"><img src="assets/img/logo-white-s.png" alt="Polychem"><span>PolyBuy</span></a>'+
      '<div class="au-tb"><a class="au-pl" href="index.html">'+t('سایت','Website')+'</a><button class="au-pl" data-act="lang">'+t('EN','فا')+'</button></div></header>'+
    '<section class="au-hero"><h2>'+t('مستربچ،<br><span>با یک لمس.</span>','Your grades,<br><span>one tap away.</span>')+'</h2>'+
      '<ul class="au-chips"><li>'+ic('truck')+t('پیگیری زنده','Live tracking')+'</li><li>'+ic('doc')+t('قیمت قراردادی','Your contract price')+'</li><li>'+ic('star')+t('امتیاز هر خرید','Points on every ton')+'</li></ul></section>'+
    '<main class="au-card" aria-live="polite"><div class="au-in">'+card+'</div></main>'+
    '<footer class="au-foot">'+t('مشتری جدید هستید؟','New to Polychem?')+' <a href="#/apply">'+t('درخواست حساب','Apply for an account')+'</a></footer>'+
  '</div>';
};
var MONTHS=[3,4,5,4,6,4,5,6,4,5,8,10]; 
var MAPC=(W.PB_MAP&&W.PB_MAP.city)||{};
var R_T=['jolfa','marand','tabriz','bostanabad','mianeh','zanjan','abhar','takestan','qazvin'];var ROUTES={tehran:R_T.concat(['karaj','tehran']),karaj:R_T.concat(['karaj']),qazvin:R_T,tabriz:['jolfa','marand','tabriz'],rasht:R_T.concat(['rasht'])};
var KM={tehran:760,karaj:720,qazvin:630,tabriz:135,rasht:690,jolfa:0};
function cycleDays(){var d=S.orders.map(function(o){return o.at}).sort(function(a,b){return b-a}),g=[];for(var i=0;i<d.length-1;i++){var x=(d[i]-d[i+1])/DAY;if(x>=7)g.push(x)}return Math.round(g.reduce(function(a,b){return a+b},0)/g.length)||28}
function lastAt(){return Math.max.apply(null,S.orders.map(function(o){return o.at}))}
function dnum(ms){try{return new Intl.DateTimeFormat(L==='fa'?'fa-IR-u-ca-persian':'en-GB',{day:'numeric'}).format(new Date(ms))}catch(e){return new Date(ms).getDate()}}
function dwk(ms){try{return new Intl.DateTimeFormat(L==='fa'?'fa-IR-u-ca-persian':'en-GB',{weekday:L==='fa'?'narrow':'short'}).format(new Date(ms))}catch(e){return ''}}
function wh(title,link,href){return '<div class="wh"><h3>'+title+'</h3>'+(link?'<a href="'+href+'" class="wl">'+link+ARR+'</a>':'<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>')+'</div>'}
function chip(st){var k=st===5?'dn':st===4?'go':st<2?'nw':'pr';return '<span class="chip '+k+'">'+t(STAGES[st][0],STAGES[st][1])+'</span>'}
function ribbon(){
  var off;try{off=sessionStorage.getItem('pb-rib-off')}catch(e){}
  if(off)return '';
  var items=[
    t('پلی‌اتیلن این هفته ۳٪ گران شد. قیمت قراردادی شما همچنان ثابت است.','PE prices rose 3% this week. Your contract price stays locked.'),
    t('آخرین بارگیری پیش از تعطیلی یلدا: ۲۹ آذر.','Last loading before the Yalda holiday: 29 Azar.'),
    t('تازه: UVCHEM R18 برای فیلم گلخانه. کیت نمونه این ماه رایگان.','New: UVCHEM R18 for greenhouse film. Free sample kits this month.'),
    t('سفارش نقدی = ۲۰٪ امتیاز بیشتر.','Pay cash, earn 20% more points.')];
  var run=items.map(function(x){return '<span><i></i>'+x+'</span>'}).join('');
  return '<div class="rib" role="region" aria-label="'+t('اطلاعیه‌ها','Announcements')+'"><div class="rib-t"><div class="rib-r">'+run+run+'</div></div><button class="rib-x" data-act="riboff" aria-label="'+t('بستن','Dismiss')+'">'+ic('x')+'</button></div>';
}
var GM=W.PB_MAP||null;
var LFT={karaj:1,zanjan:1,jolfa:1,marand:1,urmia:1};var LBL={jolfa:1,tabriz:1,zanjan:1,qazvin:1,karaj:1,tehran:1,rasht:1};
var REG=[['دریای خزر','Caspian Sea',51.25,38.7],['دریاچه ارومیه','Lake Urmia',45.45,37.85],['ترکیه','TURKEY',43.75,39.0],['جمهوری آذربایجان','AZERBAIJAN',47.6,40.05],['ارمنستان','ARMENIA',44.75,40.05],['عراق','IRAQ',44.4,35.3],['ایران','IRAN',48.7,34.6]];
function gp(lon,lat){var C=Math.cos(37*Math.PI/180);return [(lon-43.2)*100*C,(40.4-lat)*100]}
function routeKeys(o){return ROUTES[o.city]||ROUTES.tehran}
function routeBox(o,pad){var st=routeKeys(o).map(function(k){return MAPC[k]}),xs=st.map(function(p){return p[0]}),ys=st.map(function(p){return p[1]});
  return [Math.min.apply(null,xs)-pad,Math.min.apply(null,ys)-pad,Math.max.apply(null,xs)-Math.min.apply(null,xs)+2*pad,Math.max.apply(null,ys)-Math.min.apply(null,ys)+2*pad]}
function routeSvg(o,big){
  var keys=routeKeys(o),stops=keys.map(function(k){return MAPC[k]});
  var d='M'+stops.map(function(p){return p.join(' ')}).join(' L');
  var dots=keys.map(function(k,i,a){if(!LBL[k]&&i&&i<a.length-1)return '';var p=MAPC[k],end=i===0||i===a.length-1;return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(end?6:4)+'" class="'+(end?'end':'mid')+'"/>'}).join('');
  var vb=routeBox(o,big?60:40);
  var geo=GM?'<path class="g-oth" d="'+GM.other+'"/><path class="g-irn" d="'+GM.iran+'"/><path class="g-lk" d="'+GM.lakes+'"/><path class="g-min" d="'+GM.min+'"/><path class="g-maj" d="'+GM.maj+'"/>':'';
  var lab='';
  if(big){
    lab='<g class="rg">'+REG.map(function(r){var p=gp(r[2],r[3]);return '<text x="'+p[0].toFixed(0)+'" y="'+p[1].toFixed(0)+'">'+t(r[0],r[1])+'</text>'}).join('')+'</g>'+
      '<g class="cl">'+Object.keys(CN).map(function(k){var p=MAPC[k];if(!p)return '';var on=keys.indexOf(k)>-1;var lf=LFT[k];on=on&&LBL[k];return (keys.indexOf(k)>-1?'':'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.5" class="ct"/>')+'<text x="'+(p[0]+(lf?-9:9))+'" y="'+(p[1]+(lf?-7:-7))+'" class="'+(on?'on':'')+(lf?' lf':'')+'">'+t(CN[k][0],CN[k][1])+'</text>'}).join('')+'</g>';
  }
  return '<svg class="map" viewBox="'+vb.map(function(v){return v.toFixed(0)}).join(' ')+'" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'+
    '<defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE77A"/><stop offset=".5" stop-color="#FFCB05"/><stop offset="1" stop-color="#F28C0C"/></linearGradient></defs>'+
    '<rect x="-400" y="-400" width="1700" height="1500" class="g-bg"/>'+geo+
    '<path d="'+d+'" class="rt-bg"/><path d="'+d+'" class="rt" id="rtp'+(big?'2':'')+'"/>'+dots+lab+
    '<g class="trk" id="trk'+(big?'2':'')+'"><circle r="'+(big?10:14)+'" class="halo"/><circle r="'+(big?5:7)+'" class="dot"/></g>'+
  '</svg>';
}
var PHONE='<svg viewBox="0 0 20 20" class="ic"><path d="M6 2.5 8 6 6.5 7.5a9 9 0 0 0 6 6L14 12l3.5 2v2.5A1.5 1.5 0 0 1 16 18 14 14 0 0 1 2 4a1.5 1.5 0 0 1 1.5-1.5z"/></svg>';
var CN={jolfa:['جلفا','Jolfa'],marand:['مرند','Marand'],tabriz:['تبریز','Tabriz'],mianeh:['میانه','Mianeh'],zanjan:['زنجان','Zanjan'],abhar:['ابهر','Abhar'],qazvin:['قزوین','Qazvin'],karaj:['کرج','Karaj'],tehran:['تهران','Tehran'],rasht:['رشت','Rasht'],qom:['قم','Qom'],arak:['اراک','Arak'],urmia:['ارومیه','Urmia'],ardabil:['اردبیل','Ardabil'],hamedan:['همدان','Hamedan'],sari:['ساری','Sari']};
var MX=null;
function mapClose(){if(!MX)return;clearInterval(MX.iv);clearInterval(MX.ag);var el=$('#mx');if(el){el.classList.remove('on');setTimeout(function(){el.remove()},300)}D.body.style.overflow='';MX=null}
function mapOpen(id){
  var o=S.orders.filter(function(x){return x.id===id})[0];if(!o)return;mapClose();
  var total=KM[o.city]||760,prog=o.st===5?1:o.st===4?.62:o.st===3?.04:0,onroad=o.st===4;
  var cty=tx(city(o.city)).replace(/^.*\((.*)\)$/,'$1');
  var el=D.createElement('div');el.className='mx';el.id='mx';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',t('نقشه زنده','Live map'));
  el.innerHTML='<div class="mx-map" id="mxm">'+routeSvg(o,1)+'</div>'+
    '<div class="mx-top"><button class="sq w" data-act="mapclose" aria-label="'+t('بستن','Close')+'">'+ic('x')+'</button>'+
      '<span class="mx-live"><i></i>'+(onroad?t('زنده','Live'):o.st===5?t('تحویل شد','Delivered'):t('در کارخانه','At the plant'))+(onroad?' · <span id="mxa">'+t('همین الان','just now')+'</span>':'')+'</span></div>'+
    '<div class="mx-ctl"><button class="sq w" data-act="mapz" data-z="1" aria-label="'+t('بزرگ‌نمایی','Zoom in')+'"><svg viewBox="0 0 20 20" class="ic"><path d="M10 4v12M4 10h12"/></svg></button><button class="sq w" data-act="mapz" data-z="-1" aria-label="'+t('کوچک‌نمایی','Zoom out')+'"><svg viewBox="0 0 20 20" class="ic"><path d="M4 10h12"/></svg></button><button class="sq w" data-act="mapc" aria-label="'+t('مرکز روی کامیون','Center on truck')+'"><svg viewBox="0 0 20 20" class="ic"><circle cx="10" cy="10" r="5"/><path d="M10 1v4M10 15v4M1 10h4M15 10h4"/></svg></button></div>'+
    '<div class="mx-card"><div class="gcard" data-p="'+prog+'">'+
      '<div class="gc-h"><span>'+(onroad?t('در راه '+cty,'On the way to '+cty):t(STAGES[o.st][0],STAGES[o.st][1]))+'</span><b class="ltr mx-id">#'+o.id+'</b></div>'+
      '<div class="gc-big"><b id="mxk">'+nf(Math.round(total*(1-prog)))+'</b><small>'+t('کیلومتر مانده','km to go')+'</small></div>'+
      '<div class="mx-kv"><span><small>'+t('سرعت','Speed')+'</small><b id="mxs">'+(onroad?nf(72):'–')+'</b>'+(onroad?t(' کیلومتر/ساعت',' km/h'):'')+'</span><span><small>'+t('رسیدن','Arrives')+'</small><b>'+dt(o.eta)+'</b> '+t('۱۰:۳۰','10:30')+'</span><span><small>'+t('کامیون','Truck')+'</small><b class="ltr">'+(o.truck||'–')+'</b></span></div>'+
      '<div class="gc-bar go"><i style="--p:'+prog+'" id="mxb"></i></div></div>'+
      (onroad?'<div class="mx-drv"><span class="wi">'+ic('truck')+'</span><span><b>'+t('آقای نوروزی','Mr Nowruzi')+'</b><small>'+t('راننده · ۴٫۹ ★','Driver · 4.9 ★')+'</small></span><button class="btn btn-y call" data-act="toast" data-m="call">'+PHONE+'<span>'+t('تماس','Call')+'</span></button></div>':'')+
    '</div>';
  D.body.appendChild(el);D.body.style.overflow='hidden';
  var svg=el.querySelector('svg.map'),path=$('#rtp2'),trk=$('#trk2'),L0=path.getTotalLength();
  svg.setAttribute('preserveAspectRatio','xMidYMid meet');
  MX={o:o,p:prog,vb:[0,0,400,300],svg:svg,path:path,trk:trk,L0:L0,total:total,ping:Date.now()};
  function place(){var pt=path.getPointAtLength(L0*MX.p);trk.setAttribute('transform','translate('+pt.x.toFixed(1)+' '+pt.y.toFixed(1)+')');path.style.strokeDasharray=L0;path.style.strokeDashoffset=(L0-L0*MX.p).toFixed(1);return pt}
  MX.place=place;var pt=place();
  mapFit();
  requestAnimationFrame(function(){el.classList.add('on')});
  if(onroad){
    MX.iv=setInterval(function(){if(!MX)return;MX.p=Math.min(.985,MX.p+.0016);place();MX.ping=Date.now();
      $('#mxk').textContent=nf(Math.round(MX.total*(1-MX.p)));$('#mxs').textContent=nf(66+Math.round(Math.random()*12));
      $('#mxb').style.setProperty('--p',MX.p);var k=$('#mxk');k.classList.remove('tk2');void k.offsetWidth;k.classList.add('tk2')},2000);
    MX.ag=setInterval(function(){if(!MX)return;var s2=Math.round((Date.now()-MX.ping)/1000);var a=$('#mxa');if(a)a.textContent=s2<1?t('همین الان','just now'):t(nf(s2)+' ثانیه پیش',s2+' s ago')},1000);
  }
  var drag=null,mm=$('#mxm');
  mm.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,vb:MX.vb.slice()};mm.setPointerCapture(e.pointerId);mm.classList.add('drag')});
  mm.addEventListener('pointermove',function(e){if(!drag||!MX)return;var r=svg.getBoundingClientRect(),sc=Math.max(drag.vb[2]/r.width,drag.vb[3]/r.height);MX.vb=[drag.vb[0]-(e.clientX-drag.x)*sc,drag.vb[1]-(e.clientY-drag.y)*sc,drag.vb[2],drag.vb[3]];setVB()});
  mm.addEventListener('pointerup',function(){drag=null;mm.classList.remove('drag')});
  mm.addEventListener('wheel',function(e){e.preventDefault();mapZoom(e.deltaY<0?1:-1)},{passive:false});
}
function setVB(){if(!MX)return;MX.svg.setAttribute('viewBox',MX.vb.map(function(v){return v.toFixed(1)}).join(' '));
  var r=MX.svg.getBoundingClientRect(),sc=Math.min(r.width/MX.vb[2],r.height/MX.vb[3])||1;MX.svg.style.setProperty('--u',(1/sc).toFixed(3));}
function mapFit(){if(!MX)return;var bx=routeBox(MX.o,50),r=MX.svg.getBoundingClientRect(),ar=r.width/r.height,ph=r.width<700;
  var w=bx[2],h=bx[3];if(ph){w=bx[2]+130;h=w/ar}else{h+=160;if(w/h<ar)w=h*ar;else h=w/ar}var cx=bx[0]+bx[2]/2,cy=bx[1]+bx[3]/2+(ph?h*.2:h*.12);
  MX.vb=[cx-w/2,cy-h/2,w,h];setVB()}
function mapZoom(z){if(!MX)return;var v=MX.vb,f=z>0?.75:1/.75,w=Math.min(900,Math.max(40,v[2]*f)),h=v[3]*w/v[2],cx=v[0]+v[2]/2,cy=v[1]+v[3]/2;MX.vb=[cx-w/2,cy-h/2,w,h];setVB()}
function mapCenter(){if(!MX)return;var pt=MX.path.getPointAtLength(MX.L0*MX.p),w=MX.vb[2]*.6,h=MX.vb[3]*.6;MX.vb=[pt.x-w/2,pt.y-h/2,w,h];setVB()}
D.addEventListener('keydown',function(e){if(e.key==='Escape')mapClose()});
W.addEventListener('hashchange',mapClose);
function trackWidget(o){
  if(!o)return '<section class="w w-trk empty">'+wh(t('پیگیری','Tracking'))+'<p class="mut">'+t('سفارش بازی ندارید.','No open orders right now.')+'</p><a class="btn btn-y" href="#/grades"><span>'+t('سفارش جدید','New order')+'</span>'+ARR+'</a></section>';
  var total=KM[o.city]||760,prog=o.st===5?1:o.st===4?.62:o.st===3?.04:0,left=Math.round(total*(1-prog));
  var onroad=o.st===4;
  var cty=tx(city(o.city)).replace(/^.*\((.*)\)$/,'$1');
  return '<section class="w w-trk">'+routeSvg(o)+'<button class="map-hit" data-act="mapx" data-id="'+o.id+'" aria-label="'+t('باز کردن نقشه زنده','Open live map')+'"></button>'+
    '<div class="trk-top"><span class="tag-g"><i></i>'+(onroad?t('زنده','Live'):o.st===5?t('تحویل شد','Delivered'):t('در کارخانه','At the plant'))+'</span><button class="mapb" data-act="mapx" data-id="'+o.id+'"><svg viewBox="0 0 20 20" class="ic"><path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5"/></svg>'+t('نقشه زنده','Live map')+'</button></div>'+
    '<div class="sp"></div><div class="gcard" data-p="'+prog+'">'+
      '<div class="gc-h"><span>'+(onroad?t('در راه '+cty,'On the way to '+cty):o.st===5?t('تحویل شد در '+cty,'Delivered in '+cty):t(STAGES[o.st][0],STAGES[o.st][1]))+'</span>'+chip(o.st)+'</div>'+
      '<div class="gc-big"><b data-count="'+left+'">0</b><small>'+t('کیلومتر مانده','km to go')+'</small></div>'+
      '<div class="gc-row"><span>'+nf(total)+t(' کیلومتر',' km')+'</span><span>'+t('رسیدن ','ETA ')+dt(o.eta)+'</span><span>'+t('ساعت ۱۰:۳۰','10:30')+'</span></div>'+
      '<div class="gc-bar"><i style="--p:'+prog+'"></i><b style="--p:'+prog+'"></b></div>'+
    '</div>'+
    '<div class="trk-id"><div><small>'+t('شماره سفارش','Order number')+'</small><b class="ltr">#'+o.id+'</b><small class="ld">'+osum(o)+(o.truck?' · <span class="ltr">'+o.truck+'</span>':'')+'</small></div><button class="sq k" data-act="copyid" data-id="'+o.id+'" aria-label="'+t('کپی','Copy')+'"><svg viewBox="0 0 20 20" class="ic"><rect x="7" y="7" width="10" height="10"/><path d="M13 7V3H3v10h4"/></svg></button></div>'+
    '<div class="trk-act"><a class="btn btn-y" href="#/order/'+o.id+'"><span>'+t('جزئیات سفارش','Order details')+'</span>'+ARR+'</a>'+(onroad?'<button class="btn btn-o call" data-act="toast" data-m="call">'+PHONE+'<span>'+t('تماس با راننده','Call driver')+'</span></button>':'')+'</div>'+
  '</section>';
}
VIEWS.home=function(){
  var tr=TIER(),nt=nextTier(S.ytd),nr=nextReward();
  var open=S.orders.filter(function(o){return o.st<5});
  var live=open.slice().sort(function(a,b){return b.st-a.st})[0];
  var usual=byId('polyfill-1300-ewa');
  var h=new Date().getHours();
  var greet=h<12?t('صبح بخیر','Good morning'):h<17?t('ظهر بخیر','Good afternoon'):t('عصر بخیر','Good evening');
  var cyc=cycleDays(),nextAt=S.sched?S.sched.at:lastAt()+cyc*DAY,dueIn=Math.max(0,Math.round((nextAt-Date.now())/DAY));
  var ready=REWARDS.filter(function(r){return r.cost<=S.points}).length;
  var pct=nr?Math.min(1,S.points/nr.cost):1;
  var saved=Math.round(S.ytd*31e6*tr.disc+S.ytd*31e6*.006);
  var maxM=Math.max.apply(null,MONTHS);
  var out=installBanner();
  out+='<div class="bento">';
  out+='<section class="w w-hi"><img class="bgimg" src="assets/img/a-pellets.webp" alt="">'+
    '<div class="hi-top"><span class="tag-g"><i></i>'+t('قیمت‌های شما امروز ساعت ۹ به‌روز شد','Your prices were updated today, 9:00')+'</span></div>'+
    '<div><span class="hi-eb">'+greet+t('، آقای کریمی',', Hamed')+'</span><h1>'+t('خط تولیدتان <span>این هفته چه لازم دارد؟</span>','What does your line <span>need this week?</span>')+'</h1>'+
    '<div class="acts"><a class="btn btn-y" href="#/grades"><span>'+t('سفارش جدید','New order')+'</span>'+ARR+'</a><a class="btn btn-ow" href="#/quotes?new=1"><span>'+t('استعلام قیمت ویژه','Request a special quote')+'</span>'+ARR+'</a></div></div>'+
  '</section>';
  out+=trackWidget(live);
  var base=S.ytd*31e6,svT=Math.round(base*tr.disc),svC=Math.round(base*.006),svA=svT+svC,freeT=svA/myPrice(usual);
  var dn=S.orders.filter(function(o){return o.st===5}).length;
  var mlab=function(k){try{return new Intl.DateTimeFormat(L==='fa'?'fa-IR-u-ca-persian':'en-GB',{month:'short'}).format(new Date(Date.now()-k*30*DAY))}catch(e){return ''}};
  out+='<div class="w-stats w-stats2">'+
    '<section class="w st1">'+wh(t('خرید ۱۲ ماه اخیر','Bought, 12 months'))+
      '<div class="num2"><b data-count="'+S.ytd+'">0</b><small>'+t('تن','tonnes')+'</small><span class="up">↑ '+nf(18)+t('٪','%')+'<em>&nbsp;'+t('نسبت به پارسال','vs last year')+'</em></span></div>'+
      '<div class="bars2"><div class="bars">'+MONTHS.map(function(m,i){var last=i===MONTHS.length-1;return '<i class="'+(last?'y':'')+'" style="--h:'+(m/maxM*100).toFixed(0)+'%;--d:'+i+'">'+(last?'<b>'+nf(m)+t(' تن',' t')+'</b>':'')+'</i>'}).join('')+'</div>'+
      '<div class="bx"><span>'+mlab(11)+'</span><span>'+t('این ماه','This month')+'</span></div></div>'+
    '</section>'+
    '<section class="w st2">'+wh(t('صرفه‌جویی امسال','Saved this year'))+
      '<div class="sv-big"><span class="sv-ic">'+ic('gift')+'</span><div class="num2"><b>'+money(svA,true)+'</b><small>'+t('تومان','Toman')+'</small></div></div>'+
      '<p class="sv-eq">'+t('یعنی حدود <b>'+nf(freeT,1)+' تن</b> POLYFILL رایگان','That’s about <b>'+nf(freeT,1)+' t</b> of POLYFILL, free')+'</p>'+
      '<div class="sv-bar"><i class="a" data-w="'+(svT/svA*100).toFixed(0)+'%"></i><i class="b" data-w="'+(svC/svA*100).toFixed(0)+'%"></i></div>'+
      '<div class="sv-lg"><span><i class="a"></i>'+t('تخفیف سطح '+tr.fa,tr.en+' discount')+' <b>'+money(svT,true)+'</b></span><span><i class="b"></i>'+t('پرداخت نقدی','Cash payments')+' <b>'+money(svC,true)+'</b></span></div>'+
    '</section>'+
    '<section class="w st3">'+wh(t('تحویل به‌موقع','On-time delivery'))+
      '<div class="num2"><b>'+nf(dn)+'<span class="of">/'+nf(dn)+'</span></b><small>'+t('سفارش سر وقت رسید','orders arrived on time')+'</small></div>'+
      '<div class="ot2">'+S.orders.filter(function(o){return o.st>=4}).reverse().map(function(o){return '<span class="'+(o.st===5?'on':o.st===4?'go':'wt')+'" title="'+o.id+'">'+(o.st===5?ic('check'):o.st===4?ic('truck'):'')+'</span>'}).join('')+'</div>'+
      '<p class="ot-k"><span><i class="on"></i>'+t('رسید','Delivered')+'</span><span><i class="go"></i>'+t('در راه','On the road')+'</span><span class="sp"></span><b>'+t('میانگین ۲ روز تا درب کارخانه','Avg. 2 days to your door')+'</b></p>'+
    '</section>'+
  '</div>';
  out+='<section class="w w-club">'+wh(t('باشگاه پلی‌بای','PolyBuy Club'),t('جایزه‌ها','Rewards'),'#/club')+
    '<div class="club-b"><div class="ring"><svg viewBox="0 0 120 120"><defs><linearGradient id="rg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE77A"/><stop offset=".55" stop-color="#FFCB05"/><stop offset="1" stop-color="#F28C0C"/></linearGradient></defs><circle cx="60" cy="60" r="50" class="bg"/><circle cx="60" cy="60" r="50" class="fg" style="--p:'+pct.toFixed(3)+'"/></svg>'+
      '<div class="rc"><b data-count="'+S.points+'">0</b><small>'+t('امتیاز','points')+'</small></div><span class="plus">+'+nf(262)+'</span></div>'+
      '<div class="club-t"><span class="tier t-'+tr.k+'">'+tx(tr)+'</span>'+
        (nr?'<p><b>'+nf(nr.cost-S.points,0)+'</b> '+t('امتیاز تا «'+nr.fa+'»','pts to “'+nr.en+'”')+'</p>':'')+
        (ready?'<a class="ready" href="#/club"><i></i>'+t(nf(ready)+' جایزه آماده دریافت',ready+' rewards ready to claim')+'</a>':'')+
      '</div></div>'+
    (nt?'<div class="tbar"><div class="tb-l"><span>'+tx(tr)+'</span><span>'+tx(nt)+' · '+nf(nt.min)+t(' تن',' t')+'</span></div><div class="tb"><i data-w="'+(S.ytd/nt.min*100).toFixed(0)+'%"></i></div><small class="mut">'+t(nf(nt.min-S.ytd)+' تن دیگر تا '+nt.fa+': '+nf(TIERS[2].disc*100)+'٪ تخفیف و حمل رایگان',(nt.min-S.ytd)+' t more to '+nt.en+': '+(TIERS[2].disc*100)+'% off and free freight')+'</small></div>':'')+
  '</section>';
  var days='';for(var k=-3;k<=3;k++){var dd=nextAt+k*DAY;days+='<button class="day'+(k===0?' on':'')+'" data-act="schday" data-at="'+dd+'"><small>'+dwk(dd)+'</small><b>'+dnum(dd)+'</b></button>'}
  out+='<section class="w w-sch'+(S.sched?' booked':'')+'">'+
    '<div class="wh"><h3>'+(S.sched?t('سفارش بعدی رزرو شد','Next order scheduled'):t('سفارش ماه بعد','Next month’s order'))+'</h3><span class="cyc">'+ic('redo')+t('هر '+nf(cyc)+' روز','Every '+cyc+' days')+'</span></div>'+
    '<p class="sch-lead">'+(S.sched?t('کامیون شما برای این تاریخ رزرو است. ۳ روز قبل یادآوری می‌کنیم: ','Your truck is booked. We’ll remind you 3 days before '):t('معمولاً هر '+nf(cyc)+' روز سفارش می‌دهید. سفارش بعدی حدود ','You usually order every '+cyc+' days. Next one is due around ')+'<b>'+dt(nextAt,true)+'</b>'+(S.sched?'':t('.','.')))+'</p>'+
    '<div class="days">'+days+'</div>'+
    '<div class="sch-p"><img src="assets/img/'+usual.img+'" alt=""><div><b class="code">'+usual.code+'</b><small>'+t('۱۲ تن · جامبوبگ · تهران','12 t · jumbo bags · Tehran')+'</small></div><span class="due">'+(dueIn?t(nf(dueIn)+' روز دیگر','in '+dueIn+' days'):t('امروز','today'))+'</span></div>'+
    (S.sched?'<div class="acts"><button class="btn btn-o" data-act="unsched"><span>'+t('تغییر','Change')+'</span></button><span class="ok">'+ic('check')+t('رزرو شد','Booked')+'</span></div>'
      :'<div class="acts"><button class="btn btn-k" data-act="sched"><span>'+t('رزرو این تاریخ','Schedule it')+'</span>'+ARR+'</button></div>')+
  '</section>';
  out+='<section class="w w-usual"><img class="pimg" src="assets/img/'+usual.img+'" alt="">'+
    '<div><span class="hi-eb dk">'+t('سفارش همیشگی شما','Your usual')+'</span><h3 class="code">'+usual.code+'</h3><p class="mut">'+tx(usual.app)+'</p></div>'+
    '<div><div class="kv2 lt"><span>'+t('قیمت امروز شما، ۱۲ تن','Your price today, 12 t')+'</span><b>'+money(myPrice(usual)*12)+'</b></div>'+
    '<button class="btn btn-y btn-w" data-act="reorder" data-oid="PB-24117"><span>'+t('سفارش دوباره با یک لمس','Reorder in one tap')+'</span>'+ARR+'</button></div>'+
  '</section>';
  out+='<section class="w w-ord">'+wh(t('سفارش‌ها','Orders'),t('همه','All'),'#/orders')+
    '<div class="otabs"><span class="on">'+t('همه','All')+' <i>'+nf(S.orders.length)+'</i></span><span>'+t('باز','Open')+' <i>'+nf(open.length)+'</i></span><span>'+t('تحویل‌شده','Delivered')+' <i>'+nf(S.orders.length-open.length)+'</i></span></div>'+
    S.orders.slice(0,4).map(function(o){return '<a class="orow" href="#/order/'+o.id+'"><span class="oi">'+ic(o.st===4?'truck':o.st===5?'check':'box')+'</span><span class="ot"><b class="ltr">#'+o.id+'</b><small>'+osum(o)+'</small></span>'+chip(o.st)+'</a>'}).join('')+
  '</section>';
  out+='<section class="w w-mkt">'+wh(t('بازار این هفته','Market this week'))+
    '<div class="mk"><div><span class="mut">'+t('پلی‌اتیلن فیلم (LDPE)','Film-grade PE (LDPE)')+'</span><div class="num2"><b>+'+nf(3)+'</b><small>'+t('٪','%')+'</small><span class="up r">'+t('۷ روز','7 days')+'</span></div></div>'+
    '<svg class="spark" viewBox="0 0 160 60" preserveAspectRatio="none"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFCB05" stop-opacity=".45"/><stop offset="1" stop-color="#FFCB05" stop-opacity="0"/></linearGradient></defs><path d="M0 48 L25 46 L50 47 L75 40 L100 36 L125 24 L160 12 V60 H0Z" fill="url(#sg)"/><path d="M0 48 L25 46 L50 47 L75 40 L100 36 L125 24 L160 12" class="ln"/></svg></div>'+
    '<p>'+t('فیلر بیشتر یعنی پلیمر کمتر. POLYFILL 1300 EWA تا ۴۰٪ از فیلم را جایگزین می‌کند.','More filler means less polymer. POLYFILL 1300 EWA can replace up to 40% of your film.')+'</p>'+
    '<a class="wl" href="#/grade/polyfill-1300-ewa">'+t('ببینید چقدر صرفه‌جویی می‌کنید','See what you’d save')+ARR+'</a></section>';
  out+='<section class="w-picks"><div class="wh out"><h3>'+t('پیشنهاد برای خط فیلم شما','Picked for your film line')+'</h3><a href="#/grades" class="wl">'+t('همه گریدها','All grades')+ARR+'</a></div><div class="picks">'+
    ['slipchem-e178','uvchem-mb-r18','drychem-70'].map(function(id){var p=byId(id);return '<a class="pk" href="#/grade/'+p.id+'"><img src="assets/img/'+p.img+'" alt="" loading="lazy"><div><span class="fam2">'+tx(FAM[p.fam])+'</span><h4 class="code">'+p.code+'</h4><p>'+tx(p.app)+'</p></div><div class="pk-f"><span><small>'+t('قیمت شما / تن','Your price / t')+'</small><b>'+money(myPrice(p))+'</b></span><span class="go">'+t('مشاهده','View')+ARR+'</span></div></a>'}).join('')+
  '</div></section>';
  out+='</div>';
  if(S.justIn){
    out+='<div class="wel" id="wel" role="dialog" aria-modal="true" aria-label="'+t('خوش آمدید','Welcome')+'"><div class="wel-c">'+
      '<span class="wel-bar"></span><span class="hi-eb">'+t('خوش برگشتید','Welcome back')+'</span><h2>'+t('سلام آقای کریمی','Hi Hamed')+'</h2>'+
      '<ul>'+(live?'<li style="--i:0"><span class="wi">'+ic('truck')+'</span><span><b>'+t('سفارش '+live.id+' در راه است','Order '+live.id+' is on the road')+'</b><small>'+t('رسیدن: ','Arrives ')+dt(live.eta,true)+'</small></span></li>':'')+
        '<li style="--i:1"><span class="wi y">'+ic('star')+'</span><span><b>'+t('+'+nf(262)+' امتیاز گرفتید','+262 points landed')+'</b><small>'+(ready?t(nf(ready)+' جایزه آماده دریافت دارید',ready+' rewards are ready to claim'):'')+'</small></span></li>'+
        '<li style="--i:2"><span class="wi">'+ic('clock')+'</span><span><b>'+t('سفارش بعدی: '+nf(dueIn)+' روز دیگر','Next order due in '+dueIn+' days')+'</b><small>'+t('با یک لمس رزروش کنید','Book it in one tap')+'</small></span></li></ul>'+
      '<button class="btn btn-y btn-w" data-act="welok"><span>'+t('برویم','Let’s go')+'</span>'+ARR+'</button></div></div>';
  }
  AFTER.push(homeFx);
  return out;
};
function homeFx(){
  var path=$('#rtp'),trk=$('#trk'),g=$('.gcard');if(!path||!trk)return;
  var L0=path.getTotalLength(),p=+(g&&g.getAttribute('data-p'))||0;
  path.style.strokeDasharray=L0;path.style.strokeDashoffset=L0;
  var motion=H.classList.contains('motion'),t0=performance.now(),dur=motion?2200:0;
  (function f(now){var k=dur?Math.min(1,(now-t0)/dur):1,e=1-Math.pow(1-k,3);
    var pt=path.getPointAtLength(L0*p*e);trk.setAttribute('transform','translate('+pt.x.toFixed(1)+' '+pt.y.toFixed(1)+')');
    path.style.strokeDashoffset=(L0-L0*p*e).toFixed(1);
    if(k<1)requestAnimationFrame(f)})(t0);
  $$('.w-club .fg,.gc-bar,.bars').forEach(function(el){el.classList.add('go')});
}
VIEWS.grades=function(){
  var f=route.q.f||'all',q=(route.q.q||'').toLowerCase();
  var list=P.filter(function(p){return (f==='all'||p.fam===f)&&(!q||(p.code+' '+tx(p.app)+' '+p.app.en+' '+tx(FAM[p.fam])).toLowerCase().indexOf(q)>-1)});
  var cnt=function(k){return P.filter(function(p){return k==='all'||p.fam===k}).length};
  var chips=['all','filler','color','additive','compound'].map(function(k){
    return '<a class="chip'+(f===k?' on':'')+'" href="#/grades?f='+k+(q?'&q='+encodeURIComponent(q):'')+'">'+(k==='all'?t('همه','All'):tx(FAM[k]))+'<small>'+nf(cnt(k))+'</small></a>'}).join('');
  return '<div class="ph"><div><span class="eb">'+t('۱۲ گرید · قیمت قراردادی شما','12 grades · your contract prices')+'</span><h1 class="d h1">'+t('همه گریدها، با قیمت شما.','Every grade. Your price.')+'</h1></div></div>'+
    '<div class="pricebar">'+ic('lock')+'<span>'+t('قیمت‌ها مخصوص صنایع بسته‌بندی صبا است، برای هر تن و بدون مالیات.','Prices are for Saba Packaging only, per ton, before VAT.')+'</span><span class="sp"></span><span class="mt">'+t('سطح ','Tier ')+'<b>'+tx(TIER())+'</b>'+t(' · '+nf(TIER().disc*100,1)+'٪ تخفیف',' · '+nf(TIER().disc*100,1)+'% off')+'</span></div>'+
    '<div class="fbar">'+chips+'</div>'+
    (q?'<p class="soft" style="margin:-8px 0 18px">'+t('نتیجه برای «'+esc(q)+'»: ','Results for “'+esc(q)+'”: ')+nf(list.length)+' · <a class="link" href="#/grades">'+t('پاک کردن','Clear')+'</a></p>':'')+
    (list.length?'<div class="pgrid">'+list.map(pcard).join('')+'</div>':'<div class="empty">'+t('گریدی پیدا نشد. یک استعلام بفرستید؛ شاید برایتان بسازیم.','No grade found. Send a quote request; we may make it for you.')+'<br><br><a class="btn btn-k" href="#/quotes?new=1">'+t('استعلام قیمت','Request a quote')+'</a></div>');
};
var GD={q:null,pk:null};
VIEWS.grade=function(){
  var p=byId(route.arg);
  if(GD.id!==p.id){GD={id:p.id,q:p.moq<1?1:Math.max(p.moq,10),pk:p.pack}}
  var tr=TIER(),pt=Math.floor(myPrice(p)*GD.q/1e6*tr.mult);
  var spec=p.sp.map(function(r){return '<div class="kv"><span>'+tx(r[0])+'</span><b class="'+(typeof r[1]==='string'?'ltr':'')+'">'+tx(r[1])+'</b></div>'}).join('');
  var packSeg=p.pack==='jumbo'?
    '<div class="seg"><button class="'+(GD.pk==='jumbo'?'on':'')+'" data-act="pk" data-v="jumbo">'+t('جامبوبگ ۱ تنی','1 t jumbo bag')+'<small>'+t('برای مصرف بالا','For high volume')+'</small></button><button class="'+(GD.pk==='bag'?'on':'')+'" data-act="pk" data-v="bag">'+t('کیسه ۲۵ کیلویی','25 kg bags')+'<small>'+t('۴۰ کیسه روی هر پالت','40 bags per pallet')+'</small></button></div>'
    :'<div class="seg"><button class="on">'+t('کیسه ۲۵ کیلویی روی پالت','25 kg bags on pallets')+'<small>'+t('۴۰ کیسه = ۱ تن','40 bags = 1 t')+'</small></button></div>';
  return '<a class="link" href="#/grades" style="display:inline-block;margin-bottom:24px">'+t('→ همه گریدها','← All grades')+'</a>'+
  '<div class="gd"><div class="gal"><img src="assets/img/'+p.img+'" alt="">'+
     '<div class="hlb"><b>'+(typeof p.hl[0]==='string'?p.hl[0]:tx(p.hl[0]))+'</b><span class="soft">'+tx(p.hl[1])+'</span></div></div>'+
   '<div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px"><span class="tagx t-k">'+tx(FAM[p.fam])+'</span>'+stockTag(p)+'</div>'+
     '<span class="code">'+p.code+'</span><p class="desc">'+tx(p.desc)+'</p>'+
     '<div class="buy"><div class="buy-h"><div class="price"><small>'+t('قیمت شما برای هر تن','Your price per ton')+'</small><b>'+money(myPrice(p))+'</b>'+(tr.disc?'<s>'+t('قیمت پایه ','List ')+money(listPrice(p))+'</s>':'')+'</div><span class="lock">'+ic('clock')+'<span>'+leadText(p)+'</span></span></div>'+
     '<div class="buy-b"><div><span class="lbl">'+t('مقدار (تن)','Quantity (tons)')+'</span>'+
       '<div class="qty"><button data-act="qd" aria-label="-">−</button><input id="gq" inputmode="decimal" value="'+GD.q+'"><button data-act="qu" aria-label="+">+</button></div>'+
       '<div class="qty-n"><span id="gpk">'+packText(p,GD.q,GD.pk)+'</span><span>'+t('حداقل ','Min ')+tons(p.moq)+'</span></div></div>'+
       '<div><span class="lbl">'+t('بسته‌بندی','Packing')+'</span>'+packSeg+'</div>'+
       '<div class="kv" style="border-top:1px solid var(--line);padding-top:16px"><span>'+t('جمع (بدون مالیات)','Subtotal (before VAT)')+'</span><b id="gtot" style="font-size:18px">'+money(myPrice(p)*GD.q)+'</b></div></div>'+
     '<div class="gain"><span class="pt">★</span><span id="gpt">'+t('این سفارش <b>'+nf(pt,0)+' امتیاز</b> باشگاه برایتان دارد.','This order earns you <b>'+nf(pt,0)+' Club points</b>.')+'</span></div>'+
     '<div class="buy-f" style="padding-top:18px"><button class="btn btn-y" data-act="add" data-id="'+p.id+'"><span>'+t('افزودن به سبد','Add to cart')+'</span>'+ARR+'</button><a class="btn btn-o" href="#/quotes?new=1&g='+p.id+'">'+t('قیمت برای حجم بالا','Volume quote')+'</a></div></div>'+
     '<div class="spec"><h4 class="eb">'+t('مشخصات فنی','Specifications')+'</h4>'+spec+
     '<div class="docs" style="margin-top:14px"><a href="'+p.page+'" target="_blank" rel="noopener">'+ic('dl')+t('برگه مشخصات فنی (TDS)','Technical data sheet (TDS)')+'<span class="sz">PDF</span></a><button data-act="toast" data-m="msds">'+ic('dl')+t('برگه ایمنی (MSDS)','Safety data sheet (MSDS)')+'<span class="sz">PDF</span></button><button data-act="toast" data-m="coa">'+ic('dl')+t('گواهی آنالیز آخرین بچ (COA)','Latest batch certificate (COA)')+'<span class="sz">PDF</span></button></div></div>'+
   '</div></div>';
};
function updGrade(){
  var p=byId(route.arg),tr=TIER();
  $('#gpk').textContent=packText(p,GD.q,GD.pk);
  $('#gtot').textContent=money(myPrice(p)*GD.q);
  $('#gpt').innerHTML=t('این سفارش <b>'+nf(Math.floor(myPrice(p)*GD.q/1e6*tr.mult),0)+' امتیاز</b> باشگاه برایتان دارد.','This order earns you <b>'+nf(Math.floor(myPrice(p)*GD.q/1e6*tr.mult),0)+' Club points</b>.');
}
function drawCart(){
  var c=quote(S.cart,S.co),fill=Math.min(100,c.q/TRUCK*100);
  var lines=S.cart.map(function(l,i){var p=byId(l.id);return '<div class="ln"><img src="assets/img/'+p.img+'" alt=""><div><span class="code">'+p.code+'</span><small>'+packText(p,l.q,l.pk)+'</small>'+
    '<div class="mini"><button data-act="cd" data-i="'+i+'">−</button><span>'+tons(l.q)+'</span><button data-act="cu" data-i="'+i+'">+</button></div><button class="rm" data-act="crm" data-i="'+i+'">'+t('حذف','Remove')+'</button></div><b class="tot">'+money(myPrice(p)*l.q)+'</b></div>'}).join('');
  var left=Math.max(0,Math.ceil(TRUCK-c.q));
  $('#drawer').innerHTML='<div class="dr-h"><h2 class="d h3">'+t('سبد خرید','Your cart')+'</h2><button class="x" data-act="close" aria-label="'+t('بستن','Close')+'">'+ic('x')+'</button></div>'+
    '<div class="dr-b">'+(S.cart.length?lines+
      '<div class="truck"><div class="row"><b>'+ic('truck')+' '+t('ظرفیت کامیون','Truck load')+'</b><span>'+tons(c.q)+' / '+tons(TRUCK)+'</span></div><div class="bar"><i style="width:'+fill+'%"></i></div>'+
      '<p>'+(left>0?t('با '+nf(left)+' تن دیگر کامیون پر می‌شود و کرایه هر تن پایین می‌آید.','Add '+left+' t more to fill the truck and pay less freight per ton.'):t('کامیون پر است. بهترین کرایه برای هر تن.','Full truck. Best freight per ton.'))+'</p></div>'
      :'<div class="empty" style="margin-top:16px">'+t('سبد خالی است.','Your cart is empty.')+'<br><br><a class="btn btn-k" href="#/grades" data-act="close">'+t('دیدن گریدها','Browse grades')+'</a></div>')+'</div>'+
    (S.cart.length?'<div class="dr-f"><div class="sumrow"><span>'+t('جمع (بدون مالیات)','Subtotal (before VAT)')+'</span><b>'+money(c.sub)+'</b></div>'+(c.save>0?'<div class="sumrow disc"><span>'+t('صرفه‌جویی سطح ','Your '+tx(TIER())+' saving')+(L==='fa'?tx(TIER()):'')+'</span><b>'+(L==='fa'?'':'−')+money(c.save)+'</b></div>':'')+
      '<a class="btn btn-y btn-w" href="#/checkout" data-act="close" style="margin-top:10px"><span>'+t('ادامه و ثبت سفارش','Continue to checkout')+'</span>'+ARR+'</a></div>':'');
}
function openCart(){drawCart();$('#drawer').classList.add('on');$('#drawer').setAttribute('aria-hidden','false');$('#scrim').classList.add('on')}
function closeAll(){$('#drawer').classList.remove('on');$('#drawer').setAttribute('aria-hidden','true');$('#scrim').classList.remove('on');$('#modal').classList.remove('on')}
function addToCart(id,q,pk){
  var p=byId(id);var ex=S.cart.filter(function(l){return l.id===id&&l.pk===pk})[0];
  if(ex)ex.q=+(ex.q+q).toFixed(2);else S.cart.push({id:id,q:q,pk:pk||p.pack});
  save();var n=$('#cartn');if(n){n.textContent=nf(S.cart.length);var b=n.parentNode;b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
  toast(t(p.code+' ('+tons(q)+') به سبد اضافه شد.',p.code+' ('+tons(q)+') added to cart.'));
}
VIEWS.checkout=function(){
  if(!S.cart.length)return '<div class="empty">'+t('سبد خالی است.','Your cart is empty.')+'<br><br><a class="btn btn-k" href="#/grades">'+t('دیدن گریدها','Browse grades')+'</a></div>';
  var co=S.co,c=quote(S.cart,co),tr=TIER();
  var maxLead=Math.max.apply(null,S.cart.map(function(l){return byId(l.id).lead}));
  var dates=[],d=Date.now()+maxLead*DAY;while(dates.length<4){if(new Date(d).getDay()!==5)dates.push(d);d+=DAY}
  var opt=function(name,v,cur,b,s,tag,dis){return '<label class="opt'+(cur===v?' on':'')+(dis?' dis':'')+'"><input type="radio" name="'+name+'" value="'+v+'"'+(cur===v?' checked':'')+'><span class="rd"></span><span><b>'+b+'</b>'+(s?'<small>'+s+'</small>':'')+'</span>'+(tag||'')+'</label>'};
  var gold=tr.k==='gold'||tr.k==='black';
  var cityOpts=CITIES.map(function(x){return '<option value="'+x.k+'"'+(co.city===x.k?' selected':'')+'>'+tx(x)+(x.fr?' · '+money(x.fr,1)+t(' / تن',' / t'):'')+'</option>'}).join('');
  return '<div class="ph"><div><span class="eb">'+t('ثبت درخواست خرید','Purchase request')+'</span><h1 class="d h1">'+t('ثبت سفارش','Checkout')+'</h1></div></div>'+
  '<div class="co"><div>'+
    '<section class="blk"><div class="blk-h"><span class="n">1</span><h3 class="d h3">'+t('تحویل','Delivery')+'</h3></div><div class="blk-b fgrid">'+
      '<label class="fld"><span class="lbl">'+t('مقصد','Destination')+'</span><select data-co="city">'+cityOpts+'</select></label>'+
      '<label class="fld"><span class="lbl">'+t('انبار شما','Your warehouse')+'</span><select data-co="addr"><option value="0">'+t('کارخانه شهریار، جاده ملارد، پلاک ۱۸','Shahriar plant, Malard Rd, No. 18')+'</option><option value="1"'+(co.addr==1?' selected':'')+'>'+t('انبار تبریز، شهرک سلیمی','Tabriz warehouse, Salimi Ind. Park')+'</option></select></label>'+
      '<div class="full"><span class="lbl">'+t('زودترین تاریخ ارسال','Earliest dispatch date')+'</span><div class="opts c2">'+dates.map(function(d,i){return opt('date',''+i,''+co.date,dt(d,true),i===0?t('زودترین زمان ممکن','Earliest possible'):'')}).join('')+'</div></div>'+
    '</div></section>'+
    '<section class="blk"><div class="blk-h"><span class="n">2</span><h3 class="d h3">'+t('شرایط پرداخت','Payment terms')+'</h3></div><div class="blk-b"><div class="opts c3">'+
      opt('pay','cash',co.pay,t('نقدی','Cash'),t('۲٪ تخفیف و ۲۰٪ امتیاز بیشتر','2% off + 20% more points'),'<span class="tagx t-y">+20% ★</span>')+
      opt('pay','cheque30',co.pay,t('چک ۳۰ روزه','30-day cheque'),t('شرایط فعلی قرارداد شما','Your current contract terms'))+
      opt('pay','cheque60',co.pay,t('چک ۶۰ روزه','60-day cheque'),t('برای سطح طلایی و بالاتر','Gold tier and above'),gold?'':'<span class="tagx t-k">'+t('طلایی','Gold')+'</span>',!gold)+
    '</div></div></section>'+
    '<section class="blk"><div class="blk-h"><span class="n">3</span><h3 class="d h3">'+t('جزئیات برای واحد خرید شما','Details for your records')+'</h3></div><div class="blk-b fgrid">'+
      '<label class="fld"><span class="lbl">'+t('شماره درخواست خرید داخلی (اختیاری)','Your PO number (optional)')+'</span><input data-co="po" value="'+esc(co.po)+'" placeholder="PO-1405-118"></label>'+
      '<label class="fld"><span class="lbl">'+t('تأییدکننده','Approver')+'</span><select><option>'+t('خانم رضایی (مالی)','Ms Rezaei (Finance)')+'</option><option>'+t('بدون نیاز به تأیید','No approval needed')+'</option></select></label>'+
      '<label class="fld full"><span class="lbl">'+t('یادداشت برای کارخانه','Note for the plant')+'</span><textarea data-co="note" placeholder="'+t('مثلاً: بارگیری فقط صبح‌ها','e.g. unloading mornings only')+'">'+esc(co.note)+'</textarea></label>'+
    '</div></section>'+
  '</div>'+
  '<aside class="sum"><section class="blk"><div class="blk-h"><h3 class="d h3">'+t('خلاصه','Summary')+'</h3><a class="link" style="margin-inline-start:auto;font-size:13px" href="javascript:void 0" data-act="cart">'+t('ویرایش سبد','Edit cart')+'</a></div><div class="blk-b">'+
    S.cart.map(function(l){var p=byId(l.id);return '<div class="sumrow"><span><span class="code" style="color:var(--ink)">'+p.code+'</span> · '+tons(l.q)+'</span><b>'+money(myPrice(p)*l.q)+'</b></div>'}).join('')+
    '<hr class="l">'+
    '<div class="sumrow"><span>'+t('جمع','Subtotal')+'</span><b>'+money(c.sub)+'</b></div>'+
    (c.save>0?'<div class="sumrow disc"><span>'+t('صرفه‌جویی سطح '+tx(tr),tx(tr)+' saving')+'</span><b>'+(L==='fa'?'':'−')+money(c.save)+'</b></div>':'')+
    (c.cash?'<div class="sumrow disc"><span>'+t('تخفیف نقدی ۲٪','Cash discount 2%')+'</span><b>'+(L==='fa'?'':'−')+money(c.cash)+'</b></div>':'')+
    '<div class="sumrow"><span>'+t('کرایه حمل','Freight')+' · '+tx(city(co.city))+'</span><b>'+(c.fr?money(c.fr):t('رایگان','Free'))+'</b></div>'+
    '<div class="sumrow"><span>'+t('مالیات بر ارزش افزوده ۱۰٪','VAT 10%')+'</span><b>'+money(c.vat)+'</b></div>'+
    '<div class="sumrow tot"><span>'+t('مبلغ کل','Total')+'</span><b>'+money(c.total)+'</b></div>'+
    '<div class="earn"><span class="pt">+'+nf(c.pts,0)+'</span><span><b>'+t('امتیاز باشگاه','Club points')+'</b><small>'+t('بعد از تحویل به حسابتان می‌نشیند.','Added to your balance on delivery.')+'</small></span></div>'+
    '<button class="btn btn-y btn-w" style="margin-top:16px" data-act="place"><span>'+t('ثبت سفارش','Place order')+'</span>'+ARR+'</button>'+
    '<p class="soft" style="font-size:12.5px;margin-top:12px">'+t('پیش‌فاکتور رسمی را فوراً در بخش سفارش‌ها می‌بینید. لغو تا قبل از شروع تولید رایگان است.','Your official proforma appears in Orders right away. Free to cancel until production starts.')+'</p>'+
  '</div></section></aside></div>';
};
VIEWS.done=function(){
  var o=S.orders.filter(function(x){return x.id===route.arg})[0]||S.orders[0];
  return '<div class="done"><div class="tick"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6"/></svg></div>'+
    '<span class="eb">'+t('سفارش ','Order ')+'<span class="ltr">'+o.id+'</span></span><h1 class="d h1" style="margin-top:12px">'+t('سفارش‌تان ثبت شد.','Your order is in.')+'</h1>'+
    '<p class="soft" style="font-size:16px;max-width:520px;margin:0 auto">'+t('پیش‌فاکتور آماده است و کارخانه همین حالا خبردار شد. هر مرحله را پیامک می‌کنیم؛ لازم نیست زنگ بزنید.','Your proforma is ready and the plant already knows. We’ll text you at each step, so no need to call.')+'</p>'+
    '<div class="pts"><b>+<span data-count="'+o.pts+'">0</span></b><span>'+t('امتیاز در راه است','points on the way')+'</span></div>'+
    '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn btn-y" href="#/order/'+o.id+'"><span>'+t('پیگیری سفارش','Track order')+'</span>'+ARR+'</a><a class="btn btn-o" href="#/home">'+t('بازگشت به خانه','Back to home')+'</a></div></div>';
};
function stepsHtml(st){
  var bars='',lab='';
  for(var i=0;i<6;i++){bars+='<i class="'+(i<st||st===5?'on':i===st?'now':'')+'"></i>';lab+='<span class="'+(i===st?'on':'')+'">'+t(STAGES[i][0],STAGES[i][1])+'</span>'}
  return '<div class="steps">'+bars+'</div><div class="steps-l">'+lab+'</div>';
}
function osum(o){return o.lines.map(function(l){return byId(l.id).code+' · '+tons(l.q)}).join(' + ')}
function ototal(o){return quote(o.lines,{city:o.city,pay:o.pay}).total}
function ocard(o,big){
  return '<a class="oc" href="#/order/'+o.id+'"><div><span class="id">'+o.id+'</span><small>'+dt(o.at)+' · '+tx(city(o.city))+'</small><small style="color:var(--ink);margin-top:4px">'+osum(o)+'</small></div>'+
    '<div class="steps-w">'+stepsHtml(o.st)+'</div>'+
    '<div style="text-align:end"><span class="st-lbl'+(o.st===5?' dn':'')+'" style="justify-content:flex-end"><i></i>'+t(STAGES[o.st][0],STAGES[o.st][1])+'</span><small>'+(o.st<5?t('رسیدن: ','ETA ')+dt(o.eta):money(ototal(o)))+'</small></div></a>';
}
VIEWS.orders=function(){
  var f=route.q.f||'open';
  var list=S.orders.filter(function(o){return f==='open'?o.st<5:o.st===5});
  return '<div class="ph"><div><span class="eb">'+t('سفارش‌های من','My orders')+'</span><h1 class="d h1">'+t('هر تن، هر قدم.','Every ton, every step.')+'</h1></div><a class="btn btn-y" href="#/grades"><span>'+t('سفارش جدید','New order')+'</span>'+ARR+'</a></div>'+
    '<div class="fbar"><a class="chip'+(f==='open'?' on':'')+'" href="#/orders?f=open">'+t('در جریان','In progress')+'<small>'+nf(S.orders.filter(function(o){return o.st<5}).length)+'</small></a><a class="chip'+(f==='done'?' on':'')+'" href="#/orders?f=done">'+t('تحویل‌شده','Delivered')+'<small>'+nf(S.orders.filter(function(o){return o.st===5}).length)+'</small></a></div>'+
    '<div class="olist">'+(list.length?list.map(function(o){return ocard(o)}).join(''):'<div class="empty">'+t('سفارشی اینجا نیست.','Nothing here yet.')+'</div>')+'</div>';
};
VIEWS.order=function(){
  var o=S.orders.filter(function(x){return x.id===route.arg})[0];if(!o)return VIEWS.orders();
  var c=quote(o.lines,{city:o.city,pay:o.pay});
  var times=[o.at,o.at+.2*DAY,o.at+1*DAY,o.at+2.2*DAY,o.at+3*DAY,o.eta];
  var notes=[['از طریق پلی‌بای','Via PolyBuy'],['پیش‌فاکتور صادر شد','Proforma issued'],['خط ۲، کارخانه ارس','Line 2, Aras plant'],['گواهی آنالیز آپلود شد','COA uploaded'],[o.truck?'پلاک '+o.truck:'کامیون رزرو شد',o.truck?'Truck '+o.truck:'Truck booked'],['','']];
  var tl=STAGES.map(function(s,i){var cls=i<o.st||o.st===5?'on':i===o.st?'now':'off';
    return '<div class="tli '+cls+'"><b>'+t(s[0],s[1])+'</b><small>'+(cls==='off'?(i===5?t('پیش‌بینی: ','Expected ')+dt(o.eta,true):''):dt(times[i],true)+(notes[i][0]?' · '+t(notes[i][0],notes[i][1]):''))+'</small></div>'}).join('');
  var lines=o.lines.map(function(l){var p=byId(l.id);return '<div class="ln"><img src="assets/img/'+p.img+'" alt=""><div><span class="code">'+p.code+'</span><small>'+tons(l.q)+' · '+packText(p,l.q,l.pk)+'</small></div><b class="tot">'+money(myPrice(p)*l.q)+'</b></div>'}).join('');
  var docs=[['proforma','پیش‌فاکتور','Proforma invoice',0],['coa','گواهی آنالیز (COA)','Certificate of analysis (COA)',3],['waybill','بارنامه','Waybill',4],['invoice','فاکتور رسمی','Tax invoice',5]];
  return '<a class="link" href="#/orders" style="display:inline-block;margin-bottom:24px">'+t('→ همه سفارش‌ها','← All orders')+'</a>'+
   '<div class="ph"><div><span class="eb">'+dt(o.at,true)+' · '+tx(city(o.city))+'</span><h1 class="d h1 ltr" style="display:block">'+o.id+'</h1></div>'+
    '<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-y" data-act="reorder" data-oid="'+o.id+'">'+ic('redo')+'<span>'+t('سفارش دوباره','Reorder')+'</span></button><a class="btn btn-o" href="https://wa.me/989144605066" target="_blank" rel="noopener">'+t('پیام به مدیر حساب','Message account manager')+'</a></div></div>'+
   '<div class="grid g2" style="align-items:start"><section class="card"><h3 class="d h3" style="margin-bottom:22px">'+t('وضعیت','Status')+'</h3><div class="tl">'+tl+'</div>'+
     (o.st===4?'<div class="alert">'+ic('truck')+'<div><b>'+t('کامیون در راه است','Truck on the road')+'</b>'+t('راننده: آقای نوروزی · ','Driver: Mr Nowruzi · ')+'<span class="ltr">0914 ••• 2210</span>'+t(' · رسیدن حدود فردا ساعت ۱۰ صبح',' · arriving around 10:00 tomorrow')+'</div></div>':'')+
   '</section>'+
   '<div class="grid"><section class="card"><h3 class="d h3">'+t('اقلام','Items')+'</h3>'+lines+
     '<div class="sumrow" style="margin-top:8px"><span>'+t('کرایه حمل','Freight')+'</span><b>'+(c.fr?money(c.fr):t('رایگان','Free'))+'</b></div><div class="sumrow"><span>'+t('مالیات','VAT')+'</span><b>'+money(c.vat)+'</b></div><div class="sumrow tot"><span>'+t('مبلغ کل','Total')+'</span><b>'+money(c.total)+'</b></div>'+
     '<div class="kv"><span>'+t('پرداخت','Payment')+'</span><b>'+{cash:t('نقدی','Cash'),cheque30:t('چک ۳۰ روزه','30-day cheque'),cheque60:t('چک ۶۰ روزه','60-day cheque')}[o.pay]+'</b></div>'+
     '<div class="kv"><span>'+t('امتیاز این سفارش','Points from this order')+'</span><b>★ '+nf(o.pts,0)+(o.st<5?t(' (بعد از تحویل)',' (on delivery)'):'')+'</b></div></section>'+
   '<section class="card"><h3 class="d h3">'+t('مدارک','Documents')+'</h3><div class="docs">'+docs.map(function(d){var ok=o.st>=d[3];return ok?'<button data-act="toast" data-m="doc">'+ic('dl')+t(d[1],d[2])+'<span class="sz">PDF</span></button>':'<button style="color:var(--mute);pointer-events:none">'+ic('clock')+t(d[1],d[2])+'<span class="sz">'+t('بعداً','Later')+'</span></button>'}).join('')+'</div></section></div></div>';
};
var QT=[['volume','scale','قیمت برای حجم بالا','Volume price','بیش از ۲۰ تن یا قرارداد چندماهه.','Over 20 t, or a multi-month contract.'],
  ['color','palette','تطبیق رنگ','Colour match','رنگ اختصاصی مطابق نمونه شما.','A custom shade matched to your sample.'],
  ['trial','flask','گرید جدید یا تست','New grade or trial','گریدی که هنوز نمی‌خرید را روی خط خودتان تست کنید.','Trial a grade you don’t buy yet, on your own line.'],
  ['export','globe','صادرات','Export','عراق، قفقاز و ترکیه.','Iraq, the Caucasus and Turkey.']];
VIEWS.quotes=function(){
  var nw=route.q.new==='1',ty=route.q.t||'volume',g=route.q.g||'';
  var stl={quoted:['قیمت آماده است','Price ready','t-y'],review:['در حال بررسی','Under review',''],accepted:['تبدیل به سفارش شد','Became an order','t-in'],expired:['منقضی','Expired','t-make']};
  var rows=S.quotes.map(function(q){var s=stl[q.st],qt=QT.filter(function(x){return x[0]===q.type})[0];
    return '<div class="qrow"><div><span class="id">'+q.id+'</span><small>'+dt(q.at)+'</small></div>'+
      '<div><b>'+t(qt[2],qt[3])+(q.grade?' · <span class="code">'+byId(q.grade).code+'</span>':'')+'</b><small>'+t(q.fa,q.en)+' · '+tons(q.q)+'</small></div>'+
      '<div><span class="tagx '+s[2]+'">'+t(s[0],s[1])+'</span>'+(q.st==='quoted'?'<small style="margin-top:6px">'+money(q.price)+t(' / تن · معتبر تا ',' / t · valid until ')+dt(q.valid)+'</small>':q.st==='review'?'<small style="margin-top:6px">'+t('پاسخ ظرف ۴ ساعت کاری','Reply within 4 working hours')+'</small>':'')+'</div>'+
      '<div>'+(q.st==='quoted'?'<button class="btn btn-y btn-sm" data-act="acceptq" data-id="'+q.id+'"><span>'+t('قبول و سفارش','Accept & order')+'</span>'+ARR+'</button>':'')+'</div></div>'}).join('');
  var form='<section class="blk" id="qform"><div class="blk-h"><h3 class="d h3">'+t('استعلام تازه','New quote request')+'</h3>'+(nw?'':'')+'</div><div class="blk-b">'+
    '<div class="qtypes">'+QT.map(function(x){return '<button class="qt'+(ty===x[0]?' on':'')+'" data-act="qtype" data-v="'+x[0]+'">'+ic(x[1])+'<b>'+t(x[2],x[3])+'</b><small>'+t(x[4],x[5])+'</small></button>'}).join('')+'</div>'+
    '<div class="fgrid"><label class="fld"><span class="lbl">'+t('گرید','Grade')+'</span><select id="qg"><option value="">'+t('گرید اختصاصی / نمی‌دانم','Custom / not sure')+'</option>'+P.map(function(p){return '<option value="'+p.id+'"'+(g===p.id?' selected':'')+'>'+p.code+'</option>'}).join('')+'</select></label>'+
    '<label class="fld"><span class="lbl">'+t('مقدار کل (تن)','Total quantity (t)')+'</span><input id="qq" inputmode="decimal" value="'+(ty==='volume'?'40':'3')+'" class="ltr"></label>'+
    '<label class="fld"><span class="lbl">'+t('پلیمر پایه شما','Your base polymer')+'</span><select><option>LDPE</option><option>LLDPE</option><option>HDPE</option><option>PP</option><option>'+t('بازیافتی','Recycled')+'</option></select></label>'+
    '<label class="fld"><span class="lbl">'+(ty==='export'?t('مقصد','Destination'):t('محصول نهایی','End product'))+'</span><input placeholder="'+(ty==='export'?t('مثلاً اربیل','e.g. Erbil'):t('مثلاً فیلم سفره ۲۰ میکرون','e.g. 20 µm tablecloth film'))+'"></label>'+
    '<label class="fld full"><span class="lbl">'+t('توضیح بیشتر','Anything else we should know')+'</span><textarea id="qn" placeholder="'+t('قیمت هدف، تاریخ تحویل، مشکل فعلی خط…','Target price, delivery timing, current line issue…')+'"></textarea></label>'+
    '<label class="fld full"><span class="opt" style="cursor:pointer" data-act="tgl"><span class="rd"></span><span><b>'+t('نمونه هم می‌خواهم','Send me a sample too')+'</b><small>'+t('رایگان، پیش از قیمت نهایی','Free, before the final price')+'</small></span></span></label></div>'+
    '<button class="btn btn-y" style="margin-top:18px" data-act="sendq"><span>'+t('ارسال استعلام','Send request')+'</span>'+ARR+'</button></div></section>';
  return '<div class="ph"><div><span class="eb">'+t('استعلام و برآورد قیمت','Quotes & estimates')+'</span><h1 class="d h1">'+t('قیمت ویژه، بدون رفت‌وبرگشت.','Special prices, no back-and-forth.')+'</h1><p class="lead">'+t('برای خریدهای معمولی قیمت شما همیشه در گریدها هست. این‌جا برای حجم بالا، رنگ اختصاصی، تست و صادرات است.','Your everyday prices are always in Grades. Use this for big volumes, custom colours, trials and export.')+'</p></div></div>'+
    (nw?form:'<button class="btn btn-k" data-act="newq" style="margin-bottom:24px">+ '+t('استعلام تازه','New quote request')+'</button>')+
    '<div class="sec-h" style="margin-top:'+(nw?'44px':'8px')+'"><h2 class="d h3">'+t('استعلام‌های شما','Your requests')+'</h2></div><div class="olist">'+rows+'</div>';
};
VIEWS.club=function(){
  var tr=TIER(),nt=nextTier(S.ytd),nr=nextReward(),ti=TIERS.indexOf(tr);
  var R=80,C=2*Math.PI*R,frac=nr?Math.min(1,S.points/nr.cost):1;
  var ladder=TIERS.map(function(x,i){return '<div class="rung'+(x===tr?' me':'')+'">'+(x===tr?'<span class="tagx t-y you">'+t('شما','You')+'</span>':'')+'<span class="eb" style="'+(x===tr?'color:var(--w-soft)':'')+'">'+(x.min?t('از '+nf(x.min)+' تن در سال','From '+x.min+' t / year'):t('همه مشتریان','Every client'))+'</span><h3 class="d h3" style="margin-top:8px">'+tx(x)+'</h3><ul>'+x.perks.map(function(p){return '<li>'+t(p[0],p[1])+'</li>'}).join('')+'</ul></div>'}).join('');
  var rw=REWARDS.map(function(r){var ok=S.points>=r.cost;return '<div class="rwc'+(ok?'':' lockd')+'"><div class="m"><i style="width:'+Math.min(100,S.points/r.cost*100)+'%"></i></div><div class="t"><div class="cost"><b>'+nf(r.cost)+'</b><span class="soft">★</span></div><h4>'+t(r.fa,r.en)+'</h4><p>'+t(r.dfa,r.den)+'</p></div><button class="go" data-act="redeem" data-id="'+r.id+'">'+(ok?ic('gift')+t('دریافت جایزه','Redeem'):ic('lock')+t(nf(r.cost-S.points,0)+' امتیاز دیگر',nf(r.cost-S.points,0)+' more points'))+'</button></div>'}).join('');
  var cps=S.coupons.filter(function(c){return !c.used}).map(function(c){var r=REWARDS.filter(function(x){return x.id===c.id})[0];return '<div class="coupon"><div><b>'+t(r.fa,r.en)+'</b><small class="soft" style="display:block;font-size:12.5px">'+t('روی سفارش بعدی خودکار اعمال می‌شود','Applied to your next order automatically')+'</small></div><span class="code">'+c.code+'</span></div>'}).join('');
  return '<div class="ph"><div><span class="eb">'+t('باشگاه پلی‌بای','PolyBuy Club')+'</span><h1 class="d h1">'+t('هر تن، یک قدم جلوتر.','Every ton takes you further.')+'</h1></div></div>'+
  '<div class="club-top"><div class="mcard '+tr.k+'">'+LINES()+'<span class="stripe"></span><div class="r1"><img src="assets/img/logo-white-s.png" alt="Polychem"><span class="eb" style="color:var(--w-soft)">'+t('عضو از ۱۴۰۱','Member since 2022')+'</span></div>'+
     '<div><span class="eb" style="color:var(--w-soft)">'+t('سطح','Tier')+'</span><div class="tier">'+tx(tr)+'</div></div>'+
     '<div class="r3"><span>'+t('صنایع بسته‌بندی صبا','Saba Packaging Ind.')+'<b>PB 0412 7781</b></span><span style="text-align:end">'+t('امتیاز','Points')+'<b>'+nf(S.points,0)+'</b></span></div></div>'+
   '<section class="card bal"><div class="ring"><svg viewBox="0 0 180 180"><circle class="bg" cx="90" cy="90" r="'+R+'"/><circle class="fg" cx="90" cy="90" r="'+R+'" stroke-dasharray="'+C+'" stroke-dashoffset="'+C+'" data-off="'+(C*(1-frac))+'"/></svg><div class="c"><b data-count="'+S.points+'">0</b><small>'+t('امتیاز','points')+'</small></div></div>'+
     '<div><span class="eb">'+t('جایزه بعدی شما','Your next reward')+'</span><h2 class="d h2" style="margin:10px 0 8px">'+(nr?t(nr.fa,nr.en):t('همه باز است','All unlocked'))+'</h2>'+
     '<p class="soft">'+(nr?t('فقط '+nf(nr.cost-S.points,0)+' امتیاز مانده؛ تقریباً یک سفارش '+nf(Math.ceil((nr.cost-S.points)/21.8/tr.mult))+' تنی فیلر.','Just '+nf(nr.cost-S.points,0)+' points to go, about one '+Math.ceil((nr.cost-S.points)/21.8/tr.mult)+' t filler order.'):'')+'</p>'+
     (nt?'<div class="tierbar"><span>'+tx(tr)+' · '+tons(S.ytd)+'</span><span>'+tx(nt)+' · '+tons(nt.min)+'</span></div><div class="meter lt"><i data-w="'+((S.ytd-tr.min)/(nt.min-tr.min)*100)+'%" style="background:var(--ink)"></i></div><p class="soft" style="font-size:13px;margin-top:8px">'+t(nf(nt.min-S.ytd)+' تن دیگر تا سطح '+nt.fa+' و ۳٪ تخفیف دائمی.',(nt.min-S.ytd)+' t more to reach '+nt.en+' and a permanent 3% off.')+'</p>':'')+
   '</div></section></div>'+
  (cps?'<div class="sec-h"><h2 class="d h3">'+t('جایزه‌های فعال شما','Your active rewards')+'</h2></div>'+cps:'')+
  '<div class="sec-h"><h2 class="d h3">'+t('امتیاز بگیرید','How you earn')+'</h2></div>'+
  '<div class="earnl"><div class="ea"><span class="x2">1 ★ / 1M</span><p>'+t('برای هر ۱ میلیون تومان خرید، ۱ امتیاز. سطح بالاتر، ضریب بیشتر.','1 point for every 1M Toman you order. Higher tiers multiply it.')+'</p></div>'+
   '<div class="ea"><span class="x2">+20%</span><p>'+t('پرداخت نقدی یا زودتر از سررسید، ۲۰٪ امتیاز بیشتر.','Pay cash or early, get 20% more points.')+'</p></div>'+
   '<div class="ea"><span class="x2">+500 ★</span><p>'+t('یک کارخانه دیگر معرفی کنید؛ با اولین سفارششان ۵۰۰ امتیاز می‌گیرید.','Refer another plant; 500 points when they place their first order.')+'</p></div></div>'+
  '<div class="sec-h"><h2 class="d h3">'+t('چالش‌های این فصل','This season’s challenges')+'</h2></div>'+
  '<div class="chal"><div class="ch"><b>'+t('۳ ماه پشت سر هم سفارش','Order 3 months in a row')+'</b><div class="dots"><i class="on"></i><i class="on"></i><i></i></div><small class="soft">'+t('۲ از ۳ · جایزه: ۲۵۰ امتیاز','2 of 3 · reward: 250 points')+'</small></div>'+
   '<div class="ch"><b>'+t('یک گرید تازه امتحان کنید','Try a grade you haven’t bought')+'</b><div class="dots"><i></i></div><small class="soft">'+t('جایزه: ۱۵۰ امتیاز + تست رایگان','Reward: 150 points + free trial')+'</small></div>'+
   '<div class="ch"><b>'+t('کامیون پر','Full truck')+'</b><div class="dots"><i class="on"></i><i></i></div><small class="soft">'+t('یک سفارش ۲۴ تنی · جایزه: ۳۰۰ امتیاز','One 24 t order · reward: 300 points')+'</small></div></div>'+
  '<div class="sec-h"><h2 class="d h3">'+t('جایزه‌ها','Rewards')+'</h2><span class="soft">'+t('موجودی شما: ','Your balance: ')+'<b style="color:var(--ink)">'+nf(S.points,0)+' ★</b></span></div><div class="rw">'+rw+'</div>'+
  '<div class="sec-h"><h2 class="d h3">'+t('سطح‌ها','Tiers')+'</h2><span class="soft">'+t('بر اساس خرید ۱۲ ماه اخیر','Based on your last 12 months')+'</span></div><div class="ladder">'+ladder+'</div>'+
  '<div class="sec-h"><h2 class="d h3">'+t('تاریخچه امتیاز','Points history')+'</h2></div><div class="card hist">'+S.hist.map(function(h){return '<div class="kv"><span>'+dt(h.at)+' · '+t(h.fa,h.en)+'</span><b class="'+(h.p>0?'p':'m')+'">'+(h.p>0?'+':'−')+nf(Math.abs(h.p),0)+'</b></div>'}).join('')+'</div>';
};
VIEWS.account=function(){
  var tr=TIER();
  return '<div class="ph"><div><span class="eb">'+t('حساب شرکت','Company account')+'</span><h1 class="d h1">'+t('صنایع بسته‌بندی صبا','Saba Packaging Ind.')+'</h1></div><button class="btn btn-o" data-act="logout">'+ic('out')+t('خروج','Sign out')+'</button></div>'+
  '<div class="acct"><section class="card"><h3 class="d h3" style="margin-bottom:10px">'+t('قرارداد','Contract')+'</h3>'+
    '<div class="kv"><span>'+t('شناسه ملی','National ID')+'</span><b class="ltr">10320•••••41</b></div><div class="kv"><span>'+t('سطح','Tier')+'</span><b>'+tx(tr)+'</b></div><div class="kv"><span>'+t('شرایط پرداخت','Payment terms')+'</span><b>'+t('چک ۳۰ روزه','30-day cheque')+'</b></div><div class="kv"><span>'+t('سقف اعتبار','Credit limit')+'</span><b>'+money(3.5e9)+'</b></div><div class="kv"><span>'+t('اعتبار باقی‌مانده','Credit available')+'</span><b>'+money(2.24e9)+'</b></div><div class="kv"><span>'+t('مدیر حساب شما','Your account manager')+'</span><b>'+t('مهندس پرنیان','Eng. Parnian')+'</b></div></section>'+
   '<section class="card team"><h3 class="d h3" style="margin-bottom:10px">'+t('همکاران شما در پلی‌بای','Your team on PolyBuy')+'</h3>'+
    [['ح‌ک','HK','حامد کریمی','Hamed Karimi','خرید · مدیر','Purchasing · admin'],['س‌ر','SR','سارا رضایی','Sara Rezaei','مالی · تأییدکننده','Finance · approver'],['م‌ا','MA','مهدی امینی','Mehdi Amini','تولید · فقط مشاهده','Production · view only']].map(function(u){return '<div class="kv"><span class="who"><span class="av">'+t(u[0],u[1])+'</span><span style="color:var(--ink)">'+t(u[2],u[3])+'</span></span><b class="soft" style="font-weight:500">'+t(u[4],u[5])+'</b></div>'}).join('')+
    '<button class="btn btn-g btn-sm" style="margin-top:14px" data-act="toast" data-m="invite">+ '+t('دعوت همکار','Invite a colleague')+'</button></section>'+
   '<section class="card"><h3 class="d h3" style="margin-bottom:10px">'+t('نشانی‌های تحویل','Delivery addresses')+'</h3><div class="kv"><span>'+t('کارخانه شهریار','Shahriar plant')+'</span><b>'+t('جاده ملارد، پلاک ۱۸','Malard Rd, No. 18')+'</b></div><div class="kv"><span>'+t('انبار تبریز','Tabriz warehouse')+'</span><b>'+t('شهرک سلیمی','Salimi Ind. Park')+'</b></div></section>'+
   '<section class="card"><h3 class="d h3" style="margin-bottom:10px">'+t('مدارک شرکت','Company documents')+'</h3><div class="kv"><span>'+t('پروانه بهره‌برداری','Operating licence')+'</span><b style="color:var(--green)">'+t('تأیید شده','Verified')+'</b></div><div class="kv"><span>'+t('روزنامه رسمی','Official gazette')+'</span><b style="color:var(--green)">'+t('تأیید شده','Verified')+'</b></div><div class="kv"><span>'+t('کارت بازرگانی','Commercial card')+'</span><b style="color:var(--amber)">'+t('تا ۲ ماه دیگر منقضی می‌شود','Expires in 2 months')+'</b></div>'+
    '<button class="btn btn-g btn-sm" style="margin-top:14px" data-act="reset">'+ic('redo')+t('بازنشانی داده‌های نمایشی','Reset demo data')+'</button></section></div>';
};
var AP={s:0,ind:[],gr:[],doc:{}};
VIEWS.apply=function(){
  var s=+(route.q.s||AP.s);AP.s=s;
  var lbls=[['شرکت','Company'],['تولید','Production'],['نیاز شما','Your needs'],['مدارک','Documents']];
  var head='<div class="wz-steps">'+lbls.map(function(_,i){return '<i class="'+(i<=s?'on':'')+'"></i>'}).join('')+'</div><div class="wz-l">'+lbls.map(function(l,i){return '<span class="'+(i===s?'on':'')+'">'+nf(i+1)+'. '+t(l[0],l[1])+'</span>'}).join('')+'</div>';
  var pick=function(arr,key){return '<div class="picks">'+arr.map(function(x){return '<button class="pick'+(AP[key].indexOf(x[0])>-1?' on':'')+'" data-act="pick" data-k="'+key+'" data-v="'+x[0]+'">'+t(x[1],x[2])+'</button>'}).join('')+'</div>'};
  var body='';
  if(s===0)body='<div class="fgrid"><label class="fld"><span class="lbl">'+t('نام شرکت','Company name')+'</span><input></label><label class="fld"><span class="lbl">'+t('شناسه ملی','National ID')+'</span><input class="ltr" inputmode="numeric"></label>'+
    '<label class="fld"><span class="lbl">'+t('نام و سمت شما','Your name and role')+'</span><input></label><label class="fld"><span class="lbl">'+t('موبایل','Mobile')+'</span><input class="ltr" inputmode="tel" placeholder="09xx xxx xxxx"></label>'+
    '<label class="fld"><span class="lbl">'+t('شهر کارخانه','Plant city')+'</span><select>'+CITIES.slice(1).map(function(c){return '<option>'+tx(c)+'</option>'}).join('')+'<option>'+t('خارج از ایران','Outside Iran')+'</option></select></label><label class="fld"><span class="lbl">'+t('از کجا با ما آشنا شدید؟','How did you hear about us?')+'</span><select><option>'+t('اینستاگرام','Instagram')+'</option><option>'+t('نمایشگاه','Trade show')+'</option><option>'+t('معرفی یک مشتری','A client referred us')+'</option><option>'+t('جستجو در گوگل','Google')+'</option></select></label></div>';
  if(s===1)body='<span class="lbl">'+t('چه چیزی تولید می‌کنید؟','What do you make?')+'</span>'+pick([['film','فیلم و نایلون','Film & bags'],['table','سفره یکبار مصرف','Disposable tablecloth'],['raffia','رافیا و گونی','Raffia & sacks'],['inj','قطعات تزریقی','Injection parts'],['roto','مخزن (روتومولدینگ)','Rotomoulded tanks'],['pipe','لوله','Pipe'],['other','غیره','Other']],'ind')+
    '<div class="fgrid" style="margin-top:20px"><label class="fld"><span class="lbl">'+t('مصرف ماهانه مستربچ (تن)','Monthly masterbatch use (t)')+'</span><select><option>'+t('کمتر از ۵','Under 5')+'</option><option>5–20</option><option>20–50</option><option>'+t('بیش از ۵۰','Over 50')+'</option></select></label>'+
    '<label class="fld"><span class="lbl">'+t('تعداد خط تولید','Number of lines')+'</span><input class="ltr" inputmode="numeric" placeholder="3"></label>'+
    '<label class="fld full"><span class="lbl">'+t('الان از چه برندی می‌خرید؟ (اختیاری)','Who do you buy from today? (optional)')+'</span><input></label></div>';
  if(s===2)body='<span class="lbl">'+t('کدام گریدها برایتان جالب است؟','Which grades interest you?')+'</span>'+pick(P.map(function(p){return [p.id,p.code,p.code]}),'gr')+
    '<div class="fgrid" style="margin-top:20px"><label class="fld"><span class="lbl">'+t('شرایط پرداخت مدنظر','Preferred payment')+'</span><select><option>'+t('نقدی','Cash')+'</option><option>'+t('چک ۳۰ روزه','30-day cheque')+'</option><option>'+t('اعتبار اسنادی (صادرات)','Letter of credit (export)')+'</option></select></label>'+
    '<label class="fld"><span class="lbl">'+t('نمونه رایگان می‌خواهید؟','Want a free sample?')+'</span><select><option>'+t('بله، اول تست می‌کنیم','Yes, we test first')+'</option><option>'+t('نه، مستقیم سفارش','No, straight to order')+'</option></select></label></div>';
  if(s===3)body='<p class="soft" style="margin-bottom:16px">'+t('این مدارک فقط برای فعال کردن قیمت قراردادی و خرید اعتباری است. عکس با گوشی هم کافی است.','We only use these to unlock contract prices and credit terms. A phone photo is fine.')+'</p><div class="grid">'+
    [['lic','پروانه بهره‌برداری یا جواز تأسیس','Operating licence or establishment permit'],['gaz','روزنامه رسمی آخرین تغییرات','Latest official gazette'],['vat','گواهی ارزش افزوده (اختیاری)','VAT certificate (optional)']].map(function(d){var ok=AP.doc[d[0]];return '<button class="drop'+(ok?' ok':'')+'" data-act="doc" data-v="'+d[0]+'">'+ic(ok?'check':'up')+'<span><b style="display:block">'+t(d[1],d[2])+'</b><small class="soft">'+(ok?t('بارگذاری شد','Uploaded'):t('برای انتخاب فایل بزنید','Tap to choose a file'))+'</small></span></button>'}).join('')+'</div>';
  if(s===4){
    return '<div class="auth" style="grid-template-columns:1fr;min-height:auto"><div style="padding:40px 16px 80px;max-width:980px;margin:0 auto;width:100%">'+
      '<a class="brand" href="index.html"><img src="assets/img/logo-ink-s.png" alt="Polychem" style="height:24px"><span class="tag">POLYBUY</span></a>'+
      '<div class="done" style="max-width:none;padding-top:48px"><div class="tick"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6"/></svg></div><h1 class="d h1">'+t('درخواست‌تان رسید.','Application received.')+'</h1><p class="soft" style="font-size:16px;max-width:520px;margin:12px auto 0">'+t('تیم فروش ما ظرف یک روز کاری بررسی می‌کند و نام کاربری‌تان را پیامک می‌کند.','Our sales team reviews it within one working day and texts you your login.')+'</p></div>'+
      '<div class="next3">'+[['01','بررسی مدارک','Document check','امروز','Today'],['02','تماس کوتاه مدیر حساب','Short call from your account manager','فردا','Tomorrow'],['03','فعال شدن قیمت قراردادی','Contract prices switched on','ظرف ۲ روز','Within 2 days']].map(function(x){return '<div class="card"><span class="big">'+x[0]+'</span><b style="display:block;margin-top:10px">'+t(x[1],x[2])+'</b><small class="soft">'+t(x[3],x[4])+'</small></div>'}).join('')+'</div>'+
      '<section class="blk" style="margin-top:28px;text-align:start"><div class="blk-h"><h3 class="d h3">'+t('تا آن موقع: برآورد سریع قیمت','Meanwhile: a quick estimate')+'</h3></div><div class="blk-b"><div class="est">'+
        '<label class="fld"><span class="lbl">'+t('گرید','Grade')+'</span><select id="eg">'+P.map(function(p){return '<option value="'+p.id+'">'+p.code+'</option>'}).join('')+'</select></label>'+
        '<label class="fld"><span class="lbl">'+t('مقدار (تن)','Quantity (t)')+'</span><input id="eq" class="ltr" inputmode="decimal" value="10"></label>'+
        '<label class="fld"><span class="lbl">'+t('مقصد','Destination')+'</span><select id="ec">'+CITIES.map(function(c){return '<option value="'+c.k+'"'+(c.k==='tehran'?' selected':'')+'>'+tx(c)+'</option>'}).join('')+'</select></label></div>'+
        '<div class="estout" id="eout"></div><p class="soft" style="font-size:12.5px;margin-top:10px">'+t('برآورد تقریبی است؛ قیمت قطعی بعد از فعال شدن حساب در پورتال می‌آید.','Rough estimate. Your exact price appears in the portal once your account is live.')+'</p></div></section>'+
      '<div style="text-align:center;margin-top:28px"><a class="link" href="index.html">'+t('بازگشت به سایت پلیکم','Back to the Polychem website')+'</a></div></div></div>';
  }
  return '<div class="auth" style="grid-template-columns:1fr;min-height:auto"><div style="padding:32px var(--gut) 80px;max-width:980px;margin:0 auto;width:100%">'+
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:40px"><a class="brand" href="index.html"><img src="assets/img/logo-ink-s.png" alt="Polychem" style="height:24px"><span class="tag">POLYBUY</span></a><button class="lang" data-act="lang">'+t('EN','فا')+'</button></div>'+
    '<div class="wz"><span class="eb">'+t('حساب خریدار جدید','New buyer account')+'</span><h1 class="d h1" style="margin:12px 0 28px">'+t('بیایید آشنا شویم.','Let’s get to know you.')+'</h1>'+head+body+
    '<div class="wz-nav">'+(s?'<a class="btn btn-o" href="#/apply?s='+(s-1)+'">'+t('قبلی','Back')+'</a>':'<a class="btn btn-o" href="#/login">'+t('من مشتری هستم','I’m already a client')+'</a>')+
    '<a class="btn btn-y" href="#/apply?s='+(s+1)+'"><span>'+(s===3?t('ارسال درخواست','Submit application'):t('مرحله بعد','Next'))+'</span>'+ARR+'</a></div></div></div></div>';
};
function estimate(){
  var o=$('#eout');if(!o)return;
  var p=byId($('#eg').value),q=Math.max(0,parseFloat(String($('#eq').value).replace(/[^\d.]/g,''))||0),c=city($('#ec').value);
  var base=(p.price*1000+c.fr)*q;
  o.innerHTML='<span>'+t('برآورد برای ','Estimate for ')+tons(q)+' <span class="code">'+p.code+'</span> · '+tx(c)+'</span><b>'+money(base*.97,1)+' – '+money(base*1.04)+'</b>';
}
function burst(host){if(!host||!H.classList.contains('motion'))return;var b=D.createElement('span');b.className='burst';var c=['#FFCB05','#F7A70B','#FFE77A','#16181B','#77787B'];
  for(var i=0;i<26;i++){var q=D.createElement('i');var a=Math.random()*Math.PI*2,r=60+Math.random()*110;q.style.cssText='--x:'+(Math.cos(a)*r).toFixed(0)+'px;--y:'+(Math.sin(a)*r-40).toFixed(0)+'px;--r:'+(Math.random()*540-270).toFixed(0)+'deg;background:'+c[i%5]+';animation-delay:'+(Math.random()*.08).toFixed(2)+'s';b.appendChild(q)}
  host.appendChild(b);setTimeout(function(){b.remove()},1300)}
var toastT;
function toast(m){var el=$('#toast');el.querySelector('span').textContent=m;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){el.classList.remove('on')},2600)}
function modal(html){$('#modalb').innerHTML=html;$('#modal').classList.add('on');$('#scrim').classList.add('on')}
function setLang(l){L=l;H.lang=l;H.dir=l==='fa'?'rtl':'ltr';try{localStorage.setItem('pc-lang2',l)}catch(e){}render();if($('#drawer').classList.contains('on'))drawCart()}
function stepQ(p,q,dir){var s=p.step;q=Math.round((q+dir*s)/s)*s;return Math.max(p.moq,+q.toFixed(2))}
var ACT={
  lang:function(){setLang(L==='fa'?'en':'fa')},
  install:function(){if(!deferredPrompt)return;deferredPrompt.prompt();deferredPrompt.userChoice.then(function(){deferredPrompt=null;render()})},
  installoff:function(){try{localStorage.setItem('pb-install-off','1')}catch(e){}var b=$('.install');if(b)b.remove()},
  via:function(el){var v=el.getAttribute('data-v');if(S.via===v||(!S.via&&v==='phone'))return;S.via=v;save();render();var f=$('#ph')||$('#em');f&&f.focus()},
  sendotp:function(){if(S.via==='email'){var e=$('#em'),v=e.value.trim();if(!emOk(v)){toast(t('ایمیل را درست وارد کنید.','Enter a valid email address.'));e.focus();return}S.email=v;save();go('login?s=otp');return}
    var el=$('#ph'),d=phDigits(el.value);if(d.length!==10||d[0]!=='9'){toast(t('شماره موبایل را کامل بزنید، مثلاً ۹۱۲ ۳۴۵ ۶۷۸۹','Enter your full mobile number, e.g. 912 345 6789'));el.focus();return}S.phone=d;save();go('login?s=otp')},
  rephone:function(){go('login')},
  riboff:function(){try{sessionStorage.setItem('pb-rib-off','1')}catch(e){}var r=$('.rib');if(r)r.remove()},
  welok:function(){S.justIn=false;save();var w=$('#wel');if(w){w.classList.add('out');setTimeout(function(){w.remove()},H.classList.contains('motion')?450:0)}},
  mapx:function(el){mapOpen(el.getAttribute('data-id'))},
  mapclose:function(){mapClose()},
  mapz:function(el){mapZoom(+el.getAttribute('data-z'))},
  mapc:function(){mapCenter()},
  copyid:function(el){var id=el.getAttribute('data-id');try{navigator.clipboard.writeText(id)}catch(e){}el.classList.add('done');toast(t('شماره '+id+' کپی شد.','Copied '+id+'.'))},
  schday:function(el){$$('.days .day').forEach(function(b){b.classList.toggle('on',b===el)});S.pick=+el.getAttribute('data-at')},
  sched:function(){S.sched={at:S.pick||(lastAt()+cycleDays()*DAY),q:12};S.pick=null;save();keepScroll(render);burst($('.w-sch'));toast(t('رزرو شد. ۳ روز قبل یادآوری می‌کنیم.','Booked. We’ll remind you 3 days before.'))},
  unsched:function(){S.sched=null;save();keepScroll(render)},
  resend:function(){rsStart();toast(t('کد تازه پیامک شد.','A new code is on its way.'))},
  passkey:function(el){el.classList.add('scan');setTimeout(function(){go('login?s=ok')},H.classList.contains('motion')?900:0)},
  login:function(){var o=$('#otp'),v=o?fa2en(o.value).replace(/\D/g,''):'';if(v.length<5){toast(t('کد ۵ رقمی را وارد کنید.','Enter the 5-digit code.'));o&&o.focus();return}
    var w=$('.au-otp');w.classList.add('good');o.blur();setTimeout(function(){go('login?s=ok')},H.classList.contains('motion')?550:0)},
  logout:function(){S.auth=false;save();go('login')},
  reset:function(){var lang=L;S=seed();S.auth=true;save();toast(t('داده‌های نمایشی بازنشانی شد.','Demo data reset.'));render()},
  cart:function(){openCart()},
  close:function(){closeAll()},
  quick:function(el){var p=byId(el.getAttribute('data-id'));addToCart(p.id,p.moq,p.pack)},
  add:function(el){var p=byId(el.getAttribute('data-id'));addToCart(p.id,GD.q,GD.pk);setTimeout(openCart,250)},
  qd:function(){var p=byId(route.arg);GD.q=stepQ(p,GD.q,-1);$('#gq').value=GD.q;updGrade()},
  qu:function(){var p=byId(route.arg);GD.q=stepQ(p,GD.q,1);$('#gq').value=GD.q;updGrade()},
  pk:function(el){GD.pk=el.getAttribute('data-v');$$('.seg button').forEach(function(b){b.classList.toggle('on',b===el)});updGrade()},
  cd:function(el){var l=S.cart[+el.getAttribute('data-i')],p=byId(l.id);l.q=+(l.q-p.step).toFixed(2);if(l.q<p.moq)S.cart.splice(+el.getAttribute('data-i'),1);save();drawCart();refreshCartCount()},
  cu:function(el){var l=S.cart[+el.getAttribute('data-i')],p=byId(l.id);l.q=+(l.q+p.step).toFixed(2);save();drawCart();refreshCartCount()},
  crm:function(el){S.cart.splice(+el.getAttribute('data-i'),1);save();drawCart();refreshCartCount()},
  reorder:function(el){var o=S.orders.filter(function(x){return x.id===el.getAttribute('data-oid')})[0];o.lines.forEach(function(l){var ex=S.cart.filter(function(c){return c.id===l.id&&c.pk===l.pk})[0];if(ex)ex.q=+(ex.q+l.q).toFixed(2);else S.cart.push({id:l.id,q:l.q,pk:l.pk})});S.co.city=o.city;S.co.pay=o.pay;save();toast(t('سفارش '+o.id+' در سبد است. قیمت‌ها امروزی است.','Order '+o.id+' is in your cart at today’s prices.'));go('checkout')},
  place:function(){
    var c=quote(S.cart,S.co),id='PB-'+(++S.seq);var maxLead=Math.max.apply(null,S.cart.map(function(l){return byId(l.id).lead}));
    S.orders.unshift({id:id,at:Date.now(),lines:S.cart.slice(),st:0,city:S.co.city,pay:S.co.pay,eta:Date.now()+(maxLead+2+S.co.date)*DAY,pts:c.pts});
    S.coupons.forEach(function(x){if(x.id==='freight')x.used=true});
    S.cart=[];save();go('done/'+id);
  },
  newq:function(){go('quotes?new=1')},
  qtype:function(el){go('quotes?new=1&t='+el.getAttribute('data-v')+'&g='+($('#qg')?$('#qg').value:''))},
  tgl:function(el){el.classList.toggle('on')},
  sendq:function(){
    var ty=route.q.t||'volume',g=$('#qg').value,q=parseFloat(String($('#qq').value).replace(/[^\d.]/g,''))||1,n=$('#qn').value.trim();
    S.quotes.unshift({id:'Q-'+(++S.qseq),type:ty,at:Date.now(),st:'review',grade:g,q:q,fa:n||'درخواست تازه از پلی‌بای',en:n||'New request from PolyBuy'});save();
    toast(t('استعلام ارسال شد. ظرف ۴ ساعت کاری جواب می‌گیرید.','Request sent. You’ll hear back within 4 working hours.'));go('quotes');
  },
  acceptq:function(el){var q=S.quotes.filter(function(x){return x.id===el.getAttribute('data-id')})[0];q.st='accepted';
    var c={id:'rafcolor-1560',q:q.q,pk:'bag'};S.cart.push(c);save();
    toast(t('قیمت ویژه قبول شد و به سبد رفت.','Special price accepted and added to your cart.'));go('checkout')},
  redeem:function(el){var r=REWARDS.filter(function(x){return x.id===el.getAttribute('data-id')})[0];if(S.points<r.cost)return;
    modal('<span class="eb">'+t('دریافت جایزه','Redeem reward')+'</span><h3 class="d h2" style="margin:10px 0">'+t(r.fa,r.en)+'</h3><p class="soft">'+t(r.dfa,r.den)+'</p><div class="kv" style="margin-top:16px"><span>'+t('هزینه','Cost')+'</span><b>'+nf(r.cost)+' ★</b></div><div class="kv"><span>'+t('بعد از دریافت','Balance after')+'</span><b>'+nf(S.points-r.cost,0)+' ★</b></div><div class="acts"><button class="btn btn-o" data-act="close">'+t('انصراف','Cancel')+'</button><button class="btn btn-y" data-act="redeemok" data-id="'+r.id+'"><span>'+t('تأیید','Confirm')+'</span>'+ARR+'</button></div>')},
  redeemok:function(el){var r=REWARDS.filter(function(x){return x.id===el.getAttribute('data-id')})[0];S.points-=r.cost;
    S.coupons.push({id:r.id,code:'PC-'+r.id.toUpperCase()+'-'+Math.floor(1000+Math.random()*9000),used:false});
    S.hist.unshift({at:Date.now(),fa:r.fa,en:r.en,p:-r.cost});save();closeAll();keepScroll(render);burst($('.mc2'));toast(t('جایزه فعال شد. روی سفارش بعدی اعمال می‌شود.','Reward active. It applies to your next order.'))},
  pick:function(el){var k=el.getAttribute('data-k'),v=el.getAttribute('data-v'),a=AP[k],i=a.indexOf(v);if(i>-1)a.splice(i,1);else a.push(v);el.classList.toggle('on')},
  doc:function(el){AP.doc[el.getAttribute('data-v')]=1;render()},
  toast:function(el){var m=el.getAttribute('data-m');toast({doc:t('نسخه نمایشی: فایل PDF این‌جا دانلود می‌شود.','Demo: the PDF would download here.'),msds:t('نسخه نمایشی: برگه ایمنی دانلود می‌شود.','Demo: the MSDS would download here.'),coa:t('نسخه نمایشی: گواهی آنالیز بچ دانلود می‌شود.','Demo: the batch COA would download here.'),invite:t('نسخه نمایشی: دعوت‌نامه پیامک می‌شود.','Demo: an invite would be texted.'),call:t('نسخه نمایشی: با راننده تماس گرفته می‌شود.','Demo: this would call the driver.')}[m])}
};
function refreshCartCount(){var n=$('#cartn');if(n)n.textContent=nf(S.cart.length)}
D.addEventListener('click',function(e){
  var el=e.target.closest('[data-act]');if(!el)return;
  var a=el.getAttribute('data-act');if(!ACT[a])return;
  if(el.tagName==='A'&&a==='close'){closeAll();return}
  e.preventDefault();ACT[a](el);
});
$('#scrim').addEventListener('click',closeAll);
D.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
D.addEventListener('change',function(e){
  var el=e.target;
  if(el.name==='pay'||el.name==='date'){S.co[el.name]=el.value;save();keepScroll(render)}
  if(el.hasAttribute('data-co')){S.co[el.getAttribute('data-co')]=el.value;save();if(el.tagName==='SELECT')keepScroll(render)}
  if(el.id==='eg'||el.id==='ec')estimate();
});
function keepScroll(fn){var y=W.scrollY;fn();W.scrollTo(0,y)}
D.addEventListener('input',function(e){
  var el=e.target;
  if(el.id==='gq'){var p=byId(route.arg),v=parseFloat(String(el.value).replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace(/[^\d.]/g,''));if(v>0){GD.q=Math.max(p.moq,v);updGrade()}}
  if(el.id==='eq')estimate();
  if(el.id==='em'){$('#go1').disabled=!emOk(el.value)}
  if(el.id==='ph'){var d=phDigits(el.value);el.value=phFmt(d);$('#go1').disabled=!(d.length===10&&d[0]==='9')}
  if(el.id==='otp'){var v=fa2en(el.value).replace(/\D/g,'').slice(0,5);el.value=v;$$('.au-otp .c').forEach(function(c,i){c.textContent=v[i]||'';c.classList.toggle('f',!!v[i]);c.classList.toggle('cur',i===v.length)});$('#go2').disabled=v.length<5;if(v.length===5)ACT.login()}
  if(el.hasAttribute('data-co')&&el.tagName!=='SELECT'){S.co[el.getAttribute('data-co')]=el.value;save()}
  if(el.parentNode&&el.parentNode.classList.contains('otp')){el.value=el.value.replace(/\D/g,'').slice(-1);if(el.value&&el.nextElementSibling)el.nextElementSibling.focus();
    if($$('.otp input').every(function(i){return i.value}))ACT.login()}
});
D.addEventListener('keydown',function(e){
  var el=e.target;
  if(el.id==='q'&&e.key==='Enter'){go('grades?q='+encodeURIComponent(el.value.trim()))}
  if((el.id==='ph'||el.id==='em')&&e.key==='Enter'&&!$('#go1').disabled)ACT.sendotp();
  if(el.parentNode&&el.parentNode.classList&&el.parentNode.classList.contains('otp')&&e.key==='Backspace'&&!el.value&&el.previousElementSibling)el.previousElementSibling.focus();
});
D.addEventListener('paste',function(e){var el=e.target;if(!(el.parentNode&&el.parentNode.classList&&el.parentNode.classList.contains('otp')))return;var v=(e.clipboardData.getData('text')||'').replace(/\D/g,'').slice(0,5);if(!v)return;e.preventDefault();$$('.otp input').forEach(function(i,k){i.value=v[k]||''});if(v.length===5)ACT.login()});
W.addEventListener('hashchange',function(){closeAll();render()});
function hl0(p){return typeof p.hl[0]==='string'?p.hl[0]:tx(p.hl[0])}
pcard=function(p){
  var tr=TIER();
  return '<article class="pk pk2"><a class="pk2-l" href="#/grade/'+p.id+'" aria-label="'+p.code+'"></a><img src="assets/img/'+p.img+'" alt="" loading="lazy">'+
    '<div class="pk2-h">'+stockTag(p)+'</div>'+
    '<div><span class="fam2">'+tx(FAM[p.fam])+'</span><h4 class="code">'+p.code+'</h4><p>'+tx(p.app)+'</p><span class="pk2-hl"><b>'+hl0(p)+'</b> '+tx(p.hl[1])+'</span></div>'+
    '<div class="pk-f"><span><small>'+t('قیمت شما / تن','Your price / t')+'</small><b>'+money(myPrice(p))+'</b>'+(tr.disc?'<s>'+money(listPrice(p))+'</s>':'')+'</span>'+
      '<button class="pk2-add" data-act="quick" data-id="'+p.id+'" aria-label="'+t('افزودن','Add')+'">'+ic('cart')+'<span>+'+tons(p.moq)+'</span></button></div>'+
  '</article>';
};
function banner(eb,h1,p,img){
  return '<section class="w bnr"><div class="bnr-t"><span class="hi-eb">'+eb+'</span><h1>'+h1+'</h1>'+(p?'<p>'+p+'</p>':'')+'</div><div class="bnr-i"><img src="assets/img/'+img+'" alt="">'+LINES()+'</div></section>';
}
function tabs2(items,cur){return '<div class="otabs tabs2">'+items.map(function(x){return '<a class="'+(x[0]===cur?'on':'')+'" href="'+x[3]+'">'+x[1]+' <i>'+nf(x[2])+'</i></a>'}).join('')+'</div>'}
VIEWS.grades=function(){
  var f=route.q.f||'all',q=(route.q.q||'').toLowerCase(),tr=TIER();
  var list=P.filter(function(p){return (f==='all'||p.fam===f)&&(!q||(p.code+' '+tx(p.app)+' '+p.app.en+' '+tx(FAM[p.fam])).toLowerCase().indexOf(q)>-1)});
  var cnt=function(k){return P.filter(function(p){return k==='all'||p.fam===k}).length};
  var items=['all','filler','color','additive','compound'].filter(function(k){return cnt(k)}).map(function(k){return [k,k==='all'?t('همه','All'):tx(FAM[k]),cnt(k),'#/grades?f='+k+(q?'&q='+encodeURIComponent(q):'')]});
  return '<div class="pg2">'+banner(t(nf(P.length)+' گرید · قیمت قراردادی شما',P.length+' grades · your contract prices'),t('همه گریدها، <span>با قیمت شما.</span>','Every grade. <span>Your price.</span>'),
      t('قیمت برای هر تن و بدون مالیات، مخصوص صنایع بسته‌بندی صبا. سطح '+tr.fa+': '+nf(tr.disc*100,1)+'٪ زیر قیمت پایه.','Per ton, before VAT, for Saba Packaging only. '+tr.en+' tier: '+(tr.disc*100)+'% under list price.'),'p-1300.webp')+
    '<div class="tbar2">'+tabs2(items,f)+'<span class="tb2-n">'+ic('lock')+t('قیمت‌ها امروز ساعت ۹ قفل شد','Prices locked today at 9:00')+'</span></div>'+
    (q?'<p class="mut" style="margin:-4px 0 0">'+t('نتیجه برای «'+esc(q)+'»: ','Results for “'+esc(q)+'”: ')+nf(list.length)+' · <a class="wl" href="#/grades">'+t('پاک کردن','Clear')+'</a></p>':'')+
    (list.length?'<div class="picks gg">'+list.map(pcard).join('')+'</div>':'<section class="w empty2"><h3>'+t('گریدی پیدا نشد','No grade found')+'</h3><p class="mut">'+t('یک استعلام بفرستید؛ شاید برایتان بسازیم.','Send a quote request. We may make it for you.')+'</p><a class="btn btn-k" href="#/quotes?new=1"><span>'+t('استعلام قیمت','Request a quote')+'</span>'+ARR+'</a></section>')+
  '</div>';
};
VIEWS.grade=function(){
  var p=byId(route.arg);
  if(GD.id!==p.id){GD={id:p.id,q:p.moq<1?1:Math.max(p.moq,10),pk:p.pack}}
  var tr=TIER(),pt=Math.floor(myPrice(p)*GD.q/1e6*tr.mult);
  var spec=p.sp.map(function(r){return '<div class="kv2 lt"><span>'+tx(r[0])+'</span><b class="'+(typeof r[1]==='string'?'ltr':'')+'">'+tx(r[1])+'</b></div>'}).join('');
  var packSeg=p.pack==='jumbo'?
    '<div class="seg2"><button class="'+(GD.pk==='jumbo'?'on':'')+'" data-act="pk" data-v="jumbo"><b>'+t('جامبوبگ ۱ تنی','1 t jumbo bag')+'</b><small>'+t('برای مصرف بالا','For high volume')+'</small></button><button class="'+(GD.pk==='bag'?'on':'')+'" data-act="pk" data-v="bag"><b>'+t('کیسه ۲۵ کیلویی','25 kg bags')+'</b><small>'+t('۴۰ کیسه روی هر پالت','40 bags per pallet')+'</small></button></div>'
    :'<div class="seg2"><button class="on"><b>'+t('کیسه ۲۵ کیلویی روی پالت','25 kg bags on pallets')+'</b><small>'+t('۴۰ کیسه = ۱ تن','40 bags = 1 t')+'</small></button></div>';
  var more=P.filter(function(x){return x.id!==p.id&&x.fam===p.fam}).concat(P.filter(function(x){return x.id!==p.id&&x.fam!==p.fam})).slice(0,3);
  return '<div class="pg2"><a class="wl back" href="#/grades">'+ARR+t('همه گریدها','All grades')+'</a>'+
  '<div class="gd2">'+
   '<section class="w gd-hero"><img class="pimg" src="assets/img/'+p.img+'" alt="">'+
     '<div class="gd-tags"><span class="chip nw">'+tx(FAM[p.fam])+'</span>'+stockTag(p)+'</div>'+
     '<div><h1 class="code">'+p.code+'</h1><p class="desc2">'+tx(p.desc)+'</p><div class="hlg"><b>'+hl0(p)+'</b><span>'+tx(p.hl[1])+'</span></div></div>'+
   '</section>'+
   '<section class="w gd-buy">'+
     '<div class="gcard pc2"><div class="gc-h"><span>'+t('قیمت شما برای هر تن','Your price per ton')+'</span><span class="chip">'+tx(tr)+'</span></div>'+
       '<div class="gc-big"><b>'+money(myPrice(p),true)+'</b><small>'+t('تومان','Toman')+'</small></div>'+
       '<div class="gc-row">'+(tr.disc?'<span><s>'+t('پایه ','List ')+money(listPrice(p),true)+'</s></span>':'<span></span>')+'<span>'+ic('clock')+' '+leadText(p)+'</span></div></div>'+
     '<div class="bq"><span class="lbl2">'+t('مقدار (تن)','Quantity (tons)')+'</span>'+
       '<div class="qty"><button data-act="qd" aria-label="-">−</button><input id="gq" inputmode="decimal" value="'+GD.q+'"><button data-act="qu" aria-label="+">+</button></div>'+
       '<div class="qty-n"><span id="gpk">'+packText(p,GD.q,GD.pk)+'</span><span>'+t('حداقل ','Min ')+tons(p.moq)+'</span></div></div>'+
     '<div class="bq"><span class="lbl2">'+t('بسته‌بندی','Packing')+'</span>'+packSeg+'</div>'+
     '<div class="kv2 lt tot2"><span>'+t('جمع (بدون مالیات)','Subtotal (before VAT)')+'</span><b id="gtot">'+money(myPrice(p)*GD.q)+'</b></div>'+
     '<div class="gain2"><span class="wi y">'+ic('star')+'</span><span id="gpt">'+t('این سفارش <b>'+nf(pt,0)+' امتیاز</b> باشگاه برایتان دارد.','This order earns you <b>'+nf(pt,0)+' Club points</b>.')+'</span></div>'+
     '<div class="buy2"><button class="btn btn-y" data-act="add" data-id="'+p.id+'"><span>'+t('افزودن به سبد','Add to cart')+'</span>'+ARR+'</button><a class="btn btn-o" href="#/quotes?new=1&g='+p.id+'"><span>'+t('قیمت حجم بالا','Volume quote')+'</span>'+ARR+'</a></div>'+
   '</section>'+
   '<section class="w gd-spec">'+wh(t('مشخصات فنی','Specifications'))+spec+'</section>'+
   '<section class="w gd-docs">'+wh(t('مدارک','Documents'))+
     '<div class="docs2"><a href="'+p.page+'" target="_blank" rel="noopener"><span class="oi">'+ic('doc')+'</span><span><b>'+t('برگه فنی (TDS)','Data sheet (TDS)')+'</b><small>PDF</small></span>'+ic('dl')+'</a>'+
     '<button data-act="toast" data-m="msds"><span class="oi">'+ic('doc')+'</span><span><b>'+t('برگه ایمنی (MSDS)','Safety sheet (MSDS)')+'</b><small>PDF</small></span>'+ic('dl')+'</button>'+
     '<button data-act="toast" data-m="coa"><span class="oi">'+ic('check')+'</span><span><b>'+t('گواهی آنالیز آخرین بچ','Latest batch COA')+'</b><small>PDF</small></span>'+ic('dl')+'</button></div></section>'+
  '</div>'+
  '<div class="wh out" style="margin-top:8px"><h3>'+t('گریدهای مرتبط','Related grades')+'</h3><a href="#/grades" class="wl">'+t('همه','All')+ARR+'</a></div><div class="picks gg">'+more.map(pcard).join('')+'</div>'+
  '</div>';
};
function ocard2(o){
  var p=byId(o.lines[0].id),q=o.lines.reduce(function(a,l){return a+l.q},0);
  var seg='';for(var i=0;i<6;i++)seg+='<i class="'+(i<o.st||o.st===5?'on':i===o.st?'now':'')+'"></i>';
  return '<a class="w oc2'+(o.st===4?' live':'')+'" href="#/order/'+o.id+'"><div class="oc2-h"><b class="ltr">#'+o.id+'</b>'+chip(o.st)+'</div>'+
    '<div class="oc2-b"><div><small>'+t('مقصد','Deliver to')+'</small><b>'+tx(city(o.city))+'</b></div>'+
    '<div><small>'+(o.st===5?t('تحویل','Delivered'):t('رسیدن','ETA'))+'</small><b>'+dt(o.eta,true)+'</b></div>'+
    '<div><small>'+t('محموله','Load')+'</small><b>'+tons(q)+' · '+nf(o.lines.length)+t(' گرید',o.lines.length>1?' grades':' grade')+'</b></div></div>'+
    '<img class="oc2-i" src="assets/img/'+p.img+'" alt="">'+
    '<div class="oc2-s">'+seg+'</div></a>';
}
VIEWS.orders=function(){
  var f=route.q.f||'all';
  var open=S.orders.filter(function(o){return o.st<5}),done=S.orders.filter(function(o){return o.st===5});
  var list=f==='open'?open:f==='done'?done:S.orders;
  return '<div class="pg2"><div class="ph2"><h1>'+t('سفارش‌ها','Orders')+'</h1><a class="btn btn-y" href="#/grades"><span>'+t('سفارش جدید','New order')+'</span>'+ARR+'</a></div>'+
    '<div class="tbar2">'+tabs2([['all',t('همه','All'),S.orders.length,'#/orders?f=all'],['open',t('در جریان','In progress'),open.length,'#/orders?f=open'],['done',t('تحویل‌شده','Delivered'),done.length,'#/orders?f=done']],f)+'</div>'+
    (list.length?'<div class="ogrid">'+list.map(ocard2).join('')+'</div>':'<section class="w empty2"><p class="mut">'+t('سفارشی اینجا نیست.','Nothing here yet.')+'</p></section>')+'</div>';
};
VIEWS.order=function(){
  var o=S.orders.filter(function(x){return x.id===route.arg})[0];if(!o)return VIEWS.orders();
  var c=quote(o.lines,{city:o.city,pay:o.pay});
  var times=[o.at,o.at+.2*DAY,o.at+1*DAY,o.at+2.2*DAY,o.at+3*DAY,o.eta];
  var notes=[['از طریق پلی‌بای','Via PolyBuy'],['پیش‌فاکتور صادر شد','Proforma issued'],['خط ۲، کارخانه ارس','Line 2, Aras plant'],['گواهی آنالیز آپلود شد','COA uploaded'],[o.truck?'پلاک '+o.truck:'کامیون رزرو شد',o.truck?'Truck '+o.truck:'Truck booked'],['','']];
  var stg=STAGES.map(function(s,i){var cls=i<o.st||o.st===5?'on':i===o.st?'now':'off';
    return '<div class="sg '+cls+'"><span class="sq2">'+(cls==='on'?ic('check'):'')+'</span><b>'+t(s[0],s[1])+'</b><small>'+(cls==='off'?(i===5?t('پیش‌بینی ','Expected ')+dt(o.eta):t('در انتظار','Waiting')):dt(times[i]))+'</small>'+(cls!=='off'&&notes[i][0]?'<small class="nt">'+t(notes[i][0],notes[i][1])+'</small>':'')+'</div>'}).join('');
  var lines=o.lines.map(function(l){var p=byId(l.id);return '<div class="orow"><img class="oi" src="assets/img/'+p.img+'" alt=""><span class="ot"><b class="code">'+p.code+'</b><small>'+tons(l.q)+' · '+packText(p,l.q,l.pk)+'</small></span><b>'+money(myPrice(p)*l.q)+'</b></div>'}).join('');
  var docs=[['proforma','پیش‌فاکتور','Proforma invoice',0],['coa','گواهی آنالیز (COA)','Certificate of analysis',3],['waybill','بارنامه','Waybill',4],['invoice','فاکتور رسمی','Tax invoice',5]];
  var pay={cash:t('نقدی','Cash'),cheque30:t('چک ۳۰ روزه','30-day cheque'),cheque60:t('چک ۶۰ روزه','60-day cheque')}[o.pay];
  AFTER.push(homeFx);
  return '<div class="pg2 od"><a class="wl back" href="#/orders">'+ARR+t('همه سفارش‌ها','All orders')+'</a>'+
   '<div class="ph2"><div><span class="mut">'+dt(o.at,true)+' · '+tx(city(o.city))+'</span><h1 class="ltr">#'+o.id+' '+chip(o.st)+'</h1></div>'+
    '<div class="ph2-a"><button class="btn btn-y" data-act="reorder" data-oid="'+o.id+'"><span>'+t('سفارش دوباره','Reorder')+'</span>'+ARR+'</button><a class="btn btn-o" href="https://wa.me/989144605066" target="_blank" rel="noopener"><span>'+t('پیام به مدیر حساب','Message account manager')+'</span>'+ARR+'</a></div></div>'+
   '<div class="od-g"><div class="od-c">'+trackWidget(o)+
    '<section class="w od-docs">'+wh(t('مدارک','Documents'))+'<div class="docs2">'+docs.map(function(d){var ok=o.st>=d[3];return '<button '+(ok?'data-act="toast" data-m="doc"':'class="off" disabled')+'><span class="oi">'+ic(ok?'doc':'clock')+'</span><span><b>'+t(d[1],d[2])+'</b><small>'+(ok?'PDF':t('بعداً','Later'))+'</small></span>'+(ok?ic('dl'):'')+'</button>'}).join('')+'</div></section>'+
   '</div><div class="od-c">'+
    '<section class="w od-stg">'+wh(t('پیگیری سفارش','Order tracking'))+'<div class="stg">'+stg+'</div>'+
      (o.st===4?'<div class="drv"><span class="wi y">'+ic('truck')+'</span><span><b>'+t('راننده: آقای نوروزی','Driver: Mr Nowruzi')+'</b><small>'+t('رسیدن حدود فردا ساعت ۱۰ صبح','Arriving around 10:00 tomorrow')+'</small></span><button class="sq k" data-act="toast" data-m="call" aria-label="'+t('تماس','Call')+'"><svg viewBox="0 0 20 20" class="ic"><path d="M6 2.5 8 6 6.5 7.5a9 9 0 0 0 6 6L14 12l3.5 2v2.5A1.5 1.5 0 0 1 16 18 14 14 0 0 1 2 4a1.5 1.5 0 0 1 1.5-1.5z"/></svg></button></div>':'')+
      '<div class="od-kv"><div><small>'+t('تاریخ سفارش','Order date')+'</small><b>'+dt(o.at,true)+'</b></div><div><small>'+(o.st===5?t('تحویل','Delivered'):t('رسیدن','Delivery'))+'</small><b>'+dt(o.eta,true)+'</b></div><div><small>'+t('حمل','Carrier')+'</small><b>'+t('ناوگان پلیکم','Polychem fleet')+'</b></div><div><small>'+t('مقصد','Address')+'</small><b>'+tx(city(o.city))+'</b></div></div>'+
    '</section>'+
    '<section class="w od-items">'+wh(t('خلاصه سفارش','Order summary'))+lines+
      '<div class="sumbox"><div class="kv2 lt"><span>'+t('کرایه حمل','Freight')+'</span><b>'+(c.fr?money(c.fr):t('رایگان','Free'))+'</b></div><div class="kv2 lt"><span>'+t('مالیات','VAT')+'</span><b>'+money(c.vat)+'</b></div><div class="kv2 lt"><span>'+t('پرداخت','Payment')+'</span><b>'+pay+'</b></div><div class="kv2 lt big"><span>'+t('مبلغ کل','Total')+'</span><b>'+money(c.total)+'</b></div></div>'+
      '<div class="gain2"><span class="wi y">'+ic('star')+'</span><span>'+t('<b>'+nf(o.pts,0)+' امتیاز</b>'+(o.st<5?' بعد از تحویل':' به حساب‌تان نشست'),'<b>'+nf(o.pts,0)+' points</b>'+(o.st<5?' on delivery':' added to your balance'))+'</span></div>'+
    '</section>'+
   '</div></div></div>';
};
var RWI={kit:'box',lab:'flask',color:'palette',prio:'clock',freight:'truck',terms:'doc',disc:'star',eng:'user'};
VIEWS.club=function(){
  var tr=TIER(),nt=nextTier(S.ytd),nr=nextReward(),pct=nr?Math.min(1,S.points/nr.cost):1;
  var ready=REWARDS.filter(function(r){return r.cost<=S.points}).length;
  var rw=REWARDS.map(function(r,i){var ok=S.points>=r.cost;return '<div class="w rw2'+(ok?' ok':'')+'" style="--d:'+i+'"><div class="rw2-h"><span class="wi'+(ok?' y':'')+'">'+ic(RWI[r.id]||'gift')+'</span><span class="cost">'+nf(r.cost)+' ★</span></div>'+
    '<h4>'+t(r.fa,r.en)+'</h4><p>'+t(r.dfa,r.den)+'</p><div class="tb"><i data-w="'+Math.min(100,S.points/r.cost*100).toFixed(0)+'%"></i></div>'+
    (ok?'<button class="btn btn-y btn-sm btn-w" data-act="redeem" data-id="'+r.id+'"><span>'+t('دریافت','Redeem')+'</span>'+ARR+'</button>':'<span class="lockd2">'+ic('lock')+t(nf(r.cost-S.points,0)+' امتیاز دیگر',nf(r.cost-S.points,0)+' more points')+'</span>')+'</div>'}).join('');
  var cps=S.coupons.filter(function(c){return !c.used}).map(function(c){var r=REWARDS.filter(function(x){return x.id===c.id})[0];return '<div class="orow"><span class="oi">'+ic('gift')+'</span><span class="ot"><b>'+t(r.fa,r.en)+'</b><small>'+t('روی سفارش بعدی خودکار اعمال می‌شود','Applied to your next order automatically')+'</small></span><span class="chip go ltr">'+c.code+'</span></div>'}).join('');
  var ladder=TIERS.map(function(x){return '<div class="rg2'+(x===tr?' me':'')+'"><span class="tier t-'+x.k+'">'+tx(x)+'</span><small>'+(x.min?t('از '+nf(x.min)+' تن در سال','From '+x.min+' t / year'):t('همه مشتریان','Every client'))+'</small><ul>'+x.perks.map(function(p){return '<li>'+t(p[0],p[1])+'</li>'}).join('')+'</ul>'+(x===tr?'<span class="you">'+t('سطح شما','You are here')+'</span>':'')+'</div>'}).join('');
  return '<div class="pg2 club2"><div class="ph2"><h1>'+t('باشگاه پلی‌بای','PolyBuy Club')+'</h1>'+(ready?'<span class="ready"><i></i>'+t(nf(ready)+' جایزه آماده دریافت',ready+' rewards ready to claim')+'</span>':'')+'</div>'+
  '<div class="cl-g">'+
   '<section class="mc2 t-'+tr.k+'">'+LINES()+'<div class="mc2-r"><img src="assets/img/logo-white-s.png" alt="Polychem"><span class="tag-g">'+t('عضو از ۱۴۰۱','Member since 2022')+'</span></div>'+
     '<div><small>'+t('سطح','Tier')+'</small><div class="mc2-t">'+tx(tr)+'</div></div>'+
     '<div class="mc2-r b"><span><small>'+t('صنایع بسته‌بندی صبا','Saba Packaging Ind.')+'</small><b class="ltr">PB 0412 7781</b></span><span><small>'+t('امتیاز','Points')+'</small><b data-count="'+S.points+'">0</b></span></div></section>'+
   '<section class="w w-club cl-ring">'+wh(t('جایزه بعدی','Next reward'))+
     '<div class="club-b"><div class="ring"><svg viewBox="0 0 120 120"><defs><linearGradient id="rg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE77A"/><stop offset=".55" stop-color="#FFCB05"/><stop offset="1" stop-color="#F28C0C"/></linearGradient></defs><circle cx="60" cy="60" r="50" class="bg"/><circle cx="60" cy="60" r="50" class="fg" style="--p:'+pct.toFixed(3)+'"/></svg><div class="rc"><b>'+nf(Math.round(pct*100))+t('٪','%')+'</b><small>'+(nr?t(nr.fa,nr.en).split(/[,،]/)[0]:'')+'</small></div></div>'+
     '<div class="club-t"><p><b>'+(nr?nf(nr.cost-S.points,0):0)+'</b> '+t('امتیاز مانده','points to go')+'</p><p class="mut">'+(nr?t('تقریباً یک سفارش '+nf(Math.ceil((nr.cost-S.points)/21.8/tr.mult))+' تنی فیلر.','About one '+Math.ceil((nr.cost-S.points)/21.8/tr.mult)+' t filler order.'):'')+'</p></div></div>'+
     (nt?'<div class="tbar"><div class="tb-l"><span>'+tx(tr)+' · '+tons(S.ytd)+'</span><span>'+tx(nt)+' · '+tons(nt.min)+'</span></div><div class="tb"><i data-w="'+(S.ytd/nt.min*100).toFixed(0)+'%"></i></div><small class="mut">'+t(nf(nt.min-S.ytd)+' تن دیگر تا '+nt.fa+' و ۳٪ تخفیف دائمی.',(nt.min-S.ytd)+' t more to '+nt.en+' and a permanent 3% off.')+'</small></div>':'')+
   '</section>'+
   '<div class="earn2">'+[['1 ★ / 1M',t('هر ۱ میلیون تومان خرید، ۱ امتیاز.','1 point per 1M Toman you order.')],['+20%',t('پرداخت نقدی یا زودتر، ۲۰٪ امتیاز بیشتر.','Pay cash or early, earn 20% more.')],['+500 ★',t('یک کارخانه معرفی کنید، ۵۰۰ امتیاز بگیرید.','Refer a plant, earn 500 points.')]].map(function(e){return '<section class="w"><b class="ltr">'+e[0]+'</b><p>'+e[1]+'</p></section>'}).join('')+'</div>'+
  '</div>'+
  (cps?'<section class="w" style="margin-top:16px">'+wh(t('جایزه‌های فعال شما','Your active rewards'))+cps+'</section>':'')+
  '<div class="wh out"><h3>'+t('جایزه‌ها','Rewards')+'</h3><span class="mut">'+t('موجودی: ','Balance: ')+'<b style="color:var(--ink)">'+nf(S.points,0)+' ★</b></span></div><div class="rwg">'+rw+'</div>'+
  '<div class="cl-g2"><section class="w chal2">'+wh(t('چالش‌های این فصل','This season’s challenges'))+
     [[t('۳ ماه پشت سر هم سفارش','Order 3 months in a row'),2,3,250],[t('یک گرید تازه امتحان کنید','Try a grade you haven’t bought'),0,1,150],[t('یک کامیون پر (۲۴ تن)','One full truck (24 t)'),1,2,300]].map(function(c){var s='';for(var i=0;i<c[2];i++)s+='<i class="'+(i<c[1]?'on':'')+'"></i>';return '<div class="orow"><span class="ot"><b>'+c[0]+'</b><small>'+t(nf(c[1])+' از '+nf(c[2])+' · جایزه '+nf(c[3])+' امتیاز',c[1]+' of '+c[2]+' · '+c[3]+' points')+'</small></span><span class="seg4 sm">'+s+'</span></div>'}).join('')+'</section>'+
   '<section class="w hist2">'+wh(t('تاریخچه امتیاز','Points history'))+S.hist.map(function(h){return '<div class="orow"><span class="oi">'+ic(h.p>0?'up':'gift')+'</span><span class="ot"><b>'+t(h.fa,h.en)+'</b><small>'+dt(h.at)+'</small></span><b class="'+(h.p>0?'pp':'mm')+'">'+(h.p>0?'+':'−')+nf(Math.abs(h.p),0)+'</b></div>'}).join('')+'</section></div>'+
  '<div class="wh out"><h3>'+t('سطح‌ها','Tiers')+'</h3><span class="mut">'+t('بر اساس خرید ۱۲ ماه اخیر','Based on your last 12 months')+'</span></div><div class="lad2">'+ladder+'</div>'+
  '</div>';
};
render();
AFTER.push(estimate);
var _r=render;render=function(){_r();if(route.name==='apply')estimate()};
estimate();
})();
