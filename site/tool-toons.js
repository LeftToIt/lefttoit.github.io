// Built by src/build.py. Do not edit this copy.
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

function pigeon(x,y,t){at(x,y,()=>{for(const k of[-5,7])line([[k,-2],[k,8]],Y,4);path('M-34 -16C-20 -14 -16 -26 2 -28C6 -44 26 -46 30 -30C32 -10 18 0 0 0C-14 0 -24 -4 -34 -16Z',WHITE,M({sh:[-4,-4]}));poly([[29,-34],[42,-29],[29,-26]],Y,{lw:4,matt:1});ell(22,-33,3,3.4,INK,{lw:0});path('M-14 -14C-4 -20 8 -18 12 -12C4 -4 -8 -4 -14 -14Z',SL2,{lw:3.6,matt:1})},{r:.08*sin(t*5),sy:1+.03*sin(t*8)})}
const say=(s,k,near,rows,z=28,o={})=>{const u=U(s,k),len=o.len||2.2;if(u<len)bubble(near,rows,pop(u+.02,.3)*(1-ss((u-len+.25)/.25)),z,o)};
const turn=(s,k,L)=>L[(s['n_'+k]||1)-1&&((s['n_'+k]-1)%L.length)];
// ---- TOOLS PAGE: one small moving picture for each tool. 240 units tall, as wide as the card. u is the time since the picture last did its trick
const GY2=206,CARDS={};
const base=(W,bg,gr=CR,y=GY2-6)=>{g.fillStyle=bg;g.fillRect(0,0,W,240);if(gr){g.fillStyle=gr;g.fillRect(0,y,W,80);line([[-9,y],[W+9,y]],INK,5)}};
const hump=(u,a,b)=>u>a&&u<b?sin(PI*(u-a)/(b-a)):0;
const card=(n,d)=>CARDS[n]=d;
const L2=(x,y,P,t,s=.95,o={})=>at(x,y,()=>{shadow(0,2,46);leftyRig(P,{t,blink:blinkAt(t,x*.01),...o})},{s});
const sunny=(x,y,r,t,k=1)=>at(x,y,()=>{for(let i=0;i<8;i++)at(0,0,()=>line([[r+9,0],[r+20+4*k*sin(t*3+i),0]],INK,5),{r:i*PI/4+t*.3});ell(0,0,r,r,Y,M({sh:[-5,-5]}))});
const cut=(x,y,o,s=1,r=0)=>at(x,y,()=>{for(const q of[-1,1])at(0,0,()=>{line([[-4,0],[46,0]],INK,15);line([[-4,0],[45,0]],WHITE,6);ell(-20,q*4,12,10,null,{lw:12});ell(-20,q*4,12,10,null,{lw:4,ink:Y})},{r:q*o});ell(2,0,3,3,INK,{lw:0})},{s,r});
const paper=(w,h,c=WHITE)=>()=>{rr(-w/2,-h/2,w,h,7,c,M({sh:[-5,-5]}))};
const say2=(s,x,y,u,z=30,c=WHITE)=>tag([s],x,y,u,z,c);
const spill=(x,y,u,n=5,dir=0,w=60)=>{for(let i=0;i<n;i++){const v=u-i*.09;if(v<=0||v>1.3)continue;const vx=dir*90+(rnd(i+3)-.5)*w*2;const Yy=y-300*v+430*v*v,G=GY2-10;ghostA(1-ss((v-1)/.3),()=>coin(x+vx*v,min(Yy,G),14,Yy<G?v*9+i:.3))}};
const fonB=(t,bars)=>()=>{rr(-31,-50,62,96,11,SL,M({sh:[-4,-5],sc:'rgba(0,0,0,.3)'}));rr(-23,-40,46,74,5,WHITE,{lw:4,matt:1});if(bars!=null)for(let i=0;i<4;i++)rr(-17+i*9.4,-24-i*3.6,6,8+i*3.6,1,i<bars?Y:CR2,{lw:2.6,matt:1})};
const simB=(c=WHITE)=>()=>{path('M-32 -44H12L34 -22V44H-32Z',c,M({sh:[-5,-5]}));};
const chipB=(x,y)=>{rr(x-15,y-11,30,22,5,Y,{lw:3.6,matt:1});line([[x-15,y],[x+15,y]],INK,2.6);line([[x,y-11],[x,y+11]],INK,2.6)};
const calT=(x,y,s,n,u,r=0)=>at(x,y,()=>{rr(-42,-42,84,86,9,WHITE,M({sh:[-5,-5]}));path('M-42 -20V-33Q-42 -42 -33 -42H33Q42 -42 42 -33V-20Z',SL,M());for(const k of[-22,22])rr(k-4,-52,8,18,4,WHITE,{lw:4,matt:1});txt(String(n+1),0,13,44);if(u>=0&&u<.45)at(0,-20,()=>{rr(-42,0,84,64,7,WHITE,M());if(u<.25)txt(String(n),0,33,44)},{sy:cos(u/.45*PI*.9)})},{s,r});

// ---- Energy and home
card('energy',(u,t,W,X)=>{base(W,Y);for(const x of[X-250,X+250])rr(x-34,40,68,74,5,CR,M()),line([[x,40],[x,114]],INK,4);
  const c=u>.55&&u<2.7,k=c?1:u>=2.7&&u<3.2?1-pop(u-2.7,.35):0,sn=u<.55?.12+.4*abs(sin(u*11)):.16,bx=X+62,sc2=c?ss((u-.55)*4)*(1-ss((u-2.3)*3)):0;
  const fall=u-.55;if(c)ghostA(1-ss((fall-1.5)/.4),()=>at(bx+30*cl(fall*2),GY2-4-min(1,fall*3)*0,()=>{poly([[-42,-46],[-28,-36],[-14,-46],[0,-36],[14,-46],[28,-36],[42,-46],[42,0],[-42,0]],CR2,M({sh:[-4,-4]}));line([[-22,-18],[20,-18]],INK,4)},{r:.5*ss(fall*2.4),sy:1}));
  crit(bx,GY2,{t,H:mix(116,84,k),hip:mix(66,36,k),aw:42,hop:c?14*abs(sin(u*7))*Math.exp(-fall*.6):0,air:1,body:()=>{const h=mix(134,72,k);rr(-42,-48,84,h,7,WHITE,M({sh:[-6,-5]}));txt('£',0,-24,34);if(k<.6){line([[-24,46],[24,46]],INK,4);line([[-24,60],[8,60]],INK,4)}},fy:12,eye:c?'joy':u<.55?'wide':'dot',m:c?'grin':u<.55?'wow':'smile',look:c?0:-.6,hands:[[-58,c?-30:34],[58,c?-30:34]],bendUp:c});
  L2(X-76,GY2,leftPose({look:.8,face:c?'joy':'dot',rot:.03*sin(t*2)+.08*hump(u,0,.6),left:[92,-62+3*sin(t*3)-(c?46*ss((u-.55)*4)*(1-ss((u-2.3)*3)):0),'grip',1]}),t);cut(X-76+92*.95+14*(1-sc2),GY2-60+3*sin(t*3)-44*sc2-14*sc2,sn,.8,-1.35*sc2)});
