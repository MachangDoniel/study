// Left panel with a folder tree, built from the paths in pages.js. Load it after pages.js on every page.
{
const base=new URL('.',document.currentScript.src).href,root=document.documentElement,here=location.href.split(/[?#]/)[0].replace(/\.html$/,'').replace(/\/index$/,'/');
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
document.head.insertAdjacentHTML('beforeend',`<style>
#side{position:fixed;inset:0 auto 0 0;width:280px;max-width:86vw;overflow-y:auto;background:var(--bg);color:var(--ink);border-right:1.5px solid var(--line);padding:16px;z-index:20;font-size:15px;line-height:1.4;visibility:hidden;transform:translateX(-100%)}
.side #side{visibility:visible;transform:none}
#side ul{list-style:none;margin:0;padding:0 0 0 12px;border-left:1.5px solid var(--line);margin-left:7px}
#side li{margin:0;border:0;max-width:none}
#side a{display:flex;justify-content:space-between;gap:8px;padding:9px 8px;color:inherit;text-decoration:none;border-radius:3px}
#side a:hover{text-decoration:underline}
#side a[aria-current]{background:#ffd84a;color:#101418;font-weight:700}
#side a small{font-size:13px;white-space:nowrap;color:inherit}
#side summary{cursor:pointer;font-weight:700;padding:9px 0}
#side .home{font-weight:700;padding-left:0;margin:8px 0}#side .home[aria-current]{padding-left:8px}
#side button,#open{font:600 15px Manrope,system-ui,sans-serif;min-height:44px;padding:8px 14px;border:1.5px solid var(--ink);border-radius:4px;background:var(--bg);color:var(--ink);cursor:pointer}
#open{margin:12px max(5vw,16px)}
#shade{display:none}
@media(min-width:1000px){:root.side{--side:280px}.side body{padding-left:280px}.side #open{display:none}}
@media(max-width:999px){.side #shade{display:block;position:fixed;inset:0;background:#0009;z-index:19}}
</style>`);
const tree={};for(const p of window.PAGES){const d=p.url.split('/').slice(0,-1);let t=tree;for(const f of d)t=(t.dirs??={})[f]??={};(t.pages??=[]).push(p)}
const el=(t,s)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;return e};
const link=(text,url)=>{const a=el('a');a.href=base+url;a.append(el('span',text));if(here===(base+url).replace(/\.html$/,''))a.setAttribute('aria-current','page');return a};
const list=t=>{const ul=el('ul');
 for(const [name,sub] of Object.entries(t.dirs??{})){const li=el('li'),d=el('details');d.open=true;d.append(el('summary',name.replace(/-/g,' ')),list(sub));li.append(d);ul.append(li)}
 for(const p of t.pages??[]){const li=el('li'),a=link((p.chapter?p.chapter+'. ':'')+p.title,p.url),s=get('quiz:'+p.url);if(s)a.append(el('small',s));li.append(a);ul.append(li)}
 return ul};
const side=el('nav');side.id='side';side.setAttribute('aria-label','All study pages');
const hide=el('button','Hide panel'),open=el('button','Show contents'),shade=el('div');open.id='open';shade.id='shade';open.setAttribute('aria-controls','side');
const draw=()=>{const h=link('Study home','');h.className='home';side.replaceChildren(hide,h,list(tree))};
const wide=matchMedia('(min-width:1000px)');
const set=(on,save)=>{root.classList.toggle('side',on);open.setAttribute('aria-expanded',on);if(save&&wide.matches)put('panel',on?'open':'closed')};
const auto=()=>set(wide.matches&&get('panel')!=='closed');
hide.onclick=()=>{set(false,true);open.focus()};open.onclick=()=>{set(true,true);hide.focus()};shade.onclick=()=>set(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!wide.matches&&root.classList.contains('side')){set(false);open.focus()}});
addEventListener('quizscore',draw);wide.addEventListener('change',auto);addEventListener('quizscore',draw);
draw();document.body.prepend(side,shade,open);auto();
}
