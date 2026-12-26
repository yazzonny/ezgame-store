pageLang();
'use strict';
/* ---------- أدوات ---------- */
const $=i=>document.getElementById(i), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{v=parseFloat(v);return isFinite(v)?Math.max(0,Math.round(v*100)/100):0};
const int=v=>Math.max(0,parseInt(v)||0);
const put=(el,html)=>{if(el._h!==html){el._h=html;el.innerHTML=html}};
const rid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const when=t=>new Date(t).toLocaleString(EN?'en-GB':'ar-u-nu-latn-ca-gregory',{dateStyle:'medium',timeStyle:'short'});
const IC={
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',list:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',grid:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8a2 2 0 0 0 2-1.5L21.500 8H6"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',
film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',pause:'<path d="M8 5v14M16 5v14"/>',resume:'<path d="m7 4 13 8-13 8z"/>',box:'<path d="m21 8-9-5-9 5v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',tag:'<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><path d="M8 8h.01"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H2"/>',gear:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
edit:'<path d="M4 20h4L20 8l-4-4L4 16z"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4V4h11v1"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
coin:'<circle cx="12" cy="12" r="9.500"/><circle cx="12" cy="12" r="6.500"/><path d="m12.800 8-3 4.500h4.400l-3 3.500"/>',chest:'<path d="M3 11V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2M3 11h18v8H3zM7 5v14M17 5v14"/><rect x="10" y="9.500" width="4" height="4.500" rx="1"/>',shirt:'<path d="M8 3 2.500 6.500 5 11l2-1v11h10V10l2 1 2.500-4.500L16 3a4 4 0 0 1-8 0z"/>',crown:'<path d="m3 7 4.500 4L12 4l4.500 7L21 7l-2 12H5z"/>',pad:'<path d="M7 10v4M5 12h4M15 13h.01M18 11h.01"/><path d="M17 6H7a5 5 0 0 0-5 5l-.5 5a2.600 2.600 0 0 0 4.800 1.600L8 15h8l1.700 2.600a2.600 2.600 0 0 0 4.800-1.600L22 11a5 5 0 0 0-5-5z"/>',card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="m12 21-4-12 3-6M12 21l4-12-3-6M2 9h20"/>',star:'<path d="m12 2 3.100 6.300 6.900 1-5 4.900 1.200 6.800L12 17.800 5.800 21 7 14.200l-5-4.900 6.900-1z"/>',play:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3z"/>',key:'<circle cx="7.500" cy="15.500" r="5"/><path d="M11 12 21 2M16 7l3 3 3-3-3-3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9M12 8S11 3 8 3a2.500 2.500 0 0 0 0 5zM12 8s1-5 4-5a2.500 2.500 0 0 1 0 5z"/>',bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>'};
const ART={coin:T('عملة'),chest:T('صندوق'),shirt:T('مظهر'),crown:T('تاج'),pad:T('يد تحكم'),card:T('بطاقة'),gem:T('جوهرة'),star:T('نجمة'),play:T('بث'),key:T('مفتاح'),gift:T('هدية'),bolt:T('شحن'),dallah:T('دلة')};
const obj=n=>`<img class="obj" src="3d/${ART[n]?n:n==='grid'?'pad':'gift'}.webp" alt="" width="640" height="640" loading="lazy">`;
if(EN)[IC.left,IC.right]=[IC.right,IC.left];
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[n]||IC.gift}</svg>`;
$$('[data-ic]').forEach(e=>e.innerHTML=ic(e.dataset.ic));
const COL=[['#0f72dc','#0a4ba6'],['#0a8fc4','#075f91'],['#5a49d6','#3a2ba0'],['#c22f63','#851c43'],['#0e8a66','#086048'],['#c4620f','#8b4207'],['#5d7290','#3e4f69']];
const ST={pending:T('بانتظار الدفع'),paid:T('مدفوع'),done:T('تم التسليم'),cancel:T('ملغي')};
const PLAT=['كل المنصات','بلايستيشن','إكس بوكس','نينتندو سويتش','كمبيوتر','جوال'];
const VIA={code:T('كود رقمي'),gift:T('هدية داخل اللعبة')},NEED='اسم حسابك في Epic';
const viaOf=p=>VIA[p.via]||(p.needs?T('شحن مباشر'):VIA.code);
const cnt=n=>`${n} ${!EN&&(n<3||n>10)||n===1?T('منتج'):T('منتجات')}`;
const inside=p=>String(loc(p,'items')||'').split('\n').map(x=>x.trim()).filter(Boolean);
const REG=['عالمي','السعودية','الإمارات','الكويت','أمريكا','بريطانيا','أوروبا','تركيا'];

/* ---------- الحالة ---------- */
let db,user,assets,uid,isAdmin=null,loaded=false;
let products=[],orders=[],ful={},mine=[],myFul={};
let cfg={cur:'ر.س',contact:'',epic:'',pays:[]};
let cats=[{id:'vbucks',name:'فيبوكس',icon:'coin'},{id:'packs',name:'حزم',icon:'chest'}];
let view='store',pid='',cat='',sel={opt:0,n:1,need:''},tab='products',picked=new Set(),draft=null,draftWas='',ordKey=null,shownAll=60;
let cart=[];
try{const c=JSON.parse(localStorage.getItem('ez-cart')||'[]');cart=Array.isArray(c)?c:Object.entries(c).map(([pid,n])=>({pid,opt:'',n,need:''}))}catch{}
const keep=()=>{try{localStorage.setItem('ez-cart',JSON.stringify(cart))}catch{}};

const money=n=>`<bdi>${esc((+n||0).toLocaleString('en-US',{maximumFractionDigits:2}))} ${esc(tr(cfg.cur))}</bdi>`;
const catOf=id=>cats.find(c=>c.id===id)||{id:'',name:T('غير مصنف'),icon:'box'};
const optsOf=p=>p.options?.length?p.options:[{label:'',price:p.price,old:p.old}];
const base=p=>optsOf(p).reduce((a,b)=>+b.price<+a.price?b:a);
const offOf=o=>+o.old>+o.price?Math.round(100-o.price/o.old*100):0;
const topOff=p=>Math.max(...optsOf(p).map(offOf));
const live=()=>products.filter(p=>p.active!==false);

let undo=null,tt;
function toast(t,fn){const e=$('toast');e.textContent=t;undo=fn||null;if(fn){const b=document.createElement('button');b.textContent=T('تراجع');b.dataset.act='undo';e.append(b)}
  try{e.hidePopover()}catch{}try{e.showPopover()}catch{}e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>{e.classList.remove('show');try{e.hidePopover()}catch{}},fn?7000:3200)}
const why=e=>console.error(e);
async function save(fn,ok,un){try{await fn();if(ok)toast(ok,un);return true}catch(e){why(e);toast(T('لم يُحفظ التغيير. تحقق من الاتصال وصلاحيتك ثم أعد المحاولة.'));return false}}

/* ---------- عناصر مشتركة ---------- */
function art(p,label,big){const c=COL[p.color|0]||COL[0];return `<div class="art${p.img?' pic':''}${big&&!p.img?' big" data-m="'+(ART[p.icon]?p.icon:'gift'):''}" style="--a:${c[0]};--b:${c[1]}">${p.img?`<img src="${esc(p._url||blob(p.img))}" alt="" loading="lazy">`:obj(p.icon)+(label?`<b>${esc(label).replace('V-Bucks','<span class="nb">V-Bucks</span>')}</b>`:'')}</div>`}
const face=p=>p.options?.length?tr(p.options[0].label):(p.name.match(/\d[\d.,]*\s?\$|\$\s?\d+|\d{3,}/)||[loc(catOf(p.cat),'name')])[0];
function card(p){const b=base(p),off=topOff(p),many=p.options?.length>1,out=!int(p.stock);
  return `<article class="card${out?' gone':''}">${off?`<em class="off">${T('خصم')} ${off}%</em>`:''}${art(p,face(p))}<div class="in"><h3><a href="#p-${esc(p.id)}">${esc(loc(p,'name'))}</a></h3><div class="meta"><span>${esc(tr(p.platform||p.region)||loc(catOf(p.cat),'name'))}</span>${inside(p).length?`<span>${inside(p).length} ${T('عناصر')}</span>`:''}${out?`<span>${T('نفدت الكمية')}</span>`:''}</div>
  <div class="buy"><div class="price">${many?`<small>${T('من')} </small>`:''}${money(b.price)}${!many&&offOf(b)?`<s>${money(b.old)}</s>`:''}</div>${out?'':many||p.needs?`<a class="btn ghost" href="#p-${esc(p.id)}">${T('اختر')}</a>`:`<button class="btn" data-act="add" data-id="${esc(p.id)}">${T('أضف')}</button>`}</div></div></article>`}

const itemName=i=>{const p=EN&&products.find(p=>p.id===i.pid);return p?loc(p,'name'):tr(i.name)};
/* ---------- المتجر ---------- */
function drawStore(){
  const L=live();
  put($('cats'),`<a href="#products" class="${cat?'':'on'}">${obj('grid')}<span><b>${T('الكل')}</b><small>${cnt(L.length)}</small></span></a>`+cats.filter(c=>L.some(p=>p.cat===c.id)).map(c=>`<a href="#cat-${esc(c.id)}" class="${cat===c.id?'on':''}">${obj(c.icon)}<span><b>${esc(loc(c,'name'))}</b><small>${cnt(L.filter(p=>p.cat===c.id).length)}</small></span></a>`).join(''));
  $('cats').hidden=document.querySelector('.filters').hidden=loaded&&!L.length;
  put($('footCats'),cats.filter(c=>L.some(p=>p.cat===c.id)).map(c=>`<a href="#cat-${esc(c.id)}">${esc(loc(c,'name'))}</a>`).join(''));
  $('footC').textContent=cfg.contact?`${T('للتواصل:')} `+cfg.contact:'';
  const regs=[...new Set(L.map(p=>p.platform).filter(Boolean))],fr=$('fReg').value;
  put($('fReg'),`<option value="">${T('كل الأجهزة')}</option>`+regs.map(r=>`<option value="${esc(r)}">${esc(tr(r))}</option>`).join(''));if(regs.includes(fr))$('fReg').value=fr;
  const q=$('q').value.trim().toLowerCase(),reg=$('fReg').value,only=$('fStock').checked,so=$('fSort').value;
  const deals=L.filter(p=>topOff(p)&&int(p.stock)).sort((a,b)=>topOff(b)-topOff(a));
  $('offers').hidden=deals.length<2||!!(q||cat||reg||only);$('hero').hidden=!!q;$('cats').style.marginTop=q?'20px':'';
  put($('rail'),deals.map(card).join(''));$('arr').hidden=$('rail').scrollWidth<=$('rail').clientWidth+4;
  let R=L.filter(p=>(!cat||p.cat===cat)&&(!reg||p.platform===reg||p.platform===PLAT[0])&&(!only||int(p.stock))&&(!q||[p.name,p.desc,p.items,p.region,p.platform,catOf(p.cat).name,p.name_en,p.desc_en,p.items_en,catOf(p.cat).name_en,EN?tr(p.name):'',...(p.options||[]).flatMap(o=>[o.label,tr(o.label)])].join(' ').toLowerCase().includes(q)));
  R.sort({new:(a,b)=>(b.at||0)-(a.at||0),low:(a,b)=>base(a).price-base(b).price,high:(a,b)=>base(b).price-base(a).price,off:(a,b)=>topOff(b)-topOff(a)}[so]);
  $('gridT').textContent=q?`${T('نتائج')} «${$('q').value.trim()}»`:cat?loc(catOf(cat),'name'):T('كل المنتجات');$('gridN').textContent=loaded&&L.length?`${cnt(R.length)}`:'';
  $('fClear').hidden=!(q||cat||reg||only);
  put($('grid'),!loaded?'<div class="sk"></div>'.repeat(4):R.length?R.map(card).join(''):products.length?`<div class="blank"><h3>${T('لا يوجد منتج بهذه المواصفات')}</h3><p>${T('جرّب كلمة أقصر أو امسح الفلاتر.')}</p><button class="btn" data-act="clear">${T('مسح الفلاتر')}</button></div>`:`<div class="blank"><h3>${T('المتجر فارغ حاليًا')}</h3><p>${isAdmin?T('أضف أول منتج من لوحة التحكم.'):T('ستظهر المنتجات هنا عند إضافتها.')}</p>${isAdmin?`<a class="btn" href="#admin">${T('فتح لوحة التحكم')}</a>`:''}</div>`);
}
function drawProduct(){
  const p=products.find(x=>x.id===pid&&(x.active!==false||isAdmin)),el=$('v-product');
  if(!p){put(el,loaded?`<div class="blank"><h3>${T('هذا المنتج غير متوفر')}</h3><p>${T('قد يكون حُذف أو أُخفي.')}</p><a class="btn" href="#store">${T('العودة للمتجر')}</a></div>`:'<div class="sk"></div>');return}
  const os=optsOf(p);if(sel.opt>=os.length)sel.opt=0;const o=os[sel.opt],st=int(p.stock);sel.n=Math.max(1,Math.min(sel.n,st||1));
  const rel=live().filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
  const had=document.activeElement?.id==='need';
  put(el,`<a class="crumb" href="#${p.cat&&catOf(p.cat).id?'cat-'+esc(p.cat):'store'}">${ic('right')}${esc(loc(catOf(p.cat),'name'))}</a>
  <div class="prod${st?'':' gone'}">${art(p,tr(o.label)||face(p),true)}<div><h1>${esc(loc(p,'name'))}</h1>
  <div class="price">${money(o.price)}${offOf(o)?`<s>${money(o.old)}</s><small>${T('خصم')} ${offOf(o)}%</small>`:''}</div>
  <dl class="facts"><div><dt>${T('المنصة')}</dt><dd>${esc(tr(p.platform)||T('غير محددة'))}</dd></div><div><dt>${T('المنطقة')}</dt><dd>${esc(tr(p.region)||T('غير محددة'))}</dd></div><div><dt>${T('التسليم')}</dt><dd>${esc(viaOf(p))}</dd></div><div><dt>${T('التوفر')}</dt><dd>${st?(st<=5?`${T('باقي')} ${st}`:T('متوفر')):T('نفدت الكمية')}</dd></div></dl>
  ${inside(p).length?`<span class="lab">${T('داخل الحزمة')}</span><ul class="inside">${inside(p).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
  ${p.options?.length?`<span class="lab">${T('اختر الكمية')}</span><div class="opts">${os.map((x,i)=>`<button class="${i===sel.opt?'on':''}" aria-pressed="${i===sel.opt}" data-act="opt" data-i="${i}"><b>${esc(tr(x.label))}</b><span>${money(x.price)}</span></button>`).join('')}</div>`:''}
  ${p.needs?`<label class="f">${esc(loc(p,'needs'))}<input id="need" maxlength="80" value="${esc(sel.need)}" autocomplete="off"><span class="err" id="needE" role="alert"></span></label>`:''}
  <div class="pay">${st?`<div class="qty"><button data-act="n" data-d="1" aria-label="${T('زيادة الكمية')}">+</button><span>${sel.n}</span><button data-act="n" data-d="-1" aria-label="${T('تقليل الكمية')}">−</button></div><button class="btn" data-act="buy">${T('أضف إلى السلة')}</button>`:`<button class="btn" disabled>${T('نفدت الكمية')}</button>`}</div>
  ${p.via==='gift'?`<div class="hint">${T('قبل الطلب أضف حساب المتجر')}${cfg.epic?` <b><bdi>${esc(cfg.epic)}</bdi></b>`:''} ${T('صديقًا في Epic. الهدية لا تُرسل إلا بعد مرور يومين على الصداقة.')}</div>`:''}${p.desc?`<div class="txt"><h2>${T('عن المنتج')}</h2>${esc(loc(p,'desc'))}</div>`:''}${p.how?`<div class="txt"><h2>${T('طريقة الاستخدام')}</h2>${esc(loc(p,'how'))}</div>`:''}</div></div>
  ${rel.length?`<div class="sec-h"><h2>${T('من نفس القسم')}</h2></div><div class="grid">${rel.map(card).join('')}</div>`:''}`);
  live3(false);
  if(had){const n=$('need');if(n&&document.activeElement!==n){n.focus();n.setSelectionRange(99,99)}}
}

