'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const ART=window.ART||[], EVENTS=window.EVENTS||[], MEDIA=window.MEDIA||{}, AWARDS=window.AWARDS||[];
const PHONE='+989144080240', IG='https://www.instagram.com/banoo_moarag_gandom/';
const CAT=['همه آثار','تابلوها','آینه‌ها','ساعت‌ها','سینی و ظروف','جعبه و کیف','زیورآلات و آویزها','آثار حجمی و دکور','نورپردازی هنری'];
const page=document.body.dataset.page;
const byId=id=>ART.find(a=>a.id===Number(id));
const getParams=()=>new URLSearchParams(location.search);
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nav=$('.menu'); nav?.addEventListener('click',()=>{let open=$('.links').classList.toggle('open');nav.setAttribute('aria-expanded',String(open));});
function notify(msg){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),3500)}
function artCard(a,shop=false){return `<article class="art-card"><a href="artwork.html?id=${a.id}" aria-label="مشاهده ${safe(a.title)}"><div class="art-image"><img src="${a.image}" alt="${safe(a.title)}" loading="lazy" decoding="async" width="${a.width}" height="${a.height}"></div><div class="art-meta"><div><h3>${safe(a.title)}</h3><small>${safe(a.category)}${shop?' · قیمت با استعلام':''}</small></div><span class="view-label">مشاهده</span></div></a>${shop?`<button class="chip" data-add="${a.id}">استعلام و سفارش</button>`:''}</article>`}
function eventCard(e){const img=e.photos?.[0]?.[0],src=MEDIA[img];return `<article class="event-card"><a href="exhibition.html?id=${e.id}">${src?`<img src="${src}" alt="${safe(e.title)}" loading="lazy">`:`<div class="event-img-placeholder">${safe(e.place)}</div>`}</a><div class="event-body"><span class="date">${safe(e.date)}</span><h3><a href="exhibition.html?id=${e.id}">${safe(e.title)}</a></h3><p>${safe(e.place)}</p><a class="text-link" href="exhibition.html?id=${e.id}">جزئیات نمایشگاه</a></div></article>`}
function photoCard([id,label]){const src=MEDIA[id];return src?`<figure><button data-zoom="${src}" data-caption="${safe(label)}" aria-label="بزرگنمایی ${safe(label)}"><img src="${src}" alt="${safe(label)}" loading="lazy"></button><figcaption>${safe(label)}</figcaption></figure>`:''}
function videoCard([id,title]){return `<article class="video-card"><video controls preload="none" playsinline poster="assets/events/${id}.jpg" aria-label="${safe(title)}"><source src="assets/events/${id}.mp4" type="video/mp4"></video><h3>${safe(title)}</h3></article>`}
function shortlist(){try{return JSON.parse(localStorage.getItem('bekr-cart')||'[]').filter(id=>byId(id))}catch{return []}}
function putList(ids){try{localStorage.setItem('bekr-cart',JSON.stringify(ids))}catch{}updateCount()}
function updateCount(){const c=$('#cart-count');if(c)c.textContent=fa(shortlist().length)}
function add(id){id=Number(id);const items=shortlist();if(!items.includes(id)){items.push(id);putList(items)}location.href='order.html'}
updateCount();
document.addEventListener('click',e=>{const btn=e.target.closest('[data-add]');if(btn)add(btn.dataset.add);const b=e.target.closest('[data-zoom]');if(b){const d=$('#lightbox');d.querySelector('img').src=b.dataset.zoom;d.querySelector('img').alt=b.dataset.caption||'تصویر اثر';d.querySelector('p').textContent=b.dataset.caption||'';d.showModal()}});
$('#lightbox .close')?.addEventListener('click',()=>$('#lightbox').close());$('#lightbox')?.addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
if(page==='home'){
 $('#selected-art').innerHTML=[175,130,178,69,87,212,183,36].map(byId).filter(Boolean).map(a=>artCard(a)).join('');
 const tile=[['تابلوها',69],['آینه‌ها',191],['ساعت‌ها',183],['سینی و ظروف',212],['جعبه و کیف',54],['زیورآلات و آویزها',115],['آثار حجمی و دکور',68],['نورپردازی هنری',26]];
 $('#category-grid').innerHTML=tile.map(([cat,id])=>`<a class="category-tile" href="gallery.html?category=${encodeURIComponent(cat)}"><img alt="${safe(byId(id).title)}" src="${byId(id).image}" loading="lazy"><span>${cat}</span></a>`).join('');
 $('#home-exhibitions').innerHTML=['green','laleh','international-1403'].map(id=>EVENTS.find(e=>e.id===id)).map(eventCard).join('');
}
if(page==='gallery'||page==='shop'){
 let cat=getParams().get('category')||'همه آثار';if(!CAT.includes(cat))cat='همه آثار';let count=24,q='';
 const norm=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[‌\s]+/g,'');
 const filter=$('#filters'),grid=$('#art-grid'),search=$('#search'),more=$('#more'),counter=$('#count');
 function draw(){
  filter.innerHTML=CAT.map(c=>`<button class="chip ${c===cat?'active':''}" aria-pressed="${c===cat}" data-cat="${safe(c)}">${c}</button>`).join('');
  const subset=ART.filter(a=>(cat==='همه آثار'||a.category===cat)&&(!q||norm([a.title,a.category,a.theme,a.id,fa(a.id)].join(' ')).includes(norm(q))));
  counter.textContent=fa(subset.length)+' اثر';grid.innerHTML=subset.slice(0,count).map(a=>artCard(a,page==='shop')).join('')||'<p class="empty">اثری با این جست‌وجو پیدا نشد.</p>';more.hidden=subset.length<=count;
 }
 filter.addEventListener('click',e=>{let b=e.target.closest('[data-cat]');if(b){cat=b.dataset.cat;count=24;const p=new URL(location.href);if(cat==='همه آثار')p.searchParams.delete('category');else p.searchParams.set('category',cat);history.replaceState({},'',p);draw()}});
 search.addEventListener('input',()=>{q=search.value;count=24;draw()});more.addEventListener('click',()=>{count+=24;draw()});draw();
}
if(page==='artwork'){
 let a=byId(getParams().get('id'));const container=$('#detail');if(!a){container.innerHTML='<div class="empty">این اثر پیدا نشد. <a class="text-link" href="gallery.html">بازگشت به گالری</a></div>'}
 else{
  document.title=a.title+' | آفرینش زرنگار بکر';container.innerHTML=`<div class="breadcrumbs"><a href="gallery.html">گالری</a> / <a href="gallery.html?category=${encodeURIComponent(a.category)}">${safe(a.category)}</a> / ${safe(a.title)}</div><div class="detail-grid"><div><div class="detail-photo"><img id="detail-image" data-zoom="${a.image}" data-caption="${safe(a.title)}" src="${a.image}" alt="${safe(a.title)}"></div>${a.more.length?`<div class="thumbnails">${[a.image,...a.more].map(p=>`<button data-thumb="${p}" aria-label="نمای دیگر"><img src="${p}" alt="نمای دیگر ${safe(a.title)}"></button>`).join('')}</div>`:''}</div><div class="detail-info"><span class="kicker">${safe(a.category)} · BEKR</span><h1>${safe(a.title)}</h1><p>اثری از مجموعه معرق ساقه گندم مینا آندیده، بانوی گندم.</p><ul class="details-list"><li>شناسه اثر <strong dir="ltr">BEKR-${String(a.id).padStart(3,'0')}</strong></li><li>هنرمند <strong>مینا آندیده</strong></li><li>دسته‌بندی <strong>${safe(a.category)}</strong></li><li>قیمت و موجودی <strong>نیازمند استعلام</strong></li></ul><div class="cta-row"><button class="btn" data-add="${a.id}">درخواست سفارش این اثر</button><a class="btn light" href="tel:${PHONE}">تماس با هنرمند</a></div><p class="notice">عنوان اثر توصیفی است. ابعاد، قیمت و امکان ساخت یا تهیه اثر با هماهنگی هنرمند مشخص می‌شود.</p></div></div><div class="section"><div class="section-head"><h2>آثار دیگر</h2><a class="text-link" href="gallery.html?category=${encodeURIComponent(a.category)}">همه آثار این دسته</a></div><div class="art-grid">${ART.filter(b=>b.category===a.category&&b.id!==a.id).slice(0,4).map(b=>artCard(b)).join('')}</div></div>`;
  $$('[data-thumb]').forEach(b=>b.addEventListener('click',()=>{const img=$('#detail-image');img.src=b.dataset.thumb;img.dataset.zoom=b.dataset.thumb}));
 }
}
if(page==='exhibitions')$('#events-grid').innerHTML=EVENTS.map(eventCard).join('');
if(page==='exhibition'){
 let e=EVENTS.find(e=>e.id===getParams().get('id')),container=$('#event-detail');if(!e)container.innerHTML='<p class="empty">نمایشگاه پیدا نشد. <a href="exhibitions.html" class="text-link">بازگشت به نمایشگاه‌ها</a></p>';else{
 document.title=e.title+' | آفرینش زرنگار بکر';container.innerHTML=`<div class="breadcrumbs"><a href="exhibitions.html">نمایشگاه‌ها</a> / ${safe(e.title)}</div><div class="page-head"><span class="kicker">${safe(e.date)} · ${safe(e.place)}</span><h1>${safe(e.title)}</h1><p>${safe(e.desc)}</p></div>${e.photos.length?`<div class="section"><h2>آلبوم تصاویر</h2><div class="gallery-photos" style="margin-top:24px">${e.photos.map(photoCard).join('')}</div></div>`:'<div class="notice" style="margin:30px 0">تصاویر این رویداد هنوز به آرشیو اضافه نشده‌اند.</div>'}${e.videos?.length?`<div class="section"><h2>ویدیوهای نمایشگاه</h2><div class="video-grid" style="margin-top:24px">${e.videos.map(videoCard).join('')}</div></div>`:''}<div class="section"><div class="section-head"><h2>نمایشگاه‌های دیگر</h2><a class="text-link" href="exhibitions.html">آرشیو کامل</a></div><div class="events-grid">${EVENTS.filter(x=>x.id!==e.id&&x.photos.length).slice(0,3).map(eventCard).join('')}</div></div>`;
 }
}
if(page==='awards'){$('#awards-grid').innerHTML=AWARDS.slice(0,8).map(photoCard).join('');$('#attendance-grid').innerHTML=AWARDS.slice(8).map(photoCard).join('');$('#award-video').innerHTML=videoCard(['award','مراسم تقدیر جشنواره هنرهای سبز'])}
if(page==='media'){
 $('#media-photos').innerHTML=[['1949','مصاحبه رسانه‌ای نمایشگاه بین‌المللی تبریز'],['2800','پوشش تصویری نمایشگاه پارک لاله'],['2925','دیدار مسئولان در پارک لاله'],['2928','عکس یادگاری در غرفه'],['7821','بازدید در جشنواره یلدای ارس']].map(photoCard).join('');
 $('#media-videos').innerHTML=[['video-7391','گزارش نمایشگاه تهران'],['video-8945','گزارش تصویری نمایشگاه تبریز'],['video-7360','بازدید مسئولان دانشگاه هنر'],['video-7349','معرفی آثار در غرفه دانشگاه هنر'],['award','مراسم تقدیر جشنواره هنرهای سبز']].map(videoCard).join('');
}
function prepareForm(form,kind){
 form.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(form);const items=shortlist().map(byId);let lines=['سلام و عرض ادب،',kind==='order'?'برای استعلام و سفارش آثار بکر پیام می‌دهم.':kind==='course'?'برای دریافت اطلاعات آموزش معرق ساقه گندم پیام می‌دهم.':'برای ارتباط با بانوی گندم پیام می‌دهم.'];
 if(kind==='order'&&items.length)lines.push('آثار موردنظر:',...items.map(a=>'- '+a.title+' (BEKR-'+String(a.id).padStart(3,'0')+')'));
 for(const [k,v] of fd.entries())if(v.trim())lines.push(k+': '+v.trim());const message=lines.join('\n');$('#message-output').textContent=message;$('#message-result').hidden=false;$('#sms-link').href='sms:'+PHONE+'?body='+encodeURIComponent(message);$('#copy-message').onclick=async()=>{try{await navigator.clipboard.writeText(message);notify('متن پیام کپی شد.')}catch{const t=document.createElement('textarea');t.value=message;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove();notify('متن پیام کپی شد.')}};$('#message-result').scrollIntoView({behavior:'smooth',block:'nearest'});
 })
}
if(page==='order'){
 const initial=Number(getParams().get('id'));if(byId(initial)&&!shortlist().includes(initial))putList([...shortlist(),initial]);
 const mode=getParams().get('type');if(mode==='custom')$('#order-type').value='ساخت اختصاصی';
 function drawList(){const items=shortlist().map(byId);$('#order-list').innerHTML=items.map(a=>`<div class="collection-row"><img src="${a.image}" alt="${safe(a.title)}"><a href="artwork.html?id=${a.id}">${safe(a.title)} <small class="muted" dir="ltr">BEKR-${String(a.id).padStart(3,'0')}</small></a><button type="button" data-remove="${a.id}">حذف</button></div>`).join('')||'<p class="notice">هنوز اثری انتخاب نکرده‌اید. می‌توانید سفارش اختصاصی بدهید یا از گالری اثر انتخاب کنید.</p>';$$('[data-remove]').forEach(b=>b.addEventListener('click',()=>{putList(shortlist().filter(id=>id!==Number(b.dataset.remove)));drawList()}));}
 drawList();prepareForm($('#message-form'),'order');
}
if(page==='contact')prepareForm($('#message-form'),'contact');
if(page==='education')prepareForm($('#message-form'),'course');