card('solar',(u,t,W,X)=>{base(W,CR2,YK);const on=u<2.6?ss(u/.3)*(1-ss((u-2.2)/.4)):0;sunny(X-120,62,24+7*on,t*(1+0),1+on);cloud(X+200+8*sin(t*.6),58,.7);cloud(X-250+6*sin(t*.5),92,.6);
  at(X+34,GY2-4,()=>{g.scale(1+.02*hit(u-.3,6,20),1);rr(52,-150,26,50,3,SL,M());rr(-84,-92,168,92,4,WHITE,M({sh:[-9,0]}));poly([[-104,-88],[-58,-146],[58,-146],[104,-88]],SL,M());
    at(-6,-117,()=>{const p=new Path2D('M-52 21L-32 -21H44L64 21Z');shape(p,on>.5?Y:CR,M());line([[-42,0],[54,0]],INK,3.4);line([[-10,-21],[-16,21]],INK,3.4);line([[18,-21],[26,21]],INK,3.4)});
    for(const q of[-1,1])eye(-18+q*15,-56,on>.4?'joy':'dot',blinkAt(t,3),-.5,-.4,1.15,q);mouth(-17,-36,on>.4?'grin':'smile');rr(34,-58,32,56,4,Y,M());ell(58,-28,2.6,2.6,INK,{lw:0})});
  spill(X+99,GY2-156,u-.5,6,.9,40)});
card('appliance-cost',(u,t,W,X)=>{base(W,SL,SL2);const go=u<2?1-ss((u-1.6)/.4):0,sh=go*sin(u*60)*3;line([[X-150,30],[X+150,30]],SL2,6);
  crit(X+sh,GY2,{t,H:72,hip:44,aw:58,r:go*.05*sin(u*31),hop:go*9*abs(sin(u*16)),fy:-34,fz:.9,arms:1,hands:[[-72,go>.3?-34:30],[72,go>.3?-34:30]],bendUp:go>.3,eye:go>.3?'tight':'dot',m:go>.3?'grit':'smile',body:()=>{rr(-54,-60,108,108,12,WHITE,M({sh:[-7,-6]}));ell(0,14,30,28,CR2,{lw:5,matt:1});g.save();g.beginPath();g.arc(0,14,25,0,7);g.clip();at(0,14,()=>{ell(10,6,13,9,SL2,{lw:3.6,matt:1});ell(-9,-7,11,8,Y,{lw:3.6,matt:1})},{r:t*.7+(u<2.2?u*12:0)});g.restore()}});
  spill(X+58,GY2-90,u-1.1,4,.7,30)});
card('meter-reading-day',(u,t,W,X)=>{base(W,Y);const r=u<1.4,b=r?hump(u,0,1.4):0;crit(X,GY2,{t,H:86,hip:40,aw:64,fy:-24,eye:r?'wide':'dot',m:r?'wow':'smile',look:0,ly:r?.9:0,sq:.12*hit(u-1.3,7,22),hands:[[-78,30],[78,r?-10:30]],body:()=>{rr(-62,-56,124,100,16,WHITE,M({sh:[-7,-6]}));rr(-50,4,100,32,5,SL,M());g.save();g.beginPath();g.rect(-47,7,94,26);g.clip();for(let i=0;i<4;i++){const v=r?(i+1)*2*ss(u/1.4)*3:0,n=[4,2,7,1][i]+Math.round(v===0?0:v)+(r?0:0),f=mod(v,1);for(const d of[-1,0,1])txt(String(mod([4,2,7,1][i]+floor(v)+d,10)),-35+i*23.5,21-(d-f)*28,25,i===3?Y:CR)}g.restore()}});if(b>.02)at(X+92,GY2-88,()=>{ell(0,0,24,24,'rgba(255,255,255,.5)',{lw:7,matt:1});line([[17,17],[36,38]],INK,11)},{s:b,r:.2*sin(u*8)})});
card('energy-payment-check',(u,t,W,X)=>{base(W,CR2,Y);const o=u<2.7?ss(u/.3)*(1-ss((u-2.3)/.4)):0;at(X,GY2-6*0,()=>{const n=mix(0,64,o);crit(0,0,{t,H:62,hip:30,aw:60,fy:2,fz:1.05,eye:o>.4?'joy':'dot',m:o>.4?'grin':'smile',hop:10*hump(u,.05,.45),sq:.14*hit(u-.45,7,22),hands:[[-74,o>.4?-38:26],[74,o>.4?-38:26]],bendUp:o>.4,body:()=>{if(o>.02){poly([[-60,-32],[0,-32-46*o],[60,-32]],CR,M());at(0,-26-n,()=>{rr(-44,-26,88,58,6,Y,M({sh:[-4,-4]}));txt('£100',0,2,31)},{r:.04*sin(t*5)})}rr(-60,-34,120,76,8,WHITE,M({sh:[-6,-5]}));if(o<.5)curve(-58,-31,0,-6,58,-31,INK,4)}})})});
card('water-meter-switch-back',(u,t,W,X)=>{base(W,SL,SL2);const sp=u<1.3?ss(u/1.1)*2*PI:0,dr=mod(t,1.6)/1.6,off=u>.5&&u<3;
  at(X-14,0,()=>{rr(-150,84,130,34,3,WHITE,M({sh:[0,-8]}));rr(-34,74,22,54,5,Y,M());path('M-14 82H30Q66 84 66 122V140H34V128Q34 118 22 118H-14Z',WHITE,M({sh:[-6,-6]}));rr(6,56,14,30,2,SL2,M());at(13,52,()=>{for(let i=0;i<2;i++)at(0,0,()=>rr(-34,-7,68,14,7,Y,M()),{r:i*PI/2});ell(0,0,9,9,WHITE,{lw:4,matt:1})},{r:0,sx:cos(sp)*.9+.1*Math.sign(cos(sp)||1),sy:.62});for(const q of[-1,1])eye(26+q*11,100,off?'joy':'dot',blinkAt(t,5),.2,off?0:.6,.85,q);
   if(!off)at(50,146+dr*dr*36,()=>path('M0 -12C9 0 8 9 0 9C-8 9 -9 0 0 -12Z',WHITE,{lw:4,matt:1}),{s:min(1,dr*4)});
   path('M20 160H82L76 200H26Z','rgba(255,255,255,.9)',M());g.save();g.clip(new Path2D('M23 163H79L74 197H28Z'));g.fillStyle=Y;g.fillRect(10,180+2*sin(t*3),90,40);line([[10,180+2*sin(t*3)],[96,180+2*sin(t*3)]],INK,4);g.restore()})});

