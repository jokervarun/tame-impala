export const W=320,H=180;
export const C={ink:'#0f0a1e',wall:'#33265e',wallL:'#3f3072',wallD:'#2a1f4d',wood:'#7a4b2a',woodD:'#4e2f1a',woodL:'#a0683a',floor:'#6b4535',floorD:'#573729',pink:'#ff6fb5',orange:'#ff9a3c',neon:'#5ff2e6',cream:'#e8d8b8'};
export const IPOD={x:218,y:123,w:10,h:15};
let weather='day';
export const setWeather=value=>{weather=value};
export const rect=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};const r=rect;
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return g};
const WIN={x:28,y:18,w:48,h:44};let back,front,vig;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const stars=(f=>Array.from({length:24},()=>({x:WIN.x+2+(f()*44|0),y:WIN.y+2+(f()*24|0),p:f()*6})))(rnd(7));
const city=(f=>{const b=[];for(let x=0;x<WIN.w;x+=6)b.push({x,h:6+(f()*14|0),l:Array.from({length:6},f)});return b})(rnd(11));
const motes=Array.from({length:18},(_,i)=>({x:(i*53)%W,y:20+(i*37)%110,v:2+i%4,f:.5+i%3*.3,p:i}));
export function initRoom(){back=mk();front=mk();vig=mk();paintBack(back);paintFront(front);
 for(let k=1;k<=7;k++){const a='rgba(6,0,20,.07)';r(vig,a,0,0,W,k);r(vig,a,0,H-k,W,k);r(vig,a,0,0,k,H);r(vig,a,W-k,0,k,H)}}
function paintBack(g){
 r(g,C.wall,0,0,W,121);for(let x=0;x<W;x+=16){r(g,C.wallL,x,0,2,96);r(g,C.wallD,x+2,0,1,96)}
 for(let y=6;y<96;y+=12)for(let x=8;x<W;x+=16)r(g,C.wallD,x,y,2,2);
 r(g,C.woodD,0,96,W,25);for(let x=0;x<W;x+=12){r(g,C.wood,x,99,10,19);r(g,C.woodL,x,99,10,1)}
 r(g,C.woodL,0,95,W,3);r(g,C.ink,0,118,W,3);
 for(let y=121,i=0;y<H;y+=7,i++){r(g,i%2?C.floor:C.floorD,0,y,W,7);for(let x=(i*23)%40;x<W;x+=40)r(g,C.ink,x,y,1,7);r(g,'#00000030',0,y+6,W,1)}
 r(g,'#00000050',0,121,W,3);
 r(g,C.pink,116,134,108,38);r(g,'#3a1f66',119,137,102,32);
 for(let y=0;y<32;y+=8)for(let x=(y/8%2)*8;x<102;x+=16){r(g,C.orange,121+x,139+y,4,4);r(g,'#ff9ccb',123+x,141+y,1,1)}}
