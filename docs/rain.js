(()=>{"use strict";const x=2*Math.PI,rt=window.anatomy,{p:$,frames:b,scale:tt}=rt,L=$.length,lt=new Int16Array(Uint8Array.from(atob(rt.turns),i=>i.charCodeAt(0)).buffer),H=new Float32Array(L*16),st=new Float32Array(L*3),P=(i,a,d)=>i+(a-i)*d,o=i=>Math.min(1,Math.max(0,i));function t(i,a,d){const u=o((d-i)/(a-i));return u*u*(3-2*u)}const s=(i,a)=>i[0]*a[0]+i[1]*a[1]+i[2]*a[2],v=(i,a)=>{const d=o(a)*(i.length-1),u=Math.floor(d),p=i[Math.min(i.length-1,u+1)];return i[u].map((E,e)=>P(E,p[e],d-u))};function N({ratio:i,tall:a},d){if(a){const u=t(.2,.91,d)*(1-t(3.2,3.65,d))+t(7.1,7.66,d);return Math.max(.461/i,P(.855,.744,u))}return Math.max(1,P(1.5,1.612,t(.25,.91,d))/i)}function et(i){const{progress:a,time:d,tall:u}=i,p=v(flightPath.camera,a/10),E=u?10:7,e=t(1.23,1.88,a)*(1-t(2.16,2.82,a)),l=t(8.29,8.76,a),h=t(9.08,9.98,a),m=e+l,S=o(a-1.55);if(e>0&&(p[4]=P(p[4],9+6*Math.sin(a*4),e),p[5]=P(p[5],-4+5*Math.cos(a*5),e),p[6]=P(p[6],77,e),p[E]=P(p[E],u?65:43,e),p[E+1]=P(p[E+1],(u?.56:.419)-S*(u?.13:.204)+.018*Math.sin(d*.33),e),p[E+2]=P(p[E+2],(u?.273:.294)+.025*Math.cos(d*.67),e)),l>0&&(p[3]=P(p[3],62+107*h,l),p[4]=P(p[4],2+13*h,l),p[5]=P(p[5],-4+9*h,l),p[6]=P(p[6],80+120*h,l),p[E]=P(p[E],(u?69:46)*(1+h*3.7),l),p[E+1]=P(p[E+1],(u?.55:.709)-.3*h-.07*(a-9)+.024*Math.sin(.54*d),l),p[E+2]=P(p[E+2],(u?.276:.315)-.14*h+.018*Math.sin(d*.61),l)),!u&&a<.46){const z=1-t(0,.46,a);p[E+1]+=.018*z,p[E+2]+=.039*z*t(1.46,1.86,i.ratio)}return i.distance=m,i.disappear=h,p}function A(i){const{tall:a,progress:d,pointerX:u,pointerY:p,time:E,ratio:e}=i,l=et(i),[h,m,S,z,D,U,w]=l,[f,y,K]=l.slice(a?10:7),Q=Math.PI/180,ot=i.intro||0,pt=(z+u*3.4+Math.sin(E*.43)*.68+ot*13)*Q,ut=(D-p*2.4+Math.sin(E*.57)*.6-ot*4)*Q,ft=(U+Math.sin(E*.65)*.73)*Q,At=Math.cos(pt),yt=Math.sin(pt),Pt=Math.cos(ut),St=Math.sin(ut),Ft=[Pt*At,Pt*yt,St],Ut=[-yt,At,0],_t=[-St*At,-St*yt,Pt],mt=Ut.map((nt,Z)=>nt*Math.cos(ft)+_t[Z]*Math.sin(ft)),dt=_t.map((nt,Z)=>nt*Math.cos(ft)-Ut[Z]*Math.sin(ft)),k=Ft.map((nt,Z)=>[h,m,S][Z]+w*nt),W=2*w/(f*N(i,d)*(1-ot*.32));return{eye:k,right:mt,up:dt,view:Ft.map(nt=>-nt),focal:[W/e,W],offset:[y*2-1-ot*.04,1-K*2+ot*.07]}}function M(i,a){const{progress:d,phase:u,time:p}=i,E=4*L,e=u*(b-1),l=Math.floor(e),h=e-l;for(let S=0;S<L;S++){const z=S/(L-1),D=t(.22,.67,z),U=Math.min(1.06,P(.052,a,t(.11,.73,d))+D*(1-a)*.88*t(.1,.68,d)),w=l*E+4*S,f=ft=>P(lt[w+ft],lt[w+E+ft],h)/32767;let y=f(0)*U,K=f(1)*U,Q=f(2)*U,ot=P(1,f(3),U);const pt=Math.hypot(y,K,Q,ot);y/=pt,K/=pt,Q/=pt,ot/=pt;const ut=16*S;H[ut]=1-2*(K*K+Q*Q),H[ut+1]=2*(y*K+Q*ot),H[ut+2]=2*(y*Q-K*ot),H[ut+4]=2*(y*K-Q*ot),H[ut+5]=1-2*(y*y+Q*Q),H[ut+6]=2*(K*Q+y*ot),H[ut+8]=2*(y*Q+K*ot),H[ut+9]=2*(K*Q-y*ot),H[ut+10]=1-2*(y*y+K*K),H[ut+15]=1}const m=8;st[3*m]=$[m][0]+a*.09*Math.sin(u*x),st[3*m+1]=$[m][1]+a*.39*Math.sin(u*x-.63),st[3*m+2]=$[m][2]+(.041+.365*a)*Math.sin(u*x-1.19)+.045*Math.cos(p*1.45);for(const S of[-1,1])for(let z=m+S;z>=0&&z<L;z+=S){const D=z-S,U=$[z][0]-$[D][0],w=$[z][1]-$[D][1],f=$[z][2]-$[D][2],y=16*z,K=16*D,Q=At=>H[y+At]+H[K+At],ot=Q(0)*U+Q(4)*w+Q(8)*f,pt=Q(1)*U+Q(5)*w+Q(9)*f,ut=Q(2)*U+Q(6)*w+Q(10)*f,ft=Math.hypot(U,w,f)/Math.max(1e-6,Math.hypot(ot,pt,ut));st[3*z]=st[3*D]+ft*ot,st[3*z+1]=st[3*D+1]+ft*pt,st[3*z+2]=st[3*D+2]+ft*ut}for(let S=0;S<L;S++){const z=S*16,[D,U,w]=$[S];for(let f=0;f<3;f++)H[z+12+f]=st[3*S+f]-D*H[z+f]-U*H[z+4+f]-w*H[z+8+f]}}function Y(i,a,d,u,p){return[0,1,2].map(E=>i[a+E]*d+i[a+E+4]*u+i[a+E+8]*p+i[a+E+12])}function J(i,a){const d=o(a)*(L-1),u=Math.min(L-2,Math.floor(d)),p=Y(H,u*16,...i),E=Y(H,(u+1)*16,...i);return p.map((e,l)=>P(e,E[l],d-u))}function c(i,a){const d=a.map((p,E)=>p-i.eye[E]),u=Math.max(.1,s(d,i.view));return[.5+.5*(s(d,i.right)*i.focal[0]/u+i.offset[0]),.5-.5*(s(d,i.up)*i.focal[1]/u+i.offset[1]),i.focal[1]/(2*u)]}function r(i,a){const d=[-4.985,10.383,4.276],u=Y(i.joints,48,...d);let[p,E,e]=d.map((z,D)=>P(z,u[D],i.power));const l=Math.cos(i.tilt),h=Math.sin(i.tilt);e+=.15*Math.sin(i.time*3.7-d[1]*.96)+.065*Math.sin(i.time*4.1+d[0]*1.3);const m=a*(l*(E-.15)-h*(e+.195)+.15),S=h*(E-.15)+l*(e+.195)-.195;return c(i.view,J([p,m,S],.1787))}window.placePoses=(i,a)=>{const d=i.progress,u=et(i),[p,E,e]=u.slice(i.tall?10:7),l=d<.45?0:d<1.61?1:2,h=[6.75,16,22.9][l];for(const[m,S]of a.entries()){if(S.hidden=m!==l,m!==l)continue;const z=N(i,d),D=m===2?-Math.max(0,4.88+u[0]):0,U=E-D*.83/(p*i.ratio*z);S.style.left=100*U+"%",S.style.top=100*(e-(m===2?1.93/(p*z):0))+"%",S.style.height=100*h/(p*z)+"%",S.style.opacity=(1-t(3.5,3.78,d)+t(8.32,8.83,d))*(1-t(9.4,9.86,d))*(1-i.distance*.16)}},window.fly=i=>{const a=i.progress;if(i.view=A(i),i.visible=a<3.89||a>=8.32&&a<10,i.tips=null,!i.visible)return;M(i,1),i.bones=H,i.joints=v(flightPath.wings,i.phase);const d=t(.17,.86,a);i.power=.105+d*.83,i.tilt=-.325*(1-d),i.tips=[r(i,-1),r(i,1)],i.origin=c(i.view,J(tt.center,tt.along)),i.tail=c(i.view,J($[L-1],1));const u=t(.75,.98,a)*(1-t(1.17,1.45,a))+t(1.62,1.86,a)*(1-t(2.22,2.46,a))+t(2.65,2.89,a)*(1-t(3.13,3.32,a))+t(8.64,8.91,a)*(1-t(9.2,9.49,a));if(u>0){const p=[...i.tips,i.tail,i.origin],E=Math.min(...i.tips.map(D=>D[1])),e=a<1.5?.299:.083,l=D=>Math.log1p(Math.exp(Math.min(10,D*44)))/44,h=u*l(e-E),m=Math.min(...p.map(D=>D[0])),S=Math.max(...p.map(D=>D[0])),z=u*(l(.036-m)-l(S-.964));i.view.offset[0]+=z*2,i.view.offset[1]-=h*2;for(const D of p)D[0]+=z,D[1]+=h}}})(),(()=>{"use strict";const x=window.scaleSurface=new Image;x.src=window.anatomy.scale.albedo;const rt=(t,s,v)=>t+(s-t)*v,$=t=>Math.max(0,Math.min(1,t)),b=(t,s,v)=>{const N=$((v-t)/(s-t));return N*N*(3-2*N)},tt=[[3.27,.44,.37,.026,.04],[3.55,.49,.361,.067,.37],[3.79,.601,.359,.217,.87],[4.04,.682,.483,.394,1.01],[4.26,.647,.535,.36,1.23],[4.56,.504,.409,.242,1.68],[4.81,.37,.433,.324,2.03],[5.05,.321,.5,.378,2.04],[5.34,.372,.542,.309,2.47],[5.62,.556,.424,.273,2.82],[5.9,.679,.431,.325,3.06],[6.08,.695,.488,.356,3.065],[6.37,.621,.519,.262,3.56],[6.6,.508,.379,.17,3.91],[6.78,.484,.478,.122,4.06],[6.944,.5,.664,.094,4.2],[7.03,.5,.829,.068,4.41]];function L(t,s){let v=0;for(;v<tt.length-2&&tt[v+1][0]<t;)++v;const N=tt[v],et=tt[v+1],A=tt[Math.max(0,v-1)][s],M=tt[Math.min(tt.length-1,v+2)][s],Y=$((t-N[0])/(et[0]-N[0])),J=N[s],c=et[s];return J+.5*Y*(c-A+Y*(2*A-5*J+4*c-M+Y*(3*(J-c)+M-A)))}window.scaleFlight=t=>{const{progress:s,time:v,tall:N,pointerX:et,pointerY:A}=t;if(t.jewel=null,t.lake=b(6.18,6.84,s)*(1-b(7.16,7.54,s)),t.liquid=b(5.18,5.774,s),t.surface=.708,s<3.262||s>7.02)return;const M=b(3.29,3.7,s),Y=1-b(6.51,6.9,s),J=Y*M,c=v*.84+s*4.8,[r,i,a]=t.origin||[.45,.268,.066],d=L(s,4)*Math.PI,u=L(s,2),p=rt(r,N?.5+(L(s,1)-.5)*.235:L(s,1),M)+J*((N?.033:.027)*Math.sin(c)-et*.02),E=rt(i,u-(N?.151:0)*Y,M)+J*(.032*Math.sin(1.29*c)-A*.019),l=(1-b(.058,.374,Math.abs(s-Math.round(s))))*b(3.65,3.94,s)*(1-b(6.13,6.46,s)),h=rt(a*.42,L(s,3)*(N?.796+.105*l:1.22+.237*l),M),m=d-Math.PI+J*((.319-.212*l)*Math.sin(1.35*v)+et*.19),S=(.27-.18*l)*Math.sin(c*.842)+.086*A,z=J*((.426-.338*l)*Math.sin(c+.8)+(.184-.151*l)*Math.cos(1.58*v))+.054*(1-l),D=b(3.267,3.34,s)*(1-b(6.95,7.002,s));t.jewel={x:p,y:E,size:h,turn:m,lean:S,flutter:z,alpha:D,radius:h*rt(.25,.32,t.liquid)*(1-.31*b(6.48,6.96,s)),scaleAlpha:D*(1-b(5.3,5.675,s)),dropAlpha:D*b(5.285,5.69,s)}};const lt=`#version 300 es
    precision highp float;
    layout(location=0) in vec3 position;
    layout(location=1) in vec3 normal;
    layout(location=2) in vec3 uvw;
    out vec3 mapPoint;
    uniform vec2 center,extent;
    uniform vec3 angle;
    out vec3 N,point;
    out vec3 local;
    mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    void main(){
      vec3 v=position;
      vec3 n=normalize(normal);
      local=v;
      mapPoint=uvw;
      mat2 yaw=turn(angle.x),pitch=turn(angle.y),bank=turn(angle.z);
      v.xz=yaw*v.xz;n.xz=yaw*n.xz;
      v.yz=pitch*v.yz;n.yz=pitch*n.yz;
      v.xy=bank*v.xy;n.xy=bank*n.xy;
      float d=1.-v.z*.19;
      gl_Position=vec4(center*d+v.xy*extent,-v.z,d);
      N=n;
      point=v;
    }
  `,H=`#version 300 es
    precision highp float;
    in vec3 N,point,local,mapPoint;
    uniform highp sampler2D shell;
    uniform float time,heat,opacity,waterCut;
    out vec4 color;
    float sat(float v){return clamp(v,0.,1.);}
    float line(float d,float w) {
      float u=max(fwidth(d),.0001);
      return 1.-smoothstep(w-u,w+u,abs(d));
    }
    void main() {
      vec3 v=normalize(vec3(0.,0.,3.7)-point);
      vec2 uv=mapPoint.xy;
      float radial=mapPoint.z;
      vec3 texel=texture(shell,uv,-.32).rgb;
      vec3 ref=texture(shell,uv,1.63).rgb;
      vec3 skin=clamp(texel+(texel-ref)*.79,0.,1.);
      vec3 n=normalize(N);
      if(dot(n,v)<0.) n=-n;
      float luma=dot(texel,vec3(.27,.61,.12));
      float groove=luma-dot(ref,vec3(.27,.61,.12));
      vec2 slope=vec2(dFdx(groove),dFdy(groove));
      vec3 micro=normalize(n+vec3(-slope*.56,.0));
      float facing=sat(dot(n,v));
      float fringe=pow(1.-facing,2.19);
      vec3 ray=reflect(-v,micro);
      float phase=9.*local.x+5.*local.y+3.2*ray.x+2.5*ray.y+time*.80;
      vec3 shifting=.50+.50*cos(phase+vec3(.0,1.87,3.96));
      float glint=.44+.49*sin(17.*local.y+5.*local.x+time*1.78);
      vec3 light=normalize(vec3(-.48+.45*cos(time*.74),.84,1.48));
      float incidence=sat(dot(micro,light));
      vec3 base=skin*(.789+.208*incidence+.047*shifting);
      vec3 gild=vec3(1.,.702,.326);
      float pearl=smoothstep(.48,.96,luma);
      base*=mix(vec3(1.),vec3(1.17,.881,.647),heat*.81);
      base+=gild*heat*.043;
      float res=pow(sat(dot(micro,normalize(v+light))),149.);
      base+=vec3(1.,.938,.713)*res*(.091+.24*abs(groove))*(.59+.38*pearl);
      base+=mix(vec3(.207,.526,.82),gild,heat)*fringe*(.18+.21*shifting);
      base+=shifting*pow(sat(.61+.39*cos(phase)),10.)*(.067+pearl*.041);
      base+=gild*(.102+.135*glint)*smoothstep(.953,.991,radial);
      float outline=line(radial-.986,.008);
      base=mix(base,vec3(1.,.756,.374)+glint*vec3(.31,.19,.49),outline*.83);
      base+=vec3(.18,.12,.04)*smoothstep(.082,.36,groove)*(1.+sin(phase));
      if(gl_FragCoord.y<waterCut) discard;
      color=vec4(clamp(base,0.,1.)*opacity,opacity);
    }
  `,st=`#version 300 es
    out vec2 uv;
    void main() {
      uv=vec2((gl_VertexID<<1)&2, gl_VertexID&2);
      gl_Position=vec4(uv*2.-1.,0.,1.);
    }
  `,P=`#version 300 es
    precision highp float;
    in vec2 uv;
    uniform highp sampler2D scenery;
    uniform vec2 center, drift;
    uniform float clock, radius, aspect, opacity, floorY, stretch;
    out vec4 color;
    float sat(float a){return clamp(a,0.,1.);}
    float widthSq(float y) {
      float tip=1.+stretch;
      float neck=smoothstep(-.23,tip,y);
      float q=(y+.03)/(1.+stretch*neck);
      float swell=1.-(.57+.23*stretch)*neck;
      return (1.-q*q)*swell*swell;
    }
    vec3 imageAt(vec2 p) {
      return texture(scenery,clamp(vec2(.472,.47)+p,vec2(.002),vec2(.998))).rgb;
    }
    void main(){
      vec2 p=(uv-center)*vec2(aspect,1.)/radius;
      if(abs(p.x)>1.12||p.y< -1.13||p.y>1.1+stretch||uv.y<floorY) discard;
      p.x+=.026*sin(2.61*clock+p.y*3.)*smoothstep(-.6,1.6,p.y);
      p.x+=drift.x*.04*p.y;
      float disc=widthSq(p.y)-p.x*p.x;
      float edge=max(fwidth(disc),.0003);
      if(disc< -edge) discard;
      float z=sqrt(max(0.,disc));
      float dy=(widthSq(p.y+.002)-widthSq(p.y-.002))*125.;
      vec3 n=normalize(vec3(p.x,-dy,z));
      vec3 rd=vec3(0.,0.,-1.);
      vec3 ref=refract(rd,n,1./1.333);
      vec3 refl=reflect(rd,n);
      float f=pow(1.-sat(n.z),3.);
      vec2 inner=vec2(ref.x,-ref.y)*(.50+1.29*z)+vec2(-p.x,p.y)*.10;
      inner+=drift*vec2(.048,.044)+vec2(.023*sin(clock*.51),-.102+.026*cos(clock*.84));
      vec3 trans=imageAt(inner);
      trans.r=imageAt(inner*1.0032).r;
      trans.b=imageAt(inner*.997).b;
      float tip=smoothstep(.2,1.47,p.y);
      trans=mix(trans,imageAt(vec2(p.x*.47,-.32+.18*p.y)),.43*tip);
      vec3 mirror=imageAt(vec2(.49,-.53)*refl.xy);
      trans=pow(max(vec3(.001),trans),vec3(1.16)) * vec3(.945,1.138,1.227);
      vec3 base=mix(trans,mirror,.087+.62*f);
      base+=vec3(.039,.141,.196)*pow(1.-sat(z),2.);
      vec3 l=normalize(vec3(-.71+.22*sin(clock*.7),.65,1.1));
      float sun=pow(sat(dot(n,l)),205.);
      float point=pow(sat(dot(n,normalize(vec3(.71,-.64,.27)))),170.);
      float high=exp(-abs(dot(n,vec3(.24,.84,.0))-.574)*28.)*sat(-2.7*n.x);
      float crescent=pow(sat(1.-abs(n.z-.31)),19.)*sat(-n.y*1.53);
      float rim=pow(sat(1.-z),6.);
      float line=pow(sat(1.-abs(n.z-.21)),13.)*sat(-n.x+.31*n.y);
      base+=vec3(.74,.907,1.)*(line*.66+rim*.31+high*.41+sun*1.52);
      base+=vec3(1.,.80,.52)*(point*1.35+crescent*.46+.16*pow(sat(-n.y),5.));
      base+=vec3(.52,.81,.94)*(.24*f+pow(sat(dot(n,l)),12.)*.24);
      float a=smoothstep(-edge,edge,disc)*opacity;
      color=vec4(clamp(base,0.,1.)*a,a);
    }
  `,o=`#version 300 es
    precision highp float;
    in vec2 uv;
    uniform highp sampler2D scene;
    uniform float clock, amount, aspect, age;
    uniform vec2 center;
    out vec4 color;
    float hash(vec2 p) {
      vec3 p3=fract(vec3(p.xyx)*.1031);
      p3+=dot(p3,p3.zyx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    float noise(vec2 p) {
      vec2 k=floor(p),q=fract(p);
      q=q*q*(3.-2.*q);
      return mix(mix(hash(k),hash(k+vec2(1.,0.)),q.x),
                 mix(hash(k+vec2(.0,1.)),hash(k+vec2(1.)),q.x),q.y);
    }
    float ripple(float r,float a) {
      if(a<=0.)return 0.;
      float delta=r-.32*pow(a,.735);
      return sin(delta*132.)*exp(-26.*abs(delta))*exp(-a*.95);
    }
    void main(){
      vec2 point=vec2(uv.x,1.-uv.y);
      if(point.y<.502) discard;
      float z=smoothstep(.502,.99,point.y);
      vec2 s=vec2(point.x*aspect*64.,36./(.32+point.y-.51));
      float t=clock*.65;
      float waves=noise(s*vec2(1.,2.)+t)-.5;
      waves+=(noise(s*vec2(1.94,5.7)-t)-.5)*.51;
      vec2 delta=(point-center)*vec2(aspect,4.65);
      float r=length(delta)+waves*.0096+.004*sin(delta.x*28.+clock);
      float sweep=0.;
      if (age>=0. && age<4.) sweep=ripple(r,age)+.39*ripple(r,age-.189)+.19*ripple(r,age-.41);
      vec2 bend=vec2(waves*.0032, waves*.0074)*z+vec2(delta.x,delta.y*2.)/(.06+r)*.012*sweep;
      vec2 fit=vec2(min(1.,aspect*.5),min(1.,2./aspect));
      vec2 pos=(point-vec2(.47,.5))*fit+vec2(.47,.5)+bend;
      vec3 base=texture(scene,pos).rgb;
      // The crest interrupts the reflected scenery. Only facets close to a
      // reflected light source catch a thin, broken specular highlight.
      float facets=smoothstep(-.18,.26,waves+.14*sin(point.x*57.+t));
      float glint=pow(max(0.,sweep),2.)*facets*.143+pow(max(0.,waves+.206),6.)*.18;
      vec3 wet=base*(.956+sweep*.17)+vec3(.84,.926,.96)*glint;
      float a=amount*smoothstep(.505,.535,point.y);
      color=vec4(wet*a,a);
    }
  `;window.makeLakeAndScale=(t,s,v)=>{function N(e,l){const h=t.createProgram();if(t.attachShader(h,s(t,t.VERTEX_SHADER,e)),t.attachShader(h,s(t,t.FRAGMENT_SHADER,l)),t.linkProgram(h),!t.getProgramParameter(h,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(h));const m={handle:h};for(let S=0;S<t.getProgramParameter(h,t.ACTIVE_UNIFORMS);++S){const{name:z}=t.getActiveUniform(h,S);m[z]=t.getUniformLocation(h,z)}return m}const et=N(st,P),A=N(lt,H),M=N(st,o),Y=t.createVertexArray(),J=window.anatomy.scale,c=v(J.indices);t.bindVertexArray(Y);function r(e,l){t.bindBuffer(e,t.createBuffer()),t.bufferData(e,l,t.STATIC_DRAW)}r(t.ARRAY_BUFFER,v(J.mesh)),r(t.ELEMENT_ARRAY_BUFFER,c);for(let e=0;e<=1;e++)t.enableVertexAttribArray(e),t.vertexAttribPointer(e,3,t.SHORT,!0,12,e*6);r(t.ARRAY_BUFFER,v(J.uv)),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,3,t.UNSIGNED_SHORT,!0,6,0);const i=t.createTexture();t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([108,158,196,255])),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const a=t.getExtension("EXT_texture_filter_anisotropic");a&&t.texParameterf(t.TEXTURE_2D,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(6,t.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));let d=!1;t.bindVertexArray(null);const u=t.createTexture();t.bindTexture(t.TEXTURE_2D,u),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const p=document.getElementById("lake");let E=!1;return e=>{const{time:l,jewel:h,lake:m,ratio:S}=e;h&&h.scaleAlpha>.002&&(t.useProgram(A.handle),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,i),!d&&x.complete&&x.naturalWidth&&(t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,x),t.generateMipmap(t.TEXTURE_2D),d=!0),t.uniform1i(A.shell,1),t.activeTexture(t.TEXTURE0),t.bindVertexArray(Y),t.uniform2f(A.center,h.x*2-1,1-h.y*2),t.uniform2f(A.extent,2*h.size/S,2*h.size),t.uniform3f(A.angle,h.turn,h.lean,h.flutter),t.uniform1f(A.heat,b(5.33,6.96,e.progress)),t.uniform1f(A.time,l),t.uniform1f(A.waterCut,e.progress>6.85?(1-e.surface)*t.drawingBufferHeight:0),t.uniform1f(A.opacity,h.scaleAlpha),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clear(t.DEPTH_BUFFER_BIT),t.drawElements(t.TRIANGLES,c.byteLength/2,t.UNSIGNED_SHORT,0),t.disable(t.BLEND),t.bindVertexArray(null)),!(m<.001&&(!h||h.dropAlpha<.001))&&(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,u),!E&&p.complete&&p.naturalWidth&&(t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,p),E=!0),t.enable(t.BLEND),t.disable(t.DEPTH_TEST),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),m>.001&&E&&(t.useProgram(M.handle),t.uniform1i(M.scene,0),t.uniform1f(M.clock,l),t.uniform1f(M.aspect,S),t.uniform1f(M.amount,m),t.uniform1f(M.age,e.ripple?l-e.ripple.born:-1),t.uniform2f(M.center,e.ripple?.x??.5,e.ripple?.y??.72),t.drawArrays(t.TRIANGLES,0,3)),h&&h.dropAlpha>.001&&(t.useProgram(et.handle),t.uniform1i(et.scenery,0),t.uniform1f(et.clock,l),t.uniform1f(et.aspect,S),t.uniform2f(et.center,h.x,1-h.y),t.uniform2f(et.drift,e.pointerX,e.pointerY),t.uniform1f(et.opacity,h.dropAlpha),t.uniform1f(et.floorY,e.progress>6.8?1-e.surface:0),t.uniform1f(et.radius,h.radius*(.68+.32*e.liquid)),t.uniform1f(et.stretch,.65-.45*b(6.09,6.96,e.progress)+.054*Math.cos(l*3.28)),t.drawArrays(t.TRIANGLES,0,3)),t.disable(t.BLEND),t.enable(t.DEPTH_TEST))}}})(),(()=>{"use strict";const x=`#version 300 es
    precision highp float;

    layout(location = 0) in vec3 position;
    layout(location = 1) in vec2 encodedNormal;
    layout(location = 2) in vec4 surface;
    layout(location = 3) in vec4 motion;
    layout(location = 4) in vec4 sunlight;

    uniform vec3 boundsMin, boundsSize, eye, right, up, view;
    uniform vec2 focal, offset, look;
    uniform mat4 joints[4], spine[46];
    uniform float time, wingStrength, tilt, mirror;
    out float nacre;
    uniform int part;

    out vec3 vWorld, vNormal, vColor;
    out float occlusion, silk, reach;
    out vec2 exposure;
    uniform float lightTurn;

    vec3 decodeNormal(vec2 xy) {
      vec3 n = vec3(xy, 1.0 - abs(xy.x) - abs(xy.y));
      n.xy += vec2(n.x < 0.0 ? 1.0 : -1.0, n.y < 0.0 ? 1.0 : -1.0) * max(-n.z, 0.0);
      return normalize(n);
    }

    mat2 turn(float angle) {
      float c = cos(angle), s = sin(angle);
      return mat2(c, s, -s, c);
    }

    void main() {
      vec3 p = boundsMin + position * boundsSize;
      vec3 n = decodeNormal(encodedNormal);
      bool wing = part == 5 || part == 22;
      bool head = part >= 11 && part <= 20 && part != 18;
      nacre = part==2 ? motion.w : .0;
      silk = 0.0;
      reach = 0.0;

      if (wing) {
        // The mirrored arm follows the same four joints as the source rig.
        vec4 weights = vec4(motion.xyz, max(0.0, 1.0 - dot(motion.xyz, vec3(1))));
        weights /= dot(weights, vec4(1.0));
        mat4 pose = weights.x * joints[0] + weights.y * joints[1]
                  + weights.z * joints[2] + weights.w * joints[3];
        vec3 rest = p;
        p = mix(p, (pose * vec4(p, 1.0)).xyz, wingStrength);
        n = normalize(mix(n, mat3(pose) * n, wingStrength));
        float feather = smoothstep(1.0, 6.8, -rest.x);
        p.z += feather * (0.15 * sin(time * 3.7 - rest.y * 0.96) + 0.065 * sin(time * 4.1 + rest.x * 1.3));
        float sweep = tilt * smoothstep(0.28, 3.3, rest.y);
        mat2 lift = turn(sweep);
        p.yz = lift * (p.yz - vec2(.15, -.195)) + vec2(.15, -.195);
        n.yz = lift * n.yz;
        p.y *= mirror;
        n.y *= mirror;
        silk = motion.w;
        reach = clamp(rest.y * .097, 0.0, 1.0);
      } else {
        float neck = head ? 1.0 : (1.0 - smoothstep(0., .115, motion.x));
        if (neck > 0.) {
          vec3 pivot = vec3(-.26, .0, 1.01);
          mat2 nod = turn(neck * (.025 * sin(time * 1.43) + look.y));
          mat2 yaw = turn(neck * (.032 * cos(time * .94) + look.x));
          p -= pivot;
          p.xz = nod * p.xz;
          p.xy = yaw * p.xy;
          n.xz = nod * n.xz;
          n.xy = yaw * n.xy;
          p += pivot;
        }
        if (part == 14) {
          float w = smoothstep(0.0, 1.0, motion.y);
          p.z += w * (.23 * sin(2.6 * time - motion.y * 6.0) + .11 * sin(time * 1.15));
          p.x += w * .13 * cos(2.35 * time - motion.y * 5.0);
        }
        if (part == 12 || part == 23 || part == 15 || part == 3 || part == 4) {
          float wind = (part == 4 ? .136 : .042) * motion.y * motion.y;
          p.z += wind * sin(time * 2.8 + p.x * 2.3 + motion.z * 1.1);
          p.y += wind * .6 * cos(time * 2.35 + p.x * 2.8);
        }
        if ((part >= 7 && part <= 10) || part >= 24) {
          float hind = part == 9 || part == 10 || part == 26 || part == 27 ? 1.0 : 0.;
          vec2 shoulder = vec2(mix(-.3, -2.85, hind), -.22 - .56 * hind);
          mat2 flex = turn((.055 + .052 * sin(time * 1.3 + hind * 2.8 + sign(p.y))) *
                           smoothstep(.0, 1.4, shoulder.y - p.z));
          p.xz = flex * (p.xz - shoulder) + shoulder;
          n.xz = flex * n.xz;
        }
      }
      float joint = (wing ? .1787 : motion.x) * 45.;
      int first = min(44, int(floor(joint)));
      float fraction = joint - float(first);
      mat4 bone = spine[first] * (1.-fraction) + spine[first+1] * fraction;
      p=(bone * vec4(p,1.)).xyz;
      n=normalize(mat3(bone) * n);
      vWorld = p;
      vNormal = n;
      vColor = surface.rgb * surface.rgb;
      occlusion = surface.a;
      exposure = mix(sunlight.xz, sunlight.yw, lightTurn);
      vec3 ray = p - eye;
      float depth = dot(ray, view);
      gl_Position = vec4(vec2(dot(ray, right), dot(ray, up)) * focal + offset * depth,
                         depth * 1.001 - 0.12006, depth);
    }
  `,rt=`#version 300 es
    precision highp float;
    precision highp int;
    in vec3 vWorld, vNormal, vColor;
    in float occlusion, silk, reach, nacre;
    in vec2 exposure;
    uniform vec3 eye, key, rim, sky, dawn, tint, shade, accent;
    uniform float aerial, veil, noon, night, colorDepth, time, flare, gild, cinnabar, peel, flame, flight;
    uniform int part;
    out vec4 pixel;

    float gleam(vec3 n, vec3 v, vec3 l, float power) {
      return pow(max(dot(n, normalize(v + l)), 0.0), power);
    }
    vec3 film(vec3 x) {
      return pow(clamp((x * (2.51*x+.03)) / (x * (2.43*x+.59)+.14), 0.0, 1.0),vec3(.45455));
    }

    void main() {
      if (nacre>.55 && peel>.985) discard;
      vec3 V = normalize(eye - vWorld);
      vec3 N = normalize(vNormal);
      if (dot(N,V) < 0.0) N = -N;
      float facing = max(dot(N,V), 0.0);
      float fresnel = pow(1.0 - facing, 3.4);
      float glow = pow(1.0 - facing, 1.9);
      float keyDot = dot(N, key);
      float diffuse = smoothstep(-.33, 1.14, keyDot);
      float rimDot = max(0.0, dot(N, rim));
      float access = clamp(occlusion * 1.08, .0, 1.);
      float cavity = .19 + .81 * pow(access, .68);
      float keyVisibility = .25 + .75 * smoothstep(.01, .79, exposure.x);
      float silhouette = .29 + .71 * smoothstep(.01, .78, exposure.y);
      if (part == 5 || part == 22) {
        keyVisibility = mix(keyVisibility, .76, .42);
        silhouette = mix(silhouette, .83, .42);
      }
      float bounce = .45 + .55 * N.z;
      float crystal = max(vColor.r - vColor.b, 0.0);
      float gold = smoothstep(.14,.42,crystal) * .56;
      if (part == 13) gold = .99;
      if (part == 14) gold = .7;
      if (part == 17 && vColor.r > .20 && vColor.r > vColor.b * 1.65) gold = .84;

      vec3 base = vColor;
      float highlight = smoothstep(.55, .97, vColor.r) * .64 + .36 * pow(max(keyDot,0.0),1.6);
      vec3 ceramic = mix(shade, tint, highlight);
      base = mix(base, base * ceramic, colorDepth * (1.0-gold));
      base = mix(base, vec3(.93,.47,.128) * (.58 + vColor.r * .5), gold);
      vec3 ambience = sky * (.21 + .47 * bounce) + dawn * (.012 + (.075+.077*night) * max(-N.z,.0));
      vec3 light = mix(vec3(1.095,.875,.691),vec3(.717,.764,1.06),night) * diffuse * keyVisibility;
      vec3 col = base * (ambience + light * (.54 + .46 * access)) * cavity;
      // Softboxes, the warm horizon strip and a pearly grazing reflection.
      vec3 refl = reflect(-V, N);
      float band = exp(-28.0 * abs(refl.z - .1 + .17*refl.x));
      float gloss = gleam(N,V,key,23.0) * .25 + gleam(N,V,key,145.0)*.63;
      float backGloss = gleam(N,V,rim,14.0) * .6 + gleam(N,V,rim,80.0) * 1.5;
      vec3 spec = mix(vec3(1.0,.911,.79),vec3(1.0,.56,.21),gold);
      col += spec * (gloss * (.41 + gold * 2.9) * keyVisibility + band * (.028 + gold * .93)) * cavity;
      col += (rimDot*rimDot * (.25 + glow * 1.52) + backGloss * (.34 + gold * 1.32)) * dawn * cavity * silhouette;
      col += mix(vec3(.53,.8,1.), accent,.35) * (fresnel*.19 + glow*.04) * cavity;
      if (part == 13 || part == 14) {
        float glint = .5 + .5 * cos(3.7 * vWorld.x + 2.4 * vWorld.z + time * .97);
        col += vec3(1.,.525,.156) * ( (.32+glint*.25)*glow + .055 ) * cavity;
        col += mix(vec3(.025,.024,.022),vec3(.61,.243,.067),smoothstep(-.15,.63,refl.z))*cavity;
      }
      if (part == 5 || part == 22) {
        col += dawn * (silk * .87 + .087 * reach * glow) * (.45 + .55 * silhouette);
      }
      if (part == 16) {
        vec3 iris=vColor*4.75;
        vec3 azure=iris*vec3(.32,1.15,1.61);
        vec3 cool=iris*.66+azure*1.35+accent*pow(max(iris.b-iris.r,0.),1.5)*.68;
        float tone=clamp(gild+cinnabar,0.,1.);
        float honey=cinnabar/max(tone,.001);
        float pigment=dot(iris,vec3(.07,.31,.62));
        float pupil=smoothstep(.037,.132,pigment);
        float edge=smoothstep(.09,.412,pigment);
        vec3 root=mix(vec3(.113,.018,.005),vec3(.246,.064,.009),honey);
        vec3 amber=mix(vec3(1.13,.248,.032),vec3(1.64,.817,.129),honey);
        vec3 glint=mix(vec3(1.43,.637,.129),vec3(1.79,1.237,.382),honey);
        vec3 warm=mix(root,amber,edge)+glint*smoothstep(.362,.65,pigment);
        warm=mix(vec3(.009,.003,.004),warm,pupil);
        warm+=vec3(1.,.927,.77)*max(0.,pigment-.83);
        col=mix(cool,warm,tone)*(.23+.77*access);
        col+=mix(vec3(.30,.75,1.),vec3(1.,.648,.22),tone)*(fresnel*.31+.012);
        col+=vec3(3.7)*gleam(N,V,key,190.);
      }
      float farFade = smoothstep(2.7, 12.0, length(eye - vWorld) - length(eye));
      col = mix(col, sky * .52 + vec3(.025,.028,.035), farFade * (.22 + .17 * noon));
      col += vec3(1.,.58,.197) * cavity * flare * (.27 + .59*glow + 1.8*backGloss);
      // The same moving horizon catches different facets as the animal flexes.
      float sweep = .5+.5*cos(1.25*vWorld.x + vWorld.z*.73 - time*1.85);
      if (part!=16) {
        vec3 prism=.55+.45*cos(vec3(-.59,1.37,3.41) + facing*6.8 + dot(N,rim)*2.1 + sweep*1.9);
        col += prism * (.014+.17*glow) * cavity * flight;
        col += vec3(1.,.72,.31) * .13 * sweep * sweep * cavity * glow;
        if (gild>0.) {
          float vein=smoothstep(.38,.95,glow + .27*sweep + .2*gold + .12*rimDot);
          vec3 sheen=vec3(1.76,.586,.064) * (vein*2.7 + .29*gold + .28*gloss + .14*sweep);
          float color=dot(col,vec3(.31,.576,.114));
          vec3 goldSkin=vec3(1.45,.66,.193) * color*.91 + vec3(.022,.019,.041) + sheen*cavity;
          goldSkin += vec3(1.94,.73,.14)*(flame*.65+.33)*fresnel;
          col=mix(col,goldSkin,gild*.88);
        }
      }
      col += nacre*vec3(4.5,2.37,.52)*peel;
      vec3 coated = film(col * (.777 - noon*.162 - night*.106));
      vec3 haze=mix(vec3(.773,.683,.576),vec3(.202,.302,.42),night);
      coated=mix(coated,haze,aerial*(.235+night*.051)+.33*veil);
      float fogAlpha=1.-smoothstep(.36,.94,veil);
      pixel=vec4(coated*fogAlpha,fogAlpha);
    }
  `,$=(o,t,s)=>o+(t-o)*s,b=(o,t,s)=>o.map((v,N)=>$(v,t[N],s)),tt=o=>Math.max(0,Math.min(1,o));function L(o,t,s){const v=tt((s-o)/(t-o));return v*v*(3-2*v)}const lt=[{tint:[1,1,1],shade:[1,1,1],accent:[.4,.82,1],amount:0,gold:0,red:0},{tint:[1.38,1.02,.47],shade:[.83,.326,.046],accent:[1,.79,.17],amount:.72,gold:1},{tint:[.74,1.23,1.11],shade:[.045,.39,.39],accent:[.21,1,.78],amount:1},{tint:[1.35,.615,.34],shade:[.66,.045,.073],accent:[1,.43,.15],amount:1,red:1},{tint:[.63,.75,1.2],shade:[.092,.108,.366],accent:[.67,.58,1],amount:1}];function H(o){const t=atob(o),s=new Uint8Array(t.length);for(let v=0;v<s.length;++v)s[v]=t.charCodeAt(v);return s}function st(o,t,s){const v=o.createShader(t);if(o.shaderSource(v,s),o.compileShader(v),!o.getShaderParameter(v,o.COMPILE_STATUS))throw new Error(o.getShaderInfoLog(v));return v}function P(o){const t=o.createProgram();if(o.attachShader(t,st(o,o.VERTEX_SHADER,x)),o.attachShader(t,st(o,o.FRAGMENT_SHADER,rt)),o.linkProgram(t),!o.getProgramParameter(t,o.LINK_STATUS))throw new Error(o.getProgramInfoLog(t));o.useProgram(t);const s={};for(let M=0;M<o.getProgramParameter(t,o.ACTIVE_UNIFORMS);++M){const Y=o.getActiveUniform(t,M);s[Y.name.replace("[0]","")]=o.getUniformLocation(t,Y.name)}function v(M){const Y=o.createVertexArray();o.bindVertexArray(Y);function J(a,d){o.bindBuffer(a,o.createBuffer()),o.bufferData(a,d,o.STATIC_DRAW)}const c=new Uint8Array(M.count*20),r=new Uint8Array(M.indices*2);MeshoptDecoder.decodeVertexBuffer(c,M.count,20,H(M.vertices)),MeshoptDecoder.decodeIndexBuffer(r,M.indices,2,H(M.faces)),J(o.ARRAY_BUFFER,c),J(o.ELEMENT_ARRAY_BUFFER,r);function i(a,d,u,p){o.enableVertexAttribArray(a),o.vertexAttribPointer(a,d,u,!0,20,p)}return i(0,3,o.UNSIGNED_SHORT,0),i(1,2,o.BYTE,6),i(2,4,o.UNSIGNED_BYTE,8),i(3,4,o.UNSIGNED_BYTE,12),i(4,4,o.UNSIGNED_BYTE,16),{vao:Y,id:M.id,indices:M.indices,min:M.min,extent:M.extent}}const N=window.yinglongParts.map(v),et=window.makeLakeAndScale(o,st,H);o.enable(o.DEPTH_TEST),o.depthFunc(o.LEQUAL),o.clearColor(0,0,0,0);const A={...lt[0]};return function(Y){const{progress:J,time:c,phase:r,pointerX:i,pointerY:a,noon:d,night:u,paletteIndex:p,dt:E,still:e}=Y,l=Y.view;o.useProgram(t);const h=lt[p],m=e?1:1-Math.exp(-E*4.6);for(const f of["tint","shade","accent"])A[f]=b(A[f],h[f],m);A.amount=$(A.amount,h.amount,m),A.gold=$(A.gold,h.gold||0,m);const S=b(b([.22,.345,.527],[.261,.338,.452],d),[.115,.214,.373],u),z=b(b([1.96,1.185,.614],[2.61,1.61,.81],d),[1.91,1.05,.58],u),D=Math.atan2(l.eye[1],l.eye[0]),U=[Math.cos(D-.85)*.71,Math.sin(D-.85)*.71,.704];o.uniform1f(s.lightTurn,tt((D+.25)/1.48));const w=[Math.cos(D-2.38)*.883,Math.sin(D-2.38)*.883,.469];if(o.viewport(0,0,o.drawingBufferWidth,o.drawingBufferHeight),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT),!Y.visible){et(Y);return}for(const[f,y]of Object.entries(l))y.length===2?o.uniform2fv(s[f],y):o.uniform3fv(s[f],y);o.uniform3fv(s.sky,S),o.uniform3fv(s.dawn,z),o.uniform3fv(s.key,U),o.uniform3fv(s.rim,w),o.uniform3fv(s.tint,A.tint),o.uniform3fv(s.shade,A.shade),o.uniform3fv(s.accent,A.accent),o.uniform1f(s.colorDepth,A.amount),o.uniform1f(s.aerial,Y.distance),o.uniform1f(s.veil,Y.disappear),o.uniform1f(s.noon,d),o.uniform1f(s.night,u),o.uniform1f(s.flare,Y.flare||0),o.uniform1f(s.time,c),o.uniform1f(s.wingStrength,Y.power),o.uniform1f(s.tilt,Y.tilt),A.red=$(A.red,h.red||0,m),o.uniform1f(s.gild,A.gold),o.uniform1f(s.cinnabar,A.red),o.uniform1f(s.flame,.5+.5*Math.sin(Y.time*2.41)),o.uniform1f(s.peel,L(3.09,3.42,J)*(1-L(3.8,4.05,J))),o.uniform1f(s.flight,L(.28,.96,J)*(1-L(3.15,3.4,J))),o.uniform2f(s.look,-.058*i,-.036*a),o.uniformMatrix4fv(s.joints,!1,Y.joints),o.uniformMatrix4fv(s.spine,!1,Y.bones),o.uniform1f(s.mirror,1);for(const f of N)o.bindVertexArray(f.vao),o.uniform1i(s.part,f.id),o.uniform3fv(s.boundsMin,f.min),o.uniform3fv(s.boundsSize,f.extent),o.drawElements(o.TRIANGLES,f.indices,o.UNSIGNED_SHORT,0),(f.id===5||f.id===22)&&(o.uniform1f(s.mirror,-1),o.drawElements(o.TRIANGLES,f.indices,o.UNSIGNED_SHORT,0),o.uniform1f(s.mirror,1));o.bindVertexArray(null),et(Y)}}window.createYinglong=async function(o){const t=o.getContext("webgl2",{alpha:!0,antialias:!0,depth:!0,stencil:!1,powerPreference:"high-performance",premultipliedAlpha:!0});return!t||!window.MeshoptDecoder?.supported||!window.yinglongParts?null:(await MeshoptDecoder.ready,P(t))}})(),(()=>{"use strict";window.makeCanvasDrop=()=>{const x=A=>Math.max(0,Math.min(1,A)),rt=(A,M,Y)=>{const J=x((Y-A)/(M-A));return J*J*(3-2*J)},$=document.getElementById("lake"),b=128,tt=b*2+4,L=Math.ceil(b*2.72),lt=document.createElement("canvas");lt.width=tt,lt.height=L;const H=lt.getContext("2d"),st=H.createImageData(tt,L),P=tt*L,o=new Float32Array(P*9),t=A=>{const M=rt(-.23,1.65,A),Y=(A+.03)/(1+.65*M);return(1-Y*Y)*(1-.7195*M)**2};for(let A=0;A<L;A++){const M=1.67-(A+.5)/b,Y=(t(M+.002)-t(M-.002))*125,J=t(M);for(let c=0;c<tt;c++){const r=(c+.5-tt*.5)/b,i=J-r*r;if(i<-.015)continue;const a=Math.sqrt(Math.max(0,i)),d=1/Math.max(.001,Math.hypot(r,Y,a)),u=r*d,p=-Y*d,E=a*d,e=(.75*E-Math.sqrt(.4375+.5625*E*E))*(.5+1.29*a),l=A*tt+c,h=l*9;o[h]=.472+u*e-.1*r,o[h+1]=.368-p*e+.1*M,o[h+2]=u,o[h+3]=p,o[h+4]=E;const m=(1-x(a))**5*.45+x(1-Math.abs(E-.21))**12*x(-u+.31*p)*.51,S=Math.exp(-Math.abs(.24*u+.84*p-.574)*27)*x(-2.7*u);o[h+5]=m+.34*S+.16*(1-x(E))**3,o[h+6]=x(1-Math.abs(E-.31))**19*x(-p*1.53)*.5,o[h+7]=x((i+.011)/.022),o[h+8]=rt(.25,1.55,M),st.data[l*4+3]=255*o[h+7]}}const s=document.createElement("canvas");s.width=800,s.height=400;const v=s.getContext("2d",{willReadFrequently:!0});let N,et=-1;return(A,M,Y,J,c,r)=>{!N&&$.complete&&$.naturalWidth&&(v.drawImage($,0,0,800,400),N=v.getImageData(0,0,800,400).data,et=-1);const i=A.time;if(i-et>.064||A.still){const d=-.71+.22*Math.sin(.7*i),u=1/Math.hypot(d,.65,1.1),p=A.pointerX*.048+.023*Math.sin(i*.51),E=A.pointerY*.044+.026*Math.cos(i*.84);for(let e=0;e<P;e++){const l=e*9;if(o[l+7]===0)continue;const h=Math.floor(799*x(o[l]+p)),S=4*(800*Math.floor(399*x(o[l+1]+E))+h),z=o[l+2],D=o[l+3],U=o[l+4],w=(z*d+D*.65+U*1.1)*u,f=w>.79?w**177*1.64+w**16*.19:0,y=o[l+5]+f,K=o[l+6],Q=o[l+8]*.47,ot=N?N[S]:72,pt=N?N[S+1]:112,ut=N?N[S+2]:135;st.data[e*4]=ot*(.91-Q)+Q*108+181*y+240*K,st.data[e*4+1]=pt*(1.04-Q)+Q*145+223*y+183*K,st.data[e*4+2]=ut*(1.15-Q)+Q*169+255*y+123*K}H.putImageData(st,0,0),et=i}const a=1-.204*rt(6.09,6.96,A.progress)+.028*Math.cos(3.28*i);M.globalAlpha=r,M.drawImage(lt,Y-tt*.5*c/b,J-1.67*c*a,tt*c/b,L*c*a/b)}}})(),(()=>{"use strict";const{sin:x,cos:rt,PI:$,abs:b,sqrt:tt,max:L,min:lt,floor:H,exp:st,hypot:P}=Math,o=$*2,t=c=>L(0,lt(1,c)),s=(c,r,i)=>c+(r-c)*i,v=(c,r,i)=>{const a=t((i-c)/(r-c));return a*a*(3-2*a)},N=c=>c-H(c),et=(c,r,i)=>v(r,r+.41,c)*(1-v(i-.41,i,c));let A=193145;function M(){return A=Math.imul(1664525,A)+1013904223>>>0,A/4294967296}function Y(){const c=document.createElement("canvas"),r=c.width=512,i=c.height=236,a=c.getContext("2d"),d=a.createImageData(r,i),u=d.data,p=Float32Array.from({length:65536},M);function E(l,h){const m=H(l),S=H(h),z=m+S*256,D=v(0,1,l-m),U=v(0,1,h-S);return s(s(p[z&65535],p[z+1&65535],D),s(p[z+256&65535],p[z+257&65535],D),U)}function e(l,h){let m=0,S=.55;for(let z=0;z<7;z++){m+=S*E(l,h);const D=1.91*l-h*.77+14.9;h=.76*l+1.89*h+29.1,l=D,S*=.515}return m}for(let l=0;l<i;l++)for(let h=0;h<r;h++){const m=h/r,S=l/i,z=e(m*3,S*2),D=e(5*m+3*z,3*S+1.7*z),U=st(-9*(m-.5)**2-7*(S-.51)**2)*x($*m)*x($*S),w=4*(l*r+h);u[w]=u[w+1]=u[w+2]=255,u[w+3]=255*U*t(2.5*D*D-.1)}return a.putImageData(d,0,0),l=>{const h=document.createElement("canvas");h.width=r,h.height=i;const m=h.getContext("2d");return m.drawImage(c,0,0),m.globalCompositeOperation="source-in",m.fillStyle=l,m.fillRect(0,0,r,i),h}}window.makeWeather=({far:c,near:r,halo:i,glow:a,star:d,whiteGlow:u,goldGlow:p})=>{const E=i("146,211,255"),e=i("55,255,222"),l=i("168,117,255"),h=[],m=[],S=Array.from({length:1100},()=>[M(),M(),M()**2,M()*o]),z=Array.from({length:980},()=>[M(),M(),M()**3,M()*o]),D=Array.from({length:124},()=>[M(),M(),M(),M()]);let U=1,w=1,f=0,y=0,K=1,Q=-1,ot=null,pt=null;function ut(){if(h.length)return;const k=Y();for(const W of["#ecf0f0","#acccdb","#4b738a","#7bb8b5","#ebcca0"])h.push(k(W))}"requestIdleCallback"in window&&requestIdleCallback(ut,{timeout:2400});function ft(k,W,nt,Z,B,G,R,C){C<.004||(k.save(),k.translate(nt,Z),k.rotate(R),k.globalAlpha=t(C),k.drawImage(h[W],-B*.5,-G*.5,B,G),k.restore())}const At=[[884,617],[940,605],[1024,612],[1134,638],[1173,643],[1194,645],[1232,633],[1314,653],[1534,591],[1571,598],[1453,588],[1372,567],[1261,540],[1396,545],[1134,575],[997,576],[550,487],[848,504],[481,501],[330,510],[778,500],[886,496],[1174,434],[1535,441],[1496,410],[1359,452],[1582,450],[1752,515],[1671,508],[730,463],[591,440],[682,452],[287,482]],yt=[[416,1098],[442,1099],[470,1109],[506,1082],[561,1120],[578,1124],[615,1087],[742,1092],[767,1086],[730,1041],[849,1030],[313,951],[347,956],[423,995],[154,1001],[184,990],[718,953],[767,953],[853,947],[574,927],[488,1069],[435,1088],[607,1086],[542,1071],[310,927],[294,931]],Pt=Array.from({length:48},()=>[M(),M(),M(),M()*o]);function St(k){const W=et(y,.17,3.9),nt=v(8.15,9.18,y),Z=1-v(3.21,3.91,y)+nt,B=k.distance*(1-nt);if(Z<=0)return;const G=k.pointerX;c.save(),r.save();const R=(y<7?y:y-8)*.23;for(let q=0;q<10;q++){const[I,j,g,O]=z[q+22],it=N(I-f*(.011+.009*j)-R*.24-G*g*.018),at=U*(it*2-.5),ht=(.65+j*.32-.11*W-.31*nt+.031*rt(O+f*.21))*w,ct=w*(1.15+.61*j);ft(c,B>.66?4:1,at,ht,ct,ct*(.145+.21*g),x(O)*.114,Z*(.13+.096*g)*(1-B*.4))}for(let q=0;q<5;q++){const[I,j,g,O]=z[q+43],it=U*(1.6-2.2*N(I+f*(.026+.015*g)+R*.93+G*.028)),at=(.79+.16*rt(O+f*.32)-.23*W-.22*nt)*w,ht=w*(1.24+.73*j);ft(r,B>.66?4:0,it,at,ht,ht*(.16+.15*g),.09*rt(O),Z*(.114+.145*g))}k.disappear>.03&&ft(r,2,U*.4,w*.22,U*1.1,w*.54,.05,k.disappear*.55);const C=et(y,.89,1.88)+et(y,2.14,2.95)+et(y,3.18,3.96);C>.002&&(ft(r,1,U*(.55-.38*x(y*5)),w*.5,U*2.2,w*1.4,-.22,C*.43),ft(r,0,U*(.44+.34*x(y*5)),w*.42,U*2.5,w*.86,.18,C*.36)),c.globalCompositeOperation=r.globalCompositeOperation="lighter";const F=k.tall?48:98;for(let q=0;q<F;q++){const[I,j,g,O]=z[q+145],it=N(I-.011*f*(1+g*3)-.032*G*g-W*.068)*U,at=(.04+.96*N(j-.009*f-.08*W+.044*x(O+f*.36)))*w,ht=(.45+.86*g)*K,ct=q%7?c:r;ct.globalAlpha=Z*(.2+.63*(.5+.5*x(f*(2-g)+O))**2),ct.fillStyle=q%3?"#ffdc9e":"#eefafe",g>.48&&a(ct,q%3?p:E,it,at,12*ht),ct.fillRect(it,at,ht,ht)}if(k.village>.05){const q=k.tall?922:1816,I=k.tall?1705:866,j=L(U/q,w/I),g=(U-q*j)*(k.tall?.5:.51),O=(w-I*j)*(k.tall?.53:.63);(k.tall?yt:At).forEach(([it,at],ht)=>{const ct=it*j+g,xt=at*j+O;if(ct<0||ct>U)return;const gt=.54+.25*rt(f*.71+ht*12)+.12*x(f*2+ht*16);c.globalAlpha=gt*k.village,a(c,p,ct,xt,j*(ht>15?13:26)),c.fillStyle="#ffd599",c.fillRect(ct,xt,1.3*j,1.9*j)})}c.restore(),r.restore()}function Ft(k){const W=k.orbit;if(W<.002)return;c.save(),c.globalCompositeOperation="lighter";const nt=w*(y-3.51);for(let Z=0;Z<390;Z++){const[B,G,R,C]=z[Z],F=U*N(B-.02*x(y*1.5+R)-R*k.pointerX*.025),q=N(G-(.05+.12*R)*nt/w-.0018*R*f)*w,I=W*(.34+.38*(.5+.5*x(.75*f+C*22)))*(1-.64*R),j=(.48+1.3*R)*K;c.globalAlpha=I,R>.61&&a(c,Z%4?E:u,F,q,j*7),c.fillStyle=Z%4?"#c9e2ea":"#ffe2a4",R>.91?d(c,F,q,j*1.6):c.fillRect(F,q,j,j)}c.restore();for(let Z=0;Z<7;Z++){const[B,G,R,C]=z[Z+7],F=w*(1.1+.83*G),q=(B+.16*x(f*.12+C))*U,I=(N(G*2-y*.28+f*.004)*1.57-.25)*w;ft(c,Z%3?2:3,q,I,F,F*.34,.33*rt(C),W*(.24+.11*R))}}function Ut(k){const W=k.jewel;if(!W){m.length=0;return}const{size:nt,alpha:Z,turn:B,lean:G}=W,R=U*W.x,C=w*W.y,F=w*nt,q=et(y,4.91,5.96),I=et(y,4.35,5.75),j=q>.5?p:I>.53?e:E,g=.76+.17*rt(2.8*f+G*3);c.save(),r.save(),c.globalCompositeOperation=r.globalCompositeOperation="lighter";const O=et(y,3.19,3.92);c.globalAlpha=Z*.29*g,a(c,j,R,C,F*4.28),c.globalAlpha=Z*.19,a(c,q>.45?u:l,R,C,F*2.93),O>.002&&(r.globalAlpha=O*.51,a(r,p,R,C,w*.24),r.globalAlpha=O*.29,a(r,u,R,C,w*.118));const it=Z*v(3.28,3.87,y)*(1-v(5.24,5.89,y));if(it>.003){if(!k.still)for(m.unshift([R,C,f,nt]);m.length>145||m.length&&f-m.at(-1)[2]>1.84;)m.pop();const xt=lt(1,(f-(m.at(-1)?.[2]??f))/1.54),gt=q>.62?"255,190,92":I>.48?"116,255,242":"168,215,255";for(let vt=0;vt<8;vt++){const Mt=(vt-3.5)*.021,wt=c.createLinearGradient(R,C,R,C-.67*w);wt.addColorStop(0,"rgba("+gt+",.34)"),wt.addColorStop(.19,"rgba("+gt+",.68)"),wt.addColorStop(.69,"rgba("+gt+",.19)"),wt.addColorStop(1,"rgba("+gt+",0)"),c.strokeStyle=wt,c.lineWidth=K*[.5,.8,1.4,4.5,15,1.5,.8,.4][vt],c.globalAlpha=it*[.19,.23,.2,.044,.019,.21,.29,.13][vt],c.beginPath(),c.moveTo(R,C);for(let kt=1;kt<47;kt++){const Tt=kt/46,zt=m[Math.min(m.length-1,H(m.length*Tt))],Rt=s(R,zt?.[0]??R,xt*.91),Ct=s(C,zt?.[1]??C,xt*.69),Et=Rt+w*(Mt*(Tt+.31)+(.058+.096*Tt)*x(6.2*Tt+1.32*f+Mt*8+2*y)*tt(Tt)),Xt=Ct-w*(.694*Tt+Mt*x(Tt*4+f));c.lineTo(Et,Xt)}c.stroke()}for(let vt=0;vt<88;vt++){const[Mt,wt,kt,Tt]=z[vt],zt=N(wt+f*(.23+.21*Mt)+.78*y),Rt=m[lt(m.length-1,H(m.length*zt))],Ct=s(R,Rt?.[0]??R,xt*.88)+w*(x(6.1*zt+1.3*f+2*y)*.11*tt(zt)+(Mt-.5)*(.11+.31*zt+.13*kt)),Et=s(C,Rt?.[1]??C,xt*.68)-w*zt*.64,Xt=K*(.6+2.3*kt)*(.91+.3*x(f*4+Tt)),qt=vt%5===0?r:c;qt.fillStyle=vt%3?"#c0f6ff":"#ffd787",qt.globalAlpha=it*x($*zt)**.68*(1-zt)*.95,a(qt,vt%3?j:p,Ct,Et,Xt*9),kt>.43?d(qt,Ct,Et,Xt):qt.fillRect(Ct,Et,Xt,Xt)}}const at=.19+.81*(.5+.5*x(f*2.37+B*2))**5,ht=R+.128*F*rt(B)-.188*F*x(W.flutter),ct=C-F*.15;r.globalAlpha=it*.23*at,a(r,u,ht,ct,F*.72),r.fillStyle="#fff6ce",d(r,ht,ct,F*.012),c.restore(),r.restore(),!k.webgl&&W.scaleAlpha>.001&&(ot||(ot=J()),ot(k,r,R,C,F))}function _t(k){const W=k.jewel;if(!W||y<4.45)return;const nt=U*W.x,Z=w*W.y,B=w*W.radius,G=v(4.45,5.12,y)*(1-v(5.46,5.94,y)),R=v(5.24,5.75,y)*(1-v(6.73,6.97,y));function C(F,q,I,j){if(j<.007||I<=0)return;const g=r;g.save(),g.translate(F,q),g.scale(I,I),g.beginPath(),g.moveTo(0,-1.53),g.bezierCurveTo(.143,-1.18,.954,-.48,.954,.1),g.bezierCurveTo(.954,1.35,-.954,1.35,-.954,.1),g.bezierCurveTo(-.954,-.48,-.143,-1.18,0,-1.53),g.closePath(),g.clip(),g.globalAlpha=j;const O=g.createRadialGradient(-.06,-.12,.04,.02,.14,1.13);O.addColorStop(0,"#b4dce91d"),O.addColorStop(.55,"#2767872d"),O.addColorStop(.78,"#031328b7"),O.addColorStop(.9,"#aff4ffdc"),O.addColorStop(1,"#ebfbff61"),g.fillStyle=O,g.fillRect(-1,-1.6,2,3),g.fillStyle="#e0faffed",g.beginPath(),g.ellipse(-.38,-.56,.08,.24,.48,0,o),g.fill(),g.fillStyle="#ffe3a7c4",g.beginPath(),g.ellipse(.41,.71,.065,.21,-.88,0,o),g.fill(),g.restore()}if(r.save(),R>.002)for(let F=0;F<17;F++){const[q,I,j,g]=Pt[F],O=N(I+.17*f+.42*y),it=nt+B*((q-.5)*1.86+.12*x(f*1.73+g)),at=Z-(1.64+O*3.15)*B,ht=B*(.018+.083*j*j);C(it,at,ht,R*x($*O)*.92)}if(G>.002)for(let F=0;F<48;F++){const[q,I,j,g]=Pt[F],O=N(I+.073*f+.77*y),it=nt+x(g+f*.57)*B*(1-O)*3.04,at=Z+rt(g+f*.57)*B*(1-O)*2.84;C(it,at,K*(1.43+6*j*j),G*x($*O)**.57)}!k.webgl&&W.dropAlpha>.001&&(r.beginPath(),r.rect(0,0,U,k.surface*w),r.clip(),pt||(pt=window.makeCanvasDrop()),pt(k,r,nt,Z,B,W.dropAlpha)),r.restore()}function mt(k){const W=k.ripple;if(k.lake<.002||!W)return;const nt=f-W.born,Z=W.x*U,B=W.y*w;if(nt>4.2)return;const G=k.lake*(1-v(1.65,3.82,nt));r.save(),r.globalCompositeOperation="lighter",r.save(),r.translate(Z,B),r.scale(1,.214),r.globalAlpha=G*.21*st(-nt*2.3),a(r,u,0,0,w*.55);for(let R=0;R<(k.webgl?0:3);R++){const C=nt-R*.189;if(C<=0||C>3.49)continue;const F=w*(.32*C**.735);r.globalAlpha=G*st(-C*1.67)*(.31+.16*rt(C*17)),r.strokeStyle=R%2?"#a7cada":"#e2f7ff",r.lineWidth=(1.45+1.65*st(-C*1.7))*K,r.beginPath(),r.arc(0,0,F,0,o),r.stroke()}if(r.restore(),nt<1.02)for(let R=0;R<D.length;R++){const[C,F,q,I]=D[R],j=nt-.078*q;if(j<=0)continue;const g=w*(.152+.48*F),O=j*(g-w*j);if(O<0)continue;const it=(C-.5)*j*w*(.19+I*.52),at=K*(.46+1.83*F*I),ht=Z+it,ct=B-O+I*.095*it;r.globalAlpha=G*(.26+.55*I)*t(O/(w*.026)),r.fillStyle=R%6?"#c7eeff":"#fff6da",r.beginPath(),r.ellipse(ht,ct,at*.47,at,.8*(C-.5),0,o),r.fill(),a(r,R%6?E:u,ht,ct,at*5)}r.restore()}function dt(k){const W=k.rain;if(W<.008)return;const nt=.151+.054*x(.87*f)+.094*k.pointerX,Z=Math.ceil(lt(k.tall?530:1070,U*w/1170+221)*(.18+.82*W));r.save(),c.save();const B=nt*w/U;for(let G=0;G<Z;G++){const[R,C,F,q]=S[G],I=.28+.72*F,j=C+f*(.73+1.14*I),g=N(j),O=U*(N(R+H(j)*.391+f*.005)-.019-(g-.6)*B),it=w*(g*1.14-.07),at=F>.61?r:c,ht=(.006+.031*I*I)*w;if(at.strokeStyle=G%3?"#e0f5ff":"#adcbdb",at.lineWidth=(.36+1.08*F*F)*K,at.globalAlpha=W*(.148+.237*F)*(.82+.18*x(5*f+q)),at.beginPath(),at.moveTo(O+ht*nt,it-ht),at.lineTo(O,it),at.stroke(),k.lake>.003&&G<148){const ct=N(C+f*(1.51+F)),xt=N(q*2),gt=(.13+ct)*(2.5+xt*14)*K;r.strokeStyle="#ccefff",r.lineWidth=(.53+.57*F)*K,r.globalAlpha=k.lake*W*.59*(1-ct)**1.65,r.beginPath(),r.ellipse(R*U,(.52+.475*xt)*w,gt,gt*(.12+.15*xt),0,0,o),r.stroke()}}c.restore(),r.restore();for(let G=0;G<5;G++){const[R,C,F,q]=Pt[G+14],I=U*(1.46-2*N(R+f*.043));ft(r,1,I,w*(.57+.18*C),U*1.26,w*(.43+.45*F),.13*x(q),W*.17)}}return k=>{(U!==k.width||w!==k.height||b(Q-k.progress)>.175)&&(m.length=0),U=k.width,w=k.height,Q=y=k.progress,f=k.time,K=lt(1.7,L(.71,w/813)),h.length||ut(),St(k),Ft(k),Ut(k),_t(k),mt(k),dt(k)}};function J(){const c=f=>Uint8Array.from(atob(f),y=>y.charCodeAt(0)).buffer,r=window.anatomy.scale,i=new Uint16Array(c(r.indices)),a=new Uint16Array(c(r.uv)),d=800,u=d/65535;let p=null;function E(){const f=document.createElement("canvas");f.width=f.height=d;const y=f.getContext("2d",{willReadFrequently:!0});y.imageSmoothingQuality="high",y.drawImage(window.scaleSurface,0,0,d,d),p=y.getImageData(0,0,d,d).data;const K=document.createElement("canvas");K.width=K.height=d/4;const Q=K.getContext("2d");Q.imageSmoothingQuality="high",Q.drawImage(f,0,0,K.width,K.height),y.drawImage(K,0,0,d,d);const ot=y.getImageData(0,0,d,d).data;for(let pt=0;pt<p.length;pt++)p[pt]+=.67*(p[pt]-ot[pt])}window.scaleSurface.complete&&window.scaleSurface.naturalWidth?E():window.scaleSurface.addEventListener("load",E,{once:!0});const e=new Int16Array(c(r.mesh)),l=new Float32Array(e.length),h=document.createElement("canvas"),m=h.width=h.height=L(512,lt(752,Math.ceil(innerHeight*.92))),S=h.getContext("2d"),z=S.createImageData(m,m),D=new Float32Array(m*m);let U=-1,w=-1;return(f,y,K,Q,ot)=>{const{turn:pt,lean:ut,flutter:ft,scaleAlpha:At}=f.jewel;if(f.time-U>1/25||b(f.progress-w)>.012||f.still){U=f.time,w=f.progress;const Pt=rt(pt),St=x(pt),Ft=rt(ut),Ut=x(ut),_t=rt(ft),mt=x(ft),dt=v(5.33,6.96,f.progress),k=[1+dt*.17,1-.101*dt,1-.296*dt],W=[.29+.71*dt,.54+.21*dt,.94-.56*dt],nt=[1,.775,.415],Z=z.data;Z.fill(0),D.fill(-2);for(let B=0;B<e.length;B+=6)for(let G=0;G<6;G+=3){const R=e[B+G]/32767,C=e[B+G+1]/32767,F=e[B+G+2]/32767,q=Pt*R-St*F,I=St*R+Pt*F,j=Ft*C-Ut*I,g=Ut*C+Ft*I,O=q*_t-j*mt,it=j*_t+q*mt;if(G){const at=1/L(1e-4,P(O,it,g)),ht=b(g)*at,ct=(1-ht)**2,xt=L(0,(-.35*O+.48*it+.8*g)*at*Math.sign(g)),gt=9*e[B]/32767+5*e[B+1]/32767+4*O+3*it+f.time*.8,vt=(.61+.39*rt(gt))**10;l[B+3]=.79+.23*xt,l[B+4]=ct*35+12*vt,l[B+5]=20*L(0,(-.18*O+.25*it+.95*g)*at*Math.sign(g))**96}else{const at=.738*m/(1-.19*g);l[B]=m*.5+O*at,l[B+1]=m*.5-it*at,l[B+2]=g}}for(let B=0;B<i.length;B+=3){const G=i[B]*6,R=i[B+1]*6,C=i[B+2]*6,F=l[G],q=l[G+1],I=l[R],j=l[R+1],g=l[C],O=l[C+1],it=(j-O)*(F-g)+(g-I)*(q-O);if(b(it)<1e-4)continue;const at=L(0,H(lt(F,I,g))),ht=lt(m-1,Math.ceil(L(F,I,g))),ct=L(0,H(lt(q,j,O))),xt=lt(m-1,Math.ceil(L(q,j,O)));for(let gt=ct;gt<=xt;gt++)for(let vt=at;vt<=ht;vt++){const Mt=((j-O)*(vt-g)+(g-I)*(gt-O))/it;if(Mt<0)continue;const wt=((O-q)*(vt-g)+(F-g)*(gt-O))/it;if(wt<0||Mt+wt>1)continue;const kt=1-Mt-wt,Tt=gt*m+vt,zt=Mt*l[G+2]+wt*l[R+2]+kt*l[C+2];if(D[Tt]>=zt)continue;D[Tt]=zt;const Rt=G/2,Ct=R/2,Et=C/2,Xt=lt(d-1.001,L(0,(Mt*a[Rt]+wt*a[Ct]+kt*a[Et])*u-.5)),qt=lt(d-1.001,L(0,(Mt*a[Rt+1]+wt*a[Ct+1]+kt*a[Et+1])*u-.5)),Vt=H(Xt),te=H(qt),ee=Xt-Vt,It=qt-te,Gt=4*(Vt+d*te),Kt=Gt+4*d,Jt=(Mt*a[Rt+2]+wt*a[Ct+2]+kt*a[Et+2])/65535,se=v(.946,.993,Jt),Ht=1-v(.006,.014,b(Jt-.986)),Yt=se*(29+13*rt(14*zt+2*f.time)),V=4*Tt,oe=Mt*l[G+3]+wt*l[R+3]+kt*l[C+3],Bt=Mt*l[G+4]+wt*l[R+4]+kt*l[C+4],ne=Mt*l[G+5]+wt*l[R+5]+kt*l[C+5];for(let Dt=0;Dt<3;Dt++){const $t=(p?s(s(p[Gt+Dt],p[Gt+Dt+4],ee),s(p[Kt+Dt],p[Kt+Dt+4],ee),It):[83,169,217][Dt])*oe*k[Dt]+ne+Bt*W[Dt]+Yt*nt[Dt];Z[V+Dt]=s($t,255*nt[Dt],Ht*.84)}Z[4*Tt+3]=255}}S.putImageData(z,0,0)}const yt=ot/.738;y.save(),y.globalAlpha=At,y.imageSmoothingQuality="high",y.drawImage(h,K-yt/2,Q-yt/2,yt,yt),f.lake>.6&&(y.globalAlpha=At*f.lake*.34,y.translate(K,2*f.surface*f.height-Q),y.scale(1,-.74),y.drawImage(h,-yt/2,-yt/2,yt,yt)),y.restore()}}})(),(()=>{"use strict";const x=Math.PI*2,rt=P=>Math.max(0,Math.min(1,P)),$=(P,o,t)=>P+(o-P)*t;function b(P){const o=P.getContext("2d");o.scale(P.width/100,P.height/100),o.fillStyle="#ffe9bd",o.strokeStyle="#ffe9bd",o.lineWidth=2.35,o.beginPath(),o.arc(50,50,39.5,.95*Math.PI,2.05*Math.PI),o.stroke(),o.beginPath(),o.arc(50,50,39.5,.25*Math.PI,.75*Math.PI),o.stroke();for(let t of[-1,1]){o.save(),o.translate(50,0),o.scale(t,1);const s=["M0 78 C1 53 10 44 22 40 C34 36 43 30 49 22 C48 36 38 42 25 46 C12 50 7 58 0 78","M6 76 C14 55 20 52 34 47 C27 56 15 58 6 76","M9 77 C15 61 29 57 42 49 C37 65 23 60 9 77","M12 78 Q25 67 35 65 Q30 73 12 78","M0 54 Q-1 43 13 28 Q5 48 0 54"];for(const v of s)o.fill(new Path2D(v));o.restore()}o.fill(new Path2D("M50 14 Q60 27 50 34 Q40 27 50 14 Z M50 78 L52 84 L50 94 L48 84 Z")),document.querySelector("link[rel=icon]").href=P.toDataURL("image/png")}function tt(P){const o=document.createElement("canvas");o.width=o.height=96;const t=o.getContext("2d"),s=t.createRadialGradient(48,48,0,48,48,48);return s.addColorStop(0,"rgba("+P+",.98)"),s.addColorStop(.055,"rgba("+P+",.79)"),s.addColorStop(.17,"rgba("+P+",.25)"),s.addColorStop(.4,"rgba("+P+",.07)"),s.addColorStop(1,"rgba("+P+",0)"),t.fillStyle=s,t.fillRect(0,0,96,96),o}const L=tt("255,177,76"),lt=tt("255,242,202");function H(P,o,t,s,v){P.drawImage(o,t-v*.5,s-v*.5,v,v)}function st(P,o,t,s){P.beginPath(),P.moveTo(o-s,t),P.quadraticCurveTo(o,t-s*.04,o,t-s*1.4),P.quadraticCurveTo(o+s*.02,t,o+s,t),P.quadraticCurveTo(o,t+s*.04,o,t+s*1.4),P.quadraticCurveTo(o-s*.02,t,o-s,t),P.fill()}window.createSky=()=>{b(document.querySelector(".brand-mark"));const P=document.getElementById("lights").getContext("2d"),o=document.getElementById("sparks").getContext("2d"),t=window.makeWeather({far:P,near:o,halo:tt,glow:H,star:st,whiteGlow:lt,goldGlow:L}),s=tt("185,229,247");let v=1,N=1,et=0;const A=[],M=(c,r,i,a,d,u,p)=>A.push({x:c,y:r,dx:i,dy:a,born:et,ttl:d,size:u,c:p});let Y=-1,J=-1;return{resize(c,r){if(c===v&&r===N)return;v=c,N=r;const i=Math.min(devicePixelRatio,1.6,Math.sqrt(24e5/(c*r)));for(const a of[P,o])a.canvas.width=Math.max(1,Math.round(c*i)),a.canvas.height=Math.max(1,Math.round(r*i)),a.setTransform(i,0,0,i,0,0);A.length=0},move(c,r){Math.hypot(Y-c,J-r)<10||A.length>38||(M(c,r,-5+Math.random()*10,14+Math.random()*12,.32+Math.random()*.45,.43+Math.random()*.81,Math.random()<.3?L:s),Y=c,J=r)},burst(c,r){for(let i=0;i<16;i++){const a=Math.random()*x,d=15+Math.random()*54;M(c*v,r*N,Math.cos(a)*d,Math.sin(a)*d-17,.42+Math.random()*.92,Math.random()*1.42+.7,i%3===0?s:L)}A.length>128&&A.splice(0,A.length-128)},fireflies(c,r){for(let i=0;i<21;i++){const a=Math.random()*x;A.push({born:et,x:c*v+Math.cos(a)*9,y:r*N+Math.sin(a)*6,dx:Math.cos(a)*(11+Math.random()*23),dy:-14-Math.random()*28,ttl:2.81+Math.random()*2.1,size:1.32+Math.random()*1.46,c:L,seed:a})}A.length>200&&A.splice(0,A.length-200)},paint(c){et=c.time;for(const r of[P,o])r.clearRect(0,0,v,N);t(c),o.save(),o.globalCompositeOperation="lighter";for(let r=A.length-1;r>=0;--r){const i=A[r],a=et-i.born,d=a/i.ttl;if(d>=1||c.still){A.splice(r,1);continue}if(i.seed!==void 0){if(c.progress<9.45){A.splice(r,1);continue}const E=i.x+i.dx*a+16*Math.sin(a*1.85+i.seed),e=i.y+i.dy*a+Math.sin(i.seed+a*2)*12,l=(.23+.77*(.5+.5*Math.sin(4.9*a+i.seed))**2)*Math.sin(Math.PI*d)**.41;o.globalAlpha=l,H(o,L,E,e,i.size*18),o.beginPath(),o.arc(E,e,i.size*.63,0,x),o.fillStyle="#fff49a",o.fill();continue}const u=i.x+i.dx*a,p=i.y+i.dy*a+a*a*18;o.globalAlpha=.8*(1-d),H(o,i.c,u,p,i.size*13),o.fillStyle="#edf7ff",o.fillRect(u,p,i.size,i.size)}o.restore()}}}})(),(()=>{"use strict";const x=n=>document.querySelector(n),rt=n=>[...document.querySelectorAll(n)],$=(n,T=1)=>Math.max(0,Math.min(T,n)),b=(n,T,X)=>{const _=$((X-n)/(T-n));return _*_*(3-2*_)},tt=x("#journey"),L=x("#dragon"),lt=rt(".scene"),H=x(".rail"),st=["月白","鎏金","青玉","朱砂","靛蓝"],P=x("#number"),o=x("#travel"),t=x("#action-hint"),s=x("#advance"),v=x("#palette"),N=matchMedia("(prefers-reduced-motion: reduce)"),et=matchMedia("(max-aspect-ratio: 9/10), (max-width:650px) and (orientation:portrait)"),A=x("#distance"),M=window.createSky(),Y=x("#score"),J=x("#sound"),c=x("#standin"),r=x("#notice"),i=rt("#standin img"),a=x("#rain"),d=x("#plip"),u=matchMedia("(pointer:fine) and (hover:hover)"),p=["none","sepia(.92) saturate(2.2) hue-rotate(-7deg) brightness(1.08)","sepia(.64) hue-rotate(124deg) saturate(1.5)","sepia(.86) saturate(2.5) hue-rotate(-28deg)","sepia(.71) hue-rotate(189deg) saturate(1.65)"],E=x("#exposure"),e={width:1,height:1,ratio:1,tall:0,pointerX:0,pointerY:0,time:0,phase:.08,dt:0,progress:0,noon:0,night:0,paletteIndex:0,still:N.matches},l=x("#projection"),h=x("#gesture"),m=["唤雨","云海","久旱","倾听","赠鳞","凝露","初雨","回音","春水","归云","春天"],[S,z,D,U,w,f,y,K,Q]=["mist","sky","valley","stars","lake","plain","spring","village","veil"].map(n=>document.getElementById(n)),ot=lt.length-1,pt=n=>String(n+1).padStart(2,"0");m.forEach((n,T)=>{const X=document.createElement("button");X.type="button",X.setAttribute("aria-label",n),X.title=n,X.dataset.go=T,X.append(document.createElement("i")),H.append(X)});const ut=rt("[data-go]"),ft=[0,5.2,10.6,16.8,24.05,30.4,36.85,43.1,50.88,56.1,62.35];let At=0,yt=0,Pt=1,St=-1,Ft=0,Ut=0,_t=-1,mt=0,dt=null,k=0,W=-1,nt=0,Z=0,B=null,G=1,R=0,C=0,F=0,q=!1,I=!1,j=0,g=null,O=!0,it=null,at=0;history.scrollRestoration="manual",window.scrollTo(0,0);function ht(n){r.textContent=n,r.classList.add("show"),clearTimeout(nt),nt=setTimeout(()=>r.classList.remove("show"),1590)}function ct(n){W=Math.round(n*Pt),k=W,Math.abs(window.scrollY-W)>.55&&window.scrollTo(0,W)}function xt(){const n=Math.max(1,tt.clientWidth),T=Math.max(1,tt.clientHeight);(e.width!==n||e.height!==T)&&Bt(),e.width=n,e.height=T,e.ratio=n/T,e.tall=et.matches?1:0,Pt=Math.max(1,(A.offsetHeight-window.innerHeight)/ot);const X=e.progress>=3.87&&e.progress<=7.06;e.macro=X;const _=X?Math.min(2,Math.max(1.59,devicePixelRatio),Math.sqrt(415e4/(n*T))):Math.min(2,devicePixelRatio,Math.sqrt(323e4/(n*T)))*G,bt=Math.max(1,Math.round(n*_)),Zt=Math.max(1,Math.round(T*_));(L.width!==bt||L.height!==Zt)&&(L.width=bt,L.height=Zt),M.resize(n,T),_t=-1,St=-1,It()}function gt(){l.setAttribute("aria-pressed",String(I)),l.title=I?"暂停连播":St===ot?"从头连播":"连续播放",l.setAttribute("aria-label",l.title);const n=St===ot;s.classList.toggle("restart",n),s.setAttribute("aria-label",n?"从头再看一次":"前往下一幕"),t.textContent=n?"再看一次":St===7&&!I?"向下唤雨":I?"下一幕":St===0?e.tall?"上滑探索":"滚动探索":"下一幕"}function vt(n){if(n===St)return;St=n,P.textContent=pt(n);for(const _ of ut)+_.dataset.go===n&&!_.classList.contains("brand")?_.setAttribute("aria-current","step"):_.removeAttribute("aria-current");tt.dataset.chapter=n,x("#announcer").textContent=m[n],gt();const T=n<=3||n===9;v.hidden=!T,h.hidden=T;const X=u.matches&&!e.tall;h.textContent=n===7?X?"划过水面":"轻触水面":n===8?"再落一阵雨":n===10?"唤起流萤":""}function Mt(n){vt(Math.round(n)),o.style.transform="scaleX("+n/ot+")",l.style.setProperty("--elapsed",n*360/ot+"deg"),lt.forEach((Lt,Ot)=>{const de=n-Ot,Qt=1-b(Ot===0?.02:.158,Ot===3?.376:Ot===7?.317:.466,Math.abs(de)),re=Qt<.41;if((Lt.inert!==re||!Lt.hasAttribute("aria-hidden"))&&(Lt.inert=re,Lt.setAttribute("aria-hidden",String(re))),!Qt&&Lt.style.visibility==="hidden")return;Lt.style.visibility=Qt?"visible":"hidden",Lt.style.opacity=Qt;const ae=e.still?0:-Math.sign(de)*(1-Qt),pe=[4,5,6].includes(Ot)&&!e.tall?(Ot===5?-1:1)*49*ae:0,ue=Ot===0?1+.19*Math.abs(ae):1+.04*ae;Lt.style.transform="translate3d(calc(-50% + "+pe+"px),calc(-50% + "+58*ae+"px),0) scale("+ue+")",Lt.style.filter=Qt>.99||e.still?"none":"blur("+(1-Qt)*6+"px)"});const T=b(1.29,1.78,n)*(1-b(2.23,2.7,n)),X=b(.33,.97,n),_=b(3.28,3.98,n),bt=b(5.48,6.73,n),Zt=b(7.16,7.59,n),jt=b(7.37,7.965,n),Wt=b(8.32,9.035,n);e.noon=b(.43,1.09,n)*(1-b(2.25,2.89,n)),e.night=b(3.02,3.76,n),e.village=Wt,e.orbit=_*(1-bt);const Nt=X*(1-b(4.04,4.11,n)),he=Zt*(1-b(8.01,8.11,n));if(z.style.opacity=Nt,D.style.opacity=T,U.style.opacity=e.orbit===0?0:_,w.style.opacity=bt*(1-b(7.61,7.68,n)),f.style.opacity=he,y.style.opacity=jt*(1-b(9.04,9.16,n)),K.style.opacity=Wt,jt>0&&jt<1&&!e.still){const Lt=(111*jt).toFixed(2),Ot="radial-gradient(ellipse at 50% 71%,black "+Math.max(0,Lt-29)+"%,transparent "+(+Lt+19)+"%)";y.style.maskImage=y.style.webkitMaskImage=Ot,y.style.opacity=Math.min(1,jt*2.24)}else y.style.maskImage=y.style.webkitMaskImage="none";const le=b(9.37,9.93,n),fe=b(7.06,7.59,n)*(1-b(7.68,7.995,n));if(E.style.setProperty("--shade",.45*(1-X)+.28*b(2.15,2.8,n)*(1-_)+.19*e.orbit+.19*Wt),E.style.setProperty("--dome",.18+.13*X-.245*T-.245*jt+.37*Wt+.29*le+.24*fe),E.style.setProperty("--halo",.11*(1-_)),Q.style.setProperty("--cover",(.76-.12*e.tall)*(1-b(.1,.635,n))),Q.style.setProperty("--low",e.tall?.68-.39*e.orbit:.13+.31*le),!e.still)S.style.transform="scale("+(1+.16*b(0,.99,n))+")",z.style.transform="scale("+(1+.108*b(.17,1.59,n)+.05*b(2.11,3.52,n))+") translateX("+-4*b(.61,3.3,n)+"%)",D.style.transform="scale("+(1.015+.089*b(1.31,2.68,n))+")",U.style.transform="scale("+(1.01+.146*b(3.28,6.36,n))+")";else for(const Lt of[S,z,D,U])Lt.style.transform="none";_t=n}function wt(n){let X=b(6.95,7.52,n)*(1-b(7.69,8.44,n));if(it!==null){const _=e.time-it;n<6.85||n>8.77||_>=5.2?it=null:X=Math.max(X,b(0,.46,_)*(1-b(1.91,5.12,_)))}if(e.rain=$(X),q){const _=.89*e.rain;a.muted!==_<.008&&(a.muted=_<.008),(Math.abs(a.volume-_)>.005||_===0&&a.volume)&&(a.volume=_)}}function kt(n){return .18*n+.82*b(.06,.94,n)}function Tt(n){let T=0;for(;T<ot-1&&n>ft[T+1];)T++;return T+kt($((n-ft[T])/(ft[T+1]-ft[T])))}function zt(n){let T=0,X=ft[ot];for(let _=0;_<18;_++){let bt=(T+X)/2;Tt(bt)<n?T=bt:X=bt}return(T+X)*.5}function Rt(){clearTimeout(Z),dt=null,mt=e.progress,I=!1,gt()}function Ct(n=!1){Ht.classList.add("departed"),Bt(),Rt(),(n||e.progress>=9.52)&&(mt=e.progress=0,F=0,ct(0),q&&(Y.currentTime=0)),j=zt(e.progress),I=!0,Yt.classList.add("departed"),gt(),It()}function Et(n,T=!1){Rt();const X=$(n,ot),_=Math.abs(X-e.progress);e.still||_<.008?(e.progress=mt=X,ct(X)):dt={from:e.progress,to:X,clock:0,duration:!T&&X===8&&e.progress>6.62&&e.progress<7.44?4.45:T?Math.min(1.65,.55+_*1.12):Math.min(3.25,.85+.97*_)},It()}function Xt(){!dt&&!I||(Rt(),W=-1,k=window.scrollY)}function qt(){const n=window.scrollY;if(Math.abs(n-W)<1.1||dt||I)return;const T=Math.sign(n-k);T&&(W=-1,k=n,mt=$(n/Pt,ot),clearTimeout(Z),Math.abs(mt-Math.round(mt))>.003&&(Z=setTimeout(()=>{const X=T>0?Math.ceil(mt):Math.floor(mt),_=Math.abs(X-mt)<1-Math.min(.048,36/Pt)?X:Math.round(mt);Et(_,!0)},284)),It())}function Vt(n,T,X=0,_=!0){e.ripple={x:n,y:T,born:e.time-X},!(!q||!_||document.hidden)&&(d.volume=.62,d.currentTime=0,d.play().catch(()=>{}))}function te(){O&&(c.hidden=!1,c.style.filter=p[e.paletteIndex],window.placePoses(e,i))}function ee(n){Ft=0;const T=Ut?Math.min(.14,(n-Ut)/1e3):.016;Ut=n,e.dt=T;const X=e.progress;if(I){j+=T;const bt=Tt(j);mt=e.progress=e.still?Math.round(bt):bt,ct(e.progress),j>=ft[ot]&&Rt()}else if(dt){dt.clock+=T;const bt=$(dt.clock/dt.duration);e.progress=dt.from+(dt.to-dt.from)*b(0,1,bt),ct(e.progress),bt===1&&(mt=dt.to,dt=null)}else e.progress=e.still?Math.round(mt):X+(mt-X)*(1-Math.exp(-T*12)),Math.abs(e.progress-mt)<18e-5&&(e.progress=mt);const _=e.progress;if(!e.still){const bt=1-Math.exp(-T*3.4);e.pointerX+=(At-e.pointerX)*bt,e.pointerY+=(yt-e.pointerY)*bt,e.time+=T,e.phase=(e.phase+T*(.132+.136*b(.13,.78,_))+Math.min(.033,Math.abs(_-X)*.114))%1}e.intro=e.still||!F?0:Math.pow(1-$((n-F)/1940),3)*(1-b(0,.2,_)),(_>=3.87&&_<=7.06)!==e.macro&&xt(),_!==_t&&Mt(_),wt(_),(_<6.81||_>8.76)&&(e.ripple=null),_>=6.946&&_<7.52&&((!e.ripple||X<6.946)&&Vt(.5,.71,e.still?.32:.013),_<7.29&&!I&&e.time-e.ripple.born>6.7&&Vt(.5,.71,0,!1)),!I&&_<.12&&(!dt||dt.to===0)&&Ht.classList.remove("departed"),!I&&Math.abs(_-7)<.13&&(!dt||dt.to===7)&&Yt.classList.remove("departed"),ne(T),window.fly(e),window.scaleFlight(e),e.webgl=!!B,M.paint(e),B?B(e):te(),B&&!e.macro&&!e.still&&G>.64&&!document.hidden&&(R++,C+=T,C>2.32&&(R/C<28&&(G=Math.max(.64,G*.84),xt()),C=0,R=0)),(!e.still||dt||I)&&It()}function It(){!Ft&&!document.hidden&&(Ft=requestAnimationFrame(ee))}function Gt(n){q=n,J.setAttribute("aria-pressed",String(n)),J.title=n?"关闭声音":"开启声音",J.setAttribute("aria-label",J.title)}function Kt(){++at,Y.pause(),a.pause(),d.pause()}async function Jt(){const n=++at;Gt(!0);try{d.readyState||d.load(),Y.volume=.69,a.volume=e.rain*.89||0,a.muted=!e.rain,await Promise.all([Y.play(),a.play()])}catch(T){if(n!==at)return;Kt(),Gt(!1),T.name!=="AbortError"&&ht("请再轻触一次声音按钮")}}function se(){e.progress>=9.52?Ct(!0):Et(Math.floor(e.progress+.47)+1)}ut.forEach(n=>n.addEventListener("click",()=>Et(+n.dataset.go))),s.addEventListener("click",se),l.addEventListener("click",()=>I?Rt():Ct()),v.addEventListener("click",()=>{const n=(e.paletteIndex+1)%st.length;e.paletteIndex=n,v.setAttribute("aria-label","幻化应龙，当前"+st[n]),v.querySelector(".pearl").dataset.ink=n,v.querySelector(".pearl").classList.toggle("amber",n===1),ht(st[n]),It()}),J.addEventListener("click",()=>{q?(Kt(),Gt(!1)):Jt()});const Ht=x("#enter"),Yt=x("#release");Ht.addEventListener("click",()=>Ct(!0));const V={x:0,y:0,active:!1,button:null,ox:0,oy:0,rx:0,ry:0,w:0,h:0,px:0,py:0};function oe(){if(!V.button)return;const n=V.button;n.classList.remove("following"),n.style.removeProperty("translate"),V.button=null,tt.classList.remove("tracking")}function Bt(){V.active=!1,oe()}function ne(n){const T=e.progress,X=V.active&&!e.tall&&e.width>e.height?T<.185&&!I&&!Ht.classList.contains("departed")?Ht:Math.abs(T-7)<.151&&!I&&!Yt.classList.contains("departed")?Yt:null:null;if(V.button!==X){if(oe(),!X)return;V.button=X,X.classList.add("following","visited"),tt.classList.add("tracking"),V.p=T;const Nt=X.getBoundingClientRect();V.w=Nt.width,V.h=Nt.height,V.ox=Nt.left+Nt.width*.5,V.oy=Nt.top+Nt.height*.5,V.rx=V.x,V.ry=V.y}if(!X)return;if(V.p!==T){V.p=T,X.style.removeProperty("translate");const Nt=X.getBoundingClientRect();V.ox=Nt.left+Nt.width*.5,V.oy=Nt.top+Nt.height*.5}const _=e.still||!n?1:1-Math.exp(-n*32),bt=Math.min(e.width-V.w*.5-9,Math.max(9+V.w*.5,V.x)),Zt=Math.min(e.height-V.h*.5-7,Math.max(7+V.h*.5,V.y));V.rx+=(bt-V.rx)*_,V.ry+=(Zt-V.ry)*_;const jt=Math.round((V.rx-V.ox)*10)*.1,Wt=Math.round((V.ry-V.oy)*10)*.1;(jt!==V.px||Wt!==V.py||!X.style.translate)&&(X.style.translate=jt.toFixed(1)+"px "+Wt.toFixed(1)+"px",V.px=jt,V.py=Wt)}function Dt(n){if(n.pointerType!=="mouse"||n.target.closest(".masthead,.deck")||e.width<=e.height){Bt();return}V.active=!0,V.x=n.clientX,V.y=n.clientY,(!V.button||e.still)&&ne(0),It()}window.addEventListener("blur",Bt),Yt.addEventListener("click",()=>{Yt.classList.add("departed");const n=V.button===Yt?$(V.x/e.width):.5,T=V.button===Yt?Math.min(.924,Math.max(.564,V.y/e.height)):.695;Bt(),Vt(n,T,e.still?.22:0),e.still||(it=e.time),Et(8)}),tt.addEventListener("pointermove",n=>{Dt(n),At=(n.clientX/e.width-.5)*2,yt=(n.clientY/e.height-.5)*2,!e.still&&n.pointerType==="mouse"&&!n.target.closest(".masthead,.deck")&&(e.progress>6.98&&e.progress<7.23&&yt>.09&&!I?(!e.ripple||e.time-e.ripple.born>.73)&&Vt(n.clientX/e.width,n.clientY/e.height,0,!1):M.move(n.clientX,n.clientY))},{passive:!0}),tt.addEventListener("pointerleave",()=>{At=yt=0,g=null,Bt()}),tt.addEventListener("pointerdown",n=>{n.pointerType!=="mouse"&&Bt(),V.button&&n.target.closest(".masthead,.deck")&&Bt(),!(n.target.closest("button")||n.button!==0)&&(g={x:n.clientX,y:n.clientY})},{passive:!0}),tt.addEventListener("pointercancel",()=>{g=null,At=yt=0,Bt()}),tt.addEventListener("pointerup",n=>{if(n.pointerType!=="mouse"&&(At=yt=0),!g||n.target.closest("button")||Math.hypot(n.clientX-g.x,n.clientY-g.y)>11){g=null;return}if(g=null,V.button&&n.pointerType==="mouse"){V.button.click();return}const T=n.clientX/e.width,X=n.clientY/e.height,_=e.progress;_>6.71&&_<7.49?Vt(T,$(Math.max(.545,Math.min(.953,X))),e.still?.36:0):_>7.49&&_<8.65?e.still?M.burst(T,X):it=e.time:_>9.5?M.fireflies(T,X):M.burst(T,X),It()}),window.addEventListener("scroll",qt,{passive:!0}),window.addEventListener("wheel",n=>{n.deltaY&&Xt()},{passive:!0}),window.addEventListener("touchmove",Xt,{passive:!0}),window.addEventListener("keydown",n=>{if(!(n.metaKey||n.ctrlKey||n.altKey)&&(n.key==="Tab"&&Bt(),!(["Enter"," "].includes(n.key)&&n.target.closest("button")))){if(n.key===" ")I?Rt():Ct();else if(["PageDown","ArrowDown","ArrowRight"].includes(n.key))Et(Math.min(ot,Math.floor(e.progress+.49)+1));else if(["PageUp","ArrowUp","ArrowLeft"].includes(n.key))Et(Math.ceil(e.progress-.49)-1);else if(n.key==="Home")Et(0);else if(n.key==="End")Et(ot);else return;n.preventDefault()}}),window.addEventListener("resize",()=>{xt(),ct(I||dt?e.progress:mt)}),document.addEventListener("visibilitychange",()=>{Ut=0,document.hidden?Kt():(q&&Jt(),It())});function ie(){O=!0,i[2].src=e.still?"assets/pose-2.webp":"assets/flight.webp",L.hidden=!0,c.hidden=!1,It()}N.addEventListener("change",n=>{e.still=n.matches,e.pointerX=e.pointerY=0,B||ie(),_t=-1,It()});async function $t(){try{B=await window.createYinglong(L)}catch(n){B=null,console.warn(n)}B?(e.time<.85&&e.progress===0&&(F=performance.now()),L.hidden=!1,c.hidden=!0):ie(),_t=-1,It()}L.addEventListener("webglcontextlost",n=>{n.preventDefault(),B=null,ie()}),L.addEventListener("webglcontextrestored",$t),xt(),i.forEach((n,T)=>{n.hidden=T!==0});function ce(){const n=["start","clouds","drought","listen","scale","dew","drop","rain","spring","dusk","end"].indexOf(location.hash.slice(1));n<0||(Rt(),e.progress=mt=n,ct(n),_t=-1,It())}ce(),window.addEventListener("hashchange",ce),document.readyState==="complete"?$t():document.addEventListener("DOMContentLoaded",$t,{once:!0})})();