/* ---------- البنرات ---------- */
const S3=['riyadh','diriyah','hegra'],is3=b=>b.bg==='fx'&&S3.includes(b.fx);
const FX={riyadh:T('الرياض ثلاثي الأبعاد'),diriyah:T('الدرعية ثلاثي الأبعاد'),hegra:T('الحِجر ثلاثي الأبعاد'),stripes:T('خطوط ثابتة'),beams:T('خطوط متحركة'),rise:T('مكعبات صاعدة'),floor:T('أرضية متحركة'),rays:T('أشعة تدور')};
const DEF=[{id:'d',bg:'fx',fx:'riyadh',title:'فيبوكس وحزم فورتنايت',text:'اختر كمية الفيبوكس أو الحزمة التي تريدها، أرسل طلبك، وتابع التسليم من صفحة طلباتك بعد تأكيد الدفع.',btn:'تصفح المنتجات',link:'products',logo:true,active:true},
 {id:'d2',bg:'fx',fx:'diriyah',title:'اختر كمية الفيبوكس المناسبة لك',text:'تسترد الكود بنفسك، ولا نطلب كلمة مرور حسابك.',btn:'بطاقات الفيبوكس',link:'cat-vbucks',logo:false,active:true},
 {id:'d3',bg:'fx',fx:'hegra',title:'اعرف محتويات الحزمة قبل أن تطلبها',text:'',btn:'شاهد الحزم',link:'cat-packs',logo:false,active:true}];
let banners=null,cur=0,held=false;const calm=matchMedia('(prefers-reduced-motion:reduce)');
const FB=!window.claude?.use&&!!window.EZ,blob=id=>FB?EZ.url(id):'/_blob/'+encodeURIComponent(id),goodLink=l=>/^[\w-]+$/.test(l||'')?l:'products';
function media(b,edit){if(b.bg==='video'&&b.asset)return `<video ${edit?'autoplay ':''}muted loop playsinline preload="${edit?'auto':'none'}" ${FB?`data-v="${esc(b.asset)}"`:`src="${esc(blob(b.asset))}"`} ${b.poster?`poster="${esc(blob(b.poster))}"`:''} tabindex="-1" aria-hidden="true"></video>`;
  if(b.bg==='image'&&b.asset)return `<img src="${esc(blob(b.asset))}" alt="">`;if(is3(b)){const n=b.fx+(b.logo&&b.fx==='riyadh'?'-logo':'');return `<div class="fx s3" data-s="${b.fx}" data-l="${b.logo?1:''}"><picture><source media="(max-aspect-ratio:1/1)" srcset="3d/${n}-m.webp"><img src="3d/${n}${EN?'-ltr':''}.webp" alt=""></picture></div>`}
  const f=FX[b.fx]?b.fx:'stripes';return `<div class="fx ${f}">${f==='rise'?'<i></i>'.repeat(14):'<i></i>'}</div>`}
const slide=(b,edit,bare)=>`<article class="slide${is3(b)?' on3':b.logo?' has-logo':''}"><div class="bg" style="--shade:${b.bg==='fx'?0:Math.min(90,int(b.shade??50))/100}">${bare?'':media(b,edit)}</div><div class="wrap"><div class="hero-t">${is3(b)&&b.logo&&b.fx!=='riyadh'?`<img class="minilogo" src="logo.webp" alt="${T('شعار')} EZGAME" width="866" height="497">`:''}${b.title?`<h2>${esc(loc(b,'title'))}</h2>`:''}${b.text?`<p>${esc(loc(b,'text'))}</p>`:''}${b.btn?`<a class="btn white" ${edit?'':`href="#${goodLink(b.link)}"`}>${esc(loc(b,'btn'))}</a>`:''}</div>${b.logo&&!is3(b)?`<img class="biglogo" src="logo.webp" alt="${T('شعار')} EZGAME" width="866" height="497">`:''}</div></article>`;
const MB=FB?EZ.maxFile/1048576:32;
const showing=()=>{const l=(banners||[]).filter(b=>b.active!==false);return l.length?l:DEF};
function drawHero(){const L=showing(),el=$('slides'),was=el._h;put(el,L.map(b=>slide(b)).join(''));if(was===el._h)return heroPlay();
  cur=0;el.scrollLeft=0;$('hctl').hidden=L.length<2&&L[0].bg==='fx'&&L[0].fx==='stripes';$$('[data-act=h-go]').forEach(b=>b.hidden=L.length<2);
  put($('dots'),L.length<2?'':L.map((b,i)=>`<button data-act="h-dot" data-i="${i}" aria-label="${T('البنر')} ${i+1} / ${L.length}"></button>`).join(''));heroPlay()}
const play=async v=>{try{if(v.dataset.v&&!v.src){const u=await EZ.load(v.dataset.v);if(!v.isConnected)return;v.src=u;if(!v.closest('#bPrev'))return heroPlay()}await v.play()}catch{}};
let p3;const load3=()=>p3||=new Promise(r=>(window.requestIdleCallback||setTimeout)(r,{timeout:1500})).then(()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='scene3d.js';s.onload=()=>ok(window.EZ3D);s.onerror=no;document.head.append(s)}));
/* المشهد الحي: البنر الظاهر في المتجر، أو مجسم المنتج في صفحته */
function live3(on){const thin=navigator.connection?.saveData,m=view==='product'&&document.querySelector('#v-product .art[data-m]'),h=view==='store'&&$$('#slides .slide')[cur]?.querySelector('.s3');
  if(m&&!thin)load3().then(E=>m.isConnected&&view==='product'&&!m.querySelector('canvas')&&E.model(m,m.dataset.m,calm.matches)).catch(why);
  else if(h&&on&&!thin)load3().then(E=>h.isConnected&&view==='store'&&!$('hero').classList.contains('held')&&E.scene(h,h.dataset.s,!!h.dataset.l)).catch(why);else window.EZ3D?.[h?'pause':'off']()}
let tick;function heroPlay(){const on=!held&&!calm.matches&&view==='store'&&!document.hidden&&!$('hero').hidden,thin=navigator.connection?.saveData;if(on&&$('hero').classList.contains('held'))resetTick();$('hero').classList.toggle('held',!on);
  $$('#slides .slide').forEach((x,i)=>{x.inert=i!==cur;const v=x.querySelector('video');if(v){v.muted=true;on&&i===cur&&!thin?play(v):v.pause()}});$$('#dots button').forEach((d,i)=>d.setAttribute('aria-current',i===cur));
  live3(on);$('hPause').innerHTML=ic(held?'resume':'pause');$('hPause').setAttribute('aria-label',held?T('تشغيل الحركة'):T('إيقاف الحركة'))}
