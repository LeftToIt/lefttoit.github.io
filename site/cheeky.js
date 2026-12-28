// Built by src/build.py from src/. Do not edit this copy.
(()=>{"use strict";
// Small 2D drawing kit: every shape has a dark outline, a flat colour and one shade. Everything is a function of time t.
const T=window.TT||16,INK='#17161c',Y='#ffd23f',YD='#f2b705',TEAL='#1fb8a6',CORAL='#ff6b57',CREAM='#fff4d9',LAV='#b9a7ff',SKY='#7fd4ff',PINK='#ff9fc0',WHITE='#ffffff',NAVY='#2b3a67',GREEN='#58c26b',WOOD='#c98549',BLUE='#3f7cff';
let cv,g0,g;const PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor;
const cl=(v,a=0,b=1)=>max(a,min(b,v)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)},mod=(a,b)=>((a%b)+b)%b;
const pop=(u,d=.45)=>{if(u<=0)return 0;u/=d;return u>=1.8?1:1-Math.exp(-5.2*u)*cos(9*u)};           // springy arrival, 0 to 1
const hit=(u,k=8,w=22)=>u<0||u>1.4?0:Math.exp(-k*u)*cos(w*u);                                       // a knock that rings and dies away
const beat=t=>abs(sin(PI*t*2));                                                                     // one bob every half second
const since=(t,a)=>mod(t-a,T);                                                                      // time since an event, round the loop
const rnd=i=>mod(sin(i*127.1+311.7)*43758.5453,1);
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mixc=(a,b,u)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(mix(v,b[i],u)).toString(16).padStart(2,'0')).join('')};
let LW=5;
function shape(p,fill,o={}){const lw=o.lw??LW;if(fill){g.fillStyle=fill;g.fill(p)}
  if(o.sh){g.save();g.clip(p);const q=new Path2D();q.rect(-4000,-4000,8000,8000);q.addPath(p,new DOMMatrix([1,0,0,1,o.sh[0],o.sh[1]]));g.fillStyle=o.sc||'rgba(30,16,70,.17)';g.fill(q,'evenodd');g.restore()}
  if(fill&&lw>=3.4&&!o.matt){g.save();g.clip(p);const q=new Path2D(),k=min(3.6,lw*.62);q.rect(-4000,-4000,8000,8000);q.addPath(p,new DOMMatrix([1,0,0,1,k+lw*.3,k+lw*.3]));g.fillStyle='rgba(255,255,255,.40)';g.fill(q,'evenodd');g.restore()}
  if(lw){g.strokeStyle=o.ink||INK;g.lineWidth=lw;g.lineJoin=g.lineCap='round';g.stroke(p)}}
const rr=(x,y,w,h,r,f,o)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);shape(p,f,o);return p};
const ell=(x,y,a,b,f,o={})=>{const p=new Path2D();p.ellipse(x,y,max(.01,a),max(.01,b),o.rot||0,0,2*PI);shape(p,f,o);return p};
const poly=(pts,f,o={})=>{const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));if(!o.open)p.closePath();shape(p,f,o);return p};
const path=(d,f,o)=>{const p=new Path2D(d);shape(p,f,o);return p};
const line=(pts,c=INK,w=LW)=>poly(pts,null,{open:1,ink:c,lw:w});
const curve=(x0,y0,cx,cy,x1,y1,c=INK,w=LW)=>path(`M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`,null,{ink:c,lw:w});
const limb=(x0,y0,cx,cy,x1,y1,c,w)=>{curve(x0,y0,cx,cy,x1,y1,INK,w+8);curve(x0,y0,cx,cy,x1,y1,c,w)};
const at=(x,y,f,o={})=>{g.save();g.translate(x,y);if(o.r)g.rotate(o.r);const s=o.s??1,sx=o.sx??s,sy=o.sy??s;if(abs(sx)>.002&&abs(sy)>.002){g.scale(sx,sy);if(o.a!=null)g.globalAlpha*=o.a;f()}g.restore()};
const word=(s,x,y,size,c=INK)=>{g.fillStyle=c;g.font=`800 ${size}px LTIWords`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
// ---- props used in many places
const coin=(x,y,r=15,spin=0)=>at(x,y,()=>{ell(0,0,r,r,Y,{lw:4,sh:[-3,-3],sc:'rgba(200,110,0,.45)'});if(abs(cos(spin))>.35)word('£',0,1,r*1.25)},{sx:max(.16,abs(cos(spin)))});
const env=(x,y,s=1,c=CREAM,r=0)=>at(x,y,()=>{rr(-22,-15,44,30,5,c,{lw:4,sh:[-3,-4]});line([[-20,-12],[0,4],[20,-12]],INK,4)},{s,r});
const badge=(x,y,ok,s=1,r=0)=>at(x,y,()=>{ell(0,0,26,26,ok?TEAL:CORAL,{sh:[-4,-4]});ok?line([[-11,1],[-3,9],[12,-9]],WHITE,8):(line([[-9,-9],[9,9]],WHITE,8),line([[9,-9],[-9,9]],WHITE,8))},{s,r});
const heart=(x,y,s,c=CORAL)=>at(x,y,()=>path('M0 14C-30 -6 -14 -26 0 -10C14 -26 30 -6 0 14Z',c,{lw:4}),{s});
const puff=(x,y,u,n=6,R=46,c=WHITE)=>{if(u<=0||u>=.5)return;const k=u/.5;for(let i=0;i<n;i++){const a=i/n*2*PI+.4;ell(x+cos(a)*R*ss(k)*1.1,y+sin(a)*R*.7*ss(k),11*(1-k),11*(1-k),c,{lw:3.5})}};
const spark=(x,y,u,n=8,R=60,c=Y)=>{if(u<=0||u>=.4)return;const k=u/.4;for(let i=0;i<n;i++){const a=i/n*2*PI,r0=R*(.35+.65*ss(k)),r1=r0+20*(1-k);line([[x+cos(a)*r0,y+sin(a)*r0],[x+cos(a)*r1,y+sin(a)*r1]],c,6*(1-k)+1)}};
const plant=(x,y,s,t,c=GREEN)=>at(x,y,()=>{for(const[a,h]of[[-.75,46],[.7,50],[-.3,66],[.25,72]]){const w=a+.09*sin(2*PI*t/2+a*3);at(0,-26,()=>path(`M0 0C-16 ${-h*.4} -12 ${-h*.8} 0 ${-h}C12 ${-h*.8} 16 ${-h*.4} 0 0Z`,c,{lw:4,sh:[-4,0]}),{r:w})}path('M-20 -30H20L15 0H-15Z',CORAL,{lw:4,sh:[-5,0]})},{s});
const clock=(x,y,r,t,v=1)=>{ell(x,y,r,r,WHITE,{lw:4.5,sh:[-3,-3]});for(const[l,k]of[[.72,v*4],[.45,v]]){const a=2*PI*t/T*k*2-PI/2;line([[x,y],[x+cos(a)*r*l,y+sin(a)*r*l]],INK,4)}};
// ---- Lefty: yellow over black, big eyes, no mouth
function lefty(o){const{x,y,sq=0,r=0,look=[0,0],happy=0,arms=.2,blink=1,s=1,cover=0,ping=0,air=0}=o;at(x,y,()=>{
  const W=1+sq*.55,H=1-sq;g.scale(W,H);
  // legs
  for(const q of[-1,1])ell(q*17,-3+air*3,12,7,INK,{lw:3});
  const ant=curve(0,-100,-4+r*-20,-122,8+sin(o.t*2*PI)*4-r*30,-134,INK,5);ell(8+sin(o.t*2*PI)*4-r*30,-138,9+ping*4,9+ping*4,ping>.05?CORAL:CREAM,{lw:4});
  if(ping>.05)for(const k of[1,1.6]){g.globalAlpha=ping;ell(8,-138,16*k+14*(1-ping),16*k+14*(1-ping),null,{lw:3.5,ink:CORAL});g.globalAlpha=1}
  const body='M0 -104C34 -104 50 -70 50 -44C50 -14 28 0 0 0C-28 0 -50 -14 -50 -44C-50 -70 -34 -104 0 -104Z',b=new Path2D(body);
  for(const q of[-1,1])if(!cover)at(q*45,-46,()=>ell(q*8,0,14,9,Y,{lw:4.5}),{r:q*(.5-arms*1.5)});
  g.save();g.clip(b);g.fillStyle=Y;g.fillRect(-60,-120,120,130);g.fillStyle='rgba(235,120,0,.28)';const q=new Path2D();q.rect(-90,-150,180,170);q.addPath(b,new DOMMatrix([1,0,0,1,-9,-5]));g.fill(q,'evenodd');
  g.fillStyle='#26242c';g.beginPath();g.moveTo(-60,-31);g.quadraticCurveTo(0,-19,60,-31);g.lineTo(60,10);g.lineTo(-60,10);g.fill();curve(-60,-32,0,-20,60,-32,CREAM,4);g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.ellipse(-24,-86,9,5,-.6,0,7);g.fill();g.restore();
  shape(b,null,{lw:5.5});
  const lx=look[0]*7,ly=look[1]*4;for(const q of[-1,1]){g.fillStyle='#ff8f8f';g.beginPath();g.ellipse(q*33+lx*.6,-46+ly,7,4.5,0,0,7);g.fill();
    if(happy)curve(q*18+lx-9,-55+ly,q*18+lx,-69+ly,q*18+lx+9,-55+ly,INK,6);
    else{g.fillStyle=INK;g.beginPath();g.ellipse(q*18+lx,-59+ly,10,13*blink+.6,0,0,7);g.fill();if(blink>.5){g.fillStyle=WHITE;g.beginPath();g.arc(q*18+lx+3.5,-64+ly,4,0,7);g.arc(q*18+lx-3.5,-54+ly,2,0,7);g.fill()}}}
  if(cover)for(const q of[-1,1]){limb(q*46,-44,q*52,-66,q*18,-60,Y,9);ell(q*18,-60,13,11,Y,{lw:4})}
 },{r,s})}
// ---- pebble people: one round body, top half skin, bottom half clothes (Lefty's family look)
function person(o){const{x,y,s=1,dir=1,skin='#ffcf9f',hair='#3b2417',st=0,top=TEAL,leg=NAVY,ph=null,arms=[.2,.2],happy=0,blink=1,sq=0,r=0,legs=1,mouth=0,sad=0,acc=null}=o;at(x,y,()=>{
  g.scale((1+sq*.5)*dir,1-sq);const w=ph!=null,p=w?ph*2*PI:0,bob=w?abs(cos(p))*-5:0;
  if(legs)for(const q of[-1,1]){const a=w?sin(p+(q>0?PI:0)):0,fx=w?a*21:q*11,fy=w?-max(0,cos(p+(q>0?PI:0)))*11:0;limb(q*8,-24+bob,q*8+fx*.4+(w?5:0),-12,fx,fy-5,leg,9);ell(fx+5,fy-4,11,6.5,INK,{lw:2})}
  g.translate(0,bob);
  const arm=(q,a)=>{const sx=q*27,sy=-50,L=27,ax=w?sin(p+(q>0?0:PI))*17:0;const ex=w?sx*.55+ax:sx+q*cos(a)*L*.8,ey=w?-30:sy+24-sin(a)*L*2.1;limb(sx*(w?.5:.86),sy,w?sx*.6+ax*.5:sx+q*14,w?-36:(sy+ey)/2+5,ex,ey,top,9);ell(ex,ey,7.5,7.5,skin,{lw:3.5})};
  arm(-1,arms[0]);
  const d='M-30 -78C-30 -122 30 -122 30 -78V-38C30 -12 -30 -12 -30 -38Z',b=new Path2D(d);
  g.save();g.clip(b);g.fillStyle=skin;g.fillRect(-40,-130,80,130);g.fillStyle=top;g.fillRect(-40,-60,80,60);if(o.stripe){g.fillStyle=o.stripe;for(const k of[-50,-34])g.fillRect(-40,k,80,8)}
  const q=new Path2D();q.rect(-90,-170,180,190);q.addPath(b,new DOMMatrix([1,0,0,1,-7,-4]));g.fillStyle='rgba(40,10,70,.17)';g.fill(q,'evenodd');
  g.fillStyle=hair;
  if(st===0){g.beginPath();g.ellipse(-3,-109,36,17,-.12,0,7);g.fill()}            // short
  if(st===1){g.fillRect(-40,-130,80,29);g.fillRect(-40,-130,19,72)}                 // bob
  if(st===3){g.beginPath();g.ellipse(-6,-112,34,12,-.2,0,7);g.fill()}
  g.restore();
  shape(b,null,{lw:4.5});
  if(st===2)for(const[a,c,R]of[[-20,-108,13],[0,-116,15],[20,-108,13],[-29,-92,10],[29,-94,9]])ell(a,c,R,R,hair,{lw:4});   // curls
  if(st===3)ell(-20,-120,13,13,hair,{lw:4});                                         // bun
  if(st===4){path('M-33 -92C-34 -130 34 -130 33 -92Z',hair,{lw:4.5,sh:[-6,0]});rr(-36,-97,72,11,5,hair,{lw:4});ell(0,-122,8,8,WHITE,{lw:4})}    // bobble hat
  if(st===5){path('M-32 -94C-32 -128 32 -128 32 -94Z',hair,{lw:4.5});path('M10 -98H48C48 -90 30 -88 10 -90Z',hair,{lw:4})}     // cap
  g.fillStyle=INK;for(const q of[-1,1]){const ex=q*9+9;if(happy)curve(ex-5,-79,ex,-87,ex+5,-79,INK,4);else{g.beginPath();g.ellipse(ex,-81,4,5.5*blink+.4,0,0,7);g.fill()}}
  g.fillStyle='rgba(255,90,90,.45)';for(const q of[-6,24]){g.beginPath();g.ellipse(q,-72,5,3,0,0,7);g.fill()}
  if(mouth)ell(9,-69,4+mouth*2,1.5+mouth*6,'#8c2440',{lw:2.5});else if(sad){curve(4,-66,9,-71,14,-66,INK,3);line([[-6,-89],[3,-93]],INK,3);line([[24,-89],[15,-93]],INK,3)}else curve(5,-70,9,-66,13,-70,INK,3);
  arm(1,arms[1]);if(acc)acc()},{s,r})}

const seg=(t,a,b)=>ss((t-a)/(b-a)),bet=(t,a,b)=>t>=a&&t<b;
const ghostA=(a,f)=>{const o=g.globalAlpha;g.globalAlpha=o*a;f();g.globalAlpha=o};
const txt=(s,x,y,z,c=INK,al='center')=>{g.fillStyle=c;g.font=`800 ${z}px LTIWords`;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y)};
const SIDE={[Y]:'#d98a00',[WHITE]:'#9aa3cf',[CORAL]:'#b23a2c',[TEAL]:'#0f7a6d'};
const outl=(s,x,y,z,c,w=9,al='center',base='middle')=>{const D=Math.max(3,z*.11);g.font=`800 ${z}px LTIWords`;g.textAlign=al;g.textBaseline=base;g.lineJoin='round';g.lineWidth=w;g.strokeStyle=INK;for(let i=D;i>=0;i-=2)g.strokeText(s,x+i*.35,y+i);g.fillStyle=SIDE[c]||'#8d8ba3';for(let i=D;i>0;i-=1)g.fillText(s,x+i*.35,y+i);g.fillStyle=c;g.fillText(s,x,y)};
// Flat characters with a skeleton. KIT VERSION 3.2 (27 Dec 2026): different trousers, shoes and a skirt, a frightened mouth that can't be read as a grin, a thumb on phones.
// What changed: turned three-quarter heads with simple round eyes and a real ear, hair as one solid shape with a shine band, clothes made of separate pieces (collar, sleeve, cuff, hem, turn-up, trainer), ball hands with a thumb.
// Joints have rules: an elbow or knee keeps its side. If a pose must change side, the joint passes through the camera line, so it never spins round. Arms may stretch 4% and no more.
const OL=5,rad=(x,y,a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)],plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],lerp=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)],dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const dark=(c,k=.2)=>mixc(c,'#2a1850',k),lite=(c,k=.3)=>mixc(c,'#ffffff',k);
const HND=window.HND=[];const CHK=window.CHK=[];                                                   // every limb drawn is written down here, so a checker can look for flips and over-reaching
// two bones; k (-1 to 1) is which side the joint sits and how far it has turned towards us
function ik2(a,b,l1,l2,k,name){let d=dist(a,b)||.01;const R=(l1+l2)*1.04,over=d/(l1+l2);if(d>R){b=lerp(a,b,R/d);d=R}CHK.push([name,over,k,a[0],a[1],b[0],b[1]]);const ux=(b[0]-a[0])/d,uy=(b[1]-a[1])/d,L=min(d,(l1+l2)*.9995),m=(l1*l1-l2*l2+L*L)/(2*L)*(d/L),h=Math.sqrt(max(0,l1*l1-min(l1*l1,m*m)));const j=[a[0]+ux*m-uy*h*k,a[1]+uy*m+ux*h*k];CHK[CHK.length-1].push(...j);return{j,b}}
// a tapered tube through three points with flat ends: sleeves and trouser legs
function tube(a,j,b,w0,w1,w2,c,o={}){const n=30,r=o.soft??.36,u=lerp(j,a,r),v=lerp(j,b,r),la=dist(a,u),lm=dist(u,j)+dist(j,v),lb=dist(v,b),q=s=>{const D=(la+lm+lb)*s;return D<la?lerp(a,u,D/(la||1)):D<la+lm?(k=>{const x=lerp(u,j,k),y=lerp(j,v,k);return lerp(x,y,k)})((D-la)/(lm||1)):lerp(v,b,(D-la-lm)/(lb||1))},W=s=>s<.5?mix(w0,w1,s*2):mix(w1,w2,s*2-1);
  const Lf=[],Rt=[];for(let i=0;i<=n;i++){const s=i/n,p=q(s),e=q(max(0,s-.03)),f=q(min(1,s+.03)),l=dist(e,f)||1,nx=-(f[1]-e[1])/l,ny=(f[0]-e[0])/l,w=W(s)/2;Lf.push([p[0]+nx*w,p[1]+ny*w]);Rt.push([p[0]-nx*w,p[1]-ny*w])}
  const p=new Path2D();p.moveTo(...Lf[0]);Lf.forEach(z=>p.lineTo(...z));Rt.reverse().forEach(z=>p.lineTo(...z));if(!o.flat){const an=Math.atan2(Lf[0][1]-a[1],Lf[0][0]-a[0]);p.arc(a[0],a[1],w0/2,an+PI,an,true)}p.closePath();
  shape(p,c,{lw:o.lw??OL,sh:o.sh||[-4,-3],sc:'rgba(30,16,70,.20)',matt:1});return{q,p,end:Math.atan2(b[1]-v[1],b[0]-v[0])}}
// a band across the end of a tube: cuff, turn-up, hem
function band(p,a,w,h,c,o={}){at(p[0],p[1],()=>{rr(-h,-w/2,h,w,o.r??3,c,{lw:OL,sh:[0,-4],matt:1});if(o.rib)for(let y=-w/2+6;y<w/2-3;y+=5.5)line([[-h+3,y],[-3,y]],dark(c,.3),1.8)},{r:a})}
function hand(p,a,type,skin,flip=1,s=1){at(p[0],p[1],()=>{g.scale(s,s*flip);const sh={lw:OL/s,sh:[-3,-3],matt:1};
  if(type==='point'){sticks([[[4,-5],[25,-6],8.6]],skin,s);ell(3,0,12,11.5,skin,sh);line([[8,1],[13,1]],INK,2.6);sticks([[[-1,-9],[5,-13],8]],skin,s);return}
  if(type==='open'){sticks([[[6,-5],[17,-10],8],[[7,0],[20,0],8],[[6,5],[17,10],8],[[-2,-7],[3,-15],8]],skin,s);ell(1,0,11.5,11.5,skin,sh);g.fillStyle=skin;g.beginPath();g.ellipse(6,0,8,8.5,0,0,7);g.fill();return}if(type==='flat'){path('M-9 -8C-2 -13 8 -13 16 -9C22 -6 22 6 16 9C8 13 -2 12 -9 8C-13 4 -13 -4 -9 -8Z',skin,sh);at(-1,-9,()=>path('M-5 3C-4 -6 1 -12 6 -10C10 -8 6 0 6 4Z',skin,{lw:OL/s,matt:1}),{r:type==='open'?.1:.5});g.fillStyle=skin;g.beginPath();g.ellipse(1,-4,7,5,0,0,7);g.fill();return}
  ell(3,0,12.5,12,skin,sh);if(type==='curl'){line([[10,-3.5],[14,-3]],INK,2.6);line([[10,3.5],[14,3]],INK,2.6)}if(type==='grip'){sticks([[[-3,-6],[8,-3],7.4]],skin,s);line([[9,5],[14,4.5]],INK,2.6)}},{r:a})}
function sticks(S,c,s=1){g.lineCap='round';for(const[k,x]of[[INK,OL*2/s],[c,0]])for(const[a,b,w]of S){g.strokeStyle=k;g.lineWidth=w+x;g.beginPath();g.moveTo(...a);g.lineTo(b[0]+.01,b[1]);g.stroke()}}
// a trainer: upper, tongue, toe cap, laces, side stripe, two-part sole
function shoe(p,a,c,o={}){at(p[0],p[1],()=>{if(o.smart){path('M-14 -13L-15 9H31C33 1 25 -4 16 -6C11 -8 9 -11 8 -14Z',c,{lw:OL,matt:1,sh:[0,-5]});path('M-16 9H-3V15H-16ZM6 9H31V13H6Z',INK,{lw:3,matt:1});curve(8,-6,15,-1,24,-1,lite(c,.45),3);return}const w=o.plain?'#fff1b8':WHITE;path('M-13 -12L-15 7H29C31 -1 24 -4 17 -6C12 -8 10 -12 9 -16C3 -13 -7 -12 -13 -12Z',c,{lw:OL,matt:1,sh:[0,-5]});path('M15 -7C24 -6 31 -1 29 7H17C18 1 18 -3 15 -7Z',w,{lw:3.4,matt:1});if(!o.plain){path('M-6 6C-3 -1 2 -5 8 -7L11 -2C6 0 4 3 3 6Z',w,{lw:0,matt:1});for(const[x,y]of[[8,-10],[13,-7]])line([[x-2,y+4],[x+4,y-1]],w,3)}path('M-16 6H30C33 6 33 14 29 14H-13C-18 14 -18 6 -16 6Z',w,{lw:OL,matt:1});line([[-12,10.4],[27,10.4]],o.plain?YD:dark(c,.05),2.6)},{r:a})}
// ---- faces: eyes are plain round dots, close together and low; the mouth is tiny until it has something to say
function mouth(x,y,m,u=0){face(x,y);const open=(w,h,p)=>{g.fillStyle='#7d1f38';g.fill(p);g.save();g.clip(p);g.fillStyle='#ff8590';g.beginPath();g.ellipse(x+1,y+h,w*.66,h*.42,0,0,7);g.fill();g.fillStyle=WHITE;g.fillRect(x-w-2,y-9,w*2+4,7.4);g.restore();shape(p,null,{lw:4})};
  if(m==='yell'){const h=13+6*u;open(12,h,new Path2D(`M${x-11} ${y-4}Q${x} ${y-8} ${x+11} ${y-4}C${x+14} ${y+h} ${x-14} ${y+h} ${x-11} ${y-4}Z`))}
  else if(m==='fear'){const h=9+4*u;open(11,h,new Path2D(`M${x-7} ${y-5}Q${x} ${y-9} ${x+7} ${y-5}L${x+13} ${y+h-2}Q${x+6.5} ${y+h-7} ${x} ${y+h-2}Q${x-6.5} ${y+h-7} ${x-13} ${y+h-2}Z`))}
  else if(m==='side')curve(x+1,y+2,x+6,y-1,x+11,y,INK,4.4);else if(m==='tip'){curve(x-6,y-1,x,y+3,x+7,y-1,INK,4.4);ell(x+5,y+3,3.6,3.8,'#ff8590',{lw:3,matt:1})}
  else if(m==='grin')open(12,10,new Path2D(`M${x-12} ${y-4}Q${x} ${y-1} ${x+12} ${y-4}C${x+11} ${y+12} ${x-11} ${y+12} ${x-12} ${y-4}Z`));
  else if(m==='grit'){rr(x-11,y-5,22,11,5,WHITE,{lw:4,matt:1});line([[x-10,y+.5],[x+10,y+.5]],INK,2);for(const q of[-4.5,0,4.5])line([[x+q,y-4],[x+q,y+5]],INK,2)}
  else if(m==='wow')ell(x,y+2,4.5+2*u,6+3*u,'#7d1f38',{lw:4,matt:1});else if(m==='sad')curve(x-6,y+3,x,y-4,x+6,y+3,INK,4.4);else if(m==='flat')line([[x-5,y],[x+6,y]],INK,4.4);else if(m==='wob')path(`M${x-10} ${y+1}q3.4 -5 6.8 0t6.8 0t6.8 0`,null,{lw:4});else if(m==='smirk')curve(x-5,y+1,x+4,y+4,x+8,y-3,INK,4.4);else if(m==='chew')ell(x,y+1,5+u*2,3+u*3,'#7d1f38',{lw:3.6,matt:1});else path(`M${x-6} ${y-2.5}C${x-5.5} ${y+4.5} ${x+5.5} ${y+4.5} ${x+6} ${y-2.5}`,null,{lw:4.4})}
function eye(x,y,e,bl,lx,ly,k=1,side=1){const Q=x+lx*2.6,W=y+ly*2.6;if(e==='shut'){curve(x-6.5*k,y,x,y+5*k,x+6.5*k,y,INK,4.4*k);return}if(e==='joy'){curve(x-7*k,y+3*k,x,y-8*k,x+7*k,y+3*k,INK,4.8*k);return}if(e==='tight'){line([[x-side*6*k,y-5*k],[x+side*4*k,y],[x-side*6*k,y+5*k]],INK,4.4*k);return}
  if(bl){line([[x-5.5*k,y+1],[x+5.5*k,y+1]],INK,4.4*k);return}
  if(e==='wide'){ell(x,y,9.5*k,10.5*k,WHITE,{lw:3.8*k,matt:1});g.fillStyle=INK;g.beginPath();g.arc(Q+lx*1.6,W+ly*2,4.2*k,0,7);g.fill();return}
  if(e==='half'){g.save();g.beginPath();g.rect(x-12*k,y-1.5*k,24*k,14*k);g.clip();g.fillStyle=INK;g.beginPath();g.arc(Q,y,6*k,0,7);g.fill();g.restore();line([[x-8*k,y-2*k],[x+8*k,y-2*k]],INK,4*k);return}
  g.fillStyle=INK;g.beginPath();g.ellipse(Q,W,5.8*k,6.6*k,0,0,7);g.fill()}
// name: eyes, mouth, brow height, brow tilt
const FACES={panic:['wide','fear',-7,.58],cross:['half','grit',5,-.42],push:['tight','grit',3,-.35],sad:['dot','sad',-2,.42],think:['dot','side',-4,-.05,7],ok:['dot','smile',-2,.08],joy:['joy','grin',-5,.08],calm:['shut','smile',-2,.08],wow:['wide','wow',-8,.14],worry:['wide','wob',-4,.42],aim:['half','flat',3,-.22],fed:['half','flat',1,.02],smug:['half','smirk',-1,-.08],glad:['dot','grin',-5,.08],shout:['dot','yell',-7,.12],poke:['dot','tip',-6,.1],eat:['shut','chew',-2,.05]};
// ---- the person
const LOOK0={skin:'#ffcfa6',hair:'#e2652f',dark:'#a83f1d',shine:'#ff9a63',style:'bun',freckles:1};
// hair is one shape: H.back sits behind the head, H.top over it. All in head space: chin at 0, crown near -100, face turned to the right
const FRINGE={bun:'M-47 -38C-62 -78 -38 -111 6 -111C48 -111 66 -84 57 -47C52 -53 49 -60 46 -69C40 -58 32 -53 22 -50C24 -57 24 -62 23 -68C10 -54 -8 -49 -24 -49C-24 -42 -26 -36 -30 -32Z',
  curls:'M-44 -34C-58 -38 -60 -56 -50 -62C-62 -74 -52 -92 -38 -92C-36 -108 -14 -114 -4 -104C6 -116 28 -112 32 -100C48 -102 60 -88 53 -75C62 -68 58 -56 51 -54C44 -50 38 -55 37 -62C28 -54 16 -56 13 -64C4 -54 -8 -56 -12 -62C-18 -52 -24 -50 -27 -50C-27 -42 -28 -38 -31 -34Z',
  short:'M-45 -36C-58 -74 -40 -106 2 -108C44 -110 62 -88 56 -56C50 -62 46 -68 45 -74C30 -66 0 -64 -22 -66C-26 -58 -26 -44 -30 -34Z',
  bob:'M-50 -14C-64 -74 -40 -111 6 -111C50 -111 64 -84 57 -46C52 -54 50 -60 49 -68C30 -58 -4 -58 -20 -60C-20 -44 -22 -24 -26 -10C-34 -6 -44 -8 -50 -14Z'};
