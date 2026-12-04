/* Site likes: anonymous like/dislike counters, Cloudflare Worker backend. */
(function(){
var API='https://site-likes.andrmixal.workers.dev';
var css='#lk{display:flex;gap:10px;margin:18px 0 4px;align-items:center}'
+'#lk .lk{display:inline-flex;align-items:center;gap:7px;padding:6px 14px;border:1px solid #cfd6dd;border-radius:999px;background:#fff;color:#1d1d1f;font:inherit;font-weight:600;font-size:15px;line-height:1.2;cursor:pointer}'
+'#lk .lk:hover:not(:disabled){background:#f2f6fa}'
+'#lk .lk.on{border-color:#0b57d0;background:#e3f0ff}'
+'#lk .lk:disabled{cursor:default}'
+'#lk .lk span{font-variant-numeric:tabular-nums}';
var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
var d=document.getElementById('lk'); if(!d)return;
var page=d.getAttribute('data-page'); if(!page)return;
var up=d.querySelector('.lk-up'), dn=d.querySelector('.lk-down');
if(!up||!dn)return;
function counts(c){up.querySelector('span').textContent=c.up;dn.querySelector('span').textContent=c.down;}
function mark(v){up.disabled=dn.disabled=true;(v==='up'?up:dn).classList.add('on');}
var KEY='lk:'+page;
fetch(API+'/api/counts?pages='+encodeURIComponent(page)).then(function(r){return r.json()}).then(function(m){counts(m[page]||{up:0,down:0})}).catch(function(){});
try{var v=localStorage.getItem(KEY); if(v)mark(v);}catch(e){}
function send(vote){
  up.disabled=dn.disabled=true;
  fetch(API+'/api/vote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:page,vote:vote})})
  .then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})})
  .then(function(x){
    if(x.ok){counts(x.j);mark(vote);try{localStorage.setItem(KEY,vote)}catch(e){}}
    else if(x.j&&x.j.counts){counts(x.j.counts);mark(vote);try{localStorage.setItem(KEY,vote)}catch(e){}}
    else{up.disabled=dn.disabled=false;}
  })
  .catch(function(){up.disabled=dn.disabled=false;});
}
up.addEventListener('click',function(){send('up')});
dn.addEventListener('click',function(){send('down')});
})();
