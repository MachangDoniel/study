// Shared teaching code for the cryptography pages. Not for production use.
const $=i=>document.getElementById(i);
const enc=s=>[...new TextEncoder().encode(s)],hx=b=>b.toString(16).padStart(2,'0'),hex=a=>a.map(hx).join('');
const un=h=>h.match(/../g).map(x=>parseInt(x,16)),xor=(a,b)=>a.map((x,i)=>x^b[i]);
const split=a=>{const r=[];for(let i=0;i<a.length;i+=16)r.push(a.slice(i,i+16));return r};
const show=a=>a.map(b=>b>31&&b<127?String.fromCharCode(b):'·').join('');
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// AES-128
const xt=b=>((b<<1)^(b&128?27:0))&255,mu=(a,b)=>{let r=0;while(b){if(b&1)r^=a;a=xt(a);b>>=1}return r};
const S=[],I=[];
for(let i=0;i<256;i++){let v=0;if(i)for(let j=1;j<256;j++)if(mu(i,j)===1){v=j;break}
 let s=99;for(let k=0;k<5;k++)s^=((v<<k)|(v>>(8-k)))&255;S[i]=s;I[s]=i}
const expand=k=>{const w=[];for(let i=0;i<4;i++)w.push(k.slice(4*i,4*i+4));let rc=1;
 for(let i=4;i<44;i++){let t=w[i-1].slice();if(i%4===0){t=[S[t[1]]^rc,S[t[2]],S[t[3]],S[t[0]]];rc=xt(rc)}w.push(xor(w[i-4],t))}
 return Array.from({length:11},(_,r)=>w.slice(4*r,4*r+4).flat())};
const shift=(s,d)=>s.map((_,i)=>s[(i+d*4*(i%4)+16)%16]);
const mix=(s,m)=>s.map((_,i)=>{const c=i-i%4,r=i%4;return [0,1,2,3].reduce((a,j)=>a^mu(s[c+j],m[(j-r+4)%4]),0)});
const E=(b,W,tr)=>{let s=xor(b,W[0]);tr&&tr.push({a:b,k:W[0],o:s});
 for(let r=1;r<11;r++){const a=s,sb=s.map(x=>S[x]),sh=shift(sb,1),mc=r<10?mix(sh,[2,3,1,1]):sh;s=xor(mc,W[r]);tr&&tr.push({a,sb,sh,mc,k:W[r],o:s})}return s};
const D=(b,W)=>{let s=xor(b,W[10]);for(let r=9;r>=0;r--){s=xor(shift(s,-1).map(x=>I[x]),W[r]);if(r)s=mix(s,[14,11,13,9])}return s};
const KEY=un('2b7e151628aed2a6abf7158809cf4f3c'),W=expand(KEY),Z=Array(16).fill(0);
const pad=a=>{const n=16-a.length%16;return a.concat(Array(n).fill(n))};
const ecb=a=>split(pad(a)).map(b=>E(b,W));
const reps=l=>{const h=l.map(hex);return h.map(x=>h.filter(y=>y===x).length>1)};
const G=(b,cap='',o={})=>`<figure class="g ${o.c||''}"><figcaption>${cap}</figcaption><div>${b.map((x,i)=>`<span${o.pad!=null&&i>=o.pad?' class="pad"':''}>${hx(x)}</span>`).join('')}</div>${o.t?`<small>${esc(show(b))}</small>`:''}</figure>`;
const rowOf=(l,cap,o={})=>{const r=reps(l);return `<div class="lane">${l.map((b,i)=>G(b,cap+' '+(i+1),{...o,c:r[i]?'rep':''})).join('')||'<span>Empty message, no blocks</span>'}</div>`};
const lanes=(n,f)=>`<div class="lane">${Array.from({length:n},(_,i)=>`<div>${f(i)}</div>`).join('')||'<span>Empty message, no blocks</span>'}</div>`;
const ar=t=>`<div class="ar">${t}</div>`,op=t=>`<div class="op">${t}</div>`,fl=(...x)=>`<div class="flow">${x.join('')}</div>`,sy=t=>`<span class="sym">${t}</span>`;

const press=(ids,on)=>ids.forEach(i=>$(i).setAttribute('aria-pressed',i===on));
const chs=PAGES.filter(p=>p.topic==='Cryptography'),at=chs.findIndex(p=>location.pathname.replace(/\.html$/,'').endsWith(p.url.replace(/\.html$/,''))),file=p=>p.url.split('/').pop();
$('nav').innerHTML='<a href="../../">All study pages</a>'+chs.map((p,i)=>`<a href="${file(p)}"${i===at?' aria-current="page"':''}>${p.chapter}. ${p.short}</a>`).join('');
document.querySelector('h1').insertAdjacentHTML('beforebegin',`<p style="margin:0 0 8px;font-weight:600">Chapter ${at+1} of ${chs.length}</p>`);
document.querySelector('section:last-of-type').insertAdjacentHTML('afterend',`<footer>${[[at-1,'Previous'],[at+1,'Next']].map(([i,t])=>chs[i]?`<a href="${file(chs[i])}"><span>${t} chapter</span><b>${chs[i].chapter}. ${chs[i].title}</b></a>`:'<span></span>').join('')}</footer>`);
