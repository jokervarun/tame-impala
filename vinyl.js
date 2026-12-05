import {rect as r} from './room.js';
const PAL=['#2b0a4a','#5a1470','#a3198a','#e0267a','#ff5a4a','#ff8a3a','#ffc04a','#ffe27a'];
function disc(g,cx,cy,rad,c){for(let d=-rad;d<=rad;d++){const w=Math.floor(Math.sqrt(rad*rad-d*d));r(g,c,cx-w,cy+d,2*w+1,1)}}
// Procedural pixel interpretation of the Currents cover (swirling magenta/orange vortex).
// To use your own art instead, set `image:'assets/vinyl/currents.png'` on the entry below.
function currents(g,n){for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n-.5,v=y/n-.5,d=Math.hypot(u,v),a=Math.atan2(v,u);
 let f=Math.sin(a*3+d*14+Math.sin(d*9-a*2)*2.2)*.5+.5;f=f*.72+(1-Math.min(1,d*1.6))*.28;r(g,PAL[Math.min(7,Math.floor(f*8))],x,y,1,1)}}
// Pixel-art inspired cover for The Chainsmokers' So Far So Good.
function soFarSoGood(g,n){
 const sky=['#101b3b','#182c55','#23466c','#32677c','#4e8b88','#8bb18b'];
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  let c=sky[Math.min(5,Math.floor(y/n*6))];
  if(y>n*.56){const ridge=Math.floor(n*.67+Math.sin(x*.42)*2+Math.sin(x*.17)*2);if(y>ridge)c=['#263d4e','#34545b','#54746a'][(x+y)%3]}
  r(g,c,x,y,1,1);
 }
 r(g,'#f3b77b',3,8,5,2);r(g,'#f3b77b',12,5,4,2);r(g,'#e9a66f',7,10,9,2);
 r(g,'#f6d3a0',n/2-2|0,13,4,3);
 for(let x=0;x<n;x+=4){const h=2+(x*7%5);r(g,'#17283c',x,n-h,3,h)}
}
const decor=seed=>(g,n)=>{const p=[['#2a5a8a','#ff9a3c','#f4e9ff'],['#8a2a4a','#ffcf6a','#1a1a2a'],['#2a6a5a','#ff6fb5','#e8d8b8'],['#4a2a8a','#5ff2e6','#ffcf6a']][seed%4],m=n/2|0;
 r(g,p[0],0,0,n,n);if(seed%3==0)for(let i=2;i<n;i+=5)r(g,p[1],i,0,2,n);
 else if(seed%3==1){disc(g,m,m,n/3|0,p[1]);disc(g,m,m,n/6|0,p[2])}else for(let y=0;y<n;y+=5)for(let x=(y/5%2)*5;x<n;x+=10)r(g,p[2],x,y,5,5)};
const X0=128,ROW=[35,67];
// Add more records here: {title,artist,uri,col,row,art} — decor:true entries are shelf dressing only.
export const VINYLS=[{id:'currents',title:'Currents',artist:'Tame Impala',uri:'spotify:album:79dL7FLiJFOO0EoehUHQBv',col:2,row:0,art:currents},
 {id:'so-far-so-good',title:'So Far So Good',artist:'The Chainsmokers',uri:'spotify:album:1CxCEPIZbaE28qUDW4wN0t',col:3,row:0,art:soFarSoGood},
 ...[[0,0],[1,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1]].map(([col,row],i)=>({decor:true,col,row,art:decor(i+1)}))]
 .map(v=>({...v,x:X0+v.col*24,y:ROW[v.row],hover:0}));
export const vRect=v=>({x:v.x-4,y:v.y-6,w:28,h:30});
export function drawVinyls(g){for(const v of VINYLS){const h=v.hover,dy=-Math.round(h*4);
 if(!v.spr){v.spr=document.createElement('canvas');v.spr.width=v.spr.height=20;v.art(v.spr.getContext('2d'),20)}
 if(h>.02){disc(g,v.x+10,v.y+6+dy-Math.round(h*6),8,'#111118');r(g,'#00000066',v.x+3,v.y+21,20,2+Math.round(h*2))}
 g.drawImage(v.spr,v.x,v.y+dy);
 if(h>.3){const c='#ff6fb5';r(g,c,v.x-1,v.y+dy-1,22,1);r(g,c,v.x-1,v.y+dy+20,22,1);r(g,c,v.x-1,v.y+dy,1,20);r(g,c,v.x+20,v.y+dy,1,20)}}}
export function renderCover(cv,v){const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
 if(v.image){const i=new Image();i.onload=()=>g.drawImage(i,0,0,cv.width,cv.height);i.src=v.image}else v.art(g,cv.width)}
export function renderDisc(cv){const g=cv.getContext('2d');for(let rad=31;rad>=11;rad--)disc(g,32,32,rad,rad%3?'#0e0e16':'#1c1c2a');
 disc(g,32,32,10,'#e0267a');disc(g,32,32,6,'#ff9a3c');disc(g,32,32,1,'#0f0a1e');r(g,'#ffffff22',14,12,8,2);r(g,'#ffffff22',42,50,8,2)}
