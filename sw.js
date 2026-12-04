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
 visits:{uk:'відвідувань',en:'visits',ru:'посещений',de:'Besuche',tr:'ziyaret',fr:'visites',bg:'посещения',pl:'wizyt'}
};
function t(k){return (T[k]&&T[k][L])||T[k]['uk']}
var css='.swb{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:0 12px;height:32px;min-width:44px;box-sizing:border-box;border:1px solid #cfd6dd;border-radius:999px;background:#fff;color:#1d1d1f;font:inherit;font-weight:600;font-size:14px;line-height:1.2;cursor:pointer;text-decoration:none;flex:none}'
+'.swb:hover{background:#f2f6fa}@media(max-width:480px){.swb{padding:0 8px;height:26px;min-width:36px;font-size:12px;gap:2px}.swb span{display:none}header .t{font-size:12px!important}header .t .lg{height:20px!important;margin-right:4px!important}header .t #lk .lk{padding:2px 5px;font-size:11px;gap:2px}header .t #lk{gap:3px}}'
+'.swm{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9999;display:none;font-family:system-ui,Arial,sans-serif}'
+'.swm .box{position:absolute;left:0;right:0;top:8vh;margin:auto;max-width:430px;background:#fff;border-radius:12px;padding:18px;box-sizing:border-box}'
+'.swm h3{margin:0 0 10px;font-size:18px}.swm input,.swm textarea{display:block;width:100%;box-sizing:border-box;font:inherit;padding:8px;margin:6px 0;border:1px solid #cfd6dd;border-radius:8px}'
+'.swm textarea{min-height:40vh}.swm button.sgo{font:inherit;font-weight:600;padding:8px 18px;border:1px solid #0b57d0;border-radius:8px;background:#0b57d0;color:#fff;cursor:pointer}'
+'.swm .x{position:absolute;top:8px;right:12px;background:none;border:0;font-size:24px;cursor:pointer;color:#666}'
+'.swm .hp{position:absolute;left:-9999px}.swm .res a{display:block;padding:7px 4px;border-bottom:1px solid #eee;color:#0b57d0;text-decoration:none}'
+'.swm .res a:hover{background:#f3f5f7}.swm .res div{font-size:13px;color:#555}'
+'.swv{font-size:13px;color:#777;margin-top:10px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function mk(html){var d=document.createElement('div');d.innerHTML=html;return d.firstChild}
var hdr=document.querySelector('header .t'); if(!hdr)return;
var lk=document.getElementById('lk');
function addBtn(el){ if(lk) hdr.insertBefore(el,lk); else hdr.appendChild(el); }
/* share */
var shSvg='<svg viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-0.15em"><path d="M13 5.5l7 6.5-7 6.5v-4.2c-5.2 0-8.6 1.7-10.5 5.2 0-6 3.4-9.9 10.5-10.4V5.5z"/></svg>';
var sh=mk('<button class="swb" type="button" title="'+t('share')+'">'+shSvg+'</button>');
sh.addEventListener('click',function(){
 var data={title:document.title,url:location.href};
 if(navigator.share){navigator.share(data).catch(function(){});}
 else if(navigator.clipboard){navigator.clipboard.writeText(location.href).then(function(){var o=sh.innerHTML;sh.innerHTML='✓';sh.title=t('copied');setTimeout(function(){sh.innerHTML=o;sh.title=t('share')},1800);});}
});
hdr.appendChild(sh);
/* pencil */
var pn=mk('<button class="swb" type="button" title="'+t('wtitle')+'">✏️</button>');

hdr.insertBefore(pn, lk ? lk.nextSibling : null);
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
if(ft){var vv=document.createElement('a');vv.className='swv';vv.href='https://site-likes.andrmixal.workers.dev/admin';vv.target='_blank';vv.rel='noopener noreferrer';vv.style.color='inherit';vv.style.textDecoration='none';ft.appendChild(vv);
 fetch(API+'/api/stats').then(function(r){return r.json()}).then(function(j){vv.textContent='👁 '+(j.total||0)+' '+t('visits')}).catch(function(){});}
})();
