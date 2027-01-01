/* The mouth without teeth, and everything that is made on it: casts, trays, impressions, wax rims, dentures (dpros3d.js, mouth3d.js).
   One height map of the ridge; every other part is a layer over it, so all of them really fit. Ridge-up frame, mm: crest at y=0, +y to the other jaw, front at z=0. */
import * as T from '../lib/three.js';
import {mesh,AR,SIZE,toothGeo} from './tooth3d.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)},gs=x=>Math.exp(-x*x),smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25},smax=(a,b,k)=>-smin(-a,-b,k);
const hx=c=>{const k=new T.Color(c);return[k.r,k.g,k.b]},mix=(q,a,t)=>{for(let i=0;i<3;i++)q[i]+=(a[i]-q[i])*t};
const N=169,X0=-42,Z0=-68,HS=.5,cache={};
const curve=(u,off)=>{const c=new T.CatmullRomCurve3(AR[u].map(([x,z])=>V(x,0,z))),L=[];let s=0,l=null;for(let i=0;i<=240;i++){const p=c.getPointAt(i/240),t=c.getTangentAt(i/240),n=V(-t.z,0,t.x),q=p.clone().addScaledVector(n,off);if(i==0)q.x=0;if(l)s+=q.distanceTo(l);l=q;L.push({x:q.x,z:q.z,tx:t.x,tz:t.z,nx:n.x,nz:n.z,s})}return L};
/* where the row of teeth stands */
const OFF={u:1.6,l:.2};export const PLANE={u:15,l:13};
export function form(up){const u=up?'u':'l';if(cache[u])return cache[u];const C=curve(u,up?-1.4:-.4),q=new Float32Array(N*N),s=new Float32Array(N*N),H=new Float32Array(N*N),B=new Float32Array(N*N),top=new Float32Array(N*N).fill(-99),side=new Float32Array(N*N).fill(9);
 for(let k=0;k<N;k++)for(let e=0;e<N;e++){const x=X0+e*HS,z=Z0+k*HS,ax=Math.abs(x),i=e+k*N;let b=1e9,o=null;for(const c of C){const d=(ax-c.x)**2+(z-c.z)**2;if(d<b){b=d;o=c}}const d=Math.sqrt(b),sg=(ax-o.x)*o.nx+(z-o.z)*o.nz;q[i]=sg>=0?d:-d;s[i]=o.s;const Q=q[i],S=o.s,a=Math.abs(Q);let h;
  const bump=.22*Math.sin(S*.31+1)+.16*Math.sin(x*.7+z*.45)*Math.sin(z*.6);
  if(up){const w=5.0+.9*gs((S-50)/8);h=Q>0?-10.5*(1-1/(1+(a/w)**3.4)):-11.5*(1-1/(1+(a/6.6)**2.5));h+=1.1*gs((S-51)/6)*gs(Q/5)-5*ss(58,64,S)*gs(Q/6);h+=1.3*gs(x/2.1)*gs((z+7)/3.2)+.45*gs(x/.8)*ss(-9,-14,z);if(Q<-4)h+=.55*Math.sin((z+.10*ax*ax*.5)*1.25)*ss(-8,-11,z)*ss(-25,-19,z)*ss(.8,2.5,ax)*ss(15,11,ax);h-=.9*gs((ax-4)/.9)*gs((z+51)/.9)}
  else{const w=3.5+1.6*gs((S-52)/6);h=Q>0?-7.5*(1-1/(1+(a/w)**3)):-9*(1-1/(1+(a/(w+.3))**2.8));h-=1.1*gs((S-32)/13)*gs(Q/5);h+=2.0*gs((S-53)/5)*gs(Q/4.4)-3*ss(58,63,S)*gs(Q/5)}
  /* the little bands of lip and cheek */h+=2.1*gs(x/1.1)*ss(4,9,Q)+1.3*gs((S-20)/1.6)*ss(4,8,Q);H[i]=h+bump*gs(Q/12)}
 {/* the same form without detail, for trays */let A=H.slice();for(let n=0;n<10;n++){const D=A.slice();for(let k=1;k<N-1;k++)for(let e=1;e<N-1;e++){const i=e+k*N;A[i]=(D[i]*2+D[i-1]+D[i+1]+D[i-N]+D[i+N])/6}}B.set(A)}
 /* the teeth: 1 to 7 on each side */
 const TC=curve(u,OFF[u]),th=[];let p=0;for(let n=1;n<=7;n++){const id=u+n,d=SIZE[id].d,w=d[2]*(n<3?.91:n<4?.93:.97);p+=w/2;const c=TC.reduce((a,b)=>Math.abs(b.s-p)<Math.abs(a.s-p)?b:a);p+=w/2;const ed=PLANE[u]+(n<4?(up?.8:.3):0)-(n==2&&up?.5:0);for(const r of[-1,1])th.push({n,id,r,x:c.x*r,z:c.z,t:[c.tx*r,c.tz],nn:[c.nx*r,c.nz],y:ed-d[0],A:d[2]/2,B:d[4]/2})}
 for(let k=0;k<N;k++)for(let e=0;e<N;e++){const x=X0+e*HS,z=Z0+k*HS,i=e+k*N;let W=0,t_=0,sd=0;for(const t of th){const dx=x-t.x,dz=z-t.z,X=dx*t.t[0]+dz*t.t[1],Z=dx*t.nn[0]+dz*t.nn[1];if(Math.abs(X)>t.A+4||Math.abs(Z)>14)continue;const a=Math.abs(X)/t.A,w=Math.exp(-7*a);W+=w;t_+=w*(t.y+.5+2.1*ss(.45,1.05,a));sd+=w*(Math.abs(Z)-(t.B*(.90-.10*ss(.5,1.1,a))+.35)+Math.max(0,Math.abs(X)-t.A-.6))}if(W>1e-9){top[i]=t_/W;side[i]=sd/W}}
 const g=(G,x,z)=>{const a=cl((x-X0)/HS,0,N-1.001),b=cl((z-Z0)/HS,0,N-1.001),i=Math.floor(a),j=Math.floor(b),f=a-i,v=b-j,o=i+j*N;return(G[o]*(1-f)+G[o+1]*f)*(1-v)+(G[o+N]*(1-f)+G[o+N+1]*f)*v},
 dist=G=>{const S=new Float32Array(N*N);for(let k=1;k<N-1;k++)for(let e=1;e<N-1;e++){const i=e+k*N;S[i]=1/Math.sqrt(1+(G[i+1]-G[i-1])**2+(G[i+N]-G[i-N])**2)}return(x,y,z)=>(y-g(G,x,z))*(g(S,x,z)||1)};
 return cache[u]={up,u,th,C,TC,H:(x,z)=>g(H,x,z),q:(x,z)=>g(q,x,z),s:(x,z)=>g(s,x,z),D:dist(H),DB:dist(B),top:(x,z)=>g(top,x,z),side:(x,z)=>g(side,x,z)}}