function goSlide(i){const a=$$('#slides .slide');if(!a.length)return;i=(i+a.length)%a.length;$('slides').scrollTo({left:a[i].offsetLeft-a[0].offsetLeft,behavior:calm.matches?'instant':'smooth'});resetTick()}
function resetTick(){clearInterval(tick);tick=setInterval(()=>{const H=$('hero');if($$('#slides .slide').length>1&&!H.classList.contains('held')&&!H.matches(':hover')&&!H.contains(document.activeElement))goSlide(cur+1)},8000)}
let st0;$('slides').addEventListener('scroll',()=>{clearTimeout(st0);st0=setTimeout(()=>{const w=$('slides').clientWidth,n=w?Math.round(Math.abs($('slides').scrollLeft)/w):0;if(n!==cur){cur=n;heroPlay()}},90)},{passive:true});
addEventListener('resize',()=>{const a=$$('#slides .slide');if(a[cur])$('slides').scrollTo({left:a[cur].offsetLeft-a[0].offsetLeft,behavior:'instant'});});
$('slides').addEventListener('keydown',e=>{const d={ArrowLeft:1,ArrowRight:-1}[e.key];if(d){e.preventDefault();goSlide(cur+(EN?-d:d))}});$('slides').tabIndex=0;
document.addEventListener('visibilitychange',()=>heroPlay());calm.addEventListener?.('change',()=>heroPlay());resetTick();
/* لوحة البنرات */
let ban=null,banWas='',busy=false;
const saveBans=(l,msg,un)=>save(()=>db.doc('config/banners').set({list:l}),msg,un);
const list0=()=>banners||DEF.map(b=>({...b}));
function sweep(ids){setTimeout(async()=>{const used=new Set([...(banners||[]),ban||{}].flatMap(b=>[b.asset,b.poster]));for(const id of ids)if(id&&!used.has(id))try{await assets?.delete(id)}catch(e){why(e)}},9000)}
const linkName=l=>({products:T('كل المنتجات'),orders:T('طلباتي')})[l]||(l?.startsWith('cat-')?loc(catOf(l.slice(4)),'name'):loc(products.find(p=>'p-'+p.id===l)||{},'name'))||T('كل المنتجات');
function drawBans(){const L=list0();put($('nList'),L.length?`<div class="t">${L.map((b,i)=>`<div class="nr${b.active===false?' off0':''}"><div class="nthumb">${b.bg==='video'?(b.poster?`<img src="${esc(blob(b.poster))}" alt="">`:ic('film')):media(b)}</div><div><button class="nm" data-act="n-edit" data-i="${i}">${esc(loc(b,'title')||T('بنر بدون عنوان'))}</button><span class="dim">${{video:T('فيديو'),image:T('صورة')}[b.bg]||esc(FX[b.fx]||FX.stripes)}${b.btn?`${T('، الزر يفتح')} `+esc(linkName(b.link)):''}</span></div><input class="sw" type="checkbox" role="switch" data-ban="${i}" ${b.active!==false?'checked':''} aria-label="${T('عرض البنر')}"><div class="acts"><button class="x" data-act="n-mv" data-i="${i}" data-d="-1" ${i?'':'disabled'} aria-label="${T('تقديم')}">${ic('up')}</button><button class="x" data-act="n-mv" data-i="${i}" data-d="1" ${i<L.length-1?'':'disabled'} aria-label="${T('تأخير')}">${ic('down')}</button><button class="x" data-act="n-edit" data-i="${i}" aria-label="${T('تعديل')}">${ic('edit')}</button><button class="x danger" data-act="n-del" data-i="${i}" aria-label="${T('حذف')}">${ic('trash')}</button></div></div>`).join('')}</div>`:`<div class="blank"><h3>${T('لا توجد بنرات')}</h3><p>${T('تظهر الواجهة الأساسية حتى تضيف بنرًا.')}</p><button class="btn" data-act="n-new">${T('إضافة بنر')}</button></div>`)}
function openBan(b){ban=b?{shade:50,...b}:{id:'',bg:'video',fx:'beams',asset:'',poster:'',shade:50,title:'',text:'',btn:'تصفح المنتجات',link:'products',logo:false,active:true};banWas=JSON.stringify(ban);showBan()}
function showBan(){const b=ban,links=[['products',T('كل المنتجات')],...cats.map(c=>['cat-'+c.id,`${T('قسم')} `+loc(c,'name')]),...products.map(p=>['p-'+p.id,loc(p,'name')]),['orders',T('طلباتي')]];$('dBan')._h='';
  put($('dBan'),`<div class="dh"><h2>${b.id?T('تعديل البنر'):T('إضافة بنر')}</h2><button class="x" data-act="n-x" aria-label="${T('إغلاق')}">${ic('x')}</button></div><form class="db form" id="banF" novalidate><div class="bprev hero" id="bPrev" aria-hidden="true"></div>
  <fieldset><legend>${T('الخلفية')}</legend><div class="seg">${[['video',T('فيديو')],['image',T('صورة')],['fx',T('حركة جاهزة')]].map(([k,v])=>`<button type="button" data-act="n-bg" data-k="${k}">${v}</button>`).join('')}</div><div id="bMedia"></div><span class="err" id="bErr" role="alert"></span></fieldset>
  <label>${T('العنوان')}<input id="b-title" maxlength="60" value="${esc(b.title)}"></label><label>${T('النص')} <small>${T('اختياري')}</small><textarea id="b-text" maxlength="200">${esc(b.text)}</textarea></label>
  <div class="two"><label>${T('نص الزر')}<input id="b-btn" maxlength="30" value="${esc(b.btn)}" placeholder="${T('اتركه فارغًا لإخفائه')}"></label><label>${T('الزر يفتح')}<select id="b-link">${links.map(([k,v])=>`<option value="${esc(k)}" ${k===b.link?'selected':''}>${esc(v)}</option>`).join('')}</select></label></div>
  <label class="check"><input type="checkbox" id="b-logo" ${b.logo?'checked':''}>${T('إظهار شعار EZGAME الكبير')}</label>
  <fieldset><legend>${T('النسخة الإنجليزية')}</legend><p class="dim">${T('تظهر لمن يختار الإنجليزية. إذا تركتها فارغة يظهر النص العربي.')}</p>${[['title',T('العنوان'),60],['text',T('النص'),200],['btn',T('نص الزر'),30]].map(([k,t,m])=>`<label>${t}<input id="b-${k}_en" dir="ltr" maxlength="${m}" value="${esc(b[k+'_en']||'')}"></label>`).join('')}</fieldset></form><div class="df"><div class="row"><button class="btn" id="bGo" data-act="n-save">${b.id?T('حفظ البنر'):T('إضافة البنر')}</button><button class="btn ghost" data-act="n-x">${T('إلغاء')}</button></div></div>`);
  drawBanMedia();if(!$('dBan').open)$('dBan').showModal()}
function drawBanMedia(){const b=ban;$$('.seg button').forEach(x=>x.classList.toggle('on',x.dataset.k===b.bg));$('bErr').textContent='';
  $('bMedia').innerHTML=b.bg==='fx'?`<div class="fxs">${Object.entries(FX).map(([k,v])=>`<button type="button" class="${b.fx===k?'on':''}" data-act="n-fx" data-k="${k}"><span class="nthumb">${media({bg:'fx',fx:k})}</span>${v}</button>`).join('')}</div>`:
  (assets?`<label class="drop" id="bDrop"><span id="bT">${b.asset?T('استبدال الملف'):b.bg==='video'?T('اختر فيديو من جهازك أو اسحبه هنا'):T('اختر صورة من جهازك أو اسحبها هنا')}</span><small class="dim">${b.bg==='video'?`MP4 ${T('أو WebM حتى')} ${MB} ${T('ميجابايت. الأفضل عرضي 1280×720 ومدته 10 إلى 20 ثانية. يعمل بدون صوت.')}`:`${T('الأفضل صورة عريضة')} 1920×800`}</small><input type="file" id="bFile" accept="${b.bg==='video'?'video/mp4,video/webm':'image/png,image/jpeg,image/webp,image/gif'}"></label>`:`<p class="dim">${T('رفع الملفات غير متاح الآن. استخدم حركة جاهزة.')}</p>`)+(b.asset?`<label>${T('تعتيم الخلفية')} <small>${T('لتبقى الكتابة واضحة')}</small><input id="b-shade" type="range" min="0" max="90" step="5" value="${int(b.shade)}"></label>`:'');banPrev()}
function banPrev(){const v=$('bPrev'),h=slide(ban,true);const m=media(ban,true);if(v._m===m&&v.firstChild){const t=document.createElement('div');t.innerHTML=slide(ban,true,true);const n=v.firstChild;n.className=t.firstChild.className;n.querySelector('.wrap').replaceWith(t.querySelector('.wrap'));n.querySelector('.bg').style.setProperty('--shade',ban.bg==='fx'?0:ban.shade/100)}else{v._m=m;v.innerHTML=h;const x=v.querySelector('video');if(x){x.muted=true;play(x)}}}
function frame(file){return new Promise((ok,no)=>{const v=document.createElement('video'),u=URL.createObjectURL(file),t=setTimeout(()=>end(no,Error('slow')),12000);let done=false;function end(f,x){if(done)return;done=true;clearTimeout(t);URL.revokeObjectURL(u);v.removeAttribute('src');f(x)}
  const grab=()=>{if(!v.videoWidth)return end(no,Error('novideo'));const k=Math.min(1,1280/v.videoWidth),c=document.createElement('canvas');c.width=v.videoWidth*k;c.height=v.videoHeight*k;c.getContext('2d').drawImage(v,0,0,c.width,c.height);c.toBlob(b=>end(ok,b),'image/webp',.8)};
  v.muted=true;v.playsInline=true;v.preload='auto';v.onerror=()=>end(no,Error('codec'));v.onloadeddata=()=>{v.onseeked=grab;v.currentTime=isFinite(v.duration)?Math.min(1,v.duration/2):.05};v.src=u;v.load()})}
async function banFile(f){if(!f||!ban||busy)return;const b=ban,vid=b.bg==='video',err=t=>{if(ban===b){drawBanMedia();$('bErr').textContent=t}};
  if(vid&&!['video/mp4','video/webm'].includes(f.type))return err(T('هذا النوع غير مدعوم. حوّل الفيديو إلى MP4 ثم ارفعه.'));if(!vid&&!/^image\/(png|jpeg|webp|gif)$/.test(f.type))return err(T('اختر صورة PNG أو JPG أو WebP أو GIF.'));
  if((vid||f.type==='image/gif')&&f.size>MB*1048576)return err(`${T('حجم الملف أكبر من')} ${MB} ${T('ميجابايت. قصّر الفيديو أو اضغطه.')}`);
  busy=true;$('bGo').disabled=true;$('bT').textContent=`${T('جارٍ رفع الملف')} (${(f.size/1048576).toFixed(1)} ${T('ميجابايت')})`;$('bErr').textContent='';const old=[b.asset,b.poster];
  try{let poster='',body=f;if(vid){const im=await frame(f);poster=im?(await assets.upload(im)).id:''}
    else if(f.type!=='image/gif'){const m=await createImageBitmap(f),k=Math.min(1,2000/m.width),c=document.createElement('canvas');c.width=m.width*k;c.height=m.height*k;c.getContext('2d').drawImage(m,0,0,c.width,c.height);body=await new Promise(z=>c.toBlob(z,'image/webp',.86))||f}
    const a=await assets.upload(body);Object.assign(b,{asset:a.id,poster});if(ban===b)drawBanMedia();else sweep([a.id,poster]);sweep(old)}
  catch(e){why(e);err(['codec','novideo','slow'].includes(e.message)?T('تعذر تشغيل هذا الفيديو في المتصفح. احفظه بصيغة MP4 (H.264) وجرّب من جديد.'):e.code==='quota_or_state'?T('مساحة الملفات ممتلئة. احذف بنرات أو صورًا قديمة.'):e.code==='unsupported_type'?e.message:T('تعذر رفع الملف. تحقق من الاتصال وجرّب مرة ثانية.'))}
  finally{busy=false;if($('bGo'))$('bGo').disabled=false}}