// ---- Phone and travel
card('phone',(u,t,W,X)=>{base(W,Y);const S=[[-1,'£££',0],[0,'£',1],[1,'££',2]],w=min(150,W*.27);S.forEach(([k,p,i])=>{const win=i===1,h=win?hump(u,.35,.95):0,ph=win?52*ss((u-.5)/.3)*(1-ss((u-2.6)/.4)):0,x=X+k*w,y=GY2-ph;
    if(ph>1)rr(x-46,y,92,ph+4,4,SL,M());
    crit(x,y,{t:t+i,H:76,hip:30,aw:36,fy:-4,fx:-2,hop:34*h+(win?0:4*abs(sin(t*3+i))*(ph>20?1:.3)),air:win,sq:win?.18*hit(u-.95,7,22):0,look:win?0:ph>20?-k:.3*sin(t+i),ly:ph>20&&!win?-.7:0,eye:win&&ph>30?'joy':'dot',m:win&&ph>30?'grin':ph>20?'wow':'smile',hands:[[-54,win&&ph>30?-40:28],[54,win&&ph>30?-40:28]],bendUp:win&&ph>30,body:()=>{simB(win?WHITE:CR2)();txt(p,-1,28,24)}})});if(u>.95&&u<2.4)confetti(X,40,u-.95,12)});
card('travel-esim',(u,t,W,X)=>{base(W,SL,null);for(let i=0;i<18;i++)ell(mod(i*97+30,W),20+rnd(i)*200,2.2+sin(t*2+i),2.2+sin(t*2+i),CR,{lw:0});
  const go=u<2.4?ss(u/2.2):0,sp=t*.35+go*2*PI,a=-PI*.75+t*.25+go*2*PI,pl=()=>at(X+cos(a)*128,118+sin(a)*40,()=>{path('M-44 5C-26 -11 22 -12 38 -3C45 4 38 9 26 9H-38Z',WHITE,M());poly([[-40,2],[-54,-20],[-40,-20],[-27,-3]],Y,M());poly([[-2,5],[-20,25],[-7,25],[18,5]],Y,M())},{r:.28*cos(a),sx:-sin(a)<0?(-.95):.95,sy:.95*(1+.22*sin(a))});
  if(sin(a)<0)pl();at(X,122,()=>{ell(0,0,76,76,CR,M({sh:[-9,-8]}));g.save();g.beginPath();g.arc(0,0,73,0,7);g.clip();for(let i=0;i<3;i++){const p=mod(sp/PI/2+i/3,1),x=mix(-150,150,p);at(x,[-26,22,-4][i],()=>path(['M-34 -14C-22 -34 12 -30 26 -18C40 -6 18 6 12 20C2 34 -18 20 -20 8C-34 4 -42 -4 -34 -14Z','M-26 -16C-6 -28 26 -16 24 2C22 22 4 26 -8 18C-26 14 -38 -2 -26 -16Z','M-16 -36C6 -40 22 -22 14 -6C22 14 6 34 -8 26C-22 14 -10 2 -20 -10C-26 -22 -26 -32 -16 -36Z'][i],YK,{lw:4,matt:1}))}g.restore();for(const q of[-1,1])eye(q*18,-4,go>0&&u<2.2?'joy':'dot',blinkAt(t,1),cos(a)*.8,sin(a)*.5,1.35,q);mouth(1,20,go>0&&u<2.2?'grin':'smile')});if(sin(a)>=0)pl();
  const f=u-.4;if(f>0&&f<1.8)for(let i=0;i<3;i++){const v=f*1.4-i*.35;if(v>0&&v<1)for(const q of[-1,1])ghostA(1-v,()=>{g.strokeStyle=Y;g.lineWidth=7;g.lineCap='round';g.beginPath();g.arc(X,122,88+v*70,q>0?-.4:PI-.4,q>0?.4:PI+.4);g.stroke()})}});
card('which-network',(u,t,W,X0)=>{const X=X0-34;base(W,CR2,Y);const on=u<3,n=on?floor(cl(u/.35,0,4)):4;at(X-40,GY2-4,()=>{rr(-86,-96,172,96,4,WHITE,M({sh:[-9,0]}));poly([[-106,-92],[0,-162],[106,-92]],SL,M());rr(-66,-72,48,40,4,CR,M());line([[-42,-72],[-42,-32]],INK,4);rr(26,-58,36,56,4,Y,M())});
  const mx=X+min(196,W*.36);line([[mx,GY2-6],[mx,70]],INK,9);line([[mx-22,GY2-6],[mx,120],[mx+22,GY2-6]],INK,5);ell(mx,64,11,11,Y,M());for(let i=0;i<3;i++){const v=mod(t*.6+i/3,1);for(const q of[-1,1])ghostA(1-v,()=>{g.strokeStyle=INK;g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(mx,64,18+v*34,q>0?-.6:PI-.6,q>0?.6:PI+.6);g.stroke()})}
  crit(X+104+(on&&u<1.5?-16*sin(u*4.2):0),GY2,{t,H:74,hip:36,aw:34,walk:on&&u<1.4,hop:on&&u>1.4?12*abs(sin(u*7))*Math.exp(-(u-1.4)*1.6):0,fy:16,fz:.72,eye:on&&u>1.4?'joy':'dot',m:on&&u>1.4?'grin':'smile',hands:[[-50,28],[50,on?-44:28]],bendUp:on,body:fonB(t,n)})});