const LO=[-41,-22,-64],HI=[41,20,14];
/* flat outline of what covers the ridge: negative inside; m = how far towards the cheek */
const line=(f,m,back=-53)=>(x,z)=>{const q=f.q(x,z);return f.up?smax(q-m+1.2*gs(x/1.6)+.9*gs((f.s(x,z)-20)/2),back-z,2):Math.max(q-m+1.2*gs(x/1.6),-q-m,back-3-z)};
const G=(F,c,h=.75,lo=LO,hi=HI)=>mesh(F,lo,hi,h,c);
/* gum of a mouth without teeth, on a stand or as a thin skin for the patient's mouth */
const GA=hx('#e3a19c'),GB=hx('#cb777a'),GC=hx('#bf6a6e');
const gumC=f=>(x,y,z,q)=>{q[0]=GA[0];q[1]=GA[1];q[2]=GA[2];const Q=f.q(x,z);mix(q,GB,ss(3,9,Q)*.8);const n=.5+.5*Math.sin(x*.9+z*.5)*Math.sin(z*.8-y*.6);mix(q,GC,n*.16);if(f.up&&Q<-5)mix(q,hx('#dba49b'),.45)};
export const ridge=(up,skin=0)=>{const f=form(up);return G((x,y,z)=>{const Q=f.q(x,z);return skin?smax(smax(f.D(x,y,z),-f.D(x,y,z)-4,.8),Math.max(up?Q-11:Math.max(Q-10,-Q-11),-58-z),1.5):smax(smax(f.D(x,y,z),-y-13.2,.6),Math.max(Q-12.5,-59-z),1.6)},gumC(f))};
/* stone cast; bead = the line for the back seal */
export const cast=(up,c,{dam=0,base=0}={})=>{const f=form(up),a=hx(c),b=hx('#6a4a86');return G((x,y,z)=>{const Q=f.q(x,z),k=ss(6.5,10.5,Q),d=f.D(x,y,z)*(1-k)+(y-Math.max(-7.5,f.H(x,z)))*k;return smax(smax(base?y+13.2:d,-y-20,.8),Math.max(Q-14.5+1.2*Math.abs(Math.sin(f.s(x,z)*.075)),-60-z),.9)},(x,y,z,q)=>{q[0]=a[0];q[1]=a[1];q[2]=a[2];mix(q,[a[0]*.8,a[1]*.78,a[2]*.74],.25*(.5+.5*Math.sin(x*1.3+z)*Math.sin(z*1.7+y)));if(dam&&up){const l=-51+2.2*Math.cos(x*.16);if(Math.abs(x)<21&&f.D(x,y,z)>-.6)mix(q,b,gs((z-l)/.55))}})};
/* a layer between g and g+t over the ridge */
const plate=(f,g,t,ln,soft=0)=>(x,y,z)=>{const d=soft?f.DB(x,y,z):f.D(x,y,z);return smax(Math.max(-(d-g),d-g-t),ln(x,z),1.1)};
const col=c=>{const a=hx(c);return(x,y,z,q)=>{q[0]=a[0];q[1]=a[1];q[2]=a[2]}};
export const tray=(up,c,{g=5,t=1.5,m=10.5}={})=>{const f=form(up);return G(plate(f,g,t,line(f,m,-49.5),1),col(c))};
export const impression=(up,c,{g=5.2,m=9.6,wav=1}={})=>{const f=form(up),l=line(f,m,-52),a=hx(c);return G((x,y,z)=>{const n=wav*(.5*Math.sin(x*.5+z*.3)+.4*Math.sin(z*.62-x*.2));return smax(Math.max(-f.D(x,y,z),f.DB(x,y,z)-g),l(x,z)+n,1.8)},(x,y,z,q)=>{q[0]=a[0];q[1]=a[1];q[2]=a[2];mix(q,[a[0]*.86,a[1]*.8,a[2]*.84],.3*(.5+.5*Math.sin(x*.8+z*.5)*Math.sin(z*.9)))},.7)};
/* green stick along the border of the special tray */
export const border=(up,c)=>{const f=form(up),l=line(f,8.3,-52);return G((x,y,z)=>{const n=.35*Math.sin(f.s(x,z)*.8)+.2*Math.sin(f.s(x,z)*2.1);return Math.max(Math.hypot(l(x,z)+.4,(f.D(x,y,z)-1.5)*.8)-1.7-n*.5,-f.D(x,y,z),-50-z)},col(c),.6)};
export const baseplate=(up,c,t=1.9)=>{const f=form(up);return G(plate(f,.02,t,line(f,8.4)),col(c),.65)};
/* wax rim; mark points for the lines drawn on it */
const rimW=s=>2.7+1.9*ss(8,26,s);
export const rim=(up,c)=>{const f=form(up),P=PLANE[f.u];return G((x,y,z)=>{const q=f.q(x,z)-OFF[f.u]-(up?1.4:.4),s=f.s(x,z);return smax(smax(Math.abs(q)-rimW(s)-.12*Math.max(0,8-y)-.1*Math.sin(s*.7),y-P,.9),Math.max(-(f.D(x,y,z)-1),s-50),.9)},col(c),.65)};
/* a point on the cheek side of the rim at s (mm from the middle, + right) */
export const onRim=(up,s,y)=>{const f=form(up),a=Math.abs(s),c=f.TC.reduce((p,b)=>Math.abs(b.s-a)<Math.abs(p.s-a)?b:p),w=rimW(a)+.12*Math.max(0,8-y)+.35;return V((c.x+c.nx*w)*Math.sign(s||1),y,c.z+c.nz*w)};
/* pink body of a denture; paste = white pressure paste with the place that presses */
export const body=(up,c,{paste=0,thick=1.9}={})=>{const f=form(up),l=line(f,8.4),pl=plate(f,.02,thick,l),a=hx(c),w=hx('#f4f1ea'),r=hx('#c65a62');return G((x,y,z)=>{const t=f.top(x,z),n=f.side(x,z),k=.7*gs((y-t+3.2)/1.7)-.25*gs((y-t+6.5)/2);return smin(pl(x,y,z),Math.max(smax(n-k-.16*Math.max(0,t-y-4),y-t,.9),-f.D(x,y,z)+.02),2.2)},(x,y,z,q)=>{q[0]=a[0];q[1]=a[1];q[2]=a[2];if(paste){const d=f.D(x,y,z),m=ss(.55,.2,d)*(f.q(x,z)<7.6?1:0);const h=gs(Math.hypot(x-19,(z+21))/3.6);mix(q,w,m*.96*(1-ss(.30,.62,h)));mix(q,r,m*ss(.35,.7,h)*.7)}},.6)};
/* the artificial teeth: [geometry, matrix] for every one */
export const teeth=up=>form(up).th.map(t=>{const m=new T.Matrix4().makeBasis(V(-t.t[0],0,-t.t[1]),V(0,1,0),V(t.nn[0],0,t.nn[1]));m.setPosition(t.x,t.y,t.z);if(t.n<4)m.multiply(new T.Matrix4().makeRotationX(up?.10:.12));return{id:t.id,n:t.n,m}});
let tg={};export const toothOf=id=>tg[id]||=toothGeo(id,.42,0,1.6);
/* a tooth cut for a crown */
export const die=(g,d)=>{const p=g.attributes.position,c=g.attributes.color;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>.4){const k=.80-.10*ss(0,d[0],y);p.setXYZ(i,p.getX(i)*k,.4+(y-.4)*.74,p.getZ(i)*k)}if(y>.2)c.setXYZ(i,.84,.71,.47)}g.computeVertexNormals();return g};