function paintFront(g){const {x,y,w,h}=WIN;
 r(g,C.woodL,x-3,y-3,w+6,h+6);g.clearRect(x,y,w,h);r(g,C.wood,x+w/2-1,y,2,h);r(g,C.wood,x,y+24,w,2);r(g,C.woodD,x-6,y+h+3,w+12,3);
 [x-10,x+w+4].forEach(cx=>{r(g,C.pink,cx,y-4,6,h+4);r(g,'#c04a8a',cx+(cx<x?2:3),y-4,1,h+4)});
 r(g,C.cream,95,21,22,30);['#ffcf6a','#ff9a3c','#ff6fb5','#c0409a','#6a2a8a','#2a1a5a'].forEach((c,i)=>r(g,c,97,23+i*4,18,4));r(g,'#fff2b0',102,26,8,6);
 r(g,C.ink,261,23,26,18);for(let i=0;i<24;i++)r(g,i%2?C.neon:C.pink,262+i,31+Math.round(Math.sin(i/2)*4),1,2);
 [[6,24,'#5a8ac8'],[6,40,'#c88a5a']].forEach(([px,py,c])=>{r(g,C.cream,px,py,10,12);r(g,c,px+1,py+1,8,8);r(g,'#2a1f4d',px+3,py+4,4,5)});
 r(g,C.pink,270,50,2,10);r(g,C.pink,268,58,4,3);r(g,C.pink,270,50,5,2);
 r(g,C.woodD,122,22,132,72);r(g,'#2a1810',125,25,126,64);
 [56,89].forEach(sy=>{r(g,C.wood,122,sy,132,4);r(g,C.woodL,122,sy,132,1);r(g,C.woodD,122,sy+3,132,1)});r(g,C.woodL,122,22,132,1);
 r(g,'#6b3a2a',130,14,9,8);r(g,'#2fa05a',128,6,3,9);r(g,'#3fc070',132,3,3,12);r(g,'#2fa05a',136,7,3,8);r(g,'#e0e0f0',150,17,14,5);r(g,'#ff6fb5',152,18,10,2);
 r(g,'#00000055',4,140,112,5);r(g,C.wood,6,100,106,4);r(g,C.woodL,6,100,106,1);r(g,C.woodD,8,104,102,8);
 r(g,C.wood,10,106,28,4);r(g,C.wood,78,106,28,4);r(g,C.pink,22,107,3,1);r(g,C.pink,90,107,3,1);r(g,C.woodD,8,112,4,30);r(g,C.woodD,104,112,4,30);
 r(g,C.ink,11,69,36,28);r(g,'#1d3d5c',13,71,32,22);r(g,'#8a8aa8',26,97,6,3);r(g,'#3a3a58',14,98,26,2);r(g,'#ffe27a',8,72,4,4);r(g,C.pink,8,78,4,4);
 r(g,C.woodD,50,78,13,22);r(g,'#2a2a3a',52,80,9,5);r(g,'#2a2a3a',52,87,9,9);r(g,'#111',55,90,3,3);
 r(g,'#c0409a',68,97,16,3);r(g,'#5fb8c8',69,94,14,3);r(g,'#ffcf6a',67,91,15,3);r(g,C.cream,88,95,6,5);r(g,'#6b3a2a',89,96,4,1);
 r(g,'#222',98,98,10,2);r(g,'#333',102,86,2,12);r(g,'#333',100,80,2,8);r(g,C.orange,96,76,14,6);r(g,'#ffdf9a',98,82,10,1);
 r(g,'#00000055',234,144,86,5);r(g,C.woodD,238,94,80,18);r(g,C.woodL,238,94,80,1);
 [244,272].forEach(px=>{r(g,'#f4e9ff',px,100,24,10);r(g,'#d8c8f0',px,108,24,2)});
 r(g,'#d9cfe8',236,110,82,6);r(g,C.pink,236,114,82,26);for(let i=0;i<82;i+=6)r(g,'#c04a8a',236+i,114,3,26);for(let yy=118;yy<140;yy+=8)r(g,'#ff9ccb',236,yy,82,1);
 r(g,C.wood,234,138,86,8);r(g,C.woodL,234,138,86,1);r(g,C.woodD,236,146,4,4);r(g,C.woodD,312,146,4,4);
 r(g,'#5fb8c8',282,118,10,7);r(g,'#fff',283,119,8,1);r(g,C.cream,262,128,6,3);r(g,'#ffcf6a',250,124,5,4);
 r(g,'#00000055',211,150,24,3);r(g,C.wood,212,138,22,3);r(g,C.woodL,212,138,22,1);r(g,C.woodD,214,141,18,10);r(g,C.pink,222,145,2,2)}
export const drawBack=g=>g.drawImage(back.canvas,0,0);
export const drawFront=g=>g.drawImage(front.canvas,0,0);
export function drawSky(g,t){const {x,y,w,h}=WIN;
 const palettes={day:['#78c8ed','#9cdbf2','#c2e8f4','#e2f5f7'],sunrise:['#513b78','#d16b86','#f5a36d','#ffcf91'],sunset:['#49366e','#a64e78','#ed8068','#ffc078'],night:['#080d29','#111943','#1c2454','#30336b'],rain:['#34445e','#465b75','#596e84','#71879a'],snow:['#687d9d','#8da9c4','#b6cadc','#dce7ee']};
 (palettes[weather]||palettes.day).forEach((c,i)=>r(g,c,x,y+i*11,w,11));
 if(weather==='day'){r(g,'#ffe78a',x+34,y+5,8,8);r(g,'#fff2b0',x+35,y+5,5,5)}
 if(weather==='sunrise'||weather==='sunset'){r(g,'#ffd58b',x+30,y+20,12,12);r(g,'#fff0b0',x+32,y+22,8,8)}
 if(weather==='night'){r(g,'#e6edff',x+35,y+6,7,7);r(g,'#111943',x+38,y+4,7,7);stars.forEach(s=>r(g,'#fff',s.x,s.y,1,1))}
 city.forEach(b=>{r(g,'#0b0720',x+b.x,y+h-b.h,6,b.h);b.l.forEach((l,i)=>{if(l>.45)r(g,((l*50+t*.3)|0)%7?'#ffcf6a':'#7a5a3a',x+b.x+1+(i%2)*3,y+h-b.h+2+(i>>1)*4,1,2)})});
 if(weather==='rain'||weather==='snow')for(let i=0;i<30;i++){const px=(i*17+t*(weather==='rain'?42:8))%w,py=y+((i*23+t*(weather==='rain'?85:18))%h);r(g,weather==='rain'?'#d9efff':'#fff',x+px,py,weather==='rain'?1:2,weather==='rain'?4:2)}
}
export function drawAmbient(g,t){const f=.5+.5*Math.sin(t*9)*Math.sin(t*2.3);g.save();
 for(let k=1;k<=7;k++){g.globalAlpha=.035+.012*f;r(g,C.orange,102-k*7,84-k*7,k*14,k*14)}
 g.globalAlpha=.05+.03*Math.sin(t*3);r(g,C.neon,6,66,44,36);
 g.globalAlpha=.08+.05*Math.sin(t*5.3)*Math.sin(t*1.7);r(g,C.pink,260,46,20,22);
 g.globalAlpha=.55;for(let i=0;i<5;i++)r(g,C.neon,15,73+((t*5+i*5)|0)%19,6+i*4,1);
 for(const m of motes){g.globalAlpha=.35+.25*Math.sin(t+m.p);r(g,'#ffd9a0',((m.x+t*m.v)%W)|0,(m.y+Math.sin(t*m.f+m.p)*5)|0,1,1)}
 g.restore();g.drawImage(vig.canvas,0,0)}