card('leave-or-stay',(u,t,W,X)=>{base(W,Y);const o=u<2.8?ss(u/.3)*(1-ss((u-2.4)/.3)):0,st=ss((u-.35)/.4)*(1-ss((u-1.9)/.4));rr(X-86,24,112,178,6,WHITE,M());rr(X-74,36,88,166,3,SL,M());
  const dw=88*(1-.78*o);rr(X-74,36,dw,166,3,CR2,M({sh:[-6,-4]}));if(dw>40){rr(X-74+dw*.2,56,dw*.6,44,4,CR,{lw:4,matt:1});ell(X-74+dw-14,124,6,6,Y,{lw:4,matt:1})}
  const x=X+72-st*82;crit(x,GY2,{t,H:74,hip:34,aw:38,fz:.85,fy:-10,walk:(u>.35&&u<.8)||(u>1.9&&u<2.35),pace:20,look:o>.3?-.9:-.3,eye:u>.8&&u<1.9?'wide':'dot',m:u>.8&&u<1.9?'wow':'flat',hands:[[-50,24],[54,30]],body:fonB(t),over:()=>{}});at(x+56,GY2-2,()=>{path('M-12 -48V-62H12V-48',null,{lw:6});rr(-27,-50,54,46,8,WHITE,M({sh:[-4,-4]}))},{r:st>0&&st<1?.1*sin(u*24):0})});
card('roaming-or-esim',(u,t,W,X)=>{base(W,CR2,YK);const k=u<2.8?mix(-1,1,pop(u,.55))*(1-ss((u-2.3)/.5))+-1*ss((u-2.3)/.5):-1,r=k*.13;poly([[X-24,GY2],[X,150],[X+24,GY2]],SL,M());at(X,146,()=>{rr(-122,-7,244,14,7,WHITE,M());at(-78,-7,()=>{path('M-16 -62V-76H16V-62',null,{lw:7});rr(-38,-64,76,62,9,Y,M({sh:[-5,-5]}));for(const q of[-1,1]){eye(q*12,-40,k>0?'joy':'wide',blinkAt(t,2),.3,0,.95,q)}mouth(1,-23,k>0?'grin':'wob')});at(80,-7,()=>{at(0,-38,()=>{simB()();chipB(-2,24);for(const q of[-1,1])eye(-2+q*12,-14,k>0?'wide':'joy',blinkAt(t,4),-.3,0,.95,q);mouth(-1,1,k>0?'wob':'grin')},{s:.86})})},{r})});

// ---- Money back and bonuses
card('flight-delay',(u,t,W,X)=>{base(W,SL,null);const sky=SL;for(const[a,b,s]of[[-230,60,.7],[170,40,.6],[250,170,.8],[-150,190,.6]])cloud(X+mod(a-t*14+340,680)-340,b,s,CR);const go=u<2.6,y=112+5*sin(t*2)-(go?18*hump(u,.2,2.2):0);
  at(X+(go?26*hump(u,.1,2.3):0),y,()=>{poly([[-104,-2],[-146,-62],[-112,-62],[-68,-14]],Y,M());path('M-128 14C-110 -34 70 -44 116 -14C136 2 122 34 84 36H-84C-112 36 -126 30 -128 14Z',WHITE,M({sh:[-6,-9]}));for(let i=0;i<4;i++)rr(-72+i*30,-14,17,20,8,SL,{lw:3.6,matt:1});for(const q of[-1,1])eye(82+q*13,-6,go&&u>.3?'joy':'half',blinkAt(t,2),.4,0,1.1,q);mouth(84,13,go&&u>.3?'grin':'flat');path('M-34 14L-74 66H-42L32 16Z',Y,M())},{r:-.07-.06*hump(u,.2,2.2)});
  for(let i=0;i<7;i++){const v=u-.45-i*.13;if(v>0&&v<1.1)coin(X-50+i*17-v*50,150+v*v*150-v*20,14,v*8+i)}if(!go||u<.4)say2('Late again',X+150>W-90?W-94:X+170,44,go?1-u/.4:1,24,Y)});
card('delay-repay',(u,t,W,X)=>{base(W,CR2,YK);const mv=u<2.6?hump(u,0,2.6):0,x=X-6+18*mv,sh=mv*2*sin(u*40);for(let i=-9;i<10;i++)line([[X+i*34,GY2+4],[X+i*34-6,GY2+20]],INK,5);line([[-9,GY2+4],[W+9,GY2+4]],INK,5);
  at(x,GY2+sh,()=>{rr(-96,-104,124,86,10,WHITE,M({sh:[-7,-7]}));for(let i=0;i<2;i++)rr(-82+i*36,-90,27,28,4,SL,M());path('M22 -104H50Q86 -100 90 -50V-18H22Z',Y,M({sh:[-6,-6]}));for(const q of[-1,1])eye(50+q*12,-64,mv>.2?'joy':'half',blinkAt(t,2),.6,0,1.05,q);mouth(53,-46,mv>.2?'grin':'flat');rr(-104,-26,202,14,5,SL,M());for(const k of[-72,-34,30,70])at(k,-7,()=>{ell(0,0,13,13,WHITE,M());line([[-8,0],[8,0]],INK,3.4)},{r:t*mv*8+u*mv*4});rr(-26,-124,18,22,3,SL,M())});
  spill(x-17,GY2-128,u-.3,6,-.35,40)});
