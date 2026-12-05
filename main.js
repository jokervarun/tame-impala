import {W,H,initRoom,drawBack,drawSky,drawFront,drawAmbient,setWeather,drawFishTank,feedFish} from './room.js';
import {createChar,updateChar,drawChar,drawCable} from './character.js';
import {VINYLS,drawVinyls,vRect} from './vinyl.js';
import * as sp from './spotify.js';
import {initUI,openAlbum,openIpod,anyOpen,closeAll,renderIpod,toast} from './interactions.js';
const cv=document.getElementById('room'),g=cv.getContext('2d');g.imageSmoothingEnabled=false;
const ch=createChar(),keys={};let mx=-1,my=-1;
const inR=(x,y,R,p=0)=>x>=R.x-p&&x<=R.x+R.w+p&&y>=R.y-p&&y<=R.y+R.h+p;
function fit(){let s=Math.min(innerWidth/W,innerHeight/H);if(s>=2)s=Math.floor(s*2)/2;cv.style.width=W*s+'px';cv.style.height=H*s+'px'}
function pos(e){const b=cv.getBoundingClientRect();mx=(e.clientX-b.left)*W/b.width;my=(e.clientY-b.top)*H/b.height}
cv.addEventListener('pointermove',pos);cv.addEventListener('pointerleave',()=>{mx=my=-1});
cv.addEventListener('pointerup',e=>{if(e.pointerType==='touch')mx=my=-1});
cv.addEventListener('pointerdown',e=>{pos(e);if(anyOpen())return;
 const v=VINYLS.find(v=>!v.decor&&inR(mx,my,vRect(v)));
 if(v){const b=cv.getBoundingClientRect(),k=b.width/W;openAlbum(v,{x:b.left+v.x*k,y:b.top+(v.y-4)*k,w:20*k,h:20*k})}
 else if(inR(mx,my,{x:ch.x-12,y:ch.y-36,w:16,h:16},5))openIpod()});
const map={arrowleft:'left',a:'left',arrowright:'right',d:'right',arrowup:'up',w:'up',arrowdown:'down',s:'down'};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();
 if(k==='escape')return closeAll();
 if(e.target.matches('input,button'))return;
 if(map[k]){keys[map[k]]=true;e.preventDefault()}
 else if(k===' '){e.preventDefault();sp.state.connected?sp.toggle():toast('Click the iPod to connect Spotify')}});
addEventListener('keyup',e=>{const k=map[e.key.toLowerCase()];if(k)keys[k]=false});
addEventListener('blur',()=>Object.keys(keys).forEach(k=>keys[k]=false));
let last=performance.now()/1000;
function frame(ms){const t=ms/1000,dt=Math.min(.05,t-last);last=t;
 const open=anyOpen(),playing=sp.state.playing;
 updateChar(ch,dt,open?{}:keys,playing);
 for(const v of VINYLS)if(!v.decor)v.hover+=(((!open&&inR(mx,my,vRect(v)))?1:0)-v.hover)*Math.min(1,dt*12);
 const hotI=!open&&inR(mx,my,{x:ch.x-12,y:ch.y-36,w:16,h:16},5);
 cv.style.cursor=hotI||VINYLS.some(v=>!v.decor&&v.hover>.5)?'pointer':'default';
 drawBack(g);drawSky(g,t);drawFront(g);drawFishTank(g,t);drawVinyls(g);drawChar(g,ch);drawCable(g,ch);drawAmbient(g,t);renderIpod(t);requestAnimationFrame(frame)}
document.querySelectorAll('[data-weather]').forEach(b=>b.addEventListener('click',()=>{setWeather(b.dataset.weather);document.querySelectorAll('[data-weather]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b)})}));
document.getElementById('feed-fish').addEventListener('click',()=>{feedFish();toast('YUMMY! THE FISH ARE EATING 🐟')});\ninitRoom();initUI();fit();addEventListener('resize',fit);sp.init();requestAnimationFrame(frame);

const intro=document.getElementById('intro'),enter=document.getElementById('intro-enter');
enter.focus();enter.addEventListener('click',()=>intro.classList.add('leaving'));