function closeBan(){if(busy)return toast(T('انتظر حتى يكتمل رفع الملف'));const b=ban,w=banWas;if(b&&JSON.stringify(b)!==w){toast(T('أُغلق البنر دون حفظ'),()=>{ban=b;banWas=w;showBan()});sweep([b.asset,b.poster])}ban=null;$('dBan').close();$('bPrev').innerHTML=''}
async function saveBan(){const b={...ban},was=JSON.parse(banWas);if(b.bg!=='fx'&&!b.asset)return $('bErr').textContent=b.bg==='video'?T('ارفع فيديو أو اختر حركة جاهزة'):T('ارفع صورة أو اختر حركة جاهزة');if(b.bg==='fx')b.asset=b.poster='';b.shade=int(b.shade);for(const k of['title','text','btn'])b[k]=b[k].trim();
  const isNew=!b.id;if(isNew)b.id='b'+rid();const L=list0();if(isNew&&L.length>=8)return $('bErr').textContent=T('الحد 8 بنرات. احذف واحدًا أولًا.');$('bGo').disabled=true;
  if(await saveBans(isNew?[...L,b]:L.map(x=>x.id===b.id?b:x),isNew?T('أُضيف البنر إلى المتجر'):T('حُفظ البنر'))){const o=ban;ban=null;$('dBan').close();$('bPrev').innerHTML='';$('bPrev')._m='';sweep([was.asset,was.poster,o.asset,o.poster])}else $('bGo').disabled=false}

/* ---------- السلة والطلب ---------- */
function lines(){return cart.map((c,i)=>{const p=live().find(x=>x.id===c.pid),o=p&&optsOf(p).find(x=>x.label===(c.opt||''));return p&&o&&int(p.stock)?{c,i,p,o,n:Math.min(c.n,int(p.stock))}:null}).filter(Boolean)}
const total=()=>lines().reduce((s,l)=>s+l.o.price*l.n,0);
function addCart(p,o,n,need){const all=cart.filter(c=>c.pid===p.id).reduce((s,c)=>s+c.n,0);if(all+n>int(p.stock)){toast(`${T('المتوفر من هذا المنتج')} ${int(p.stock)} ${T('فقط')}`);return false}
  const e=cart.find(c=>c.pid===p.id&&c.opt===o.label&&c.need===need);e?e.n+=n:cart.push({pid:p.id,opt:o.label||'',n,need});keep();drawCart();return true}
function drawCart(){const L=lines(),n=L.reduce((s,l)=>s+l.n,0);$('cartN').hidden=!n;$('cartN').textContent=n;
  put($('dCart'),`<div class="dh"><h2>${T('السلة')}</h2><button class="x" data-act="close" aria-label="${T('إغلاق السلة')}">${ic('x')}</button></div><div class="db">${L.length?L.map(l=>`<div class="line">${art(l.p)}<div><b>${esc(loc(l.p,'name'))}</b><div class="dim">${esc([tr(l.o.label),l.c.need].filter(Boolean).join(`${T('،')} `))}</div><div class="row"><div class="qty"><button data-act="cn" data-i="${l.i}" data-d="1" aria-label="${T('زيادة')}">+</button><span>${l.n}</span><button data-act="cn" data-i="${l.i}" data-d="-1" aria-label="${T('تقليل')}">−</button></div><span class="price">${money(l.o.price*l.n)}</span></div></div></div>`).join(''):`<div class="blank"><h3>${T('السلة فارغة')}</h3><p>${T('أضف منتجًا ليظهر هنا.')}</p><button class="btn" data-act="close">${T('تصفح المنتجات')}</button></div>`}</div>${L.length?`<div class="df"><div class="sum"><span>${T('الإجمالي')}</span>${money(total())}</div><button class="btn block" data-act="check">${T('إتمام الطلب')}</button></div>`:''}`)}
function openCheck(){const P=cfg.pays||[];const d=$('dCheck');d._h='';put(d,`<div class="dh"><h2>${T('إتمام الطلب')}</h2><button class="x" data-act="close" aria-label="${T('إغلاق')}">${ic('x')}</button></div><form class="db form" id="checkF"><label>${T('الاسم')}<input id="cName" required maxlength="60" autocomplete="name"></label><label>${T('الجوال أو البريد')}<input id="cContact" required maxlength="80"></label>${P.length?`<fieldset><legend>${T('طريقة الدفع')}</legend>${P.map((x,i)=>`<label class="radio"><input type="radio" name="pm" value="${i}" ${i?'':'checked'}>${esc(loc(x,'name'))}</label>`).join('')}</fieldset>`:''}<label>${T('ملاحظة للمتجر')} <small>${T('اختياري')}</small><textarea id="cNote" maxlength="300"></textarea></label><div class="sum"><span>${T('الإجمالي')}</span>${money(total())}</div><button class="btn block" id="cGo">${T('إرسال الطلب')}</button></form>`);
  try{const s=JSON.parse(localStorage.getItem('ez-me')||'{}');$('cName').value=s.n||'';$('cContact').value=s.c||''}catch{}$('dCart').close();d.showModal()}
async function sendOrder(){
  if(!db||!uid)return toast(T('سجّل الدخول أولًا لإرسال الطلب'));
  const L=lines();if(!L.length)return;const pm=(cfg.pays||[])[document.querySelector('[name=pm]:checked')?.value];
  const o={id:'EZ-'+Math.random().toString(36).slice(2,8).toUpperCase().padEnd(6,'0'),at:Date.now(),name:$('cName').value.trim(),contact:$('cContact').value.trim(),note:$('cNote').value.trim(),pay:pm?.name||'',items:L.map(l=>({pid:l.p.id,name:l.p.name,opt:l.o.label||'',price:+l.o.price,cat:l.p.cat||'',n:l.n,need:l.c.need||'',via:l.p.via||''})),total:total()};
  $('cGo').disabled=true;
  try{const r=db.doc('orders/'+uid),s=await r.get();if(s.metadata?.fromCache)throw Error('offline');await r.set({uid,list:[o,...(s.exists?s.data().list||[]:[])]});
    try{localStorage.setItem('ez-me',JSON.stringify({n:o.name,c:o.contact}))}catch{}
    cart=[];keep();drawCart();$('dCheck').close();location.hash='orders';toast(`${T('وصل طلبك')} ${o.id}`)}
  catch(e){why(e);$('cGo').disabled=false;toast(FB?T('لم يُرسل الطلب. تحقق من الاتصال وجرّب مرة ثانية.'):T('لم يُرسل الطلب. يلزم اتصال وصلاحية مساهم في هذه الصفحة.'))}
}
function drawMine(){
  put($('mine'),!db?`<div class="blank"><h3>${T('سجّل الدخول لعرض طلباتك')}</h3></div>`:mine.length?mine.map(o=>{const f=myFul[o.id]||{},s=f.status||'pending',k={pending:0,paid:1,done:2}[s],pay=(cfg.pays||[]).find(x=>x.name===o.pay);
  return `<article class="ord"><div class="row"><h3>${esc(o.id)}</h3><span class="st ${esc(s)}">${esc(ST[s])}</span></div><div class="dim">${esc(when(o.at))}</div>${s!=='cancel'?`<div class="steps">${[T('أُرسل الطلب'),T('تأكد الدفع'),T('سُلّم')].map((t,i)=>`<span class="${i<=k?'y':''}">${t}</span>`).join('')}</div>`:''}
  <ul>${o.items.map(i=>`<li><span>${esc(itemName(i))}${i.opt?`${T('،')} `+esc(tr(i.opt)):''} × ${int(i.n)}</span>${money(i.price*i.n)}</li>`).join('')}</ul><div class="sum"><span>${T('الإجمالي')}</span>${money(o.total)}</div>
  ${s==='pending'?`<div class="hint">${pay?`<b>${esc(loc(pay,'name'))}</b>\n${esc(loc(pay,'info'))}\n`:''}${cfg.contact?`${T('أرسل رقم الطلب إلى')} ${esc(cfg.contact)}`:T('سيتواصل معك المتجر لتأكيد الدفع.')}</div>`:''}
  ${(s==='pending'||s==='paid')&&o.items.some(i=>i.via==='gift')?`<div class="hint">${T('طلبك فيه هدية: تأكد أن حساب المتجر')}${cfg.epic?` <b><bdi>${esc(cfg.epic)}</bdi></b>`:''} ${T('في قائمة أصدقائك منذ يومين على الأقل.')}</div>`:''}
  ${f.code&&s==='done'?`<div class="code"><pre dir="auto">${esc(f.code)}</pre><button class="btn" data-act="copy">${T('نسخ')}</button></div>`:''}</article>`}).join(''):`<div class="blank"><h3>${T('لا توجد طلبات بعد')}</h3><p>${T('عندما ترسل طلبًا ستتابعه من هنا.')}</p><a class="btn" href="#products">${T('تصفح المنتجات')}</a></div>`)}

/* ---------- دخول اللوحة ----------
   الحماية الفعلية للبيانات في قواعد قاعدة البيانات (admin)، وهذا قفل إضافي فوقها. */
let auth,openKey='',tries=0,waitTill=0;
try{openKey=sessionStorage.getItem('ez-key')||''}catch{}
const setKey=k=>{openKey=k;try{k?sessionStorage.setItem('ez-key',k):sessionStorage.removeItem('ez-key')}catch{}};
const unlocked=()=>!!(isAdmin&&auth?.hash&&openKey===auth.hash);
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function digest(pw,salt,iter){const t=new TextEncoder(),k=await crypto.subtle.importKey('raw',t.encode(pw),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:t.encode(salt),iterations:iter},k,256))}
const LOGIN=(FB?t=>t.replace(`${T('اسم المستخدم')}<input`,`${T('البريد الإلكتروني')}<input type="email"`):t=>t)(`<form id="logF" class="form"><h1>${T('دخول لوحة التحكم')}</h1><label>${T('اسم المستخدم')}<input id="lUser" required autocomplete="username" dir="ltr" autocapitalize="none" spellcheck="false"></label><label>${T('كلمة السر')}<input id="lPass" type="password" required autocomplete="current-password" dir="ltr"></label><label class="check"><input type="checkbox" id="lShow">${T('إظهار كلمة السر')}</label><span class="err" id="lErr" role="alert"></span><button class="btn block" id="lGo">${T('دخول')}</button><a class="link" href="#store">${T('العودة للمتجر')}</a><button type="button" class="link" data-act="lang">${EN?'\u0627\u0644\u0639\u0631\u0628\u064a\u0629':'English'}</button></form>`);
async function fbLogin(){const err=t=>$('lErr').textContent=t;$('lGo').disabled=true;err('');try{await EZ.signIn($('lUser').value.trim(),$('lPass').value);location.reload()}
  catch(e){why(e);const c=e.code||'';err(c==='not_admin'?T('هذا الحساب ليس أدمن في المتجر.'):c.includes('permission-denied')?T('قواعد الحماية غير منشورة. انسخ firestore.rules إلى Firestore ثم Rules واضغط Publish.'):c.includes('too-many')?T('محاولات كثيرة. انتظر قليلًا ثم جرّب.'):c.includes('network')?T('لا يوجد اتصال بالإنترنت.'):c.includes('operation-not-allowed')?T('فعّل الدخول بالبريد وكلمة السر من Firebase.'):/credential|password|user-|email/.test(c)?T('البريد أو كلمة السر غير صحيحة'):T('تعذر الدخول. جرّب مرة ثانية.'));$('lGo').disabled=false}}
