/* The living light behind the body in the opening: a sun with 21 rays (the logo) standing behind the head, and slow
   teal light around it. Drawn small on the graphics card and enlarged; without WebGL the opening keeps its still background.
   G runs from 0 to 1 once, on arrival: the lamp is lit, the ring closes over the head, the rays open. */
export function LIGHT(){
 const cv=document.createElement('canvas'),g=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:true,powerPreference:'low-power'});if(!g)return null;
 const FS=`precision highp float;uniform vec2 R;uniform float T,K,B,G;uniform vec2 M;
 float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
 void main(){vec2 u=gl_FragCoord.xy/R;u.y=1.-u.y;vec2 p=vec2((u.x-.5)*R.x/R.y,u.y-.242)-M*.020;float r=length(p),a=atan(p.y,p.x);
 vec2 q=p*1.7+vec2(0.,T*.035);float w=fb(q+1.8*fb(q*.8+vec2(T*.05,-T*.03)));
 vec3 c=vec3(.010,.040,.052)+vec3(.02,.34,.42)*pow(w,2.6)*1.5*smoothstep(1.05,.1,u.y);
 float rr=.194+.004*B,d=r-rr,o=smoothstep(-.012,.01,d);
 float up=1.-abs(atan(p.x,-p.y))/3.14159,g1=min(1.,G*1.9)*1.12,lit=smoothstep(up-.10,up,g1-.02),tip=exp(-pow((up-g1+.05)/.035,2.))*step(G,.6),g2=smoothstep(.46,1.,G),fl=exp(-pow((G-.62)/.13,2.));float ra=a+T*.022,s=abs(fract(ra*21./6.28318)-.5)*2.,len=.62+.38*sin(mod(floor(ra*21./6.28318),21.)*2.4+T*.5);
 float ray=smoothstep(1.-.02,.10,s+max(d,0.)*3.4/len)*exp(-max(d,0.)*(7.5-2.*B));
 float soft=pow(n(vec2(cos(ra),sin(ra))*4.5+T*.10),2.)*exp(-max(d,0.)*3.2);
 c=mix(vec3(.008,.024,.030),c,g2);c+=o*g2*(1.+1.5*fl)*(vec3(.36,.86,.96)*ray*.34+vec3(.08,.40,.50)*soft*.62);
 float rim=exp(-abs(d)*(d>0.?70.:190.));c+=mix(vec3(1.,.80,.50),vec3(.62,.95,1.),smoothstep(-.6,.7,sin(a*1.+T*.18)))*rim*(.80+.2*B+fl)*lit+vec3(1.,.90,.70)*tip*exp(-abs(d)*42.)*1.5;
 c+=vec3(.05,.26,.31)*exp(-abs(d)*8.)*(o*.8+.1)*lit;
 c*=1.-.72*(1.-o)*smoothstep(rr,rr*.55,r);
 float body=smoothstep(.50,.18,abs(p.x))*smoothstep(.07,.20,p.y);c*=1.-.82*body;
 c=mix(vec3(.010,.040,.050),c,K);c*=1.-smoothstep(.62,1.,u.y)*.8;
 c+=(h(gl_FragCoord.xy+fract(T))-.5)/160.;gl_FragColor=vec4(c,1.);}`;
 const P=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'],[g.FRAGMENT_SHADER,FS]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS)){console.warn(g.getShaderInfoLog(x));return null}g.attachShader(P,x)}
 g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return null;g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');const at=g.getAttribLocation(P,'a');g.enableVertexAttribArray(at);g.vertexAttribPointer(at,2,g.FLOAT,false,0,0);
 const U=k=>g.getUniformLocation(P,k),uR=U('R'),uT=U('T'),uK=U('K'),uB=U('B'),uM=U('M'),uG=U('G');let mx=0,my=0,tx=0,ty=0,dead=false;cv.addEventListener('webglcontextlost',()=>{dead=true});
 const to=e=>{const q=e.touches?.[0]||e;tx=q.clientX/innerWidth*2-1;ty=q.clientY/innerHeight*2-1};for(const k of['pointermove','touchstart','touchmove'])addEventListener(k,to,{passive:true});addEventListener('touchend',()=>{tx=ty=0},{passive:true});
 const draw=(w,h,t,k,b,G=1)=>{if(dead)return null;const H=Math.min(560,Math.round(h/2)),W=Math.round(H*w/h);if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H;g.viewport(0,0,W,H)}mx+=(tx-mx)*.05;my+=(ty-my)*.05;g.uniform2f(uR,W,H);g.uniform1f(uT,t%4000);g.uniform1f(uK,k);g.uniform1f(uB,b);g.uniform1f(uG,G);g.uniform2f(uM,mx,my);draw.x=mx;draw.y=my;g.drawArrays(g.TRIANGLES,0,3);return cv};draw.x=draw.y=0;return draw}
