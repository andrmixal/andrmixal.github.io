(function(){
var IMG=/\.(jpe?g|png|bmp|gif|webp)(\?.*)?$/i;
var T={en:["Back","Download","Print"],uk:["Назад","Скачати","Друкувати"],ru:["Назад","Скачать","Распечатать"],de:["Zurück","Herunterladen","Drucken"],tr:["Geri","İndir","Yazdır"],fr:["Retour","Télécharger","Imprimer"],bg:["Назад","Изтегляне","Печат"],pl:["Wstecz","Pobierz","Drukuj"],zh:["返回","下载","打印"],ja:["戻る","ダウンロード","印刷"]};
var lg=(document.documentElement.lang||'').slice(0,2);
if(!T[lg]){var pm=location.pathname.match(/\/(ru|uk|en|de|tr|fr|bg|pl|zh|ja)\//);lg=pm?pm[1]:'ru';}
var L=T[lg];
var main=document.querySelector('main')||document.body;
var nodes=main.querySelectorAll('h2,a[href]'),sec=0,groups={};
nodes.forEach(function(n){
 if(n.tagName==='H2'){sec++;return;}
 var h=n.getAttribute('href');
 if(!IMG.test(h))return;
 var g=groups[sec]=groups[sec]||[];
 n._g=g;n._i=g.length;g.push(n);
 n.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();open(n._g,n._i);});
});
var ov,im,dl,cnt,G,I,sx=0,sy=0,ps=false;
function build(){
 var st=document.createElement('style');
 st.textContent='.lbov{position:fixed;inset:0;z-index:9990;display:none;flex-direction:column;background:#e8e8ea;font-family:system-ui,Arial,sans-serif}.lbov .bar{display:flex;flex-wrap:nowrap;gap:6px;align-items:center;padding:6px 8px;background:#f5f5f7;border-bottom:1px solid #ddd;flex:none}.lbov .sp{flex:1}.lbov .btn{display:inline-block;font:600 14px/30px system-ui,Arial,sans-serif;height:32px;padding:0 10px;box-sizing:border-box;border-radius:6px;text-decoration:none;white-space:nowrap;cursor:pointer;border:1px solid #4a6ea6;margin:0}.lbov .btn.p{background:#4a6ea6;color:#fff}.lbov .btn.s{background:#fff;color:#0b57d0}.lbov .sc{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:10px 8px 20px;text-align:center}.lbov img{display:block;max-width:100%;width:auto;height:auto;margin:0 auto;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25)}.lbov .nv{display:none;justify-content:center;align-items:center;gap:14px;padding:10px 0 0;color:#444;font-size:14px}.lbov .nv button{font:600 14px system-ui,Arial,sans-serif;height:32px;min-width:44px;border-radius:6px;border:1px solid #4a6ea6;background:#fff;color:#0b57d0}@media print{body>*:not(.lbov){display:none!important}body{overflow:visible!important;background:#fff!important}.lbov{position:static!important;display:block!important;background:#fff!important}.lbov .bar,.lbov .nv{display:none!important}.lbov .sc{overflow:visible;padding:0}.lbov img{box-shadow:none;max-width:100%;page-break-inside:avoid}}';
 document.head.appendChild(st);
 ov=document.createElement('div');ov.className='lbov';
 ov.innerHTML='<div class="bar"><a class="btn s bk" href="#">\u2190 <span></span></a><span class="sp"></span><a class="btn p dl" href="#" download><span></span></a><button class="btn p pr" type="button"><span></span></button></div><div class="sc"><img alt=""><div class="nv"><button class="pv" type="button">\u2039</button><span class="cn"></span><button class="nx" type="button">\u203a</button></div></div>';
 document.body.appendChild(ov);
 var sp=ov.querySelectorAll('.btn span');sp[0].textContent=L[0];sp[1].textContent=L[1];sp[2].textContent=L[2];
 im=ov.querySelector('img');dl=ov.querySelector('.dl');cnt=ov.querySelector('.cn');
 ov.querySelector('.bk').onclick=function(e){e.preventDefault();close();};
 ov.querySelector('.pr').onclick=function(){window.print();};
 ov.querySelector('.pv').onclick=function(){go(-1);};
 ov.querySelector('.nx').onclick=function(){go(1);};
 var sc=ov.querySelector('.sc');
 sc.addEventListener('touchstart',function(e){sx=e.changedTouches[0].clientX;sy=e.changedTouches[0].clientY;},{passive:true});
 sc.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
  if(G.length>1&&Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*2)go(dx<0?1:-1);},{passive:true});
 document.addEventListener('keydown',function(e){if(ov.style.display==='none')return;
  if(e.key==='Escape')close();else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1);});
}
function show(){var a=G[I];im.src=a.href;dl.href=a.href;dl.setAttribute('download',decodeURIComponent(a.href.split('/').pop().split('?')[0]));
 var nv=ov.querySelector('.nv');nv.style.display=G.length>1?'flex':'none';cnt.textContent=(I+1)+' / '+G.length;ov.querySelector('.sc').scrollTop=0;}
function open(g,i){if(!ov)build();G=g;I=i;ov.style.display='flex';document.body.style.overflow='hidden';show();if(!ps){ps=true;history.pushState({lbov:1},'');}}
function go(d){I=(I+d+G.length)%G.length;show();}
function hide(){ov.style.display='none';im.removeAttribute('src');document.body.style.overflow='';}function close(){if(ps){ps=false;history.back();}hide();}window.addEventListener('popstate',function(){if(ps){ps=false;hide();}});
})();

