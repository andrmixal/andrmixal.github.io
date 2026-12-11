/* header layout styles */
(function(){
var css='#lk{display:flex;gap:10px;margin:18px 0 4px;align-items:center}'
+'.lk-down{display:none!important}'
+'#lk .lk{display:inline-flex;align-items:center;gap:7px;padding:6px 14px;border:1px solid #cfd6dd;border-radius:999px;background:#fff;color:#1d1d1f;font:inherit;font-weight:600;font-size:15px;line-height:1.2;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}'
+'#lk .lk:hover:not(:disabled){background:#f2f6fa}'
+'#lk .lk.on{border-color:#2e9e4f;background:#e6f6ea;cursor:default}'
+'#lk .lk:disabled{cursor:default;opacity:.7}'
+'#lk .lk span{font-variant-numeric:tabular-nums}';
css+='.lang a[href^="../zh/"]::before{background:url("data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 11%22><rect width=%2216%22 height=%2211%22 fill=%22%23de2910%22/><polygon points=%223,1.5 3.6,3.3 5.5,3.3 3.95,4.4 4.55,6.2 3,5.1 1.45,6.2 2.05,4.4 0.5,3.3 2.4,3.3%22 fill=%22%23ffde00%22/></svg>")}';
css+='header .t{display:flex;align-items:center;flex-wrap:wrap;row-gap:6px;gap:10px;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}header .t #lk{margin:0 0 0 auto;gap:10px;flex:none}header .t #lk .lk{padding:0 12px;height:32px;min-width:44px;box-sizing:border-box;font-size:14px;gap:5px;justify-content:center}header .t .lg{flex:none}header .t{white-space:nowrap}@media(max-width:480px){header .t{font-size:14px;gap:8px}header .t .lg{height:24px!important;margin-right:5px!important}header .t #lk{gap:8px}header .t #lk .lk{padding:0 8px;height:26px;min-width:36px;font-size:12px;gap:3px;justify-content:center}}';
css+='.hrow{position:relative;display:flex;justify-content:center;align-items:center;margin-top:8px;min-height:40px}.hrow .hb{position:absolute;left:0;top:50%;transform:translateY(-50%)}.hrow .dlb{position:absolute;right:0;top:50%;transform:translateY(-50%)}.hrow .mb,.hrow .hb,.hrow .dlb{margin:0!important;float:none!important}@media(max-width:480px){.hrow{min-height:36px}.hrow .mb{font-size:12px!important;line-height:34px!important;padding:0 8px!important;height:36px!important}.hrow .dlb{font-size:11px!important;line-height:34px!important;padding:0 6px!important;height:36px!important;white-space:nowrap!important}html[lang=fr] .hrow .dlb{font-size:10px!important;padding:0 5px!important}}';
css+='.hb{display:inline-block;box-sizing:border-box;width:40px;height:40px;padding:0;vertical-align:top;margin:8px 0 0 8px;text-decoration:none;border:0;border-radius:50%;background:transparent}.hb img{display:block;width:100%;height:100%}@media(max-width:480px){.hb{width:36px;height:36px;margin-left:6px}header .dlb{padding:0 10px;font-size:14px}header .mb{padding:0 10px}}';
css+='header .t a.hc{margin-left:auto!important;flex:none}';
var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
})();

