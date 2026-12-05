/* header layout styles */
(function(){
var css='#lk{display:flex;gap:10px;margin:18px 0 4px;align-items:center}'
+'.lk-down{display:none!important}'
+'#lk .lk{display:inline-flex;align-items:center;gap:7px;padding:6px 14px;border:1px solid #cfd6dd;border-radius:999px;background:#fff;color:#1d1d1f;font:inherit;font-weight:600;font-size:15px;line-height:1.2;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}'
+'#lk .lk:hover:not(:disabled){background:#f2f6fa}'
+'#lk .lk.on{border-color:#2e9e4f;background:#e6f6ea;cursor:default}'
+'#lk .lk:disabled{cursor:default;opacity:.7}'
+'#lk .lk span{font-variant-numeric:tabular-nums}';
css+='.lang a[href^="../zh/"]::before{background:linear-gradient(135deg,#de2910 70%,#ffde00 70%)}';
css+='header .t{display:flex;align-items:center;flex-wrap:nowrap;gap:10px;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}header .t #lk{margin:0 0 0 auto;gap:10px;flex:none}header .t #lk .lk{padding:0 12px;height:32px;min-width:44px;box-sizing:border-box;font-size:14px;gap:5px;justify-content:center}header .t .lg{flex:none}header .t{white-space:nowrap}@media(max-width:480px){header .t{font-size:14px;gap:8px}header .t .lg{height:24px!important;margin-right:5px!important}header .t #lk{gap:8px}header .t #lk .lk{padding:0 8px;height:26px;min-width:36px;font-size:12px;gap:3px;justify-content:center}}';
css+='.hrow{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;margin-top:8px}.hrow .hb{justify-self:start}.hrow .mb{justify-self:center}.hrow .dlb{justify-self:end}.hrow .mb,.hrow .hb,.hrow .dlb{margin:0!important;float:none!important}';
css+='.hb{display:inline-block;box-sizing:border-box;width:40px;height:40px;padding:0;vertical-align:top;margin:8px 0 0 8px;text-decoration:none;border:0;border-radius:50%;background:transparent}.hb img{display:block;width:100%;height:100%}@media(max-width:480px){.hb{width:36px;height:36px;margin-left:6px}header .dlb{padding:0 10px;font-size:14px}header .mb{padding:0 10px}}';
css+='header .t a.hc{margin-left:auto!important;flex:none}';
var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
})();
