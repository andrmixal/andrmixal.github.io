(function(){try{document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.lang a');if(a){var m=(a.getAttribute('href')||'').match(/\/(ru|uk|en|de|tr|fr|bg|pl)\//);if(m)localStorage.setItem('lang_pref',m[1])}})}catch(x){}})();
(function(){
var BK={ru:'← Назад',uk:'← Назад',en:'← Back',de:'← Zurück',tr:'← Geri',fr:'← Retour',bg:'← Назад',pl:'← Wstecz'};
var LB={ru:['← Назад к документам'],uk:['← Назад до документів'],en:['← Back to documents'],de:['← Zurück zu den Dokumenten'],tr:['← Belgelere dön'],fr:['← Retour aux documents'],bg:['← Назад към документите'],pl:['← Wróć do dokumentów']};
var m=location.pathname.match(/\/(ru|uk|en|de|tr|fr|bg|pl)\/([^\/]*)$/);
var L,cur;
if(m){L=m[1];cur='/'+L+'/'+m[2]}
else if(/\/(replies|letters)\/[^\/]*$/.test(location.pathname)){var r=document.referrer.match(/\/(ru|uk|en|de|tr|fr|bg|pl)\//);L=r?r[1]:'ru';cur=location.pathname}
else return;
var T=LB[L];
var HAS_LB=!!document.getElementById('lbjs');
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
 if(e.metaKey||e.ctrlKey||e.shiftKey||a.hasAttribute('download'))return;
 var h=a.getAttribute('href');
 var mm=h.match(/^(?:\.\.\/)(files\/[^?#]*\.(pdf|jpe?g|png|gif|webp|bmp|heic|mp4))$/i);
 if(!mm)return;
 var ext=mm[2].toLowerCase();
 if(HAS_LB&&/^(jpe?g|png|gif|webp|bmp)$/.test(ext))return;
 e.preventDefault();e.stopImmediatePropagation();
 location.href='/viewer.html?l='+L+'&b='+encodeURIComponent(cur+location.hash)+'&f='+encodeURIComponent(mm[1]);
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
