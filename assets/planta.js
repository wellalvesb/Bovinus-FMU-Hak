const canvas=document.getElementById('c'),ctx=canvas.getContext('2d');
let angle=-.69,items=[],labels=[],scale=1,ox=0,oy=0,cos=1,sin=0;
const floor='#d2c7af',wood='#ab724c',leg='#565f54',blue='#0786b5';
const positions={Entrada:0,Buffet:9,Grill:16,Balança:21,Orientação:25,Assento:30,Atendimento:35,Caixa:42,Saída:46};
function proj(x,y,z){return [ox+(x*cos-y*sin)*scale,oy+((x*sin+y*cos)*.49-z*.86)*scale]}
function depth(x,y){return x*sin+y*cos}
function shade(hex,f){return '#'+[1,3,5].map(i=>Math.min(255,Math.round(parseInt(hex.slice(i,i+2),16)*f)).toString(16).padStart(2,'0')).join('')}
function poly(pts,col){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle='rgba(56,48,36,.15)';ctx.lineWidth=.6;ctx.stroke()}
function box(x,y,z,w,d,h,col){
 let b=[[x-w/2,y-d/2],[x+w/2,y-d/2],[x+w/2,y+d/2],[x-w/2,y+d/2]];
 let faces=b.map((a,i)=>{let v=b[(i+1)%4];return {k:depth((a[0]+v[0])/2,(a[1]+v[1])/2),p:[proj(...a,z),proj(...v,z),proj(...v,z+h),proj(...a,z+h)],c:shade(col,i%2?.79:.66)}});
 faces.sort((a,b)=>a.k-b.k).slice(-2).forEach(f=>poly(f.p,f.c));poly(b.map(a=>proj(...a,z+h)),col)
}
function obj(x,y,fn){items.push({k:depth(x,y),fn})}
function ball(x,y,z,r,color){const [px,py]=proj(x,y,z);ctx.beginPath();ctx.arc(px,py,r*scale,0,7);ctx.fillStyle=color;ctx.fill()}
function person(x,y,color,seat=false){obj(x,y,()=>{let z=seat?.36:0;box(x,y,0,.34,.28,seat?.28:.65,'#38494a');box(x,y,.56-z/2,.53,.36,.63,color);ball(x,y,1.43-z/2,.23,'#ca936d');ball(x,y,1.53-z/2,.19,'#544238');if(color===blue){let [a,b]=proj(x,y,1.99);ctx.fillStyle=blue;ctx.beginPath();ctx.moveTo(a,b+6);ctx.lineTo(a-5,b-3);ctx.lineTo(a+5,b-3);ctx.fill()}})}
function label(x,y,z,s,active=false){labels.push([x,y,z,s,active])}
function table(x,y,id,selected,occupied){
 obj(x,y,()=>{box(x,y,0,.25,.3,.81,leg);box(x,y,.8,1.55,1.05,.15,selected?'#89bd77':'#e5c79a');for(let dx of [-.4,.4]){let [a,b]=proj(x+dx,y,.97);ctx.beginPath();ctx.ellipse(a,b,.21*scale,.115*scale,0,0,7);ctx.fillStyle='#fbf8ea';ctx.fill()}});
 for(let dy of [-.81,.81])obj(x,y+dy,()=>{box(x,y+dy,0,.47,.45,.46,wood);box(x,y+dy+Math.sign(dy)*.18,.45,.49,.12,.4,wood)});
 if(occupied)person(x,y+.8,'#797e72',true);if(selected)label(x,y,2.35,id,true)
}
function draw(){
 const rect=canvas.getBoundingClientRect(),W=rect.width,H=rect.height,dpr=Math.min(window.devicePixelRatio||1,2);
 if(canvas.width!==Math.round(W*dpr)||canvas.height!==Math.round(H*dpr)){canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)}
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);cos=Math.cos(angle);sin=Math.sin(angle);
 const rw=22*Math.abs(cos)+15*Math.abs(sin),rh=(22*Math.abs(sin)+15*Math.abs(cos))*.49+2.6;
 scale=Math.min((W-52)/rw,(H-55)/rh);ox=W/2;oy=H/2+scale*.92;
 items=[];labels=[];const gid=sim.table, big=gid==='S04', mx=big?7.5:3.9,my=big?-3.8:0.9,hasGrill=sim.grill;
 const t=positions[sim.stage];
 box(0,0,-.48,22,15,.48,floor);
 // ladrilhos e áreas dos salões seguem a transformação 3D.
 for(let i=-10;i<11;i+=2){const a=proj(i,-7.5,.01),b=proj(i,7.5,.01);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.strokeStyle='#beb8a5';ctx.stroke()}
 for(let i=-7;i<8;i+=2){ctx.beginPath();ctx.moveTo(...proj(-11,i,.01));ctx.lineTo(...proj(11,i,.01));ctx.stroke()}
 for(let k=-10;k<11;k+=1)obj(k,-7.35,()=>box(k,-7.35,0,1,.26,1.65,'#e1d9c6'));
 for(let k=-7;k<=6;k++)obj(-10.85,k,()=>box(-10.85,k,0,.24,1,1.15,'#dbd0b7'));
 for(let [x,y,col] of [[-4,1.5,'#9baf68'],[-4,-2.4,'#d99461']]){
 obj(x,y,()=>{box(x,y,0,3.6,1.2,.98,wood);box(x,y,.98,3.85,1.48,.16,'#626c63');for(let i=-1;i<=1;i++){box(x+i*1.1,y,1.15,.96,1.03,.07,'#d4d5ca');box(x+i*1.1,y,1.22,.8,.82,.1,col)}});
 }label(-4,1.5,1.9,'Buffet');
 obj(-4,-5.9,()=>{box(-4,-5.9,0,4,1.3,1.28,'#b76346');box(-4,-5.9,1.28,3.8,1.3,.12,'#545751');for(let j=0;j<7;j++)box(-5.5+j*.48,-5.9,1.42,.09,1.05,.05,'#9a9f90')});label(-5.2,-6,2.15,'Grill · '+sim.q);
 obj(-.35,-6.1,()=>{box(-.35,-6.1,0,.15,.15,3.25,leg);box(-.35,-6.1,3.25,.71,.37,.34,'#fcf5df')});label(-.35,-6.1,4.15,'Câmera',hasGrill&&t>=12&&t<21);
 for(let i=0;i<Math.min(sim.q,16);i++)person(-6.7+(i%8)*.58,-4.65+Math.floor(i/8)*.58,'#9c8069');
 for(let i=0;i<Math.min(sim.scaleQ,12);i++)person(-.7-(i%6)*.53,-.65+Math.floor(i/6)*.6,'#827667');
 obj(.85,-1.5,()=>{box(.85,-1.5,0,1.65,1.1,1,'#977551');box(.85,-1.5,1,1.1,.8,.15,'#b8c3b9');box(1.45,-1.8,1.1,.1,.1,.5,leg);box(1.45,-1.8,1.6,.88,.14,.52,'#274b41')});label(.8,-1.5,2.6,t>=25&&t<31?(gid?'Mesa '+gid:'Aguardar mesa'):'Balança · '+sim.scaleQ,t>=21&&t<31);
 for(let [x,y,id,occ] of [[3.9,.9,'P02',false],[7.5,-3.8,'S04',false],[4.1,-4.1,'S02',true],[7.7,1,'P06',true],[4,4.75,'I02',true],[7.6,4.8,'I04',false]])table(x,y,id,id===gid&&t>=25&&t<44,occ);
 label(7.6,5,1.65,'Salão inferior');label(8.3,-6.5,1.2,'Salão superior');if(!big||t<25)label(7.8,1,1.9,'Salão principal');
 obj(-6,5.15,()=>{box(-6,5.15,0,2.05,1.15,1.04,wood);box(-6.4,5.15,1.04,.7,.3,.53,'#34564b')});label(-6,5.15,2.2,'Caixa',t>=39&&t<44);
 person(-6.9,5.45,'#48654c');person(-4.2,-6.8,'#efebdc');person(.9,-2.65,'#48654c');
 const route=[[0,-10,6],[4,-8,3.8],[9,-5.65,3],[12,-3.2,.1],...(hasGrill?[[16,-6.3,-3.8],[19,-3.8,-4.65]]:[[16,-3,-.9],[19,-1.8,-1.55]]),[21,-.4,-.62],[25,-.4,-.62],[28,2.45,-.15],[30,mx,my+.8],[38,mx,my+.8],[40,-2,4],[42,-5.1,5.9],[44,-5.1,5.9],[46,-9.7,7]];
 let idx=route.findIndex(v=>v[0]>=t);if(idx<1)idx=idx===0?1:route.length-1;let a=route[idx-1],b=route[idx],f=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0])));person(a[1]+f*(b[1]-a[1]),a[2]+f*(b[2]-a[2]),blue,t>=30&&t<38);
 const serving=sim.stage==="Atendimento";person(serving?mx-1.2:1.9,serving?my+.6:4.25,'#476c55');
 items.sort((a,b)=>a.k-b.k).forEach(o=>o.fn());
 labels.sort((a,b)=>a[4]-b[4]).forEach(([x,y,z,s,active])=>{const [px,py]=proj(x,y,z);ctx.font='bold '+Math.max(10,Math.min(14,scale*.45))+'px Arial';const w=ctx.measureText(s).width+12;ctx.fillStyle=active?'#165a43':'#fff9e9ef';ctx.fillRect(px-w/2,py-14,w,18);ctx.fillStyle=active?'white':'#31493f';ctx.textAlign='center';ctx.fillText(s,px,py);ctx.textAlign='left'});
}
let previous=null;
canvas.onpointerdown=e=>{previous=e.clientX;canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(previous!==null){angle+=(e.clientX-previous)*.009;previous=e.clientX;draw()}};
canvas.onpointerup=canvas.onpointercancel=()=>previous=null;
window.addEventListener('resize',draw);