async function login(){if(FB)return fbLogin();const err=t=>$('lErr').textContent=t,left=Math.ceil((waitTill-Date.now())/1000);if(left>0)return err(`${T('محاولات كثيرة. انتظر')} ${left} ${T('ثانية.')}`);
  $('lGo').disabled=true;err('');try{const h=await digest($('lPass').value,auth.salt,auth.iter);if($('lUser').value.trim().toLowerCase()===auth.user.toLowerCase()&&h===auth.hash){tries=0;setKey(h);route();return}
    if(++tries>=5){waitTill=Date.now()+30000;tries=0}err(T('اسم المستخدم أو كلمة السر غير صحيحة'));$('lPass').value='';$('lPass').focus()}catch(e){why(e);err(T('تعذر التحقق في هذا المتصفح. جرّب متصفحًا أحدث.'))}finally{if($('lGo'))$('lGo').disabled=false}}
function logout(){if(FB)EZ.signOut().then(()=>location.reload(),why);setKey('');draft=ban=null;$$('dialog[open]').forEach(d=>d.close());for(const i of['nList','dBan','pList','oList','stats','kpis','dOrder','dEdit'])put($(i),'');draw()}
async function changePass(){const err=t=>$('kErr').textContent=t,user=$('kUser').value.trim(),n=$('kNew').value;err('');if(!user)return err(T('اكتب اسم المستخدم'));if(n.length<10)return err(T('كلمة السر الجديدة أقصر من 10 أحرف'));if(n!==$('kNew2').value)return err(T('كلمتا السر الجديدتان غير متطابقتين'));
  if(FB){try{await EZ.changePassword($('kOld').value,n);for(const i of['kOld','kNew','kNew2'])$(i).value='';toast(T('تغيّرت كلمة السر'))}catch(e){why(e);err(/credential|password/.test(e.code||'')?T('كلمة السر الحالية غير صحيحة'):T('تعذر تغيير كلمة السر'))}return}
  try{if(await digest($('kOld').value,auth.salt,auth.iter)!==auth.hash)return err(T('كلمة السر الحالية غير صحيحة'));const salt=hex(crypto.getRandomValues(new Uint8Array(16))),iter=310000,hash=await digest(n,salt,iter),old=openKey;setKey(hash);
    if(await save(()=>db.doc('secure/auth').set({user,salt,iter,hash}),T('تغيّرت بيانات الدخول'))){for(const i of['kOld','kNew','kNew2'])$(i).value=''}else setKey(old)}catch(e){why(e);err(T('تعذر تغيير كلمة السر'))}}

/* ---------- لوحة التحكم: المنتجات ---------- */
const fulOf=o=>(ful[o._u]||{})[o.id]||{};const stOf=o=>fulOf(o).status||'pending';
function filtered(){const q=$('aq').value.trim().toLowerCase(),c=$('aCat').value,s=$('aSt').value;return products.filter(p=>(!q||[p.name,p.name_en,loc(p,'name')].join(' ').toLowerCase().includes(q))&&(!c||(c==='-'?!cats.some(x=>x.id===p.cat):p.cat===c))&&(!s||{on:p.active!==false,off:p.active===false,low:int(p.stock)>0&&int(p.stock)<=5,out:!int(p.stock)}[s]))}
function drawProducts(){
  const c=$('aCat').value;put($('aCat'),`<option value="">${T('كل الأقسام')}</option>`+cats.map(x=>`<option value="${esc(x.id)}">${esc(loc(x,'name'))}</option>`).join('')+(products.some(p=>!cats.some(x=>x.id===p.cat))?`<option value="-">${T('غير مصنف')}</option>`:''));$('aCat').value=c;if($('aCat').selectedIndex<0)$('aCat').value='';
  const low=products.filter(p=>int(p.stock)<=5).length,pe=orders.filter(o=>stOf(o)==='pending').length;
  put($('kpis'),`<div><b>${products.length}</b><span>${T('كل المنتجات')}</span></div><div><b>${live().length}</b><span>${T('معروض للزبائن')}</span></div><div class="${low?'w':''}"><b>${low}</b><span>${T('كمية قليلة أو نفدت')}</span></div><div class="${pe?'w':''}"><b>${pe}</b><span>${T('طلبات بانتظار الدفع')}</span></div>`);
  document.querySelector('.quick').hidden=!products.length;$('pend').hidden=!pe;$('pend').textContent=pe;
  picked=new Set([...picked].filter(i=>products.some(p=>p.id===i)));$('bulk').hidden=!picked.size;$('bulkN').textContent=`${picked.size} ${T('محدد')}`;
  const box=$('pList');if(box.contains(document.activeElement)&&document.activeElement.matches('input:not([type=checkbox])')){box._late=true;return}
  const R=filtered();
  put(box,!products.length?`<div class="blank"><h3>${loaded?T('لا توجد منتجات بعد'):T('جارٍ تحميل المنتجات')}</h3>${loaded?`<p>${T('ابدأ من قالب جاهز، واكتب أسعارك فقط.')}</p><div class="row mid-row"><button class="btn" data-act="tpl" data-k="vb">${T('بطاقة فيبوكس')}</button><button class="btn" data-act="tpl" data-k="pack">${T('حزمة')}</button><button class="btn" data-act="tpl" data-k="gift">${T('هدية من المتجر')}</button></div>`:''}</div>`:!R.length?`<div class="blank"><h3>${T('لا نتائج')}</h3><p>${T('غيّر البحث أو الفلاتر.')}</p></div>`:
  `<div class="t"><div class="tr th"><input type="checkbox" data-pickall aria-label="${T('تحديد الكل')}" ${R.every(p=>picked.has(p.id))?'checked':''}><span></span><span>${T('المنتج')}</span><span>${T('السعر')}</span><span>${T('الكمية')}</span><span>${T('معروض')}</span><span></span></div>${R.slice(0,shownAll).map(p=>{const i=esc(p.id),m=p.options?.length;return `<div class="tr${picked.has(p.id)?' sel':''}"><input type="checkbox" data-pick="${i}" aria-label="${T('تحديد')} ${esc(loc(p,'name'))}" ${picked.has(p.id)?'checked':''}>${art(p)}<div><button class="nm" data-act="edit" data-id="${i}">${esc(loc(p,'name'))}</button><span class="dim">${esc(loc(catOf(p.cat),'name'))}${p.region?`${T('،')} `+esc(tr(p.region)):''}</span></div>
  <div class="c-p">${m?`<button class="link" data-act="edit" data-id="${i}">${p.options.length} ${T('فئات')}</button>`:`<input type="number" min="0" step="any" inputmode="decimal" data-f="price" data-id="${i}" value="${+p.price||0}" aria-label="${T('سعر')} ${esc(loc(p,'name'))}">`}</div><div class="c-s"><input class="${int(p.stock)<=5?'lowq':''}" type="number" min="0" inputmode="numeric" data-f="stock" data-id="${i}" value="${int(p.stock)}" aria-label="${T('كمية')} ${esc(loc(p,'name'))}"></div>
  <div class="c-w"><input class="sw" type="checkbox" role="switch" data-f="active" data-id="${i}" ${p.active!==false?'checked':''} aria-label="${T('عرض')} ${esc(loc(p,'name'))}"></div><div class="acts"><button class="x" data-act="edit" data-id="${i}" title="${T('تعديل')}" aria-label="${T('تعديل')} ${esc(loc(p,'name'))}">${ic('edit')}</button><button class="x" data-act="dup" data-id="${i}" title="${T('نسخ المنتج')}" aria-label="${T('نسخ')} ${esc(loc(p,'name'))}">${ic('copy')}</button><button class="x danger" data-act="del" data-id="${i}" title="${T('حذف')}" aria-label="${T('حذف')} ${esc(loc(p,'name'))}">${ic('trash')}</button></div></div>`}).join('')}</div>${R.length>shownAll?`<button class="btn ghost block" data-act="more" style="margin-top:12px">${T('عرض المزيد')} (${R.length-shownAll})</button>`:''}`);
}
const canon=v=>[...PLAT,...REG].find(x=>tr(x)===v.trim())||v;
const strip=({id,_url,...d})=>d;
const ref=id=>db.doc('products/'+id);
async function removeP(list){await save(async()=>{for(const p of list)await ref(p.id).delete()},list.length>1?`${T('حُذفت')} ${list.length} ${T('منتجات')}`:`${T('حُذف')} «${list[0].name}»`,()=>save(async()=>{for(const p of list)await ref(p.id).set(strip(p))},T('رجعت المنتجات المحذوفة')))}
async function bulk(fn,msg){const L=products.filter(p=>picked.has(p.id)),old=L.map(p=>({...p}));if(await save(async()=>{for(const p of L)await ref(p.id).update(fn(p))},msg,()=>save(async()=>{for(const p of old)await ref(p.id).set(strip(p))},T('رجعت القيم السابقة'))))picked.clear();drawProducts()}

