import * as pdfjsLib from '/js/pdf.min.mjs';
pdfjsLib.GlobalWorkerOptions.workerSrc = '/js/pdf.worker.min.mjs';
var L={en:["Back","Download","Print","Loading…","Could not display the PDF. Use Download or Print.","Page %d of %d"],uk:["Назад","Скачати","Друкувати","Завантаження…","Не вдалося показати PDF. Скористайтеся «Скачати» або «Друкувати».","Сторінка %d з %d"],ru:["Назад","Скачать","Распечатать","Загрузка…","Не удалось показать PDF. Воспользуйтесь «Скачать» или «Распечатать».","Страница %d из %d"],de:["Zurück","Herunterladen","Drucken","Wird geladen…","PDF konnte nicht angezeigt werden. Bitte „Herunterladen“ oder „Drucken“ verwenden.","Seite %d von %d"],tr:["Geri","İndir","Yazdır","Yükleniyor…","PDF gösterilemedi. „İndir“ veya „Yazdır“ kullanın.","Sayfa %d / %d"],fr:["Retour","Télécharger","Imprimer","Chargement…","Impossible d'afficher le PDF. Utilisez « Télécharger » ou « Imprimer ».","Page %d sur %d"],bg:["Назад","Изтегляне","Печат","Зареждане…","PDF не може да се покаже. Ползвайте „Изтегляне“ или „Печат“.","Страница %d от %d"],pl:["Wstecz","Pobierz","Drukuj","Wczytywanie…","Nie udało się wyświetlić PDF. Użyj „Pobierz“ lub „Drukuj“.","Strona %d z %d"],zh:["返回","下载","打印","加载中…","无法显示 PDF。请使用“下载”或“打印”。","第 %d 页 / 共 %d 页"],ja:["戻る","ダウンロード","印刷","読み込み中…","PDF を表示できませんでした。「ダウンロード」または「印刷」をご利用ください。","%d ページ / 全 %d ページ"]};
var q=new URLSearchParams(location.search);
var f=q.get('f')||'';
if(!/^[A-Za-z0-9\/_.()% ,''+-]+\.pdf$/i.test(f)||f.indexOf('..')>=0){throw new Error('bad file');}
var lang=(q.get('lang')||'en');if(!L[lang])lang='en';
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
    var file=new File([b],name,{type:'application/pdf'});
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
var back='/'+lang+'/index.html';
var ml=f.match(/^letters\/files\/(\d+)\//);
var mr=f.match(/^replies\/files\/(reply-\d+)\.pdf$/);
if(ml){back='/'+lang+'/letter-'+ml[1]+'.html';}
else if(mr){back='/'+lang+'/'+mr[1]+'.html';}
else if(f.indexOf('files/blind/')===0){back='/'+lang+'/blind.html';}
else if(f.indexOf('files/')===0){back='/'+lang+'/documents.html';}
bk.href=back;
bk.onclick=function(e){if(document.referrer&&document.referrer.indexOf(location.origin)===0&&history.length>1){e.preventDefault();history.back();}};
var doc=document.getElementById('doc');
if(f.indexOf('files/blind/')===0){
  try{
    var rm=await fetch('/files/blind/manifest.json');var man=await rm.json();
    var base=name.replace(/_[a-z]{2}-[0-9a-f]{8}\.pdf$/,'');
    if(man[base]){
      var NL={uk:'\u0423\u043a\u0440\u0430\u0457\u043d\u0441\u044c\u043a\u0430',en:'English',ru:'\u0420\u0443\u0441\u0441\u043a\u0438\u0439',de:'Deutsch',fr:'Fran\u00e7ais',pl:'Polski',bg:'\u0411\u044a\u043b\u0433\u0430\u0440\u0441\u043a\u0438',tr:'T\u00fcrk\u00e7e',ja:'\u65e5\u672c\u8a9e',zh:'\u4e2d\u6587'};
      var bar=document.getElementById('bar'),sp=bar.querySelector('.sp');
      ['uk','en','ru','de','fr','pl','bg','tr','ja','zh'].forEach(function(l){
        if(!man[base][l])return;
        var a=document.createElement('a');
        a.className='btn s';a.textContent=NL[l];
        a.href='/viewer.html?f=files/blind/'+man[base][l]+'&lang='+l;
        if(man[base][l]===name){a.style.background='#fe368c';a.style.color='#1d1d1f';a.style.borderColor='#1d1d1f';}
        bar.insertBefore(a,sp);
      });
    }
  }catch(e){}
}
async function render(){
  var pdf=await pdfjsLib.getDocument(url).promise;
  st.textContent='';
  var dpr=Math.min(window.devicePixelRatio||1,2);
  for(var n=1;n<=pdf.numPages;n++){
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
render().then(function(){rdone=true;}).catch(function(e){st.textContent=L[lang][4];});