function human(P,o={}){const lk={...LOOK0,...(o.who||{})},ST=lk.style,SK=lk.skin,HR=lk.hair,HD=lk.dark,HH=lk.shine,t=o.t||0,id=o.id||'p';const H=[P.x,P.y],tl=70,S=plus(H,[sin(P.lean)*tl,-cos(P.lean)*tl]),n=[cos(P.lean),sin(P.lean)],M=plus(lerp(H,S,.5),[n[0]*P.bend,n[1]*P.bend]);
  const sp=u=>[(1-u)**2*H[0]+2*u*(1-u)*M[0]+u*u*S[0],(1-u)**2*H[1]+2*u*(1-u)*M[1]+u*u*S[1]],nm=u=>{const a=sp(u-.02),b=sp(u+.02),l=dist(a,b);return[-(b[1]-a[1])/l,(b[0]-a[0])/l]},on=(u,v)=>{const p=sp(u),q=nm(u);return[p[0]+q[0]*v,p[1]+q[1]*v]};
  const top=o.top||TEAL,leg=o.leg||'#3f4f9a',wear=o.wear||lk.wear||'hoodie',tee=wear==='tee',lag=P.lag||0;
  const sN=on(.80,-15),sF=on(.80,16),hN=on(.09,-11),hF=on(.09,11),fn=[P.ax,P.ay-14],ff=[P.bx,P.by-14];
  let hn=[P.lx,P.ly],hf=[P.rx,P.ry];
  const arm=(s,h,k,type,c,wr,nmz)=>{const r=ik2(s,h,46,44,cl(k,-1,1),id+nmz),e=r.j;h=r.b;const a=Math.atan2(h[1]-e[1],h[0]-e[0]),f=k<0?-1:1;if(nmz==='N'||P.front){const q=on(1.0,1),fx=18+cl(P.look,-1,1)*7,cov=p=>{const u=rad(p[0]-q[0],p[1]-q[1],-(P.head+P.lean*.45));return max(0,1-Math.hypot(max(0,abs(u[0]-fx)-22),max(0,abs(u[1]+34)-18))/12)};HND.push([id+nmz,type,a+(wr||0),max(cov(h),cov(lerp(e,h,.5)),cov(e))])}else HND.push([id+nmz,type,a+(wr||0),0]);
    if(tee){tube(s,e,h,19,17,15,SK);const c1=lerp(s,e,.86);hand(h,a+(wr||0),type,SK,f);tube(s,lerp(s,e,.45),c1,26,27,29,c);return h}
    const w=lerp(e,h,.78),cu=lerp(e,h,.80);hand(h,a+(wr||0),type,SK,f);tube(s,e,w,25,24,24,c);band(plus(cu,[cos(a)*3,sin(a)*3]),a,25,10,dark(c,.16),{rib:wear==='hoodie'||wear==='jumper'});return h};
  const cut=lk.cut||'cuffed',KN={};
  const lg=(h,f,a,c,nmz)=>{const an=plus(f,rad(-2,-10,a)),r=ik2(h,an,52,49,-1,id+nmz),k=KN[nmz]=r.j,A=Math.atan2(an[1]-k[1],an[0]-k[0]),e=lerp(k,an,.82);
    if(cut==='skirt'){tube(h,k,an,21,18,14,nmz==='f'?dark(lk.tights||'#5b5678',.18):lk.tights||'#5b5678',{soft:.3});shoe(f,a,lk.shoe||CORAL,{smart:1});return}
    if(cut==='straight'){tube(lerp(k,an,.7),lerp(k,an,.85),an,13,13,13,lk.sock||'#8d8ba3',{flat:1});shoe(f,a,lk.shoe||INK,{smart:1});tube(h,k,lerp(k,an,.95),30,28,30,c,{soft:.3});return}
    tube(lerp(k,an,.6),lerp(k,an,.8),an,14,14,14,lk.sock||WHITE,{flat:1});shoe(f,a,lk.shoe||CORAL);tube(h,k,e,30,27,27,c,{soft:.3});band(plus(e,[cos(A)*3,sin(A)*3]),A,29,11,lite(c,.34))};
  const skirt=()=>{const a=on(.14,-25),b=on(.14,26),n=KN.n,f=KN.f,[l,r]=n[0]<f[0]?[n,f]:[f,n],q=.86,L=lerp(on(0,-16),l,q),Z=lerp(on(0,16),r,q);const sw=(P.lag||0)*10,p=new Path2D();p.moveTo(...a);p.quadraticCurveTo(a[0]-9,mix(a[1],L[1],.5),L[0]-17-sw,L[1]+8);p.quadraticCurveTo((L[0]+Z[0])/2-sw,max(L[1],Z[1])+17,Z[0]+17-sw,Z[1]+8);p.quadraticCurveTo(b[0]+9,mix(b[1],Z[1],.5),...b);p.closePath();shape(p,leg,{lw:OL,sh:[-6,-5],matt:1})};
  const far=()=>{hf=arm(sF,hf,P.eF,P.hF,dark(top,.14),P.wF,'F')},near=()=>{hn=arm(sN,hn,P.eN,P.hN,top,P.wN,'N')};
  {const q=g.getTransform(),W=cv.width/720;for(const[n,f,y]of[['n',P.ax,P.ay],['f',P.bx,P.by]])(window.FEET??=[]).push([id+n,(q.a*f+q.c*y+q.e)/W,(q.b*f+q.d*y+q.f)/W,y,P.wk||0])}
  if(o.back)o.back();const nk=on(1.0,1),ha=P.head+P.lean*.45,HA=f=>at(nk[0],nk[1],f,{r:ha});
  // behind the head: bun, tail, bobble
  if(!P.front)far();
  if(ST==='bun')HA(()=>at(-22,-104,()=>{path('M-5 -4C-26 -8 -24 -38 -2 -38C20 -40 28 -14 10 -2Z',HR,{lw:OL,matt:1,sh:[-4,-4]});curve(-15,-15,-10,-30,4,-31,HH,5);curve(-4,-12,4,-22,14,-17,HD,3);rr(-13,-8,25,11,5,Y,{lw:4,matt:1})},{r:-.2+lag*1.1}));
  if(ST==='bob')HA(()=>path('M-50 -20C-56 0 -40 8 -22 4L-14 -30Z',HD,{lw:OL,matt:1}));
  lg(hF,ff,P.ba,dark(leg,.18),'f');lg(hN,fn,P.aa,leg,'n');
  // hips join the two legs so no gap shows when they part
  {const q=[on(.12,-22),on(-.12,-16),on(-.2,2),on(-.12,14),on(.12,22)];if(cut==='skirt')skirt();else poly(q,leg,{lw:0,matt:1})}
  if(wear==='hoodie'){const h=on(.96,-12);ell(h[0],h[1],27,15,dark(top,.22),{lw:OL,rot:P.lean-.1,matt:1})}
  // body: shoulders are round, the hem is flat
  const B=new Path2D(),b=(u,v)=>on(u,v);B.moveTo(...b(0,-28));B.quadraticCurveTo(...b(.4,-29),...b(.70,-26));B.quadraticCurveTo(...b(.98,-24),...b(1.02,-8));B.lineTo(...b(1.02,9));B.quadraticCurveTo(...b(.98,25),...b(.70,27));B.quadraticCurveTo(...b(.4,30),...b(0,29));B.quadraticCurveTo(...b(-.05,0),...b(0,-28));B.closePath();
  shape(B,top,{lw:0,sh:[-6,-3],sc:'rgba(30,16,70,.20)',matt:1});g.save();g.clip(B);
  if(wear==='hoodie'||wear==='jumper'){poly([on(-.1,-34),on(-.1,34),on(.10,34),on(.10,-34)],dark(top,.16),{lw:0,matt:1});line([on(.10,-34),on(.10,34)],INK,3.6);for(let v=-25;v<28;v+=6)line([on(.0,v),on(.075,v)],dark(top,.34),1.8)}
  if(wear==='hoodie'){poly([on(.10,-10),on(.36,-3),on(.36,17),on(.10,24)],dark(top,.07),{lw:3.6,matt:1})}
  if(wear==='jumper'&&o.stripe)for(const u of[.34,.52])poly([on(u,-36),on(u,36),on(u+.1,36),on(u+.1,-36)],o.stripe,{lw:0,matt:1});
  if(wear==='uniform'){poly([on(1.05,-8),on(.55,4),on(1.05,16)],WHITE,{lw:3.6,matt:1});poly([on(.96,1),on(.66,-1),on(.56,4),on(.66,9),on(.96,8)],o.tie||CORAL,{lw:3,matt:1});for(const u of[.18,.36])ell(...on(u,5),3.4,3.4,Y,{lw:2.6,matt:1});poly([on(.05,-34),on(.05,34)],null,{lw:3,open:1})}
  if(o.badge)at(...on(.44,3),()=>o.badge(),{r:P.lean});
  g.restore();shape(B,null,{lw:OL});
  if(wear==='hoodie')for(const v of[-1,13]){const s=on(.93,v),l=23+(v>0?3:0),e=[s[0]+sin(-lag*1.4)*l,s[1]+cos(lag)*l];line([s,e],INK,7);line([s,e],WHITE,3.6);ell(e[0],e[1],3,3,WHITE,{lw:2.6,matt:1})}
  // collar ring hides the neck
  {const a=on(1.03,-14),c=on(.90,3),d=on(1.03,19);path(`M${a}Q${c} ${d}`,null,{lw:15});path(`M${a}Q${c} ${d}`,null,{lw:6.4,ink:wear==='uniform'?WHITE:dark(top,.3)})}
  // head
  HA(()=>{const L=cl(P.look,-1,1)*7,fx=18+L,[ey,mo,bh,ba,up=0]=FACES[P.face]||FACES.ok,ly=P.ly2||0;
    const hd=new Path2D('M-42 -50C-44 -86 -20 -98 6 -98C38 -98 53 -80 53 -50C53 -20 36 -3 6 -3C-22 -3 -41 -18 -42 -50Z'),hair=ST==='hat'||ST==='cap'?new Path2D('M-46 -34C-54 -66 -44 -90 -30 -92H52C56 -80 58 -68 55 -56C48 -62 46 -68 45 -72H-20C-24 -62 -25 -44 -30 -32Z'):new Path2D(FRINGE[ST]||FRINGE.bun);
    g.fillStyle=SK;g.fill(hd);g.save();g.clip(hd);g.fillStyle=dark(SK,.15);{const z=new Path2D();z.rect(-120,-160,260,260);z.addPath(hd,new DOMMatrix([1,0,0,1,-5,-6]));g.fill(z,'evenodd')}g.translate(1.5,7);g.fill(hair);g.restore();
    g.fillStyle='rgba(255,92,84,.38)';for(const[s,r]of[[-24,8.5],[23,6]]){g.beginPath();g.ellipse(fx+s,-23,r,r*.8,0,0,7);g.fill()}
    if(lk.freckles){g.fillStyle='rgba(160,66,24,.6)';for(const[a,b]of[[-27,-25],[-22,-21.5],[-19,-26]]){g.beginPath();g.arc(fx+a,b,1.5,0,7);g.fill()}}
    if(o.tired){g.fillStyle=dark(SK,.22);for(const s of[-1,1]){g.beginPath();g.ellipse(fx+s*13,-34,9,5,0,0,7);g.fill()}}
    shape(hd,null,{lw:OL});if(lk.stubble){g.save();g.clip(hd);g.fillStyle='rgba(60,40,60,.22)';g.beginPath();g.moveTo(-60,-22);g.quadraticCurveTo(-8,-30,fx-14,-30);g.quadraticCurveTo(fx,-33,fx+14,-30);g.quadraticCurveTo(50,-30,70,-22);g.lineTo(70,20);g.lineTo(-60,20);g.fill();g.restore();shape(hd,null,{lw:OL})}
    // hair and its one band of shine
    g.fillStyle=HR;g.fill(hair);g.save();g.clip(hair);if(ST!=='hat'&&ST!=='cap'){g.strokeStyle=HH;g.lineWidth=8;g.lineCap='butt';g.beginPath();g.moveTo(-60,-66);g.bezierCurveTo(-48,-100,30,-106,64,-78);g.stroke();g.lineWidth=3;g.beginPath();g.moveTo(-60,-56);g.bezierCurveTo(-46,-92,30,-97,64,-70);g.stroke()}g.restore();shape(hair,null,{lw:OL});
    if(ST==='bun'){at(17,-109,()=>path('M-4 3C-2 -10 6 -16 13 -13C12 -5 8 0 4 3Z',HR,{lw:4.2,matt:1}),{r:lag*.8});at(-36,-30,()=>path('M-5 -8C-10 4 -7 16 0 20C2 12 4 2 4 -8Z',HR,{lw:4.2,matt:1}),{r:-lag*.9})}
    if(ST==='short')at(10,-107,()=>path('M-12 3C-12 -8 -6 -13 -2 -12C-2 -7 0 -5 2 -3C4 -11 11 -14 16 -11C15 -4 12 0 9 3Z',HR,{lw:4.2,matt:1}),{r:lag*.7});
    if(ST==='hat'){const c=lk.hat||CORAL;ell(-4-lag*9,-131,15,15,WHITE,{lw:OL,sh:[-4,-4],matt:1});path('M-46 -72C-50 -132 58 -132 55 -72Z',c,{lw:OL,sh:[-7,-3],matt:1});for(const[a,m,b]of[[-26,-104,-22],[2,-112,4],[30,-104,30]])curve(a+(a<0?10:a>10?-10:0),-114,a,m+8,b,-82,dark(c,.25),3.6);rr(-51,-83,112,22,10,lk.band||Y,{lw:OL,sh:[0,-6],matt:1});for(let x=-40;x<56;x+=11)line([[x,-78],[x,-66]],dark(lk.band||Y,.2),3)}
    if(ST==='cap'){const c=lk.hat||NAVY;path('M-48 -74C-52 -120 60 -124 56 -78Z',c,{lw:OL,sh:[-7,-4],matt:1});path('M-46 -76C-10 -88 30 -88 58 -80C74 -76 78 -66 72 -62C44 -72 -10 -72 -46 -64Z',dark(c,.25),{lw:OL,matt:1});ell(24,-97,7.5,7.5,Y,{lw:3.6,matt:1})}
    // ear: open on the cheek side, small fold inside
    {const X=-34,Yy=-34;g.fillStyle=SK;g.beginPath();g.ellipse(X,Yy,14,15,-.1,0,7);g.fill();g.save();const e=new Path2D();e.ellipse(X,Yy,14,15,-.1,0,7);g.clip(e);g.fillStyle=dark(SK,.15);g.beginPath();g.ellipse(X+7,Yy+6,14,14,0,0,7);g.fill();g.fillStyle=SK;g.beginPath();g.ellipse(X+3,Yy-1,13,13,0,0,7);g.fill();g.restore();g.strokeStyle=INK;g.lineWidth=OL;g.lineCap='round';g.beginPath();g.ellipse(X,Yy,14,15,-.1,.95,5.35);g.stroke();line([[X-7,Yy-3],[X+5,Yy-1]],INK,3.4);line([[X,Yy-2],[X-2,Yy+6]],INK,3.4);if(lk.earring)ell(X-3,Yy+17,3.6,3.6,Y,{lw:3,matt:1})}
    if(lk.glasses){for(const s of[-1,1])ell(fx+s*14.5,-42,14,14,'rgba(255,255,255,.22)',{lw:4.2,matt:1});line([[fx-1.5,-44],[fx+1.5,-44]],INK,4.2);line([[fx-29,-45],[-28,-44]],INK,4.2)}
    for(const s of[-1,1]){eye(fx+s*13.5,-41,ey,o.blink,cl(P.look,-.7,.8),up?min(ly,-.7):ly,1,s);at(fx+s*13.5,-55+bh-(s>0?up:0),()=>line([[-5.5,.8],[5.5,-.4]],INK,4.6),{r:s*ba})}
    mouth(fx+1,-25+(ey==='wide'?2:0),mo,abs(sin(t*9)));
    if(o.cross)at(fx-34,-64,()=>{for(let i=0;i<4;i++)at(0,0,()=>curve(3,-9,3,-3,9,-3,'#d43c4a',3.6),{r:i*PI/2})},{s:1+.1*sin(t*12)});
    if(o.sweat)for(let i=0;i<3;i++){const u=mod(t*1.6+i/3,1);at(-50-22*u,-78-20*sin(u*2.4)+i*14,()=>path('M0 -8C6 0 5 6 0 6C-5 6 -6 0 0 -8Z','#9be1ff',{lw:3,matt:1}),{s:.95*(1-u)+.25,r:-.8})}});
  if(P.front)far();if(o.mid)o.mid(hn,hf);near();if(o.fore)o.fore(hn,hf)}
// ---- Lefty: the same pebble; arms start at the edge of the body and gloves are balls with a thumb
// Lefty is LEFT-HANDED (27 Dec 2026). Lefty always faces us, so Lefty's own left hand is the one on the RIGHT of the screen: rx,ry,hF,eF as drawn, but lx,ly,hN,eN once the drawing is flipped (dir -1). leftPose() below sorts that out.
const LFT=window.LFT=[];const busy=(h,y,P)=>/point|grip/.test(h)?2:h!=='curl'||y<P.y-40?1:0;
// clothes for the season: seasonOf(month 1-12). Winter: scarf. Summer: sunglasses. Spring and autumn: rain hat
const seasonOf=m=>m===12||m<3?'winter':m<6?'spring':m<9?'summer':'autumn',SCARF=['#58c26b','#fff4d9'];
// the scarf and the sunglasses are drawn the same as on the energy house (its cast.js, lefty()): one Lefty everywhere
// plain green wool just under the cheeks (stripes round the body look like teeth), a knot and a short striped end on Lefty's left, the right of the screen
function scarf(t,lag=0,c=SCARF,k=1,flip=0){if(k<.02)return;g.save();if(flip){g.scale(-1,1);lag=-lag}g.translate(0,-38);g.scale(mix(1.25,1,k),k);g.translate(0,-12);const sh={lw:OL,matt:1,sh:[-3,-6],sc:'rgba(0,60,50,.28)'};
  path('M-53 0Q0 24 53 0L57 10L52 21Q0 50 -52 21L-57 10Z',c[0],sh);curve(-50,12,-20,27,12,25,INK,3.4);curve(40,16,46,14,51,10,INK,3.4);
  at(30,21,()=>{for(const x of[-9,0,9]){line([[x,40],[x*1.1,50]],INK,9);line([[x,40],[x*1.1,50]],c[1],3.6)}const p=new Path2D('M-10 0L-14 42C-6 45 6 45 14 42L10 0Z');shape(p,c[0],sh);g.save();g.clip(p);g.fillStyle=c[1];g.fillRect(-20,14,40,7.5);g.fillRect(-20,29,40,7.5);g.restore();shape(p,null,{lw:OL});
    path('M-14 -9C-6 -14 9 -13 14 -7C17 0 14 10 7 12C-3 14 -13 11 -15 4C-16 0 -16 -6 -14 -9Z',c[0],sh);curve(-6,5,1,2,4,-6,INK,3.4)},{r:-.04+.05*sin(t*2.2)+lag*.6});g.restore()}
// a rain hat for spring and autumn: the aerial pokes through the top, the brim stays clear of the eyes
function rainHat(lx,lag=0,c=SCARF,k=1){if(k<.02)return;at(lx*.35,-93,()=>{path('M-37 4C-36 -20 -20 -33 1 -33C22 -33 36 -20 38 4Z',c[0],{lw:OL,matt:1,sh:[-6,-3]});curve(-22,-10,-17,-22,-7,-26,lite(c[0],.55),5);path('M-37 -5C-14 2 16 2 37.5 -5L38 4H-37Z',c[1],{lw:4,matt:1});path('M-36 1C-14 7 16 7 37 1C46 4 55 8 60 13C40 19 -40 19 -60 13C-54 8 -45 4 -36 1Z',c[0],{lw:OL,matt:1,sh:[0,-4]})},{r:-lag*.12,s:.86*k})}
// sunglasses: u 1 over the eyes, 0 pushed up on the forehead so the eyes can act. The arms of the glasses follow the head's turn
function shades(lx,u=1){at(lx*mix(.3,1,u),mix(-85,-60,u),()=>{const n=mix(.82,1,u),e=47/n,z=lx/n;g.scale(n,mix(.7,1,u));if(u>.7)for(const s of[-1,1])if(e-s*z>30)line([[s*29,-6],[s*e-z,-3]],INK,5.4);lenses()})}
// held by one end in the left hand h, swung round by a; a=0 is level with the eyes
const shadesHeld=(h,a,s=1)=>at(h[0],h[1],()=>at(-54,2,()=>{line([[29,-6],[50,-3]],INK,5.4);line([[-29,-6],[-45,-3]],INK,5.4);lenses()}),{r:a,s});
function lenses(){curve(-8,-6,0,-10,8,-6,INK,6.4);for(const s of[-1,1])at(s*17.8,0,()=>{path('M-16 -11C-8 -14 8 -14 16 -11C18 6 11 14 0 14C-11 14 -18 6 -16 -11Z',INK,{lw:2,matt:1});line([[-9,4],[-2,-7]],WHITE,4.8);line([[-1.6,5],[3.2,-2.6]],WHITE,3)})}
function leftyRig(P,o={}){const t=o.t||0,id=o.id||'l',M=g.getTransform(),fl=M.a*M.d-M.b*M.c<0,B=[P.x,P.y],lift=P.rot||0,sq=P.sq||0,W=1+sq*.55,Hh=1-sq,loc=(x,y)=>plus(B,rad(x*W,(y+50)*Hh,lift));
  const arm=(s,h,k,type,nz)=>{const a=loc(s*43+(s<0?(P.tuck||0)*62:0),-42+(s<0?(P.tuck||0)*8:0)),r=ik2(a,h,29,27,cl(k,-1,1),id+nz),e=r.j;h=r.b;const an=Math.atan2(h[1]-e[1],h[0]-e[0]);if(s<0||P.front){const cov=p=>{const u=rad(p[0]-B[0],p[1]-B[1],-lift);return max(0,1-Math.hypot(max(0,abs(u[0]/W-P.look*13)-24),max(0,abs(u[1]/Hh+8)-10))/9)};HND.push([id+nz,type,an,max(cov(h),cov(lerp(e,h,.5)),cov(e))])}else HND.push([id+nz,type,an,0]);tube(a,e,lerp(e,h,.9),13,12,12,Y,{soft:.5,sh:[-2,-2]});band(lerp(e,h,.86),an,17,6,WHITE);hand(h,an,type,WHITE,k<0?-1:1,.86)};
  const leg=(s,f,a,nz)=>{const h=loc(s*17,-6),an=plus(f,[-1,-20]),r=ik2(h,an,19,18,-1,id+nz);tube(h,r.j,an,13,12,12,'#34323c',{soft:.5,sh:[-2,-2]});at(f[0],f[1]-13*.92,()=>shoe([0,0],a,Y,{plain:1}),{s:.92})};
  if(!P.front)arm(1,[P.rx,P.ry],P.eF,P.hF,'F');leg(1,[P.bx,P.by],P.ba,'f');leg(-1,[P.ax,P.ay],P.aa,'n');
  g.save();g.translate(...B);g.rotate(lift);g.scale(W,Hh);g.translate(0,50);const lag=P.lag||0,ax=8-lag*34,ay=-134+abs(lag)*8;path(`M0 -101Q${-4-lag*6} -122 ${ax} ${ay}`,null,{lw:5.4});const pg=o.ping||0;ell(ax,ay-3,9+pg*4,9+pg*4,pg>.05?CORAL:CREAM,{lw:4.6,sh:[-2,-2],matt:1});if(pg>.05)for(const k of[1,1.6]){g.globalAlpha=pg;ell(ax,ay-3,16*k+14*(1-pg),16*k+14*(1-pg),null,{lw:3.5,ink:CORAL});g.globalAlpha=1}
  const b=new Path2D('M0 -104C34 -104 50 -70 50 -44C50 -14 28 0 0 0C-28 0 -50 -14 -50 -44C-50 -70 -34 -104 0 -104Z');g.save();g.clip(b);g.fillStyle=Y;g.fillRect(-60,-120,120,130);g.fillStyle='rgba(235,120,0,.34)';const q=new Path2D();q.rect(-90,-150,180,170);q.addPath(b,new DOMMatrix([1,0,0,1,-8,-4]));g.fill(q,'evenodd');g.fillStyle='#26242c';g.beginPath();g.moveTo(-60,-31);g.quadraticCurveTo(0,-19,60,-31);g.lineTo(60,10);g.lineTo(-60,10);g.fill();curve(-60,-32,0,-20,60,-32,CREAM,4.6);
  g.strokeStyle='#fff3b0';g.lineCap='round';g.lineWidth=7.5;g.beginPath();g.moveTo(-36,-66);g.quadraticCurveTo(-32,-82,-22,-91);g.stroke();g.beginPath();g.moveTo(-12,-96);g.lineTo(-11.6,-96.2);g.stroke();g.strokeStyle='rgba(255,255,255,.26)';g.lineWidth=4.4;g.beginPath();g.moveTo(-37,-19);g.quadraticCurveTo(-31,-11,-20,-7);g.stroke();g.restore();shape(b,null,{lw:OL+.8});
  const lx=P.look*13,ly=P.ly2||0;face(lx,-38);g.fillStyle='rgba(255,110,90,.6)';for(const s of[-1,1]){g.beginPath();g.ellipse(lx+s*30,-45,7,4.8,0,0,7);g.fill()}
  for(const s of[-1,1]){const x=lx+s*16*(s>0&&P.look>0?.94:1),e=P.face;if(e==='dot'&&!o.blink){g.fillStyle=INK;g.beginPath();g.ellipse(x+cl(P.look,-.7,.7)*3,-60+ly*3,8.6,11,0,0,7);g.fill();g.fillStyle=WHITE;g.beginPath();g.arc(x+cl(P.look,-.7,.7)*3+2.8,-64.5+ly*3,3.1,0,7);g.fill()}else eye(x,-60,e,o.blink,cl(P.look,-.7,.7),ly,1.4,s);if(P.brow)at(x,-80,()=>line([[-7,0],[7,0]],INK,5),{r:s*P.brow})}
  const wr=o.wear||{winter:{scarf:1},summer:{shades:P.face==='dot'?1:0},spring:{hat:1},autumn:{hat:1}}[o.season||window.CHEEKY_SEASON||seasonOf(new Date().getMonth()+1)]||{};if(wr.scarf)scarf(t,lag,o.scarf||SCARF,wr.scarf,fl);if(wr.hat)rainHat(lx,lag,o.scarf||SCARF,wr.hat);if(wr.shades!=null)shades(lx,wr.shades);g.restore();if(wr.held)shadesHeld(...wr.held);
  {const F=busy(P.hF,P.ry,P),N=busy(P.hN,P.ly,P);LFT.push([id,fl?N:F,fl?F:N])}
  if(P.front)arm(1,[P.rx,P.ry],P.eF,P.hF,'F');if(o.mid)o.mid();arm(-1,[P.lx,P.ly],P.eN,P.hN,'N');if(o.fore)o.fore()}
// ---- blending key poses
const EASE={io:u=>u<.5?4*u*u*u:1-(-2*u+2)**3/2,out:u=>1-(1-u)**3,in:u=>u*u*u,back:u=>1+2.4*(u-1)**3+1.4*(u-1)**2,lin:u=>u,hold:u=>u<1?0:1};
function blend(K,t){let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1];if(!b)return{...a[1]};const d=b[3]||(b[0]-a[0]),s=b[0]-d,u=EASE[b[2]||'io'](cl((t-s)/d)),o={};for(const k in a[1]){const p=a[1][k],q=b[1][k];o[k]=typeof p==='number'?mix(p,q,u):(u>.5?q:p)}return o}
const LATE={lx:.035,ly:.035,rx:.05,ry:.05,head:.06,look:.02,lean:0};
function posed(K,t){const o=blend(K,t),A=blend(K,t-.04),B=blend(K,t-.07),C2=blend(K,t-.14);for(const k of['lx','ly','rx','ry'])o[k]=A[k];o.head=B.head;o.lag=cl((o.x-C2.x)*.012+(C2.lean-o.lean)*-.9+(B.head-o.head)*.6,-.9,.9);return o}
const PZ={x:0,y:-118,lean:.03,bend:0,head:0,look:.2,lx:-31,ly:-86,rx:34,ry:-88,ax:-15,ay:0,aa:0,bx:17,by:0,ba:0,eN:1,eF:1,hN:'curl',hF:'curl',wN:0,wF:0,face:'ok',front:0};
const LZ={x:0,y:-85,rot:0,sq:0,look:.3,lx:-68,ly:-34,rx:68,ry:-34,ax:-17,ay:0,aa:0,bx:17,by:0,ba:0,eN:1,eF:-1,hN:'curl',hF:'curl',face:'dot',brow:0,front:0,tuck:0};
const pz=(o,b=PZ)=>({...b,...o}),lz=o=>({...LZ,...o});
// Lefty's pose by Lefty's OWN hands, in screen terms: left:[x,y,hand,elbow] is on the right of the screen (x above 0), right:[...] on the left (x below 0). Elbow 1 raised, -1 hanging. Give the same dir to lefty2
const leftPose=({left,right,...o}={},dir=1)=>{const L=left||[68,-34],R=right||[-68,-34],l=[L[0],L[1],L[2]||'curl',L[3]??(L[1]<-60?1:-1)],r=[R[0],R[1],R[2]||'curl',-(R[3]??(R[1]<-60?1:-1))];return lz(dir>0?{...o,rx:l[0],ry:l[1],hF:l[2],eF:l[3],lx:r[0],ly:r[1],hN:r[2],eN:r[3]}:{...o,lx:-l[0],ly:l[1],hN:l[2],eN:-l[3],rx:-r[0],ry:r[1],hF:r[2],eF:-r[3]})};
// putting the sunglasses on, u 0 to 1 over about 1.2 s: the left hand lifts them by one end, swings them in over the eyes, pushes, lets go
// use as: const w=shadesOn(u);lefty2(w.P,{t,wear:w.wear},x,y,s)
function shadesOn(u,o={}){const a=ss(u/.3),b=ss((u-.28)/.24),c=ss((u-.68)/.3),n=u>.5?hit((u-.5)*1.2,9,20):0,h=c>0?[mix(56,68,c)+16*sin(PI*c),mix(-97,-34,c)]:[mix(mix(68,78,a),56,b),mix(mix(-34,-92,a),-97,b)];
  return{P:leftPose({look:.1,sq:.05*n,front:u>.02&&u<.9?1:0,...o,left:[...h,u<.7?'grip':'curl',c>0?mix(1,-1,ss((c-.35)/.4)):mix(-1,1,ss(a*1.6))]}),wear:u>=.55?{shades:1}:u>.02?{held:[h,mix(2.1,0,b),mix(.8,1,b)]}:{}}}
