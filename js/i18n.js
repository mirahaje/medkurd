/* The language of the site: Kurdish (the text in the files), English or Arabic. The person chooses; it is kept in localStorage 'lang'.
   lang/<l>/core.js holds the words of the pages by their Kurdish text, the other packs hold the long texts by a short hash of it.
   TR(s) gives the chosen language, or the Kurdish text itself while a piece is not translated yet. */
{
const Q=new URLSearchParams(location.search).get('lang'),N={ku:'کوردی',en:'English',ar:'العربية'};const READY=1;/* 1: the choice is shown to everyone */let l='ku',asked=0;try{if(N[Q])localStorage.setItem('lang',Q);const v=localStorage.getItem('lang');if(N[v]){l=v;asked=1}}catch{}
window.LNG=l;window.LANGS=N;
const KU=/[ڕڵێۆەیکپچژگڤھ]/,AR=/[\u0600-\u06ff]/,hash=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
const core=new Map(),far=new Map(),memo=new Map();let rx=null;
window.TRP=(o,h)=>{const m=h?far:core;for(const k in o)m.set(k,o[k]);memo.clear();rx=null};
const get=s=>core.get(s)??far.get(hash(s)),esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/* a text put together from pieces and values: the known pieces in it are changed, longest first */
const mix=s=>{if(!rx)rx=new RegExp('(?<![\\u0600-\\u06ff])(?:'+[...core.keys()].filter(k=>k.length>1&&k!='چارە'&&k!='خواز'&&AR.test(k)).sort((a,b)=>b.length-a.length).map(esc).join('|')+')(?![\\u0600-\\u06ff])','g');return s.replace(rx,k=>core.get(k))};
const one=s=>{if(!AR.test(s))return s;let v=get(s);if(v!==undefined)return v;const a=s.match(/^\s*/)[0],z=s.slice(a.length).match(/\s*$/)[0],m=s.slice(a.length,s.length-z.length);v=get(m);if(v!==undefined)return a+v+z;v=get(m.replace(/[\u200f\u2066-\u2069]/g,''));if(v!==undefined)return a+v+z;
 /* the same sentence with other numbers */
 const q=s.match(/^(\s*)(?:وانەی (\d+) لە (\d+)|نزیکەی (\d+) خولەک خوێندنەوە)(\s*)$/);if(q)return q[1]+(q[2]?(l=='en'?`Lesson ${q[2]} of ${q[3]}`:`الدرس ${q[2]} من ${q[3]}`):l=='en'?`About ${q[4]} min to read`:`قراءة نحو ${q[4]} دقائق`)+q[5];
 if(!KU.test(s))return s;v=mix(s);if(l=='en')v=v.replace(/\b(\d+) step\b/g,(x,n)=>n=='1'?x:n+' steps').replace(/^(\d+) Medicines$/,(x,n)=>n+(n=='1'?' medicine':' medicines'));return KU.test(v.replaceAll('چارەخواز',''))?s:v};
window.TR=l=='ku'?s=>s:s=>{if(typeof s!='string'||!AR.test(s))return s;let v=memo.get(s);if(v===undefined){v=one(s);if(l=='en'&&!KU.test(v))v=v.replace(/\s*،/g,',').replace(/\s*؛/g,';').replace(/؟/g,'?');if(memo.size<9000)memo.set(s,v)}return v};
/* a list kept as one long text: line by line, cell by cell */
window.TRL=l=='ku'?s=>s:s=>s.split('\n').map(x=>{const v=AR.test(x)?get(x.trim()):x;return v!==undefined?v:x.split('|').map(c=>AR.test(c)?get(c)??get(c.trim())??c:c).join('|')}).join('\n');
window.setLang=v=>{try{localStorage.setItem('lang',v)}catch{}const u=new URL(location.href);u.searchParams.delete('lang');history.replaceState(null,'',u);location.reload()};
const H=document.documentElement;
if(l!='ku'){H.lang=l;H.dir=l=='ar'?'rtl':'ltr';H.classList.add('l-'+l);
 const A=['aria-label','placeholder','alt','title','data-l','label','aria-valuetext'],txt=n=>{const s=n.nodeValue;if(!AR.test(s)||/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode?.nodeName)||n.parentElement?.closest('[data-nt]'))return;const v=window.TR(s);if(v!==s)n.nodeValue=v},at=e=>{for(const a of A){const s=e.getAttribute(a);if(s&&AR.test(s)){const v=window.TR(s);if(v!==s)e.setAttribute(a,v)}}},
 walk=r=>{if(r.nodeType==3)return txt(r);if(r.nodeType!=1)return;at(r);const w=document.createTreeWalker(r,5);for(let n;n=w.nextNode();)n.nodeType==3?txt(n):at(n)};
 const mo=new MutationObserver(L=>{for(const m of L){if(m.type=='characterData')txt(m.target);else if(m.type=='attributes')at(m.target);else for(const n of m.addedNodes)walk(n)}mo.takeRecords()});mo.observe(H,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:A});
 document.addEventListener('DOMContentLoaded',()=>walk(H));
 /* English runs from left to right: what the style sheets place on a side by name goes to the other side */
 if(l=='en'){const P=[['left','right'],['margin-left','margin-right'],['padding-left','padding-right'],['border-left-width','border-right-width'],['border-left-style','border-right-style'],['border-left-color','border-right-color']],sw=r=>{if(r.cssRules&&r.cssRules.length)for(const x of r.cssRules)sw(x);const y=r.style;if(!y||/dir="?ltr|\.l-en/.test(r.selectorText||''))return;const a=y.textAlign;if(y.direction=='rtl')y.direction='ltr';if(a=='right'||a=='left')y.setProperty('text-align',a=='right'?'left':'right',y.getPropertyPriority('text-align'));
  for(const[u,v]of P){const p=y.getPropertyValue(u),q=y.getPropertyValue(v);if(p==q||/%|calc|var/.test(p+q))continue;const i=y.getPropertyPriority(u),j=y.getPropertyPriority(v);y.removeProperty(u);y.removeProperty(v);if(q)y.setProperty(u,q,j);if(p)y.setProperty(v,p,i)}};
  document.addEventListener('DOMContentLoaded',()=>{for(const s of document.styleSheets)try{for(const r of s.cssRules)sw(r)}catch{}})}
 /* a page that is mostly Kurdish yet says so */
 const note=()=>{let n=0;const m=document.querySelector('main');if(!m)return;const w=document.createTreeWalker(m,4);for(let x;n<160&&(x=w.nextNode());)if(KU.test(x.nodeValue)&&x.parentElement.offsetParent)n+=x.nodeValue.trim().length;let b=document.getElementById('lgn');if(!b){b=document.createElement('p');b.id='lgn';b.textContent=TR('ئەم بەشە هێشتا بە کوردییە. وەرگێڕانەکەی بەڕێوەیە.');document.body.append(b)}b.hidden=n<160;clearTimeout(b.t);if(!b.hidden)b.t=setTimeout(()=>b.hidden=true,6000)};
 addEventListener('hashchange',()=>setTimeout(note,900));addEventListener('load',()=>setTimeout(note,1200));
 for(const p of window.LPACKS||['core'])document.write(`<script src="lang/${l}/${p}.js"><\/script>`)}
