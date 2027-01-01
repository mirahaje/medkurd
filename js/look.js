/* The camera of the 3D rooms: soft contact shadows in the corners (ambient occlusion), a background out of focus like a real lens,
   a glow around bright light, and a little film grain. createLook(renderer).render(scene,camera,focus) draws one frame.
   On a slow device it switches itself off and the scene is drawn plainly. */
import * as T from '../lib/three.js';
const Q='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export function createLook(R,{force=globalThis.__look,blur=1,ao=1}={}){
 const cam=new T.OrthographicCamera(-1,1,1,-1,0,1),q=new T.Mesh(new T.PlaneGeometry(2,2)),S=new T.Scene();q.frustumCulled=false;S.add(q);
 let W=0,H=0,A,B,C,D,E,on=true,slow=0,n=0,last=0;const sz=new T.Vector2(),rt=(w,h,o={})=>new T.WebGLRenderTarget(Math.max(2,w|0),Math.max(2,h|0),{type:T.HalfFloatType,depthBuffer:false,...o});
 const lin='uniform float nr,fr;float lz(float d){return nr*fr/(fr-d*(fr-nr));}',U={nr:{value:.05},fr:{value:30}};
 const mat=(f,u)=>new T.ShaderMaterial({vertexShader:Q,fragmentShader:'varying vec2 v;'+f,uniforms:{...U,...u},depthTest:false,depthWrite:false});
 const mAO=mat(lin+`uniform sampler2D d;uniform vec2 p,px;uniform float rad;
  vec3 pos(vec2 u){float z=lz(texture2D(d,u).x);return vec3((u*2.-1.)*p*z,-z);}
  void main(){vec2 c=(floor(v/px-.25)+.5)*px;/* the middle of one depth pixel, or flat tables get stripes */vec3 P=pos(c);if(-P.z>fr*.9){gl_FragColor=vec4(1.);return;}
   vec3 r=pos(c+vec2(px.x,0.))-P,l=P-pos(c-vec2(px.x,0.)),u=pos(c+vec2(0.,px.y))-P,b=P-pos(c-vec2(0.,px.y));vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));
   float a=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),o=0.,R=rad/(-P.z);
   for(int i=0;i<14;i++){float k=(float(i)+.5)/14.,t=a+float(i)*2.39996;vec2 s=vec2(cos(t),sin(t))*sqrt(k)*R/p*.5;vec3 e=pos(c+s)-P;float dd=dot(e,e),f=max(0.,dot(e,N)-.012*(-P.z)*.35)/(sqrt(dd)+1e-4);o+=f*smoothstep(rad*rad*2.2,0.,dd);}
   gl_FragColor=vec4(vec3(clamp(1.-o/14.*2.1,0.,1.)),1.);}`,{d:{value:null},p:{value:new T.Vector2()},px:{value:new T.Vector2()},rad:{value:.34}});
 const mDof=mat(lin+`uniform sampler2D c,d;uniform vec2 px;uniform float fo,am;float coc(float z){return clamp((1./fo-1./z)*am,0.,1.);}
  void main(){float z=lz(texture2D(d,v).x),k=coc(z);vec3 s=texture2D(c,v).rgb;float w=1.;float a=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   for(int i=0;i<26;i++){float r=sqrt((float(i)+.5)/26.),t=a+float(i)*2.39996;vec2 u=v+vec2(cos(t),sin(t))*r*k*11.*px;float zz=lz(texture2D(d,u).x),g=max(coc(zz),.02)*step(fo*1.02,zz)+.0001;vec3 q=min(texture2D(c,u).rgb,vec3(6.));s+=q*g;w+=g;}
   gl_FragColor=vec4(s/w,k);}`,{c:{value:null},d:{value:null},px:{value:new T.Vector2()},fo:{value:1.5},am:{value:1.1*blur}});
 const mBr=mat('uniform sampler2D c;uniform vec2 px;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=min(texture2D(c,v+vec2(x,y)*px*1.5).rgb,vec3(5.));s/=9.;float l=max(s.r,max(s.g,s.b));gl_FragColor=vec4(s*smoothstep(.95,2.1,l),1.);}',{c:{value:null},px:{value:new T.Vector2()}});
 const mBl=mat('uniform sampler2D c;uniform vec2 dr;void main(){vec3 s=texture2D(c,v).rgb*.16;for(int i=1;i<7;i++){float w=exp(-float(i*i)*.075)*.15;s+=(texture2D(c,v+dr*float(i)*1.6).rgb+texture2D(c,v-dr*float(i)*1.6).rgb)*w;}gl_FragColor=vec4(s,1.);}',{c:{value:null},dr:{value:new T.Vector2()}});
 const mOut=mat(`uniform sampler2D c,o,f,g;uniform vec2 px;uniform float t,ao;
  void main(){vec4 b=texture2D(f,v);{vec3 q=b.rgb*.05;float w=.05;for(int i=0;i<8;i++){float t=float(i)*.7854;vec4 e=texture2D(f,v+vec2(cos(t),sin(t))*px*(i%2==0?2.4:4.4));q+=e.rgb*e.a;w+=e.a;}b.rgb=q/w;}vec3 s=mix(texture2D(c,v).rgb,b.rgb,smoothstep(.03,.22,b.a));float a=0.;for(int y=-2;y<2;y++)for(int x=-2;x<2;x++)a+=texture2D(o,v+(vec2(x,y)+.5)*px*2.).r;a/=16.;a=mix(1.,a,ao);s*=mix(vec3(a),vec3(1.),vec3(.10,.03,0.)*(1.-a));
   s+=texture2D(g,v).rgb*.34;vec2 e=v-.5;s*=1.-dot(e,e)*.34;gl_FragColor=vec4(s,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   float n=fract(sin(dot(gl_FragCoord.xy+t,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor.rgb+=n*.013;}`,{c:{value:null},o:{value:null},f:{value:null},g:{value:null},px:{value:new T.Vector2()},t:{value:0},ao:{value:.74*ao}});
 const free=()=>{for(const x of[A,B,C,D,E])x?.dispose();A?.depthTexture?.dispose()},pass=(m,to)=>{q.material=m;R.setRenderTarget(to);R.render(S,cam)};
 const size=()=>{R.getDrawingBufferSize(sz);if(sz.x==W&&sz.y==H)return;W=sz.x;H=sz.y;free();A=rt(W,H,{depthBuffer:true,samples:4,depthTexture:new T.DepthTexture(W,H,T.UnsignedIntType)});B=rt(W/2,H/2,{type:T.UnsignedByteType});C=rt(W/2,H/2);D=rt(W/4,H/4);E=rt(W/4,H/4)};
 return{get on(){return on},render(scene,camera,focus=1.6){
  const now=performance.now(),dt=now-last;last=now;if(on&&!force&&dt<400&&++n>25){slow=slow*.93+(dt>46?1:0)*.07;if(slow>.8){on=false;R.toneMappingExposure*=.80;free();W=0}}
  if(!on){R.setRenderTarget(null);R.render(scene,camera);return}
  size();const tm=R.toneMapping,sh=R.shadowMap.needsUpdate;U.nr.value=camera.near;U.fr.value=camera.far;R.setRenderTarget(A);R.render(scene,camera);const d=A.depthTexture,ty=Math.tan(camera.fov*Math.PI/360);
  const au=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;mAO.uniforms.d.value=d;mAO.uniforms.p.value.set(ty*camera.aspect,ty);mAO.uniforms.px.value.set(1/W,1/H);pass(mAO,B);
  Object.assign(mDof.uniforms.c,{value:A.texture});mDof.uniforms.d.value=d;mDof.uniforms.px.value.set(1.6/W,1.6/H).multiplyScalar(H/900);mDof.uniforms.fo.value=focus;pass(mDof,C);
  mBr.uniforms.c.value=A.texture;mBr.uniforms.px.value.set(2/W,2/H);pass(mBr,D);mBl.uniforms.c.value=D.texture;mBl.uniforms.dr.value.set(4/W,0);pass(mBl,E);mBl.uniforms.c.value=E.texture;mBl.uniforms.dr.value.set(0,4/H);pass(mBl,D);
  const o=mOut.uniforms;o.c.value=A.texture;o.o.value=B.texture;o.f.value=C.texture;o.g.value=D.texture;o.px.value.set(1/W,1/H);o.t.value=now%997;pass(mOut,null);R.shadowMap.autoUpdate=au},
 dispose(){free();for(const m of[mAO,mDof,mBr,mBl,mOut])m.dispose();q.geometry.dispose()}}}
