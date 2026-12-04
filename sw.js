/* Site widgets prototype: share button, write-me pencil, search, visit counter. */
(function(){
var API='https://site-likes.andrmixal.workers.dev';
var L=(document.documentElement.lang||'uk');
var T={
 share:{uk:'Поділитися',en:'Share',ru:'Поделиться',de:'Teilen',tr:'Paylaş',fr:'Partager',bg:'Споделяне',pl:'Udostępnij'},
 copied:{uk:'Посилання скопійовано',en:'Link copied',ru:'Ссылка скопирована',de:'Link kopiert',tr:'Bağlantı kopyalandı',fr:'Lien copié',bg:'Връзката е копирана',pl:'Link skopiowany'},
 wtitle:{uk:'Написати мені',en:'Write to me',ru:'Написать мне',de:'Schreiben Sie mir',tr:'Bana yazın',fr:'Écrivez-moi',bg:'Пишете ми',pl:'Napisz do mnie'},
 name:{uk:"Ім'я (необов'язково)",en:'Name (optional)',ru:'Имя (необязательно)',de:'Name (optional)',tr:'Ad (isteğe bağlı)',fr:'Nom (facultatif)',bg:'Име (незадължително)',pl:'Imię (opcjonalnie)'},
 email:{uk:'Email, якщо хочеш відповідь',en:'Email if you want a reply',ru:'Email, если хочешь ответ',de:'E-Mail, falls du eine Antwort möchtest',tr:'Yanıt istersen e-posta',fr:'E-mail si tu veux une réponse',bg:'Имейл, ако искаш отговор',pl:'E-mail, jeśli chcesz odpowiedź'},
 msg:{uk:'Лист',en:'Letter',ru:'Письмо',de:'Brief',tr:'Mektup',fr:'Lettre',bg:'Писмо',pl:'List'},
 close:{uk:'Закрити',en:'Close',ru:'Закрыть',de:'Schließen',tr:'Kapat',fr:'Fermer',bg:'Затвори',pl:'Zamknij'},
 send:{uk:'Надіслати',en:'Send',ru:'Отправить',de:'Senden',tr:'Gönder',fr:'Envoyer',bg:'Изпрати',pl:'Wyślij'},
 sent:{uk:'Надіслано. Дякую!',en:'Sent. Thank you!',ru:'Отправлено. Спасибо!',de:'Gesendet. Danke!',tr:'Gönderildi. Teşekkürler!',fr:'Envoyé. Merci!',bg:'Изпратено. Благодаря!',pl:'Wysłano. Dziękuję!'},
 serr:{uk:'Помилка надсилання',en:'Send error',ru:'Ошибка отправки',de:'Fehler beim Senden',tr:'Gönderme hatası',fr:"Erreur d'envoi",bg:'Грешка при изпращане',pl:'Błąd wysyłania'},
 search:{uk:'Пошук по сайту',en:'Search the site',ru:'Поиск по сайту',de:'Suche auf der Website',tr:'Sitede ara',fr:'Rechercher sur le site',bg:'Търсене в сайта',pl:'Szukaj w witrynie'},
 hint:{uk:'Без email я не зможу відповісти',en:'Without an email I cannot reply',ru:'Без email я не смогу ответить',de:'Ohne E-Mail kann ich nicht antworten',tr:'E-posta olmadan yanıt veremem',fr:'Sans e-mail, je ne peux pas répondre',bg:'Без имейл не мога да отговоря',pl:'Bez e-maila nie mogę odpowiedzieć'},
 nores:{uk:'Нічого не знайдено',en:'Nothing found',ru:'Ничего не найдено',de:'Nichts gefunden',tr:'Sonuç yok',fr:'Aucun résultat',bg:'Нищо не е намерено',pl:'Nic nie znaleziono'},
 fwd:{uk:'Далі',en:'Next',ru:'Далее',de:'Weiter',tr:'Sonraki',fr:'Suivant',bg:'Напред',pl:'Dalej'},
 visits:{uk:'відвідувань',en:'visits',ru:'посещений',de:'Besuche',tr:'ziyaret',fr:'visites',bg:'посещения',pl:'wizyt'},
 sendme:{uk:'Написати мені',en:'Write to me',ru:'Написать мне',de:'Schreib mir',tr:'Bana yaz',fr:'M\'écrire',bg:'Пишете ми',pl:'Napisz do mnie'},
};
function t(k){return (T[k]&&T[k][L])||T[k]['uk']}
var css='.swb{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:0 12px;height:32px;min-width:44px;box-sizing:border-box;border:1px solid #cfd6dd;border-radius:999px;background:#fff;color:#1d1d1f;font:inherit;font-weight:600;font-size:14px;line-height:1.2;cursor:pointer;text-decoration:none;flex:none}'
+'.swb:hover{background:#f2f6fa}@media(max-width:480px){.swb{padding:0 8px;height:26px;min-width:36px;font-size:12px;gap:2px}.swb span{display:none}header .t{font-size:12px!important}header .t .lg{height:20px!important;margin-right:4px!important}header .t #lk{gap:3px}}'
+'.swm{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9999;display:none;font-family:system-ui,Arial,sans-serif}'
+'.swm .box{position:absolute;left:0;right:0;top:8vh;margin:auto;max-width:430px;background:#fff;border-radius:12px;padding:18px;box-sizing:border-box}'
+'.swm h3{margin:0 0 10px;font-size:18px}.swm input,.swm textarea{display:block;width:100%;box-sizing:border-box;font:inherit;padding:8px;margin:6px 0;border:1px solid #cfd6dd;border-radius:8px}'
+'.swm textarea{min-height:40vh}.swm button.sgo{font:inherit;font-weight:600;padding:8px 18px;border:1px solid #0b57d0;border-radius:8px;background:#0b57d0;color:#fff;cursor:pointer}'
+'.swm .x{position:absolute;top:8px;right:12px;background:none;border:0;font-size:24px;cursor:pointer;color:#666}'
+'.swm .hp{position:absolute;left:-9999px}.swm .res a{display:block;padding:7px 4px;border-bottom:1px solid #eee;color:#0b57d0;text-decoration:none}'
+'.swm .res a:hover{background:#f3f5f7}.swm .res div{font-size:13px;color:#555}'
+'.swv{font-size:13px;color:#777;margin-top:10px}'
+'.slinks{display:flex;flex-direction:column;gap:8px;margin-top:12px}'
+'.slinks .sl{display:flex;align-items:center;justify-content:center;text-align:center;padding:10px 12px;border-radius:8px;font-size:15px;font-weight:600;color:#fff;text-decoration:none}'
+'.slinks .wa{background:#25D366}'
+'.slinks .wa{color:#fff}.slinks .tg{background:#2AABEE}.slinks .em{background:#EA4335}.slinks .vb{background:#7360f2}'
+'.sn{font-size:12px;color:#777;margin-top:10px;line-height:1.4}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function mk(html){var d=document.createElement('div');d.innerHTML=html;return d.firstChild}
var hdr=document.querySelector('header .t'); if(!hdr)return;
var lk=document.getElementById('lk');
function addBtn(el){ if(lk) hdr.insertBefore(el,lk); else hdr.appendChild(el); }
/* share */
var shSvg='<svg viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-0.15em"><path d="M13 5.5l7 6.5-7 6.5v-4.2c-5.2 0-8.6 1.7-10.5 5.2 0-6 3.4-9.9 10.5-10.4V5.5z"/></svg>';
var sh=mk('<button class="swb" type="button" title="'+t('share')+'">'+shSvg+'</button>');
var PHONE='380970121212';
sh.addEventListener('click',function(){
 var url=location.href, e=encodeURIComponent('🐝');
 var w=document.createElement('div');w.className='swm';w.style.display='block';
 w.innerHTML='<div class="box"><div class="x">&times;</div><h3>'+t('sendme')+'</h3>'
  +'<div class="slinks">'
  +'<a class="sl wa" href="https://wa.me/'+PHONE+'?text='+e+'" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-5px;margin-right:8px"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M9.2 8c.3 2.5 2.5 5 5.4 6 .6.2 1.2-.2 1.4-.8l.2-.8-2-1-.8.8c-1-.5-1.8-1.3-2.3-2.3l.8-.8-1-2-.8.2c-.5.2-.7.8-.5 1.4z" fill="#fff" stroke="none"/></svg>WhatsApp</a>'
  +'<a class="sl tg" href="https://t.me/+'+PHONE+'" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-5px;margin-right:8px"><path d="M21 4L3 11l5 1.8L10 19l3-3 4.5 3.3L21 4z" fill="#fff" stroke="none"/><path d="M8 12.8L18 7l-7.5 7.5" stroke="#2AABEE" stroke-width="1.4"/></svg>Telegram</a>'
  +'<a class="sl vb" href="'+(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)?'viber://add?number='+PHONE:'viber://chat?number=%2B'+PHONE)+'"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-5px;margin-right:8px"><path d="M12 3C7 3 4 5.5 4 10c0 2.5 1 4.3 2.5 5.4V20l3-2.2c.8.2 1.6.3 2.5.3 5 0 8-2.5 8-8S17 3 12 3z"/><path d="M9.2 8c.3 2.5 2.5 5 5.4 6 .6.2 1.2-.2 1.4-.8l.2-.8-2-1-.8.8c-1-.5-1.8-1.3-2.3-2.3l.8-.8-1-2-.8.2c-.5.2-.7.8-.5 1.4z" fill="#fff" stroke="none"/></svg>Viber</a>'
  +'<a class="sl em" href="mailto:andrmixal@gmail.com?subject='+encodeURIComponent('🐝')+'"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" style="margin-right:8px"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/></svg>Email</a></div>'
  +'</div>';
 document.body.appendChild(w);
 w.querySelector('.x').addEventListener('click',function(){w.remove()});
 w.addEventListener('click',function(ev){if(ev.target===w)w.remove()});
});
/* pencil */
var pn=mk('<button class="swb" type="button" title="'+t('wtitle')+'">✏️</button>');

var wm=mk('<div class="swm"><div class="box"><button class="x" type="button">×</button><h3>'+t('wtitle')+'</h3>'
 +'<form><input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off">'
 +'<input name="email" type="email" placeholder="'+t('email')+'">'
 +'<textarea name="msg" required placeholder="'+t('msg')+'"></textarea>'
 +'<button class="sgo" type="submit">'+t('send')+'</button> <button class="scl" type="button" style="font:inherit;padding:8px 18px;border:1px solid #cfd6dd;border-radius:8px;background:#fff;color:#1d1d1f;cursor:pointer">'+t('close')+'</button> <span class="st"></span></form></div></div>');
document.body.appendChild(wm);
pn.addEventListener('click',function(){wm.style.display='block'});
wm.querySelector('.x').addEventListener('click',function(){wm.style.display='none'});
wm.querySelector('.scl').addEventListener('click',function(){wm.style.display='none'});
wm.addEventListener('click',function(e){if(e.target===wm)wm.style.display='none'});
wm.querySelector('form').addEventListener('submit',function(e){
 e.preventDefault();var f=e.target,stm=f.querySelector('.st');stm.textContent='…';
 fetch(API+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:f.name.value,email:f.email.value,msg:f.msg.value,hp:f.hp.value,page:location.pathname})})
 .then(function(r){return r.json()}).then(function(j){stm.textContent=j.ok?t('sent'):t('serr');if(j.ok){f.msg.value='';setTimeout(function(){wm.style.display='none';stm.textContent=''},1500);}})
 .catch(function(){stm.textContent=t('serr')});
});
/* search removed by user request */

