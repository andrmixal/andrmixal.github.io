import * as pdfjsLib from '/js/pdf.min.mjs';
pdfjsLib.GlobalWorkerOptions.workerSrc = '/js/pdf.worker.min.mjs';
var L={en:["Back","Download","Print","Loading…","Could not display the PDF. Use Download or Print.","Page %d of %d"],uk:["Назад","Скачати","Друкувати","Завантаження…","Не вдалося показати PDF. Скористайтеся «Скачати» або «Друкувати».","Сторінка %d з %d"],ru:["Назад","Скачать","Распечатать","Загрузка…","Не удалось показать PDF. Воспользуйтесь «Скачать» или «Распечатать».","Страница %d из %d"],de:["Zurück","Herunterladen","Drucken","Wird geladen…","PDF konnte nicht angezeigt werden. Bitte „Herunterladen“ oder „Drucken“ verwenden.","Seite %d von %d"],tr:["Geri","İndir","Yazdır","Yükleniyor…","PDF gösterilemedi. „İndir“ veya „Yazdır“ kullanın.","Sayfa %d / %d"],fr:["Retour","Télécharger","Imprimer","Chargement…","Impossible d'afficher le PDF. Utilisez « Télécharger » ou « Imprimer ».","Page %d sur %d"],bg:["Назад","Изтегляне","Печат","Зареждане…","PDF не може да се покаже. Ползвайте „Изтегляне“ или „Печат“.","Страница %d от %d"],pl:["Wstecz","Pobierz","Drukuj","Wczytywanie…","Nie udało się wyświetlić PDF. Użyj „Pobierz“ lub „Drukuj“.","Strona %d z %d"],zh:["返回","下载","打印","加载中…","无法显示 PDF。请使用“下载”或“打印”。","第 %d 页 / 共 %d 页"],ja:["戻る","ダウンロード","印刷","読み込み中…","PDF を表示できませんでした。「ダウンロード」または「印刷」をご利用ください。","%d ページ / 全 %d ページ"]};
var NT={uk:'\u041f\u0435\u0440\u0435\u043a\u043b\u0430\u0434\u0443 \u043d\u0435\u043c\u0430\u0454',en:'No translation',ru:'\u041f\u0435\u0440\u0435\u0432\u043e\u0434\u0430 \u043d\u0435\u0442',de:'Keine \u00dcbersetzung',fr:'Pas de traduction',pl:'Brak t\u0142umaczenia',bg:'\u041d\u044f\u043c\u0430 \u043f\u0440\u0435\u0432\u043e\u0434',tr:'\u00c7eviri yok',ja:'\u7ffb\u8a33\u304c\u3042\u308a\u307e\u305b\u3093',zh:'\u6682\u65e0\u7ffb\u8bd1'};
function setNote(l){
  var nt=document.getElementById('nt');if(!nt)return;
  nt.textContent='';
  if(!own||l===own){nt.hidden=true;return;}
  var a=document.createElement('span');a.textContent=NT[l]||NT.en;nt.appendChild(a);
  if(l!=='en'){var b=document.createElement('span');b.className='nt2';b.textContent=NT.en;nt.appendChild(b);}
  nt.hidden=false;
}
var q=new URLSearchParams(location.search);
var f=q.get('f')||'';
if(!/^[A-Za-z0-9\/_.()% ,''+-]+\.(pdf|jpe?g|png|webp)$/i.test(f)||f.indexOf('..')>=0){throw new Error('bad file');}
var lang=(q.get('lang')||'');
if(!lang){
  try{var rl=(document.referrer||'').match(/\/(uk|en|ru|de|fr|pl|bg|tr|zh|ja)\//);if(rl)lang=rl[1];}catch(e){}
}
if(!L[lang])lang='en';
document.documentElement.lang=lang;
document.getElementById('lbk').textContent=L[lang][0];
document.getElementById('ldl').textContent=L[lang][1];
document.getElementById('lpr').textContent=L[lang][2];
var st=document.getElementById('st');st.textContent=L[lang][3];
var url='/'+f;
var name=f.split('/').pop();
document.title=name;
var dl=document.getElementById('dl');
dl.href=url;dl.setAttribute('download',name);
dl.onclick=async function(e){
  e.preventDefault();
  try{
    var r=await fetch(url);if(!r.ok)throw 0;
    var b=await r.blob();
    var file=new File([b],name,{type:/\.pdf$/i.test(name)?'application/pdf':(/\.png$/i.test(name)?'image/png':'image/jpeg')});
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      try{await navigator.share({files:[file]});return;}
      catch(err){if(err&&err.name==='AbortError')return;}
    }
    var a=document.createElement('a');
    var u=URL.createObjectURL(b);
    a.href=u;a.download=name;
    if('download' in a){
      document.body.appendChild(a);a.click();a.remove();
      setTimeout(function(){URL.revokeObjectURL(u);},4000);
    }else{
      var w=window.open(url,'_blank');if(!w)location.href=url;
    }
  }catch(err){
    var w2=window.open(url,'_blank');if(!w2)location.href=url;
  }
};
var CT={ja:["\u30ea\u30f3\u30af\u3092\u30b3\u30d4\u30fc","\u30b3\u30d4\u30fc\u3057\u307e\u3057\u305f"],en:["Copy link","Copied"],uk:["Копіювати посилання","Скопійовано"],ru:["Копировать ссылку","Скопировано"],de:["Link kopieren","Kopiert"],tr:["Bağlantıyı kopyala","Kopyalandı"],fr:["Copier le lien","Copié"],bg:["Копиране на връзката","Копирано"],pl:["Kopiuj link","Skopiowano"],zh:["复制链接","已复制"]};
var cb=document.getElementById('cp'),cl=document.getElementById('lcp');
var CTX=CT[lang]||CT.en;cl.textContent=CTX[0];
cb.onclick=function(){
  var n=location.origin+encodeURI(url);
  function ok(){cl.textContent=CT[lang][1];setTimeout(function(){var CTX=CT[lang]||CT.en;cl.textContent=CTX[0];},1500);}
  function fb(){var t=document.createElement('textarea');t.value=n;t.setAttribute('readonly','');t.style.position='fixed';t.style.top='0';t.style.left='0';t.style.fontSize='16px';document.body.appendChild(t);t.focus();t.select();t.setSelectionRange(0,n.length);try{document.execCommand('copy');}catch(x){}document.body.removeChild(t);ok();}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(n).then(ok,fb);}else{fb();}
};
var rdone=false;
document.getElementById('pr').onclick=function(){if(rdone){window.print();}};
var bk=document.getElementById('bk');
var HM={en:'Home',uk:'Головна',ru:'Главная',de:'Startseite',tr:'Ana sayfa',fr:'Accueil',bg:'Начало',pl:'Strona główna',zh:'首页',ja:'ホーム'};
var hm=document.getElementById('hm');
hm.href='/'+lang+'/index.html';
var hmt=HM[lang]||HM.en;hm.title=hmt;hm.setAttribute('aria-label',hmt);
var PG='access actions alexianer-2026-11-30 anadolu-2026-08-11 anadolu-2026-12-07 archive avgerinos-2026-09-07 blind case-summary comorbid contact diagnosis dicom discussion-2026 faq index ivanissevich letter-01 letter-13 memorial-2026-08-12 ookl-2026-12-06 publications reply-02 reply-03 reply-04 reply-05 reply-06 request shalimov-2026-12-06 symptoms tck tests timeline usz-2026-11-17 video'.split(' ');
function hasPage(n){return PG.indexOf(n)>=0;}
var ml=f.match(/^letters\/files\/(\d+)\//);
var mr=f.match(/^replies\/files\/(reply-\d+)\.pdf$/);
/* the page that shows this document, when it has one of its own */
var docPage='';
if(mr&&hasPage(mr[1])){docPage=mr[1]+'.html';}
else if(ml&&hasPage('letter-'+ml[1])){docPage='letter-'+ml[1]+'.html';}
/* the page the reader came from, so the language chips stay on the same topic */
var from='';try{from=q.get('from')||'';}catch(e){}
var page=from;
if(!page&&document.referrer){
  try{var rf=new URL(document.referrer);
    if(rf.origin===location.origin){page=rf.pathname.replace(/^\/(uk|en|ru|de|fr|pl|bg|tr|zh|ja)\//,'').replace(/^\//,'');}
  }catch(e){}
}
if(page&&page.indexOf('.')<0)page+='.html';
if(page){var bn=page.replace(/\.html$/,'');if(!hasPage(bn)||bn==='viewer')page='';}
var fallbackPage=docPage||page||'timeline.html';
var back='/'+lang+'/'+fallbackPage;
/* language row: the same chips as on the site pages */
var LANGS=['uk','en','ru','de','fr','pl','bg','tr','zh','ja'];
var NL={uk:'\u0423\u043a\u0440\u0430\u0457\u043d\u0441\u044c\u043a\u0430',en:'English',ru:'\u0420\u0443\u0441\u0441\u043a\u0438\u0439',de:'Deutsch',fr:'Fran\u00e7ais',pl:'Polski',bg:'\u0411\u044a\u043b\u0433\u0430\u0440\u0441\u043a\u0438',tr:'T\u00fcrk\u00e7e',zh:'\u4e2d\u6587',ja:'\u65e5\u672c\u8a9e'};
var fd;try{fd=decodeURIComponent(f);}catch(e){fd=f;}
var orig=fd;
var vers={},own='';
try{
  var man=await (await fetch('/files/manifest.json')).json();
  var key=fd.replace(/\.(pdf|jpe?g|png|webp)$/i,'').replace(/[_-](uk|en|ru|de|fr|pl|bg|tr|ja|zh)(-[0-9a-f]{8})?$/i,'');
  var ent=man[key];
  if(ent){
    LANGS.forEach(function(l){if(ent[l]){vers[l]=ent[l];if(ent[l]===fd)own=l;}});
    if(!ent.uk&&!ent._own&&fd===key+'.pdf'){vers.uk=fd;own='uk';}
    if(ent._own&&!own)own=ent._own;
  }
}catch(e){}
var IMGRE=/\.(jpe?g|png|webp)$/i;
if(!own){var sm=fd.match(/[_-](uk|en|ru|de|fr|pl|bg|tr|ja|zh)(-[0-9a-f]{8})?\.pdf$/i);if(sm)own=sm[1].toLowerCase();}
if(!own&&IMGRE.test(fd))own='uk';
/* the file must match the requested language: never show another language's PDF under this language */
if(lang!==own&&vers[lang]&&vers[lang]!==fd){
  fd=vers[lang];f=fd;orig=fd;own=lang;
  url='/'+fd;name=fd.split('/').pop();document.title=name;
  dl.href=url;dl.setAttribute('download',name);
}
var disp=lang;
setNote(lang);
var bar=document.getElementById('bar'),sp=bar.querySelector('.sp');
var chips={},gen=0;
function chipUrl(l){
  var t=vers[l]||orig;
  return '/viewer.html?f='+encodeURIComponent(t)+'&lang='+l+(vers[l]||l===own?'':'&notr=1')+(page?'&from='+encodeURIComponent(page):'');
}
function paintChips(){
  LANGS.forEach(function(l){
    var a=chips[l];if(!a)return;
    a.href=chipUrl(l);
    var act=(l===disp);
    a.style.background=act?'#1f3a5f':'';a.style.color=act?'#fff':'';a.style.borderColor=act?'#1f3a5f':'';
    if(act){a.setAttribute('aria-current','true');}else{a.removeAttribute('aria-current');}
    a.removeAttribute('title');
  });
}
function uiLang(l){
  document.documentElement.lang=l;
  document.getElementById('lbk').textContent=L[l][0];
  document.getElementById('ldl').textContent=L[l][1];
  document.getElementById('lpr').textContent=L[l][2];
  var h2=document.getElementById('hm');h2.href='/'+l+'/index.html';
  var t=HM[l]||HM.en;h2.title=t;h2.setAttribute('aria-label',t);
  cl.textContent=(CT[l]||CT.en)[0];
  bk.href='/'+l+(orig.indexOf('files/blind/')===0?'/blind.html':'/'+fallbackPage);
}
LANGS.forEach(function(l){
  var a=document.createElement('a');
  a.className='btn s';a.textContent=NL[l];a.setAttribute('hreflang',l);
  a.onclick=function(e){
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;
    e.preventDefault();switchTo(l);
  };
  chips[l]=a;bar.insertBefore(a,sp);
});
paintChips();
bk.onclick=function(e){
  try{
    if(document.referrer&&(new URL(document.referrer)).origin===location.origin&&history.length>1){e.preventDefault();history.back();}
  }catch(x){}
};
async function switchTo(l){
  var g=++gen;
  disp=l;lang=l;
  var t=vers[l]||orig;
  if(vers[l])own=l;
  url='/'+t;
  name=t.split('/').pop();
  document.title=name;
  dl.href=url;dl.setAttribute('download',name);
  uiLang(l);paintChips();setNote(l);
  try{history.replaceState(null,'',chipUrl(l));}catch(e){}
  document.getElementById('doc').innerHTML='';
  st.textContent=L[l][3];
  rdone=false;
  try{await render(g);if(g===gen)rdone=true;}catch(e){if(g===gen)st.textContent=L[l][4];}
}
async function render(g){
  if(IMGRE.test(url.split('?')[0])){
    st.textContent='';
    var iw=document.createElement('div');iw.className='pgw';
    var im=document.createElement('img');im.className='pg';im.alt=name;im.src=url;
    iw.appendChild(im);doc.appendChild(iw);
    if(g!==undefined&&g!==gen)return;
    return;
  }
  var pdf=await pdfjsLib.getDocument(url+(url.indexOf('?')<0?'?':'&')+'v='+Date.now()).promise;
  if(g!==undefined&&g!==gen)return;
  st.textContent='';
  var dpr=Math.min(window.devicePixelRatio||1,2);
  for(var n=1;n<=pdf.numPages;n++){
    if(g!==undefined&&g!==gen)return;
    var page=await pdf.getPage(n);
    var w=document.createElement('div');w.className='pgw';
    var cap=document.createElement('div');cap.className='pgc';cap.textContent=L[lang][5].replace('%d',String(n)).replace('%d',String(pdf.numPages));
    w.appendChild(cap);
    var c=document.createElement('canvas');c.className='pg';w.appendChild(c);doc.appendChild(w);
    var base=page.getViewport({scale:1});
    var cssW=Math.min(c.parentElement.clientWidth,884);
    var vp=page.getViewport({scale:cssW*dpr/base.width});
    c.width=vp.width;c.height=vp.height;
    await page.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;
  }
}
var g0=gen;
render(g0).then(function(){if(g0===gen)rdone=true;}).catch(function(e){if(g0===gen)st.textContent=L[lang][4];});
