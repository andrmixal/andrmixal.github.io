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
(function(){var mn=document.querySelector('main');if(!mn)return;var all=mn.querySelectorAll('a.bk');for(var z=1;z<all.length;z++)all[z].parentNode.removeChild(all[z]);
var hseg=location.pathname.split('/').pop();if(!all.length&&hseg!==''&&hseg!=='index.html'){var na=document.createElement('a');na.className='bk';na.setAttribute('href','#');na.setAttribute('data-sw','1');var lb={uk:'Назад',en:'Back',ru:'Назад',de:'Zurück',tr:'Geri',fr:'Retour',bg:'Назад',pl:'Wstecz'}[L]||'Назад';na.setAttribute('aria-label',lb);na.title=lb;na.className='bk swb';na.innerHTML=shSvg.replace('width="1.15em" height="1.15em"','width="1.4em" height="1.4em"').replace('<svg ','<svg style="transform:scaleX(-1);vertical-align:-0.15em" ').replace(' style="vertical-align:-0.15em"','');mn.insertBefore(na,mn.firstChild);}})();
var ft=document.querySelector('footer')||document.querySelector('main');
var page=location.pathname.replace(/^\//,'').replace(/\.html$/,'').replace(/\/$/,'')||'index';
var did='';try{did=localStorage.getItem('swdev')||''}catch(e){}
if(!did){var mc=document.cookie.match(/(?:^|; )swdev=([^;]+)/);if(mc)did=mc[1]}
if(!/^[a-z0-9-]{16,64}$/i.test(did)){did=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():('d'+Date.now().toString(36)+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2))}
try{localStorage.setItem('swdev',did)}catch(e){}
try{document.cookie='swdev='+did+';max-age=31536000;path=/;SameSite=Lax'}catch(e){}
fetch(API+'/api/hit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:page,did:did})}).catch(function(){});
if(ft){
var bks=[];var bk=bks.length?bks[bks.length-1]:null;

document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.bk');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;var ok=false;try{ok=history.length>1&&document.referrer&&new URL(document.referrer).origin===location.origin}catch(x){}if(ok){e.preventDefault();e.stopImmediatePropagation();history.back()}else if(a.getAttribute('href')==='#'){e.preventDefault();var hm=location.pathname.match(/\/(en|uk|ru|de|tr|fr|bg|pl)\//);location.href=(hm?'/'+hm[1]:'/en')+'/index.html'}},true);
var bks2=document.querySelectorAll('a.bk');
for(var bi=0;bi<bks2.length;bi++){var ba=bks2[bi];if(ba.getAttribute('data-sw'))continue;var bl=ba.textContent.replace(/^\s*\u2190\s*/,'').trim();ba.setAttribute('data-sw','1');ba.setAttribute('aria-label',bl);ba.title=bl;ba.classList.add('swb');ba.innerHTML=shSvg.replace('width="1.15em" height="1.15em"','width="1.4em" height="1.4em"').replace('<svg ','<svg style="transform:scaleX(-1);vertical-align:-0.15em" ').replace(' style="vertical-align:-0.15em"','');}
var bar=document.createElement('div');bar.className='swbar';
var left=document.createElement('div');left.className='swl';
var vv=document.createElement('a');vv.className='swv';vv.href='https://site-likes.andrmixal.workers.dev/admin';vv.style.color='inherit';vv.style.textDecoration='none';
if(bk&&bk.parentNode){bk.parentNode.insertBefore(bar,bk);left.appendChild(bk);}else{ft.appendChild(bar);}
bar.appendChild(left);['Andrii Mikhalov','Андрій Міхальов','Андрей Михалёв'].forEach(function(nm){for(var n=hdr.firstChild;n;n=n.nextSibling){if(n.nodeType===3&&n.nodeValue.indexOf(nm)>-1){var i=n.nodeValue.indexOf(nm);var after=n.splitText(i+nm.length);var mid=n.splitText(i);var sp=document.createElement('a');sp.href='#';sp.setAttribute('role','button');sp.title=t('wtitle');sp.textContent=nm;sp.style.cssText='color:inherit;text-decoration:underline dotted;text-underline-offset:3px;cursor:pointer';sp.addEventListener('click',function(e){e.preventDefault();sh.click()});var wr=document.createElement('span');hdr.replaceChild(wr,mid);wr.appendChild(sp);wr.appendChild(after);break;}}});bar.appendChild(vv);var rt=document.createElement('div');rt.className='swr';0;bar.appendChild(rt);
var cs=document.createElement('style');cs.textContent='html[lang^="fr"] header{background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 60%22%3E%3Cg fill=%22%231d1d1f%22%3E%3Cpath d=%22M50 2 L52 14 L56 30 L62 46 L68 58 L60 58 L56 48 L44 48 L40 58 L32 58 L38 46 L44 30 L48 14Z M43 30h14v3h-14z M40 46h20v3h-20z%22/%3E%3C/g%3E%3C/svg%3E") right 6px top 4px/auto 70px no-repeat;opacity:1}html[lang^="en"] header{background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 60%22%3E%3Cg fill=%22%231d1d1f%22%3E%3Cpath d=%22M44 58V22h12v36z M42 22h16l-8-14z M49 2h2v8h-2z M30 58V34h10v24z M60 58V34h12v24z M31 34h8v-3h-8z%22/%3E%3Ccircle cx=%2250%22 cy=%2228%22 r=%223.5%22 fill=%22%23fff%22/%3E%3C/g%3E%3C/svg%3E") right 6px top 4px/auto 70px no-repeat;opacity:1}html[lang^="de"] header{background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 60%22%3E%3Cg fill=%22%231d1d1f%22%3E%3Cpath d=%22M10 58V20h80v38z M6 20h88v-6H6z M42 14h16v-5H42z M46 9l4-6 4 6z M17 58V26h4v32z M29 58V26h4v32z M41 58V26h4v32z M55 58V26h4v32z M67 58V26h4v32z M79 58V26h4v32z%22 /%3E%3Cpath d=%22M10 58h80%22 stroke=%22%23fff%22/%3E%3C/g%3E%3C/svg%3E") right 6px top 4px/auto 70px no-repeat;opacity:1}html[lang^="tr"] header{background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 60%22%3E%3Cg fill=%22%231d1d1f%22%3E%3Cpath d=%22M30 58V34a20 20 0 0 1 40 0v24z M44 20a6 6 0 0 1 12 0z M49 8h2v6h-2z M14 58V22l3-8 3 8v36z M80 58V22l3-8 3 8v36z%22/%3E%3C/g%3E%3C/svg%3E") right 6px top 4px/auto 70px no-repeat;opacity:1}html[lang^="uk"] header{background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 60%22%3E%3Cg fill=%22%231d1d1f%22%3E%3Cpath d=%22M20 58V34h14v24z M20 34a7 7 0 0 1 14 0z M26 22h2v6h-2z M44 58V26h14v32z M44 26a7 7 0 0 1 14 0z M50 14h2v6h-2z M68 58V38h12v20z M68 38a6 6 0 0 1 12 0z M73 28h2v6h-2z%22/%3E%3C/g%3E%3C/svg%3E") right 6px top 4px/auto 70px no-repeat;opacity:1}html[lang^="ru"] header{background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 60%22%3E%3Cg fill=%22%231d1d1f%22%3E%3Cpath d=%22M38 58V24h24v34z M32 24h36l-18-14z M49 2h2v10h-2z M10 58V44h16v14z M10 44a8 8 0 0 1 16 0z M74 58V44h16v14z M74 44a8 8 0 0 1 16 0z%22/%3E%3C/g%3E%3C/svg%3E") right 6px top 4px/auto 70px no-repeat;opacity:1}html[lang^="bg"] header{background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 60%22%3E%3Cg fill=%22%231d1d1f%22%3E%3Cpath d=%22M30 58V32h40v26z M40 32a10 10 0 0 1 20 0z M49 14h2v8h-2z M22 58V40h8v18z M22 40a4 4 0 0 1 8 0z M70 58V40h8v18z M70 40a4 4 0 0 1 8 0z M46 32a4 4 0 0 1 8 0z%22/%3E%3C/g%3E%3C/svg%3E") right 6px top 4px/auto 70px no-repeat;opacity:1}html[lang^="pl"] header{background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 60%22%3E%3Cg fill=%22%231d1d1f%22%3E%3Cpath d=%22M40 58V30h20v28z M44 30V20h12v10z M47 20V12h6v8z M49 12h2V2h-2z M30 58V42h10v16z M60 58V42h10v16z%22/%3E%3C/g%3E%3C/svg%3E") right 6px top 4px/auto 70px no-repeat;opacity:1}.lang a.on{border-color:#1a8f3c!important}@media(max-width:700px){header .dlb{float:right}header #nv{clear:both}}.swbar{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;margin-top:12px}.swbar .swl{display:flex;align-items:center;gap:8px;grid-column:1}.swbar .swv{grid-column:2;margin:0;text-align:center;white-space:nowrap;font-size:13px}.swbar .swr{grid-column:3;display:flex;justify-content:flex-end}.swbar .bk{margin:0 4px 0 0;white-space:nowrap}a.bk.swb{margin:6px 0}.swbar a.bk.swb{margin:0}.swb:disabled{background:#fff}.lang a.off{opacity:.4;pointer-events:none;cursor:default}a.bk.swb{display:inline-flex;align-items:center;justify-content:center;height:32px;min-width:44px;box-sizing:border-box;padding:0 12px;color:#0b57d0;font-size:14px;margin:6px 0}@media(max-width:480px){a.bk.swb{padding:0 8px;height:26px;min-width:36px}}.swbar .swb{float:none!important;margin:0!important}@media(max-width:560px){.swbar{grid-template-columns:auto 1fr auto;column-gap:6px}.swbar .swl{gap:6px}.swbar .swv{font-size:12px;overflow:hidden;text-overflow:ellipsis}.swbar .bk{font-size:15px;margin-right:0}}';document.head.appendChild(cs);
fetch(API+'/api/stats').then(function(r){return r.json()}).then(function(j){vv.textContent=(j.total||0)+' '+t('visits')}).catch(function(){});}
})();