card('tax-money-back',(u,t,W,X)=>{base(W,Y);const o=u<2.6?ss((u-.1)/.25)*(1-ss((u-2.1)/.4)):0;line([[-9,34],[W+9,34]],INK,6);at(X,34,()=>{path('M0 0V-6',null,{});line([[0,0],[0,16]],INK,6);path('M-28 24L0 12L28 24',null,{lw:6});at(0,78,()=>{path('M-26 -58L-78 -34L-64 4L-46 -4V72H46V-4L64 4L78 -34L26 -58Q0 -38 -26 -58Z',WHITE,M({sh:[-8,-6]}));path('M-26 -58L-10 -30L0 -44L10 -30L26 -58',CR2,M());for(const q of[-1,1])eye(-10+q*13,-8,o>.4?'joy':'dot',blinkAt(t,3),0,0,1.05,q);mouth(-9,11,o>.4?'grin':'smile');if(o>.01)coin(28,36-24*o,14,0);rr(12,28,32,32,5,CR2,M({sh:[-3,-3]}));line([[12,37],[44,37]],INK,3.6)})},{r:.03*sin(t*1.8)+.12*hit(u,2.2,7)});spill(X+30,96,u-.4,4,.4,50)});
card('easy',(u,t,W,X)=>{base(W,SL,SL2);const go=u<2.4,a=go?ss(u/1.5)*2*PI:0;crit(X,GY2,{t,H:84,hip:46,aw:58,fy:16,fz:.95,hop:go&&u>1.4?24*abs(sin((u-1.4)*8))*Math.exp(-(u-1.4)*1.5):0,eye:go&&u>1.4?'joy':'dot',m:go&&u>1.4?'grin':'smile',hands:[[-74,go&&u>1.4?-40:28],[74,go&&u>1.4?-40:28]],bendUp:go&&u>1.4,r:go&&u<1.4?.05*sin(u*40):0,body:()=>{rr(-10,-76,20,20,4,Y,M());at(44,-44,()=>rr(-6,-10,12,16,3,Y,M()),{r:.8});ell(0,0,58,56,WHITE,M({sh:[-7,-7]}));g.fillStyle=Y;g.beginPath();g.moveTo(0,-6);g.arc(0,-6,34,-PI/2,-PI/2+(go?a:PI*2/12));g.fill();for(let i=0;i<12;i++)at(0,0,()=>line([[0,-47],[0,-41]],INK,3.6),{r:i*PI/6});at(0,-6,()=>line([[0,0],[0,-30]],INK,5),{r:go?a:PI/6})}});if(go)confetti(X,70,u-1.45,14)});
card('claim-deadline',(u,t,W,X)=>{base(W,CR2,Y);const f=u<.7?ss(u/.7)*PI:0,sand=cl((u-.7)/3.4),s=u<.7?1:u<4.1?sand:1;at(X,GY2-74,()=>{const T=u<.7?1:s;path('M-34 -58C-34 -20 -6 -16 -6 0C-6 16 -34 20 -34 58H34C34 20 6 16 6 0C6 -16 34 -20 34 -58Z',WHITE,M({sh:[-5,0]}));g.save();g.clip(new Path2D('M-31 -58C-31 -20 -3 -16 -3 0C-3 16 -31 20 -31 58H31C31 20 3 16 3 0C3 -16 31 -20 31 -58Z'));g.fillStyle=Y;g.fillRect(-40,mix(-46,0,T),80,-mix(-46,0,T));g.fillRect(-40,58-40*T,80,60);if(u>.7&&s<1){g.fillRect(-2.4,0,4.8,60)}g.restore();for(const y of[-66,66])rr(-46,y-9,92,18,6,SL,M());for(const q of[-1,1])eye(q*10,-36,u<.9?'wide':s<1?'dot':'half',blinkAt(t,2),0,.7,.85,q);mouth(1,-21,u<.9?'wow':'flat')},{r:f});const n=u>.9&&u<3;for(const q of[-1,1])if(n)for(let i=0;i<3;i++)line([[X+q*(62+i*0),GY2-110+i*34],[X+q*(78+5*sin(t*14)),GY2-116+i*40]],INK,6)});
card('bonuses',(u,t,W,X)=>{base(W,Y);const w=min(140,W*.25),B=[-1,0,1];B.forEach((k,i)=>{const v=u-i*.32,o=v>0&&u<3.4?pop(v,.4)*(1-ss((u-3)/.35)):0,x=X+k*w,c=[WHITE,CR2,SL][i];
   if(i===2&&o>.02)at(x,GY2-20,()=>{g.save();g.beginPath();g.rect(-90,-190,180,162);g.clip();at(0,60*(1-cl(o))+2,()=>leftyRig(leftPose({face:'joy',left:[74+7*sin(t*12),-112,'open',1]}),{t}),{s:.92});g.restore()});
   if(i<2)spill(x,GY2-76,v-.1,4,0,46);
   at(x,GY2,()=>{rr(-44,-62,88,62,5,c,M({sh:[-6,-5]}));rr(-9,-62,18,62,0,i===2?Y:SL,{lw:4,matt:1});at(-50,-64,()=>at(50,0,()=>{rr(-52,-20,104,22,5,c,M());for(const q of[-1,1])path(`M0 -20C${q*8} -46 ${q*38} -44 ${q*30} -28C${q*26} -20 ${q*10} -20 0 -20Z`,i===2?Y:SL,{lw:4.4,matt:1})}),{r:-1.95*o})},{sx:1+.05*hit(v,7,22),sy:1-.07*hit(v,7,22)})})});

// ---- Dates and subscriptions
card('deadline-reminders',(u,t,W,X)=>{base(W,Y);const n=u<1.4?floor(u/.35):4,v=u<1.4?u-n*.35:-1;at(X,0,()=>{line([[0,-9],[0,20]],INK,6);calT(0,112,1.35,27+min(n,3),v>=0?v*1.25:-1,.03*sin(t*1.6)+.1*hit(u-1.4,3,12))});if(u>1.4&&u<3)spark(X,106,u-1.42,10,96);for(let i=0;i<4;i++){const q=u-i*.35-.3;if(q>0&&q<1)ghostA(1-q,()=>at(X+(i%2?1:-1)*(70+q*60),120+q*q*90,()=>rr(-22,-18,44,36,4,WHITE,M()),{r:q*4*(i%2?1:-1)}))}});
card('subscription-cancel-by',(u,t,W,X)=>{base(W,SL,SL2);const p=hump(u,.25,.6),dn=ss((u-.3)/.08)*(1-ss((u-1.9)/.3));at(X-16,GY2,()=>{path('M-84 0L-70 -44H70L84 0Z',WHITE,M({sh:[-7,-5]}));at(0,-44+18*dn,()=>{path('M-54 0V-26C-54 -46 54 -46 54 -26V0Z',YK,M());ell(0,-26,54,21,Y,M({sh:[0,-6]}));txt('STOP',0,-27,27)});for(const q of[-1,1])eye(q*12,-24,dn>.4?'joy':'dot',blinkAt(t,1),0,-.4,.85,q);mouth(1,-10,dn>.4?'grin':'smile')});const y=(u<.3?mix(0,1,ss(u/.3)):1-ss((u-.75)/.4)*1)*34;at(X+26,58+min(y,34)+4*sin(t*2.4),()=>{line([[60,-70],[10,-6]],INK,25);line([[60,-70],[10,-6]],Y,14);hand([0,6],PI*.62,'point',WHITE,1,1.7)});if(u>.32)spark(X-16,GY2-76,u-.32,9,72)});
card('subscription-total',(u,t,W,X)=>{base(W,CR2,Y);const n=u<2.6?1+min(4,floor(u/.28)):3;const T=['film','note','game','bag','star'],ic=i=>{if(i===0)poly([[-8,-11],[12,0],[-8,11]],INK,{lw:0});if(i===1){line([[-4,8],[-4,-12],[10,-14],[10,5]],INK,4);ell(-8,9,5,4,INK,{lw:0});ell(6,6,5,4,INK,{lw:0})}if(i===2){rr(-15,-8,30,17,8,SL,{lw:0});ell(7,0,3,3,Y,{lw:0});line([[-10,0],[-3,0]],Y,3);line([[-6.5,-3.5],[-6.5,3.5]],Y,3)}if(i===3){rr(-11,-6,22,17,3,INK,{lw:0});path('M-6 -6V-9C-6 -16 6 -16 6 -9V-6',null,{lw:3.6})}if(i===4)heart(0,3,.8,INK)};
   const sw=.04*sin(t*2.4)+.1*hit(u-1.2,3,14);at(X-34,GY2-4,()=>{for(let i=0;i<n;i++){const d=u<2.6?1-pop(u-i*.28+.1,.3):0;at(sw*i*i*9,-18-i*35-d*70,()=>{rr(-48,-17,96,34,9,[WHITE,Y,WHITE,CR,Y][i],M({sh:[-4,-5]}));at(-24,0,()=>ic(i),{s:.85});line([[-2,0],[32,0]],INK,4)},{r:sw*i*.35})}});const c=u<2.6?n:3;at(X+76,GY2-4,()=>{for(let i=0;i<c;i++)rr(-24+[0,3,-2,2,-1][i],-14-i*13,48,14,6,Y,M({sh:[0,-4]}));});if(n===5&&u<2.6)say2('A year!',X+90,60,pop(u-1.25,.3),23)});