// a run: feet circle, arms swing the other way
function runP(P,ph,k=1,T=1){const a=ph*2*PI,f=q=>{const c=cos(a+q),s=sin(a+q);return[c*40*T,-max(0,s)*34*T,s>0?.9*s:-.25*max(0,c)]},A=f(0),B=f(PI);const r={ax:A[0],ay:A[1],aa:A[2],bx:B[0],by:B[1],ba:B[2],y:P.y-6*abs(sin(a))*T,lx:P.x-6-cos(a)*54*T,ly:P.y-34*T-10*cos(a)*T,rx:P.x+8+cos(a)*54*T,ry:P.y-34*T+10*cos(a)*T};const o={...P};for(const q in r)o[q]=mix(P[q],r[q],k);return o}

// Shared parts for the flat adverts: colour that can drain away, shots that cut, a walk whose feet stay planted, close-ups, a coin with legs.
let GREY=0;const GR='#8b90a8';
const lum=c=>{const h=hex(c);return(h[0]*.3+h[1]*.59+h[2]*.11)/255};const QC={};
function q(c){if(GREY<=0)return c;const k=c+GREY.toFixed(2);if(QC[k])return QC[k];const l=lum(c),t='#'+[.86,.89,1].map(v=>Math.round(cl((.27+l*.70)*v)*255).toString(16).padStart(2,'0')).join('');return QC[k]=mixc(c,t,GREY)}
const fill=c=>{g.fillStyle=q(c);g.fillRect(-400,-400,1600,2200)};
const box=(x,y,w,h,r,c,o={})=>rr(x,y,w,h,r,q(c),{matt:1,lw:5.5,...o});
// a walk: the foot on the ground moves back exactly as fast as the ground, so nothing slides
function walkP(P,d,A=34,k=1){const ph=d/(4*A),f=o=>{const u=mod(ph+o,1);if(u<.5)return[A-4*A*u,0,u<.08?-.3*(1-u/.08):u>.4?(u-.4)*3.2:0];const v=(u-.5)*2,e=v*v*(3-2*v);return[-A+2*A*e,-24*sin(PI*v)**1.1,mix(.34,-.3,ss(v*1.15))]},a=f(0),b=f(.5),w=cos(2*PI*ph)*1.25,r={ax:a[0]+2,ay:a[1],aa:a[2],bx:b[0]+4,by:b[1],ba:b[2],y:P.y+3.4*cos(4*PI*ph+.5),head:P.head+.03*cos(4*PI*ph-.4),lx:P.x-6-w*36,ly:P.ly-3-9*abs(w),rx:P.x+14+w*36,ry:P.ry-3-9*abs(w)},o={...P};for(const n in r)o[n]=mix(P[n],r[n],k);o.lag=(P.lag||0)+.10*sin(4*PI*ph);o.wk=k>.02?1:0;return o}
const blinkAt=(t,s=0)=>{const u=t+s*2.3+7,i=floor(u/3.6);return bet(mod(u,3.6),.3+2.6*rnd(i+s*5),.4+2.6*rnd(i+s*5))};                      // irregular gaps, 1 to 6 seconds
// people stand at (x,y); dir -1 faces left
// nobody stands dead still: a slow breath and a small sway, unless they are walking
const alive=(P,t,s=0)=>P.wk||t==null?P:{...P,y:P.y+1.3*sin(t*2.3+s),head:P.head+.014*sin(t*1.4+s),lean:P.lean+.007*sin(t*1.1+s)};
const who=(P,o,x,y,s=1.25,dir=1)=>at(x,y,()=>{shadow(0,2,62);human(alive(P,o.t,x),o)},{sx:s*dir,sy:s});
const lefty2=(P,o,x,y,s=1.25,dir=1)=>at(x,y,()=>{shadow(P.x,2,44+(P.y+85)*.1);leftyRig(P,o)},{sx:s*dir,sy:s});
function shadow(x,y,w){g.fillStyle='rgba(20,14,50,.20)';g.beginPath();g.ellipse(x,y,max(4,w),8,0,0,7);g.fill()}
const SC=(F,t)=>{let i=F.length-1;while(i>0&&t<F[i][0])i--;F[i][1](t,t-F[i][0])};
function reveal(x,y,r,f){if(r<=0)return;g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();f();g.restore();g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.arc(x,y,r,0,7);g.stroke()}
// a coin with legs; it can peek, walk and cheer
function coinGuy(x,y,s,t,o={}){at(x,y,()=>{const b=o.walk?abs(sin(t*9))*5:0,up=o.up||0;if(!o.nolegs){for(const k of[-1,1]){const f=o.walk?[k*13+sin(t*9+(k>0?PI:0))*16,-max(0,cos(t*9+(k>0?PI:0)))*12]:[k*14,0];const r=ik2([k*12,-40-b],[f[0],f[1]-12],17,16,-1,'coin'+k);tube([k*12,-40-b],r.j,[f[0],f[1]-10],9,9,9,INK,{lw:0,soft:.5});at(f[0],f[1]-7,()=>shoe([0,0],0,Y,{plain:1}),{s:.62})}}
  at(0,-78-b,()=>{const arm=(k,h)=>{const r=ik2([k*37,4],h,20,20,-k,'coina'+k);tube([k*37,4],r.j,r.b,9,9,9,INK,{lw:0,soft:.5});ell(...r.b,8.5,8.5,WHITE,{lw:4,matt:1})};if(!o.noarms){arm(-1,[-56,mix(26,-34,up)]);arm(1,[56,mix(26,-34,up)])}
    ell(4,3,43,43,'#d98a00',{lw:OL,matt:1});ell(0,0,43,43,Y,{lw:OL,matt:1});ell(0,0,33,33,null,{lw:3.4,ink:'#e0a100'});g.strokeStyle='#fff3b0';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(0,0,38,3.5,4.4);g.stroke();
    const lx=(o.look||0)*5;for(const k of[-1,1])eye(lx+k*12,-6,o.face||'dot',o.blink??blinkAt(t,1.3),o.look||0,o.ly||0,1,k);mouth(lx+1,9,o.m||'smile',abs(sin(t*9)))},{r:o.r||.05*sin(t*4),sy:1-(o.sq||0),sx:1+(o.sq||0)*.6})},{s})}
const envl=(x,y,w,c=CREAM,r=0,o={})=>at(x,y,()=>{const h=w*.66;rr(-w/2,-h/2,w,h,w*.09,o.raw?c:q(c),{lw:4.6,sh:[-3,-4],matt:1});line([[-w*.44,-h*.4],[0,h*.12],[w*.44,-h*.4]],INK,4.4);if(o.seal)ell(0,h*.1,w*.09,w*.09,CORAL,{lw:3.4,matt:1})},{r,s:o.s??1});
// a phone close up, with real rounded edges, side buttons and a lit screen
function bigPhone(x,y,s,c,f,r=0){at(x,y,()=>{rr(-176,-316,352,640,58,dark(c,.35),{lw:9,matt:1});rr(-176,-324,352,640,58,c,{lw:9,sh:[-10,-10],matt:1});g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(-160,-230);g.quadraticCurveTo(-162,-300,-108,-308);g.stroke();line([[180,-170],[180,-90]],INK,12);const p=new Path2D();p.roundRect(-150,-296,300,584,36);shape(p,'#fffaf0',{lw:7,matt:1});g.save();g.clip(p);f();g.restore();shape(p,null,{lw:7});rr(-42,-284,84,22,11,INK,{lw:0})},{s,r})}
function bub(me,rows,y,u,z=27){if(u<=0)return;g.font=`800 ${z}px LTIWords`;const w=max(...rows.map(r=>g.measureText(r).width))+40,h=rows.length*z*1.24+24;at(me?134:-134,y,()=>{const p=new Path2D();p.roundRect(me?-w:0,0,w,h,me?[20,20,4,20]:[20,20,20,4]);shape(p,me?Y:'#e6ecff',{lw:5.5,sh:[-3,-4],matt:1});rows.forEach((r,i)=>txt(r,(me?-w:0)+20,z*.72+i*z*1.24+7,z,INK,'left'))},{s:u})}
// hands in close-up: fingers wrap round the back of the phone, a ball of thumb and palm sits on the front edge
const sleeve=(x0,y0,x1,y1,w,top)=>{tube([x0,y0],lerp([x0,y0],[x1,y1],.5),[x1,y1],w*1.12,w*1.05,w,top,{lw:9,sh:[-14,-6]});const a=Math.atan2(y1-y0,x1-x0);at(x1,y1,()=>{rr(-34,-w/2-6,44,w+12,10,dark(top,.16),{lw:9,sh:[0,-10],matt:1});for(let k=-w/2+10;k<w/2;k+=16)line([[-24,k],[2,k]],dark(top,.34),4)},{r:a})};
function holdBack(px,py,skin){for(let i=0;i<4;i++)rr(px+146,py+8+i*50,62,44,22,skin,{lw:9,sh:[-6,-8],matt:1})}
function holdFront(px,py,top,skin){sleeve(px-330,py+760,px-208,py+322,122,top);ell(px-190,py+262,72,70,skin,{lw:9,sh:[-12,-12],matt:1});curve(px-166,py+224,px-140,py+240,px-142,py+268,INK,6)}
function finger(x,y,top,skin){const f=[x+112,y+118];sleeve(x+260,y+640,x+138,y+186,116,top);for(const[c,e]of[[INK,18],[skin,0]]){g.strokeStyle=g.fillStyle=c;g.lineCap='round';g.lineWidth=46+e;g.beginPath();g.moveTo(x+12,y+16);g.lineTo(...f);g.stroke();g.beginPath();g.ellipse(...f,64+e/2,62+e/2,0,0,7);g.fill()}g.save();g.beginPath();g.ellipse(...f,64,62,0,0,7);g.clip();g.fillStyle=dark(skin,.16);g.beginPath();g.rect(f[0]-90,f[1]-90,180,180);g.ellipse(f[0]-12,f[1]-12,66,64,0,0,7,true);g.fill();g.restore();curve(x+66,y+128,x+92,y+122,x+98,y+146,INK,6);curve(x+4,y+4,x+14,y-4,x+26,y+4,lite(skin,.5),6)}
const cloud=(x,y,s,c=WHITE)=>at(x,y,()=>path('M-62 18C-84 18 -84 -12 -58 -12C-54 -40 -14 -44 -4 -22C14 -36 44 -26 42 -6C66 -8 68 18 48 18Z',q(c),{lw:5.5/s,matt:1}),{s});
const letters=(s,x,y,z,c,u=1,r=0)=>u>.01&&at(x,y,()=>outl(s,0,0,z,c,z*.17),{s:u,r});
const cam=(z,x,y,f)=>{g.save();g.translate(360,600);g.scale(z,z);g.translate(-x,-y);f();g.restore()};
const WHO={ann:{},sam:{style:'hat',hair:'#4a2c1a',dark:'#2d1a10',shine:'#7a4c2e',skin:'#c98a5e',freckles:0,hat:'#ff6b57',band:'#ffd23f',shoe:'#3f7cff',wear:'jumper'},kit:{style:'curls',hair:'#3a2a4d',dark:'#22182f',shine:'#6b5290',skin:'#8d5a3c',freckles:0,glasses:1,shoe:'#58c26b',wear:'tee'},joe:{style:'cap',hair:'#8d8ba3',dark:'#5c5a70',shine:'#c9cfe6',skin:'#f3b98c',freckles:0,wear:'uniform',shoe:'#34323c',cut:'straight',stubble:1},may:{style:'bob',hair:'#e9e4f4',dark:'#a9a3c0',shine:'#ffffff',skin:'#f6c3a0',freckles:0,glasses:1,wear:'jumper',shoe:'#7a5bd0',cut:'skirt',tights:'#6d5a86',earring:1},lee:{style:'short',hair:'#2b2b3a',dark:'#17161c',shine:'#50506e',skin:'#e8b088',freckles:0,wear:'hoodie',shoe:'#ff6b57'}};
const tile=(w,k,sx,f)=>{const o=-mod(sx*k,w);for(let i=-1;i*w+o<760;i++)f(i*w+o,i+floor(sx*k/w))};
// a phone held properly: it sits in the palm, clear of the sleeve, with the thumb over its near edge. Use as {...hold(c)} in the options, or call the two halves
const phoneB=(h,c=CORAL,r=.12)=>at(h[0]+10,h[1]-4,()=>{rr(-15,-46,30,54,7,c,{lw:4.6,sh:[-3,-3],matt:1});ell(-6,-37,3.2,3.2,INK,{lw:0})},{r});
const phoneT=(h,skin,r=.12)=>at(h[0]+10,h[1]-4,()=>{line([[-16,3],[-5,-7]],INK,16);line([[-16,3],[-5,-7]],skin,7.4)},{r});
const hold=(c,skin,r)=>({mid:h=>phoneB(h,c,r),fore:h=>phoneT(h,skin,r)});
// Scene parts shared by the flat adverts: rooms, furniture, boards, houses, small friends.
const FL=800,GY=880;
function room(wall,floor_,o={}){g.fillStyle=wall;g.fillRect(-300,-300,1320,1700);if(o.stripe){g.fillStyle=o.stripe;for(let i=-3;i<14;i++)g.fillRect(i*96,-300,48,1200)}g.fillStyle=floor_;g.fillRect(-300,FL,1320,900);g.fillStyle=dark(floor_,.07);for(let i=0;i<5;i++)g.fillRect(-300,FL+52+i*104,1320,6);rr(-40,FL-24,800,26,0,WHITE,{lw:5.5,matt:1})}
function win(x,y,w=190,h=210,c='#aee6fa'){rr(x,y,w,h,12,WHITE,{lw:6,matt:1,sh:[-4,-4]});rr(x+14,y+14,w-28,h-28,6,c,{lw:5,matt:1});g.save();g.beginPath();g.rect(x+16,y+16,w-32,h-32);g.clip();cloud(x+w*.5,y+h*.45,.6);g.restore();line([[x+w/2,y+14],[x+w/2,y+h-14]],INK,5);rr(x-12,y+h-4,w+24,16,5,WHITE,{lw:5.5,matt:1})}
function pic(x,y,w,h,f){rr(x,y,w,h,6,WOOD,{lw:5.5,matt:1,sh:[-3,-3]});rr(x+11,y+11,w-22,h-22,3,CREAM,{lw:4,matt:1});at(x+w/2,y+h/2,f)}
function lamp(x,y,c,t){line([[x,-60],[x,y]],INK,6);at(x,y,()=>{path('M-56 44C-54 6 -28 -8 0 -8C28 -8 54 6 56 44Z',c,{lw:5.5,sh:[-5,-5],matt:1});ell(0,48,15,10,'#fff6c9',{lw:4.6,matt:1})},{r:.03*sin(t*1.7)})}
const pot=(x,y,s,t)=>plant(x,y,s,t);
function stool(x){at(x,GY,()=>{for(const k of[-1,1])line([[k*22,-92],[k*32,0]],INK,15);for(const k of[-1,1])line([[k*22,-92],[k*32,-2]],WOOD,6);line([[-27,-40],[27,-40]],INK,8);rr(-42,-104,84,18,9,CORAL,{lw:5.5,matt:1,sh:[0,-5]})})}
const SIT=o=>pz({y:-86,ax:48,bx:58,ay:0,by:0,...o});
function table(x,y,w){for(const k of[-1,1]){line([[x+k*(w/2-28),y+8],[x+k*(w/2-14),GY]],INK,17);line([[x+k*(w/2-28),y+8],[x+k*(w/2-14),GY-2]],WOOD,7)}rr(x-w/2,y,w,22,9,'#d9935a',{lw:5.5,matt:1,sh:[0,-6]})}
const sleeve2=(x0,y0,x1,y1,w,c)=>tube([x0,y0],lerp([x0,y0],[x1,y1],.5),[x1,y1],w,w*.95,w*.9,c,{lw:9,sh:[-12,-6],flat:1});
const phoneS=(h,c=CORAL,r=0)=>at(h[0],h[1],()=>{rr(-13,-40,26,46,6,c,{lw:4.6,sh:[-3,-3],matt:1});ell(-5,-32,3,3,INK,{lw:0})},{r});
function board(x,y,rows,u,z=30,c=WHITE,tail=1){if(u<.01)return;g.font=`800 ${z}px LTIWords`;const w=max(...rows.map(r=>g.measureText(r).width))+48,h=rows.length*z*1.2+30;at(x,y,()=>{const k=tail<0?-w*.3:w*.1,p=new Path2D();p.roundRect(-w/2,-h,w,h,20);shape(new Path2D(`M${k-14} -4L${k+tail*20} 28L${k+18} -4Z`),c,{lw:5.5,matt:1});shape(p,c,{lw:5.5,sh:[-4,-5],matt:1});g.fillStyle=c;g.fillRect(k-10,-10,24,8);rows.forEach((r,i)=>txt(r,0,-h+15+z*.62+i*z*1.2,z))},{s:u})}
function house2(x){at(x,FL-20,()=>{rr(0,-170,210,172,3,'#ffd98a',{lw:5.5,matt:1,sh:[-30,0]});poly([[-14,-170],[105,-250],[224,-170]],'#d9624e',{lw:5.5,matt:1,sh:[-14,0]});rr(28,-134,56,60,5,'#dff5ff',{lw:5,matt:1});rr(124,-120,56,120,5,TEAL,{lw:5,matt:1})})}
function cardGuy(x,y,s,t){at(x,y,()=>{for(const k of[-1,1]){const a=t*10+(k>0?PI:0),f=[k*12+sin(a)*15,-max(0,cos(a))*11];tube([k*16,-44],[k*15+f[0]*.4,-26],[f[0],f[1]-8],8,8,8,INK,{lw:0});at(f[0],f[1]-7,()=>shoe([0,0],0,'#c9cfe6',{plain:1}),{s:.6})}at(0,-78,()=>{rr(-62,-40,124,80,12,'#6f7ff0',{lw:5.5,matt:1,sh:[-5,-5]});g.fillStyle=INK;g.fillRect(-59,-28,118,15);for(const k of[-1,1])eye(18+k*11,4,'dot',0,.4,.2,.9,k);curve(12,24,18,18,24,24,INK,4);rr(-48,2,24,18,4,Y,{lw:3.6,matt:1})},{r:.05*sin(t*10)})},{s})}
function sofa(x,G){at(x,G,()=>{rr(-218,-176,436,140,34,'#6f7ff0',{lw:6,matt:1,sh:[-8,-8]});for(const k of[-1,1])rr(k*62-60+(k<0?-40:40),-158,118,90,20,'#8492f6',{lw:5.5,matt:1})})}
function sofaFront(x,G){at(x,G,()=>{rr(-200,-84,400,52,18,'#8492f6',{lw:6,matt:1,sh:[0,-8]});for(const k of[-1,1])rr(k*212-34,-124,68,110,26,'#6f7ff0',{lw:6,matt:1,sh:[-7,-6]});rr(-196,-36,392,26,4,dark('#6f7ff0',.25),{lw:6,matt:1})})}
function cat(x,y,t){at(x,y,()=>{curve(34,-14,70,-20,60,-54+8*sin(t*3),INK,15);curve(34,-14,70,-20,60,-54+8*sin(t*3),'#ffb27a',6);path('M-34 0C-42 -40 -20 -62 0 -62C24 -62 44 -36 40 0Z','#ffb27a',{lw:5,matt:1,sh:[-5,-4]});path('M-40 -62L-42 -100L-20 -86H12L32 -100L30 -62C28 -36 -38 -36 -40 -62Z','#ffb27a',{lw:5,matt:1,sh:[-4,-4]});for(const k of[-1,1])eye(-5+k*13,-68,'joy',0,0,0,.8,k);path('M-9 -58Q-5 -53 -5 -58Q-5 -53 -1 -58',null,{lw:3})})}
const MU="#b9c0dc";
// ---- shared by the second set (contract, benefits, passport)
const rays=(c,d,t,x=360,y=520)=>{fill(c);for(let i=0;i<14;i++)at(x,y,()=>{g.fillStyle=d;g.beginPath();g.moveTo(0,0);g.lineTo(1100,-110);g.lineTo(1100,110);g.fill()},{r:i*PI/7+t*.08})};
const plate=(s,x,y,u,z=34,c=TEAL,k=WHITE,r=0)=>{if(u<.01)return;g.font=`800 ${z}px LTIWords`;const w=g.measureText(s).width+44,h=z*1.65;at(x,y,()=>{rr(-w/2,-h/2+6,w,h,12,dark(c,.3),{lw:6,matt:1});rr(-w/2,-h/2,w,h,12,c,{lw:6,sh:[-5,-6],matt:1});txt(s,0,1,z,k)},{s:u,r})};
const price0=(x,y,u,s='£0')=>u>0&&at(x,y,()=>{rr(-42,-23,84,50,13,'#d98a00',{lw:5,matt:1});rr(-42,-27,84,50,13,Y,{lw:5,sh:[-4,-5],matt:1});txt(s,0,-1,33)},{s:u});
const NEED=[['Muse, from Meta','£0'],['ChatGPT','£0'],['Or any other free AI','£0']];
function needRows(t,at0,w,y0,o={}){NEED.forEach(([n,p],i)=>{const y=y0+i*76;if(i)line([[-w/2+20,y-38],[w/2-20,y-38]],o.rule||'#d9ccb0',4);txt(n,-w/2+22,y+2,i>1?27:31,o.ink||INK,'left');price0(w/2-54,y,pop(t-at0[i],.35),p)})}
// a chat on a phone: the message types itself in, row by row
function chatShot(t,u,t0,rows,o){rays(o.bg,o.bg2,t);const a=pop(u+.05,.4),py=mix(1300,540,a);holdBack(350,py,o.skin);bigPhone(350,py,1.04,o.c||CORAL,()=>{rr(-150,-296,300,74,0,'#1fb8a6',{lw:0,matt:1});line([[-150,-222],[150,-222]],INK,6);txt('Any AI',0,-242,26,WHITE);
  const N=rows.length,z=22,h=N*z*1.24+24,k=pop(t-t0,.3),lines=floor(max(0,(t-t0-.05)/(o.type||.07)));if(k>0){const p=new Path2D(),y0=o.y??-200;p.roundRect(-136,y0,272,h,[20,20,4,20]);at(136,y0+h,()=>{g.translate(-136,-y0-h);shape(p,Y,{lw:5.5,sh:[-3,-4],matt:1});rows.forEach((r,i)=>{if(i<lines)txt(r,-120,y0+z*.72+i*z*1.24+7,z,INK,'left')})},{s:k})}o.more&&o.more(o.y??-200+h);
  rr(-130,214,206,52,26,'#eef0f8',{lw:4.6,matt:1});at(108,240,()=>{ell(0,0,26,26,TEAL,{lw:5,matt:1});line([[-9,2],[0,-9],[9,2]],WHITE,5);line([[0,-8],[0,11]],WHITE,5)},{s:1+.12*hit(t-t0-.02,10,24)})},.02);holdFront(350,py,o.top,o.skin);o.over&&o.over()}
// the bank card has nothing to do, so it sleeps
function cardNap(x,y,s,t,u=1){if(u<.01)return;at(x,y,()=>{shadow(0,4,70);at(0,-26+1.5*sin(t*2.4),()=>{rr(-62,-26,124,54,12,'#6f7ff0',{lw:5.5,matt:1,sh:[-5,-5]});g.fillStyle=INK;g.fillRect(-59,-16,118,11);for(const k of[-1,1])curve(14+k*11-6,8,14+k*11,13,14+k*11+6,8,INK,4);rr(-48,4,22,14,4,Y,{lw:3.4,matt:1})},{r:-.05});for(let k=0;k<2;k++){const z=mod(t*.5+k/2,1);ghostA(sin(PI*z),()=>txt('z',56+z*22,-66-z*44,24+z*14,WHITE))}},{s:s*u})}
const MAYO={who:WHO.may,top:'#ff9fc0',leg:'#7a5bd0'},JOEO={who:WHO.joe,top:NAVY,leg:NAVY},SAMO={who:WHO.sam,top:'#58c26b',stripe:CREAM,leg:'#3f4f9a'},LEEO={who:WHO.lee,top:'#b9a7ff',leg:'#34323c'};
function street(t,sx=0,o={}){fill(o.sky||'#9fe0f5');for(let i=0;i<3;i++)cloud(mod(i*290+t*8-sx*.1,900)-80,[230,310,210][i],[1,.8,.7][i]);if(o.back)o.back();g.fillStyle='#e9d3b4';g.fillRect(-60,FL-22,900,700);line([[-60,FL-22],[790,FL-22]],INK,6);tile(140,1,sx,x=>line([[x+20,FL+4],[x-100,1290]],'#cdb391',4));line([[-60,FL+4],[790,FL+4]],'#cdb391',5)}
function dHouse(x,i){const c=['#ff9d7a','#8fc7f2','#ffd98a','#b9a7ff'][mod(i,4)];at(x,FL-20,()=>{rr(0,-300,210,302,4,c,{lw:6,matt:1,sh:[-26,0]});poly([[-16,-300],[105,-392],[226,-300]],'#d9624e',{lw:6,matt:1,sh:[-14,0]});for(const k of[24,122]){rr(k,-262,64,68,6,'#dff5ff',{lw:5,matt:1});line([[k+32,-262],[k+32,-194]],INK,4);line([[k,-228],[k+64,-228]],INK,4)}rr(24,-150,72,78,6,'#dff5ff',{lw:5,matt:1});rr(124,-150,62,150,[30,30,0,0],TEAL,{lw:5.5,matt:1,sh:[-6,0]});ell(174,-70,4.5,4.5,Y,{lw:3,matt:1})})}
// the message to copy: a card pops up over Lefty, then a second copy slides across to the person and gets its tick
function msgCard(t,a,b,x0,y0,x1,y1,k=1){const one=(x,y,u,tick)=>u>.01&&at(x,y,()=>{shape(new Path2D('M-8 34L6 58L20 34Z'),Y,{lw:5.5,matt:1});rr(-72,-46,144,84,16,Y,{lw:5.5,sh:[-4,-5],matt:1});g.fillStyle=Y;g.fillRect(-4,26,20,10);line([[-50,-22],[48,-22]],INK,6);line([[-50,-3],[50,-3]],INK,6);line([[-50,16],[10,16]],INK,6);if(tick>.01)at(66,-42,()=>{ell(0,0,23,23,TEAL,{lw:5,matt:1});line([[-9,1],[-2,8],[11,-8]],WHITE,6)},{s:tick})},{s:u*k,r:.03*sin(t*4)});
  one(x0,y0-4*abs(sin(t*3)),pop(t-a,.4),0);const v=ss((t-b)/.45);if(t>b)one(mix(x0,x1,v),mix(y0,y1,v)-34*sin(PI*v),1,pop(t-b-.5,.3))}

// Runs the interactive scenes. Each scene is {w,h,label,init,draw,down,move,up,key,hot}; this file gives it a canvas, a clock, taps, keys and a pause button.
const SL='#2E2B38',CR='#FFF5CF',CR2='#FFECAA',YK='#F2B21B',SL2='#4A4658',WSH='rgba(46,43,56,.13)';
const M=(o={})=>({lw:OL,matt:1,sc:WSH,...o});
const SCENES={},LIVE=[];
const near=(v,to,k,dt)=>v+(to-v)*(1-Math.exp(-k*dt));
const clampP=(a,b,r)=>{const d=dist(a,b);return d>r?lerp(a,b,r/d):b};
let PAUSED=false;
// where every face's mouth is in this picture: [x, y, size]. Filled while drawing, emptied before each picture
const FC=[];let BASE=1;const face=(x,y)=>{const m=g.getTransform();if(FC.length>60)FC.length=0;FC.push([(m.a*x+m.c*y+m.e)/BASE,(m.b*x+m.d*y+m.f)/BASE,Math.hypot(m.a,m.b)/BASE])};
// a speech bubble that belongs to a mouth. near: roughly where the talker's mouth is; the nearest real one is used, and the bubble follows it.
// o.dx: how far the bubble sits to one side, o.up: how far its bottom edge is above the mouth, o.r: how close the tail gets, o.W: width of the picture, o.fix: use the point given
function bubble(near,rows,u,z=28,o={}){if(u<.01)return;let F=null,d=170;if(!o.fix)for(const f of FC){const q=dist(f,near);if(q<d){d=q;F=f}}const[mx,my,k]=F||[...near,1],up=o.up??112*k,R=o.r??64*k;
  g.font=`800 ${z}px LTIWords`;const w=max(...rows.map(r=>g.measureText(r).width))+44,h=rows.length*z*1.2+26,x=cl(mx+(o.dx||0),w/2+8,(o.W||840)-w/2-8),y=max(my-up,h+8),bx=cl(mx,x-w/2+36,x+w/2-36),L=max(1,Math.hypot(mx-bx,my-y)),l=max(20,L-R),tx=bx+(mx-bx)/L*l,ty=y+max(12,(my-y)/L*l);
  // it grows out of the mouth
  at(mx,my,()=>{g.translate(-mx,-my);const p=new Path2D();p.roundRect(x-w/2,y-h,w,h,20);shape(new Path2D(`M${bx-15} ${y-5}L${tx} ${ty}L${bx+15} ${y-5}Z`),WHITE,{lw:5.5,matt:1});shape(p,WHITE,{lw:5.5,sh:[-4,-5],matt:1});g.fillStyle=WHITE;g.fillRect(bx-10.5,y-10,21,9);rows.forEach((r,i)=>txt(r,x,y-h+13+z*.62+i*z*1.2,z))},{s:u})}
