/* Site likes: anonymous like/dislike counters with toggle/switch, Cloudflare Worker backend. */
(function(){
var API='https://site-likes.andrmixal.workers.dev';
var css='#lk{display:flex;gap:10px;margin:18px 0 4px;align-items:center}'
+'.lk-down{display:none!important}'
+'#lk .lk{display:inline-flex;align-items:center;gap:7px;padding:6px 14px;border:1px solid #cfd6dd;border-radius:999px;background:#fff;color:#1d1d1f;font:inherit;font-weight:600;font-size:15px;line-height:1.2;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}'
+'#lk .lk:hover:not(:disabled){background:#f2f6fa}'
+'#lk .lk.on{border-color:#0b57d0;background:#e3f0ff}'
+'#lk .lk:disabled{cursor:default;opacity:.7}'
+'#lk .lk span{font-variant-numeric:tabular-nums}';
css+='header .t{display:flex;align-items:center;flex-wrap:nowrap;gap:10px;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}header .t #lk{margin:0 0 0 auto;gap:10px;flex:none}header .t #lk .lk{padding:0 12px;height:32px;min-width:44px;box-sizing:border-box;font-size:14px;gap:5px;justify-content:center}header .t .lg{flex:none}header .t{white-space:nowrap}@media(max-width:480px){header .t{font-size:14px;gap:8px}header .t .lg{height:24px!important;margin-right:5px!important}header .t #lk{gap:8px}header .t #lk .lk{padding:0 8px;height:26px;min-width:36px;font-size:12px;gap:3px;justify-content:center}}';
var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
var d=document.getElementById('lk'); if(!d)return;
var page=d.getAttribute('data-page'); if(!page)return;
var up=d.querySelector('.lk-up'), dn=d.querySelector('.lk-down');
/* long-press (3s) on heart opens the journal */
if(up){var lpt=null,lpf=false;
up.addEventListener('contextmenu',function(e){e.preventDefault();});
up.addEventListener('pointerdown',function(){lpf=false;lpt=setTimeout(function(){lpf=true;location.href='https://site-likes.andrmixal.workers.dev/admin';},3000);});
['pointerup','pointerleave','pointercancel'].forEach(function(ev){up.addEventListener(ev,function(){if(lpt){clearTimeout(lpt);lpt=null;}});});
up.addEventListener('click',function(e){if(lpf){e.stopImmediatePropagation();e.preventDefault();lpf=false;}},true);}
if(!up||!dn)return;
var KEY='lk:'+page, cur=null;
function counts(c){up.querySelector('span').textContent=c.up;dn.querySelector('span').textContent=c.down;}
function show(){up.disabled=dn.disabled=false;up.classList.toggle('on',cur==='up');dn.classList.toggle('on',cur==='down');}
function save(){try{if(cur)localStorage.setItem(KEY,cur);else localStorage.removeItem(KEY);}catch(e){}}
try{var v=localStorage.getItem(KEY); if(v==='up'||v==='down')cur=v;}catch(e){}
show();
fetch(API+'/api/counts?pages='+encodeURIComponent(page)).then(function(r){return r.json()}).then(function(m){counts(m[page]||{up:0,down:0})}).catch(function(){});
function send(clicked){
  var desired=(cur===clicked)?'none':clicked;
  up.disabled=dn.disabled=true;
  fetch(API+'/api/vote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:page,vote:desired,prev:cur})})
  .then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})})
  .then(function(x){
    if(x.ok&&typeof x.j.up==='number'){counts(x.j);cur=x.j.vote||null;save();}
    show();
  })
  .catch(function(){show();});
}
up.addEventListener('click',function(){send('up')});
dn.addEventListener('click',function(){send('down')});
})();