// ── Little aquarium ──────────────────────────────────────────────
const tank={x:151,y:108,w:58,h:34};
let lastFeed=-100,feedCount=0;
export function feedFish(){lastFeed=performance.now()/1000;feedCount++}
export function drawFishTank(g,t){
 const {x,y,w,h}=tank;
 // wooden cabinet and feet
 r(g,'#00000055',x-3,y+h+12,w+8,4);
 r(g,'#4e2f1a',x+4,y+h-1,w-8,13);r(g,'#a0683a',x+4,y+h-1,w-8,2);
 r(g,'#2a1810',x+7,y+h+2,3,10);r(g,'#2a1810',x+w-10,y+h+2,3,10);
 // tank glass and water
 r(g,'#17233d',x-2,y-2,w+4,h+4);r(g,'#b8eff0',x,y,w,h);
 r(g,'#4d9fae',x+2,y+2,w-4,h-4);r(g,'#174b68',x+3,y+8,w-6,h-10);
 r(g,'#286f83',x+4,y+9,w-8,h-12);
 // light rays / water shimmer
 for(let i=0;i<5;i++){const sx=x+5+i*11+Math.sin(t*1.7+i)*2;r(g,'#8ce7dc55',sx,y+4,2,17)}
 r(g,'#d9ffff',x+2,y+2,w-4,1);r(g,'#e8ffff',x+2,y+2,1,h-4);
 // gravel and plants
 r(g,'#d4a66b',x+3,y+h-7,w-6,3);r(g,'#936345',x+3,y+h-4,w-6,2);
 for(let i=0;i<5;i++){const px=x+7+i*10,ph=7+(i%3)*3;
  r(g,i%2?'#35b978':'#62d18a',px,y+h-9-ph,2,ph);r(g,'#a0ef9a',px-2,y+h-8-ph,2,4)}
 // little castle ornament
 r(g,'#e6a36e',x+25,y+h-14,8,7);r(g,'#f5c18a',x+27,y+h-19,4,5);r(g,'#7d526f',x+26,y+h-20,6,2);r(g,'#f6d7a0',x+28,y+h-12,2,5);
 // fish swim along looping paths; when fed, they gather near falling food
 const fed=t-lastFeed<5,foodY=fed?y+5+Math.min(h-13,(t-lastFeed)*8):y+h-8;
 for(let i=0;i<3;i++){
  const baseX=x+10+i*15,baseY=y+13+(i%2)*7;
  let fx=baseX+Math.sin(t*(1.05+i*.13)+i*2)*8;
  let fy=baseY+Math.sin(t*2+i*2.4)*3;
  if(fed){fx+=(x+30-fx)*Math.max(0,1-(t-lastFeed)/3)*.65;fy+=(foodY-fy)*Math.max(0,1-(t-lastFeed)/3)*.55}
  const dir=Math.cos(t*(1.05+i*.13)+i*2)>0?1:-1,fy0=Math.round(fy),fx0=Math.round(fx);
  const colors=['#ffb34d','#ff79b7','#68e0d0'];
  r(g,colors[i],fx0-3,fy0-2,6,4);r(g,colors[i],fx0+(dir>0?2:-5),fy0-1,3,2);
  r(g,'#fff3c4',fx0+(dir>0?1:-2),fy0-1,1,1);r(g,'#18233d',fx0+(dir>0?2:-2),fy0-1,1,1);
  r(g,'#fff8',fx0-2,fy0-3,2,1);
 }
 // bubbles
 for(let i=0;i<4;i++){const bx=x+8+i*13,by=y+h-11-((t*9+i*7)%19);r(g,'#b9ffffaa',bx,by,1,2);r(g,'#eaffff',bx,by,1,1)}
 // floating food pellets after pressing the button
 if(fed){for(let i=0;i<5;i++){const age=t-lastFeed+i*.09;if(age<3){const px=x+23+i*3,py=y+4+Math.min(h-12,age*10);r(g,'#ffcf6a',px,py,2,2);r(g,'#fff0a0',px,py,1,1)}}}
 // glass reflections and rim
 r(g,'#eaffff',x-1,y-2,w+2,2);r(g,'#6dbcc8',x-1,y+h-2,w+2,2);
 r(g,'#ffffff55',x+4,y+4,2,8);r(g,'#ffffff35',x+8,y+4,1,4);
 r(g,'#20364e',x-2,y-2,2,h+4);r(g,'#20364e',x+w,y-2,2,h+4);
}