card('send-it-back',(u,t,W,X)=>{base(W,Y);const go=u<2.8,x=go?u<1.2?mix(0,W/2+90,ss(u/1.1)):mix(-W/2-90,0,ss((u-1.3)/1.1)):0,wk=go&&u<2.5;path(`M${X-100} 42C${X-60} 12 ${X+50} 12 ${X+92} 44`,null,{lw:7});poly([[X+104,60],[X+72,52],[X+100,28]],INK,{lw:3});
   crit(X+x,GY2,{t,H:66,hip:36,aw:56,walk:wk,pace:18,look:wk?.8:0,eye:wk?'tight':'dot',m:wk?'grit':'smile',fy:8,hands:wk?[[-68,20+10*sin(t*18)],[68,20-10*sin(t*18)]]:null,body:()=>{rr(-54,-44,108,88,6,CR2,M({sh:[-7,-6]}));rr(-14,-44,28,26,0,WHITE,{lw:4,matt:1});rr(22,24,24,13,2,WHITE,{lw:3,matt:1})}});});

// ---- Paperwork and prompts
card('prompt-maker',(u,t,W,X)=>{base(W,SL,SL2);const R=['Find me a','cheaper SIM.'],n=u<3.6?floor(max(0,u-.1)/.055):99,ty=u<1.5,f=R.map((r,i)=>r.slice(0,max(0,i?n-R[0].length:n)));const bx=X+min(92,W*.16);
  at(bx,84,()=>{poly([[-70,40],[-104,74],[-34,50]],WHITE,{lw:5,matt:1});rr(-106,-56,212,108,18,WHITE,M({sh:[-6,-6]}));g.fillStyle=WHITE;g.fillRect(-66,42,30,8);f.forEach((r,i)=>txt(r,-86,-20+i*34,28,INK,'left'));if(ty&&mod(t,.3)<.2){const i=n>R[0].length?1:0;g.font='800 28px LTIWords';rr(-84+g.measureText(f[i]).width,-32+i*34,4,24,0,INK,{lw:0})}if(u>1.5&&u<3.4)badge2(98,-52,pop(u-1.5,.35))});
  const k=ty?6*sin(u*34):0;L2(X-min(118,W*.21),GY2,leftPose({look:.5,face:u>1.5&&u<3?'joy':'dot',front:1,left:[ty?48:72,ty?-34+k:u<3?-108:-34,ty?'curl':u<3?'open':'curl'],right:[ty?-14:-68,ty?-32-k:-34,'curl']}),t,.98);if(ty)at(X-min(118,W*.21)+14,GY2-16,()=>{rr(-46,-9,92,18,5,WHITE,M());for(let i=0;i<5;i++)line([[-34+i*16,-1],[-27+i*16,-1]],INK,4)})});
const badge2=(x,y,s)=>at(x,y,()=>{ell(0,0,24,24,Y,M({sh:[-4,-4]}));line([[-10,1],[-3,8],[11,-8]],INK,6.5)},{s});
card('show-it-the-letter',(u,t,W,X)=>{base(W,CR2,Y);const ok=u>.9&&u<3.4,sc=u<.9;crit(X,GY2,{t,H:94,hip:52,aw:52,fy:-22,eye:ok?'joy':'dot',m:ok?'grin':'wob',r:ok?0:.03*sin(t*6),hop:ok?14*abs(sin((u-.9)*7))*Math.exp(-(u-.9)):0,hands:[[-68,ok?-38:20],[68,ok?-38:20]],bendUp:ok,body:()=>{rr(-50,-62,100,118,7,WHITE,M({sh:[-6,-6]}));if(ok){txt('Got it!',0,17,26);line([[-28,38],[28,38]],Y,8)}else for(let i=0;i<3;i++)path(`M-34 ${10+i*15}q6 -8 11 0t11 0t11 0t11 0t11 0t11 0`,null,{lw:3.8});}});if(!ok)[[-84,60,.0],[88,48,1]].forEach(([a,b,p])=>txt('?',X+a,b+5*sin(t*3+p*2),46));if(sc)at(X+mix(-90,90,ss(u/.9)),GY2-86,()=>{ell(0,0,32,32,'rgba(255,255,255,.55)',{lw:8,matt:1});line([[23,23],[46,50]],INK,13)});if(ok)spark(X,GY2-90,u-.9,10,96)});
card('side-sales-tax-year',(u,t,W,X)=>{base(W,Y);const go=u<2.4,sl=go?ss(u/1)*1:0;line([[X-140,40],[X+140,40]],INK,9);for(const q of[-1,1])line([[X+q*140,40],[X+q*140,GY2]],INK,9);[[-84,WHITE,0],[0,SL,1],[84,CR2,2]].forEach(([dx,c,i])=>{const v=u-i*.3,j=.05*sin(t*2+i)+.22*hit(v,2.6,11);at(X+dx,40,()=>{line([[0,0],[0,14]],INK,5);if(i===1){path('M-24 22H24L38 126H-38Z',c,M({sh:[-6,-5],sc:'rgba(0,0,0,.3)'}));line([[-26,32],[26,32]],Y,6)}else{path('M-18 16L-46 34L-38 62L-27 56V108H27V56L38 62L46 34L18 16Q0 30 -18 16Z',c,M({sh:[-6,-5]}));if(i===0){for(const q of[-1,1])eye(q*9,60,go&&v>.2?'joy':'dot',blinkAt(t,2),0,0,.8,q);mouth(1,74,go&&v>.2?'grin':'smile')}}const o=go?pop(v-.15,.3):0;if(o>.02)at(8,106,()=>{rr(-34,-15,68,30,6,Y,M());txt('SOLD',0,1,20)},{s:o,r:-.16})},{r:j})})});

