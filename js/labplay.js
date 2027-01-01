/* Working a laboratory machine with the finger: every button goes in, lids and doors open, rotors turn, screens count. Used by #lkit.
   labPlay(kit, {say, sound}) → {id(id, steps), start(), stop()}. Steps: labdo.js, or made from the three steps of labdata.js. */
import * as T from '../lib/three.js';
import {SC} from './lab3d.js';
import {LDO} from './labdo.js';
const ease=(a,b,k)=>a+(b-a)*k;
/* ---- sounds, made here ---- */
let AC=null,mute=false;try{mute=localStorage.labMute=='1'}catch{}
const ac=()=>{if(mute)return null;try{AC||=new(window.AudioContext||window.webkitAudioContext)();AC.resume?.();return AC}catch{return null}},
 tone=(f,d=.09,v=.06,type='sine',w=0)=>{const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+w;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.02)},
 click=()=>{tone(1700,.03,.05,'square');tone(240,.05,.07)},beep=(n=1)=>{for(let i=0;i<n;i++)tone(1320,.12,.05,'sine',i*.19)},bad=()=>{tone(300,.16,.06,'square');tone(230,.22,.06,'square',.18)},thud=()=>{tone(95,.16,.16);tone(180,.06,.05,'triangle')};
const hum=f=>{const c=ac();if(!c)return{set(){},end(){}};const o=c.createOscillator(),p=c.createOscillator(),l=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';p.type='triangle';l.type='lowpass';l.frequency.value=420;g.gain.value=0;o.connect(l);p.connect(l);l.connect(g).connect(c.destination);o.start();p.start();return{set(u){const t=c.currentTime;o.frequency.setTargetAtTime(45+f*u,t,.05);p.frequency.setTargetAtTime(90+f*2.02*u,t,.05);g.gain.setTargetAtTime(.035*Math.min(1,u*2),t,.05)},end(){g.gain.setTargetAtTime(0,c.currentTime,.06);setTimeout(()=>{o.stop();p.stop()},400)}}};
export function labPlay(K,{ui,ring}){
 const ray=new T.Raycaster(),q=new T.Vector2(),v=new T.Vector3();let P=[],N={},mov=new Map(),run=null,S=null,i=0,on=false,cur=null,base=null,busy=false,cnt=0,lastTxt='';
 const get=(o,pr)=>{const[a,b]=pr.split('.');return o[a][b]},put=(o,pr,x)=>{const[a,b]=pr.split('.');o[a][b]=x},
 go=(o,x,d=.35,then)=>{const A=o.userData.act;if(!A?.pr)return then?.();mov.set(o,{a:get(o,A.pr),b:x,t:0,d,then});K.go()},
 scan=()=>{P=[];N={};mov.clear();K.piv.traverse(o=>{if(o.userData.act)P.push(o);if(o.userData.nm)(N[o.userData.nm]||=[]).push(o)});P=P.filter(o=>o!=K.piv);delete K.piv.userData.act;/* small things without parts are taken in the hand */if(!P.length){K.piv.userData.act={k:'hold',pr:'',a:0,b:0};P.push(K.piv)}},
 of=s=>{if(!s)return[];const[k,n]=s.split(':'),L=P.filter(o=>o.userData.act.k==k||k=='green'&&o.userData.act.c=='g'||k=='red'&&o.userData.act.c=='r'||o.userData.act.f==k);return n==null?L:[L[+n]].filter(Boolean)},
 centre=(o,out=v)=>{const A=o.userData.act;if(!A.box){A.box=new T.Box3().setFromObject(o);A.c0=A.box.getCenter(new T.Vector3()).applyMatrix4(new T.Matrix4().copy(o.matrixWorld).invert())}return out.copy(A.c0).applyMatrix4(o.matrixWorld)},
 at=o=>{const r=K.canvas.getBoundingClientRect();centre(o).project(K.cam);return[(v.x+1)/2*r.width,(1-v.y)/2*r.height]},
 pick=(x,y)=>{const r=K.canvas.getBoundingClientRect(),X=x-r.left,Y=y-r.top;q.set(X/r.width*2-1,1-Y/r.height*2);ray.setFromCamera(q,K.cam);const want=on&&!busy&&S?.[i]?of(S[i].p):[];let o=ray.intersectObject(K.piv,true).find(h=>h.object.visible)?.object;while(o&&!o.userData.act)o=o.parent;if(o&&want.includes(o))return o;
  /* a fingertip is wider than a button */let b=null,d=1e9;for(const p of P){const[a,c]=at(p),e=Math.hypot(a-X,c-Y)-(want.includes(p)?16:0);if(e<d&&e<(want.includes(p)?30:24)){d=e;b=p}}return b&&(want.includes(b)||!o||o.userData.act.k=='scr')?b:o||b},
 screens=k=>{for(const o of of('scr'))o.userData.act.set(k==null?o.userData.act.kind:k)},scr=k=>{const o=of('scr')[0];if(o)o.userData.act.set(k==null?o.userData.act.kind:String(k))},
 isOpen=o=>{const A=o.userData.act,m=mov.get(o),x=m?m.b:get(o,A.pr);return Math.abs(x-A.b)<Math.abs(x-A.a)},
 press=(o,then)=>{const A=o.userData.act,k=A.k;if(k=='lid'||k=='door'||k=='tray'||k=='collar'||k=='tap'){const op=isOpen(o);go(o,op?A.a:A.b,.6,()=>{if(op&&k!='tap'&&k!='collar')thud();then?.()});if(!op)click();if(k=='tap')flame(!op)}
  else if(k=='knob'||k=='turret'){const c=mov.get(o)?.b??get(o,A.pr);click();go(o,c+(k=='turret'?Math.PI/2:A.b),.45,then)}
  else if(k=='plunger'){go(o,A.b,.25,()=>{click();if(!on)go(o,A.a,.4);then?.()})}
  else if(k=='tube'){tilt(o,then)}
  else if(k=='hold'){if(run)return;const y=o.position.y,r=o.rotation.y,b=new T.Box3().setFromObject(o),h=(b.max.y-b.min.y+Math.max(b.max.x-b.min.x,b.max.z-b.min.z))*.10;click();go_(1,u=>{const e=u*u*(3-2*u);o.position.y=y+Math.sin(u*Math.PI)*h;o.rotation.y=r+e*Math.PI*2},()=>{o.position.y=y;o.rotation.y=r;thud();then?.()})}
  else if(k=='scr'){tone(1500,.04,.04);then?.()}
  else{click();go(o,A.b,.07,()=>go(o,A.a,.12,then))}},
 flame=x=>{for(const o of N.flame||[])o.visible=x;if(x){tone(70,.5,.12,'sawtooth')}K.go()},
 tilt=(o,then)=>{if(run)return;const y=o.position.y,h=45;go_(1.05,u=>{const a=Math.sin(u*Math.PI)**.8*Math.PI*.96;o.rotation.z=a;o.position.y=y+Math.sin(u*Math.PI)*h},()=>{o.rotation.z=0;o.position.y=y;then?.()})},
 go_=(d,f,end)=>{run={t:0,d,f,end};K.go()};
 K.tick=dt=>{let mv=false;for(const[o,m]of mov){m.t+=dt;const k=Math.min(1,m.t/m.d);put(o,o.userData.act.pr,ease(m.a,m.b,k*k*(3-2*k)));mv=true;if(k>=1){if(mov.get(o)==m)mov.delete(o);m.then?.()}}
  if(run){const r=run;r.t+=dt;r.f(Math.min(1,r.t/r.d),dt,r.t);mv=true;if(r.t>=r.d&&run==r){run=null;r.end?.()}}
  place();return mv};
 const place=()=>{const w=on&&!busy&&S?.[i]?.p?of(S[i].p)[0]:null;ring.hidden=!w;if(w){const[a,b]=at(w),W=K.canvas.clientWidth,H=K.canvas.clientHeight;/* step back until the part is in the picture */if(W&&(a<26||a>W-26||b<26||b>H-26)&&K.zoom<3)K.wide(K.zoom+.06);ring.style.transform=`translate(${a}px,${b}px)`}};
 const show=(x='')=>{const s=S[i];ui.step({n:S.length,i,t:s?.t,q:s?.q,say:x.t||'',kind:x.k||'',cnt:s?.n?`${cnt} لە ${s.n}`:''});place()},
 next=()=>{i++;cnt=0;busy=false;if(i>=S.length){on=false;beep(2);ui.done(cur);place();return}show();if(!S[i].p&&!S[i].q)act_(S[i])},
 act_=s=>{busy=true;place();if(s.s!=null)scr(s.s=='='?null:s.s);if(s.fill!=null)for(const o of N.fill||[])o.visible=s.fill;if(s.up)for(const o of of('plunger'))go(o,o.userData.act.a,.5);if(s.light!=null)for(const o of N.light||[])o.visible=s.light;if(s.stage)for(const o of N.stage||[]){const y=o.position.y;o.userData.y0??=y}
  if(s.run){const r=s.run,h=hum(r.hz||110),spin=N.rotor||[],sh=N.shake||[],ro=spin.map(o=>o.rotation.y),x0=sh.map(o=>[o.position.x,o.position.z]);ui.busy(r.w||'');go_(r.d||4,(u,dt,t)=>{const w=Math.min(1,u*5,(1-u)*5+.02);h.set(w);if(r.spin)spin.forEach(o=>o.rotation.y-=dt*w*26);if(r.shake)sh.forEach((o,k)=>{o.position.x=x0[k][0]+Math.cos(t*60)*.9*w;o.position.z=x0[k][1]+Math.sin(t*60)*.9*w});const x=r.l?r.l(u):Math.round(u*100)+'%';if(x!=lastTxt){lastTxt=x;scr(x)}ui.bar(u)},()=>{h.end();sh.forEach((o,k)=>{o.position.x=x0[k][0];o.position.z=x0[k][1]});if(s.e!=null)scr(s.e=='='?null:s.e);beep(3);ui.bar(0);if(s.end){for(const o of N.fill||[])o.visible=true;K.go()}setTimeout(()=>on&&next(),350)})}else setTimeout(()=>on&&next(),s.w||350)},
 bang=t=>{/* wrong: the machine complains */bad();const g=K.piv,x=g.position.x,k=SC(cur)==.005?1.2:.8;go_(.7,(u,dt,t)=>{g.position.x=x+Math.sin(t*70)*k*(1-u)},()=>{g.position.x=x});scr('ERROR');setTimeout(()=>scr(lastTxt||'READY'),1400)};
 K.tap=(x,y)=>{const o=pick(x,y);if(!o){if(on&&!busy&&S[i].p)show({t:'ئەو بەشە بگرە کە بازنەکەی لەسەرە.',k:'n'});return}
  if(!on){press(o);return}if(busy){if(run&&/lid|door/.test(o.userData.act.k)){bad();ui.say('ئێستا کار دەکات و قوفڵە. چاوەڕێ بکە تا دەوەستێت.','n')}return}
  const s=S[i];if(!s.p)return;if(!of(s.p).includes(o)){const k=o.userData.act.k;if(k=='btn'||k=='knob'||k=='scr')press(o);else bad();show({t:s.no||'هێشتا نا. سەرەتا ئەوەی سەرەوە بکە.',k:'n'});return}
  busy=true;place();press(o,()=>{if(s.n&&++cnt<s.n){busy=false;show();return}act_(s)})};
 /* the steps of a machine that has no script of its own */
 const make=d=>{const A=[],a=of('lid')[0]?'lid':of('door')[0]?'door':of('tray')[0]?'tray':null,st=of('green')[0]?'green':of('btn')[0]?'btn:0':of('knob')[0]?'knob:0':of('scr')[0]?'scr:0':null,end=of('scr')[0]?'scr:0':null,w={lid:'سەرپۆشەکە',door:'دەرگاکە',tray:'سینییەکە'}[a];if(of('hold')[0])return d[5].map(t=>({t,p:'hold',w:200}));if(!a&&!st)return null;
  A.push({t:(a?w+' بکەرەوە. ':'')+d[5][0],p:a||st,s:'READY',open:1});if(a)A.push({t:w+' دابخە.',p:a});const b=of('scr').length;A.push({t:d[5][1]||'دەست پێ بکە.',p:st||a,run:{d:4},e:'='});A.push({t:d[5][2]||'ئەنجامەکە بخوێنەرەوە.',p:end||st||a});return A};
 return{get can(){return!!(LDO[cur]||P.length&&make(window.LKITOF(cur)))},load(id){this.stop();cur=id;scan();for(const o of N.flame||[])o.visible=true;K.go()},
  start(){K.show(cur,{turn:false});scan();K.wide(1.1);S=(LDO[cur]||make(window.LKITOF(cur))).map(x=>({...x}));screens('off');for(const o of P){const A=o.userData.act;if(/lid|door|tray|tap/.test(A.k)&&A.pr)put(o,A.pr,A.a)}flame_(false);if(S.some(s=>s.light))for(const o of N.light||[])o.visible=false;if(cur=='rdt')for(const o of N.fill||[])o.visible=false;i=0;cnt=0;busy=false;on=true;lastTxt='';ac();show();if(!S[0].p&&!S[0].q)act_(S[0]);K.go()},
  answer(k){const s=S[i];if(!on||busy||!s?.q)return;const o=s.q[k];if(o[1]){beep();busy=true;show({t:o[2]||'ڕاستە.',k:'y'});setTimeout(()=>on&&next(),1500)}else{bang();show({t:o[2],k:'n'})}},
  stop(){on=false;run=null;busy=false;mov.clear();ring.hidden=true},get mute(){return mute},set mute(x){mute=x;try{localStorage.labMute=x?'1':'0'}catch{}},
  test:{get want(){const w=on&&!busy&&S?.[i]?.p?of(S[i].p)[0]:null;if(!w)return null;const r=K.canvas.getBoundingClientRect(),[a,b]=at(w);return[a+r.left,b+r.top,pick(a+r.left,b+r.top)==w]},get on(){return on},get i(){return i},get step(){return S?.[i]},get P(){return P.map(o=>o.userData.act.k)},get busy(){return busy}}};
 function flame_(x){for(const o of N.flame||[])o.visible=x}
}
