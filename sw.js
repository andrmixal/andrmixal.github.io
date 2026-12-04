/* Site widgets prototype: share button, write-me pencil, search, visit counter. */
(function(){
var API='https://site-likes.andrmixal.workers.dev';
var L=(document.documentElement.lang||'uk');
var T={
 share:{uk:'Поділитися',en:'Share',ru:'Поделиться',de:'Teilen',tr:'Paylaş',fr:'Partager',bg:'Споделяне',pl:'Udostępnij'},
 copied:{uk:'Посилання скопійовано',en:'Link copied',ru:'Ссылка скопирована',de:'Link kopiert',tr:'Bağlantı kopyalandı',fr:'Lien copié',bg:'Връзката е копирана',pl:'Link skopiowany'},
 wtitle:{uk:'Написати мені',en:'Write to me',ru:'Написать мне',de:'Schreiben Sie mir',tr:'Bana yazın',fr:'Écrivez-moi',bg:'Пишете ми',pl:'Napisz do mnie'},
 name:{uk:"Ім'я (необов'язково)",en:'Name (optional)',ru:'Имя (необязательно)',de:'Name (optional)',tr:'Ad (isteğe bağlı)',fr:'Nom (facultatif)',bg:'Име (незадължително)',pl:'Imię (opcjonalnie)'},
 email:{uk:'Email для відповіді',en:'Email for a reply',ru:'Email для ответа',de:'E-Mail für Antwort',tr:'Yanıt için e-posta',fr:'E-mail pour la réponse',bg:'Имейл за отговор',pl:'E-mail do odpowiedzi'},
 msg:{uk:'Повідомлення',en:'Message',ru:'Сообщение',de:'Nachricht',tr:'Mesaj',fr:'Message',bg:'Съобщение',pl:'Wiadomość'},
 send:{uk:'Надіслати',en:'Send',ru:'Отправить',de:'Senden',tr:'Gönder',fr:'Envoyer',bg:'Изпрати',pl:'Wyślij'},
 sent:{uk:'Надіслано. Дякую!',en:'Sent. Thank you!',ru:'Отправлено. Спасибо!',de:'Gesendet. Danke!',tr:'Gönderildi. Teşekkürler!',fr:'Envoyé. Merci!',bg:'Изпратено. Благодаря!',pl:'Wysłano. Dziękuję!'},
 serr:{uk:'Помилка надсилання',en:'Send error',ru:'Ошибка отправки',de:'Fehler beim Senden',tr:'Gönderme hatası',fr:"Erreur d'envoi",bg:'Грешка при изпращане',pl:'Błąd wysyłania'},
 search:{uk:'Пошук по сайту',en:'Search the site',ru:'Поиск по сайту',de:'Suche auf der Website',tr:'Sitede ara',fr:'Rechercher sur le site',bg:'Търсене в сайта',pl:'Szukaj w witrynie'},
 nores:{uk:'Нічого не знайдено',en:'Nothing found',ru:'Ничего не найдено',de:'Nichts gefunden',tr:'Sonuç yok',fr:'Aucun résultat',bg:'Нищо не е намерено',pl:'Nic nie znaleziono'},
 visits:{uk:'відвідувань',en:'visits',ru:'посещений',de:'Besuche',tr:'ziyaret',fr:'visites',bg:'посещения',pl:'wizyt'}
};
function t(k){return (T[k]&&T[k][L])||T[k]['uk']}
var css='.swb{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:3px 9px;border:1px solid #cfd6dd;border-radius:999px;background:#fff;color:#1d1d1f;font:inherit;font-weight:600;font-size:14px;line-height:1.2;cursor:pointer;text-decoration:none;flex:none}'
+'.swb:hover{background:#f2f6fa}@media(max-width:480px){.swb{padding:2px 5px;font-size:12px;gap:2px}.swb span{display:none}header .t{font-size:12px!important}header .t .lg{height:20px!important;margin-right:4px!important}header .t #lk .lk{padding:2px 5px;font-size:11px;gap:2px}header .t #lk{gap:3px}}'
+'.swm{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9999;display:none;font-family:system-ui,Arial,sans-serif}'
+'.swm .box{position:absolute;left:0;right:0;top:8vh;margin:auto;max-width:430px;background:#fff;border-radius:12px;padding:18px;box-sizing:border-box}'
+'.swm h3{margin:0 0 10px;font-size:18px}.swm input,.swm textarea{display:block;width:100%;box-sizing:border-box;font:inherit;padding:8px;margin:6px 0;border:1px solid #cfd6dd;border-radius:8px}'
+'.swm textarea{min-height:110px}.swm button.sgo{font:inherit;font-weight:600;padding:8px 18px;border:1px solid #0b57d0;border-radius:8px;background:#0b57d0;color:#fff;cursor:pointer}'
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
var sh=mk('<button class="swb" type="button" title="'+t('share')+'">🔗 <span>'+t('share')+'</span></button>');
sh.addEventListener('click',function(){
 var data={title:document.title,url:location.href};
 if(navigator.share){navigator.share(data).catch(function(){});}
 else if(navigator.clipboard){navigator.clipboard.writeText(location.href).then(function(){var s=sh.querySelector('span'),o=s.textContent;s.textContent=t('copied');setTimeout(function(){s.textContent=o},1800);});}
});
addBtn(sh);
/* pencil */
var pn=mk('<button class="swb" type="button" title="'+t('wtitle')+'">✏️</button>');
addBtn(pn);
var wm=mk('<div class="swm"><div class="box"><button class="x" type="button">×</button><h3>'+t('wtitle')+'</h3>'
 +'<form><input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off">'
 +'<input name="name" type="text" placeholder="'+t('name')+'"><input name="email" type="email" placeholder="'+t('email')+'">'
 +'<textarea name="msg" required placeholder="'+t('msg')+'"></textarea>'
 +'<button class="sgo" type="submit">'+t('send')+'</button> <span class="st"></span></form></div></div>');
document.body.appendChild(wm);
pn.addEventListener('click',function(){wm.style.display='block'});
wm.querySelector('.x').addEventListener('click',function(){wm.style.display='none'});
wm.addEventListener('click',function(e){if(e.target===wm)wm.style.display='none'});
wm.querySelector('form').addEventListener('submit',function(e){
 e.preventDefault();var f=e.target,stm=f.querySelector('.st');stm.textContent='…';
 fetch(API+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:f.name.value,email:f.email.value,msg:f.msg.value,hp:f.hp.value,page:location.pathname})})
 .then(function(r){return r.json()}).then(function(j){stm.textContent=j.ok?t('sent'):t('serr');if(j.ok){f.msg.value='';setTimeout(function(){wm.style.display='none';stm.textContent=''},1500);}})
 .catch(function(){stm.textContent=t('serr')});
});
/* search */
var sb=mk('<button class="swb" type="button" title="'+t('search')+'">🔍</button>');
addBtn(sb);
var sm=mk('<div class="swm"><div class="box"><button class="x" type="button">×</button><h3>'+t('search')+'</h3>'
 +'<input type="search" placeholder="'+t('search')+'"><div class="res"></div></div></div>');