// Resolve metadata under any repository prefix without a configured hostname.
(()=>{
 const artwork=page==='artwork' && byId(getParams().get('id'));
 const event=page==='exhibition' && EVENTS.find(e=>e.id===getParams().get('id'));
 const item=artwork||event;
 const url=new URL(location.pathname,location.href);
 if(item)url.searchParams.set('id',item.id);
 if(!item && ['artwork','exhibition'].includes(page)){
   const meta=document.createElement('meta');meta.name='robots';meta.content='noindex';document.head.append(meta);return;
 }
 const canonical=document.createElement('link');canonical.rel='canonical';canonical.href=url.href;document.head.append(canonical);
 const tag=document.createElement('meta');tag.setAttribute('property','og:url');tag.content=url.href;document.head.append(tag);
 const image=artwork?.image||MEDIA[event?.photos?.[0]?.[0]]||'assets/logo.webp';
 $('[property="og:image"]').content=new URL(image,location.href).href;
 const ld=$('script[type="application/ld+json"]'), data=JSON.parse(ld.textContent);
 data.url=url.href;
 if(item){
   const desc=artwork ? item.title+'، از مجموعه '+item.category+'، معرق ساقه گندم مینا آندیده، شناسه BEKR-'+String(item.id).padStart(3,'0') : [item.desc,item.place,item.date].join(' · ');
   $('[name="description"]').content=$('[property="og:description"]').content=desc;
   $('[property="og:title"]').content=document.title;
   if(image!=='assets/logo.webp')$('[property="og:image:alt"]').content=item.title;
   data.name=document.title;data.description=desc;
   data.mainEntity=artwork ? {'@type':'VisualArtwork',name:item.title,image,creator:data.about,artMedium:'ساقه گندم',identifier:'BEKR-'+String(item.id).padStart(3,'0')} : {'@type':'ImageGallery',name:item.title,description:desc,image:item.photos.map(([id])=>MEDIA[id])};
 }
 if(page==='gallery'||page==='exhibitions'){
   const arts=page==='gallery';
   data.mainEntity={'@type':'ItemList',itemListElement:(arts?ART:EVENTS).map((a,i)=>({'@type':'ListItem',position:i+1,name:a.title,url:(arts?'artwork':'exhibition')+'.html?id='+a.id}))};
 }
 ld.textContent=JSON.stringify(data);
})();