/* ---------- نموذج المنتج ---------- */
const blankP=()=>({id:'',name:'',cat:cats[0]?.id||'',region:'عالمي',platform:PLAT[0],via:'code',items:'',price:'',old:'',stock:10,active:true,desc:'',how:'',needs:'',icon:cats[0]?.icon||'coin',color:0,img:'',options:[]});
const catLike=(id,w)=>(cats.find(c=>c.id===id)||cats.find(c=>c.name.includes(w))||cats[0])?.id||'';
const TPL={vb:()=>({name:'بطاقة فيبوكس',cat:catLike('vbucks','فيبوكس'),icon:'coin',color:0,via:'code',options:['800','2400','4500','12500'].map(n=>({label:n+' فيبوكس',price:'',old:''})),desc:'رصيد فيبوكس يضاف إلى حسابك في فورتنايت بعد استرداد الكود.',how:'1. افتح fortnite.com/vbuckscard وسجّل الدخول بحسابك في Epic.\n2. اكتب الكود واختر المنصة.\n3. أكد، ثم افتح اللعبة ليظهر الرصيد.'}),
pack:()=>({name:'حزمة ',cat:catLike('packs','حز'),icon:'chest',color:2,via:'code',items:'',desc:'',how:''}),
gift:()=>({name:'',cat:catLike('packs','حز'),icon:'gift',color:3,via:'gift',needs:NEED,region:'عالمي',desc:'عنصر من متجر اللعبة يصلك هدية على حسابك.',how:'أضف حساب المتجر صديقًا، وانتظر يومين، ثم ادخل اللعبة لاستلام الهدية.'})};
function openTpl(k){draft={...blankP(),...TPL[k]()};draftWas=JSON.stringify(draft);showEdit()}
function openEdit(p){draft=p?JSON.parse(JSON.stringify({...blankP(),...p})):blankP();draftWas=JSON.stringify(draft);showEdit()}
function showEdit(){const d=draft;$('dEdit')._h='';
  put($('dEdit'),`<div class="dh"><h2>${d.id?T('تعديل المنتج'):T('إضافة منتج')}</h2><button class="x" data-act="edit-x" aria-label="${T('إغلاق')}">${ic('x')}</button></div><form class="db form" id="editF" novalidate>
  <div class="edt"><div id="prev" aria-hidden="true"></div><div class="form"><label>${T('اسم المنتج')}<input id="e-name" maxlength="80" value="${esc(d.name)}" placeholder="${T('بطاقة فيبوكس')}"><span class="err" id="er-name"></span></label><div class="two"><label>${T('القسم')}<select id="e-cat">${cats.map(c=>`<option value="${esc(c.id)}" ${c.id===d.cat?'selected':''}>${esc(loc(c,'name'))}</option>`).join('')}</select></label><label>${T('المنصة')}<input id="e-platform" list="plats" maxlength="30" value="${esc(tr(d.platform))}"><datalist id="plats">${PLAT.map(r=>`<option>${tr(r)}</option>`).join('')}</datalist></label></div><div class="two"><label>${T('المنطقة')}<input id="e-region" list="regs" maxlength="30" value="${esc(tr(d.region))}"><datalist id="regs">${REG.map(r=>`<option>${tr(r)}</option>`).join('')}</datalist></label><label>${T('التسليم')}<select id="e-via">${Object.entries(VIA).map(([k,v])=>`<option value="${k}" ${k===(d.via||'code')?'selected':''}>${v}</option>`).join('')}</select></label></div></div></div>
  <fieldset><legend>${T('السعر والكمية')}</legend><div class="two" id="onePrice"><label>${T('السعر')}<input id="e-price" type="number" min="0" step="any" inputmode="decimal" value="${esc(d.price)}"></label><label>${T('قبل الخصم')}<input id="e-old" type="number" min="0" step="any" inputmode="decimal" value="${esc(+d.old||'')}" placeholder="${T('اختياري')}"></label></div><div id="optBox"></div><span class="err" id="er-price"></span><button type="button" class="btn ghost" data-act="o-add">${ic('plus')}${T('إضافة فئة')}</button><p class="dim">${T('الفئات مثل 800 و2400 فيبوكس داخل منتج واحد. احذف أي فئة لا تبيعها.')}</p><div class="two"><label>${T('الكمية')}<input id="e-stock" type="number" min="0" inputmode="numeric" value="${int(d.stock)}"></label><label class="check" style="align-self:end"><input type="checkbox" id="e-active" ${d.active!==false?'checked':''}>${T('معروض في المتجر')}</label></div></fieldset>
  <fieldset><legend>${T('الصورة')}</legend><div id="imgBox"></div><div id="look"></div></fieldset>
  <label>${T('محتويات الحزمة')} <small>${T('كل عنصر في سطر. اتركها فارغة إذا لم تكن حزمة.')}</small><textarea id="e-items" maxlength="800" placeholder="${T('مظهر الشخصية')}
${T('فأس')}
1000 ${T('فيبوكس')}">${esc(d.items)}</textarea></label><label>${T('الوصف')}<textarea id="e-desc" maxlength="600">${esc(d.desc)}</textarea></label><label>${T('طريقة الاستخدام')} <small>${T('اختياري')}</small><textarea id="e-how" maxlength="600" placeholder="${T('أين يدخل الزبون الكود')}">${esc(d.how)}</textarea></label>
  <label>${T('معلومة تطلبها من الزبون')} <small>${T('للهدايا، مثل اسم الحساب. اتركها فارغة إذا كان المنتج كودًا.')}</small><input id="e-needs" maxlength="50" value="${esc(d.needs)}"></label>
  <fieldset><legend>${T('النسخة الإنجليزية')}</legend><p class="dim">${T('تظهر لمن يختار الإنجليزية. إذا تركتها فارغة يظهر النص العربي.')}</p>${[['name',T('اسم المنتج'),80],['items',T('محتويات الحزمة'),800],['desc',T('الوصف'),600],['how',T('طريقة الاستخدام'),600],['needs',T('معلومة تطلبها من الزبون'),50]].map(([k,t,m])=>`<label>${t}${k==='name'||k==='needs'?`<input id="e-${k}_en" dir="ltr" maxlength="${m}" value="${esc(d[k+'_en']||'')}">`:`<textarea id="e-${k}_en" dir="ltr" maxlength="${m}">${esc(d[k+'_en']||'')}</textarea>`}</label>`).join('')}</fieldset></form>
  <div class="df"><div class="row"><button class="btn" data-act="edit-save" id="eGo">${d.id?T('حفظ التعديلات'):T('إضافة إلى المتجر')}</button><button class="btn ghost" data-act="edit-x">${T('إلغاء')}</button></div></div>`);
  drawOpts();drawLook();preview();if(!$('dEdit').open)$('dEdit').showModal()}
function drawOpts(){const o=draft.options;$('onePrice').hidden=!!o.length;$('optBox').innerHTML=o.length?`<div class="optr dim"><span>${T('الفئة')}</span><span>${T('السعر')}</span><span>${T('قبل الخصم')}</span><span></span></div>`+o.map((x,i)=>`<div class="optr" style="margin-top:8px"><input data-o="label" data-i="${i}" maxlength="30" value="${esc(x.label)}" aria-label="${T('اسم الفئة')}"><input data-o="price" data-i="${i}" type="number" min="0" step="any" value="${esc(x.price)}" aria-label="${T('سعر الفئة')}"><input data-o="old" data-i="${i}" type="number" min="0" step="any" value="${esc(+x.old||'')}" aria-label="${T('السعر قبل الخصم')}"><button type="button" class="x" data-act="o-del" data-i="${i}" aria-label="${T('حذف الفئة')}">${ic('x')}</button></div>`).join(''):''}
function drawLook(){$('imgBox').innerHTML=draft.img?`<button type="button" class="btn ghost" data-act="img-del">${ic('trash')}${T('إزالة الصورة')}</button>`:assets?`<label class="drop" id="drop"><span id="dropT">${T('اختر صورة من جهازك أو اسحبها هنا')}</span><input type="file" id="file" accept="image/png,image/jpeg,image/webp,image/gif"></label>`:`<p class="dim">${T('رفع الصور غير متاح الآن. اختر أيقونة ولونًا.')}</p>`;
  $('look').innerHTML=draft.img?'':`<p class="dim" style="margin:6px 0">${T('أو استخدم أيقونة ولونًا')}</p><div class="pick">${Object.keys(ART).map(k=>`<button type="button" class="${draft.icon===k?'on':''}" data-act="icon" data-k="${k}" aria-label="${ART[k]}">${obj(k)}</button>`).join('')}</div><div class="pick" style="margin-top:8px">${COL.map((c,i)=>`<button type="button" class="${(draft.color|0)===i?'on':''}" style="background:${c[0]}" data-act="color" data-k="${i}" aria-label="${T('لون')} ${i+1}"></button>`).join('')}</div>`}
function preview(){const d=draft;put($('prev'),card({...d,id:'x',name:d.name||T('اسم المنتج'),price:num(d.price),old:num(d.old),options:d.options.length?d.options.map(o=>({...o,price:num(o.price),old:num(o.old)})):[]}).replace(/<a /g,'<a tabindex="-1" ').replace(/<button /g,'<button tabindex="-1" '))}
function closeEdit(){if(draft&&JSON.stringify(draft)!==draftWas){const d=draft,w=draftWas;toast(T('أُغلق النموذج دون حفظ'),()=>{draft=d;draftWas=w;showEdit()})}draft=null;$('dEdit').close()}
async function saveEdit(){const d=draft;$('er-name').textContent=$('er-price').textContent='';
  if(!d.name.trim()){$('er-name').textContent=T('اكتب اسم المنتج');return $('e-name').focus()}
  const ops=d.options.map(o=>({label:o.label.trim(),price:num(o.price),old:num(o.old)}));
  if(ops.length?ops.some(o=>!o.label||!o.price):!num(d.price)){$('er-price').textContent=ops.length?T('اكتب اسم وسعر كل فئة'):T('اكتب سعرًا أكبر من صفر');return ops.length||$('e-price').focus()}
  if(new Set(ops.map(o=>o.label)).size<ops.length){$('er-price').textContent=T('يوجد فئتان بنفس الاسم');return}
  const lo=ops.length?ops.reduce((a,b)=>b.price<a.price?b:a):{price:num(d.price),old:num(d.old)},isNew=!d.id,id=d.id||'p'+rid();
  const data=strip({...d,name:d.name.trim(),region:d.region.trim(),needs:d.needs.trim(),price:lo.price,old:lo.old,stock:int(d.stock),options:ops,at:d.at||Date.now()});
  $('eGo').disabled=true;if(await save(()=>ref(id).set(data),isNew?T('أُضيف المنتج إلى المتجر'):T('حُفظت التعديلات'))){draft=null;$('dEdit').close()}else $('eGo').disabled=false}
async function upload(f){if(!f||!draft)return;if(!f.type.startsWith('image/'))return toast(T('اختر ملف صورة'));const mineD=draft;$('dropT').textContent=T('جارٍ رفع الصورة');
  try{const b=await createImageBitmap(f),k=Math.min(1,1000/b.width),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);const bl=await new Promise(r=>c.toBlob(r,'image/webp',.86));
    const a=await assets.upload(bl);mineD.img=a.id;if(draft===mineD){drawLook();preview()}}catch(e){why(e);if($('dropT'))$('dropT').textContent=T('تعذر رفع الصورة. جرّب صورة أخرى.')}}

/* ---------- لوحة التحكم: الطلبات ---------- */
put($('oSt'),`<option value="">${T('كل الحالات')}</option>`+Object.entries(ST).map(([k,v])=>`<option value="${k}">${v}</option>`).join(''));
function drawOrders(){const q=$('oq').value.trim().toLowerCase(),s=$('oSt').value,R=orders.filter(o=>(!s||stOf(o)===s)&&(!q||[o.id,o.name,o.contact].join(' ').toLowerCase().includes(q)));
  put($('oList'),R.length?`<div class="t">${R.map(o=>`<button class="or" data-act="ord" data-u="${esc(o._u)}" data-id="${esc(o.id)}"><b>${esc(o.id)}</b><span>${esc(o.name)}<br><span class="dim">${esc(when(o.at))}</span></span><span class="dim">${o.items.map(i=>`${esc(itemName(i))}${i.opt?' '+esc(tr(i.opt)):''} × ${int(i.n)}`).join(`${T('،')} `)}</span><b>${money(o.total)}</b><span><span class="st ${esc(stOf(o))}">${esc(ST[stOf(o)])}</span></span></button>`).join('')}</div>`:`<div class="blank"><h3>${orders.length?T('لا نتائج'):T('لا توجد طلبات بعد')}</h3><p>${orders.length?T('غيّر البحث أو الحالة.'):T('أول طلب من زبون سيظهر هنا مباشرة.')}</p></div>`)}
function openOrder(u,id){const o=orders.find(x=>x._u===u&&x.id===id);if(!o)return;ordKey=[u,id];const f=fulOf(o);
  let exp=0,known=true;for(const i of o.items){const p=products.find(x=>x.id===i.pid),x=p&&optsOf(p).find(y=>(y.label||'')===(i.opt||''));if(!x)known=false;else exp+=x.price*int(i.n)}
  $('dOrder')._h='';put($('dOrder'),`<div class="dh"><h2>${esc(o.id)}</h2><button class="x" data-act="close" aria-label="${T('إغلاق')}">${ic('x')}</button></div><form class="db form" id="ordF"><div><b>${esc(o.name)}</b><div>${esc(o.contact)}</div><div class="dim">${esc(when(o.at))}${o.pay?`${T('، الدفع:')} `+esc(o.pay):''}</div></div><div class="ord" style="margin:0"><ul style="margin-top:0;border-top:0">${o.items.map(i=>`<li><span>${esc(itemName(i))}${i.opt?`${T('،')} `+esc(tr(i.opt)):''} × ${int(i.n)}${i.need?`<br><b>${esc(i.need)}</b>`:''}</span>${money(i.price*i.n)}</li>`).join('')}</ul><div class="sum"><span>${T('الإجمالي')}</span>${money(o.total)}</div></div>
  ${known&&Math.abs(exp-o.total)>.01?`<div class="hint">${T('انتبه: المبلغ حسب أسعار المتجر الحالية')} ${money(exp)}. ${T('راجع السعر قبل التسليم.')}</div>`:!known?`<div class="hint">${T('أحد المنتجات أو فئاته لم يعد موجودًا في المتجر. راجع السعر بنفسك.')}</div>`:''}${o.note?`<div class="hint">${esc(o.note)}</div>`:''}
  <label>${T('الحالة')}<select id="fSt">${Object.entries(ST).map(([k,v])=>`<option value="${k}" ${k===stOf(o)?'selected':''}>${v}</option>`).join('')}</select></label><label>${T('الكود أو بيانات التسليم')} <small>${T('يظهر للزبون عندما تكون الحالة «تم التسليم».')}</small><textarea id="fCode" dir="auto" maxlength="1500">${esc(f.code||'')}</textarea></label><button class="btn block" id="fGo">${T('حفظ الطلب')}</button></form>`);$('dOrder').showModal()}