function mount(box,name){
  const S=SCENES[name],c=document.createElement('canvas'),x=c.getContext('2d'),s={t:0,px:S.w/2,py:S.h/2,over:0};
  c.tabIndex=0;c.setAttribute('role',S.role||'button');c.setAttribute('aria-label',S.label+(S.spots&&S.role!=='slider'?' The arrow keys try the other things in the picture.':''));if(S.fluid)c.style.cssText='width:100%;height:100%;display:block';else{c.style.aspectRatio=S.w+'/'+S.h;c.style.width='100%';c.style.display='block'}s.W=S.w;box.append(c);S.init(s);
  const o={name,c,s,seen:false,drawn:false};box.classList.add('lti-loop');
  // the site's check looks for this: .on only while the cartoon is on screen and not paused
  o.mark=()=>box.classList.toggle('on',o.seen&&!PAUSED);
  const size=()=>{const r=c.clientWidth,d=min(2,window.devicePixelRatio||1),w=Math.round(r*d);const hh=S.fluid?Math.round(c.clientHeight*d):Math.round(w*S.h/S.w);if(w&&hh&&(c.width!==w||c.height!==hh)){c.width=w;c.height=hh;s.W=S.fluid?w*S.h/hh:S.w;o.paint()}};
  o.paint=()=>{if(!c.width)return;cv=c;g0=g=x;CHK.length=HND.length=LFT.length=0;(window.FEET??=[]).length=0;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,c.width,c.height);const k=c.width/s.W;x.scale(k,k);BASE=k;FC.length=0;S.draw(s,s.t,0);if(S.over){S.over(s,s.t);
    // after the first go, the glove points at something not touched yet
    if(s.touched&&!s.held&&s.t-s.last>3.2&&s.t-s.last<9){const q=S.spots(s).find(([k])=>!(s.fd||{})[k]);if(q)glove(q[1]+q[3]/2,q[2]+q[4]*.45,s.t)}}o.after&&o.after()};
  // the extra things to touch, listed by the scene. What the scene itself lets you drag comes first
  const spotAt=(X,Yy)=>S.spots&&!(S.grabs&&!S.side&&S.hot(s,X,Yy))&&!(S.near&&S.near(s,X,Yy))?S.spots(s).find(([,x,y,w,h])=>X>=x&&X<=x+w&&Yy>=y&&Yy<=y+h):null;
  const touch=(q,X)=>{const k=q[0];s[k]=s.t;s['n_'+k]=(s['n_'+k]||0)+1;(s.fd??={})[k]=1;return q[5]&&q[5](X)};
  // a heavy landing makes the words under the cartoon jump, but only just after a person has touched it
  const bang=dt=>{if(!S.bang||!s.touched||s.t-s.last>7)return;for(const[k,d]of S.bang){const u=U(s,k);if(u>=d&&u-dt<d){const f=box.closest('figure');if(!f||!f.animate)return;const c=f.querySelector('figcaption');f.animate([{transform:'none'},{transform:'translateY(5px)'},{transform:'translateY(-3px)'},{transform:'none'}],{duration:320});if(c)[...c.children].forEach((e,i)=>e.animate([{transform:'none'},{transform:`translateY(-9px) rotate(${i?8:-1.5}deg)`,offset:.35},{transform:'translateY(2px)',offset:.75},{transform:'none'}],{duration:460,delay:60+i*70,easing:'ease-out'}))}}};
  // work out the movement first, then draw, so a still picture and a moving one use the same code
  o.step=dt=>{s.t+=dt;S.tick&&S.tick(s,s.t,dt);bang(dt);o.paint()};
  const at2=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*s.W/r.width,(e.clientY-r.top)*S.h/r.height]};
  const wake=()=>{s.touched=1;s.last=s.t;if(PAUSED)o.burst=S.burst||3.5};
  // a mouse acts at once; a finger acts when it lifts without having moved, so scrolling past never sets a scene off
  let tap=null;const press=(X,Yy,e)=>{s.px=X;s.py=Yy;wake();const q=spotAt(X,Yy);if((q?touch(q,X):S.down(s,X,Yy))==='grab'){s.held=1;try{e.isTrusted&&c.setPointerCapture(e.pointerId)}catch{}}};
  c.addEventListener('pointerdown',e=>{const[X,Yy]=at2(e);if(e.pointerType==='touch'&&!(S.grabs&&!S.side&&S.hot(s,X,Yy))){tap=[e.clientX,e.clientY];return}s.over=1;press(X,Yy,e)});
  c.addEventListener('pointermove',e=>{const[X,Yy]=at2(e);if(tap){const a=abs(e.clientX-tap[0]);if(!(S.side&&a>9&&a>1.4*abs(e.clientY-tap[1])&&S.hot(s,X,Yy)))return;tap=null;press(X,Yy,e)}s.px=X;s.py=Yy;s.over=1;if(s.held)wake();S.move&&S.move(s,X,Yy);c.style.cursor=s.held?'grabbing':spotAt(X,Yy)?'pointer':S.hot&&S.hot(s,X,Yy)?(S.grabs?'grab':'pointer'):'default'});
  const end=()=>{if(s.held){s.held=0;S.up&&S.up(s)}};
  c.addEventListener('pointerup',e=>{if(tap&&dist(tap,[e.clientX,e.clientY])<10)press(...at2(e),e);tap=null});c.addEventListener('pointercancel',()=>{tap=null});
  c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);c.addEventListener('pointerleave',()=>{s.over=0});
  // a finger on something you can drag moves it; a finger anywhere else scrolls the page as usual
  c.addEventListener('touchstart',e=>{const[X,Yy]=at2(e.touches[0]);if(S.grabs&&!S.side&&S.hot(s,X,Yy))e.preventDefault()},{passive:false});
  c.addEventListener('keydown',e=>{if(S.key&&['Enter',' ','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();wake();const L=S.spots&&S.role!=='slider'&&e.key.startsWith('Arrow')?S.spots(s):[];if(L.length){s.ki=mod((s.ki??-1)+(e.key==='ArrowLeft'?-1:1),L.length);const q=L[s.ki];touch(q,q[1]+q[3]/2)}else S.key(s,e.key)}});
  new ResizeObserver(size).observe(c);
  new IntersectionObserver(([e])=>{o.seen=e.isIntersecting;o.mark()},{rootMargin:'40px'}).observe(c);
  LIVE.push(o);return o}
let lastT=0;
function frame(now){const dt=min(.05,(now-lastT)/1000||0);lastT=now;for(const o of LIVE){if(!o.seen||!o.c.width)continue;if(PAUSED){if(!(o.burst>0))continue;o.burst-=dt}o.step(dt)}requestAnimationFrame(frame)}
// ---- small shared parts
const U=(s,k)=>s.t-(s[k]??-99);
// a wobble that rings after something is touched
const wig=(s,k,a=.1,f=18)=>{const u=U(s,k);return u<1.5?a*sin(u*f)*Math.exp(-3.4*u):0};
// a white glove that taps the thing you can play with, until you do
function glove(x,y,t,r=.35){const u=mod(t,1.5),d=u<.25?ss(u/.25):u<.5?1-ss((u-.25)/.25):0;if(u>.2&&u<.75){const k=(u-.2)/.55;ghostA(1-k,()=>ell(x,y,8+26*k,8+26*k,null,{lw:4}))}at(x,y,()=>hand([-30+(d-1)*16,6],0,'point',WHITE,1,1.15),{r:PI/2+r})}
const tag=(rows,x,y,u,z=34,c=WHITE,r=0)=>{if(u<.01)return;g.font=`800 ${z}px LTIWords`;const w=max(...rows.map(q=>g.measureText(q).width))+44,h=rows.length*z*1.12+28;at(x,y,()=>{rr(-w/2,-h/2,w,h,12,c,M({sh:[-5,-6]}));rows.forEach((q,i)=>txt(q,0,(i-(rows.length-1)/2)*z*1.12+1,z))},{s:u,r})};
const confetti=(x,y,u,n=26)=>{if(u<0||u>2.2)return;for(let i=0;i<n;i++){const a=-PI*(.12+.76*rnd(i)),v=380+420*rnd(i+50),X=x+cos(a)*v*u*.75,Yy=y+sin(a)*v*u+620*u*u;at(X,Yy,()=>rr(-8,-5,16,10,2,[Y,WHITE,YK,CR2,SL][i%5],{lw:3,matt:1}),{r:u*(6*rnd(i+9)-3)*2,sy:cos(u*9+i)})}};
const stars=(x,y,t,n=3)=>{for(let i=0;i<n;i++){const a=t*5+i*2*PI/n;at(x+cos(a)*52,y+sin(a)*13,()=>path('M0 -11L3 -3L11 -2L5 3L7 11L0 6L-7 11L-5 3L-11 -2L-3 -3Z',Y,{lw:3,matt:1}))}};
const plugTop=(x,y,r=0)=>at(x,y,()=>{for(const k of[-7,7])line([[k,-14],[k,-24]],INK,5);rr(-15,-15,30,26,7,WHITE,M({sh:[-3,-3]}))},{r});
// a small round-bodied character: legs, arms and a face on whatever body it is given
function crit(x,y,o){const t=o.t,H=o.H||88,b=o.hop||0,aw=o.aw||46;at(x,y,()=>{
  if(o.legs!==0)for(const k of[-1,1]){const a=t*(o.pace||10)+(k>0?PI:0),f=o.walk?[k*8+sin(a)*20,-max(0,cos(a))*15]:o.dangle?[k*17+5*sin(t*4+k),0]:[k*17,0],q=o.air?-b:0;const hy=-H+(o.hip||26)-b;curve(k*14,hy,k*17+(o.walk?6:3),(hy+f[1]+q-10)/2,f[0],f[1]+q-10,INK,9);at(f[0],f[1]+q-7,()=>shoe([0,0],0,o.shoe||Y,{plain:1}),{s:.66})}
  at(0,-H-b,()=>{const A=(k,h)=>{const a=[k*aw,6],p=clampP(a,h,42),r=ik2(a,p,21,21,-k*(o.bendUp?-1:1),'c'+k);curve(...a,...r.j,...p,INK,9);ell(...p,9.5,9.5,WHITE,{lw:4,matt:1})};
    const hd=o.hands||[[-aw-16,32],[aw+16,32]];if(o.arms!==0){A(-1,hd[0]);A(1,hd[1])}
    o.body(t);const fx=(o.fx||0)+(o.look||0)*5,fy=o.fy||0,z=o.fz||1;for(const k of[-1,1])eye(fx+k*13*z,fy-6,o.eye||'dot',o.blink??blinkAt(t,x*.01),o.look||0,o.ly||0,z,k);if(o.m!==0)mouth(fx+1,fy+10,o.m||'smile',abs(sin(t*9)));if(o.over)o.over()},{r:o.r||0,sx:(1+(o.sq||0)*.6)*(o.flip||1),sy:1-(o.sq||0)})})}
const lw=(ph,o={},k=1)=>{const s=sin(ph),c=cos(ph);return lz({ax:-10+s*20*k,ay:-max(0,c)*13*k,bx:10-s*20*k,by:-max(0,-c)*13*k,y:-85-4*abs(c)*k,lx:-62-s*12*k,ly:-38,rx:62-s*12*k,ry:-38,rot:.05*k,...o})};

// ---- HOME: Ann naps, Lefty carries the paperwork
function catS(x,y,o){at(x,y,()=>{const w=o.t;path('M-34 0C-56 -30 -26 -48 6 -46C40 -44 56 -24 52 0Z',SL,M({sh:[-5,-5],sc:'rgba(0,0,0,.28)'}));const q=sin(w*1.8)*7+o.flick*sin(w*16)*9,d=`M36 -12C62 -12 62 14 ${54+q} ${34-abs(q)*.4}`;path(d,null,{lw:17});path(d,null,{lw:8,ink:SL});
  path('M-66 -20L-68 -52L-50 -41H-32L-14 -52L-14 -20C-16 4 -64 4 -66 -20Z',SL,M({sh:[-4,-4],sc:'rgba(0,0,0,.28)'}));
  for(const k of[-1,1]){const X=-40+k*12;if(o.open){ell(X,-22,8,8.5,Y,{lw:0});rr(X-1.8+o.look*2.4,-28,3.6,12,1.8,INK,{lw:0})}else curve(X-6,-21,X,-16,X+6,-21,Y,3.6)}poly([[-43,-13],[-37,-13],[-40,-9.5]],Y,{lw:0,matt:1})})}
function sofaB2(w){rr(16,-168,w-32,140,26,WHITE,M({sh:[-6,-6]}));line([[w/2,-166],[w/2,-70]],INK,4)}
function sofaF2(w){for(const x of[26,w-26])rr(x-12,-14,24,14,3,SL,M());rr(18,-80,w-36,66,12,WHITE,M({sh:[0,-8]}));line([[54,-47],[w-54,-47]],INK,4)}
const arm1=x=>rr(x,-112,54,100,22,WHITE,M({sh:[-6,-6]}));
const mugS=(x,y,r=0)=>at(x,y,()=>{path('M-13 -9C-30 -13 -30 13 -13 9',null,{lw:12});path('M-13 -9C-30 -13 -30 13 -13 9',null,{lw:3.4,ink:WHITE});rr(-15,-18,31,36,6,WHITE,M({sh:[-4,-3]}));g.fillStyle=Y;g.fillRect(-12.5,-3,26,8)},{r});
const slab=(x,y,w,h,c,r)=>at(x,y,()=>{rr(-w/2,-h,w,h,3,c,M({sh:[0,-4]}));if(c!==Y)line([[-w*.34,-h*.5],[w*.2,-h*.5]],INK,2.6)},{r});
function billS(x,y,w=62,h=68,r=0){at(x,y,()=>{poly([[-w/2,-5],[w/2,-5],[w/2+7,3],[-w/2-5,3]],CR2,M());rr(-w/2,-h,w,h-4,4,WHITE,M({sh:[-5,-4]}));txt('£',0,-h*.58,40);line([[-w*.3,-h*.19],[w*.3,-h*.19]],INK,4)},{r})}
const ANNSAY=[['Is it done yet?'],['Five more minutes.'],['Lefty’s on it.']],SLABC=[WHITE,CR2,WHITE,Y,WHITE];
SCENES.home={burst:4,w:588,h:372,label:'Ann naps on the sofa while Lefty holds a pile of bills. Tap to add another bill.',
 init(s){Object.assign(s,{n:4,dim:0,off:0,ang:0,av:0,fly:[],say:-1,nx:3.5})},
 add(s){if(U(s,'top')<1.95)return;s.n++;s.add=s.t;s.av+=(s.n%2?1:-1)*(1+s.n*.22);if(s.n>10){s.top=s.t;s.fly=[...Array(12)].map((_,i)=>({x:82+rnd(i)*20,y:-60-i*13,vx:-60-330*rnd(i+3),vy:-240-190*rnd(i+7),r:0,vr:(rnd(i+5)-.5)*14,c:SLABC[i%5]}));s.n=0}},
 tick(s,t,dt){s.dim=near(s.dim,s.off,9,dt);s.av+=(-s.ang*70-s.av*3.4)*dt;s.ang+=s.av*dt;for(const f of s.fly){f.vy+=1100*dt;f.vx*=1-1.2*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.r+=f.vr*dt;if(f.x>112){f.x=112;f.vx*=-.5}if(f.y>-4&&f.vy>0){f.y=-4;f.dn=1;f.vy=0;f.vx*=.8;f.vr=0;f.r=near(f.r,Math.round(f.r/PI)*PI,20,dt)}}
  if(s.top!=null&&s.n===0&&U(s,'top')>1.9){s.n=4;s.add=t;s.fly=[]}
  if(!s.touched&&t>s.nx){this.add(s);s.nx=t+2.2}},
 draw(s,t){g.fillStyle=mixc(Y,'#565075',s.dim);g.fillRect(0,0,588,372);const lamp=.05*Math.exp(-3*U(s,'lamp'))*sin(18*U(s,'lamp'));
  at(8,346,()=>{ell(286,0,277,20,CR,M());at(50,-3,()=>{rr(-26,-9,52,9,4,SL,M());line([[0,-10],[0,-247]],INK,9);at(0,-247,()=>path('M-26 -52H26L42 0H-42Z',mixc(CR,'#8d8799',s.dim),M({sh:[-7,0]})),{r:lamp})});
   const a=U(s,'ann'),aw=a<2.6,cu=U(s,'cat'),br=1.4*sin(t*1.7);
   at(72,-10,()=>{sofaB2(306);at(243,-166,()=>catS(0,0,{t,open:cu<2.4,flick:cu<2.4?1:0,look:sin(cu*3)}),{sx:-1,sy:1+.012*sin(t*2)});rr(46,-138,56,74,16,Y,M({sh:[-5,-5],sc:'rgba(200,110,0,.28)'}));
    const w=.10*max(0,sin(t*1.1))*sin(t*9),P=pz({x:148,y:-88,lean:-.47,head:.33+(aw?-.10:.012*sin(t*1.7)),bend:br,face:aw?'smug':'calm',look:aw?.8:.35,ax:248,ay:-108,aa:-1.2+w,bx:243,by:-127,ba:-1.05-w,lx:162,ly:-117+br,hN:'grip',rx:184,ry:-112+br,hF:'curl'});
    arm1(252);human(P,{who:WHO.ann,t,mid:h=>mugS(h[0]+13,h[1]-8,.06)});sofaF2(306);arm1(0);
    if(!aw)for(let k=0;k<3;k++){const z=mod(t*.33+k/3,1);ghostA(sin(PI*z),()=>txt('z',176+z*34+6*sin(t*2+k),-250-z*54,20+z*16))}});
   at(424,10,()=>{const tu=U(s,'top'),X=82,pan=tu<1.9,n=s.n,o={t,blink:blinkAt(t,2),ping:pan?hit(tu,2,20):0};
    for(const f of s.fly)at(f.x,f.y,()=>{rr(-26,-19,52,38,4,f.c,M({sh:[-4,-4]}));line([[-13,-5],[13,-5]],INK,3.4);line([[-13,6],[5,6]],INK,3.4)},{r:f.dn?0:f.r,sy:f.dn?.34:1});
    if(pan)leftyRig(lz({y:-92+4*sin(t*30),face:'wide',lx:-66,ly:-104+6*sin(t*26),rx:66,ry:-104-6*sin(t*26),eN:-1,eF:1,hN:'open',hF:'open'}),o);
    else{const st=n>7,q=.03*sin(t*2.6)+s.ang*.35;o.mid=()=>at(X,-46,()=>{for(let i=0;i<n;i++)at(0,-i*12.4,()=>slab([-2,7,-3,8,-1][i%5],0,[84,76,82,74,80][i%5],13,SLABC[i%5],[-.03,.05,-.05,.05,-.03][i%5]),{r:s.ang*.25*i*.3+q*.1*i,sy:i===n-1?pop(U(s,'add'),.3):1});const lean=(s.ang*.075*n+q*.1*n);at(4+lean*n*6,-n*12.4,()=>billS(0,0),{r:.1+lean,s:1+.1*hit(U(s,'add'),7,24)})},{r:s.ang*.5});
     leftyRig(lz({y:-86-1.6*sin(t*2.6),rot:.05+s.ang*.15,look:.05,face:st?'tight':'joy',tuck:.95,lx:62,ly:-43,rx:91,ry:-46,hN:'flat',hF:'flat',eN:1,eF:1,ax:-22,bx:24,by:-9*max(0,sin(t*3)),ba:-.3*max(0,sin(t*3))}),o)}});
   if(s.dim>.01){g.fillStyle=`rgba(28,24,48,${.48*s.dim})`;g.fillRect(-20,-400,640,460);ghostA(s.dim,()=>{for(const k of[-1,1])ell(355+k*12,-198,5.5,4+3*(cu<2.4),Y,{lw:0});const tx=437+s.ang*2,ty=-162;g.fillStyle='rgba(255,210,63,.28)';g.beginPath();g.arc(tx,ty,30+4*sin(t*4),0,7);g.fill();ell(tx,ty,9,9,Y,{lw:4})})}});
  const a=U(s,'ann');if(a<2.6&&s.say>=0)bubble([250,170],ANNSAY[s.say%3],pop(a,.35)*(1-ss((a-2.4)/.2)),25,{W:588,dx:120});
  if(!s.touched&&s.n)glove(534,226-s.n*12.4,t)},
 down(s,x,y){if(x<112&&y<130){s.off=1-s.off;s.lamp=s.t}else if(x>262&&x<400&&y<215&&y>120&&x>290){s.cat=s.t}else if(x<360){s.ann=s.t;s.say++}else this.add(s)},
 key(s){this.add(s)},hot:()=>true};
// ---- APPLIANCES: lights out, party on
const APP={telly(){for(const k of[-1,1])line([[0,-46],[k*24,-74]],INK,5);for(const k of[-1,1])ell(k*24,-76,5,5,Y,{lw:3.6,matt:1});rr(-74,-48,148,96,16,SL,M({sh:[-6,-6],sc:'rgba(0,0,0,.28)'}));rr(-60,-36,98,72,10,CR,{lw:4.4,matt:1});ell(56,-18,7,7,Y,{lw:4,matt:1});ell(56,4,7,7,WHITE,{lw:4,matt:1});for(const y of[20,28])line([[49,y],[63,y]],WHITE,3)},
 toaster(){rr(-60,-40,120,84,26,WHITE,M({sh:[-7,-7]}));rr(-34,-46,68,12,5,SL,M());rr(56,-12,16,12,4,Y,{lw:4.4,matt:1});g.save();line([[-46,30],[46,30]],INK,4);g.restore()},
 kettle(){path('M44 -22C82 -36 84 32 44 26',null,{lw:20});path('M44 -22C82 -36 84 32 44 26',null,{lw:9,ink:SL});path('M-42 -14L-72 -30L-62 -36L-34 -30Z',YK,M());path('M-38 -44H38L52 46H-52Z',Y,M({sh:[-7,-5],sc:'rgba(200,110,0,.28)'}));path('M-34 -44C-30 -62 30 -62 34 -44Z',SL,M());ell(0,-62,8,7,WHITE,{lw:4.4,matt:1})}};
const APPX=[['telly',165,-11,0],['toaster',412,0,4],['kettle',628,0,2]];
SCENES.night={w:840,h:600,label:'A kitchen where the appliances party when the light is off. Tap to switch the light.',
 init(s){Object.assign(s,{on:1,sw:-9,dk:0,a:APPX.map(()=>({off:-1})),nx:2})},
 flip(s){s.on=1-s.on;s.sw=s.t;s.nx=s.t+(s.on?3.2:7)},
 pull(s,i){const a=s.a[i];if(a.off>=0)return;a.off=s.t;s.found=1;if(s.a.every(b=>b.off>=0))s.all=s.t},
 tick(s,t,dt){s.dk=near(s.dk,1-s.on,14,dt);if(U(s,'all')>4.6&&s.all!=null){s.all=null;for(const a of s.a){a.off=-1;a.back=t}}if(t>s.nx&&(!s.touched||t-s.last>9)&&s.all==null)this.flip(s)},
 draw(s,t){const G=470,d=s.dk,u=U(s,'sw'),W=mixc(Y,'#625c78',d);g.fillStyle=W;g.fillRect(0,0,840,600);
  // window with a moon, sockets, disco ball
  rr(40,60,150,150,12,WHITE,M());rr(54,74,122,122,6,mixc(CR,'#17161c',d),{lw:4.6,matt:1});if(d>.5){ell(128,122,22,22,CR,{lw:0});ell(138,115,20,20,'#17161c',{lw:0});for(const[a,b]of[[76,98],[90,160],[152,172]])ell(a,b,2.6,2.6,CR,{lw:0})}else{g.save();g.beginPath();g.rect(56,76,118,118);g.clip();cloud(112+8*sin(t*.5),142,.55);g.restore()}line([[115,74],[115,196]],INK,4.6);
  const quiet=s.all!=null,by=mix(-70,118,ss((d-.2)/.8)*(quiet?0:1));line([[420,-10],[420,by]],INK,5);ell(420,by,44,44,WHITE,M({sh:[-7,-7]}));g.save();g.beginPath();g.arc(420,by,42,0,7);g.clip();for(let i=-3;i<4;i++){ell(420,by,abs(44*sin(i*.5+mod(t*(U(s,'ball')<1.6?5:1),.5))),44,null,{lw:2.6});line([[370,by+i*14],[470,by+i*14]],INK,2.6)}g.restore();
  if(d>.3&&!quiet)for(let i=0;i<12;i++){const a=t*.7+i*PI/6,r=180+90*rnd(i);ghostA(.75*d,()=>ell(420+cos(a)*r*1.6,215+sin(a)*r*.6,12,8,i%2?Y:WHITE,{lw:0}))}
  // pull cord
  const pull=26*hit(u,5,16);line([[786,-10],[786,196+pull]],INK,5);at(786,212+pull,()=>ell(0,0,17,20,d>.5?Y:WHITE,M({sh:[-4,-4]})));
  // Lefty comes up from behind the worktop when everything is unplugged
  if(quiet){const a=U(s,'all')-.7,k=pop(a,.5)*(1-ss((a-3.3)/.3));if(k>.01){g.save();g.beginPath();g.rect(0,0,840,G);g.clip();at(296,G+178-178*k+6,()=>{leftyRig(lz({face:'joy',rx:62,ry:-128,hF:'grip',eF:1,lx:-68,ly:-118,hN:'open',eN:-1}),{t});coin(66,-150,24,0)});g.restore();spark(362,G-120,a-.3,8,70)}}
  // worktop
  g.fillStyle=mixc(WHITE,'#8a8699',d*.55);g.fillRect(0,G+28,840,120);rr(-20,G,880,28,0,mixc(CR,'#a39d92',d*.45),M());for(const x of[210,420,630])line([[x,G+30],[x,600]],INK,4);for(const x of[105,315,525,735])line([[x-26,G+62],[x+26,G+62]],INK,7);
  APPX.forEach(([k,x,fx,fy],i)=>{const a=s.a[i],off=a.off>=0,ou=t-a.off,X=x+(i===0?112:i===1?88:94),SY=272;
   rr(X-24,SY-24,48,48,9,WHITE,M());if(off)for(const[p,q]of[[0,-9],[-8,6],[8,6]])rr(X+p-2,SY+q-4,4,8,1,INK,{lw:0});
   const pu=off?cl(ou/.45):0,Px=mix(X,X+6,pu),Py=off?mix(SY,G-12,pu*pu)-60*sin(PI*pu):SY,pr=off?pu*1.7:0;
   path(`M${x+46} ${G-16}C${x+80} ${G-4} ${Px-10} ${off?G-10:G-20} ${Px} ${Py+(off?0:12)}`,null,{lw:7});at(Px,Py,()=>rr(-14,-14,28,28,7,off?WHITE:CR2,M({sh:[-3,-3]})),{r:pr});if(off)spark(X,SY,ou,7,44);
   const bt=t*6.2+i*1.1,aw=off?0:s.on?0:pop(u-.05*i,.4),land=s.on?hit(u-.02*i,9,24)*.3:0;
   const base={t,body:APP[k],fx,fy,aw:k==='telly'?70:k==='toaster'?56:42,hip:36};
   if(off){crit(x,G,{...base,H:47,legs:0,arms:0,eye:'shut',m:'flat',r:0,sq:.3*hit(ou,7,20)});for(let z=0;z<2;z++){const v=mod(t*.45+z/2+i*.2,1);ghostA(sin(PI*v),()=>txt('z',x+34+v*24,G-112-v*46,28+v*14,d>.5?WHITE:INK))}}
   else if(s.on){const sly=u>1&&u<9?sin(u*2.2+i):0;crit(x,G,{...base,H:47,legs:0,arms:0,look:u<.9?(i===1?0:i?-.9:.9):sly>0.4?.9:sly<-.4?-.9:0,ly:u<.9?-.9:0,m:i===0&&u<1.5?'chew':'flat',sq:land+.24*hit(U(s,'ap'+i),7,20),r:wig(s,'ap'+i,.08,22),eye:u<.35||U(s,'ap'+i)<.5?'wide':'dot'});if(i!==1&&u<2.4&&s.sw>0)at(x+(i?-52:62),G-120+14*mod(u*1.3,1),()=>path('M0 -10C7 0 6 8 0 8C-6 8 -7 0 0 -10Z',WHITE,{lw:3.4,matt:1}))}
   else{const hop=abs(sin(bt))*24*aw;if(k==='toaster'){const j=max(0,sin(bt*.5))*46;at(x,G-47-46*aw-hop-34-j,()=>{path('M-24 26V-10C-34 -28 34 -28 24 -10V26Z',CR2,{lw:OL,matt:1,sh:[-4,-3]})},{r:.06*sin(bt)})}
     crit(x,G,{...base,H:47+46*aw,hop,air:1,r:.10*sin(bt),eye:'joy',m:'grin',bendUp:1,hands:[[-base.aw-20,-34+16*sin(bt)],[base.aw+20,-34-16*sin(bt)]],sq:.1*(1-abs(sin(bt)))});if(k==='kettle')for(let z=0;z<3;z++){const v=mod(t*1.1+z/3,1);ghostA((1-v)*.9,()=>ell(x-76-v*26,G-134*aw-hop-v*50,8+v*12,8+v*12,WHITE,{lw:0}))}}});
  // your money, passed overhead; it drops when the light comes on
  const up=APPX.filter((_,i)=>s.a[i].off<0);if(!s.on&&d>.6&&up.length>1){for(let i=0;i<3;i++){const p=mod(t*.42+i/3,1),v=p*2,l=v<1,q=l?v:v-1,A=up[0][1],B=up[up.length-1][1],X=l?mix(A,B,q):mix(B,A,q),Yy=G-190-(l?130:62)*sin(PI*q);coin(X,Yy,25,t*5+i)}}
  else if(s.on&&u<1.5&&s.sw>0)for(let i=0;i<3;i++){const x=[258,330,520][i],h=u<.32?mix(-190,0,(u/.32)**2):-40*abs(sin((u-.32)*8))*Math.exp(-3*(u-.32));ghostA(1-ss((u-1.2)/.3),()=>coin(x+u*20,G-24+h,24,u<1?u*9:9))}
  if(!s.touched)glove(786,186+pull,t,.5);else if(!s.on&&d>.9&&!s.found)glove(277,250,t,.4)},
 which(x,y){return y>250&&y<500?APPX.findIndex(([,X])=>abs(x-X)<95):-1},
 down(s,x,y){const i=this.which(x,y);if(i>=0&&!s.on)this.pull(s,i);else this.flip(s)},
 key(s){if(!s.on){const i=s.a.findIndex(a=>a.off<0);if(i>=0){this.pull(s,i);return}}this.flip(s)},hot(s,x,y){return x>740||(!s.on&&this.which(x,y)>=0)||y<250}};
// ---- FREELOADERS: subscriptions on your sofa
const FREE={film(){APP.telly()},disc(t){at(0,0,()=>{ell(0,0,56,56,SL,M({sh:[-6,-6],sc:'rgba(0,0,0,.28)'}));for(const r of[49,42])ell(0,0,r,r,null,{lw:2,ink:'#6b6680'});ell(0,0,34,34,Y,M())})},bell(){path('M-28 -22C-40 -76 40 -76 28 -22',null,{lw:28});path('M-28 -22C-40 -76 40 -76 28 -22',null,{lw:17,ink:SL});path('M-34 -26C-62 -6 -54 46 -30 46H30C54 46 62 -6 34 -26Z',SL,M({sh:[-7,-6],sc:'rgba(0,0,0,.28)'}));ell(0,12,33,28,CR2,{lw:4.4,matt:1})}};
const FK=[['film',128,-11,0,'Miss me?'],['disc',262,0,0,'One month?'],['bell',384,0,12,'New you!']];
function bigSofa(f){if(!f){rr(46,-268,436,230,38,WHITE,M({sh:[-8,-8]}));for(const x of[192,328])line([[x,-262],[x,-120]],INK,4)}else{for(const x of[56,472])rr(x-14,-16,28,16,3,SL,M());rr(44,-112,440,92,14,WHITE,M({sh:[0,-10]}));line([[78,-62],[450,-62]],INK,4)}}
SCENES.subs={burst:7.5,w:840,h:600,label:'Three subscriptions lounging on May’s sofa. Tap one to launch it off.',
 init(s){s.a=FK.map(()=>({st:'sit',at:-9}));s.nx=3},
 boot(s,i){const a=s.a[i];if(a.st!=='sit')return;a.st='fly';a.at=s.t;s.hit=s.t;s.nx=s.t+4.2;if(s.a.every(b=>b.st==='fly'||b.st==='gone'))s.all=s.t},
 tick(s,t){s.a.forEach((a,i)=>{const u=t-a.at;if(a.st==='fly'&&u>1.1){a.st='gone';a.at=t}else if(a.st==='gone'&&u>3.4&&!(U(s,'all')<3.4)&&!s.a.some(b=>b.st==='chute')){a.st='chute';a.at=t;s.all=null}else if(a.st==='chute'&&u>2.6){a.st='sit';a.at=t}});
  if(t>s.nx&&(!s.touched||t-s.last>7)){s.k=((s.k??0)+1)%3;if(s.a[s.k].st==='sit')this.boot(s,s.k);else s.nx=t+.4}},
 draw(s,t){const G=520;g.fillStyle=Y;g.fillRect(0,0,840,600);g.fillStyle=CR;g.fillRect(0,G-22,840,200);line([[-9,G-22],[850,G-22]],INK,5);rr(610,60,130,96,6,WHITE,M());at(675,108,()=>{txt('MY SOFA',0,-14,26);txt('MY RULES',0,17,26)});
  at(20,G,()=>{bigSofa(0);arm(0);const legs=[];
   FK.forEach(([k,x,fx,fy,msg],i)=>{const a=s.a[i],u=t-a.at,b={t:t+i*3,body:FREE[k],fx,fy,aw:k==='film'?70:k==='disc'?54:46,legs:0},seat=-112;
    const E=mod(t*.55+i*.37,1),eat=E<.35;
    if(a.st==='sit'){const l=u<1?hit(u,7,20):0;crit(x,seat+4,{...b,H:50,sq:.22*l+.015*sin(t*2+i),eye:eat?'dot':i===1?'half':'dot',look:eat?0:[.5,0,-.5][i],m:eat?'wow':E<.7?'chew':'smile',hands:[[-b.aw-6,26],[b.aw+(eat?-4:4),eat?-2:26]]});if(eat)at(x,seat-46,()=>{const p=E/.35;coin(mix(b.aw+4,fx+6,p),mix(-2,fy+9,p)+4*sin(PI*p),14*(1-.45*p),0)});for(const k2 of[-1,1])legs.push([x+k2*17,seat+2,t*3+i+k2*.7])}
    else if(a.st==='fly'){const w=u<.13,h=w?0:(u-.13)*1250-520*(u-.13)**2;at(x,seat,()=>{const sp=w?0:min(70,h)*Math.exp(-3.2*max(0,u-.25));if(sp>2){for(let j=0;j<5;j++)line([[-20,-sp*j/5],[20,-sp*(j+.5)/5],[-20,-sp*(j+1)/5]],INK,5);rr(-34,-sp-10,68,12,5,SL,M())}});if(h<900)crit(x+(w?0:h*.10),seat-h,{...b,H:50,legs:1,hip:30,air:0,sq:w?.35*u/.13:-.16,eye:w?'tight':'wide',m:w?'flat':'yell',r:w?0:u*2.4*(i-1||.6),hands:[[-b.aw-26,-26],[b.aw+26,-26]],bendUp:1});if(!w)puff(x,seat-14,u-.13,7,60)}
    else if(a.st==='chute'){const v=cl(u/2.2),y=mix(-640,0,1-(1-v)**1.5),sw=.09*sin(u*3.2)*(1-v),fold=1-ss((u-2.2)/.3);if(v>=1)for(const k2 of[-1,1])legs.push([x+k2*17,seat+2,t*3+i+k2*.7]);at(x,seat+4+y,()=>{if(fold>.02)at(0,-50,()=>{for(const q of[-86,-30,30,86])line([[q*fold,-150*fold],[q*.4,-20]],INK,3.4);at(0,-150*fold,()=>{path('M-100 0C-96 -92 96 -92 100 0C76 -14 56 -14 34 0C12 -14 -12 -14 -34 0C-56 -14 -76 -14 -100 0Z',Y,M({sh:[-8,-6],sc:'rgba(200,110,0,.28)'}));txt(msg,0,-36,31)},{sx:fold,sy:fold})});crit(0,0,{...b,H:50,legs:1,hip:30,dangle:0,eye:'joy',m:'grin',hands:[[-b.aw-8,-34],[b.aw+8,-34]],bendUp:1})},{r:sw})}});
   bigSofa(1);for(const[x,y,p]of legs){const w=9*sin(p);curve(x,y,x+w*.3,y+30,x+w,y+52,INK,9);at(x+w,y+58,()=>shoe([0,0],w*.012,Y,{plain:1}),{s:.66})}arm(1)});
  const all=s.all!=null&&U(s,'all')<3.4,h=U(s,'hit'),gone=s.a.filter(a=>a.st==='gone'||a.st==='fly').length,ch=s.a.some(a=>a.st==='chute');
  const P=all?pz({lx:-66,ly:-212,rx:74,ry:-212,eN:-1,face:'joy',hN:'open',hF:'open',y:-120-14*abs(sin(t*7)),ay:-16*abs(sin(t*7)),by:-16*abs(sin(t*7))}):h<1.5?pz({face:'joy',rx:82,ry:-196,hF:'curl',eF:-1}):ch?pz({face:'wow',look:.6,ly2:-1}):pz({face:'fed',lx:-34,ly:-114,rx:34,ry:-114,eF:-1,ba:-.22*max(0,sin(t*9)),look:.7,ly2:.2});
  if(all)confetti(690,300,U(s,'all'));
  at(690,G+6,()=>{shadow(0,2,62);human(alive(P,t),{t,...MAYO,blink:blinkAt(t,5)})},{sx:-1.08,sy:1.08});
  if(!s.touched&&s.a[1].st==='sit'&&t-s.a[1].at>1)glove(282,G-226,t);function arm(k){rr(k?452:0,-172,64,156,26,WHITE,M({sh:[-7,-7]}))}},
 which(x,y){return y>230&&y<470?FK.findIndex(([,X])=>abs(x-20-X)<66):-1},
 down(s,x,y){const i=this.which(x,y);if(i>=0)this.boot(s,i)},key(s){const i=s.a.findIndex(a=>a.st==='sit');if(i>=0)this.boot(s,i)},hot(s,x,y){return this.which(x,y)>=0}};

// ---- BREAK-UP: shut the door and the offers get better
const OFFER=[['One more','chance?'],['Money off?'],['MORE','money off?'],['OK. My','best price.']];
const routerB=(k,t,sad)=>()=>{for(const q of[-1,1]){line([[q*42,-30],[q*(56+(sad?16:0)),-(sad?64:88)]],INK,13);line([[q*42,-30],[q*(56+(sad?16:0)),-(sad?64:88)]],SL2,4)}rr(-72,-36,144,74,16,WHITE,M({sh:[-7,-7]}));for(let i=0;i<3;i++)ell(-22+i*22,28,4.6,4.6,mod(t*3+i,3)<1.4?Y:SL,{lw:3,matt:1})};
SCENES.router={burst:5,w:840,h:600,label:'A broadband router on the doorstep, begging Ann to stay. Tap to shut the door and hear a better offer.',
 init(s){Object.assign(s,{k:0,sl:-9,nx:3.4})},
 slam(s){if(U(s,'sl')<2.1)return;s.sl=s.t;s.nx=s.t+4.6},
 tick(s,t){const u=U(s,'sl');if(u>1&&s.did!==s.sl&&s.sl>=0){s.did=s.sl;s.k=(s.k+1)%4;if(s.k===3)s.win=t+.9}if(t>s.nx&&(!s.touched||t-s.last>8)){this.slam(s)}},
 draw(s,t){const G=520,u=U(s,'sl'),k=s.k,open=u<.14?1-u/.14:u<1.6?0:pop(u-1.6,.4),shake=u>.14&&u<.6?hit(u-.14,9,60)*7:0,win=k===3&&u>1.9,shut=open<.05;
  g.save();g.translate(shake,0);g.fillStyle=Y;g.fillRect(-20,-20,880,640);g.fillStyle=YK;for(const[x,y]of[[40,90],[320,60],[372,330],[40,400],[760,250],[690,60],[352,430],[770,420]]){g.beginPath();g.roundRect(x,y,58,22,6);g.fill()}
  g.fillStyle=CR;g.fillRect(-20,G-4,880,200);line([[-20,G-4],[860,G-4]],INK,5);
  // doorway, person, door
  rr(92,G-366,226,364,8,WHITE,M());rr(112,G-346,186,344,2,SL,M());g.save();g.beginPath();g.rect(114,G-344,182,340);g.clip();line([[205,G-350],[205,G-322]],INK,5);
  const P=win?pz({face:'joy',rx:70,ry:-206,hF:'open',lx:-34,ly:-112}):pz({face:u<.14?'push':k===0?'fed':k===1?'think':'smug',look:.7,lx:-34,ly:-114,rx:34,ry:-114,eF:-1});at(196,G-6,()=>human(alive(P,t),{t,who:WHO.ann,blink:blinkAt(t,3)}),{s:1});g.restore();
  const w=186*(1-open);if(open>.9)rr(100,G-346,22,344,4,SL,M());else{rr(112,G-346,max(8,w),344,4,SL,M({sh:[-8,-6],sc:'rgba(0,0,0,.28)'}));if(w>120){const q=w/186;at(112,0,()=>{g.scale(q,1);rr(26,G-318,134,96,8,SL2,{lw:4,matt:1});txt('7',93,G-268,62,Y);rr(58,G-182,70,22,8,Y,M());rr(26,G-140,134,112,8,SL2,{lw:4,matt:1});ell(164,G-172,9,9,Y,M())})}}
  if(shut&&u<.7)for(const[a,b]of[[330,170],[344,260],[332,350]])line([[a+10+u*40,b],[a+36+u*60,b+(b-260)*.12]],INK,6);
  rr(84,G-6,244,16,4,SL,M());
  // weather over the router only
  const X=572,wet=win?1-ss((u-1.9)/.4):1;if(wet>.02){for(let i=0;i<16;i++){const p=mod(t*1.5+rnd(i),1),x=X-110+220*rnd(i+20);ghostA(wet,()=>line([[x,120+p*390],[x-5,142+p*390]],SL2,5))}at(X+6*sin(t),84,()=>cloud(0,0,1.9,WHITE),{s:wet})}else at(X+150,96,()=>{for(let i=0;i<8;i++)at(0,0,()=>line([[54,0],[74,0]],INK,6),{r:i*PI/4+t*.4+4*ss(U(s,'zap')/1.2)*(U(s,'zap')<9?1:0)});ell(0,0,42,42,WHITE,M({sh:[-6,-6]}))},{s:pop(u-2.3)});
  const kn=[1.14,1.34].map(a=>bet(u,a,a+.16)?sin((u-a)/.16*PI):0),K=max(...kn),over=u<3?ss((u-.86)/.26)*(1-ss((u-1.54)/.26)):0,stroll=over>.03&&over<.97,sad=u>.14&&u<.9;
  // suitcase, then the router with its sign
  at(X+122,G,()=>{path('M-16 -76V-94H16V-76',null,{lw:7});rr(-40,-78,80,72,10,WHITE,M({sh:[-6,-6]}));for(const q of[-22,22])line([[q,-76],[q,-8]],INK,4);rr(-10,-54,20,16,3,Y,{lw:3.4,matt:1})},{r:wig(s,'bag',.16,20)});
  if(win)confetti(X,330,u-1.95);
  const sg=u<.14&&s.sl>=0?1:sad?1-ss((u-.14)/.15):u<1.85&&u>=0&&s.sl>=0?0:pop(u-1.85,.42),rows=OFFER[k];
  if(sg>.02)at(X-6,G-150,()=>{line([[-60,30],[-52,-60]],INK,13);line([[-60,30],[-52,-60]],WOOD,5);tag(rows,0,-112,1,42,win?Y:WHITE,.03*sin(t*4))},{s:sg});
  at(X-150*over,G,()=>{shadow(0,2,60);crit(0,0,{t,body:routerB(k,t,sad),H:92,hip:34,aw:66,fy:-2,hop:win?22*abs(sin(t*7)):6*abs(sin(t*3)),air:win,walk:stroll,pace:24,eye:win?'joy':sad?'dot':'dot',look:-.9,ly:sad?.9:-.3,m:win?'grin':sad?'sad':K?'flat':'smile',sq:.2*hit(u-.14,7,22)+.22*hit(U(s,'beg'),6,20),r:wig(s,'zap',.16,34),hands:[sg>.4&&!K?[-70,-34]:[over>.5?-84-14*K:-94,over>.5?-14:34],[88,30]],bendUp:sg>.4,over(){if(!win)for(const q of[-1,1])line([[-4.5+q*13-6,-19-(q<0?0:4)],[-4.5+q*13+6,-19-(q<0?4:0)]],INK,4.4)}})});
  if(K>.4)for(const[a,b]of[[298,-142],[288,-110],[298,-78]])line([[a,G+b],[a-24,G+b+(b+110)*.5]],WHITE,6);
  if(win){for(let i=0;i<3;i++){const v=mod(t*.5+i/3,1);ghostA(sin(PI*v),()=>heart(372+22*sin(v*6+i),360-v*200,1.1,WHITE))}}
  g.restore();if(!s.touched&&!shut)glove(118,G-200,t)},
 down(s){this.slam(s)},key(s){this.slam(s)},hot:()=>true};
// ---- AIRPORT: drag Lefty to make the flight later
function onHead(P,f){const S1=plus([P.x,P.y],[sin(P.lean)*70,-cos(P.lean)*70]);at(S1[0],S1[1],f,{r:P.head+P.lean*.45})}
function pigeon(x,y,t){at(x,y,()=>{for(const k of[-5,7])line([[k,-2],[k,8]],Y,4);path('M-34 -16C-20 -14 -16 -26 2 -28C6 -44 26 -46 30 -30C32 -10 18 0 0 0C-14 0 -24 -4 -34 -16Z',WHITE,M({sh:[-4,-4]}));poly([[29,-34],[42,-29],[29,-26]],Y,{lw:4,matt:1});ell(22,-33,3,3.4,INK,{lw:0});path('M-14 -14C-4 -20 8 -18 12 -12C4 -4 -8 -4 -14 -14Z',SL2,{lw:3.6,matt:1})},{r:.08*sin(t*5),sy:1+.03*sin(t*8)})}
// a whole beard: sideburns from the hair, down in front of the ear, along the jaw, a moustache and a gap for the mouth. L is how far it hangs, sw its swing, mx the middle of the mouth
const beardP=(L,sw,mx)=>`M-25 -66L-13 -66C-13 -50 -12 -34 -3 -29C5 -26 9 -33 ${mx} -32.5C${mx+9} -33 ${mx+13} -27 43 -29C49 -34 51 -42 53 -54C58 -38 57 -20 53 -6C54 ${L*.45} ${40+sw} ${4+L*.85} ${16+sw} ${6+L}C${-8+sw*.6} ${4+L*.85} -30 ${L*.4} -33 -14C-30 -17 -23 -20 -20 -27C-17 -36 -19 -50 -25 -66Z`;
// where each bristle of the stubble sits: inside the beard's outline, inside the face, clear of the mouth
let BRIS;const bristles=()=>{if(BRIS)return BRIS;const c=document.createElement('canvas').getContext('2d'),p=new Path2D(beardP(0,0,20));BRIS=[];for(let i=0;BRIS.length<210&&i<4000;i++){const x=-34+90*rnd(i+.5),y=-64+62*rnd(i+4000.5);if(c.isPointInPath(p,x,y)&&((x-21)/12)**2+((y+23)/8)**2>1&&((x-6)/46)**2+((y+50)/45)**2<1)BRIS.push([x,y,rnd(i+9)])}return BRIS};
// k is how far the growth has got: dots at first, then longer bristles, then the gaps fill in without leaving the face, then it swells past the jaw and L lets it hang
function beard(k,L,sw,mx,face,t){const big=face==='wow'||face==='joy'||face==='glad',mo=(FACES[face]||FACES.ok)[1],full=ss((k-.4)/.35),out=ss((k-.75)/.25),z=.88+.12*out;
  if(full<1){const n=ss(k/.45),B=bristles();ghostA(.30*n,()=>{g.fillStyle='#2b2b3a';g.save();g.beginPath();g.ellipse(6,-50,46,45,0,0,7);g.clip();g.fill(new Path2D(beardP(0,0,mx)+`M${mx+13} -23A12 7.5 0 1 0 ${mx-11} -23A12 7.5 0 1 0 ${mx+13} -23Z`),'evenodd');g.restore()});
   g.strokeStyle='#2b2b3a';g.lineCap='round';g.lineWidth=2.4;g.beginPath();for(const[x,y,q]of B){const a=cl(n*1.7-q*.7);if(a<=0)continue;const l=.6+a*(1+13*k*k);g.moveTo(x,y);g.lineTo(x+(x-10)*.012*l,y+l)}g.stroke()}
  if(full>0)ghostA(full,()=>{g.save();if(out<=0)g.clip(new Path2D('M-46 -50C-48 -90 -20 -101 6 -101C41 -101 56 -82 56 -50C56 -18 38 -.5 6 -.5C-24 -.5 -45 -16 -46 -50Z'));at(8,-42,()=>at(-8,42,()=>path(beardP(L,sw,mx),'#2b2b3a',M({sh:[-5,-4],sc:'rgba(0,0,0,.3)'}))),{sx:.98+.02*out,sy:z});g.restore();
   ell(mx+1,big?-21:-23,big?13:11,big?10:6.5,'#e8b088',{lw:0});mouth(mx+1,-24+(big?1:0),mo,abs(sin(t*9)));
   if(L>30)for(const q of[-6,12,30])curve(q,2,q+sw*.4,L*.3,q*.7+5+sw*.7,L*.62,'#50506e',3.4)})}
const HX=h=>84+h*112;
SCENES.airport={w:840,h:600,grabs:1,role:'slider',label:'Lee waits at the airport. Drag Lefty, or use the arrow keys, to make the flight later.',
 init(s){Object.assign(s,{h:0,pv:0,v:0,ph:0,go:0,hop:0})},
 tick(s,t,dt){const o=s.h;if(s.held){const to=cl((s.px-84)/112,0,6);s.h=near(s.h,to,16,dt);if(abs(s.h-to)<.01)s.h=to}else if(s.goal!=null){s.h=near(s.h,s.goal,10,dt);s.last=t;if(abs(s.h-s.goal)<.01){s.h=s.goal;s.goal=null}}else if(!s.touched||t-s.last>5){s.go+=dt;if(s.go<0){}else if(s.h<6&&!s.rew)s.h=min(6,s.h+dt*(s.h>2.7&&s.h<3.2?.45:.72));else if(!s.rew){s.rew=t+1.8}else if(t>s.rew){s.h=max(0,s.h-dt*9);if(s.h===0){s.rew=0;s.go=-.8}}}
  if((s.pv<2.999)!==(s.h<2.999))s.cross=t;if(s.pv<=4.16&&s.h>4.16)s.c4=t;s.pv=s.h;s.v=near(s.v,(s.h-o)/max(dt,.001),12,dt);s.ph+=(s.h-o)*9},
 draw(s,t){const h=s.h,G=462,paid=h>=2.999,cu=U(s,'cross'),day=h/6,sky=mixc(CR,'#17161c',ss((h-1.6)/2.2));
  g.fillStyle=Y;g.fillRect(0,0,840,600);
  // window: sun goes down, moon comes up, everyone else takes off
  rr(462,34,344,206,14,WHITE,M());g.save();{const p=new Path2D();p.roundRect(478,50,312,174,6);g.fillStyle=sky;g.fill(p);g.clip(p);ell(520+day*180,86+day*230,26,26,Y,{lw:4.6,matt:1});const m=ss((h-3)/1.6);ell(730,260-m*170,20,20,CR,{lw:4.6,matt:1});if(h>3.4)for(const[a,b]of[[520,84],[590,120],[655,76],[560,166]])ell(a,b,2.6+.8*sin(t*3+a),2.6,CR,{lw:0});cloud(mod(560-t*9,420)+440,146,.62);const p2=mod(h*1.4+.15+t*.02,1);if(U(s,'win')>2)at(450+p2*390,226-p2*150,()=>{path('M-52 6C-30 -12 26 -14 46 -4C54 4 46 10 30 10H-44Z',WHITE,M({sh:[-3,-4]}));poly([[-48,2],[-64,-24],[-48,-24],[-32,-4]],SL,M());poly([[-2,6],[-24,30],[-8,30],[22,6]],Y,M());for(const q of[-14,0,14])ell(q,-3,2.6,2.6,INK,{lw:0})},{r:-.32,s:.86})}g.restore();loopPlane(s);line([[634,50],[634,224]],INK,5);rr(478,50,312,174,6,null,{lw:4.6,matt:1});
  // the board
  const hh=floor(h+.001),mm=floor(mod(h+.001,1)*6)*10;for(const x of[110,360])line([[x,-10],[x,52]],INK,8);rr(34,48,398,188,16,SL,M({sh:[-7,-7],sc:'rgba(0,0,0,.28)'}));txt('Flight late by',233,86,32,CR);const D=[hh+'h',String(mm).padStart(2,'0')+'m'];D.forEach((d,i)=>{const x=146+i*176;rr(x-78,110,156,58,8,paid?Y:CR,M());line([[x-78,139],[x+78,139]],'rgba(23,22,28,.16)',3);txt(d,x,140,46)});at(233,204,()=>txt(paid?h>4.16?'Could be up to £520':'Could be up to £350':'Nothing yet',0,0,33,paid?Y:WHITE),{s:1+.22*hit(cu,6,18)+.22*hit(U(s,'c4'),6,18)});
  // floor and track
  g.fillStyle=CR;g.fillRect(0,G,840,200);line([[-9,G],[850,G]],INK,5);
  // Lee on the suitcase
  const LX=628;at(LX+wig(s,'bag',34,7),G+22,()=>{shadow(20,2,96);path('M-20 -92V-112H20V-92',null,{lw:7});rr(-58,-92,104,82,12,WHITE,M({sh:[-7,-7]}));for(const q of[-34,22])line([[q,-90],[q,-12]],INK,4);for(const q of[-38,28])ell(q,-5,8,8,SL,M());
   const slump=ss((h-1)/1.6)*(paid?0:1),asleep=!paid&&h>2.1,face=paid?(cu<.7?'wow':h>4.6?'joy':'glad'):h<.8?'ok':h<1.5?'think':asleep?'calm':'fed';
   const P=alive(SIT({y:-104+(paid?-6*abs(sin(cu*9))*Math.exp(-cu*1.5):0),lean:.02+.20*slump,head:.02+.22*slump,face,look:.35,lx:paid?-60:38,ly:paid?-206:-100,rx:paid?80:52,ry:paid?-204:-98,eN:paid?-1:1,eF:1,hN:paid?'open':'curl',hF:paid?'open':'curl',ax:44,bx:64}),t),grow=cl((h-.15)/1.6),len=max(0,h-1.45)*34;
   human(P,{t,...LEEO,blink:asleep?0:blinkAt(t,4),fore(){if(grow>0)onHead(P,()=>beard(grow,len,(4*sin(t*2)+s.v*-4+wig(s,'lee',34,16))*cl(len/80),18+7*P.look,face,t));if(h>4)onHead(P,()=>at(6,-112,()=>pigeon(0,-4-(U(s,'lee')<.8?74*sin(PI*U(s,'lee')/.8):0),t*(U(s,'lee')<.8?6:1)),{s:pop((h-4)*2,.45)}))}});
   if(asleep)for(let k=0;k<2;k++){const z=mod(t*.5+k/2,1);ghostA(sin(PI*z),()=>txt('z',92+z*26,-250-z*50,30+z*16))}});
  if(paid)for(let i=0;i<7;i++){const row=i<4?0:i<6?1:2,x=446+[0,40,80,120,20,60,40][i],y=G+22-row*36-22,a=cu-.05*i;const f=a<.35?mix(-420,0,cl(a/.35)**2):-22*abs(sin((a-.35)*9))*Math.exp(-4*(a-.35));if(a>0)coin(x,y+f,22,a<.35?a*14:0)}if(paid)confetti(LX+20,190,cu,20);
  // hours painted on the floor, and the flag where it starts to count
  const Ty=576;line([[84,Ty],[756,Ty]],INK,14);line([[84,Ty],[756,Ty]],WHITE,5);if(paid)line([[HX(3),Ty],[756,Ty]],Y,5);for(let i=0;i<7;i++)ell(HX(i),Ty,i===3?11:7,i===3?11:7,i===3?Y:WHITE,{lw:4,matt:1});at(HX(3),Ty-6,()=>{line([[0,0],[0,-152]],INK,8);at(0,-152,()=>path(`M0 0H-76L-62 ${18+2*sin(t*5)}L-76 36H0Z`,Y,M()),{r:.03*sin(t*4)});txt('3h',-30,-133,28)});
  at(HX(h),Ty-2,()=>{const v=cl(abs(s.v)*1.4),f=s.v<-.4?-1:1;at(0,0,()=>leftyRig(lw(s.ph*2.4,{look:.7,face:s.held?'joy':'dot',rot:.05+.12*v,...(v<.15?{ax:-17,ay:0,bx:17,by:0}:{})},max(.15,v)),{t,blink:blinkAt(t,1)}),{sx:.72*f,sy:.72});if(!s.touched&&abs(h-3)>.9)at(0,0,()=>{for(const q of[-1,1]){const z=6*abs(sin(t*4));line([[q*(54+z),-74],[q*(70+z),-62],[q*(54+z),-50]],INK,7)}})})},
 hot(s,x,y){return abs(x-HX(s.h))<70&&y>420},down(s,x,y){s.goal=null;if(this.hot(s,x,y))return'grab';if(y>470)s.goal=cl(Math.round((x-84)/56)/2,0,6)},up(s){s.last=s.t;s.rew=0;s.go=0},
 key(s,k){s.goal=cl(Math.round(2*(s.goal??s.h))/2+(k==='ArrowLeft'?-.5:.5),0,6)}};
// ---- LOST PAGE: it is under the rug
const pageB=()=>{path('M-46 -58H24L48 -34V58H-46Z',WHITE,M({sh:[-7,-6]}));path('M24 -58V-34H48Z',CR2,M());for(const y of[30,43])line([[-28,y],[y>40?8:28,y]],INK,4)};
SCENES.lost={burst:5,w:840,h:480,label:'Lefty standing over a suspicious lump in the rug. Tap the lump.',
 init(s){Object.assign(s,{x:330,to:330,lx:422,n:0,run:-9,hopT:-9,nx:3})},
 poke(s){if(U(s,'run')<4.6)return;s.n++;s.pk=s.t;s.nx=s.t+2.8;if(s.n>=3){s.n=0;s.run=s.t;s.rx=s.x;s.rl=s.lx}else s.to=s.x>420?200+rnd(s.t)*60:560+rnd(s.t)*60},
 tick(s,t,dt){const u=U(s,'run');if(u<4.6)return;if(s.run>0&&u<4.7){s.x=s.to=330;s.lx=422}const d=s.to-s.x;s.x+=cl(d,-1,1)*min(abs(d),620*dt);const l=s.x+92-s.lx;if(U(s,'pk')>.34)s.lx+=cl(l,-1,1)*min(abs(l),520*dt);s.lv=abs(l)>4&&U(s,'pk')>.34?Math.sign(l):0;if(t>s.nx&&(!s.touched||t-s.last>8))this.poke(s)},
 draw(s,t){const G=404,u=U(s,'run'),ch=u<4.6,scur=abs(s.to-s.x)>4;g.fillStyle=Y;g.fillRect(0,0,840,480);g.fillStyle=CR;g.fillRect(0,G-34,840,200);line([[-9,G-34],[850,G-34]],INK,5);
  // an empty frame where the page was
  rr(92,52,150,190,8,WHITE,M());rr(110,70,114,154,4,CR2,{lw:4.4,matt:1});g.setLineDash([12,12]);rr(128,90,78,112,4,null,{lw:4,matt:1});g.setLineDash([]);txt('?',167,148,70);
  const ud=.45+(1450-(s.rx??330))/620,bump=ch?(u<.12?1-u/.12:pop(u-ud-.16,.35)):1,bx=ch&&u>1?330:s.x,wob=scur?sin(t*38)*5:2*sin(t*2.2),H=(88+wob)*bump+(U(s,'pk')<.4?16*hit(U(s,'pk'),8,26):0),R=112;
  const rug=dy=>{const p=new Path2D();p.moveTo(70,G+dy);p.lineTo(bx-R,G+dy);p.bezierCurveTo(bx-R*.5,G+dy,bx-R*.62,G-H+dy,bx,G-H+dy);p.bezierCurveTo(bx+R*.62,G-H+dy,bx+R*.5,G+dy,bx+R,G+dy);p.lineTo(770,G+dy);p.lineTo(770,G+20);p.lineTo(70,G+20);p.closePath();return p};
  const page=(x,y,o)=>crit(x,y,{t,body:pageB,H:88,hip:52,aw:44,fy:-14,fx:-2,...o});
  if(!ch&&bump>.9&&!scur)at(bx-84,G+10,()=>path('M14 2L-8 -40L-46 -20L-30 6Z',WHITE,M({sh:[-3,-3]})),{r:.06*sin(t*5)});
  const p=rug(0);shape(p,SL,M({sh:[0,-7],sc:'rgba(0,0,0,.28)'}));g.save();g.clip(p);for(let x=100;x<770;x+=46){const q=abs(x-bx)<R?H*(.5+.5*cos((x-bx)/R*PI)):0;line([[x,G-q-6],[x,G+26]],Y,9)}g.restore();shape(p,null,{lw:OL});for(let y=2;y<20;y+=8)for(const[x,k]of[[70,-1],[770,1]])line([[x,G+y],[x+k*16,G+y+2]],INK,4.4);
  if(!ch){if(U(s,'pk')<.5)puff(bx,G-60,U(s,'pk'),7,64);const o={t,blink:blinkAt(t,1)},pk=U(s,'pk'),w=s.lv;
    const L=pk<.34?lz({y:-96,face:'wide',lx:-66,ly:-100,rx:66,ry:-100,eN:-1,eF:1,hN:'open',hF:'open',ay:-14,by:-14}):w?lw(t*17,{face:'tight',look:.6,rot:.14}):lz({face:'dot',look:s.over?cl((s.px-s.lx)/200,-1,1):.5*sin(t*.8),ly2:s.over?cl((s.py-250)/150,-1,1):-1,rot:.03*sin(t*2)});
    const jump=pk<.34?60*sin(PI*pk/.34):U(s,'lf')<.4?44*sin(PI*U(s,'lf')/.4):0,below=max(0,1-abs(s.lx-bx)/R)*H*.0;at(s.lx,G+22-jump-below,()=>{leftyRig(L,o);if(!w&&pk>1)for(let i=0;i<2;i++){const z=mod(t*.6+i/2,1);ghostA(sin(PI*z),()=>at(-84-z*26,-128-z*44,()=>{ell(0,0,8,6.4,INK,{lw:0});line([[7,-1],[7,-26],[17,-20]],INK,4.6)},{r:.2*sin(z*8)}))}},{sx:(w<0?-1:1)*1.05,sy:1.05})}
  else{ // out it comes: off to the right, round the back, in from the left, and under again
    const v=620,pu=u-.45;if(u<.45)page(s.rx,G+18,{hop:90*sin(PI*u/.45)+20,air:1,eye:'wide',m:'yell',hands:[[-60,-30],[60,-30]],bendUp:1});
    let X=s.rx+max(0,pu)*v,back=0;if(X>930){X-=1120;back=1}const dv=(u-ud)/.26;if(back&&dv>0&&dv<1){g.save();g.beginPath();g.rect(0,0,840,G+4);g.clip();page(X-dv*20,G+18+190*dv*dv-26*sin(PI*dv),{eye:'joy',m:'poke',r:.5*dv,hands:[[-50,-50],[50,-50]],bendUp:1});g.restore()}if(u>=.45&&(!back||u<ud)&&u<4.3)page(X,G+18,{walk:1,pace:20,eye:back?'joy':'wide',m:back?'poke':'yell',look:back?-.8:.7,r:.12,hop:4,hands:[[-58,-22],[58,-22]],bendUp:1});
    let Lx=s.rl+max(0,u-1)*v,lb=0;if(Lx>930){Lx=Lx-930-190;lb=1}Lx=lb?min(Lx,422):Lx;const stop=lb&&Lx>=422;at(Lx,G+22,()=>leftyRig(u<1?lz({y:-94,face:'wide',lx:-66,ly:-100,rx:66,ry:-100,eN:-1,eF:1,hN:'open',hF:'open'}):stop?lz({face:'dot',look:0,ly2:-1}):lw(u*19,{face:'tight',look:.8,rot:.2,rx:86,ry:-70,hF:'open',eF:1}),{t}),{s:1.05});}
  if(ch)puff(330,G-20,u-ud-.16,8,80);if(!s.touched&&!ch&&!scur&&!s.lv&&U(s,'pk')>1)glove(bx-26,G-H*.9,t)},
 down(s,x,y){if(y>270)this.poke(s);else s.pk??=-9},key(s){this.poke(s)},hot(s,x,y){return y>270}};
// ---- CLAW: the machine is on your side
const CK={w:.55,grab:.8,help:2,up:2.55,move:3.15,drop:3.3,end:5.4};
const PILE=[...Array(27)].map((_,i)=>[118+(i%9)*42+(floor(i/9)%2)*21,410-floor(i/9)*30,i]);
SCENES.claw={burst:6,w:840,h:600,label:'A claw machine full of coins. Tap to drop the claw. Lefty is helping from inside.',
 init(s){Object.assign(s,{go:-9,n:0,cx:300,nx:3,ph:0})},
 drop(s){if(U(s,'go')<CK.end&&s.go>=0)return;s.go=s.t;s.gx=cl(s.cx,226,400);s.kind=s.n%3===2?1:0;s.n++;s.nx=s.t+CK.end+2.4},
 tick(s,t,dt){const u=U(s,'go'),b=s.go>=0&&u<CK.end;if(!b){s.ph+=dt;s.cx=near(s.cx,295+118*sin(s.ph*1.5),6,dt)}else if(u<CK.up)s.cx=s.gx;else if(u<CK.end-1)s.cx=near(s.cx,158,9,dt);if(t>s.nx&&(!s.touched||t-s.last>8))this.drop(s)},
 draw(s,t){const G=548,u=s.go<0?99:U(s,'go'),busy=u<CK.end,k1=s.kind===1;g.fillStyle=Y;g.fillRect(0,0,840,600);g.fillStyle=CR;g.fillRect(0,G-20,840,200);line([[-9,G-20],[850,G-20]],INK,5);
  rr(70,40,430,G-40,22,SL,M({sh:[-9,-6],sc:'rgba(0,0,0,.28)'}));rr(96,118,378,304,10,'#4b465c',M());g.save();{const p=new Path2D();p.roundRect(98,120,374,300,8);g.clip(p)}
  const low=busy?(u<CK.w?ss(u/CK.w):u<CK.help?1:u<CK.up?1-ss((u-CK.help)/.55):0):0,y=170+low*(k1?18:86),gr=k1?CK.w:1.25,shutc=busy&&u>gr&&u<CK.move?ss((u-gr)/.18):0,sx=s.cx,sway=busy?0:.10*cos(s.ph*1.5)+wig(s,'stk',.4,12);
  line([[90,134],[480,134]],INK,12);line([[90,134],[480,134]],WHITE,4);
  PILE.slice(9).forEach(([x,yy])=>coin(x,yy,24,0));
  // Lefty inside
  const hu=u-.45,rise=busy?(k1?(u<CK.help?pop(hu,.4):0):pop(hu-.25,.4)*(1-ss((u-1.75)/.25))):.30*max(0,sin(t*.9))**6;
  const Lx=busy?s.gx+(k1?0:-62):250;if(rise>.02)at(Lx,430+172*(1-rise)-(k1?-14:30)*0,()=>{leftyRig(k1?lz({face:u>CK.w?'wide':'dot',look:0,ly2:-1}):lz({face:u>1.25?'joy':'dot',look:.8,ly2:-.7,rx:62,ry:-106,hF:'grip',eF:1}),{t});if(!k1&&u<1.25)coin(64,-126,23,0)},{s:k1?1:.98});
  const claw=(x,y,r)=>at(x,y,()=>{line([[0,-260],[0,-18]],INK,9);rr(-20,-26,40,26,7,WHITE,M());for(const q of[-1,1]){const a=mix(1,.42,shutc);path(`M${q*8} 0L${q*40*a} 26L${q*(26*a-4)} 62`,null,{lw:15});path(`M${q*8} 0L${q*40*a} 26L${q*(26*a-4)} 62`,null,{lw:6,ink:Y})}},{r});
  const has=busy&&u>=1.25&&u<CK.move&&!k1,lift=busy&&k1&&u>=CK.help&&u<CK.move;
  if(lift)at(sx,y+44,()=>at(0,172,()=>leftyRig(lz({face:'wide',ax:-17+10*sin(t*20),bx:17+10*sin(t*20+2),ay:-6,by:-6,lx:-66,ly:-104+8*sin(t*24),rx:66,ry:-104-8*sin(t*24),eN:-1,eF:1,hN:'open',hF:'open'}),{t})),{r:.12*sin(t*7)});
  claw(sx,y,sway);if(has)coin(sx,y+50,23,0);
  if(busy&&u>=CK.move&&u<CK.move+.35){const f=((u-CK.move)/.35)**2*300;if(k1)at(sx,y+44+f+172,()=>leftyRig(lz({face:'wide',lx:-60,ly:-120,rx:60,ry:-120,eN:-1,eF:1,hN:'open',hF:'open'}),{t}));else coin(sx,y+50+f,23,u*9)}
  PILE.slice(0,9).forEach(([x,yy,i])=>coin(x,yy+6-(busy?14*hit(u-CK.w-.02*abs(x-s.gx)/40,8,20)*(abs(x-s.gx)<90?1:0):0),24,0));
  line([[132,170],[210,120]],'rgba(255,255,255,.35)',10);line([[128,214],[260,120]],'rgba(255,255,255,.2)',6);g.restore();rr(96,118,378,304,10,null,{lw:OL,matt:1});
  rr(96,56,378,48,10,Y,M());txt('LEFTY’S CLAW',285,81,33);
  // chute, stick and button
  rr(112,452,104,74,12,'#17161c',M());rr(290,470,160,40,12,SL2,M());at(330,474,()=>{line([[0,0],[0,-30]],INK,9);ell(0,-34,13,13,WHITE,M({sh:[-3,-3]}))},{r:cl((s.cx-285)/160,-1,1)*.4+wig(s,'stk',.7,16)});const pr=u<.2;ell(405,pr?474:470,24,13,YK,M());ell(405,pr?470:462,24,13,Y,M());
  const o=u-3.5;if(busy&&o>0){if(!k1){const q=cl(o/.7),x=mix(164,540,q),yy=mix(500,G-10,min(1,q*1.6))-70*abs(sin(q*PI*1.5))*(1-q);coin(x,yy,23,o<.7?o*12:0);if(o>.7)spark(540,G-12,o-.7,8,52)}else{const q=cl(o/.5),x=mix(164,560,q),yy=mix(G-6,G+4,q)-34*sin(PI*q);at(x,yy,()=>leftyRig(q<1?lz({face:'wide',lx:-60,ly:-120,rx:60,ry:-120,eN:-1,eF:1,hN:'open',hF:'open'}):lz({face:'joy',lx:-68,ly:-118,rx:68,ry:-118,eN:-1,eF:1,hN:'open',hF:'open',sq:.3*hit(o-.5,8,22)}),{t}),{s:mix(.6,.98,q)});}}
  if(u>=CK.end&&u<CK.end+.5&&k1)puff(560,G-70,u-CK.end,9,90);
  const good=busy&&o>.55,P=good?pz({lx:-66,ly:-212,rx:74,ry:-212,eN:-1,face:'joy',hN:'open',hF:'open',y:-120-12*abs(sin(t*8)),ay:-14*abs(sin(t*8)),by:-14*abs(sin(t*8))}):busy?pz({face:u<1.3?'think':'wow',look:.7,ly2:-.3,lx:-34,ly:-112,rx:60,ry:-128,hF:'flat'}):pz({face:'aim',look:.8,lx:-34,ly:-112});
  at(700,G+4,()=>{shadow(0,2,62);human(alive(P,t),{t,who:WHO.kit,top:WHITE,leg:NAVY,blink:blinkAt(t,6)})},{sx:-1.05,sy:1.05});if(good)confetti(640,240,o-.55);
  if(!s.touched&&!busy)glove(405,452,t)},
 down(s){this.drop(s)},key(s){this.drop(s)},hot:()=>true};
// ---- FOOTER: pick Lefty up and throw
const WORD=[...'LEFT TO IT.'];
SCENES.foot={burst:6,w:840,h:470,grabs:1,label:'Lefty stands on the footer. Pick Lefty up and throw.',
 init(s){Object.assign(s,{st:'home',x:650,y:0,vx:0,vy:0,r:0,vr:0,sw:0,sv:0,hopL:WORD.map(()=>-9),ph:0,H:[]})},
 thud(s,v){WORD.forEach((_,i)=>{s.hopL[i]=s.t+abs((40+i*76)-s.x)*.0007});s.th=s.t;s.tv=cl(v/900,.2,1)},
 tick(s,t,dt){const G=300;if(s.held){s.px=cl(s.px,30,810);s.py=cl(s.py,10,430);const ax=(s.px-(s.lx??s.px))/max(dt,.001);s.lx=s.px;s.sv+=(-s.sw*60-s.sv*4-cl(ax,-1500,1500)*.011*60*dt*8)*dt*1;s.sv-=cl(ax,-1500,1500)*.0009;s.sw=cl(s.sw+s.sv*dt,-1.1,1.1);s.ox=near(s.ox,0,9,dt);s.oy=near(s.oy,0,9,dt);s.H.push([t,s.px,s.py]);while(s.H.length&&t-s.H[0][0]>.09)s.H.shift();return}s.lx=null;
  if(s.st==='air'){s.vy+=2300*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.r+=s.vr*dt;if(s.x<55||s.x>785){s.x=cl(s.x,55,785);s.vx*=-.7;s.vr*=-1;s.wall=t}if(s.y>=0&&s.vy>0){s.y=0;this.thud(s,s.vy);if(s.vy>420){s.vy*=-.42;s.vx*=.7;s.vr=s.vx*.012}else{s.st='dizzy';s.dz=t;s.vy=0;s.r=mod(s.r+PI,2*PI)-PI}}}
  else if(s.st==='dizzy'){s.vx=near(s.vx,0,9,dt);s.x=cl(s.x+s.vx*dt,55,785);s.r=near(s.r,0,10,dt);if(U(s,'dz')>1.7){s.st='walk'}}
  else if(s.st==='walk'){const d=650-s.x;s.dir=Math.sign(d)||1;s.x+=s.dir*min(abs(d),170*dt);s.ph+=dt*11;if(abs(d)<2){s.st='home';s.hm=t}}},
 pose(s,t){const c=mod(t,11),f=s.over&&s.st==='home';if(f)return lz({face:'dot',look:cl((s.px-s.x)/160,-1,1),ly2:cl((s.py-210)/120,-1,1)});return c<2.6?lz({face:'joy',look:.2,rx:72+7*sin(t*11),ry:-118,hF:'open',eF:1}):c<7?lz({look:sin(t*1.1),rot:.04*sin(t*2)}):lz({face:'shut',look:0,rot:.10*sin(t*1.2),sq:.05+.025*sin(t*2.4),y:-83})},
 draw(s,t){const G=300;g.fillStyle=Y;g.fillRect(0,0,840,480);rr(-10,G,860,260,30,SL,M({sh:[0,0]}));g.font='800 122px LTIWords';const w=WORD.map(c=>g.measureText(c).width),tot=w.reduce((a,b)=>a+b,0),k=760/tot;let x=40;WORD.forEach((c,i)=>{const u=t-s.hopL[i],h=u>0&&u<.5?15*sin(PI*u/.5)*(s.tv||.5):0,sq=u>.5?.22*hit(u-.5,8,24)*(s.tv||.5):0;at(x+w[i]*k/2,G+128-h,()=>{g.fillStyle=Y;g.font='800 122px LTIWords';g.textAlign='center';g.textBaseline='alphabetic';g.fillText(c,0,0)},{sx:k*(1+sq*.4),sy:k*(1-sq)});x+=w[i]*k});
  const o={t,blink:blinkAt(t,2)};
  if(s.held)at(s.px+s.ox,min(G-170,s.py+s.oy),()=>at(-8,172,()=>leftyRig(lz({face:'wide',ax:-17+12*sin(t*17),ay:-4,bx:17+12*sin(t*17+2),by:-4,aa:.3,ba:.3,lx:-66,ly:-100+9*sin(t*21),rx:66,ry:-100-9*sin(t*21),eN:-1,eF:1,hN:'open',hF:'open'}),o)),{r:s.sw});
  else{const q=U(s,'th'),sq=s.y>-2?.34*(s.tv||0)*hit(q,8,22):-.06;if(s.y>-260)shadow(s.x,G+3,cl(60+s.y*.12,14,60));at(s.x,G+2+s.y,()=>{if(s.st==='air')at(0,-85,()=>at(0,85,()=>leftyRig(lz({face:'wide',ax:-22,ay:-14,bx:22,by:-14,lx:-66,ly:-110,rx:66,ry:-110,eN:-1,eF:1,hN:'open',hF:'open',sq}),o)),{r:s.r});
    else if(s.st==='dizzy'){at(0,-85,()=>at(0,85,()=>leftyRig(lz({face:'half',rot:.09*sin(t*7),sq,look:.5*sin(t*7)}),{t})),{r:s.r});stars(0,-150,t)}
    else if(s.st==='walk')at(0,0,()=>leftyRig(lw(s.ph,{look:.5,face:'half'}),o),{sx:s.dir,sy:1});else leftyRig(this.pose(s,t),{...o,ping:0});
    if(s.st==='home'&&!s.over&&mod(t,11)>7)for(let i=0;i<2;i++){const z=mod(t*.5+i/2,1);ghostA(sin(PI*z),()=>txt('z',54+z*30,-140-z*50,28+z*14))}})}
  if(!s.touched&&s.st==='home')glove(s.x+6,G-172,t,.4)},
 hot(s,x,y){const G=300;return s.held||(abs(x-s.x)<66&&y>G+s.y-190&&y<G+s.y+8)},
 down(s,x,y){if(this.hot(s,x,y)){s.ox=s.x+8-x;s.oy=300+s.y-172-y;s.st='air';s.H=[];s.sw=s.sv=0;return'grab'}if(y>300)WORD.forEach((_,i)=>{s.hopL[i]=s.t+abs((78+i*70)-x)*.0009,s.tv=.8})},
 up(s){s.px=cl(s.px,30,810);s.py=cl(s.py,10,430);const a=s.H[0]||[s.t-.05,s.px,s.py],d=max(.016,s.t-a[0]);s.x=cl(s.px,55,785);s.y=min(0,s.py+172-300);s.vx=cl((s.px-a[1])/d,-1500,1500);s.vy=cl((s.py-a[2])/d,-1300,900);s.vr=s.vx*.007;s.r=s.sw;s.st='air'},
 key(s){if(s.st==='home'||s.st==='walk'){s.st='air';s.y=-1;s.vy=-1000;s.vx=-420;s.vr=-6}}};

// ---- JUNK MAIL: Lefty bats the needy letters into the bin and keeps the one from Gran
const JUNK=[['WE MISS','YOU'],['LAST','CHANCE!'],['50% OFF','AGAIN'],['LOVE,','GRAN'],['COME','BACK?'],['ONLY','JOKING!'],['OPEN ME','PLEASE'],['LOVE,','GRAN']];
const letterB=(rows,gran)=>()=>{rr(-88,-62,176,124,10,gran?Y:WHITE,M({sh:[-6,-6]}));line([[-84,-56],[0,-14],[84,-56]],INK,4.6);if(gran)heart(66,42,.62,WHITE)};
SCENES.post={w:840,h:600,burst:5,label:'Junk letters fly through the letterbox and Lefty bats them into the bin. Tap a letter to bat it early.',
 init(s){Object.assign(s,{L:[],n:0,nx:.6,sw:-9,bin:-9,hug:-9,flap:-9})},
 send(s){const L=s.L[s.L.length-1];if(L&&s.t-L.at<.55)return;s.L.push({k:s.n++%JUNK.length,at:s.t});s.flap=s.t;s.nx=s.t+2.9},
 pos(s,L){const u=s.t-L.at,p=cl(u/1.25);return[mix(660,404,p),mix(338,300,p)-90*sin(PI*p)]},
 bat(s,L){if(L.hit||s.t-L.at<.2)return;const[x,y]=this.pos(s,L);L.hit=s.t;L.x=x;L.y=y;if(L.k%4===3)s.hug=s.t;else s.sw=s.t},
 tick(s,t){for(const L of s.L){if(!L.hit&&t-L.at>1.22)this.bat(s,L);if(L.hit&&L.k%4!==3&&!L.in&&t-L.hit>.95){L.in=1;s.bin=t}}s.L=s.L.filter(L=>!(L.in||(L.hit&&L.k%4===3&&t-L.hit>2.1)));if(t>s.nx)this.send(s)},
 draw(s,t){const G=520,q=U(s,'sw'),hug=U(s,'hug'),f=U(s,'flap'),b=U(s,'bin');g.fillStyle=Y;g.fillRect(0,0,840,600);g.fillStyle=CR;g.fillRect(0,G-22,840,200);line([[-9,G-22],[850,G-22]],INK,5);
  rr(612,96,206,G-98,8,WHITE,M());rr(630,114,170,G-118,3,SL,M({sh:[-8,-6],sc:'rgba(0,0,0,.28)'}));rr(654,140,122,120,8,SL2,{lw:4,matt:1});rr(654,392,122,100,8,SL2,{lw:4,matt:1});ell(648,372,8,8,Y,M());rr(654,304,122,56,8,Y,M());rr(668,318,94,26,4,INK,{lw:0});at(715,316,()=>rr(-52,0,104,30,5,YK,{lw:4.4,matt:1}),{sy:.95-.75*(f<.6?sin(PI*cl(f/.6)):0)});rr(596,G-10,236,18,4,SL,M());
  // bin, back half first so letters drop inside
  const BX=520;at(BX,G+8,()=>{const k=1+.16*hit(b,7,20)+.2*hit(U(s,'bn'),6,20);g.scale(2-k,k);path('M-54 -116H54L44 0H-44Z',WHITE,M({sh:[-8,-4]}));for(const x of[-22,0,22])line([[x*1.1,-62],[x,-14]],INK,4);rr(-60,-128,120,18,8,SL,M());txt('BIN',0,-86,28)});puff(BX,G-124,b,6,50);
  const cu=[...s.L].reverse().find(L=>!L.hit),gran=hug<2,sw=q<.5?ss(q/.14)*(1-ss((q-.24)/.26)):0,ready=cu?ss((t-cu.at)/.7):0,hx=mix(74,92,sw),hy=mix(-100,-118,sw),ra=mix(mix(.5,-.35,ready),1.35,sw);
  at(214,G+18,()=>{shadow(0,2,60);if(!gran)at(hx,hy,()=>{rr(-6,-46,12,58,5,SL,M());path('M-6 -44L-18 -66M6 -44L18 -66',null,{lw:6});ell(0,-98,33,40,WHITE,{lw:12,matt:1});g.save();g.beginPath();g.ellipse(0,-98,30,37,0,0,7);g.clip();for(let i=-3;i<4;i++){line([[i*11,-140],[i*11,-56]],'#b9b6c8',2.6);line([[-34,-98+i*11],[34,-98+i*11]],'#b9b6c8',2.6)}g.restore();ell(0,-98,33,40,null,{lw:5,ink:Y})},{r:ra});
   const gl=s.L.find(L=>L.k%4===3&&L.hit);leftyRig(gran?lz({face:'joy',look:.1,rot:.06*sin(t*4),lx:-54,ly:-24,rx:54,ry:-24,eN:1,eF:-1,front:1,hN:'curl',hF:'curl'}):leftPose({left:[hx,hy,'grip',1],face:q<.35?'tight':'dot',look:.8,ly2:cu?-.5:0,rot:.12*sw,sq:.10*hit(q,8,20)}),{t,blink:blinkAt(t,2),mid(){if(gl){const u=t-gl.hit;at(0,-22,()=>{g.scale(.56,.56);letterB(0,1)();for(const l of[0,1])txt(JUNK[3][l],-14,12+l*28,25)},{s:u<.25?mix(.7,1,u/.25):1-ss((u-1.8)/.25)})}}})},{s:1.5});
  if(gran)for(let i=0;i<3;i++){const v=mod(t*.8+i/3,1);ghostA(sin(PI*v),()=>heart(170+i*54+12*sin(v*6),320-v*130,1,WHITE))}
  for(const L of s.L){const u=t-L.at,gr=L.k%4===3;if(gr&&L.hit&&t-L.hit>.02)continue;let x,y,r,sc=1,h=L.hit?t-L.hit:-1;if(h<0){[x,y]=this.pos(s,L);r=gr?.10*sin(u*5):-.25+.22*sin(u*9);sc=ss((u+.02)/.3)}else{const p=cl(h/.95);x=mix(L.x,BX,p);y=mix(L.y,G-110,p*p)-300*sin(PI*Math.pow(p,.8))*.8;r=h*13;sc=mix(1,.42,p)}
   at(x,y,()=>{letterB(0,gr)();eye(-15,-12,h>=0?'tight':gr?'joy':'wide',0,-.6,0,1.1,-1);eye(15,-12,h>=0?'tight':gr?'joy':'wide',0,-.6,0,1.1,1);if(gr||h>=0)mouth(0,5,gr?'grin':'yell');else mouth(0,8,'wob');const rw=JUNK[L.k].join(' ');g.font='800 25px LTIWords';const k=min(1,(gr?128:156)/g.measureText(rw).width);txt(rw,gr?-14:0,41,25*k);if(!gr&&h<0)for(const k2 of[-1,1]){const v=mod(t*1.6+k2*.25,1);ell(k2*27,-8+v*34,4.5*(1-v)+1,6*(1-v)+1,CR2,{lw:2.6,matt:1})}},{r,s:sc*.92});if(h>=0)spark(L.x,L.y,h,9,86)}
  const c=cu&&this.pos(s,cu);if(!s.touched&&c&&t-cu.at>.3&&t-cu.at<1.15&&cu.k%4!==3)glove(c[0]+20,c[1]-46,t)},
 near(s,x,y){return s.L.find(L=>!L.hit&&dist(this.pos(s,L),[x,y])<120)},
 down(s,x,y){const L=this.near(s,x,y);if(L)this.bat(s,L);else this.send(s)},key(s){const L=s.L.find(L=>!L.hit);L?this.bat(s,L):this.send(s)},hot(s,x,y){return!!this.near(s,x,y)||x>610}};
// ---- TWINS: same street, same bill, until Lefty stamps the one with one adult
SCENES.twins={w:840,h:600,burst:6,label:'Two houses with the same council tax bill. Tap the house with one adult and Lefty stamps 25% off.',
 init(s){Object.assign(s,{st:-9,no:-9,nx:2.6})},
 stamp(s){if(s.st>0&&U(s,'st')<6)return;s.st=s.t;s.nx=s.t+8.6},
 tick(s,t){if(t>s.nx)this.stamp(s)},
 draw(s,t){const G=524,u=s.st>0?U(s,'st'):99,done=u>.62&&u<6,no=U(s,'no'),faint=u>1.35&&u<4.6?ss((u-1.35)/.4)-ss((u-4)/.5):0,look=sin(t*.9);g.fillStyle=Y;g.fillRect(0,0,840,600);at(90+20*sin(t*.3),70+wig(s,'c0',14),()=>cloud(0,0,.8));at(560-20*sin(t*.3),50+wig(s,'c1',14),()=>cloud(0,0,.6));g.fillStyle=CR;g.fillRect(0,G-10,840,200);line([[-9,G-10],[850,G-10]],INK,5);
  const house=(x,one)=>{const joy=one&&done,hop=joy?16*abs(sin((u-.6)*8))*(u<4?1:0):0,f=one?0:faint,sh=one?0:no<.7?.05*sin(no*34)*(1-no/.7):0;at(x,G-hop,()=>{const sq=(one?.10*hit(u-.62,8,20):.12*hit(u-1.72,8,20))+.008*sin(t*2+x);g.scale(1+sq*.6,1-sq);
    // the bill stands on the chimney
    at(62,-292,()=>{line([[0,40],[0,-10]],INK,12);line([[0,40],[0,-10]],WOOD,4);const w=196;rr(-w/2-10,-116,w,108,10,joy?Y:WHITE,M({sh:[-5,-6]}));txt(one?'1 adult':'2 adults',-10,-90,28);txt(joy?'£1,794':'£2,392',-10,-46,50);},{r:.03*sin(t*1.6+x)+.3*f+sh+(one?.12*hit(u-.6,6,22):0)});
    rr(44,-296,36,66,3,SL,M());rr(-118,-190,236,192,4,WHITE,M({sh:[-12,0]}));path('M-144 -184L0 -286L144 -184Z',SL,M({sh:[-12,0],sc:'rgba(0,0,0,.28)'}));
    if(joy)at(0,-216,()=>{rr(-70,-23,140,46,7,Y,M());txt('25% OFF',0,1,30,INK)},{r:-.08,s:pop(u-.62,.35)});
    for(const k of[-1,1]){rr(k*56-34,-164,68,66,8,CR2,M());eye(k*56,-131,f>.4?'tight':joy?'joy':!one&&done?'wide':'dot',blinkAt(t,one?1:4),one?(done?0:-look*.8):done?.9:look*.8,0,2,k)}
    if(f>.4)path('M-26 -58q8 -9 16 0t16 0t16 0',null,{lw:5});else if(joy){const p=new Path2D('M-34 -70Q0 -62 34 -70C32 -22 -32 -22 -34 -70Z');shape(p,INK,{lw:5,matt:1});g.save();g.clip(p);ell(4,-34,20,12,CR2,{lw:0});g.restore()}else if(!one&&done)ell(0,-52,15,20,INK,M());else line([[-20,-54],[20,-54]],INK,6);
    },{r:-.11*f})};
  house(168,0);house(664,1);
  const jump=done&&u<4?1:0,P=o=>pz({face:'ok',lx:-34,ly:-112,rx:36,ry:-112,eF:-1,...o});
  for(const[x,w,o]of[[44,WHO.sam,{top:WHITE,leg:NAVY}],[306,WHO.kit,{top:WHITE,leg:NAVY}]])at(x,G+44,()=>{shadow(0,2,56);human(alive(P({face:done?'wow':'fed',look:.7,ly2:-.6}),t,x),{t,who:w,blink:blinkAt(t,x),...o})},{s:.52});
  at(794,G+44,()=>{shadow(0,2,56);const h=jump*12*abs(sin(t*8));human(alive(jump?pz({face:'joy',lx:-66,ly:-212,rx:74,ry:-212,eN:-1,hN:'open',hF:'open',y:-120-h,ay:-h,by:-h}):P({face:'fed',look:.7}),t),{t,who:WHO.ann,blink:blinkAt(t,3)})},{sx:-.5,sy:.5});
  // Lefty's stamp is in Lefty's left hand, so the discount house stands on the right
  const wk=u<.4?ss(u/.4):u<5.2?1:u<5.8?1-ss((u-5.2)/.6):0,lx=mix(424,452,wk),up=u<.35?ss((u-.1)/.25):u<.62?1:u<1?1-ss((u-.7)/.3):0,jy=u>.2&&u<1?150*sin(PI*cl((u-.2)/.8)):0,hit1=u>.56&&u<.72?1:0;
  at(lx,G+52-jy-(U(s,'lf')<.5?50*sin(PI*U(s,'lf')/.5):0),()=>{const h=[mix(68,88,up),mix(-34,-112,up)+hit1*14];at(h[0]+(up>.3?6:4),h[1]+(up>.3?-4:12),()=>{rr(-24,14,48,16,4,SL,M());rr(-9,-16,18,32,6,WHITE,M())},{r:up>.3?-.25+hit1*.5:.1});leftyRig(leftPose({left:[...h,'grip',up>.3?1:-1],face:done&&u<4?'joy':no<.7?'half':'dot',look:up?.8:.35*sin(t*.9),rot:no<.7?.09*sin(no*30):0,ay:jy?-8:0,by:jy?-8:0}),{t,blink:blinkAt(t,2)})},{s:1.02});
  if(!jy)shadow(lx,G+54,50);spark(560,250,u-.6,10,90);confetti(660,240,u-.7);if(faint>.5)stars(120,250,t,4);puff(110,G-20,u-1.72,8,110);
  if(!s.touched&&u>6)glove(664,G-206,t)},
 down(s,x){if(x<330)s.no=s.t;else this.stamp(s)},key(s){this.stamp(s)},hot:()=>true};
// ---- PRICE TAG: smug up a ladder, until somebody shakes it
const RUNG=[[150,'£89'],[222,'£84'],[294,'£79']];
SCENES.tag={w:840,h:600,burst:4,grabs:1,side:1,label:'A smug price tag sits up a ladder. Shake the ladder and the price drops.',
 init(s){Object.assign(s,{n:0,y:150,sh:-9,fell:-9,a:0,av:0,nx:2.2,ac:0,up:0})},
 shake(s,d=1){if(s.up)return;s.av+=d*2.4;if(U(s,'sh')<.5)return;s.sh=s.t;s.nx=s.t+2.1;s.n++;if(s.n>=3){s.fell=s.t}},
 tick(s,t,dt){if(s.held){const w=cl((s.px-s.gx)/260,-.16,.16);s.ac+=abs(w-s.a);s.av=(w-s.a)/max(dt,.01)*.3;s.a=near(s.a,w,18,dt);if(s.ac>.5){s.ac=0;this.shake(s,0)}}else{s.av+=(-s.a*150-s.av*5)*dt;s.a+=s.av*dt}
  if(s.n<3){s.y=near(s.y,RUNG[s.n][0],s.up?3:11,dt);if(s.up&&t>s.upn){if(s.n>0){s.n--;s.upn=t+.5}else s.up=0;s.nx=t+2.4}}
  else if(U(s,'fell')>4.4){s.up=1;s.n=2;s.y=400;s.upn=t+.6;s.nx=t+3}
  if(t>s.nx&&!s.held&&s.n<3&&(!s.touched||t-s.last>6))this.shake(s,s.n%2?1:-1)},
 draw(s,t){const G=520,LX=540,f=s.n>=3?U(s,'fell'):-1,low=f>.55,shk=U(s,'sh');g.fillStyle=Y;g.fillRect(0,0,840,600);g.fillStyle=CR;g.fillRect(0,G-22,840,200);line([[-9,G-22],[850,G-22]],INK,5);
  // the shelf, and the thing for sale
  rr(626,196,220,20,4,WHITE,M());for(const x of[660,800])line([[x,216],[x,252]],INK,8);at(730,194-18*abs(sin(U(s,'it')*8))*(U(s,'it')<1.18?1:0),()=>{path('M-52 0V-92C-52 -122 52 -122 52 -92V0Z',SL,M({sh:[-8,-4],sc:'rgba(0,0,0,.28)'}));rr(-30,-62,60,38,6,CR2,M());rr(-20,-38,40,8,4,SL,{lw:3,matt:1});ell(0,-86,9,9,Y,M());for(let i=0;i<2;i++){const v=mod(t*.6+i/2,1);ghostA((1-v)*.8,()=>curve(-14+i*28,-124-v*26,-4+i*28,-134-v*26,-14+i*28,-146-v*26,WHITE,5))}shelfEyes(s,t)});
  // the ladder turns about its feet
  const lad=back=>{for(const k of[-1,1]){line([[k*44,0],[k*34,-420]],INK,18);line([[k*44,0],[k*34,-420]],WHITE,8)}for(let i=0;i<6;i++)line([[-40+i,-50-i*72],[40-i,-50-i*72]],INK,14),line([[-37+i,-50-i*72],[37-i,-50-i*72]],CR2,5)};
  const tagB=(pr,sad)=>()=>{path('M-62 -38L-34 -74H34L62 -38V74H-62Z',sad?WHITE:Y,M({sh:[-7,-6]}));ell(0,-54,8,8,CR,{lw:4,matt:1});path('M0 -56C8 -92 30 -92 26 -112',null,{lw:4});txt(pr,0,46,46)};
  const tag2=(pr,o)=>crit(0,0,{t,body:tagB(pr,o.sad),aw:56,hip:66,H:92,fy:-8,...o});
  at(LX,G+6,()=>{lad();if(f<0||f<.02){const y=s.y-G-6,w=shk<.7;at(0,y+66,()=>tag2(RUNG[min(s.n,2)][1],{legs:1,hop:0,eye:w?'wide':s.up?'dot':'half',m:w?'wob':s.up?'grit':'smirk',look:w?0:-.8,r:w?.12*sin(shk*26)*(1-shk/.7):.03*sin(t*2),hands:w?[[-84,-24+16*sin(t*28)],[84,-24-16*sin(t*28)]]:s.up?[[-48,-50+18*sin(t*12)],[48,-50-18*sin(t*12)]]:[[-66,30],[66,30]],bendUp:w||s.up}))}},{r:s.a});
  if(f>=0){const p=cl(f/.55),x=mix(LX,LX+104,p),y=mix(330,G+20,p*p)-60*sin(PI*p);at(x,y,()=>tag2('£74',{sad:1,air:p<1,eye:p<1?'wide':f<1.6?'tight':'half',m:p<1?'yell':f<1.6?'wob':'sad',look:-.6,r:p<1?p*6.283:0,sq:p<1?0:.35*hit(f-.55,7,20)+.06,hands:p<1?[[-80,-30],[80,-30]]:[[-66,34],[66,34]],bendUp:p<1}));puff(x,G,f-.55,9,100);if(p>=1&&f<2.4)stars(x,G-190,t,3);if(low)confetti(420,240,f-.6)}
  // Lefty shakes with the left hand, so stands on the ladder's left
  const push=s.held||shk<.6,hx=LX-46+s.a*-120;at(372,G+24,()=>{shadow(0,2,56);const h=[(hx-372)/1.4,-104];leftyRig(low&&f<4?leftPose({left:[66,-118,'open',1],right:[-66,-118,'open',1],face:'joy',y:-85-10*abs(sin(t*8)),ay:-9*abs(sin(t*8)),by:-9*abs(sin(t*8))}):leftPose({left:[min(98,h[0]),h[1],'grip',1],face:push?'tight':'dot',look:.8,ly2:-.9,rot:s.a*1.2,sq:push?.05*sin(t*30):0}),{t,blink:blinkAt(t,2)})},{s:1.4});
  if(!s.touched&&s.n<3&&!s.up)glove(LX+46,300,t)},
 hot(s,x,y){return abs(x-540)<100&&y>90},down(s,x,y){this.shake(s,s.n%2?1:-1);if(this.hot(s,x,y)){s.gx=x;s.ac=0;return'grab'}},up(s){s.last=s.t},key(s){this.shake(s,s.n%2?1:-1)}};
// ---- CALENDAR: sweats more as 31 January gets closer
SCENES.cal={w:840,h:600,burst:6,label:'A calendar sweats as the tax deadline gets closer. Tap it to tear off a day, or tap Lefty to send the return.',
 init(s){Object.assign(s,{d:24,tr:-9,snt:-9,nx:1.6,pg:[]})},
 tear(s){if(U(s,'snt')<4.4&&s.snt>0)return;if(s.d>=31){this.send(s);return}s.d++;s.tr=s.t;s.pg.push({at:s.t,d:s.d-1,k:rnd(s.t)});s.nx=s.t+(s.rush>0?.35:s.d===31?2.2:s.d>28?.75:1.25);s.rush=max(0,(s.rush||0)-1)},
 send(s){if(s.snt>0&&U(s,'snt')<4.4)return;s.snt=s.t;s.nx=s.t+6},
 tick(s,t){s.pg=s.pg.filter(p=>t-p.at<1.4);if(s.snt>0&&U(s,'snt')>4.4){s.snt=-9;s.d=24;s.tr=t;s.nx=t+1.6}if(t>s.nx&&(!s.touched||t-s.last>5||s.rush>0))this.tear(s)},
 draw(s,t){const G=520,u=s.snt>0?U(s,'snt'):99,ok=u>.45&&u<4.3,k=ok?0:(s.d-24)/7,X=548,Q=296,last=s.d>=31&&!ok;g.fillStyle=Y;g.fillRect(0,0,840,600);g.fillStyle=CR;g.fillRect(0,G-22,840,200);line([[-9,G-22],[850,G-22]],INK,5);
  const shiver=k>.5?(k-.4)*9*sin(t*46):0;ell(X,86,8,8,INK,{lw:0});line([[X-70,130],[X,86],[X+70,130]],INK,5);
  const paper=(d,top)=>{rr(-138,-60,276,226,10,WHITE,M({sh:[-7,-7]}));txt(String(d),0,102,136)};
  at(X+shiver,Q,()=>{rr(-138,-52,276,226,10,CR2,M());rr(-138,-56,276,226,10,CR2,M());paper(s.d);
    rr(-150,-168,300,122,16,SL,M({sh:[-8,-6],sc:'rgba(0,0,0,.28)'}));for(const q of[-92,92]){rr(q-9,-190,18,44,9,WHITE,M())}
    const e=ok?'joy':last?'wide':k>.6?'wide':'dot';for(const q of[-1,1])ell(q*34,-116,25,25,CR2,{lw:4.4,matt:1});for(const q of[-1,1])eye(q*34,-116,e,blinkAt(t,4),ok?0:.4*sin(t*(1+k*5)),0,1.5,q);txt('JAN',0,-66,30,Y);
    // it holds its own arms up when it panics
    for(const q of[-1,1]){const h=last?[q*190,-150+22*sin(t*26+q)]:ok?[q*182,30]:[q*182,40-k*60+k*8*sin(t*20)],r=ik2([q*142,-10],h,48,48,-q*(last?-1:1),'cal'+q);curve(q*142,-10,...r.j,...r.b,INK,10);ell(...r.b,13,13,WHITE,{lw:4.4,matt:1})}calHands(s)
   },{r:wig(s,'nl',.34,9)+wig(s,'fc',.05,26)+.02*sin(t*1.4)*(1-k)+(last?.05*sin(t*22):0),sy:1-.08*hit(U(s,'tr'),9,22)});
  if(!ok)for(let i=0;i<floor(1+k*7);i++){const v=mod(t*(.7+k*.8)+rnd(i+3),1),q=i%2?1:-1;at(X+q*(130+v*60),Q-150+v*v*190-40*sin(PI*v)-rnd(i)*40,()=>path('M0 -14C10 0 9 11 0 11C-9 11 -10 0 0 -14Z',WHITE,{lw:4,matt:1}),{r:-q*.5,s:(1-v*.6)*(.7+k*.5)})}
  if(last)for(const q of[-1,1])for(let i=0;i<3;i++)at(X,Q-116,()=>line([[196+6*sin(t*30),0],[224+6*sin(t*30),0]],INK,7),{r:(q>0?0:PI)+(i-1)*.28});
  for(const p of s.pg){const v=t-p.at;ghostA(1-ss((v-1)/.4),()=>at(X-50*v-120*v*p.k,Q+88+v*v*330+70*v,()=>at(0,-50,()=>paper(p.d)),{r:-v*(.5+p.k*.7),s:1-.45*cl(v)}))}
  const a=u<4.3?ss(u/.35)*(1-ss((u-3.9)/.35)):0,calm=k<.45;at(210,G+24,()=>{shadow(0,2,58);const h=[mix(68,72,a),mix(-34,-122,a)];if(a>.05)at(h[0]+8,h[1]-34,()=>{rr(-54,-36,108,70,6,WHITE,M({sh:[-5,-5]}));line([[-50,-32],[0,4],[50,-32]],INK,4);rr(-42,-2,84,30,5,Y,{lw:4,matt:1});txt('SENT',0,14,23)},{r:.06*sin(t*5),s:a});leftyRig(leftPose({left:[...h,a>.1?'grip':'curl',a>.4?1:-1],face:ok?'joy':last?'half':'dot',look:.7,ly2:-.4,rot:.03*sin(t*2)}),{t,blink:blinkAt(t,2)})},{s:1.4});
  if(ok)confetti(330,150,u-.5);if(!s.touched&&!ok&&s.d<31)glove(X+60,Q+30,t)},
 down(s,x){if(x<330)this.send(s);else this.tear(s)},key(s){this.tear(s)},hot:()=>true};
// ---- DRAWER: Lefty rummages while you search. Every letter typed throws something else out
const BITS=[()=>path('M-16 -30H8V6L30 18C38 28 28 36 18 34L-12 24C-20 20 -18 8 -16 -30Z',WHITE,M()),()=>{ell(0,0,25,25,Y,M({sh:[-4,-4]}));txt('£',0,1,32)},()=>{rr(-34,-22,68,46,5,WHITE,M({sh:[-4,-4]}));line([[-31,-19],[0,4],[31,-19]],INK,4)},()=>{ell(-16,0,15,15,null,{lw:9});line([[0,0],[34,0],[34,12]],INK,9);line([[20,0],[20,10]],INK,8)},()=>{path('M-30 8C-30 -8 -8 -4 -6 -8C-18 -34 20 -40 20 -14C36 -14 34 26 0 26C-20 26 -30 20 -30 8Z',Y,M({sh:[-4,-5]}));path('M18 -20L36 -16L20 -10Z',SL,{lw:4,matt:1});ell(8,-20,3.4,3.4,INK,{lw:0})},()=>{rr(-10,-34,20,66,6,SL,M());rr(-16,-40,32,16,6,WHITE,M())}];
SCENES.drawer={w:840,h:230,burst:4,label:'Lefty rummages in a drawer. Tap to see what turns up.',
 init(s){Object.assign(s,{b:[],n:0,nx:.5,up:-9,nu:6})},
 toss(s){s.b.push({k:s.n%BITS.length,at:s.t,d:s.n%2?1:-1,v:rnd(s.n*3)});s.n++;s.nx=s.t+1.15;s.kick=s.t},
 rise(s){if(U(s,'up')<2.2)return;s.up=s.t;s.uk=s.n%BITS.length;s.nu=s.t+8},
 tick(s,t){s.b=s.b.filter(b=>t-b.at<1.5);if(U(s,'up')>2.2){if(t>s.nx)this.toss(s);if(t>s.nu)this.rise(s)}},
 draw(s,t){const u=U(s,'up'),R=138;g.fillStyle=Y;g.fillRect(0,0,840,240);for(const b of s.b){const v=t-b.at;at(420+b.d*(60+(250+110*b.v)*v),R-(330+90*b.v)*v+430*v*v,()=>BITS[b.k](),{r:b.d*v*5,s:.95})}
  rr(236,R-14,368,30,6,INK,M());g.save();g.beginPath();g.rect(0,-60,840,R+62);g.clip();
  if(u<2.2){const a=pop(u,.4)*(1-ss((u-1.85)/.3));at(420,R+134-104*a,()=>{at(80,-138,()=>BITS[s.uk](),{r:.1*sin(t*6),s:.8});leftyRig(leftPose({left:[74,-112,'grip',1],face:s.uk===1?'joy':'half',look:.8,ly2:-.8}),{t,blink:blinkAt(t,1)})},{s:.8})}
  else{const q=8+14*Math.exp(-3*U(s,'kick'));at(420+4*sin(t*9),R-104+5*sin(t*11),()=>leftyRig(lz({ax:-24+q*sin(t*13),ay:-10+q*cos(t*13)*.8,bx:24+q*sin(t*13+2),by:-10+q*cos(t*13+2)*.8,aa:.4*sin(t*13),ba:.4*sin(t*13+2),face:'dot'}),{t}),{r:PI+.08*sin(t*7),s:1.1})}
  g.restore();const j=3*hit(U(s,'kick'),8,26);rr(216,R+j,408,130,10,WHITE,M({sh:[-9,-9]}));rr(370,R+34+j,100,24,12,Y,M())},
 down(s){this.rise(s);this.toss(s)},key(s){this.rise(s)},hot:()=>true};

// ---- MORE TO TOUCH: several extra things in every scene. Each spot is [name, x, y, width, height, what it does (optional)]. Touching one notes the time in s[name]; draw code reads it with U(s,name).
// bang lists the moments a scene lands something heavy, so the words under the cartoon can jump: [name of the moment, seconds after it]
const say=(s,k,near,rows,z=28,o={})=>{const u=U(s,k),len=o.len||2.2;if(u<len)bubble(near,rows,pop(u+.02,.3)*(1-ss((u-len+.25)/.25)),z,o)};
const turn=(s,k,L)=>L[(s['n_'+k]||1)-1&&((s['n_'+k]-1)%L.length)];
const fling=(s,k,x,y,L,o={})=>{const u=U(s,k);if(u>1.5)return;L.forEach((i,j)=>{const d=j-(L.length-1)/2,v=u-.04*j;if(v>0)ghostA(1-ss((u-1.2)/.3),()=>at(x+d*(o.w||95)*v*1.6,y-(o.up||620)*v+760*v*v+j*6*v,()=>BITS[i](),{r:d*v*4,s:.9}))})};
const within=(x,y,w,h,f)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();f();g.restore()};
const more=(n,o)=>Object.assign(SCENES[n],o);
more('router',{bang:[['sl',.14]],spots:s=>[['zap',440,20,270,140],['bell',334,290,60,80],['bag',650,415,90,110],['beg',492,370,156,150]],
 over(s,t){const G=520,X=572,z=U(s,'zap'),b=U(s,'bell'),dry=s.k===3&&U(s,'sl')>1.9;
  at(362,330,()=>{rr(-17,-27,34,54,8,SL,M({sh:[-3,-3]}));ell(0,0,9,b<.2?7:9,Y,{lw:4,matt:1})},{r:wig(s,'bell',.12,30)});if(b<.7)spark(362,330,b,7,44);say(s,'bell',[205,250],[turn(s,'bell',['Nobody’s in.','Still no.','Wrong number.'])],30,{dx:40});
  if(!dry&&z<.5){if(z<.12){g.fillStyle='rgba(255,255,255,.55)';g.fillRect(0,0,840,600)}ghostA(1-ss((z-.3)/.2),()=>poly([[640,112],[600,236],[634,236],[606,344],[694,206],[656,206],[684,112]],WHITE,M({sh:[-4,-3]})));spark(X+48,G-176,z-.05,9,48)}
  fling(s,'bag',X+122,G-90,[3,0,2,5]);const q=U(s,'beg');if(q<1.6)for(let i=0;i<3;i++){const v=q-.12*i;if(v>0&&v<1.1)ghostA(1-v/1.1,()=>curve(X-34-i*22,G-208-i*18-v*40,X,G-246-i*26-v*40,X+34+i*22,G-208-i*18-v*40,WHITE,10))}say(s,'beg',[X,425],[turn(s,'beg',['Pretty please?','I’ll be faster!','We had a contract.'])],28,{dx:150,up:46,r:52})}});
more('night',{bang:[['sw',.32]],spots:s=>[['win',40,60,150,150],...(s.on?[]:[['ball',350,50,140,120]]),...(s.on?APPX.map(([k,x],i)=>['ap'+i,x-(i?70:80),350,i?140:180,120]):[]),['cup',0,502,840,98,x=>s.ci=cl(floor(x/210),0,3)]],
 over(s,t){const G=470,w=U(s,'win'),c=U(s,'cup'),b=U(s,'ball');if(w<1.5)within(56,76,118,118,()=>{if(s.dk<.5)at(20+w*150,150-26*sin(w*5),()=>pigeon(0,0,t*2),{s:.8});else{const x=190-w*190,y=70+w*110;for(let i=0;i<4;i++)line([[x+i*5,y-4+i*3],[x+64,y-44+i*4]],i%2?Y:WHITE,4);ell(x,y,8,8,Y,{lw:3})}});
  if(b<1.6){confetti(420,140,b,22);spark(420,118,b,12,74)}
  const q=[U(s,'ap0'),U(s,'ap1'),U(s,'ap2')];if(s.on){say(s,'ap0',[180,400],[turn(s,'ap0',['Wasn’t me.','Ask the kettle.'])],30);if(q[1]<1.1)at(412,G-86-190*sin(PI*q[1]/1.1),()=>path('M-24 26V-10C-34 -28 34 -28 24 -10V26Z',CR2,{lw:OL,matt:1,sh:[-4,-3]}),{r:q[1]*5.71});if(q[2]<1.8){for(let i=0;i<5;i++){const v=mod(q[2]*1.3+i/5,1);ghostA((1-v)*(1-ss((q[2]-1.4)/.4)),()=>ell(552-v*50,G-84-v*90,9+v*17,9+v*17,WHITE,{lw:4,matt:1}))}say(s,'ap2',[620,400],['Pheeeep!'],30,{len:1.8})}}
  if(c<2.4){const x=s.ci*210,k=pop(c,.4)*(1-ss((c-2)/.3));rr(x+10,G+38,190,96,4,'#17161c',M());within(x+12,G+40,186,92,()=>at(x+105,G+176+110*(1-k),()=>leftyRig(leftPose({left:[74+6*sin(t*12),-112,'open',1],face:'joy',look:.2}),{t}),{s:.78}))}}});
// the plane tapped in the window. The scene draws it with the window, so it stays behind Lee
function loopPlane(s){const w=U(s,'win');if(w<2)within(480,52,308,170,()=>{const p=w/2,a=-PI/2+cl((p-.25)/.5)*2*PI,lp=p>.25&&p<.75,x=lp?634+54*sin(a+PI/2):p<=.25?mix(440,634,p*4):mix(634,850,(p-.75)*4),y=lp?138+54*cos(a+PI/2):192;at(x,y,()=>{path('M-52 6C-30 -12 26 -14 46 -4C54 4 46 10 30 10H-44Z',WHITE,M({sh:[-3,-4]}));poly([[-48,2],[-64,-24],[-48,-24],[-32,-4]],Y,M());poly([[-2,6],[-24,30],[-8,30],[22,6]],Y,M())},{r:lp?-(p-.25)*2*2*PI:0,s:.8})});}
more('airport',{spots:s=>[['bd',34,48,398,188],['win',462,34,344,206],['lee',560,244,170,144],['bag',560,388,130,84]],
 over(s,t){const b=U(s,'bd'),h=s.h;if(b<2.3){const r=b<.5||b>2;[turn(s,'bd',['GO','NO']),turn(s,'bd',['HOME','TEA?'])].forEach((d,i)=>{const x=146+i*176;rr(x-78,110,156,58,8,CR,M());line([[x-78,139],[x+78,139]],'rgba(23,22,28,.16)',3);txt(r?String.fromCharCode(65+floor(t*30+i*7)%26,65+floor(t*23+i*3)%26,65+floor(t*27+i*5)%26):d,x,140,46)})}
  say(s,'lee',[645,255],[h<1.1?'Nearly there.':h<2.99?'Zzz... five more hours.':turn(s,'lee',['Worth the wait!','Mind the beard.'])],28,{dx:-60});if(U(s,'bag')<1)puff(590,480,U(s,'bag'),6,54)}});
more('subs',{bang:[['hit',.13]],spots:s=>[['pic',604,50,142,116],['may',630,240,130,290],['cush',60,440,450,90]],
 over(s,t){const c=U(s,'cush');if(U(s,'pic')<2.6)at(675,108,()=>{rr(-65,-48,130,96,6,WHITE,M());txt('NO FREE',0,-14,25);txt('LUNCH',0,17,26)},{r:.25*Math.exp(-2*U(s,'pic'))*sin(U(s,'pic')*12)});
  if(c<2.2)for(let i=0;i<5;i++){const v=c-.08*i;if(v>0)ghostA(1-ss((c-1.8)/.4),()=>coin(110+i*88+(i%2?1:-1)*90*(1-Math.exp(-2*v)),548-46*abs(sin(v*7))*Math.exp(-2.4*v),20,v<1.3?v*6:7.8))}if(c<.5)puff(280,520,c,8,120);
  say(s,'may',[675,310],[turn(s,'may',['Feet off!','Who’s paying?','Out. All of you.'])],30,{dx:-125})}});
more('claw',{bang:[['go',3.75]],spots:s=>[['sign',96,46,378,62],['stk',296,424,68,80,()=>{s.ph+=1.2}],['chu',112,452,104,74],['kit',625,240,150,310],['gl',96,118,378,304]],
 over(s,t){const q=U(s,'sign'),c=U(s,'chu'),gl=U(s,'gl'),busy=s.go>=0&&U(s,'go')<CK.end;if(q<2)for(let i=0;i<22;i++){const p=i/22*2,x=p<1?100+p*370:470-(p-1)*370,y=p<1?56:104;ell(x,y,7,7,(i+floor(t*12))%3?WHITE:SL,{lw:3.4,matt:1})}
  if(gl<2.2&&!busy)within(98,120,374,300,()=>{const k=pop(gl,.4)*(1-ss((gl-1.85)/.3));at(285,452+190*(1-k),()=>leftyRig(leftPose({left:[70,-118+8*abs(sin(t*14)),'open',1],right:[-70,-118,'open',1],face:'joy',look:0}),{t}),{s:1.25})});if(gl<2.2&&!busy)say(s,'gl',[285,330],[turn(s,'gl',['Psst. Press the button.','Mind the glass!'])],28);
  if(c<1.6){const k=ss(c/.2)*(1-ss((c-1.2)/.25));within(112,452,300,140,()=>at(164,526-46*k,()=>hand([0,0],-PI/2,'open',WHITE,1,1.5),{r:.2*sin(t*14)}));if(c>.35){const v=c-.35;ghostA(1-ss((c-1.3)/.3),()=>coin(200+v*190,540-90*abs(sin(v*6))*Math.exp(-2*v),21,v*9))}}
  say(s,'kit',[690,330],[turn(s,'kit',['Left a bit.','Right a bit.','Drop it now!'])],30)}});
more('lost',{bang:[['pk',.34]],spots:s=>U(s,'run')<4.6?[['fr',88,46,160,204],['sg',540,64,220,120]]:[['fr',88,46,160,204],['sg',540,64,220,120],['lf',s.lx-(s.lx>s.x?40:55),215,96,205],...(s.x>420?[['rug',70,370,230,60]]:[['rug',540,370,230,60]])],
 over(s,t){const r=U(s,'rug'),x=s.x>420?180:660,u=U(s,'sg');line([[590,0],[590,78]],INK,5);line([[710,0],[710,78]],INK,5);at(650,122,()=>{const f=u<.4?abs(cos(PI*u/.4)):1,b=u>.2&&u<2.4;g.scale(1,max(.05,f));rr(-104,-44,208,88,10,b?Y:WHITE,M());txt(b?'HONEST':'NOTHING',0,b?0:-15,b?40:30);if(!b)txt('TO SEE HERE',0,18,25)},{r:.02*sin(t*1.6)+wig(s,'sg',.12,12)});
  if(U(s,'fr')<2.4){at(167,147,()=>{rr(-75,-95,150,190,8,WHITE,M());rr(-57,-77,114,154,4,CR2,{lw:4.4,matt:1});txt('GONE',0,-22,34);txt('FOR TEA',0,16,26)},{r:.34*(1-Math.exp(-3*U(s,'fr'))*cos(U(s,'fr')*13))*(1-ss((U(s,'fr')-2)/.4))})}
  if(r<1.5){puff(x,392,r,8,80);fling(s,'rug',x,386,[1,2,0],{up:480})}say(s,'lf',[s.lx,300],[turn(s,'lf',['What lump?','Just a rug.','Look! A bird!'])],30,{dx:50})}});
more('post',{bang:[['bin',0]],spots:s=>[['pst',650,130,130,140],['bn',455,385,130,145],['lf',120,330,190,210,()=>{if(U(s,'hug')>2.1)s.sw=s.t}]],
 over(s,t){const p=U(s,'pst'),b=U(s,'bn'),G=520;if(p<2.2){const k=pop(p,.35)*(1-ss((p-1.9)/.25));within(656,142,118,116,()=>at(708,420+130*(1-k),()=>human(alive(pz({face:'glad',look:-.7,rx:84,ry:-196+10*sin(t*12),hF:'open',eF:-1}),t),{t,...JOEO,blink:blinkAt(t,4)}),{sx:-1,sy:1}));say(s,'pst',[710,210],[turn(s,'pst',['More post!','Got a pen?'])],28,{dx:-60})}
  if(b<1.7){const v=b/1.1;if(v<1)at(520+30*sin(v*9),400-230*sin(PI*v),()=>{rr(-34,-24,68,48,5,WHITE,M());line([[-31,-21],[0,3],[31,-21]],INK,4)},{r:v*9});say(s,'bn',[520,415],['Burp!'],32,{len:1.7,fix:1,up:44,r:8})}
  say(s,'lf',[215,430],[turn(s,'lf',['New balls, please.','Fifteen love.'])],30)}});
more('twins',{bang:[['st',.6],['st',1.72]],spots:s=>[['c0',20,10,150,115],['c1',480,0,160,100],['sam',2,375,82,205],['kit',262,375,88,205],['ann',752,375,86,205],['lf',372,370,110,215]],
 over(s,t){for(const[k,x,y,h]of[['c0',90+20*sin(t*.3),100,240],['c1',560-20*sin(t*.3),74,260]]){const u=U(s,k);if(u<1.9)for(let i=0;i<9;i++){const v=mod(t*1.8+rnd(i),1);ghostA((1-ss((u-1.5)/.4))*ss(u/.15),()=>line([[x-48+i*12,y+v*h],[x-52+i*12,y+20+v*h]],WHITE,5))}}
  const j=k=>U(s,k)<2.2;if(j('sam'))say(s,'sam',[47,440],[turn(s,'sam',['Same as theirs?','How much?!'])],27);if(j('kit'))say(s,'kit',[305,440],[turn(s,'kit',['We split it.','Not my turn.'])],27);if(j('ann'))say(s,'ann',[795,440],[turn(s,'ann',['Just me here!','And the cat.'])],27);if(j('lf'))say(s,'lf',[430,470],[turn(s,'lf',['Stamp’s ready.','One adult? 25% off.'])],27)}});
more('tag',{bang:[['fell',.55]],spots:s=>[['it',664,60,140,140],['lf',285,330,150,210],...(s.n<3&&!s.up?[['tg',480,s.y-100,120,148,()=>{s.gx=s.px;s.ac=0;return'grab'}]]:s.n>=3&&U(s,'fell')>.6?[['ow',570,370,150,160]]:[])],
 over(s,t){const i=U(s,'it');if(i<2.2){say(s,'it',[730,160],[turn(s,'it',['Pick me!','Wait for it...'])],24,{fix:1,up:98,r:62});}
  say(s,'lf',[370,420],[turn(s,'lf',['Give it a wobble.','Never pay full.'])],28,{dx:-90});if(s.n<3)say(s,'tg',[540,s.y],[turn(s,'tg',['Can’t reach me!','Going up to £99.'])],28,{dx:-110});if(s.n>=3)say(s,'ow',[640,440],[turn(s,'ow',['Ow.','Fine. £74.'])],30)}});
// parts that sit on something that moves are drawn by the scene inside that thing, so they move with it: the calendar's hands over its eyes, and the eyes of the thing on the shelf
function calHands(s){const f=U(s,'fc');if(f>2.2)return;const k=ss(f/.15)*(1-ss((f-1.9)/.2)),pe=f>1.1&&f<1.8;for(const q of[-1,1])at(q*mix(150,pe&&q>0?74:34,k),mix(-20,pe&&q>0?-96:-112,k),()=>{ell(0,0,29,27,WHITE,M({sh:[-4,-4]}));for(const z of[-9,2,13])line([[z,-20],[z,-4]],INK,3.6)})}
function shelfEyes(s,t){const i=U(s,'it');if(i<2.2)for(const q of[-1,1])eye(q*13,-44,i<1.18?'wide':'dot',i>1.7&&i<1.8,-.9*ss((i-1.1)/.2),0,.9,q)}
more('cal',{bang:[['snt',.5]],spots:s=>[['nl',480,40,140,80],['fc',398,122,300,126],['ck',138,66,150,150,()=>{s.rush=3;s.nx=min(s.nx,s.t+.35)}]],
 over(s,t){const c=U(s,'ck'),f=U(s,'fc'),a=t*.5+(c<1.6?ss(c/1.6)*6*PI:0);at(213,140,()=>{ell(0,0,62,62,WHITE,M({sh:[-6,-6]}));for(let i=0;i<4;i++)at(0,0,()=>line([[0,-50],[0,-42]],INK,5),{r:i*PI/2});at(0,0,()=>line([[0,4],[0,-26]],INK,8),{r:a/12});at(0,0,()=>line([[0,6],[0,-40]],INK,5),{r:a});ell(0,0,5,5,Y,{lw:3.6,matt:1})},{r:wig(s,'ck',.14,24)});
  if(f<2.2){say(s,'fc',[548,300],[turn(s,'fc',['I can’t look!','Is it over?'])],30,{fix:1,up:205,r:178,dx:-60})}}});

// ---- Extras that live on the page itself, not in a box: Lefty on the footer, Lefty peeking round things, and a fist bump when you press Copy.
// They are see-through and never cover words: the peek looks for an empty spot first.
const still=()=>PAUSED||matchMedia('(prefers-reduced-motion: reduce)').matches;
function layer(w,h,cls,host=document.body){const b=document.createElement('div');b.className=cls;b.setAttribute('aria-hidden','true');b.style.cssText=`position:absolute;width:${w}px;height:${h}px;z-index:30;pointer-events:none;line-height:0`;host.append(b);return b}
// LEDGE: Lefty stands on the footer and can be picked up and thrown the whole width of the page
SCENES.ledge={fluid:1,w:400,h:330,burst:6,label:'Lefty stands on the footer. Pick Lefty up and throw.',
 init(s){Object.assign(s,{st:'home',y:0,vx:0,vy:0,r:0,vr:0,sw:0,sv:0,ph:0,H:[],x:null})},
 home:s=>s.W-90,
 tick(s,t,dt){if(s.x==null||(s.st==='home'&&!s.held))s.x=this.home(s);const lo=50,hi=s.W-50;
  if(s.held){s.px=cl(s.px,30,s.W-30);s.py=cl(s.py,6,300);const ax=(s.px-(s.lx??s.px))/max(dt,.001);s.lx=s.px;s.sv+=(-s.sw*60-s.sv*4)*dt-cl(ax,-1500,1500)*.0014;s.sw=cl(s.sw+s.sv*dt,-1.1,1.1);s.ox=near(s.ox,0,9,dt);s.oy=near(s.oy,0,9,dt);s.H.push([t,s.px,s.py]);while(s.H.length&&t-s.H[0][0]>.09)s.H.shift();return}s.lx=null;
  if(s.st==='air'){s.vy+=2000*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.r+=s.vr*dt;if(s.x<lo||s.x>hi){s.x=cl(s.x,lo,hi);s.vx*=-.7;s.vr*=-1}if(s.y>=0&&s.vy>0){s.y=0;s.th=t;s.boom&&s.boom(s.x/s.W,cl(s.vy/900,.25,1));if(s.vy>380){s.vy*=-.42;s.vx*=.7;s.vr=s.vx*.012}else{s.st='dizzy';s.dz=t;s.vy=0;s.r=mod(s.r+PI,2*PI)-PI}}}
  else if(s.st==='dizzy'){s.vx=near(s.vx,0,9,dt);s.x=cl(s.x+s.vx*dt,lo,hi);s.r=near(s.r,0,10,dt);if(U(s,'dz')>1.6)s.st='walk'}
  else if(s.st==='walk'){const d=this.home(s)-s.x;s.dir=Math.sign(d)||1;s.x+=s.dir*min(abs(d),230*dt);s.ph+=dt*13;if(abs(d)<2)s.st='home'}},
 draw(s,t){if(s.x==null)return;const G=318,o={t,blink:blinkAt(t,2)},W2=lz({face:'wide',ax:-17+10*sin(t*17),ay:-4,bx:17+10*sin(t*17+2),by:-4,lx:-66,ly:-100+9*sin(t*21),rx:66,ry:-100-9*sin(t*21),eN:-1,eF:1,hN:'open',hF:'open'});
  if(s.held){at(s.px+s.ox,min(G-140,s.py+s.oy),()=>at(-8,150,()=>leftyRig(W2,o),{s:.9}),{r:s.sw});return}
  at(s.x,G+s.y,()=>{if(s.st==='air')at(0,-76,()=>at(0,76,()=>leftyRig(W2,o),{s:.9}),{r:s.r});else if(s.st==='dizzy'){at(0,-76,()=>at(0,76,()=>leftyRig(lz({face:'half',rot:.09*sin(t*7),look:.5*sin(t*7),sq:.3*hit(U(s,'th'),8,22)}),{t}),{s:.9}),{r:s.r});stars(0,-136,t)}
   else if(s.st==='walk')leftyRig(lw(s.ph,{look:.5*s.dir,face:'half'}),o);else{const c=mod(t,9);leftyRig(leftPose(c<3?{left:[72+7*sin(t*11),-118,'open',1],face:'joy'}:{look:sin(t*1.1),rot:.04*sin(t*2)}),o)}},{s:s.st==='air'||s.st==='dizzy'?1:.9})},
 hot(s,x,y){return s.x!=null&&abs(x-s.x)<62&&y>318+s.y-150&&y<322+s.y},
 down(s,x,y){if(this.hot(s,x,y)){s.ox=s.x+7-x;s.oy=318+s.y-150-y;s.st='air';s.H=[];s.sw=s.sv=0;return'grab'}},
 up(s){const a=s.H[0]||[s.t-.05,s.px,s.py],d=max(.016,s.t-a[0]);s.x=s.px;s.y=min(0,s.py+150-318);s.vx=cl((s.px-a[1])/d,-1700,1700);s.vy=cl((s.py-a[2])/d,-1100,800);s.vr=s.vx*.007;s.r=s.sw;s.st='air'},
 key(s){if(s.st==='home'||s.st==='walk'){s.st='air';s.y=-1;s.vy=-950;s.vx=-420;s.vr=-6}}};
// PEEK: Lefty leans out from behind a card, looks about, and ducks if you touch them
SCENES.peek={w:200,h:200,label:'Lefty peeking out',burst:0,
 init(s){Object.assign(s,{side:'top',on:0,go:-9,tap:-9})},
 out(s){const u=U(s,'go'),d=s.dur||3.4;return s.tap>s.go?max(0,1-(s.t-s.tap)/.16):ss(u/.35)*(u<.5?1+.12*sin(PI*cl(u/.5)):1)*(1-ss((u-d)/.25))},
 draw(s,t){const k=this.out(s);if(k<.01)return;const u=U(s,'go'),sc=s.tap>s.go,o={t,blink:u>1&&u<1.12},l=u<1.1?-.8:u<1.9?.8:0,wave=u>1.7&&u<3;
  if(s.side==='top')at(100,200+128*(1-k),()=>{leftyRig(leftPose({left:wave&&!sc?[70+7*sin(t*13),-112,'open',1]:[52,-46,'curl',-1],face:sc?'wide':wave?'joy':'dot',look:l,ly2:.2,front:1}),o)},{s:1.04});
  else{const q=s.side==='left'?-1:1;at(100-q*100+q*(k*92-34),196,()=>at(0,-70,()=>at(0,70,()=>leftyRig(leftPose({left:q>0&&wave&&!sc?[70+7*sin(t*13),-112,'open',1]:[66,-34,'curl',-1],face:sc?'wide':wave?'joy':'dot',look:q*.4+l*.5}),o)),{r:q*.32*k}),{s:1.02})}},
 down(s){if(s.tap<=s.go){s.tap=s.t;s.again=1}},hot:()=>true};
function peeker(){let force=0;const b=layer(110,110,'lti-peek'),o=mount(b,'peek'),s=o.s;o.c.tabIndex=-1;b.style.display='none';let busy=0,next=performance.now()+(window.CHEEKY_PEEK??7000);const CARD='main .card,main .copy,main .lti-gbox,main .res,main [class$="-card"],main .lti-panel,main figure,main .lv-panel,main .lti-ai-rows,main .verdict,main .nf-list a,main .lti-v2card,main [data-cheeky],.lti-next';
  // everything a reader might be looking at or tapping, as boxes on the screen
  const taken=()=>{const R=[],w=document.createTreeWalker(document.body,4),q=document.createRange();while(w.nextNode()){const n=w.currentNode;if(!n.data.trim()||!n.parentElement.checkVisibility?.({visibilityProperty:true,opacityProperty:true}))continue;q.selectNodeContents(n);for(const r of q.getClientRects())if(r.bottom>-20&&r.top<innerHeight+20&&r.width>1)R.push(r)}document.querySelectorAll('a,button,input,select,textarea,summary,img,canvas,svg,header').forEach(e=>{if(b.contains(e)||!e.checkVisibility?.({visibilityProperty:true,opacityProperty:true}))return;const r=e.getBoundingClientRect();if(r.width&&r.bottom>0&&r.top<innerHeight)R.push(r)});
    // the still Lefty who stands on the guide pages' picker is a background picture, so it is measured by hand
    const rw=document.querySelector('.lti-guide .lti-ai-rows');if(rw){const r=rw.getBoundingClientRect();R.push({left:r.right-82,right:r.right-12,top:r.top-70,bottom:r.top+4,width:70,height:74})}
    return R};
  const spot=()=>{const T=taken(),L=[],W=document.documentElement.clientWidth,free=(x,y,w,h)=>x>=-1&&x+w<=W+1&&y>70&&y+h<innerHeight-8&&!T.some(r=>r.left<x+w-6&&r.right>x+6&&r.top<y+h-4&&r.bottom>y+4);
    document.querySelectorAll(CARD).forEach(e=>{const r=e.getBoundingClientRect();if(r.width<120||r.height<90||r.bottom<80||r.top>innerHeight||!e.checkVisibility?.({visibilityProperty:true,opacityProperty:true}))return;
      for(const z of W<700?[64,46]:[110,86]){for(const f of[.15,.5,.82]){const x=r.left+r.width*f-z/2,y=r.top-z+1;if(free(x,y,z,z*.98))L.push({side:'top',x,y,z})}
      for(const f of[.25,.6]){const y=r.top+r.height*f-z/2;if(y+z>r.bottom-8||y<r.top+6)continue;if(free(r.left-z,y,z,z))L.push({side:'left',x:r.left-z+1,y,z});if(free(r.right,y,z,z))L.push({side:'right',x:r.right-1,y,z})}}});
    // and leaning in from the edges of the screen itself
    {const z=W<700?72:110;for(let y=90;y<innerHeight-z-20;y+=60){if(free(0,y,z,z))L.push({side:'right',x:0,y,z});if(free(W-z,y,z,z))L.push({side:'left',x:W-z,y,z})}}
    const big=L.filter(p=>p.z===max(...L.map(q=>q.z)));return big[floor(Math.random()*big.length)]};
  // one Lefty at a time: not while another is in view
  const other=()=>LIVE.some(q=>{if(q===o||!q.c.clientWidth)return false;const r=q.c.getBoundingClientRect();return r.top+r.height*.4<innerHeight&&r.bottom-r.height*.25>80});
  const show=p=>{busy=1;b.style.display='';Object.assign(b.style,{left:p.x+scrollX+'px',top:p.y+scrollY+'px',width:p.z+'px',height:p.z+'px',pointerEvents:'auto'});s.side=p.side;s.go=s.t;s.tap=-99;s.again=0;s.dur=3.4;o.seen=true;o.mark()};
  const hide=()=>{busy=0;b.style.display='none';b.style.pointerEvents='none'};
  setInterval(()=>{const now=performance.now();if(busy){if(SCENES.peek.out(s)<.01&&s.t-s.go>.4||still()){const cheeky=s.again;hide();next=now+(cheeky?700:18000+Math.random()*14000)}return}
    if(now<next||still()||document.hidden||document.querySelector('dialog[open]'))return;const p=(force||!other())&&spot();if(p){force=0;show(p)}else next=now+2500},150);
  return{now(f){next=0;force=!!f},spot,taken}}
// BUMP: press any Copy button and Lefty pops up behind the box with a fist out. Tap it. Leave Lefty hanging and Lefty copes.
SCENES.bump={w:260,h:200,burst:0,label:'Lefty wants a fist bump',
 init(s){Object.assign(s,{go:-99,hit:-99})},
 draw(s,t){const u=U(s,'go'),h=U(s,'hit'),bumped=s.hit>s.go,end=bumped?s.hit-s.go+1.1:4.2,k=pop(u,.4)*(1-ss((u-end)/.25));if(u>end+.3||k<.01)return;const lone=!bumped&&u>2.6,j=lone?abs(sin((u-2.6)*9)):0;
  at(100,200+140*(1-k),()=>{const f=bumped?[mix(84,98,Math.exp(-6*h)*cos(h*20)),-96]:lone?[24+18*j,-52]:[84+6*sin(t*7),-96];leftyRig(lone?lz({face:'half',look:0,ly2:.6,lx:-20-18*j,ly:-52,rx:f[0],ry:f[1],eN:1,eF:-1,front:1}):leftPose({left:[...f,'curl',1],face:bumped?'joy':'dot',look:.8,rot:bumped?.10*sin(h*16)*Math.exp(-2*h):0}),{t,blink:blinkAt(t,2)});if(bumped){spark(100,-96,h,10,56);if(h<1)stars(96,-126,t,3)}if(!bumped&&!lone&&u>.6)glove(104,-116,t,.2)},{s:1})},
 down(s){if(U(s,'go')<4.2&&s.hit<s.go)s.hit=s.t},hot:()=>true};
function bumper(){let b,o,sy=0;addEventListener('scroll',()=>{if(b&&b.style.position==='fixed'&&abs(scrollY-sy)>30)b.style.display='none'},{passive:true});document.addEventListener('click',e=>{const c=e.target.closest('button');if(!c||!/^copy/i.test(c.textContent.trim())||matchMedia('(prefers-reduced-motion: reduce)').matches||PAUSED)return;if(!b){b=layer(143,110,'lti-bump');o=mount(b,'bump');o.c.tabIndex=-1;setInterval(()=>{const done=o.s.hit>o.s.go?U(o.s,'hit')>1.5:U(o.s,'go')>4.5;if(done||PAUSED||b.style.display==='none')document.documentElement.classList.remove('lti-bumping');if(b.style.display!=='none'&&U(o.s,'go')>5)b.style.display='none'},400)}
  const card=c.closest('.copy,.lti-gbox,pre,section,.card')||c,r=card.getBoundingClientRect(),q=c.getBoundingClientRect(),W=document.documentElement.clientWidth;Object.assign(b.style,{display:'',pointerEvents:'auto',left:cl(q.left+q.width/2-112,4,W-147)+scrollX+'px',top:min(r.top,q.top)-108+scrollY+'px'});
  // clear space nearest the button if there is some; else stay away, so words are never covered
  {const T=window.CHEEKY.peek.taken();let k;
   // on a guide, the Lefty already standing on the picker is the one who wants the bump
   const rw=document.querySelector('.lti-guide .lti-ai-rows'),rr0=rw&&rw.getBoundingClientRect(),alive=rw&&rr0.width&&rr0.top>170&&rr0.top<innerHeight;document.documentElement.classList.toggle('lti-bumping',!!alive);
   if(alive){const m=rr0.right-47,top=rr0.top+3;k=1;
    // as big as fits without touching a line of words above the picker
    const L=[],w=document.createTreeWalker(document.body,4);for(let q;q=w.nextNode();){if(!q.data.trim()||rw.contains(q)||!q.parentElement.checkVisibility?.())continue;const R=document.createRange();R.selectNodeContents(q);for(const r of R.getClientRects())if(r.width&&r.bottom>top-100&&r.top<top&&r.right>m-60)L.push(r)}
    const big=min(.85,(W-m-1)/88),n=[big,.75,.67,.6,.54,.48,.44].find(n=>n<=big&&!L.some(r=>r.right>m-39*n&&r.left<m+36*n&&r.bottom>top-96*n&&r.top<top-4));if(!n){k=0;document.documentElement.classList.remove('lti-bumping')}else Object.assign(b.style,{position:'absolute',width:143*n+'px',height:110*n+'px',left:m-55*n+scrollX+'px',top:rr0.top+3-110*n+scrollY+'px'})}
   if(!k)for(const n of[1,.68]){const w=143*n,h=110*n,clash=(x,y,R)=>R.some(r=>r.left<x+w-8&&r.right>x+12*n&&r.top<y+h-4&&r.bottom>y+8),P=[];
    for(let y=74;y<innerHeight-h-2;y+=22)for(let x=4;x<W-w-3;x+=22)if(!clash(x,y,T))P.push([dist([x+w/2,y+h*.7],[q.left+q.width/2,q.top]),x,y]);
    k=P.sort((a,b)=>a[0]-b[0])[0];if(k)Object.assign(b.style,{position:'absolute',left:k[1]+scrollX+'px',top:k[2]+scrollY+'px'});
    if(k){b.style.width=w+'px';b.style.height=h+'px';break}}
   if(!k){b.style.display='none';return}}
  if(U(o.s,'go')>4.4||o.s.hit>o.s.go)o.s.go=o.s.t;sy=scrollY;o.seen=true;o.mark()},true)}
function extras(){
  const f=document.querySelector('footer.lti-f,.lti-f');if(f&&!f.querySelector('.lti-ledge')){const b=layer(0,0,'lti-ledge',f);Object.assign(b.style,{left:0,right:0,width:'auto',height:'200px',bottom:'calc(100% - 2px)'});document.documentElement.classList.add('lti-ledge-on');const o=mount(b,'ledge');
   // the big LEFT TO IT is one shape, so cut it into letters that can hop one by one (a hole stays with its letter)
   {const p=f.querySelector('.lti-f-mark svg path');if(p){const L=[];(p.getAttribute('d').match(/M[^M]+/g)||[]).forEach(d=>{const q=p.cloneNode();q.setAttribute('d',d);p.parentNode.append(q);const z=q.getBBox(),l=L[L.length-1];if(l&&z.x>=l.x&&z.x+z.width<=l.x+l.w){l.q.setAttribute('d',l.q.getAttribute('d')+d);q.remove()}else L.push({q,x:z.x,w:z.width})});if(L.length>1)p.remove();else L.forEach(l=>l.q.remove())}}
   o.s.boom=(fx,v)=>{const R=f.getBoundingClientRect(),X=R.left+fx*R.width;f.animate([{transform:'none'},{transform:`translateY(${10*v}px)`,offset:.2},{transform:`translateY(${-5*v}px)`,offset:.5},{transform:`translateY(${2*v}px)`,offset:.75},{transform:'none'}],{duration:480});
    f.querySelectorAll('h2,p,li,.lti-f-fine>*,.lti-f-mark svg path,.lti-f-mark svg text').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||r.top>innerHeight+40||e.closest('.lti-ledge'))return;const d=dist([r.left+min(r.width,160)/2,r.top],[X,R.top]),k=v*(1.15-min(.75,d/900))*(e.matches('li:first-child')&&getComputedStyle(e.parentNode).overflowY!=='visible'?.2:1),svg=e.closest('svg'),y=svg?26*k*(svg.viewBox.baseVal.height||100)/max(40,svg.clientHeight):24*k;if(svg){e.style.transformBox='fill-box';e.style.transformOrigin='center'}
     e.animate([{transform:'none'},{transform:`translateY(${-y}px) rotate(${(rnd(d)-.5)*9*k}deg)`,offset:.32},{transform:`translateY(${y*.18}px)`,offset:.62},{transform:`translateY(${-y*.22}px)`,offset:.8},{transform:'none'}],{duration:620,delay:d*.55,easing:'ease-out'})})};
   // only Lefty can be touched, so anything behind the strip still works
   const h=document.createElement('div');h.style.cssText='position:absolute;width:78px;height:92px;pointer-events:auto;cursor:grab;touch-action:none';b.append(h);o.after=()=>{const k=b.clientHeight/330,s=o.s;if(s.x!=null&&!s.held){h.style.left=s.x*k-39+'px';h.style.top=(318+s.y)*k-92+'px'}};for(const n of['pointerdown','pointermove','pointerup','pointercancel'])h.addEventListener(n,e=>{if(n==='pointerdown'){e.preventDefault();h.setPointerCapture(e.pointerId)}o.c.dispatchEvent(new PointerEvent(n,{clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,pointerType:'mouse'}))})}
  const d=document.querySelector('#lti-find .lti-find-top');if(d){const b=document.createElement('div');b.className='lti-drawer';b.style.cssText='border-bottom:3px solid #17161C;line-height:0;flex:none';d.after(b);const o=mount(b,'drawer');o.c.tabIndex=-1;document.querySelector('#lti-find input').addEventListener('input',()=>SCENES.drawer.toss(o.s))}
  bumper();window.CHEEKY.peek=peeker()}