document.body.appendChild(sm);
var idx=null;
function loadIdx(){if(idx)return idx;idx=fetch('/search-'+L+'.json').then(function(r){return r.json()}).catch(function(){return[]});return idx;}
var si=sm.querySelector('input'),sr=sm.querySelector('.res');
sb.addEventListener('click',function(){sm.style.display='block';si.focus();loadIdx();});
sm.querySelector('.x').addEventListener('click',function(){sm.style.display='none'});
sm.addEventListener('click',function(e){if(e.target===sm)sm.style.display='none'});
si.addEventListener('input',function(){
 var q=si.value.trim().toLowerCase();sr.innerHTML='';if(q.length<2)return;
 loadIdx().then(function(list){
  var terms=q.split(/\s+/),out=[];
  for(var i=0;i<list.length&&out.length<12;i++){var it=list[i],h=(it.t+' '+it.s).toLowerCase(),ok=true;
   for(var j=0;j<terms.length;j++)if(h.indexOf(terms[j])<0){ok=false;break}
   if(ok)out.push(it);}
  if(!out.length){sr.innerHTML='<div style="padding:8px 4px;color:#777">'+t('nores')+'</div>';return;}
  out.forEach(function(it){var a=document.createElement('a');a.href=it.u;a.textContent=it.t;var d=document.createElement('div');d.textContent=it.s.slice(0,120);a.appendChild(d);sr.appendChild(a);});
 });
});
/* visit counter in footer */
var ft=document.querySelector('footer')||document.querySelector('main');
var page=location.pathname.replace(/^\//,'').replace(/\.html$/,'').replace(/\/$/,'')||'index';
fetch(API+'/api/hit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:page})}).catch(function(){});
if(ft){var vv=document.createElement('div');vv.className='swv';ft.appendChild(vv);
 fetch(API+'/api/stats').then(function(r){return r.json()}).then(function(j){vv.textContent='👁 '+(j.total||0)+' '+t('visits')}).catch(function(){});}
})();