async function saveOrder(){const [u,id]=ordKey,o=orders.find(x=>x._u===u&&x.id===id),status=$('fSt').value,code=$('fCode').value.trim();if(status==='done'&&!code&&!o.items.every(i=>i.need))return toast(T('اكتب الكود قبل تغيير الحالة إلى تم التسليم'));
  $('fGo').disabled=true;const ok=await save(async()=>{const r=db.doc('fulfil/'+u),s=await r.get();if(s.metadata?.fromCache)throw Error('offline');const all=s.exists?{...s.data()}:{},was=all[id]||{},take=status==='paid'||status==='done';
    await r.set({...all,[id]:{status,code,at:Date.now(),took:take}});
    if(take!==!!was.took)for(const i of o.items){const p=await ref(i.pid).get();if(p.exists)await ref(i.pid).update({stock:Math.max(0,int(p.data().stock)+(take?-1:1)*int(i.n))})}},T('حُفظ الطلب'));
  if(ok)$('dOrder').close();else $('fGo').disabled=false}

/* ---------- الأقسام، المبيعات، الإعدادات ---------- */
put($('cIcon'),Object.entries(ART).map(([k,v])=>`<option value="${k}">${v}</option>`).join(''));
const saveCats=(l,msg,un)=>save(()=>db.doc('config/cats').set({list:l}),msg,un);
function drawCats(){const b=$('cList');if(b.contains(document.activeElement)&&document.activeElement.matches('input')){b._late=true;return}
  put(b,cats.length?`<div class="t">${cats.map((c,i)=>`<div class="cr">${obj(c.icon)}<input data-cat="${esc(c.id)}" maxlength="30" value="${esc(c.name)}" aria-label="${T('اسم القسم')}"><input data-cat-en="${esc(c.id)}" dir="ltr" maxlength="30" value="${esc(c.name_en||'')}" placeholder="English" aria-label="${T('النسخة الإنجليزية')}"><span class="dim">${cnt(products.filter(p=>p.cat===c.id).length)}</span><div class="acts"><button class="x" data-act="c-up" data-i="${i}" ${i?'':'disabled'} aria-label="${T('رفع القسم')}">${ic('up')}</button><button class="x" data-act="c-down" data-i="${i}" ${i<cats.length-1?'':'disabled'} aria-label="${T('إنزال القسم')}">${ic('down')}</button><button class="x danger" data-act="c-del" data-i="${i}" aria-label="${T('حذف')} ${esc(loc(c,'name'))}">${ic('trash')}</button></div></div>`).join('')}</div><p class="dim" style="margin-top:12px">${T('يظهر القسم في المتجر عندما يكون فيه منتج معروض.')}</p>`:`<div class="blank"><h3>${T('لا توجد أقسام')}</h3></div>`)}
function drawStats(){const ok=orders.filter(o=>['paid','done'].includes(stOf(o))),sum=ok.reduce((s,o)=>s+(+o.total||0),0),days=[...Array(14)].map((_,i)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-13+i);const e=new Date(d);e.setDate(e.getDate()+1);return{l:d.getDate()+'/'+(d.getMonth()+1),v:ok.filter(o=>o.at>=+d&&o.at<+e).reduce((s,o)=>s+(+o.total||0),0)}}),mx=Math.max(1,...days.map(d=>d.v)),by={};
  for(const o of ok)for(const i of o.items)by[i.name]=(by[i.name]||0)+int(i.n);const top=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,6);
  put($('stats'),`<div class="kpis"><div><b>${money(sum)}</b><span>${T('مبيعات مؤكدة')}</span></div><div><b>${ok.length}</b><span>${T('طلب مدفوع')}</span></div><div><b>${money(ok.length?sum/ok.length:0)}</b><span>${T('متوسط الطلب')}</span></div><div><b>${orders.filter(o=>stOf(o)==='paid').length}</b><span>${T('مدفوع وينتظر التسليم')}</span></div></div>`+(ok.length?`<div class="pan"><h3>${T('المبيعات في آخر 14 يومًا')}</h3><div class="bars" dir="ltr">${days.map(d=>`<div title="${d.l}: ${d.v}">${d.v?`<b>${d.v.toLocaleString('en-US',{notation:'compact'})}</b>`:''}<i style="height:${d.v/mx*78}%"></i><small>${d.l}</small></div>`).join('')}</div></div><div class="pan"><h3>${T('الأكثر مبيعًا')}</h3>${top.map(([n,v])=>`<div class="hb"><b>${esc(tr(n))}</b><span><i style="width:${v/top[0][1]*100}%"></i></span><b>${v}</b></div>`).join('')}</div>`:`<div class="blank"><h3>${T('لا توجد مبيعات مؤكدة بعد')}</h3><p>${T('تُحسب المبيعات عندما تغيّر حالة الطلب إلى «مدفوع» أو «تم التسليم».')}</p></div>`))}
const payRow=x=>`<div class="payr"><input class="pn" maxlength="40" placeholder="${T('تحويل بنكي')}" aria-label="${T('اسم طريقة الدفع')}" value="${esc(x.name)}"><textarea class="pi" maxlength="400" placeholder="${T('تعليمات الدفع')}" aria-label="${T('تعليمات الدفع')}">${esc(x.info)}</textarea><input class="pn2" dir="ltr" maxlength="40" placeholder="English" aria-label="${T('النسخة الإنجليزية من طريقة الدفع')}" value="${esc(x.name_en||'')}"><textarea class="pi2" dir="ltr" maxlength="400" placeholder="English" aria-label="${T('النسخة الإنجليزية من طريقة الدفع')}">${esc(x.info_en||'')}</textarea><button type="button" class="x" data-act="pay-del" aria-label="${T('حذف طريقة الدفع')}">${ic('x')}</button></div>`;
let setDirty=false;function drawSetup(){if(setDirty)return;$('sCur').value=cfg.cur;$('sContact').value=cfg.contact||'';$('sEpic').value=cfg.epic||'';$('payRows').innerHTML=(cfg.pays||[]).map(payRow).join('')}
function drawAdmin(){$('admLink').hidden=!isAdmin;const inn=unlocked(),chk=isAdmin===null||(isAdmin&&auth===undefined);$('desk').hidden=!inn;$('lock').hidden=inn;$('admin').classList.toggle('out',!inn);put($('lock'),(isAdmin&&auth?.hash)||(FB&&db&&isAdmin===false)?LOGIN:chk?`<h3>${T('جارٍ التحقق من الصلاحية')}</h3>`:isAdmin?`<h3>${T('تعذر تحميل بيانات الدخول')}</h3><p>${T('أعد فتح الصفحة.')}</p>`:`<h3>${T('هذه اللوحة لمالك المتجر فقط')}</h3><a class="btn" href="#store">${T('العودة للمتجر')}</a>`);if(!inn)return;if(document.activeElement?.id!=='kUser')$('kUser').value=auth.user;drawProducts();drawOrders();drawBans();drawCats();drawStats();drawSetup()}
function draw(){drawStore();if(view==='product')drawProduct();drawHero();drawCart();drawMine();drawAdmin()}

