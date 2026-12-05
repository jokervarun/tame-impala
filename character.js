import {C,IPOD,rect as r} from './room.js';
const cache={};
export const createChar=()=>({x:158,y:152,t:0,look:0,blink:0,nb:2,nl:2,arm:0,na:7,leg:0,wt:0,bob:0});
export function updateChar(c,dt,k,playing){
 c.t+=dt;const dx=(k.right?1:0)-(k.left?1:0),dy=(k.down?1:0)-(k.up?1:0);
 if(dx||dy){c.x=Math.max(126,Math.min(204,c.x+dx*42*dt));c.y=Math.max(142,Math.min(164,c.y+dy*30*dt));c.wt+=dt;
  c.leg=[1,0,2,0][(c.wt*8|0)%4];c.look=dx;c.bob=(c.wt*8|0)%2}
 else{c.leg=0;
  if(playing){c.look=[0,1,0,-1][(c.t*2.2|0)%4];c.bob=(c.t*4.4|0)%2}   // state-driven nod, not audio-synced
  else{c.bob=(c.t/1.2|0)%2;if((c.nl-=dt)<=0){c.look=[-1,0,0,1][Math.random()*4|0];c.nl=2+Math.random()*3}}}
 if((c.nb-=dt)<=0){c.blink=.14;c.nb=2+Math.random()*3}c.blink=Math.max(0,c.blink-dt);
 if((c.na-=dt)<=0){c.arm=.8;c.na=8+Math.random()*6}c.arm=Math.max(0,c.arm-dt)}
function sprite(key){if(cache[key])return cache[key];
 const [lx,bl,bob,leg,arm]=key.split(',').map(Number),cv=document.createElement('canvas');cv.width=24;cv.height=36;
 const g=cv.getContext('2d'),P='#d65a9c',PD='#a8407c',S='#f0b890',Hr='#2b1b17',hy=3+bob;
 r(g,'#2b3a7a',8,25,4,9-(leg==1));r(g,'#2b3a7a',13,25,4,9-(leg==2));r(g,'#e8e0f0',8,32-(leg==1),4,2);r(g,'#e8e0f0',13,32-(leg==2),4,2);
 r(g,P,7,14,10,12);r(g,PD,15,14,2,12);r(g,PD,9,22,6,3);r(g,'#fff',10,16,1,4);r(g,'#fff',13,16,1,4);
 if(!arm){r(g,P,4,15,3,10);r(g,S,4,25,3,2)}r(g,P,17,15,3,10);r(g,S,17,25,3,2);
 r(g,S,7,hy,10,10);r(g,Hr,7,hy,10,3);r(g,Hr,7,hy+3,1,3);r(g,Hr,16,hy+3,1,3);
 const ey=hy+5;if(bl){r(g,'#7a4a38',9+lx,ey+1,2,1);r(g,'#7a4a38',13+lx,ey+1,2,1)}
 else{r(g,'#fff',9+lx,ey,2,2);r(g,'#fff',13+lx,ey,2,2);r(g,'#4a3aa0',10+lx,ey,1,2);r(g,'#4a3aa0',14+lx,ey,1,2)}
 r(g,'#b0604a',11+lx,hy+8,2,1);
 r(g,'#22222e',7,hy-2,10,2);r(g,'#22222e',6,hy,1,6);r(g,'#22222e',17,hy,1,6);
 [4,17].forEach(cx=>{r(g,C.orange,cx,hy+3,3,7);r(g,'#22222e',cx+(cx<8?0:1),hy+4,2,5)});
 if(arm){r(g,P,3,12,3,5);r(g,S,3,9,4,3)}
 return cache[key]=cv}
export function drawChar(g,c){const x=Math.round(c.x),y=Math.round(c.y);r(g,'#00000066',x-8,y-1,16,3);
 g.drawImage(sprite([c.look,c.blink>0?1:0,c.bob,c.leg,c.arm>0?1:0].join()),x-12,y-34)}
export function drawCable(g,c){const x0=Math.round(c.x)+7,y0=Math.round(c.y)-21+c.bob,x1=IPOD.x+4,y1=IPOD.y-1,cx=(x0+x1)/2,cy=Math.max(y0,y1)+18;
 for(let i=0;i<=44;i++){const s=i/44,u=1-s;r(g,'#14101c',(u*u*x0+2*u*s*cx+s*s*x1)|0,(u*u*y0+2*u*s*cy+s*s*y1)|0,1,1)}}
