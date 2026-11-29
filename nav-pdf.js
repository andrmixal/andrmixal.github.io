(function(){
var LB={ru:['← Назад к документам','Скачать','Открыть PDF отдельно'],uk:['← Назад до документів','Завантажити','Відкрити PDF окремо'],en:['← Back to documents','Download','Open PDF separately'],de:['← Zurück zu den Dokumenten','Herunterladen','PDF separat öffnen'],tr:['← Belgelere dön','İndir','PDF\'yi ayrı aç'],fr:['← Retour aux documents','Télécharger','Ouvrir le PDF séparément'],bg:['← Назад към документите','Изтегли','Отвори PDF отделно'],pl:['← Wróć do dokumentów','Pobierz','Otwórz PDF osobno']};
var m=location.pathname.match(/\/(ru|uk|en|de|tr|fr|bg|pl)\/([^\/]*)$/);
if(!m)return;
var L=m[1],cur=m[2],T=LB[L];
// PDF links -> wrapper page with a way back
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
 if(e.metaKey||e.ctrlKey||e.shiftKey||a.hasAttribute('download'))return;
 var h=a.getAttribute('href');
 if(!/^\.\.\/files\/[^?#]*\.pdf$/i.test(h))return;
 e.preventDefault();
 location.href='../viewer.html?l='+L+'&b='+encodeURIComponent(cur+location.hash)+'&f='+encodeURIComponent(h.replace('../',''));
},true);
// image viewer: add a visible back button
new MutationObserver(function(ms){ms.forEach(function(r){r.addedNodes.forEach(function(n){
 if(n.nodeType===1&&n.style&&n.style.zIndex==='9999'&&!n.querySelector('.bkb')){
  var b=document.createElement('button');b.className='bkb';b.textContent=T[0];
  b.style.cssText='position:absolute;bottom:52px;left:50%;transform:translateX(-50%);background:#fff;color:#000;border:0;border-radius:22px;white-space:nowrap;padding:10px 18px;font-size:16px;font-weight:600;z-index:2';
  b.onclick=function(ev){ev.stopPropagation();var x=n.querySelector('.x');if(x)x.click();};
  n.appendChild(b);
  var x=n.querySelector('.x');if(x){x.style.cssText+=';width:56px;height:56px;font-size:36px;background:rgba(255,255,255,.2);border-radius:0 0 0 12px;z-index:2';}
 }});});}).observe(document.body,{childList:true});
})();
