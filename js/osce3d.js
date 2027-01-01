/* The corridor of the exam: one numbered door for each station. corridor(canvas,{n}) returns {to(i), enter(i), back(), run, dispose}. */
import * as T from '../lib/three.js';
import {makeSurfaces,grade,ao,plant} from './decor.js';
import {createLook} from './look.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),GAP=2.9,ss=x=>x*x*(3-2*x),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const plate=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
export async function corridor(canvas,{n=8,still=false,titles=[]}={}){
 await document.fonts?.load?.('800 40px Vazirmatn').catch(()=>{});
 const R=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});R.setPixelRatio(Math.min(1.75,devicePixelRatio||1));grade(R);R.toneMappingExposure=.98;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;
 const look=createLook(R,{blur:.5}),S=new T.Scene();S.background=new T.Color('#eef1f0');S.fog=new T.Fog('#eef1f0',9,26);const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;S.environmentIntensity=.5;
 const SF=makeSurfaces(),M=(c,r=.6,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o}),add=(g,m,x=0,y=0,z=0,P=S,sh=1)=>{const a=new T.Mesh(g,m);a.position.set(x,y,z);if(sh){a.castShadow=true;a.receiveShadow=true}P.add(a);return a},box=(w,h,d)=>new T.BoxGeometry(w,h,d);
 const rows=Math.ceil(n/2),Z1=3.2,Z0=-(rows*GAP+2.2),LEN=Z1-Z0,ZM=(Z0+Z1)/2,X=1.45,H=2.75,DW=1.04,DH=2.12;
 const white=M('#f4f5f4',.4),steel=SF('steel',{color:'#cfd3d6',metalness:1,roughness:.95},2,1),teal=M('#12798f',.42),pan=M('#dfe9ea',.55),dark=M('#23292b',.5);
 S.add(new T.HemisphereLight('#ffffff','#cfdadb',1.15));const sun=new T.DirectionalLight('#fff4e4',1.35);sun.position.set(.5,5,1.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-3,right:3,top:5.5,bottom:-5.5,near:.5,far:9});sun.shadow.radius=6;sun.shadow.normalBias=.02;S.add(sun,sun.target);
 const fl=add(new T.PlaneGeometry(X*2,LEN),SF('floor',{roughness:.42,ns:.25,color:'#dfe3e1'},2.2,LEN/1.5),0,0,ZM);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 const ce=add(new T.PlaneGeometry(X*2,LEN),M('#f7f8f7',.95,0,{emissive:'#ffffff',emissiveIntensity:.34}),0,H,ZM,S,0);ce.rotation.x=Math.PI/2;
 const glow=new T.MeshBasicMaterial({color:'#ffffff'});for(let z=Z1-1.2;z>Z0;z-=1.9){add(box(.66,.02,1.26),white,0,H-.004,z,S,0);const l=add(new T.PlaneGeometry(.58,1.18),glow,0,H-.016,z,S,0);l.rotation.x=Math.PI/2}
 const plaster=SF('plaster',{roughness:.93,ns:.14},2,1);
 /* a long wall is built from pieces that leave room for the doors */
 const doors=[];for(let i=0;i<n;i++)doors.push({i,s:i%2?1:-1,z:-(i>>1)*GAP-.9});
 const seg=(s,a,b,y0,y1)=>{const L=b-a,h=y1-y0;if(L<=0)return;const w=add(new T.PlaneGeometry(L,h),plaster,s*X,(y0+y1)/2,(a+b)/2);w.rotation.y=-s*Math.PI/2;w.castShadow=false;if(y0==0){const p=add(box(.014,.92,L),pan,s*(X-.006),.46,(a+b)/2);p.castShadow=false;add(box(.045,.10,L),teal,s*(X-.03),.96,(a+b)/2);add(box(.022,.10,L),M('#c6d3d5',.6),s*(X-.016),.05,(a+b)/2)}};
 for(const s of[-1,1]){let z=Z1;for(const d of doors.filter(d=>d.s==s)){seg(s,d.z+DW/2+.05,z,0,H);seg(s,d.z-DW/2-.05,d.z+DW/2+.05,DH+.05,H);z=d.z-DW/2-.05}seg(s,Z0,z,0,H)}
 const oak=SF('oak',{roughness:.7,color:'#fbf0e2'},1,2,1),sheetT=plate(512,724,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#12798f';c.fillRect(0,0,w,92);c.fillStyle='#fff';c.font='800 44px Vazirmatn,sans-serif';c.textAlign='center';c.direction='rtl';c.fillText('ڕێنمایی',w/2,62);c.fillStyle='#8fa3a8';for(let i=0;i<13;i++)c.fillRect(44+(i%4==3?150:0),140+i*40,w-88-(i%4==3?150:0),9)});
 for(const d of doors){const g=new T.Group();g.position.set(d.s*X,0,d.z);g.rotation.y=-d.s*Math.PI/2;S.add(g);/* x along the wall, +z into the corridor */
  for(const q of[-1,1])add(box(.07,DH+.06,.16),white,q*(DW/2+.02),(DH+.06)/2,-.02,g);add(box(DW+.12,.07,.16),white,0,DH+.04,-.02,g);
  /* the lit room behind */const rm=add(new T.PlaneGeometry(2.4,2.5),new T.MeshBasicMaterial({color:'#fdfbf4'}),0,1.2,-1.6,g,0);rm.visible=true;const rf=add(new T.PlaneGeometry(2.4,1.7),M('#e9ece9',.5),0,.002,-.85,g,0);rf.rotation.x=-Math.PI/2;
  const leaf=new T.Group();leaf.position.set(-DW/2+.02,0,-.03);g.add(leaf);d.leaf=leaf;add(box(DW-.03,DH,.045),oak,DW/2-.02,DH/2,0,leaf);
  add(box(.25,.84,.05),white,DW/2+.20,1.42,0,leaf);add(new T.PlaneGeometry(.19,.78),new T.MeshStandardMaterial({color:'#e8f4f6',roughness:.25,emissive:'#dfeef0',emissiveIntensity:.55}),DW/2+.20,1.42,.027,leaf,0);
  const hd=add(new T.CylinderGeometry(.011,.011,.15,16),steel,DW-.13,1.03,.075,leaf);hd.rotation.z=Math.PI/2;add(new T.CylinderGeometry(.026,.026,.012,24),steel,DW-.085,1.03,.03,leaf).rotation.x=Math.PI/2;add(box(DW-.08,.20,.004),steel,DW/2-.02,.14,.025,leaf);
  /* the sign that sticks out, the number beside the door, the sheet in its holder */
  const num=plate(256,256,(c,w,h)=>{c.fillStyle='#0b5263';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='800 178px Poppins,Vazirmatn,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(d.i+1,w/2,h/2+12)}),nm=new T.MeshStandardMaterial({map:num,roughness:.45});
  const fl_=add(box(.02,.30,.30),[nm,nm,dark,dark,dark,dark],-DW/2-.16,2.12,.19,g);fl_.castShadow=true;
  add(box(.26,.26,.014),[dark,dark,dark,dark,nm,dark],DW/2+.28,1.72,.008,g);
  add(box(.25,.345,.012),M('#dfe7e8',.3),DW/2+.28,1.34,.008,g);add(new T.PlaneGeometry(.215,.304),new T.MeshStandardMaterial({map:sheetT,roughness:.6}),DW/2+.28,1.345,.016,g,0);
  /* a chair to wait on */if(d.i%4==1||d.i%4==2){const c=new T.Group();c.position.set(-DW/2-.72,0,.30);g.add(c);add(box(.46,.05,.44),teal,0,.45,0,c);add(box(.46,.40,.045),teal,0,.74,-.21,c);for(const a of[-.2,.2])for(const b of[-.18,.18])add(new T.CylinderGeometry(.011,.011,.44,10),steel,a,.22,b,c);ao(c,0,0,.62,.6,.4)}}
 /* the far end: a window, a clock and the bell */
 const end=add(new T.PlaneGeometry(X*2,H),plaster,0,H/2,Z0);end.castShadow=false;add(new T.PlaneGeometry(1.5,1.5),new T.MeshBasicMaterial({color:'#fbfeff'}),0,1.35,Z0+.01,S,0);for(const[w,h,x,y]of[[1.6,.06,0,2.12],[1.6,.06,0,.58],[.06,1.6,.78,1.35],[.06,1.6,-.78,1.35],[.04,1.5,0,1.35]])add(box(w,h,.06),white,x,y,Z0+.03);
 plant(S,-X+.36,Z0+.5,1.05);
 const ck=new T.Group();ck.position.set(0,2.42,Z0+.06);S.add(ck);
 const cam=new T.PerspectiveCamera(50,1,.05,40),C={p:V(0,1.5,2.9),t:V(0,1.35,-4)},A={p:C.p.clone(),t:C.t.clone()},B={p:C.p.clone(),t:C.t.clone()};let W=0,Hh=0,raf=0,run=true,last=performance.now(),k=1,dur=1,cb=null,open=-1,sz=9,sway=0;
 const poseOf=i=>{const d=doors[i],por=W<Hh;return por?{p:V(-d.s*1.12,1.5,d.z+1.35),t:V(d.s*X,1.38,d.z-.02)}:{p:V(-d.s*.95,1.5,d.z+1.9),t:V(d.s*X,1.36,d.z-.05)}};
 const move=(q,s,f)=>new Promise(r=>{cb?.();A.p.copy(C.p);A.t.copy(C.t);B.p.copy(q.p);B.t.copy(q.t);k=0;dur=still?.001:s;cb=()=>{cb=null;r()};f?.()});
 const light=z=>{sun.position.z=z+1.2;sun.target.position.set(0,0,z);R.shadowMap.needsUpdate=true};light(-1);
 const size=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h||w==W&&h==Hh)return;W=w;Hh=h;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?62:46;cam.updateProjectionMatrix();R.shadowMap.needsUpdate=true};
 const step=dt=>{size();if(!W)return;sway+=dt;if(k<1){k=Math.min(1,k+dt/dur);const e=ss(k);C.p.lerpVectors(A.p,B.p,e);C.t.lerpVectors(A.t,B.t,e);if(k==1)cb?.()}for(const d of doors){const to=d.i==open?-1.75:0;if(Math.abs(d.leaf.rotation.y-to)>.001){d.leaf.rotation.y+=(to-d.leaf.rotation.y)*(still?1:Math.min(1,dt*3.2));R.shadowMap.needsUpdate=true}}cam.position.copy(C.p);if(!still)cam.position.y+=Math.sin(sway*.8)*.006+(k<1?Math.sin(sway*8)*.012*Math.sin(k*Math.PI):0);cam.lookAt(C.t);look.render(S,cam,cam.position.distanceTo(C.t))};
 const frame=now=>{raf=requestAnimationFrame(frame);if(!run||!canvas.isConnected)return;const dt=Math.min(.05,(now-last)/1000||.016);last=now;step(dt)};raf=requestAnimationFrame(frame);
 return{step,cam,C,doors,async to(i,fast){open=-1;size();light(doors[i].z);const q=poseOf(i);if(fast){C.p.copy(q.p);C.t.copy(q.t);k=1;return}await move(q,1.9)},
  async enter(i){open=i;const d=doors[i];if(still)return;await new Promise(r=>setTimeout(r,450));await move({p:V(d.s*(X-.1),1.48,d.z),t:V(d.s*(X+2),1.4,d.z)},1.15)},
  hall(x=0,y=1.5,z=2.9,tx=0,ty=1.35,tz=-4){C.p.set(x,y,z);C.t.set(tx,ty,tz);k=1},run:v=>{run=v;last=performance.now()},
  dispose(){cancelAnimationFrame(raf);look.dispose?.();S.traverse(o=>{o.geometry?.dispose();for(const m of[].concat(o.material||[])){for(const a of['map','normalMap','roughnessMap'])m[a]?.dispose();m.dispose()}});S.environment?.dispose();pm.dispose();R.dispose();R.forceContextLoss?.()}}}