/* ---------- التنقل ---------- */
function route(first){const h=location.hash.slice(1)||'store';const was=view+pid+tab+cat;
  view=h.startsWith('admin')?'admin':h.startsWith('p-')?'product':h==='orders'?'orders':'store';
  if(view==='product'&&pid!==h.slice(2)){pid=h.slice(2);sel={opt:0,n:1,need:''}}
  if(view==='admin'){tab=h.slice(6)||'products';if(!$('t-'+tab))tab='products';$$('#desk>section').forEach(s=>s.hidden=s.id!=='t-'+tab);$$('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===tab))}
  if(h.startsWith('cat-'))cat=h.slice(4);else if(h==='products'||h==='store')cat='';
  $('shop').hidden=view==='admin';$('admin').hidden=view!=='admin';for(const v of['store','product','orders'])$('v-'+v).hidden=v!==view;
  $$('.top nav a').forEach(a=>a.classList.toggle('on',a.dataset.v===view));$$('dialog[open]').forEach(d=>{if(!['dEdit','dBan'].includes(d.id))d.close()});draw();
  if(h==='products'||h.startsWith('cat-'))$('products').scrollIntoView();else if(!first&&was!==view+pid+tab+cat)scrollTo({top:0,behavior:'instant'})}
addEventListener('hashchange',()=>route());
/* ميلان البطاقات مع المؤشر */
let tilt;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||calm.matches)return;const c=e.target.closest?.('.card,.cats a');if(tilt&&tilt!==c)tilt.style.transform='';tilt=c;if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateX(${(-y*9).toFixed(2)}deg) rotateY(${(x*11).toFixed(2)}deg) translateZ(8px)`},{passive:true});
document.addEventListener('pointerleave',()=>{if(tilt)tilt.style.transform='';tilt=null});

/* ---------- الأحداث ---------- */
const P=e=>products.find(p=>p.id===e.dataset.id);
const A={
 cart:()=>{drawCart();$('dCart').showModal()},close:e=>e.closest('dialog')?.close(),undo:()=>{const f=undo;undo=null;$('toast').classList.remove('show');try{$('toast').hidePopover()}catch{}f?.()},
 rail:e=>$('rail').scrollBy({left:(EN?-1:1)*e.dataset.d*$('rail').clientWidth*.8,behavior:'smooth'}),
 clear:()=>{$('q').value='';$('fReg').value='';$('fStock').checked=false;cat='';if(location.hash.startsWith('#cat-'))history.replaceState(null,'','#products');drawStore()},
 add:e=>{const p=P(e);if(p&&addCart(p,optsOf(p)[0],1,''))toast(T('أُضيف إلى السلة'))},
 opt:e=>{sel.opt=+e.dataset.i;drawProduct();$$('.opts button')[sel.opt]?.focus()},n:e=>{const d=e.dataset.d;sel.n+=+d;drawProduct();document.querySelector(`[data-act=n][data-d="${d}"]`)?.focus()},
 buy:()=>{const p=products.find(x=>x.id===pid);if(p.needs&&!sel.need.trim()){$('needE').textContent=T('هذه المعلومة مطلوبة لإتمام الشحن');return $('need').focus()}if(addCart(p,optsOf(p)[sel.opt],sel.n,p.needs?sel.need.trim():''))A.cart()},
 cn:e=>{const i=+e.dataset.i,c=cart[i],p=products.find(x=>x.id===c.pid),all=cart.filter(x=>x.pid===c.pid).reduce((s,x)=>s+x.n,0);if(+e.dataset.d>0&&all>=int(p.stock))return toast(`${T('المتوفر')} ${int(p.stock)} ${T('فقط')}`);c.n=Math.min(c.n,int(p.stock))+ +e.dataset.d;if(c.n<1)cart.splice(i,1);keep();drawCart()},
 check:openCheck,copy:async e=>{try{await navigator.clipboard.writeText(e.previousElementSibling.textContent);toast(T('نُسخ الكود'))}catch{toast(T('حدد الكود وانسخه يدويًا'))}},
 new:()=>openEdit(),tpl:e=>openTpl(e.dataset.k),edit:e=>openEdit(P(e)),dup:e=>{const p=P(e);openEdit({...p,id:'',at:0,name:p.name+` (${T('نسخة')})`})},del:e=>removeP([P(e)]),more:()=>{shownAll+=60;drawProducts()},
 'b-on':()=>bulk(()=>({active:true}),T('أصبحت المنتجات معروضة')),'b-off':()=>bulk(()=>({active:false}),T('أُخفيت المنتجات')),'b-none':()=>{picked.clear();drawProducts()},'b-del':()=>removeP(products.filter(p=>picked.has(p.id))),
 'b-pct':()=>{const k=parseFloat($('bPct').value);if(!k||k<=-100)return toast(T('اكتب نسبة مثل 10 للزيادة أو 10- للتخفيض'));const f=v=>Math.round(v*(100+k))/100;bulk(p=>({price:f(+p.price||0),...(p.options?.length?{options:p.options.map(o=>({...o,price:f(o.price)}))}:{})}),T('تغيّرت الأسعار'))},
 'edit-x':closeEdit,'edit-save':saveEdit,'o-add':()=>{if(!draft.options.length&&num(draft.price))draft.options.push({label:'',price:draft.price,old:draft.old||''});else draft.options.push({label:'',price:'',old:''});drawOpts();preview();$$('[data-o=label]').pop().focus()},'o-del':e=>{draft.options.splice(+e.dataset.i,1);drawOpts();preview()},
 icon:e=>{draft.icon=e.dataset.k;drawLook();preview()},color:e=>{draft.color=+e.dataset.k;drawLook();preview()},'img-del':()=>{draft.img='';drawLook();preview()},
 ord:e=>openOrder(e.dataset.u,e.dataset.id),
 'c-up':e=>{const l=[...cats],i=+e.dataset.i;[l[i-1],l[i]]=[l[i],l[i-1]];saveCats(l)},'c-down':e=>{const l=[...cats],i=+e.dataset.i;[l[i+1],l[i]]=[l[i],l[i+1]];saveCats(l)},
 'c-del':e=>{const old=[...cats],c=cats[+e.dataset.i],n=products.filter(p=>p.cat===c.id).length;saveCats(cats.filter(x=>x!==c),`${T('حُذف قسم')} «${c.name}»${n?`${T('، و')}${n} ${T('من منتجاته أصبحت غير مصنفة')}`:''}`,()=>saveCats(old,T('رجع القسم')))},
 logout,'h-go':e=>goSlide(cur+ +e.dataset.d),'h-dot':e=>goSlide(+e.dataset.i),'h-pause':()=>{held=!held;heroPlay()},
 'n-new':()=>openBan(),'n-edit':e=>openBan(list0()[+e.dataset.i]),'n-x':closeBan,'n-save':saveBan,'n-bg':e=>{if(busy||ban.bg===e.dataset.k)return;sweep([ban.asset,ban.poster]);ban.bg=e.dataset.k;ban.asset=ban.poster='';drawBanMedia()},'n-fx':e=>{ban.fx=e.dataset.k;drawBanMedia()},
 'n-mv':e=>{const l=[...list0()],i=+e.dataset.i,j=i+ +e.dataset.d;[l[i],l[j]]=[l[j],l[i]];saveBans(l)},'n-del':e=>{const old=list0(),b=old[+e.dataset.i];saveBans(old.filter(x=>x!==b),T('حُذف البنر'),()=>saveBans(old,T('رجع البنر'))).then(ok=>ok&&sweep([b.asset,b.poster]))},
 lang:()=>setLang(),
 'pay-add':()=>{setDirty=true;$('payRows').insertAdjacentHTML('beforeend',payRow({name:'',info:''}));$$('.pn').pop().focus()},'pay-del':e=>{setDirty=true;e.closest('.payr').remove()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled){if(b.tagName==='BUTTON'&&b.type==='submit')e.preventDefault();A[b.dataset.act]?.(b)}
  else if(e.target.tagName==='DIALOG'&&e.target.id==='dCart')e.target.close()});
$('dBan').addEventListener('cancel',e=>{e.preventDefault();closeBan()});
$('dEdit').addEventListener('cancel',e=>{e.preventDefault();closeEdit()});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.id;if(f==='logF')login();if(f==='passF')changePass();if(f==='checkF')sendOrder();if(f==='editF')saveEdit();if(f==='banF')saveBan();if(f==='ordF')saveOrder();
  if(f==='catF'){const name=$('cNew').value.trim();if(!name)return;if(cats.some(c=>c.name===name))return toast(T('يوجد قسم بهذا الاسم'));saveCats([...cats,{id:'c'+rid(),name,icon:$('cIcon').value}],T('أُضيف القسم')).then(ok=>ok&&($('cNew').value=''))}
  if(f==='setF'){const pays=$$('.payr').map(r=>({name:r.querySelector('.pn').value.trim(),info:r.querySelector('.pi').value.trim(),name_en:r.querySelector('.pn2').value.trim(),info_en:r.querySelector('.pi2').value.trim()})).filter(x=>x.name);save(()=>db.doc('config/store').set({cur:$('sCur').value.trim(),contact:$('sContact').value.trim(),epic:$('sEpic').value.trim(),pays}),T('حُفظت الإعدادات')).then(ok=>{if(ok){setDirty=false;drawSetup()}})}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='q'){if(view!=='store')location.hash='store';drawStore()}else if(t.id==='need'){sel.need=t.value;$('needE').textContent=''}else if(t.id==='aq'){shownAll=60;drawProducts()}else if(t.id==='oq')drawOrders();else if(t.closest('#setF'))setDirty=true;
  else if(ban&&t.id.startsWith('b-')){ban[t.id.slice(2)]=t.type==='checkbox'?t.checked:t.value;banPrev()}else if(draft&&t.id.startsWith('e-')){draft[t.id.slice(2)]=t.type==='checkbox'?t.checked:/^e-(platform|region)$/.test(t.id)?canon(t.value):t.value;if(t.id==='e-via'){if(t.value==='gift'&&!draft.needs)draft.needs=NEED;if(t.value==='code'&&draft.needs===NEED)draft.needs='';$('e-needs').value=draft.needs}$('er-name').textContent=$('er-price').textContent='';preview()}else if(draft&&t.dataset.o){draft.options[+t.dataset.i][t.dataset.o]=t.value;$('er-price').textContent='';preview()}});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;if(['fReg','fSort','fStock'].includes(t.id))drawStore();if(t.id==='lShow')$('lPass').type=t.checked?'text':'password';if(['aCat','aSt'].includes(t.id))drawProducts();if(t.id==='oSt')drawOrders();if(t.id==='file')upload(t.files[0]);if(t.id==='bFile')banFile(t.files[0]);if(d.ban)saveBans(list0().map((b,i)=>i===+d.ban?{...b,active:t.checked}:b),t.checked?T('البنر معروض الآن'):T('أُخفي البنر'));
  if(d.pick){t.checked?picked.add(d.pick):picked.delete(d.pick);drawProducts()}if('pickall'in d){filtered().forEach(p=>t.checked?picked.add(p.id):picked.delete(p.id));drawProducts()}
  if(d.f){const p=P(t),old=p[d.f],v=d.f==='active'?t.checked:d.f==='stock'?int(t.value):num(t.value);if(d.f==='price'&&!v){t.value=old;return toast(T('السعر يجب أن يكون أكبر من صفر'))}const set=x=>save(()=>ref(p.id).update({[d.f]:x}),T('حُفظ'),x===v?()=>set(old??true):null);set(v).then(ok=>{if(!ok){if(d.f==='active')t.checked=!v;else t.value=old}})}
  if(d.catEn)saveCats(cats.map(c=>c.id===d.catEn?{...c,name_en:t.value.trim()}:c),T('حُفظ'));
  if(d.cat){const n=t.value.trim();if(!n)return t.value=catOf(d.cat).name;saveCats(cats.map(c=>c.id===d.cat?{...c,name:n}:c),T('تغيّر اسم القسم'))}});
document.addEventListener('focusout',e=>{for(const [i,f] of[['pList',drawProducts],['cList',drawCats]])if($(i).contains(e.target)&&$(i)._late){$(i)._late=false;setTimeout(f)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-f],[data-cat],[data-cat-en]'))e.target.blur();if(e.key==='Enter'&&e.target.id==='q'){$('products').scrollIntoView();e.target.blur()}});
for(const n of['dragover','dragleave','drop'])document.addEventListener(n,e=>{const z=e.target.closest?.('#drop,#bDrop');if(!z)return;e.preventDefault();z.classList.toggle('over',n==='dragover');if(n==='drop')(z.id==='bDrop'?banFile:upload)(e.dataTransfer.files[0])});

/* ---------- التشغيل ---------- */
function notice(t){$('notice').hidden=!t;$('notice').textContent=t||''}
async function start(){
  const hot=window.claude?.hot;hot?.snapshot(()=>({draft,draftWas,ban,banWas,sel,pid}));
  const slow=setTimeout(()=>notice(T('التحميل أبطأ من المعتاد. تأكد من تسجيل الدخول ومن اتصالك.')),10000);
  if(FB)EZ.onmedia=()=>{draw();if(draft)preview();if(ban&&$('bPrev'))banPrev()};
  const cloud=FB?EZ:window.claude,use=n=>cloud?.use?cloud.use(n).catch(e=>{why(e);return null}):Promise.resolve(null);
  const got=use('user');use('assets').then(a=>{assets=a;if(draft)drawLook();if(ban)drawBanMedia()});
  db=await use('db');user=await got;
  if(!db){clearTimeout(slow);loaded=true;isAdmin=false;notice(FB?T('المتجر غير مربوط بقاعدة البيانات بعد.'):T('سجّل الدخول في Claude لعرض المنتجات وإرسال الطلبات.'));draw();return}
  const fail=e=>{why(e);clearTimeout(slow);notice(T('تعذر تحميل المتجر. أعد فتح الصفحة.'))};
  db.collection('products').onSnapshot(s=>{clearTimeout(slow);notice('');loaded=true;products=s.docs.map(d=>({...d.data(),id:d.id,name:String(d.data().name||'')})).sort((a,b)=>(b.at||0)-(a.at||0));draw()},fail);
  db.doc('config/store').onSnapshot(s=>{if(s.exists){cfg={...cfg,...s.data()};if(!cfg.pays.length&&cfg.pay)cfg.pays=[{name:T('تعليمات الدفع'),info:cfg.pay}]}draw()},why);
  db.doc('config/cats').onSnapshot(s=>{if(s.exists)cats=s.data().list||[];draw()},why);
  db.doc('config/banners').onSnapshot(s=>{banners=s.exists?s.data().list||[]:null;draw()},why);
  isAdmin=!!(await user?.canEdit?.().catch(()=>false));uid=await user?.id?.().catch(()=>null);draw();
  if(uid){db.doc('orders/'+uid).onSnapshot(s=>{mine=s.exists?s.data().list||[]:[];drawMine()},why);db.doc('fulfil/'+uid).onSnapshot(s=>{myFul=s.exists?s.data():{};drawMine()},why)}
  if(isAdmin){if(FB){auth={user:EZ.email(),hash:'fb'};openKey='fb';drawAdmin()}else db.doc('secure/auth').onSnapshot(s=>{auth=s.exists?s.data():null;drawAdmin()},e=>{why(e);auth=null;drawAdmin()});db.collection('orders').onSnapshot(s=>{orders=s.docs.flatMap(d=>(d.data().list||[]).map(o=>({...o,items:Array.isArray(o.items)?o.items:[],_u:d.id}))).sort((a,b)=>b.at-a.at);drawAdmin()},why);
    db.collection('fulfil').onSnapshot(s=>{ful=Object.fromEntries(s.docs.map(d=>[d.id,d.data()]));drawAdmin()},why)}
  hot?.ready?.(d=>{if(d?.draft&&unlocked()){draft=d.draft;draftWas=d.draftWas;showEdit()}if(d?.ban&&unlocked()){ban=d.ban;banWas=d.banWas;showBan()}if(d?.sel&&d.pid===pid){sel=d.sel;draw()}});
}
if(FB){$('kUser').readOnly=true;$('kUser').previousSibling.textContent=T('البريد الإلكتروني')}
route(true);start();