/* the choice: at the first visit, and always from the button in the top bar */
const ask=first=>{let d=document.getElementById('lng');if(!d){d=document.createElement('dialog');d.id='lng';d.setAttribute('data-nt','');d.setAttribute('aria-label','Language');d.innerHTML=`<p lang="ckb" dir="rtl">زمان هەڵبژێرە</p><p lang="en" dir="ltr">Choose your language</p><p lang="ar" dir="rtl">اختر اللغة</p><div>${Object.entries(N).map(([k,n])=>`<button data-g="${k}" lang="${k=='ku'?'ckb':k}"${k==l?' aria-current="true"':''}>${n}</button>`).join('')}</div>`;document.body.append(d);d.onclick=e=>{const b=e.target.closest('[data-g]');if(b){const v=b.dataset.g;if(v==l){try{localStorage.setItem('lang',v)}catch{}d.close()}else setLang(v)}else if(e.target==d)d.close()}}d.showModal()};
window.askLang=ask;
document.addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('lb');if(b){b.hidden=!READY&&l=='ku';b.onclick=()=>ask()}if(READY&&!asked&&!navigator.webdriver)ask(1)});
/* a second line that only repeats the name above it is not shown */
const nr=s=>s.trim().toLowerCase().replace(/s$/,''),dup=()=>{wt=0;for(const e of document.querySelectorAll('main small,main .en,#menu small,main .t-labs td:nth-child(2)')){let s='';for(let n=e.previousSibling;n;n=n.previousSibling)s=n.textContent+s;const t=nr(e.textContent);e.classList.toggle('dup',!!t&&t==nr(s))}};let wt=0;
new MutationObserver(()=>{wt||=setTimeout(dup,60)}).observe(document.documentElement,{childList:true,subtree:true});
}
