/* Motion, kept quiet: content fades up once as it comes into view, and large numbers count to their value.
   Page changes use the browser's view transitions (route in app.js, end of css/site.css). Off when the visitor asks for less motion. */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const SEL='.ix a,.scs a,.ig a,.rows>a,.lcn,.drs a,.bn_,.rd li,.sg a,.qtl button,.sl a,.hw a,.part .fe,.p3>*,.dbn,.oneq,.ph',seen=new WeakSet();let batch=[],raf=0;
 const flush=()=>{raf=0;batch.sort((a,b)=>a.y-b.y||b.x-a.x).forEach(({e},i)=>{e.animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:560,delay:Math.min(i*40,320),easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'});
  const n=e.querySelector('.num strong');if(n&&/^\d{2,}$/.test(n.textContent)){const to=+n.textContent,t0=performance.now(),f=t=>{const k=Math.min(1,(t-t0)/800);n.textContent=Math.round(to*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}});batch=[]};
 const io=new IntersectionObserver(L=>{for(const x of L)if(x.isIntersecting){io.unobserve(x.target);batch.push({e:x.target,x:x.boundingClientRect.x,y:Math.round(x.boundingClientRect.y/20)});raf||=requestAnimationFrame(flush)}},{rootMargin:'0px 0px 30px'});
 const scan=()=>{for(const e of document.querySelectorAll(SEL))if(!seen.has(e)){seen.add(e);io.observe(e)}};let q=0;
 new MutationObserver(()=>{q||=requestAnimationFrame(()=>{q=0;scan()})}).observe(document.querySelector('main'),{childList:true,subtree:true});scan();
 /* organs rest while they are off the screen */
 const vis=new IntersectionObserver(L=>{for(const x of L)x.target.classList.toggle('off_',!x.isIntersecting)}),had=new WeakSet(),imgs=()=>{for(const e of document.querySelectorAll('main img[src*="subjects/"]'))if(!had.has(e)){had.add(e);vis.observe(e)}};let iq=0;
 new MutationObserver(()=>{iq||=requestAnimationFrame(()=>{iq=0;imgs()})}).observe(document.querySelector('main'),{childList:true,subtree:true});imgs();
 /* cards lean to the finger or the mouse */
 const CARD='.pst a,.ts_ a,.go_,.ix a,.hgs a,.crs,.scs a,.qtl button,.sl a';let cur=null;
 const lean=(c,v)=>{const r=c.getBoundingClientRect(),x=(v.clientX-r.left)/r.width,y=(v.clientY-r.top)/r.height,k=Math.min(7,1400/r.width);c.style.setProperty('--ry',((x-.5)*k*2).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-y)*k*2).toFixed(2)+'deg');c.style.setProperty('--lx',x*100+'%');c.style.setProperty('--ly',y*100+'%')};
 const drop=()=>{if(!cur)return;cur.classList.remove('hold','ov');cur.style.setProperty('--rx','0deg');cur.style.setProperty('--ry','0deg');cur=null};
 const take=c=>{if(cur!=c)drop();cur=c;if(!c.classList.contains('ln_')){const s=getComputedStyle(c);if(s.position=='static')c.style.position='relative';const i=document.createElement('i');i.className='lit_';i.setAttribute('aria-hidden','true');c.append(i);c.classList.add('ln_')}};
 addEventListener('pointerdown',v=>{const c=v.target.closest?.(CARD);if(c){take(c);c.classList.add('hold');lean(c,v)}
  const b=v.target.closest?.('main .b');if(b&&!b.disabled){const r=b.getBoundingClientRect(),i=document.createElement('i'),s=getComputedStyle(b);if(s.position=='static')b.style.position='relative';if(s.overflow=='visible')b.style.overflow='clip';i.className='rp_';i.setAttribute('aria-hidden','true');i.style.cssText=`left:${v.clientX-r.left}px;top:${v.clientY-r.top}px;width:${r.width*2.2}px;height:${r.width*2.2}px`;b.append(i);setTimeout(()=>i.remove(),650)}},{passive:true});
 addEventListener('pointermove',v=>{if(v.pointerType=='mouse'){const c=v.target.closest?.(CARD);if(!c)return drop();take(c);c.classList.add('ov');lean(c,v)}else if(cur)lean(cur,v)},{passive:true});
 for(const k of['pointerup','pointercancel'])addEventListener(k,v=>{if(v.pointerType=='mouse')cur?.classList.remove('hold');else drop()},{passive:true});
}
