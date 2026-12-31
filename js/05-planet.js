(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const secs=[document.querySelector('header'),...['seed','roots','bloom','grow','skills','harvest'].map(i=>document.getElementById(i))];
if(!still){const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.remove('wait')),{rootMargin:'0px 0px -25%'});secs.slice(1).forEach(x=>{x.classList.add('wait');o.observe(x)})}
const c=document.getElementById('sky'),g=c.getContext('webgl');if(!g)return;
const fs=`precision mediump float;uniform vec2 R,P;uniform float T,S,band,ring;uniform vec3 A,B;
float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec2 u=(gl_FragCoord.xy-P*R)/(S*min(R.x,R.y));float r=length(u);
vec3 col=vec3(.015,.022,.06)+step(.997,h(vec3(floor(gl_FragCoord.xy/2.),1.)))*(.35+.25*sin(T+gl_FragCoord.x));
col+=A*.3*exp(-4.*max(r-1.,0.));
if(r<1.){vec3 p=vec3(u,sqrt(1.-r*r)),q=p;float a=T*.12;q.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz;
float v=n(q*3.)*.6+n(q*7.)*.3+n(q*15.)*.1;v=mix(v,.5+.5*sin(q.y*14.+v*5.),band);
col=mix(A,B,smoothstep(.35,.65,v))*(.12+.95*max(dot(p,normalize(vec3(-.6,.4,.7))),0.))+A*pow(r,6.)*.4;}
vec2 e=mat2(.94,.34,-.34,.94)*u;e.y*=3.6;float d=length(e);
if(ring>.01&&d>1.3&&d<1.85&&(r>1.||e.y<0.))col=mix(col,B,ring*(.35+.3*sin(d*45.)));
gl_FragColor=vec4(col,1);}`;
const sh=(t,x)=>{const s=g.createShader(t);g.shaderSource(s,x);g.compileShader(s);return s},pr=g.createProgram();
g.attachShader(pr,sh(35633,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'));g.attachShader(pr,sh(35632,fs));g.linkProgram(pr);if(!g.getProgramParameter(pr,35714))return;g.useProgram(pr);
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,5126,false,0,0);
const U={};['R','P','T','S','band','ring','A','B'].forEach(k=>U[k]=g.getUniformLocation(pr,k));
/* x, y, ขนาด, ลายแถบ, วงแหวน, สี 2 สี */
const L=[[.73,.5,.33,0,0,.16,.2,.55,.55,.4,.9],[.85,.45,.3,0,0,.05,.25,.55,.4,.85,.75],[.1,.45,.42,0,0,.5,.15,.08,.95,.55,.3],[.86,.5,.3,1,1,.3,.18,.55,.8,.65,1],[.12,.5,.36,0,0,.04,.3,.35,.35,.85,.55],[.82,.42,.34,1,1,.55,.12,.38,.35,.85,.95],[.5,.22,.3,1,1,.6,.38,.08,1,.85,.4]];
let cur=[...L[0]],spin=0,vel=0,px=null,t=0,last=0;
addEventListener('pointerdown',e=>px=e.clientX);addEventListener('pointerup',()=>px=null);addEventListener('pointermove',e=>{if(px!==null){vel=(e.clientX-px)*.05;px=e.clientX}});
const draw=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;
const w=innerWidth*.8|0,H=innerHeight*.8|0;if(c.width!==w||c.height!==H){c.width=w;c.height=H;g.viewport(0,0,w,H)}
let k=0;secs.forEach((x,i)=>{if(x.getBoundingClientRect().top<innerHeight*.5)k=i});
const m=innerWidth<700;L[k].forEach((v,i)=>cur[i]+=(v-cur[i])*(still?1:.03));spin+=vel;vel*=.93;t+=still?0:dt;
g.uniform2f(U.R,w,H);g.uniform2f(U.P,m?.5:cur[0],m?.62:cur[1]);g.uniform1f(U.S,cur[2]);g.uniform1f(U.band,cur[3]);g.uniform1f(U.ring,cur[4]);g.uniform3f(U.A,cur[5],cur[6],cur[7]);g.uniform3f(U.B,cur[8],cur[9],cur[10]);g.uniform1f(U.T,t+spin);
g.drawArrays(4,0,3);requestAnimationFrame(draw)};requestAnimationFrame(draw)})();
