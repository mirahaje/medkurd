/* Motion, kept quiet: content fades up once as it comes into view, and large numbers count to their value.
   Page changes use the browser's view transitions (route in app.js, end of css/site.css). Off when the visitor asks for less motion. */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const SEL='.ix a,.scs a,.ig a,.rows>a,.lcn,.drs a,.bn_,.rd li,.sg a,.qtl button,.sl a,.hw a,.part .fe,.p3>*,.dbn,.oneq,.ph',seen=new WeakSet();let batch=[],raf=0;
 const flush=()=>{raf=0;batch.sort((a,b)=>a.y-b.y||b.x-a.x).forEach(({e},i)=>{e.animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:560,delay:Math.min(i*40,320),easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'});
  const n=e.querySelector('.num strong');if(n&&/^\d{2,}$/.test(n.textContent)){const to=+n.textContent,t0=performance.now(),f=t=>{const k=Math.min(1,(t-t0)/800);n.textContent=Math.round(to*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}});batch=[]};
 const io=new IntersectionObserver(L=>{for(const x of L)if(x.isIntersecting){io.unobserve(x.target);batch.push({e:x.target,x:x.boundingClientRect.x,y:Math.round(x.boundingClientRect.y/20)});raf||=requestAnimationFrame(flush)}},{rootMargin:'0px 0px 30px'});
 const scan=()=>{for(const e of document.querySelectorAll(SEL))if(!seen.has(e)){seen.add(e);io.observe(e)}};let q=0;
 new MutationObserver(()=>{q||=requestAnimationFrame(()=>{q=0;scan()})}).observe(document.querySelector('main'),{childList:true,subtree:true});scan();
}
