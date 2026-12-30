/* Accounts with Firebase: email + password, and phone + SMS code when config.js turns it on.
   The start page and the page of each part are open; the lessons and everything else ask for sign-in. With cloud:true in config.js, name, phone and
   study progress are also kept in Firestore, users/{uid}, readable only by that person (firestore.rules). */
const C=window.NK_CONFIG||{},gated=()=>!['','home','learn','3d','test','tools'].includes(location.hash.slice(1)),lock=()=>document.documentElement.toggleAttribute('data-locked',!user&&gated());let user=null,ready=false;
if(C.firebase?.apiKey){
const css=document.createElement('style');css.textContent=`[data-locked] main,[data-locked] footer{visibility:hidden}#nkl .cl{justify-self:start;border:0;background:none;color:var(--mut);font-weight:700;min-height:44px;padding:0;cursor:pointer}
#nkl{border:0;padding:0;margin:auto;width:min(94vw,440px);max-height:94dvh;border-radius:24px;background:#fff;color:var(--ink);overflow:auto}#nkl::backdrop{background:#062a33e0}
#nkl form{display:grid;gap:14px;padding:26px 24px 24px}#nkl h2{font-size:26px}#nkl label{display:grid;gap:4px;font-weight:700;font-size:15px}#nkl input{direction:ltr;text-align:left}#nkl input[name=name]{direction:rtl;text-align:right}
#nkl .b{width:100%;min-height:54px;font-size:18px}#nkl .tx{border:0;background:none;color:var(--r);font-weight:700;min-height:44px;padding:0 4px;cursor:pointer;text-align:start}#nkl .er{color:#b3261e;background:var(--nob);border-radius:12px;padding:10px 14px;font-weight:500}#nkl .er.g{color:var(--ok);background:var(--okb)}#nkl .er:empty{display:none}
#nkl .ln{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 12px}.nku{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:8px;font-weight:700}.nku button{border:0;background:none;color:var(--r);font-weight:700;min-height:44px;cursor:pointer}`;document.head.append(css);
const D=document.createElement('dialog');D.id='nkl';D.setAttribute('aria-label','چوونەژوورەوە');document.body.append(D);
lock();
const F=await import('./firebase.js').catch(()=>{D.innerHTML='<form><h2>ئینتەرنێت نییە</h2><button class="b">دووبارە هەوڵ بدەرەوە</button></form>';D.querySelector('form').onsubmit=e=>{e.preventDefault();location.reload()};if(gated())D.showModal();throw Error('firebase')}),app=F.initializeApp(C.firebase),auth=F.getAuth(app),db=C.cloud&&F.getFirestore(app);auth.languageCode='ku';
if(C.emulator){F.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});if(db)F.connectFirestoreEmulator(db,'127.0.0.1',8080);auth.settings.appVerificationDisabledForTesting=true}
const LS=localStorage,ref=u=>F.doc(db,'users',u.uid),E={'auth/invalid-credential':'ئیمەیل یان وشەی نهێنی هەڵەیە.','auth/wrong-password':'ئیمەیل یان وشەی نهێنی هەڵەیە.','auth/user-not-found':'ئیمەیل یان وشەی نهێنی هەڵەیە.','auth/email-already-in-use':'ئەم ئیمەیلە پێشتر تۆمار کراوە. بچۆ ژوورەوە.','auth/invalid-email':'ئیمەیلەکە ڕاست نییە.','auth/weak-password':'وشەی نهێنی دەبێت لانیکەم 8 پیت بێت.','auth/invalid-phone-number':'ژمارەکە ڕاست نییە.','auth/invalid-verification-code':'کۆدەکە هەڵەیە.','auth/code-expired':'کاتی کۆدەکە بەسەرچوو. داوای کۆدێکی نوێ بکە.','auth/too-many-requests':'زۆر هەوڵت دا. کەمێک چاوەڕێ بکە.','auth/network-request-failed':'ئینتەرنێتەکەت بپشکنە.','nk/phone':'ژمارەی مۆبایلەکە ڕاست نییە. وەک 0750 123 4567 بینووسە.'};
const digits=s=>s.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776);
const tel=s=>{s=digits(s).replace(/[^\d+]/g,'').replace(/^00/,'+');if(s[0]!='+')s=(C.countryCode||'+964')+s.replace(/^0/,'');if(!/^\+\d{9,15}$/.test(s))throw{code:'nk/phone'};return s};
let mode='in',code=null,joining=null;
const fld=(n,l,a)=>`<label>${l}<input name="${n}" id="nk-${n}" required ${a}></label>`;
const V={in:['چوونەژوورەوە',()=>fld('email','ئیمەیل','type="email" autocomplete="email"')+fld('pass','وشەی نهێنی','type="password" autocomplete="current-password"'),'بچۆ ژوورەوە'],
up:['ئەکاونتی نوێ',()=>fld('name','ناو','autocomplete="name" maxlength="60"')+(db?fld('phone','ژمارەی مۆبایل','type="tel" autocomplete="tel" placeholder="0750 123 4567"'):'')+fld('email','ئیمەیل','type="email" autocomplete="email"')+fld('pass','وشەی نهێنی (8 پیت یان زیاتر)','type="password" minlength="8" autocomplete="new-password"'),'ئەکاونت دروست بکە'],
re:['وشەی نهێنیت لەبیر چووە؟',()=>fld('email','ئیمەیل','type="email" autocomplete="email"'),'لینکم بۆ بنێرە'],
ph:['بە ژمارەی مۆبایل',()=>fld('phone','ژمارەی مۆبایل','type="tel" autocomplete="tel" placeholder="0750 123 4567"')+'<div id="nkc"></div>','کۆدم بۆ بنێرە'],
co:['کۆدی ناو SMS',()=>fld('code','کۆدی 6 ژمارەیی','inputmode="numeric" autocomplete="one-time-code" maxlength="6"'),'پشتڕاستی بکەرەوە']};
const say=(m,g)=>{const e=D.querySelector('.er');e.textContent=m;e.className='er'+(g?' g':'')};
const go=m=>{mode=m;const v=V[m],b=(k,x)=>`<button type="button" class="tx" data-m="${k}">${x}</button>`;
D.innerHTML=`<form><button type="button" class="cl">گەڕانەوە بۆ سەرەتا</button><h2>${v[0]}</h2>${v[1]()}<p class="er" role="alert"></p><button class="b">${v[2]}</button><div class="ln">${m=='in'?b('up','ئەکاونتم نییە')+b('re','وشەی نهێنیم لەبیر چووە'):b('in','گەڕانەوە بۆ چوونەژوورەوە')}${C.phone&&(m=='in'||m=='up')?b('ph','بە ژمارە و کۆدی SMS'):''}</div></form>`;
D.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>go(x.dataset.m));D.querySelector('.cl').onclick=back;D.querySelector('form').onsubmit=submit;D.querySelector('input').focus()};
const submit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),b=D.querySelector('.b');b.disabled=true;say('');
try{if(mode=='in')await F.signInWithEmailAndPassword(auth,f.email.trim(),f.pass);
if(mode=='up'){const phone=db?tel(f.phone):'';let ok;joining=new Promise(r=>ok=r);try{const{user}=await F.createUserWithEmailAndPassword(auth,f.email.trim(),f.pass);await F.updateProfile(user,{displayName:f.name.trim()});if(db)await F.setDoc(ref(user),{name:f.name.trim(),phone,email:user.email,created:Date.now()},{merge:true})}finally{ok();joining=null}}
if(mode=='re'){await F.sendPasswordResetEmail(auth,f.email.trim());say('ئەگەر ئەم ئیمەیلە تۆمار کرابێت، لینکەکەت بۆ دێت. بەشی Spam یش ببینە.',1)}
if(mode=='ph'){const p=tel(f.phone);const rv=new F.RecaptchaVerifier(auth,'nkc',{size:'invisible'});try{code=await F.signInWithPhoneNumber(auth,p,rv)}finally{rv.clear()}go('co');return}
if(mode=='co')await code.confirm(digits(f.code))}
catch(x){console.error(x);say(E[x?.code]||'کێشەیەک ڕوویدا. دووبارە هەوڵ بدەرەوە.')}b.disabled=false};
const back=()=>{D.close();if(gated())location.hash='home'};D.addEventListener('cancel',e=>{e.preventDefault();back()});
const open=()=>{go('in');if(!D.open)D.showModal()};
/* progress: the site keeps it in localStorage nk1; copy it to the account */
let timer=0;const set=Storage.prototype.setItem,raw=(k,v)=>set.call(LS,k,v);
const push=async()=>{clearTimeout(timer);timer=0;const p=LS.getItem('nk1');if(!db||!user||!p)return;const at=Date.now();try{await F.setDoc(ref(user),{progress:p,at},{merge:true});raw('nk1at',at)}catch(e){console.error(e)}};
Storage.prototype.setItem=function(k,v){set.call(this,k,v);if(this===LS&&k=='nk1'&&user&&db){raw('nk1dirty','1');clearTimeout(timer);timer=setTimeout(()=>push().then(()=>timer||LS.removeItem('nk1dirty')),2500)}};
addEventListener('visibilitychange',()=>{if(document.hidden&&timer)push()});
const pull=async u=>{if(!db)return{d:{}};const own=LS.getItem('nk1u'),s=await F.getDoc(ref(u)),d=s.data()||{};if(!s.exists())await F.setDoc(ref(u),{phone:u.phoneNumber||'',email:u.email||'',created:Date.now()},{merge:true});
const mine=own==u.uid,here=LS.getItem('nk1');let re=false;
if(own&&!mine){LS.removeItem('nk1');LS.removeItem('nk1dirty');re=true}
if(d.progress&&!(mine&&LS.getItem('nk1dirty'))&&d.progress!=LS.getItem('nk1')){raw('nk1',d.progress);re=true}
raw('nk1u',u.uid);if(!d.progress&&here&&(!own||mine)||mine&&LS.getItem('nk1dirty')){await push();LS.removeItem('nk1dirty')}return{d,re}};
const bar=(u,d)=>{document.querySelector('.nku')?.remove();const x=document.createElement('div');x.className='nku';const n=document.createElement('span');n.textContent=u.displayName||d.name||u.email||u.phoneNumber;const b=document.createElement('button');b.type='button';b.textContent='چوونەدەرەوە';b.onclick=async()=>{b.disabled=true;if(LS.getItem('nk1dirty')){await push();LS.removeItem('nk1dirty')}user=null;await F.signOut(auth);if(db)for(const k of['nk1','nk1u','nk1at','nk1dirty'])LS.removeItem(k);location.replace(location.pathname)};x.append(n,b);document.querySelector('.ms_').append(x)};
const guest=()=>{document.querySelector('.nku')?.remove();const x=document.createElement('div');x.className='nku';x.innerHTML='<button type="button">چوونەژوورەوە یان ئەکاونتی نوێ</button>';x.firstChild.onclick=()=>{document.getElementById('menu').close();open()};document.querySelector('.ms_').append(x)};
const check=()=>{lock();if(ready&&!user&&gated())open()};addEventListener('hashchange',check);
F.onAuthStateChanged(auth,async u=>{if(!u){user=null;ready=true;guest();check();return}
if(joining)await joining;let r={d:{}};try{r=await pull(u)}catch(e){console.error(e)}
if(r.re){location.reload();return}
user=u;ready=true;bar(u,r.d);lock();if(D.open)D.close()});
}