/* external links: modal viewer with top bar (same look as the PDF viewer) */
(function(){
var NOFRAME={'site-likes.andrmixal.workers.dev':1,'www.google.com':1,'maps.google.com':1,'youtu.be':1,'www.youtube.com':1,'youtube.com':1,'m.youtube.com':1,'www.klinikum-hochsauerland.de':1,'lnkd.in':1,'www.linkedin.com':1,'linkedin.com':1,'www.facebook.com':1,'facebook.com':1,'m.facebook.com':1,'www.swisstransfer.com':1,'swisstransfer.com':1,'t.me':1,'nszu.gov.ua':1,'www.nszu.gov.ua':1,'esu.com.ua':1,'www.medevac-ukraine.com':1,'wetransfer.com':1,'www.wetransfer.com':1,'we.tl':1,'github.com':1,'drive.google.com':1,'www.ejves.com':1,'koslow.com':1,'www.koslow.com':1,'esvs.org':1,'www.esvs.org':1,'edata.e-health.gov.ua':1};
var OWN={'andrmixal.github.io':1,'andrmix.eu.org':1,'www.andrmix.eu.org':1};
var TR={
 uk:['Закрити','У новій вкладці'],ru:['Закрыть','В новой вкладке'],en:['Close','Open in new tab'],
 de:['Schließen','In neuem Tab öffnen'],fr:['Fermer','Ouvrir dans un nouvel onglet'],
 pl:['Zamknij','Otwórz w nowej karcie'],bg:['Затвори','Отвори в нов раздел'],
 ja:['閉じる','新しいタブで開く'],zh:['关闭','在新标签页打开'],tr:['Kapat','Yeni sekmede aç']};
function ytId(u){try{var x=new URL(u);var hn=x.hostname.toLowerCase();if(hn==='youtu.be')return x.pathname.split('/')[1]||null;if(/(^|\.)youtube\.com$/.test(hn)&&x.pathname==='/watch')return x.searchParams.get('v');}catch(x){}return null;}
var L=(document.documentElement.lang||'en').split('-')[0];var T=TR[L]||TR.en;
var css='#xlk{position:fixed;inset:0;z-index:99999;background:#e8e8ea;display:none;flex-direction:column}'
+'#xlk.open{display:flex}'
+'#xlk .bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 8px;background:#f5f5f7;border-bottom:1px solid #ddd;flex:none}'
+'#xlk .btn{display:inline-flex;align-items:center;justify-content:center;font:600 14px/30px system-ui,Arial,sans-serif;height:32px;padding:0 12px;box-sizing:border-box;border-radius:6px;text-decoration:none;white-space:nowrap;cursor:pointer;border:1px solid #4a6ea6;touch-action:manipulation}'
+'#xlk .cls{background:#4a6ea6;color:#fff}'
+'#xlk .nt{background:#fff;color:#0b57d0}'
+'#xlk .hm{flex:1;display:flex;justify-content:center;align-items:center}'
+'#xlk .hm img{display:block;width:32px;height:32px;border:2px solid #a97c1b;border-radius:50%;box-sizing:border-box}'
+'#xlk iframe{flex:1;width:100%;border:0;background:#fff}'
+'@media(max-width:700px){#xlk .btn{height:44px;line-height:42px;font-size:16px;padding:0 16px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var box=null,fr=null,pushed=false;
function build(){
 box=document.createElement('div');box.id='xlk';
 var bar=document.createElement('div');bar.className='bar';
 var cls=document.createElement('button');cls.type='button';cls.className='btn cls';cls.textContent='✕ '+T[0];
 var hm=document.createElement('a');hm.className='hm';hm.href='/'+L+'/index.html';
 var HMT={uk:'Головна',ru:'Главная',en:'Home',de:'Startseite',fr:'Accueil',pl:'Strona główna',bg:'Начало',ja:'ホーム',zh:'首页',tr:'Ana sayfa'};
 hm.title=HMT[L]||HMT.en;hm.setAttribute('aria-label',hm.title);
 var hmi=document.createElement('img');hmi.src='/img/home.svg';hmi.alt='';hm.appendChild(hmi);
 bar.appendChild(cls);bar.appendChild(hm);
 fr=document.createElement('iframe');fr.setAttribute('allow','fullscreen');
 box.appendChild(bar);box.appendChild(fr);
 cls.onclick=function(){close(true);};
 document.body.appendChild(box);
}
function open(url,host){
 if(!box)build();
 fr.src=url;box.querySelector('.nt').href=url;
 box.classList.add('open');document.body.style.overflow='hidden';
 if(!pushed){try{history.pushState({xlk:1},'');pushed=true;}catch(x){}}
}
function close(byBtn){
 if(!box||!box.classList.contains('open'))return;
 box.classList.remove('open');fr.src='about:blank';document.body.style.overflow='';
 if(byBtn&&pushed){pushed=false;try{history.back();}catch(x){}}
 else pushed=false;
}
window.addEventListener('popstate',function(){close(false);});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close(true);});
document.addEventListener('click',function(e){
 if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
 if(box&&box.contains(a))return;
 var h=a.getAttribute('href')||'';
 if(a.classList&&(a.classList.contains('vcard')||a.classList.contains('swv')))return;
 if(a.classList&&a.classList.contains('vcard'))return;
 if(!/^https?:\/\//i.test(h)||a.hasAttribute('download'))return;
 var host;try{host=new URL(h).hostname.toLowerCase();}catch(x){return;}
 if(host===location.hostname.toLowerCase()||OWN[host])return;
 var yid=ytId(h);
 if(yid){e.preventDefault();open('https://www.youtube-nocookie.com/embed/'+yid+'?rel=0','youtube.com');return;}
 if(NOFRAME[host]){a.target='_blank';a.rel='noopener';return;}
 e.preventDefault();open(h,host);
});
document.addEventListener('DOMContentLoaded',function(){
 document.querySelectorAll('a[href^="http"]').forEach(function(a){
  try{var host=new URL(a.href).hostname.toLowerCase();}catch(x){return;}
  if(a.classList&&a.classList.contains('swv'))return;
  if(NOFRAME[host]&&!OWN[host]&&!ytId(a.href)){a.target='_blank';a.rel='noopener';}
 });
});
})();

/* keep list position when a collapsible card closes */
document.addEventListener('toggle',function(e){
 var d=e.target;
 if(!d||d.tagName!=='DETAILS'||d.open)return;
 var r=d.getBoundingClientRect();
 if(r.top<0||r.top>window.innerHeight*0.6) d.scrollIntoView({block:'start'});
},true);
