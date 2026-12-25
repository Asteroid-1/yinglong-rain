(()=>{"use strict";const x=2*Math.PI,rt=window.anatomy,{p:$,frames:b,scale:tt}=rt,N=$.length,lt=new Int16Array(Uint8Array.from(atob(rt.turns),i=>i.charCodeAt(0)).buffer),K=new Float32Array(N*16),st=new Float32Array(N*3),I=(i,a,l)=>i+(a-i)*l,o=i=>Math.min(1,Math.max(0,i));function t(i,a,l){const v=o((l-i)/(a-i));return v*v*(3-2*v)}const s=(i,a)=>i[0]*a[0]+i[1]*a[1]+i[2]*a[2],m=(i,a)=>{const l=o(a)*(i.length-1),v=Math.floor(l),f=i[Math.min(i.length-1,v+1)];return i[v].map((M,e)=>I(M,f[e],l-v))};function V({ratio:i,tall:a},l){if(a){const v=t(.2,.91,l)*(1-t(3.2,3.65,l))+t(7.1,7.66,l);return Math.max(.461/i,I(.855,.744,v))}return Math.max(1,I(1.5,1.612,t(.25,.91,l))/i)}function Y(i){const{progress:a,time:l,tall:v}=i,f=m(flightPath.camera,a/10),M=v?10:7,e=t(1.23,1.88,a)*(1-t(2.16,2.82,a)),d=t(8.29,8.76,a),p=t(9.08,9.98,a),u=e+d,A=o(a-1.55);if(e>0&&(f[4]=I(f[4],9+6*Math.sin(a*4),e),f[5]=I(f[5],-4+5*Math.cos(a*5),e),f[6]=I(f[6],77,e),f[M]=I(f[M],v?65:43,e),f[M+1]=I(f[M+1],(v?.56:.419)-A*(v?.13:.204)+.018*Math.sin(l*.33),e),f[M+2]=I(f[M+2],(v?.273:.294)+.025*Math.cos(l*.67),e)),d>0&&(f[3]=I(f[3],62+107*p,d),f[4]=I(f[4],2+13*p,d),f[5]=I(f[5],-4+9*p,d),f[6]=I(f[6],80+120*p,d),f[M]=I(f[M],(v?69:46)*(1+p*3.7),d),f[M+1]=I(f[M+1],(v?.55:.709)-.3*p-.07*(a-9)+.024*Math.sin(.54*l),d),f[M+2]=I(f[M+2],(v?.276:.315)-.14*p+.018*Math.sin(l*.61),d)),!v&&a<.46){const k=1-t(0,.46,a);f[M+1]+=.018*k,f[M+2]+=.039*k*t(1.46,1.86,i.ratio)}return i.distance=u,i.disappear=p,f}function P(i){const{tall:a,progress:l,pointerX:v,pointerY:f,time:M,ratio:e}=i,d=Y(i),[p,u,A,k,_,T,w]=d,[h,y,Q]=d.slice(a?10:7),et=Math.PI/180,ot=i.intro||0,ft=(k+v*3.4+Math.sin(M*.43)*.68+ot*13)*et,ut=(_-f*2.4+Math.sin(M*.57)*.6-ot*4)*et,pt=(T+Math.sin(M*.65)*.73)*et,At=Math.cos(ft),yt=Math.sin(ft),Pt=Math.cos(ut),St=Math.sin(ut),Ft=[Pt*At,Pt*yt,St],Ut=[-yt,At,0],_t=[-St*At,-St*yt,Pt],mt=Ut.map((nt,Z)=>nt*Math.cos(pt)+_t[Z]*Math.sin(pt)),dt=_t.map((nt,Z)=>nt*Math.cos(pt)-Ut[Z]*Math.sin(pt)),S=Ft.map((nt,Z)=>[p,u,A][Z]+w*nt),G=2*w/(h*V(i,l)*(1-ot*.32));return{eye:S,right:mt,up:dt,view:Ft.map(nt=>-nt),focal:[G/e,G],offset:[y*2-1-ot*.04,1-Q*2+ot*.07]}}function E(i,a){const{progress:l,phase:v,time:f}=i,M=4*N,e=v*(b-1),d=Math.floor(e),p=e-d;for(let A=0;A<N;A++){const k=A/(N-1),_=t(.22,.67,k),T=Math.min(1.06,I(.052,a,t(.11,.73,l))+_*(1-a)*.88*t(.1,.68,l)),w=d*M+4*A,h=pt=>I(lt[w+pt],lt[w+M+pt],p)/32767;let y=h(0)*T,Q=h(1)*T,et=h(2)*T,ot=I(1,h(3),T);const ft=Math.hypot(y,Q,et,ot);y/=ft,Q/=ft,et/=ft,ot/=ft;const ut=16*A;K[ut]=1-2*(Q*Q+et*et),K[ut+1]=2*(y*Q+et*ot),K[ut+2]=2*(y*et-Q*ot),K[ut+4]=2*(y*Q-et*ot),K[ut+5]=1-2*(y*y+et*et),K[ut+6]=2*(Q*et+y*ot),K[ut+8]=2*(y*et+Q*ot),K[ut+9]=2*(Q*et-y*ot),K[ut+10]=1-2*(y*y+Q*Q),K[ut+15]=1}const u=8;st[3*u]=$[u][0]+a*.09*Math.sin(v*x),st[3*u+1]=$[u][1]+a*.39*Math.sin(v*x-.63),st[3*u+2]=$[u][2]+(.041+.365*a)*Math.sin(v*x-1.19)+.045*Math.cos(f*1.45);for(const A of[-1,1])for(let k=u+A;k>=0&&k<N;k+=A){const _=k-A,T=$[k][0]-$[_][0],w=$[k][1]-$[_][1],h=$[k][2]-$[_][2],y=16*k,Q=16*_,et=At=>K[y+At]+K[Q+At],ot=et(0)*T+et(4)*w+et(8)*h,ft=et(1)*T+et(5)*w+et(9)*h,ut=et(2)*T+et(6)*w+et(10)*h,pt=Math.hypot(T,w,h)/Math.max(1e-6,Math.hypot(ot,ft,ut));st[3*k]=st[3*_]+pt*ot,st[3*k+1]=st[3*_+1]+pt*ft,st[3*k+2]=st[3*_+2]+pt*ut}for(let A=0;A<N;A++){const k=A*16,[_,T,w]=$[A];for(let h=0;h<3;h++)K[k+12+h]=st[3*A+h]-_*K[k+h]-T*K[k+4+h]-w*K[k+8+h]}}function q(i,a,l,v,f){return[0,1,2].map(M=>i[a+M]*l+i[a+M+4]*v+i[a+M+8]*f+i[a+M+12])}function J(i,a){const l=o(a)*(N-1),v=Math.min(N-2,Math.floor(l)),f=q(K,v*16,...i),M=q(K,(v+1)*16,...i);return f.map((e,d)=>I(e,M[d],l-v))}function c(i,a){const l=a.map((f,M)=>f-i.eye[M]),v=Math.max(.1,s(l,i.view));return[.5+.5*(s(l,i.right)*i.focal[0]/v+i.offset[0]),.5-.5*(s(l,i.up)*i.focal[1]/v+i.offset[1]),i.focal[1]/(2*v)]}function r(i,a){const l=[-4.985,10.383,4.276],v=q(i.joints,48,...l);let[f,M,e]=l.map((k,_)=>I(k,v[_],i.power));const d=Math.cos(i.tilt),p=Math.sin(i.tilt);e+=.15*Math.sin(i.time*3.7-l[1]*.96)+.065*Math.sin(i.time*4.1+l[0]*1.3);const u=a*(d*(M-.15)-p*(e+.195)+.15),A=p*(M-.15)+d*(e+.195)-.195;return c(i.view,J([f,u,A],.1787))}window.placePoses=(i,a)=>{const l=i.progress,v=Y(i),[f,M,e]=v.slice(i.tall?10:7),d=l<.45?0:l<1.61?1:2,p=[6.75,16,22.9][d];for(const[u,A]of a.entries()){if(A.hidden=u!==d,u!==d)continue;const k=V(i,l),_=u===2?-Math.max(0,4.88+v[0]):0,T=M-_*.83/(f*i.ratio*k);A.style.left=100*T+"%",A.style.top=100*(e-(u===2?1.93/(f*k):0))+"%",A.style.height=100*p/(f*k)+"%",A.style.opacity=(1-t(3.5,3.78,l)+t(8.32,8.83,l))*(1-t(9.4,9.86,l))*(1-i.distance*.16)}},window.fly=i=>{const a=i.progress;if(i.view=P(i),i.visible=a<3.89||a>=8.32&&a<10,i.tips=null,!i.visible)return;E(i,1),i.bones=K,i.joints=m(flightPath.wings,i.phase);const l=t(.17,.86,a);i.power=.105+l*.83,i.tilt=-.325*(1-l),i.tips=[r(i,-1),r(i,1)],i.origin=c(i.view,J(tt.center,tt.along)),i.tail=c(i.view,J($[N-1],1));const v=t(.75,.98,a)*(1-t(1.17,1.45,a))+t(1.62,1.86,a)*(1-t(2.22,2.46,a))+t(2.65,2.89,a)*(1-t(3.13,3.32,a))+t(8.64,8.91,a)*(1-t(9.2,9.49,a));if(v>0){const f=[...i.tips,i.tail,i.origin],M=Math.min(...i.tips.map(_=>_[1])),e=a<1.5?.299:.083,d=_=>Math.log1p(Math.exp(Math.min(10,_*44)))/44,p=v*d(e-M),u=Math.min(...f.map(_=>_[0])),A=Math.max(...f.map(_=>_[0])),k=v*(d(.036-u)-d(A-.964));i.view.offset[0]+=k*2,i.view.offset[1]-=p*2;for(const _ of f)_[0]+=k,_[1]+=p}}})(),(()=>{"use strict";const x=window.scaleSurface=new Image;x.src=window.anatomy.scale.albedo;const rt=(t,s,m)=>t+(s-t)*m,$=t=>Math.max(0,Math.min(1,t)),b=(t,s,m)=>{const V=$((m-t)/(s-t));return V*V*(3-2*V)},tt=[[3.27,.44,.37,.026,.04],[3.55,.49,.361,.067,.37],[3.79,.601,.359,.217,.87],[4.04,.682,.483,.394,1.01],[4.26,.647,.535,.36,1.23],[4.56,.504,.409,.242,1.68],[4.81,.37,.433,.324,2.03],[5.05,.321,.5,.378,2.04],[5.34,.372,.542,.309,2.47],[5.62,.556,.424,.273,2.82],[5.9,.679,.431,.325,3.06],[6.08,.695,.488,.356,3.065],[6.37,.621,.519,.262,3.56],[6.6,.508,.379,.17,3.91],[6.78,.484,.478,.122,4.06],[6.944,.5,.664,.094,4.2],[7.03,.5,.829,.068,4.41]];function N(t,s){let m=0;for(;m<tt.length-2&&tt[m+1][0]<t;)++m;const V=tt[m],Y=tt[m+1],P=tt[Math.max(0,m-1)][s],E=tt[Math.min(tt.length-1,m+2)][s],q=$((t-V[0])/(Y[0]-V[0])),J=V[s],c=Y[s];return J+.5*q*(c-P+q*(2*P-5*J+4*c-E+q*(3*(J-c)+E-P)))}window.scaleFlight=t=>{const{progress:s,time:m,tall:V,pointerX:Y,pointerY:P}=t;if(t.jewel=null,t.lake=b(6.18,6.84,s)*(1-b(7.16,7.54,s)),t.liquid=b(5.18,5.774,s),t.surface=.708,s<3.262||s>7.02)return;const E=b(3.29,3.7,s),q=1-b(6.51,6.9,s),J=q*E,c=m*.84+s*4.8,[r,i,a]=t.origin||[.45,.268,.066],l=N(s,4)*Math.PI,v=N(s,2),f=rt(r,V?.5+(N(s,1)-.5)*.235:N(s,1),E)+J*((V?.033:.027)*Math.sin(c)-Y*.02),M=rt(i,v-(V?.151:0)*q,E)+J*(.032*Math.sin(1.29*c)-P*.019),d=(1-b(.058,.374,Math.abs(s-Math.round(s))))*b(3.65,3.94,s)*(1-b(6.13,6.46,s)),p=rt(a*.42,N(s,3)*(V?.796+.105*d:1.22+.237*d),E),u=l-Math.PI+J*((.319-.212*d)*Math.sin(1.35*m)+Y*.19),A=(.27-.18*d)*Math.sin(c*.842)+.086*P,k=J*((.426-.338*d)*Math.sin(c+.8)+(.184-.151*d)*Math.cos(1.58*m))+.054*(1-d),_=b(3.267,3.34,s)*(1-b(6.95,7.002,s));t.jewel={x:f,y:M,size:p,turn:u,lean:A,flutter:k,alpha:_,radius:p*rt(.25,.32,t.liquid)*(1-.31*b(6.48,6.96,s)),scaleAlpha:_*(1-b(5.3,5.675,s)),dropStretch:1-.071*b(6.09,6.96,s)+.011*Math.cos(3.28*m),dropAlpha:_*b(5.285,5.69,s)}};const lt=`#version 300 es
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
  `,K=`#version 300 es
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
  `,I=`#version 300 es
    precision highp float;
    in vec2 uv;
    uniform highp sampler2D scenery;
    uniform vec2 center, drift;
    uniform float clock, radius, aspect, opacity, floorY, stretch;
    out vec4 color;
    float sat(float a){return clamp(a,0.,1.);}
    vec3 imageAt(vec2 p) {
      return texture(scenery,clamp(vec2(.472,.47)+p,vec2(.002),vec2(.998))).rgb;
    }
    void main(){
      vec2 p=(uv-center)*vec2(aspect,1.)/radius;
      float u=(p.y/stretch+1.03)/2.65;
      if(abs(p.x)>.89||u<0.||u>=1.||uv.y<floorY)discard;
      p.x+=.014*sin(2.61*clock+2.5*p.y)*smoothstep(.34,1.,u);
      p.x+=drift.x*.026*p.y;
      // Revolve one rounded base into a tapered tip. The derivative of
      // its squared radius supplies the normal even near the two poles.
      float v=1.-u,g=u*(1.-.27*u),s=4.58*pow(v,1.35);
      float disc=s*g*v-p.x*p.x;
      float dy=s*((1.-.54*u)*v-2.35*g)/(5.3*stretch);
      float edge=max(.61*fwidth(disc),.000001);
      if(disc< -edge)discard;
      float depth=sqrt(max(0.,disc));
      vec3 n=normalize(vec3(p.x,-dy,depth));
      float z=depth/.74;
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
  `;window.makeLakeAndScale=(t,s,m)=>{function V(e,d){const p=t.createProgram();if(t.attachShader(p,s(t,t.VERTEX_SHADER,e)),t.attachShader(p,s(t,t.FRAGMENT_SHADER,d)),t.linkProgram(p),!t.getProgramParameter(p,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(p));const u={handle:p};for(let A=0;A<t.getProgramParameter(p,t.ACTIVE_UNIFORMS);++A){const{name:k}=t.getActiveUniform(p,A);u[k]=t.getUniformLocation(p,k)}return u}const Y=V(st,I),P=V(lt,K),E=V(st,o),q=t.createVertexArray(),J=window.anatomy.scale,c=m(J.indices);t.bindVertexArray(q);function r(e,d){t.bindBuffer(e,t.createBuffer()),t.bufferData(e,d,t.STATIC_DRAW)}r(t.ARRAY_BUFFER,m(J.mesh)),r(t.ELEMENT_ARRAY_BUFFER,c);for(let e=0;e<=1;e++)t.enableVertexAttribArray(e),t.vertexAttribPointer(e,3,t.SHORT,!0,12,e*6);r(t.ARRAY_BUFFER,m(J.uv)),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,3,t.UNSIGNED_SHORT,!0,6,0);const i=t.createTexture();t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([108,158,196,255])),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const a=t.getExtension("EXT_texture_filter_anisotropic");a&&t.texParameterf(t.TEXTURE_2D,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(6,t.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));let l=!1;t.bindVertexArray(null);const v=t.createTexture();t.bindTexture(t.TEXTURE_2D,v),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const f=document.getElementById("lake");let M=!1;return e=>{const{time:d,jewel:p,lake:u,ratio:A}=e;p&&p.scaleAlpha>.002&&(t.useProgram(P.handle),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,i),!l&&x.complete&&x.naturalWidth&&(t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,x),t.generateMipmap(t.TEXTURE_2D),l=!0),t.uniform1i(P.shell,1),t.activeTexture(t.TEXTURE0),t.bindVertexArray(q),t.uniform2f(P.center,p.x*2-1,1-p.y*2),t.uniform2f(P.extent,2*p.size/A,2*p.size),t.uniform3f(P.angle,p.turn,p.lean,p.flutter),t.uniform1f(P.heat,b(5.33,6.96,e.progress)),t.uniform1f(P.time,d),t.uniform1f(P.waterCut,e.progress>6.85?(1-e.surface)*t.drawingBufferHeight:0),t.uniform1f(P.opacity,p.scaleAlpha),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clear(t.DEPTH_BUFFER_BIT),t.drawElements(t.TRIANGLES,c.byteLength/2,t.UNSIGNED_SHORT,0),t.disable(t.BLEND),t.bindVertexArray(null)),!(u<.001&&(!p||p.dropAlpha<.001))&&(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,v),!M&&f.complete&&f.naturalWidth&&(t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,f),M=!0),t.enable(t.BLEND),t.disable(t.DEPTH_TEST),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),u>.001&&M&&(t.useProgram(E.handle),t.uniform1i(E.scene,0),t.uniform1f(E.clock,d),t.uniform1f(E.aspect,A),t.uniform1f(E.amount,u),t.uniform1f(E.age,e.ripple?d-e.ripple.born:-1),t.uniform2f(E.center,e.ripple?.x??.5,e.ripple?.y??.72),t.drawArrays(t.TRIANGLES,0,3)),p&&p.dropAlpha>.001&&(t.useProgram(Y.handle),t.uniform1i(Y.scenery,0),t.uniform1f(Y.clock,d),t.uniform1f(Y.aspect,A),t.uniform2f(Y.center,p.x,1-p.y),t.uniform2f(Y.drift,e.pointerX,e.pointerY),t.uniform1f(Y.opacity,p.dropAlpha),t.uniform1f(Y.floorY,e.progress>6.8?1-e.surface:0),t.uniform1f(Y.radius,p.radius*(.68+.32*e.liquid)),t.uniform1f(Y.stretch,p.dropStretch),t.drawArrays(t.TRIANGLES,0,3)),t.disable(t.BLEND),t.enable(t.DEPTH_TEST))}}})(),(()=>{"use strict";const x=`#version 300 es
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
  `,$=(o,t,s)=>o+(t-o)*s,b=(o,t,s)=>o.map((m,V)=>$(m,t[V],s)),tt=o=>Math.max(0,Math.min(1,o));function N(o,t,s){const m=tt((s-o)/(t-o));return m*m*(3-2*m)}const lt=[{tint:[1,1,1],shade:[1,1,1],accent:[.4,.82,1],amount:0,gold:0,red:0},{tint:[1.38,1.02,.47],shade:[.83,.326,.046],accent:[1,.79,.17],amount:.72,gold:1},{tint:[.74,1.23,1.11],shade:[.045,.39,.39],accent:[.21,1,.78],amount:1},{tint:[1.35,.615,.34],shade:[.66,.045,.073],accent:[1,.43,.15],amount:1,red:1},{tint:[.63,.75,1.2],shade:[.092,.108,.366],accent:[.67,.58,1],amount:1}];function K(o){const t=atob(o),s=new Uint8Array(t.length);for(let m=0;m<s.length;++m)s[m]=t.charCodeAt(m);return s}function st(o,t,s){const m=o.createShader(t);if(o.shaderSource(m,s),o.compileShader(m),!o.getShaderParameter(m,o.COMPILE_STATUS))throw new Error(o.getShaderInfoLog(m));return m}function I(o){const t=o.createProgram();if(o.attachShader(t,st(o,o.VERTEX_SHADER,x)),o.attachShader(t,st(o,o.FRAGMENT_SHADER,rt)),o.linkProgram(t),!o.getProgramParameter(t,o.LINK_STATUS))throw new Error(o.getProgramInfoLog(t));o.useProgram(t);const s={};for(let E=0;E<o.getProgramParameter(t,o.ACTIVE_UNIFORMS);++E){const q=o.getActiveUniform(t,E);s[q.name.replace("[0]","")]=o.getUniformLocation(t,q.name)}function m(E){const q=o.createVertexArray();o.bindVertexArray(q);function J(a,l){o.bindBuffer(a,o.createBuffer()),o.bufferData(a,l,o.STATIC_DRAW)}const c=new Uint8Array(E.count*20),r=new Uint8Array(E.indices*2);MeshoptDecoder.decodeVertexBuffer(c,E.count,20,K(E.vertices)),MeshoptDecoder.decodeIndexBuffer(r,E.indices,2,K(E.faces)),J(o.ARRAY_BUFFER,c),J(o.ELEMENT_ARRAY_BUFFER,r);function i(a,l,v,f){o.enableVertexAttribArray(a),o.vertexAttribPointer(a,l,v,!0,20,f)}return i(0,3,o.UNSIGNED_SHORT,0),i(1,2,o.BYTE,6),i(2,4,o.UNSIGNED_BYTE,8),i(3,4,o.UNSIGNED_BYTE,12),i(4,4,o.UNSIGNED_BYTE,16),{vao:q,id:E.id,indices:E.indices,min:E.min,extent:E.extent}}const V=window.yinglongParts.map(m),Y=window.makeLakeAndScale(o,st,K);o.enable(o.DEPTH_TEST),o.depthFunc(o.LEQUAL),o.clearColor(0,0,0,0);const P={...lt[0]};return function(q){const{progress:J,time:c,phase:r,pointerX:i,pointerY:a,noon:l,night:v,paletteIndex:f,dt:M,still:e}=q,d=q.view;o.useProgram(t);const p=lt[f],u=e?1:1-Math.exp(-M*4.6);for(const h of["tint","shade","accent"])P[h]=b(P[h],p[h],u);P.amount=$(P.amount,p.amount,u),P.gold=$(P.gold,p.gold||0,u);const A=b(b([.22,.345,.527],[.261,.338,.452],l),[.115,.214,.373],v),k=b(b([1.96,1.185,.614],[2.61,1.61,.81],l),[1.91,1.05,.58],v),_=Math.atan2(d.eye[1],d.eye[0]),T=[Math.cos(_-.85)*.71,Math.sin(_-.85)*.71,.704];o.uniform1f(s.lightTurn,tt((_+.25)/1.48));const w=[Math.cos(_-2.38)*.883,Math.sin(_-2.38)*.883,.469];if(o.viewport(0,0,o.drawingBufferWidth,o.drawingBufferHeight),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT),!q.visible){Y(q);return}for(const[h,y]of Object.entries(d))y.length===2?o.uniform2fv(s[h],y):o.uniform3fv(s[h],y);o.uniform3fv(s.sky,A),o.uniform3fv(s.dawn,k),o.uniform3fv(s.key,T),o.uniform3fv(s.rim,w),o.uniform3fv(s.tint,P.tint),o.uniform3fv(s.shade,P.shade),o.uniform3fv(s.accent,P.accent),o.uniform1f(s.colorDepth,P.amount),o.uniform1f(s.aerial,q.distance),o.uniform1f(s.veil,q.disappear),o.uniform1f(s.noon,l),o.uniform1f(s.night,v),o.uniform1f(s.flare,q.flare||0),o.uniform1f(s.time,c),o.uniform1f(s.wingStrength,q.power),o.uniform1f(s.tilt,q.tilt),P.red=$(P.red,p.red||0,u),o.uniform1f(s.gild,P.gold),o.uniform1f(s.cinnabar,P.red),o.uniform1f(s.flame,.5+.5*Math.sin(q.time*2.41)),o.uniform1f(s.peel,N(3.09,3.42,J)*(1-N(3.8,4.05,J))),o.uniform1f(s.flight,N(.28,.96,J)*(1-N(3.15,3.4,J))),o.uniform2f(s.look,-.058*i,-.036*a),o.uniformMatrix4fv(s.joints,!1,q.joints),o.uniformMatrix4fv(s.spine,!1,q.bones),o.uniform1f(s.mirror,1);for(const h of V)o.bindVertexArray(h.vao),o.uniform1i(s.part,h.id),o.uniform3fv(s.boundsMin,h.min),o.uniform3fv(s.boundsSize,h.extent),o.drawElements(o.TRIANGLES,h.indices,o.UNSIGNED_SHORT,0),(h.id===5||h.id===22)&&(o.uniform1f(s.mirror,-1),o.drawElements(o.TRIANGLES,h.indices,o.UNSIGNED_SHORT,0),o.uniform1f(s.mirror,1));o.bindVertexArray(null),Y(q)}}window.createYinglong=async function(o){const t=o.getContext("webgl2",{alpha:!0,antialias:!0,depth:!0,stencil:!1,powerPreference:"high-performance",premultipliedAlpha:!0});return!t||!window.MeshoptDecoder?.supported||!window.yinglongParts?null:(await MeshoptDecoder.ready,I(t))}})(),(()=>{"use strict";window.makeCanvasDrop=()=>{const x=Y=>Math.max(0,Math.min(1,Y)),rt=(Y,P,E)=>{const q=x((E-Y)/(P-Y));return q*q*(3-2*q)},$=document.getElementById("lake"),b=128,tt=b*2+4,N=Math.ceil(b*2.72),lt=document.createElement("canvas");lt.width=tt,lt.height=N;const K=lt.getContext("2d"),st=K.createImageData(tt,N),I=tt*N,o=new Float32Array(I*9);for(let Y=0;Y<N;Y++){const P=1.67-(Y+.5)/b,E=(P+1.03)/2.65;if(E<0||E>=1)continue;const q=1-E,J=E*(1-.27*E),c=4.58*q**1.35,r=c*J*q,i=c*((1-.54*E)*q-2.35*J)/5.3;for(let a=0;a<tt;a++){const l=(a+.5-tt*.5)/b,v=r-l*l,f=Math.max(1e-6,1.22*(Math.abs(l)+Math.abs(i))/b);if(v<-f)continue;const M=Math.sqrt(Math.max(0,v)),e=M/.74,d=1/Math.max(1e-4,Math.hypot(l,i,M)),p=l*d,u=-i*d,A=M*d,k=(.75*A-Math.sqrt(.4375+.5625*A*A))*(.5+1.29*e),_=Y*tt+a,T=_*9;o[T]=.472+p*k-.1*l,o[T+1]=.368-u*k+.1*P,o[T+2]=p,o[T+3]=u,o[T+4]=A;const w=(1-x(e))**5*.45+x(1-Math.abs(A-.21))**12*x(-p+.31*u)*.51,h=Math.exp(-Math.abs(.24*p+.84*u-.574)*27)*x(-2.7*p);o[T+5]=w+.34*h+.16*(1-x(A))**3,o[T+6]=x(1-Math.abs(A-.31))**19*x(-u*1.53)*.5,o[T+7]=rt(-f,f,v),o[T+8]=rt(.25,1.55,P),st.data[_*4+3]=255*o[T+7]}}const t=document.createElement("canvas");t.width=800,t.height=400;const s=t.getContext("2d",{willReadFrequently:!0});let m,V=-1;return(Y,P,E,q,J,c)=>{!m&&$.complete&&$.naturalWidth&&(s.drawImage($,0,0,800,400),m=s.getImageData(0,0,800,400).data,V=-1);const r=Y.time;if(r-V>.064||Y.still){const a=-.71+.22*Math.sin(.7*r),l=1/Math.hypot(a,.65,1.1),v=Y.pointerX*.048+.023*Math.sin(r*.51),f=Y.pointerY*.044+.026*Math.cos(r*.84);for(let M=0;M<I;M++){const e=M*9;if(o[e+7]===0)continue;const d=Math.floor(799*x(o[e]+v)),u=4*(800*Math.floor(399*x(o[e+1]+f))+d),A=o[e+2],k=o[e+3],_=o[e+4],T=(A*a+k*.65+_*1.1)*l,w=T>.79?T**177*1.64+T**16*.19:0,h=o[e+5]+w,y=o[e+6],Q=o[e+8]*.47,et=m?m[u]:72,ot=m?m[u+1]:112,ft=m?m[u+2]:135;st.data[M*4]=et*(.91-Q)+Q*108+181*h+240*y,st.data[M*4+1]=ot*(1.04-Q)+Q*145+223*h+183*y,st.data[M*4+2]=ft*(1.15-Q)+Q*169+255*h+123*y}K.putImageData(st,0,0),V=r}const i=Y.jewel.dropStretch;P.globalAlpha=c,P.drawImage(lt,E-tt*.5*J/b,q-1.67*J*i,tt*J/b,N*J*i/b)}}})(),(()=>{"use strict";const{sin:x,cos:rt,PI:$,abs:b,sqrt:tt,max:N,min:lt,floor:K,exp:st,hypot:I}=Math,o=$*2,t=c=>N(0,lt(1,c)),s=(c,r,i)=>c+(r-c)*i,m=(c,r,i)=>{const a=t((i-c)/(r-c));return a*a*(3-2*a)},V=c=>c-K(c),Y=(c,r,i)=>m(r,r+.41,c)*(1-m(i-.41,i,c));let P=193145;function E(){return P=Math.imul(1664525,P)+1013904223>>>0,P/4294967296}function q(){const c=document.createElement("canvas"),r=c.width=512,i=c.height=236,a=c.getContext("2d"),l=a.createImageData(r,i),v=l.data,f=Float32Array.from({length:65536},E);function M(d,p){const u=K(d),A=K(p),k=u+A*256,_=m(0,1,d-u),T=m(0,1,p-A);return s(s(f[k&65535],f[k+1&65535],_),s(f[k+256&65535],f[k+257&65535],_),T)}function e(d,p){let u=0,A=.55;for(let k=0;k<7;k++){u+=A*M(d,p);const _=1.91*d-p*.77+14.9;p=.76*d+1.89*p+29.1,d=_,A*=.515}return u}for(let d=0;d<i;d++)for(let p=0;p<r;p++){const u=p/r,A=d/i,k=e(u*3,A*2),_=e(5*u+3*k,3*A+1.7*k),T=st(-9*(u-.5)**2-7*(A-.51)**2)*x($*u)*x($*A),w=4*(d*r+p);v[w]=v[w+1]=v[w+2]=255,v[w+3]=255*T*t(2.5*_*_-.1)}return a.putImageData(l,0,0),d=>{const p=document.createElement("canvas");p.width=r,p.height=i;const u=p.getContext("2d");return u.drawImage(c,0,0),u.globalCompositeOperation="source-in",u.fillStyle=d,u.fillRect(0,0,r,i),p}}window.makeWeather=({far:c,near:r,halo:i,glow:a,star:l,whiteGlow:v,goldGlow:f})=>{const M=i("146,211,255"),e=i("55,255,222"),d=i("168,117,255"),p=[],u=[],A=Array.from({length:1100},()=>[E(),E(),E()**2,E()*o]),k=Array.from({length:980},()=>[E(),E(),E()**3,E()*o]),_=Array.from({length:124},()=>[E(),E(),E(),E()]);let T=1,w=1,h=0,y=0,Q=1,et=-1,ot=null,ft=null;function ut(){if(p.length)return;const S=q();for(const G of["#ecf0f0","#acccdb","#4b738a","#7bb8b5","#ebcca0"])p.push(S(G))}"requestIdleCallback"in window&&requestIdleCallback(ut,{timeout:2400});function pt(S,G,nt,Z,X,H,R,L){L<.004||(S.save(),S.translate(nt,Z),S.rotate(R),S.globalAlpha=t(L),S.drawImage(p[G],-X*.5,-H*.5,X,H),S.restore())}const At=[[884,617],[940,605],[1024,612],[1134,638],[1173,643],[1194,645],[1232,633],[1314,653],[1534,591],[1571,598],[1453,588],[1372,567],[1261,540],[1396,545],[1134,575],[997,576],[550,487],[848,504],[481,501],[330,510],[778,500],[886,496],[1174,434],[1535,441],[1496,410],[1359,452],[1582,450],[1752,515],[1671,508],[730,463],[591,440],[682,452],[287,482]],yt=[[416,1098],[442,1099],[470,1109],[506,1082],[561,1120],[578,1124],[615,1087],[742,1092],[767,1086],[730,1041],[849,1030],[313,951],[347,956],[423,995],[154,1001],[184,990],[718,953],[767,953],[853,947],[574,927],[488,1069],[435,1088],[607,1086],[542,1071],[310,927],[294,931]],Pt=Array.from({length:48},()=>[E(),E(),E(),E()*o]);function St(S){const G=Y(y,.17,3.9),nt=m(8.15,9.18,y),Z=1-m(3.21,3.91,y)+nt,X=S.distance*(1-nt);if(Z<=0)return;const H=S.pointerX;c.save(),r.save();const R=(y<7?y:y-8)*.23;for(let F=0;F<10;F++){const[C,j,g,O]=k[F+22],it=V(C-h*(.011+.009*j)-R*.24-H*g*.018),at=T*(it*2-.5),ht=(.65+j*.32-.11*G-.31*nt+.031*rt(O+h*.21))*w,ct=w*(1.15+.61*j);pt(c,X>.66?4:1,at,ht,ct,ct*(.145+.21*g),x(O)*.114,Z*(.13+.096*g)*(1-X*.4))}for(let F=0;F<5;F++){const[C,j,g,O]=k[F+43],it=T*(1.6-2.2*V(C+h*(.026+.015*g)+R*.93+H*.028)),at=(.79+.16*rt(O+h*.32)-.23*G-.22*nt)*w,ht=w*(1.24+.73*j);pt(r,X>.66?4:0,it,at,ht,ht*(.16+.15*g),.09*rt(O),Z*(.114+.145*g))}S.disappear>.03&&pt(r,2,T*.4,w*.22,T*1.1,w*.54,.05,S.disappear*.55);const L=Y(y,.89,1.88)+Y(y,2.14,2.95)+Y(y,3.18,3.96);L>.002&&(pt(r,1,T*(.55-.38*x(y*5)),w*.5,T*2.2,w*1.4,-.22,L*.43),pt(r,0,T*(.44+.34*x(y*5)),w*.42,T*2.5,w*.86,.18,L*.36)),c.globalCompositeOperation=r.globalCompositeOperation="lighter";const B=S.tall?48:98;for(let F=0;F<B;F++){const[C,j,g,O]=k[F+145],it=V(C-.011*h*(1+g*3)-.032*H*g-G*.068)*T,at=(.04+.96*V(j-.009*h-.08*G+.044*x(O+h*.36)))*w,ht=(.45+.86*g)*Q,ct=F%7?c:r;ct.globalAlpha=Z*(.2+.63*(.5+.5*x(h*(2-g)+O))**2),ct.fillStyle=F%3?"#ffdc9e":"#eefafe",g>.48&&a(ct,F%3?f:M,it,at,12*ht),ct.fillRect(it,at,ht,ht)}if(S.village>.05){const F=S.tall?922:1816,C=S.tall?1705:866,j=N(T/F,w/C),g=(T-F*j)*(S.tall?.5:.51),O=(w-C*j)*(S.tall?.53:.63);(S.tall?yt:At).forEach(([it,at],ht)=>{const ct=it*j+g,xt=at*j+O;if(ct<0||ct>T)return;const gt=.54+.25*rt(h*.71+ht*12)+.12*x(h*2+ht*16);c.globalAlpha=gt*S.village,a(c,f,ct,xt,j*(ht>15?13:26)),c.fillStyle="#ffd599",c.fillRect(ct,xt,1.3*j,1.9*j)})}c.restore(),r.restore()}function Ft(S){const G=S.orbit;if(G<.002)return;c.save(),c.globalCompositeOperation="lighter";const nt=w*(y-3.51);for(let Z=0;Z<390;Z++){const[X,H,R,L]=k[Z],B=T*V(X-.02*x(y*1.5+R)-R*S.pointerX*.025),F=V(H-(.05+.12*R)*nt/w-.0018*R*h)*w,C=G*(.34+.38*(.5+.5*x(.75*h+L*22)))*(1-.64*R),j=(.48+1.3*R)*Q;c.globalAlpha=C,R>.61&&a(c,Z%4?M:v,B,F,j*7),c.fillStyle=Z%4?"#c9e2ea":"#ffe2a4",R>.91?l(c,B,F,j*1.6):c.fillRect(B,F,j,j)}c.restore();for(let Z=0;Z<7;Z++){const[X,H,R,L]=k[Z+7],B=w*(1.1+.83*H),F=(X+.16*x(h*.12+L))*T,C=(V(H*2-y*.28+h*.004)*1.57-.25)*w;pt(c,Z%3?2:3,F,C,B,B*.34,.33*rt(L),G*(.24+.11*R))}}function Ut(S){const G=S.jewel;if(!G){u.length=0;return}const{size:nt,alpha:Z,turn:X,lean:H}=G,R=T*G.x,L=w*G.y,B=w*nt,F=Y(y,4.91,5.96),C=Y(y,4.35,5.75),j=F>.5?f:C>.53?e:M,g=.76+.17*rt(2.8*h+H*3);c.save(),r.save(),c.globalCompositeOperation=r.globalCompositeOperation="lighter";const O=Y(y,3.19,3.92);c.globalAlpha=Z*.29*g,a(c,j,R,L,B*4.28),c.globalAlpha=Z*.19,a(c,F>.45?v:d,R,L,B*2.93),O>.002&&(r.globalAlpha=O*.51,a(r,f,R,L,w*.24),r.globalAlpha=O*.29,a(r,v,R,L,w*.118));const it=Z*m(3.28,3.87,y)*(1-m(5.24,5.89,y));if(it>.003){if(!S.still)for(u.unshift([R,L,h,nt]);u.length>145||u.length&&h-u.at(-1)[2]>1.84;)u.pop();const xt=lt(1,(h-(u.at(-1)?.[2]??h))/1.54),gt=F>.62?"255,190,92":C>.48?"116,255,242":"168,215,255";for(let vt=0;vt<8;vt++){const Mt=(vt-3.5)*.021,bt=c.createLinearGradient(R,L,R,L-.67*w);bt.addColorStop(0,"rgba("+gt+",.34)"),bt.addColorStop(.19,"rgba("+gt+",.68)"),bt.addColorStop(.69,"rgba("+gt+",.19)"),bt.addColorStop(1,"rgba("+gt+",0)"),c.strokeStyle=bt,c.lineWidth=Q*[.5,.8,1.4,4.5,15,1.5,.8,.4][vt],c.globalAlpha=it*[.19,.23,.2,.044,.019,.21,.29,.13][vt],c.beginPath(),c.moveTo(R,L);for(let Tt=1;Tt<47;Tt++){const kt=Tt/46,zt=u[Math.min(u.length-1,K(u.length*kt))],Rt=s(R,zt?.[0]??R,xt*.91),Ct=s(L,zt?.[1]??L,xt*.69),Et=Rt+w*(Mt*(kt+.31)+(.058+.096*kt)*x(6.2*kt+1.32*h+Mt*8+2*y)*tt(kt)),Xt=Ct-w*(.694*kt+Mt*x(kt*4+h));c.lineTo(Et,Xt)}c.stroke()}for(let vt=0;vt<88;vt++){const[Mt,bt,Tt,kt]=k[vt],zt=V(bt+h*(.23+.21*Mt)+.78*y),Rt=u[lt(u.length-1,K(u.length*zt))],Ct=s(R,Rt?.[0]??R,xt*.88)+w*(x(6.1*zt+1.3*h+2*y)*.11*tt(zt)+(Mt-.5)*(.11+.31*zt+.13*Tt)),Et=s(L,Rt?.[1]??L,xt*.68)-w*zt*.64,Xt=Q*(.6+2.3*Tt)*(.91+.3*x(h*4+kt)),Yt=vt%5===0?r:c;Yt.fillStyle=vt%3?"#c0f6ff":"#ffd787",Yt.globalAlpha=it*x($*zt)**.68*(1-zt)*.95,a(Yt,vt%3?j:f,Ct,Et,Xt*9),Tt>.43?l(Yt,Ct,Et,Xt):Yt.fillRect(Ct,Et,Xt,Xt)}}const at=.19+.81*(.5+.5*x(h*2.37+X*2))**5,ht=R+.128*B*rt(X)-.188*B*x(G.flutter),ct=L-B*.15;r.globalAlpha=it*.23*at,a(r,v,ht,ct,B*.72),r.fillStyle="#fff6ce",l(r,ht,ct,B*.012),c.restore(),r.restore(),!S.webgl&&G.scaleAlpha>.001&&(ot||(ot=J()),ot(S,r,R,L,B))}function _t(S){const G=S.jewel;if(!G||y<4.45)return;const nt=T*G.x,Z=w*G.y,X=w*G.radius,H=m(4.45,5.12,y)*(1-m(5.46,5.94,y)),R=m(5.24,5.75,y)*(1-m(6.73,6.97,y));function L(B,F,C,j){if(j<.007||C<=0)return;const g=r;g.save(),g.translate(B,F),g.scale(C,C),g.beginPath(),g.moveTo(0,-1.53),g.bezierCurveTo(.143,-1.18,.954,-.48,.954,.1),g.bezierCurveTo(.954,1.35,-.954,1.35,-.954,.1),g.bezierCurveTo(-.954,-.48,-.143,-1.18,0,-1.53),g.closePath(),g.clip(),g.globalAlpha=j;const O=g.createRadialGradient(-.06,-.12,.04,.02,.14,1.13);O.addColorStop(0,"#b4dce91d"),O.addColorStop(.55,"#2767872d"),O.addColorStop(.78,"#031328b7"),O.addColorStop(.9,"#aff4ffdc"),O.addColorStop(1,"#ebfbff61"),g.fillStyle=O,g.fillRect(-1,-1.6,2,3),g.fillStyle="#e0faffed",g.beginPath(),g.ellipse(-.38,-.56,.08,.24,.48,0,o),g.fill(),g.fillStyle="#ffe3a7c4",g.beginPath(),g.ellipse(.41,.71,.065,.21,-.88,0,o),g.fill(),g.restore()}if(r.save(),R>.002)for(let B=0;B<17;B++){const[F,C,j,g]=Pt[B],O=V(C+.17*h+.42*y),it=nt+X*((F-.5)*1.86+.12*x(h*1.73+g)),at=Z-(1.64+O*3.15)*X,ht=X*(.018+.083*j*j);L(it,at,ht,R*x($*O)*.92)}if(H>.002)for(let B=0;B<48;B++){const[F,C,j,g]=Pt[B],O=V(C+.073*h+.77*y),it=nt+x(g+h*.57)*X*(1-O)*3.04,at=Z+rt(g+h*.57)*X*(1-O)*2.84;L(it,at,Q*(1.43+6*j*j),H*x($*O)**.57)}!S.webgl&&G.dropAlpha>.001&&(r.beginPath(),r.rect(0,0,T,S.surface*w),r.clip(),ft||(ft=window.makeCanvasDrop()),ft(S,r,nt,Z,X,G.dropAlpha)),r.restore()}function mt(S){const G=S.ripple;if(S.lake<.002||!G)return;const nt=h-G.born,Z=G.x*T,X=G.y*w;if(nt>4.2)return;const H=S.lake*(1-m(1.65,3.82,nt));r.save(),r.globalCompositeOperation="lighter",r.save(),r.translate(Z,X),r.scale(1,.214),r.globalAlpha=H*.21*st(-nt*2.3),a(r,v,0,0,w*.55);for(let R=0;R<(S.webgl?0:3);R++){const L=nt-R*.189;if(L<=0||L>3.49)continue;const B=w*(.32*L**.735);r.globalAlpha=H*st(-L*1.67)*(.31+.16*rt(L*17)),r.strokeStyle=R%2?"#a7cada":"#e2f7ff",r.lineWidth=(1.45+1.65*st(-L*1.7))*Q,r.beginPath(),r.arc(0,0,B,0,o),r.stroke()}if(r.restore(),nt<1.02)for(let R=0;R<_.length;R++){const[L,B,F,C]=_[R],j=nt-.078*F;if(j<=0)continue;const g=w*(.152+.48*B),O=j*(g-w*j);if(O<0)continue;const it=(L-.5)*j*w*(.19+C*.52),at=Q*(.46+1.83*B*C),ht=Z+it,ct=X-O+C*.095*it;r.globalAlpha=H*(.26+.55*C)*t(O/(w*.026)),r.fillStyle=R%6?"#c7eeff":"#fff6da",r.beginPath(),r.ellipse(ht,ct,at*.47,at,.8*(L-.5),0,o),r.fill(),a(r,R%6?M:v,ht,ct,at*5)}r.restore()}function dt(S){const G=S.rain;if(G<.008)return;const nt=.151+.054*x(.87*h)+.094*S.pointerX,Z=Math.ceil(lt(S.tall?530:1070,T*w/1170+221)*(.18+.82*G));r.save(),c.save();const X=nt*w/T;for(let H=0;H<Z;H++){const[R,L,B,F]=A[H],C=.28+.72*B,j=L+h*(.73+1.14*C),g=V(j),O=T*(V(R+K(j)*.391+h*.005)-.019-(g-.6)*X),it=w*(g*1.14-.07),at=B>.61?r:c,ht=(.006+.031*C*C)*w;if(at.strokeStyle=H%3?"#e0f5ff":"#adcbdb",at.lineWidth=(.36+1.08*B*B)*Q,at.globalAlpha=G*(.148+.237*B)*(.82+.18*x(5*h+F)),at.beginPath(),at.moveTo(O+ht*nt,it-ht),at.lineTo(O,it),at.stroke(),S.lake>.003&&H<148){const ct=V(L+h*(1.51+B)),xt=V(F*2),gt=(.13+ct)*(2.5+xt*14)*Q;r.strokeStyle="#ccefff",r.lineWidth=(.53+.57*B)*Q,r.globalAlpha=S.lake*G*.59*(1-ct)**1.65,r.beginPath(),r.ellipse(R*T,(.52+.475*xt)*w,gt,gt*(.12+.15*xt),0,0,o),r.stroke()}}c.restore(),r.restore();for(let H=0;H<5;H++){const[R,L,B,F]=Pt[H+14],C=T*(1.46-2*V(R+h*.043));pt(r,1,C,w*(.57+.18*L),T*1.26,w*(.43+.45*B),.13*x(F),G*.17)}}return S=>{(T!==S.width||w!==S.height||b(et-S.progress)>.175)&&(u.length=0),T=S.width,w=S.height,et=y=S.progress,h=S.time,Q=lt(1.7,N(.71,w/813)),p.length||ut(),St(S),Ft(S),Ut(S),_t(S),mt(S),dt(S)}};function J(){const c=h=>Uint8Array.from(atob(h),y=>y.charCodeAt(0)).buffer,r=window.anatomy.scale,i=new Uint16Array(c(r.indices)),a=new Uint16Array(c(r.uv)),l=800,v=l/65535;let f=null;function M(){const h=document.createElement("canvas");h.width=h.height=l;const y=h.getContext("2d",{willReadFrequently:!0});y.imageSmoothingQuality="high",y.drawImage(window.scaleSurface,0,0,l,l),f=y.getImageData(0,0,l,l).data;const Q=document.createElement("canvas");Q.width=Q.height=l/4;const et=Q.getContext("2d");et.imageSmoothingQuality="high",et.drawImage(h,0,0,Q.width,Q.height),y.drawImage(Q,0,0,l,l);const ot=y.getImageData(0,0,l,l).data;for(let ft=0;ft<f.length;ft++)f[ft]+=.67*(f[ft]-ot[ft])}window.scaleSurface.complete&&window.scaleSurface.naturalWidth?M():window.scaleSurface.addEventListener("load",M,{once:!0});const e=new Int16Array(c(r.mesh)),d=new Float32Array(e.length),p=document.createElement("canvas"),u=p.width=p.height=N(512,lt(752,Math.ceil(innerHeight*.92))),A=p.getContext("2d"),k=A.createImageData(u,u),_=new Float32Array(u*u);let T=-1,w=-1;return(h,y,Q,et,ot)=>{const{turn:ft,lean:ut,flutter:pt,scaleAlpha:At}=h.jewel;if(h.time-T>1/25||b(h.progress-w)>.012||h.still){T=h.time,w=h.progress;const Pt=rt(ft),St=x(ft),Ft=rt(ut),Ut=x(ut),_t=rt(pt),mt=x(pt),dt=m(5.33,6.96,h.progress),S=[1+dt*.17,1-.101*dt,1-.296*dt],G=[.29+.71*dt,.54+.21*dt,.94-.56*dt],nt=[1,.775,.415],Z=k.data;Z.fill(0),_.fill(-2);for(let X=0;X<e.length;X+=6)for(let H=0;H<6;H+=3){const R=e[X+H]/32767,L=e[X+H+1]/32767,B=e[X+H+2]/32767,F=Pt*R-St*B,C=St*R+Pt*B,j=Ft*L-Ut*C,g=Ut*L+Ft*C,O=F*_t-j*mt,it=j*_t+F*mt;if(H){const at=1/N(1e-4,I(O,it,g)),ht=b(g)*at,ct=(1-ht)**2,xt=N(0,(-.35*O+.48*it+.8*g)*at*Math.sign(g)),gt=9*e[X]/32767+5*e[X+1]/32767+4*O+3*it+h.time*.8,vt=(.61+.39*rt(gt))**10;d[X+3]=.79+.23*xt,d[X+4]=ct*35+12*vt,d[X+5]=20*N(0,(-.18*O+.25*it+.95*g)*at*Math.sign(g))**96}else{const at=.738*u/(1-.19*g);d[X]=u*.5+O*at,d[X+1]=u*.5-it*at,d[X+2]=g}}for(let X=0;X<i.length;X+=3){const H=i[X]*6,R=i[X+1]*6,L=i[X+2]*6,B=d[H],F=d[H+1],C=d[R],j=d[R+1],g=d[L],O=d[L+1],it=(j-O)*(B-g)+(g-C)*(F-O);if(b(it)<1e-4)continue;const at=N(0,K(lt(B,C,g))),ht=lt(u-1,Math.ceil(N(B,C,g))),ct=N(0,K(lt(F,j,O))),xt=lt(u-1,Math.ceil(N(F,j,O)));for(let gt=ct;gt<=xt;gt++)for(let vt=at;vt<=ht;vt++){const Mt=((j-O)*(vt-g)+(g-C)*(gt-O))/it;if(Mt<0)continue;const bt=((O-F)*(vt-g)+(B-g)*(gt-O))/it;if(bt<0||Mt+bt>1)continue;const Tt=1-Mt-bt,kt=gt*u+vt,zt=Mt*d[H+2]+bt*d[R+2]+Tt*d[L+2];if(_[kt]>=zt)continue;_[kt]=zt;const Rt=H/2,Ct=R/2,Et=L/2,Xt=lt(l-1.001,N(0,(Mt*a[Rt]+bt*a[Ct]+Tt*a[Et])*v-.5)),Yt=lt(l-1.001,N(0,(Mt*a[Rt+1]+bt*a[Ct+1]+Tt*a[Et+1])*v-.5)),Vt=K(Xt),te=K(Yt),ee=Xt-Vt,It=Yt-te,Gt=4*(Vt+l*te),Kt=Gt+4*l,Jt=(Mt*a[Rt+2]+bt*a[Ct+2]+Tt*a[Et+2])/65535,se=m(.946,.993,Jt),Ht=1-m(.006,.014,b(Jt-.986)),qt=se*(29+13*rt(14*zt+2*h.time)),W=4*kt,oe=Mt*d[H+3]+bt*d[R+3]+Tt*d[L+3],Bt=Mt*d[H+4]+bt*d[R+4]+Tt*d[L+4],ne=Mt*d[H+5]+bt*d[R+5]+Tt*d[L+5];for(let Dt=0;Dt<3;Dt++){const $t=(f?s(s(f[Gt+Dt],f[Gt+Dt+4],ee),s(f[Kt+Dt],f[Kt+Dt+4],ee),It):[83,169,217][Dt])*oe*S[Dt]+ne+Bt*G[Dt]+qt*nt[Dt];Z[W+Dt]=s($t,255*nt[Dt],Ht*.84)}Z[4*kt+3]=255}}A.putImageData(k,0,0)}const yt=ot/.738;y.save(),y.globalAlpha=At,y.imageSmoothingQuality="high",y.drawImage(p,Q-yt/2,et-yt/2,yt,yt),h.lake>.6&&(y.globalAlpha=At*h.lake*.34,y.translate(Q,2*h.surface*h.height-et),y.scale(1,-.74),y.drawImage(p,-yt/2,-yt/2,yt,yt)),y.restore()}}})(),(()=>{"use strict";const x=Math.PI*2,rt=I=>Math.max(0,Math.min(1,I)),$=(I,o,t)=>I+(o-I)*t;function b(I){const o=I.getContext("2d");o.scale(I.width/100,I.height/100),o.fillStyle="#ffe9bd",o.strokeStyle="#ffe9bd",o.lineWidth=2.35,o.beginPath(),o.arc(50,50,39.5,.95*Math.PI,2.05*Math.PI),o.stroke(),o.beginPath(),o.arc(50,50,39.5,.25*Math.PI,.75*Math.PI),o.stroke();for(let t of[-1,1]){o.save(),o.translate(50,0),o.scale(t,1);const s=["M0 78 C1 53 10 44 22 40 C34 36 43 30 49 22 C48 36 38 42 25 46 C12 50 7 58 0 78","M6 76 C14 55 20 52 34 47 C27 56 15 58 6 76","M9 77 C15 61 29 57 42 49 C37 65 23 60 9 77","M12 78 Q25 67 35 65 Q30 73 12 78","M0 54 Q-1 43 13 28 Q5 48 0 54"];for(const m of s)o.fill(new Path2D(m));o.restore()}o.fill(new Path2D("M50 14 Q60 27 50 34 Q40 27 50 14 Z M50 78 L52 84 L50 94 L48 84 Z")),document.querySelector("link[rel=icon]").href=I.toDataURL("image/png")}function tt(I){const o=document.createElement("canvas");o.width=o.height=96;const t=o.getContext("2d"),s=t.createRadialGradient(48,48,0,48,48,48);return s.addColorStop(0,"rgba("+I+",.98)"),s.addColorStop(.055,"rgba("+I+",.79)"),s.addColorStop(.17,"rgba("+I+",.25)"),s.addColorStop(.4,"rgba("+I+",.07)"),s.addColorStop(1,"rgba("+I+",0)"),t.fillStyle=s,t.fillRect(0,0,96,96),o}const N=tt("255,177,76"),lt=tt("255,242,202");function K(I,o,t,s,m){I.drawImage(o,t-m*.5,s-m*.5,m,m)}function st(I,o,t,s){I.beginPath(),I.moveTo(o-s,t),I.quadraticCurveTo(o,t-s*.04,o,t-s*1.4),I.quadraticCurveTo(o+s*.02,t,o+s,t),I.quadraticCurveTo(o,t+s*.04,o,t+s*1.4),I.quadraticCurveTo(o-s*.02,t,o-s,t),I.fill()}window.createSky=()=>{b(document.querySelector(".brand-mark"));const I=document.getElementById("lights").getContext("2d"),o=document.getElementById("sparks").getContext("2d"),t=window.makeWeather({far:I,near:o,halo:tt,glow:K,star:st,whiteGlow:lt,goldGlow:N}),s=tt("185,229,247");let m=1,V=1,Y=0;const P=[],E=(c,r,i,a,l,v,f)=>P.push({x:c,y:r,dx:i,dy:a,born:Y,ttl:l,size:v,c:f});let q=-1,J=-1;return{resize(c,r){if(c===m&&r===V)return;m=c,V=r;const i=Math.min(devicePixelRatio,1.6,Math.sqrt(24e5/(c*r)));for(const a of[I,o])a.canvas.width=Math.max(1,Math.round(c*i)),a.canvas.height=Math.max(1,Math.round(r*i)),a.setTransform(i,0,0,i,0,0);P.length=0},move(c,r){Math.hypot(q-c,J-r)<10||P.length>38||(E(c,r,-5+Math.random()*10,14+Math.random()*12,.32+Math.random()*.45,.43+Math.random()*.81,Math.random()<.3?N:s),q=c,J=r)},burst(c,r){for(let i=0;i<16;i++){const a=Math.random()*x,l=15+Math.random()*54;E(c*m,r*V,Math.cos(a)*l,Math.sin(a)*l-17,.42+Math.random()*.92,Math.random()*1.42+.7,i%3===0?s:N)}P.length>128&&P.splice(0,P.length-128)},fireflies(c,r){for(let i=0;i<21;i++){const a=Math.random()*x;P.push({born:Y,x:c*m+Math.cos(a)*9,y:r*V+Math.sin(a)*6,dx:Math.cos(a)*(11+Math.random()*23),dy:-14-Math.random()*28,ttl:2.81+Math.random()*2.1,size:1.32+Math.random()*1.46,c:N,seed:a})}P.length>200&&P.splice(0,P.length-200)},paint(c){Y=c.time;for(const r of[I,o])r.clearRect(0,0,m,V);t(c),o.save(),o.globalCompositeOperation="lighter";for(let r=P.length-1;r>=0;--r){const i=P[r],a=Y-i.born,l=a/i.ttl;if(l>=1||c.still){P.splice(r,1);continue}if(i.seed!==void 0){if(c.progress<9.45){P.splice(r,1);continue}const M=i.x+i.dx*a+16*Math.sin(a*1.85+i.seed),e=i.y+i.dy*a+Math.sin(i.seed+a*2)*12,d=(.23+.77*(.5+.5*Math.sin(4.9*a+i.seed))**2)*Math.sin(Math.PI*l)**.41;o.globalAlpha=d,K(o,N,M,e,i.size*18),o.beginPath(),o.arc(M,e,i.size*.63,0,x),o.fillStyle="#fff49a",o.fill();continue}const v=i.x+i.dx*a,f=i.y+i.dy*a+a*a*18;o.globalAlpha=.8*(1-l),K(o,i.c,v,f,i.size*13),o.fillStyle="#edf7ff",o.fillRect(v,f,i.size,i.size)}o.restore()}}}})(),(()=>{"use strict";const x=n=>document.querySelector(n),rt=n=>[...document.querySelectorAll(n)],$=(n,z=1)=>Math.max(0,Math.min(z,n)),b=(n,z,U)=>{const D=$((U-n)/(z-n));return D*D*(3-2*D)},tt=x("#journey"),N=x("#dragon"),lt=rt(".scene"),K=x(".rail"),st=["月白","鎏金","青玉","朱砂","靛蓝"],I=x("#number"),o=x("#travel"),t=x("#action-hint"),s=x("#advance"),m=x("#palette"),V=matchMedia("(prefers-reduced-motion: reduce)"),Y=matchMedia("(max-aspect-ratio: 9/10), (max-width:650px) and (orientation:portrait)"),P=x("#distance"),E=window.createSky(),q=x("#score"),J=x("#sound"),c=x("#standin"),r=x("#notice"),i=rt("#standin img"),a=x("#rain"),l=x("#plip"),v=matchMedia("(pointer:fine) and (hover:hover)"),f=["none","sepia(.92) saturate(2.2) hue-rotate(-7deg) brightness(1.08)","sepia(.64) hue-rotate(124deg) saturate(1.5)","sepia(.86) saturate(2.5) hue-rotate(-28deg)","sepia(.71) hue-rotate(189deg) saturate(1.65)"],M=x("#exposure"),e={width:1,height:1,ratio:1,tall:0,pointerX:0,pointerY:0,time:0,phase:.08,dt:0,progress:0,noon:0,night:0,paletteIndex:0,still:V.matches},d=x("#projection"),p=x("#gesture"),u=["唤雨","云海","久旱","倾听","赠鳞","凝露","初雨","回音","春水","归云","春天"],[A,k,_,T,w,h,y,Q,et]=["mist","sky","valley","stars","lake","plain","spring","village","veil"].map(n=>document.getElementById(n)),ot=lt.length-1,ft=n=>String(n+1).padStart(2,"0");u.forEach((n,z)=>{const U=document.createElement("button");U.type="button",U.setAttribute("aria-label",n),U.title=n,U.dataset.go=z,U.append(document.createElement("i")),K.append(U)});const ut=rt("[data-go]"),pt=[0,5.2,10.6,16.8,24.05,30.4,36.85,43.1,50.88,56.1,62.35];let At=0,yt=0,Pt=1,St=-1,Ft=0,Ut=0,_t=-1,mt=0,dt=null,S=0,G=-1,nt=0,Z=0,X=null,H=1,R=0,L=0,B=0,F=!1,C=!1,j=0,g=null,O=!0,it=null,at=0;history.scrollRestoration="manual",window.scrollTo(0,0);function ht(n){r.textContent=n,r.classList.add("show"),clearTimeout(nt),nt=setTimeout(()=>r.classList.remove("show"),1590)}function ct(n){G=Math.round(n*Pt),S=G,Math.abs(window.scrollY-G)>.55&&window.scrollTo(0,G)}function xt(){const n=Math.max(1,tt.clientWidth),z=Math.max(1,tt.clientHeight);(e.width!==n||e.height!==z)&&Bt(),e.width=n,e.height=z,e.ratio=n/z,e.tall=Y.matches?1:0,Pt=Math.max(1,(P.offsetHeight-window.innerHeight)/ot);const U=e.progress>=3.87&&e.progress<=7.06;e.macro=U;const D=U?Math.min(2,Math.max(1.59,devicePixelRatio),Math.sqrt(415e4/(n*z))):Math.min(2,devicePixelRatio,Math.sqrt(323e4/(n*z)))*H,wt=Math.max(1,Math.round(n*D)),Zt=Math.max(1,Math.round(z*D));(N.width!==wt||N.height!==Zt)&&(N.width=wt,N.height=Zt),E.resize(n,z),_t=-1,St=-1,It()}function gt(){d.setAttribute("aria-pressed",String(C)),d.title=C?"暂停连播":St===ot?"从头连播":"连续播放",d.setAttribute("aria-label",d.title);const n=St===ot;s.classList.toggle("restart",n),s.setAttribute("aria-label",n?"从头再看一次":"前往下一幕"),t.textContent=n?"再看一次":St===7&&!C?"向下唤雨":C?"下一幕":St===0?e.tall?"上滑探索":"滚动探索":"下一幕"}function vt(n){if(n===St)return;St=n,I.textContent=ft(n);for(const D of ut)+D.dataset.go===n&&!D.classList.contains("brand")?D.setAttribute("aria-current","step"):D.removeAttribute("aria-current");tt.dataset.chapter=n,x("#announcer").textContent=u[n],gt();const z=n<=3||n===9;m.hidden=!z,p.hidden=z;const U=v.matches&&!e.tall;p.textContent=n===7?U?"划过水面":"轻触水面":n===8?"再落一阵雨":n===10?"唤起流萤":""}function Mt(n){vt(Math.round(n)),o.style.transform="scaleX("+n/ot+")",d.style.setProperty("--elapsed",n*360/ot+"deg"),lt.forEach((Lt,Ot)=>{const de=n-Ot,Qt=1-b(Ot===0?.02:.158,Ot===3?.376:Ot===7?.317:.466,Math.abs(de)),re=Qt<.41;if((Lt.inert!==re||!Lt.hasAttribute("aria-hidden"))&&(Lt.inert=re,Lt.setAttribute("aria-hidden",String(re))),!Qt&&Lt.style.visibility==="hidden")return;Lt.style.visibility=Qt?"visible":"hidden",Lt.style.opacity=Qt;const ae=e.still?0:-Math.sign(de)*(1-Qt),fe=[4,5,6].includes(Ot)&&!e.tall?(Ot===5?-1:1)*49*ae:0,ue=Ot===0?1+.19*Math.abs(ae):1+.04*ae;Lt.style.transform="translate3d(calc(-50% + "+fe+"px),calc(-50% + "+58*ae+"px),0) scale("+ue+")",Lt.style.filter=Qt>.99||e.still?"none":"blur("+(1-Qt)*6+"px)"});const z=b(1.29,1.78,n)*(1-b(2.23,2.7,n)),U=b(.33,.97,n),D=b(3.28,3.98,n),wt=b(5.48,6.73,n),Zt=b(7.16,7.59,n),jt=b(7.37,7.965,n),Wt=b(8.32,9.035,n);e.noon=b(.43,1.09,n)*(1-b(2.25,2.89,n)),e.night=b(3.02,3.76,n),e.village=Wt,e.orbit=D*(1-wt);const Nt=U*(1-b(4.04,4.11,n)),he=Zt*(1-b(8.01,8.11,n));if(k.style.opacity=Nt,_.style.opacity=z,T.style.opacity=e.orbit===0?0:D,w.style.opacity=wt*(1-b(7.61,7.68,n)),h.style.opacity=he,y.style.opacity=jt*(1-b(9.04,9.16,n)),Q.style.opacity=Wt,jt>0&&jt<1&&!e.still){const Lt=(111*jt).toFixed(2),Ot="radial-gradient(ellipse at 50% 71%,black "+Math.max(0,Lt-29)+"%,transparent "+(+Lt+19)+"%)";y.style.maskImage=y.style.webkitMaskImage=Ot,y.style.opacity=Math.min(1,jt*2.24)}else y.style.maskImage=y.style.webkitMaskImage="none";const le=b(9.37,9.93,n),pe=b(7.06,7.59,n)*(1-b(7.68,7.995,n));if(M.style.setProperty("--shade",.45*(1-U)+.28*b(2.15,2.8,n)*(1-D)+.19*e.orbit+.19*Wt),M.style.setProperty("--dome",.18+.13*U-.245*z-.245*jt+.37*Wt+.29*le+.24*pe),M.style.setProperty("--halo",.11*(1-D)),et.style.setProperty("--cover",(.76-.12*e.tall)*(1-b(.1,.635,n))),et.style.setProperty("--low",e.tall?.68-.39*e.orbit:.13+.31*le),!e.still)A.style.transform="scale("+(1+.16*b(0,.99,n))+")",k.style.transform="scale("+(1+.108*b(.17,1.59,n)+.05*b(2.11,3.52,n))+") translateX("+-4*b(.61,3.3,n)+"%)",_.style.transform="scale("+(1.015+.089*b(1.31,2.68,n))+")",T.style.transform="scale("+(1.01+.146*b(3.28,6.36,n))+")";else for(const Lt of[A,k,_,T])Lt.style.transform="none";_t=n}function bt(n){let U=b(6.95,7.52,n)*(1-b(7.69,8.44,n));if(it!==null){const D=e.time-it;n<6.85||n>8.77||D>=5.2?it=null:U=Math.max(U,b(0,.46,D)*(1-b(1.91,5.12,D)))}if(e.rain=$(U),F){const D=.89*e.rain;a.muted!==D<.008&&(a.muted=D<.008),(Math.abs(a.volume-D)>.005||D===0&&a.volume)&&(a.volume=D)}}function Tt(n){return .18*n+.82*b(.06,.94,n)}function kt(n){let z=0;for(;z<ot-1&&n>pt[z+1];)z++;return z+Tt($((n-pt[z])/(pt[z+1]-pt[z])))}function zt(n){let z=0,U=pt[ot];for(let D=0;D<18;D++){let wt=(z+U)/2;kt(wt)<n?z=wt:U=wt}return(z+U)*.5}function Rt(){clearTimeout(Z),dt=null,mt=e.progress,C=!1,gt()}function Ct(n=!1){Ht.classList.add("departed"),Bt(),Rt(),(n||e.progress>=9.52)&&(mt=e.progress=0,B=0,ct(0),F&&(q.currentTime=0)),j=zt(e.progress),C=!0,qt.classList.add("departed"),gt(),It()}function Et(n,z=!1){Rt();const U=$(n,ot),D=Math.abs(U-e.progress);e.still||D<.008?(e.progress=mt=U,ct(U)):dt={from:e.progress,to:U,clock:0,duration:!z&&U===8&&e.progress>6.62&&e.progress<7.44?4.45:z?Math.min(1.65,.55+D*1.12):Math.min(3.25,.85+.97*D)},It()}function Xt(){!dt&&!C||(Rt(),G=-1,S=window.scrollY)}function Yt(){const n=window.scrollY;if(Math.abs(n-G)<1.1||dt||C)return;const z=Math.sign(n-S);z&&(G=-1,S=n,mt=$(n/Pt,ot),clearTimeout(Z),Math.abs(mt-Math.round(mt))>.003&&(Z=setTimeout(()=>{const U=z>0?Math.ceil(mt):Math.floor(mt),D=Math.abs(U-mt)<1-Math.min(.048,36/Pt)?U:Math.round(mt);Et(D,!0)},284)),It())}function Vt(n,z,U=0,D=!0){e.ripple={x:n,y:z,born:e.time-U},!(!F||!D||document.hidden)&&(l.volume=.62,l.currentTime=0,l.play().catch(()=>{}))}function te(){O&&(c.hidden=!1,c.style.filter=f[e.paletteIndex],window.placePoses(e,i))}function ee(n){Ft=0;const z=Ut?Math.min(.14,(n-Ut)/1e3):.016;Ut=n,e.dt=z;const U=e.progress;if(C){j+=z;const wt=kt(j);mt=e.progress=e.still?Math.round(wt):wt,ct(e.progress),j>=pt[ot]&&Rt()}else if(dt){dt.clock+=z;const wt=$(dt.clock/dt.duration);e.progress=dt.from+(dt.to-dt.from)*b(0,1,wt),ct(e.progress),wt===1&&(mt=dt.to,dt=null)}else e.progress=e.still?Math.round(mt):U+(mt-U)*(1-Math.exp(-z*12)),Math.abs(e.progress-mt)<18e-5&&(e.progress=mt);const D=e.progress;if(!e.still){const wt=1-Math.exp(-z*3.4);e.pointerX+=(At-e.pointerX)*wt,e.pointerY+=(yt-e.pointerY)*wt,e.time+=z,e.phase=(e.phase+z*(.132+.136*b(.13,.78,D))+Math.min(.033,Math.abs(D-U)*.114))%1}e.intro=e.still||!B?0:Math.pow(1-$((n-B)/1940),3)*(1-b(0,.2,D)),(D>=3.87&&D<=7.06)!==e.macro&&xt(),D!==_t&&Mt(D),bt(D),(D<6.81||D>8.76)&&(e.ripple=null),D>=6.946&&D<7.52&&((!e.ripple||U<6.946)&&Vt(.5,.71,e.still?.32:.013),D<7.29&&!C&&e.time-e.ripple.born>6.7&&Vt(.5,.71,0,!1)),!C&&D<.12&&(!dt||dt.to===0)&&Ht.classList.remove("departed"),!C&&Math.abs(D-7)<.13&&(!dt||dt.to===7)&&qt.classList.remove("departed"),ne(z),window.fly(e),window.scaleFlight(e),e.webgl=!!X,E.paint(e),X?X(e):te(),X&&!e.macro&&!e.still&&H>.64&&!document.hidden&&(R++,L+=z,L>2.32&&(R/L<28&&(H=Math.max(.64,H*.84),xt()),L=0,R=0)),(!e.still||dt||C)&&It()}function It(){!Ft&&!document.hidden&&(Ft=requestAnimationFrame(ee))}function Gt(n){F=n,J.setAttribute("aria-pressed",String(n)),J.title=n?"关闭声音":"开启声音",J.setAttribute("aria-label",J.title)}function Kt(){++at,q.pause(),a.pause(),l.pause()}async function Jt(){const n=++at;Gt(!0);try{l.readyState||l.load(),q.volume=.69,a.volume=e.rain*.89||0,a.muted=!e.rain,await Promise.all([q.play(),a.play()])}catch(z){if(n!==at)return;Kt(),Gt(!1),z.name!=="AbortError"&&ht("请再轻触一次声音按钮")}}function se(){e.progress>=9.52?Ct(!0):Et(Math.floor(e.progress+.47)+1)}ut.forEach(n=>n.addEventListener("click",()=>Et(+n.dataset.go))),s.addEventListener("click",se),d.addEventListener("click",()=>C?Rt():Ct()),m.addEventListener("click",()=>{const n=(e.paletteIndex+1)%st.length;e.paletteIndex=n,m.setAttribute("aria-label","幻化应龙，当前"+st[n]),m.querySelector(".pearl").dataset.ink=n,m.querySelector(".pearl").classList.toggle("amber",n===1),ht(st[n]),It()}),J.addEventListener("click",()=>{F?(Kt(),Gt(!1)):Jt()});const Ht=x("#enter"),qt=x("#release");Ht.addEventListener("click",()=>Ct(!0));const W={x:0,y:0,active:!1,button:null,ox:0,oy:0,rx:0,ry:0,w:0,h:0,px:0,py:0};function oe(){if(!W.button)return;const n=W.button;n.classList.remove("following"),n.style.removeProperty("translate"),W.button=null,tt.classList.remove("tracking")}function Bt(){W.active=!1,oe()}function ne(n){const z=e.progress,U=W.active&&!e.tall&&e.width>e.height?z<.185&&!C&&!Ht.classList.contains("departed")?Ht:Math.abs(z-7)<.151&&!C&&!qt.classList.contains("departed")?qt:null:null;if(W.button!==U){if(oe(),!U)return;W.button=U,U.classList.add("following","visited"),tt.classList.add("tracking"),W.p=z;const Nt=U.getBoundingClientRect();W.w=Nt.width,W.h=Nt.height,W.ox=Nt.left+Nt.width*.5,W.oy=Nt.top+Nt.height*.5,W.rx=W.x,W.ry=W.y}if(!U)return;if(W.p!==z){W.p=z,U.style.removeProperty("translate");const Nt=U.getBoundingClientRect();W.ox=Nt.left+Nt.width*.5,W.oy=Nt.top+Nt.height*.5}const D=e.still||!n?1:1-Math.exp(-n*32),wt=Math.min(e.width-W.w*.5-9,Math.max(9+W.w*.5,W.x)),Zt=Math.min(e.height-W.h*.5-7,Math.max(7+W.h*.5,W.y));W.rx+=(wt-W.rx)*D,W.ry+=(Zt-W.ry)*D;const jt=Math.round((W.rx-W.ox)*10)*.1,Wt=Math.round((W.ry-W.oy)*10)*.1;(jt!==W.px||Wt!==W.py||!U.style.translate)&&(U.style.translate=jt.toFixed(1)+"px "+Wt.toFixed(1)+"px",W.px=jt,W.py=Wt)}function Dt(n){if(n.pointerType!=="mouse"||n.target.closest(".masthead,.deck")||e.width<=e.height){Bt();return}W.active=!0,W.x=n.clientX,W.y=n.clientY,(!W.button||e.still)&&ne(0),It()}window.addEventListener("blur",Bt),qt.addEventListener("click",()=>{qt.classList.add("departed");const n=W.button===qt?$(W.x/e.width):.5,z=W.button===qt?Math.min(.924,Math.max(.564,W.y/e.height)):.695;Bt(),Vt(n,z,e.still?.22:0),e.still||(it=e.time),Et(8)}),tt.addEventListener("pointermove",n=>{Dt(n),At=(n.clientX/e.width-.5)*2,yt=(n.clientY/e.height-.5)*2,!e.still&&n.pointerType==="mouse"&&!n.target.closest(".masthead,.deck")&&(e.progress>6.98&&e.progress<7.23&&yt>.09&&!C?(!e.ripple||e.time-e.ripple.born>.73)&&Vt(n.clientX/e.width,n.clientY/e.height,0,!1):E.move(n.clientX,n.clientY))},{passive:!0}),tt.addEventListener("pointerleave",()=>{At=yt=0,g=null,Bt()}),tt.addEventListener("pointerdown",n=>{n.pointerType!=="mouse"&&Bt(),W.button&&n.target.closest(".masthead,.deck")&&Bt(),!(n.target.closest("button")||n.button!==0)&&(g={x:n.clientX,y:n.clientY})},{passive:!0}),tt.addEventListener("pointercancel",()=>{g=null,At=yt=0,Bt()}),tt.addEventListener("pointerup",n=>{if(n.pointerType!=="mouse"&&(At=yt=0),!g||n.target.closest("button")||Math.hypot(n.clientX-g.x,n.clientY-g.y)>11){g=null;return}if(g=null,W.button&&n.pointerType==="mouse"){W.button.click();return}const z=n.clientX/e.width,U=n.clientY/e.height,D=e.progress;D>6.71&&D<7.49?Vt(z,$(Math.max(.545,Math.min(.953,U))),e.still?.36:0):D>7.49&&D<8.65?e.still?E.burst(z,U):it=e.time:D>9.5?E.fireflies(z,U):E.burst(z,U),It()}),window.addEventListener("scroll",Yt,{passive:!0}),window.addEventListener("wheel",n=>{n.deltaY&&Xt()},{passive:!0}),window.addEventListener("touchmove",Xt,{passive:!0}),window.addEventListener("keydown",n=>{if(!(n.metaKey||n.ctrlKey||n.altKey)&&(n.key==="Tab"&&Bt(),!(["Enter"," "].includes(n.key)&&n.target.closest("button")))){if(n.key===" ")C?Rt():Ct();else if(["PageDown","ArrowDown","ArrowRight"].includes(n.key))Et(Math.min(ot,Math.floor(e.progress+.49)+1));else if(["PageUp","ArrowUp","ArrowLeft"].includes(n.key))Et(Math.ceil(e.progress-.49)-1);else if(n.key==="Home")Et(0);else if(n.key==="End")Et(ot);else return;n.preventDefault()}}),window.addEventListener("resize",()=>{xt(),ct(C||dt?e.progress:mt)}),document.addEventListener("visibilitychange",()=>{Ut=0,document.hidden?Kt():(F&&Jt(),It())});function ie(){O=!0,i[2].src=e.still?"assets/pose-2.webp":"assets/flight.webp",N.hidden=!0,c.hidden=!1,It()}V.addEventListener("change",n=>{e.still=n.matches,e.pointerX=e.pointerY=0,X||ie(),_t=-1,It()});async function $t(){try{X=await window.createYinglong(N)}catch(n){X=null,console.warn(n)}X?(e.time<.85&&e.progress===0&&(B=performance.now()),N.hidden=!1,c.hidden=!0):ie(),_t=-1,It()}N.addEventListener("webglcontextlost",n=>{n.preventDefault(),X=null,ie()}),N.addEventListener("webglcontextrestored",$t),xt(),i.forEach((n,z)=>{n.hidden=z!==0});function ce(){const n=["start","clouds","drought","listen","scale","dew","drop","rain","spring","dusk","end"].indexOf(location.hash.slice(1));n<0||(Rt(),e.progress=mt=n,ct(n),_t=-1,It())}ce(),window.addEventListener("hashchange",ce),document.readyState==="complete"?$t():document.addEventListener("DOMContentLoaded",$t,{once:!0})})();