// ---- THE TOOL WALL: tap a tool, it does its trick, then the page moves to that group. Lefty, the mug and the drawer are only for fun
const WALL=[['energy','Energy',150,128],['phone','Phone & travel',420,128],['money','Money back',690,128],['dates','Dates',150,336],['paper','Paperwork',690,336]];
SCENES.wall={burst:4,w:840,h:560,label:'Lefty’s tool wall. Tap a tool to go to that group.',
 init(s){s.nx=1.4;s.i=0},
 hitAt(x,y){return WALL.find(([,,a,b])=>abs(x-a)<118&&y>b-92&&y<b+92)},
 go(s,k,auto){s[k]=s.t;s.now=k;if(!auto){s.goT=s.t+1.05;s.to=k}},
 tick(s,t){if(s.to&&t>s.goT){const k=s.to;s.to=0;const a=document.querySelector('main a[href="#'+k+'"]'),h=document.getElementById(k);a?a.click():h&&h.scrollIntoView({behavior:'smooth'})}
  if(t>s.nx&&!s.to){this.go(s,WALL[s.i++%5][0],1);s.nx=t+2.6}},
 draw(s,t){const e=U(s,'energy'),p=U(s,'phone'),m=U(s,'money'),d=U(s,'dates'),q=U(s,'paper'),l=U(s,'lef'),B=470;g.fillStyle=Y;g.fillRect(0,0,840,560);g.fillStyle=YK;for(let y=26;y<B-20;y+=46)for(let x=28;x<840;x+=46){g.beginPath();g.arc(x,y,5,0,7);g.fill()}
  const hang=(x,y,k,f)=>{rr(x-7,y-88,14,14,4,SL,M());at(x,y-82,()=>at(0,82,f),{r:.022*sin(t*1.6+x)+.17*hit(U(s,k),2,9)})},lab=(n,x,y,k)=>at(x,y+74,()=>{g.font='800 34px LTIWords';const w=g.measureText(n).width+36;rr(-w/2,-25,w,50,12,s.now===k&&U(s,k)<1.4?SL:WHITE,M());txt(n,0,1,34,s.now===k&&U(s,k)<1.4?Y:INK)},{s:1+.08*hit(U(s,k),6,18)});
  // bulb
  const on=e<1.5?1:0;if(on)ghostA(.9*(1-ss((e-1.1)/.4)),()=>{for(let i=0;i<10;i++)at(150,120,()=>line([[66,0],[88+8*sin(t*9+i),0]],WHITE,9),{r:i*PI/5+t*.5})});
  hang(150,128,'energy',()=>{rr(-19,-78,38,32,6,SL,M());path('M-20 -46C-24 -30 -46 -22 -46 6C-46 34 -24 46 0 46C24 46 46 34 46 6C46 -22 24 -30 20 -46Z',on?WHITE:CR,M({sh:[-6,-6]}));for(const z of[-1,1])eye(z*15,2,on?'joy':'dot',blinkAt(t,1),.4,.3,1.15,z);mouth(1,21,on?'grin':'smile')});
  // phone
  const ring=p<1.2;if(ring)for(let i=0;i<3;i++){const v=mod(p*1.6-i/3,1);for(const z of[-1,1])ghostA(1-v,()=>{g.strokeStyle=INK;g.lineWidth=7;g.lineCap='round';g.beginPath();g.arc(420,118,58+v*46,z>0?-.45:PI-.45,z>0?.45:PI+.45);g.stroke()})}
  hang(420,128,'phone',()=>at(ring?3*sin(p*70):0,-10,()=>{rr(-38,-62,76,112,13,SL,M({sh:[-5,-6],sc:'rgba(0,0,0,.3)'}));rr(-29,-50,58,86,6,WHITE,{lw:4.6,matt:1});for(const z of[-1,1])eye(z*13,-14,ring?'wide':'dot',blinkAt(t,2),0,.3,1.05,z);mouth(1,8,ring?'yell':'smile',abs(sin(p*20)))}));
  // pig
  hang(690,128,'money',()=>{for(const z of[-26,22])rr(z-8,26,18,22,5,CR2,M());path('M62 -20Q82 -30 74 -10',null,{lw:6});ell(4,-4,64,43,CR2,M({sh:[-8,-7]}));poly([[-44,-32],[-46,-62],[-20,-44]],CR2,M());ell(-50,4,17,14,WHITE,M());for(const z of[-5,5])ell(-50+z,4,2.6,3.4,INK,{lw:0});for(const z of[-1,1])eye(-20+z*12,-14,m<1.5?'joy':'dot',blinkAt(t,3),-.4,.2,1,z);rr(2,-49,34,8,4,SL,{lw:3,matt:1})});if(m<1.6)for(let i=0;i<6;i++){const v=m-i*.12;if(v>0&&v<1)coin(708+(rnd(i)-.5)*110*v,82-300*v+430*v*v,18,v*9+i)}
  // calendar
  hang(150,336,'dates',()=>{const n=d<.9?floor(d/.3):3;calT(0,-12,1.15,27+min(n,3),d<.9?(d-n*.3)*1.4:-1)});if(d<1.7)for(let i=0;i<4;i++){const v=d-.15-i*.22;if(v>0&&v<1.1)ghostA(1-v/1.1,()=>at(150+(i%2?1:-1)*(40+v*110),320-60*v+190*v*v,()=>rr(-30,-24,60,48,5,WHITE,M()),{r:v*5*(i%2?1:-1)}))}
  // letter, which turns into a paper plane
  const fl=q<1.5&&q>.25,o=q<.4?ss(q/.25):q<1.9?1-ss((q-1.5)/.3):0;hang(690,336,'paper',()=>{if(o>.02)poly([[-62,-30],[0,-30-46*o],[62,-30]],CR,M());rr(-62,-34,124,78,8,WHITE,M({sh:[-6,-6]}));if(o<.5)curve(-60,-31,0,-2,60,-31,INK,4.4);for(const z of[-1,1])eye(z*15,10,fl?'joy':'dot',blinkAt(t,4),-.3,-.3,1.1,z);mouth(1,28,fl?'grin':'smile')});
  if(fl){const v=(q-.25)/1.25,x=690-560*ss(v),y=290-150*sin(PI*v)+90*v*v;at(x,y,()=>{poly([[-52,2],[46,-26],[40,30]],WHITE,M());poly([[-52,2],[46,-26],[16,8]],CR2,M())},{r:.25*cos(PI*v)})}
  // bench, drawer, mug, Lefty
  g.fillStyle=CR;g.fillRect(0,B,840,100);line([[-9,B],[850,B]],INK,6);line([[-9,B+30],[850,B+30]],INK,4);const dr=U(s,'draw')<2.2?pop(U(s,'draw'),.35)*(1-ss((U(s,'draw')-1.8)/.3)):0;
  WALL.forEach(([k,n,x,y])=>lab(n,x,y,k));
  const mg=U(s,'mug');at(262,B-1,()=>{path('M22 -40C46 -44 46 -12 22 -16',null,{lw:13});path('M22 -40C46 -44 46 -12 22 -16',null,{lw:4,ink:WHITE});rr(-24,-52,48,52,8,WHITE,M({sh:[-5,-5]}));g.fillStyle=Y;g.fillRect(-21.5,-34,43,12);for(let i=0;i<2;i++){const v=mod(t*.4+i/2,1);ghostA((1-v)*.8,()=>curve(-8+i*14,-58-v*26,2+i*14-10*sin(t*2),-70-v*26,-6+i*14,-82-v*26,INK,4))}},{r:wig(s,'mug',.2,16),sy:1});say(s,'mug',[430,360],['Tea first.'],30,{dx:120});
  const N={energy:[-1,-.7],phone:[0,-1],money:[1,-.7],dates:[-1,-.2],paper:[1,-.2]}[s.now]||[0,0],r=U(s,s.now||'x'),act=r<1.5,j=l<.7?86*sin(PI*l/.7):0;
  at(420,B-2-j,()=>{shadow(0,2+j,58-j*.2);leftyRig(leftPose({look:act?N[0]*.9:.5*sin(t*.9),ly2:act?N[1]:0,face:l<1.2?'joy':act&&r>.4?'joy':'dot',rot:.035*sin(t*2)+.2*hit(l-.7,5,18)*(l<2),sq:.2*hit(l-.7,7,22),left:l<1.1?[76,-112,'open',1]:act?[mix(70,82,ss(r*4)),-104+6*sin(t*10),N[0]>=0?'point':'open',1]:[68,-34],...(l<.7?{ay:-10,by:-10}:{})}),{t,blink:blinkAt(t,2)})},{s:1.28});
  at(420,B+62,()=>{if(dr>.02){at(0,-28*0,()=>{g.save();g.beginPath();g.rect(-90,-150,180,136);g.clip();at(0,26-44*dr+18,()=>pigeon(0,-14,t*3),{s:1.25});g.restore()})}rr(-84,-16+10*dr,168,44,6,WHITE,M({sh:[-4,-5]}));rr(-22,0+10*dr,44,12,6,SL,M())});
  if(!s.touched&&t>1){const z=WALL[1];glove(z[2]+22,z[3]-20,t)}},
 down(s,x,y){if(y>495&&abs(x-420)<110){s.draw=s.t;return}if(abs(x-262)<46&&y>400&&y<480){s.mug=s.t;return}const h=this.hitAt(x,y);if(h){this.go(s,h[0]);return}if(abs(x-420)<80&&y>290&&y<475)s.lef=s.t},
 key(s,k){if(k.startsWith('Arrow')){s.ki=mod((s.ki??-1)+(k==='ArrowLeft'?-1:1),5);this.go(s,WALL[s.ki][0],1);s.nx=s.t+6}else this.go(s,WALL[s.ki??0][0])},
 hot(s,x,y){return!!this.hitAt(x,y)||abs(x-420)<80&&y>290||abs(x-262)<46&&y>400}};