// <div data-cheeky="router"></div> anywhere on a page becomes a scene. Buttons with data-lti-pause stop and start them all.
const start=()=>{// the tax return calendar is only shown from October to 31 January; the rest of the year it takes itself off the page
  const mo=new Date().getMonth();document.querySelectorAll('[data-cheeky]').forEach(b=>{if(b.dataset.cheeky==='cal'&&mo>0&&mo<9&&!window.CHEEKY_TEST)(b.closest('figure')||b).remove();else mount(b,b.dataset.cheeky)});
  let byOS=false;const set=p=>{PAUSED=p;byOS=false;LIVE.forEach(o=>o.mark());document.querySelectorAll('[data-lti-pause]').forEach(b=>{b.setAttribute('aria-pressed',String(p));const w=p?'Play the animations':'Pause the animations';b.dataset.icon==null?b.textContent=w:b.setAttribute('aria-label',w)})};
  document.addEventListener('click',e=>{if(e.target.closest('[data-lti-pause]'))set(!PAUSED)},true);// on the document, so a pause button that a page adds later counts too
  const M=matchMedia('(prefers-reduced-motion: reduce)');set(M.matches||[...document.querySelectorAll('[data-lti-pause]')].some(b=>/^Play/.test(b.getAttribute('aria-label'))));byOS=M.matches;M.addEventListener('change',()=>{if(M.matches){if(!PAUSED){set(true);byOS=true}}else if(byOS)set(false)});// the device setting counts at once, but never undoes a pause the visitor chose, also one made before this script started
  
  if(!window.CHEEKY_TEST)requestAnimationFrame(frame);window.CHEEKY={LIVE,SCENES,extras,season:z=>{window.CHEEKY_SEASON=z;LIVE.forEach(o=>o.paint())}}};
document.fonts.load('800 40px LTIWords','£Aa').finally(()=>{start();if(document.documentElement.hasAttribute('data-cheeky-extras'))extras()});

})();