/* visit counter in footer */
var ft=document.querySelector('footer')||document.querySelector('main');
var page=location.pathname.replace(/^\//,'').replace(/\.html$/,'').replace(/\/$/,'')||'index';
fetch(API+'/api/hit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:page})}).catch(function(){});
if(ft){
var bks=document.querySelectorAll('main a.bk, footer a.bk');var bk=bks.length?bks[bks.length-1]:null;

var fw=mk('<button class="swb swfw" type="button" aria-label="'+t('fwd')+'" title="'+t('fwd')+'">'+shSvg.replace('width="1.15em" height="1.15em"','width="1.4em" height="1.4em"')+'</button>');
(function(){
var P=location.pathname,nxt=null;
function upd(){fw.disabled=!nxt;fw.style.opacity=nxt?'1':'.35';fw.style.cursor=nxt?'pointer':'default';fw.setAttribute('aria-disabled',nxt?'false':'true')}
fw.addEventListener('click',function(){if(nxt)location.href=nxt});
upd();
var RX=/(letter|reply|letters|replies)[-\/](\d+)(?:\.html)?$/;
function key(p){var m=RX.exec(p);if(!m)return null;return (m[1].indexOf('letter')===0?'L':'R')+m[2]}
var ck=key(P);
if(ck){
 var lg=document.documentElement.lang||'uk';
 fetch('/'+lg+'/correspondence.html').then(function(r){return r.text()}).then(function(h){
  var d=new DOMParser().parseFromString(h,'text/html'),as=d.querySelectorAll('main a[href]'),seen={},list=[];
  for(var i=0;i<as.length;i++){var u=new URL(as[i].getAttribute('href'),location.origin+'/'+lg+'/correspondence.html');var k=key(u.pathname);if(k&&!seen[k]){seen[k]=1;list.push(u.pathname)}}
  for(var j=0;j<list.length;j++){if(key(list[j])===ck){nxt=list[j+1]||null;break}}
  upd();
 }).catch(function(){});
}else{
 var na=document.querySelectorAll('header nav a:not(.dn)'),idx=-1;
 for(var q=0;q<na.length;q++){if(na[q].pathname===P||na[q].pathname===P.replace(/\/$/,'/index.html')){idx=q;break}}
 if(idx>-1&&na[idx+1]){nxt=na[idx+1].pathname;upd()}
}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.bk');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;var ok=false;try{ok=history.length>1&&document.referrer&&new URL(document.referrer).origin===location.origin}catch(x){}if(ok){e.preventDefault();e.stopImmediatePropagation();history.back()}},true);
})();
var bks2=document.querySelectorAll('a.bk');
for(var bi=0;bi<bks2.length;bi++){var ba=bks2[bi];if(ba.getAttribute('data-sw'))continue;var bl=ba.textContent.replace(/^\s*\u2190\s*/,'').trim();ba.setAttribute('data-sw','1');ba.setAttribute('aria-label',bl);ba.title=bl;ba.classList.add('swb');ba.innerHTML=shSvg.replace('width="1.15em" height="1.15em"','width="1.4em" height="1.4em"').replace('<svg ','<svg style="transform:scaleX(-1);vertical-align:-0.15em" ').replace(' style="vertical-align:-0.15em"','');}
var bar=document.createElement('div');bar.className='swbar';
var left=document.createElement('div');left.className='swl';
var vv=document.createElement('a');vv.className='swv';vv.href='https://site-likes.andrmixal.workers.dev/admin';vv.style.color='inherit';vv.style.textDecoration='none';
if(bk&&bk.parentNode){bk.parentNode.insertBefore(bar,bk);left.appendChild(bk);}else{ft.appendChild(bar);}
bar.appendChild(left);['Andrii Mikhalov','Андрій Міхальов','Андрей Михалёв'].forEach(function(nm){for(var n=hdr.firstChild;n;n=n.nextSibling){if(n.nodeType===3&&n.nodeValue.indexOf(nm)>-1){var i=n.nodeValue.indexOf(nm);var after=n.splitText(i+nm.length);var mid=n.splitText(i);var sp=document.createElement('a');sp.href='#';sp.setAttribute('role','button');sp.title=t('wtitle');sp.textContent=nm;sp.style.cssText='color:inherit;text-decoration:underline dotted;text-underline-offset:3px;cursor:pointer';sp.addEventListener('click',function(e){e.preventDefault();sh.click()});var wr=document.createElement('span');hdr.replaceChild(wr,mid);wr.appendChild(sp);wr.appendChild(after);break;}}});bar.appendChild(vv);var rt=document.createElement('div');rt.className='swr';rt.appendChild(fw);bar.appendChild(rt);
var cs=document.createElement('style');cs.textContent='@media(max-width:700px){header .dlb{float:right}header #nv{clear:both}}.swbar{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;margin-top:12px}.swbar .swl{display:flex;align-items:center;gap:8px;grid-column:1}.swbar .swv{grid-column:2;margin:0;text-align:center;white-space:nowrap;font-size:13px}.swbar .swr{grid-column:3;display:flex;justify-content:flex-end}.swbar .bk{margin:0 4px 0 0;white-space:nowrap}a.bk.swb{margin:6px 0}.swbar a.bk.swb{margin:0}.swb:disabled{background:#fff}a.bk.swb{display:inline-flex;align-items:center;justify-content:center;height:32px;min-width:44px;box-sizing:border-box;padding:0 12px;color:#1d1d1f;font-size:14px;margin:6px 0}@media(max-width:480px){a.bk.swb{padding:0 8px;height:26px;min-width:36px}}.swbar .swb{float:none!important;margin:0!important}@media(max-width:560px){.swbar{grid-template-columns:auto 1fr auto;column-gap:6px}.swbar .swl{gap:6px}.swbar .swv{font-size:12px;overflow:hidden;text-overflow:ellipsis}.swbar .bk{font-size:15px;margin-right:0}}';document.head.appendChild(cs);
fetch(API+'/api/stats').then(function(r){return r.json()}).then(function(j){vv.textContent=(j.total||0)+' '+t('visits')}).catch(function(){});}
var ab=document.querySelectorAll('a.bk');for(var ai=0;ai<ab.length;ai++){if(!ab[ai].closest('.swbar'))ab[ai].parentNode.removeChild(ab[ai]);}
})();