// The wall is a normal scene. The cards share one conductor: one picture at a time does its trick, so the page never jumps about all at once.
const TC=[];
function cardBox(b){const d=CARDS[b.dataset.toolToon];if(!d)return;const c=document.createElement('canvas'),x=c.getContext('2d'),o={b,c,t:TC.length*1.7,act:-99,seen:false};c.setAttribute('aria-hidden','true');b.append(c);
 o.paint=()=>{if(!c.width)return;const k=c.height/240,W=c.width/k;cv=c;g0=g=x;CHK.length=HND.length=LFT.length=0;(window.FEET??=[]).length=0;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,c.width,c.height);x.scale(k,k);BASE=k;FC.length=0;d(o.t-o.act,o.t,W,W/2)};
 const size=()=>{const q=min(2,devicePixelRatio||1),w=Math.round(b.clientWidth*q),h=Math.round(b.clientHeight*q);if(w&&h&&(c.width!==w||c.height!==h)){c.width=w;c.height=h;o.paint()}};
 o.go=()=>{if(PAUSED||o.t-o.act<1.2)return;o.act=o.t};const a=b.closest('a');a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')o.go()});a.addEventListener('pointerdown',()=>o.go());a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))o.go()});
 new ResizeObserver(size).observe(b);new IntersectionObserver(([e])=>{o.seen=e.isIntersecting;o.near=e.intersectionRatio>.6;o.mark()},{threshold:[0,.6]}).observe(b);b.classList.add('lti-loop');o.mark=()=>b.classList.toggle('on',o.seen&&!PAUSED);TC.push(o)}
let cT=0,cW=0;
function cards(now){const dt=min(.05,(now-cT)/1000||0);cT=now;cW-=dt;if(cW<=0&&!PAUSED){const L=TC.filter(o=>o.near&&o.t-o.act>4.5).sort((a,b)=>a.act-a.t-(b.act-b.t));if(L[0])L[0].go();cW=1.5}
 if(!PAUSED)for(const o of TC){if(!o.seen)continue;o.t+=dt;o.paint()}requestAnimationFrame(cards)}
const start=()=>{document.querySelectorAll('[data-tool-wall]').forEach(b=>mount(b,'wall'));document.querySelectorAll('[data-tool-toon]').forEach(cardBox);
 let byOS=false;const set=p=>{PAUSED=p;byOS=false;LIVE.forEach(o=>o.mark());TC.forEach(o=>o.mark());document.querySelectorAll('[data-lti-pause]').forEach(b=>{b.setAttribute('aria-pressed',String(p));b.setAttribute('aria-label',p?'Play the animations':'Pause the animations')})};
 document.querySelectorAll('[data-lti-pause]').forEach(b=>b.addEventListener('click',()=>set(!PAUSED)));const M=matchMedia('(prefers-reduced-motion: reduce)');if(M.matches){set(true);byOS=true}else set(false);M.addEventListener('change',()=>{if(M.matches){if(!PAUSED){set(true);byOS=true}}else if(byOS)set(false)});
 window.TOOLTOONS={LIVE,TC,CARDS};if(!window.TOOLTOON_TEST){requestAnimationFrame(frame);requestAnimationFrame(cards)}};
document.fonts.load('800 40px LTIWords','£Aa').finally(start);

})();