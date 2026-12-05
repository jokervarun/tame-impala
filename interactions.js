import * as sp from './spotify.js';
import {renderCover,renderDisc} from './vinyl.js';
const $=id=>document.getElementById(id);let cur=null,embedUri='spotify:album:79dL7FLiJFOO0EoehUHQBv',artUrl='',artImg=null,dt;
export const anyOpen=()=>!!document.querySelector('.overlay:not(.hidden)');
export const closeAll=()=>document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'));
export function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),4200)}
export const openIpod=()=>$('ipod').classList.remove('hidden');
export function openAlbum(v,from){cur=v;$('album-title').textContent=v.title;$('album-artist').textContent=v.artist;renderCover($('cover'),v);renderDisc($('disc'));
 const tracks=$('album-tracks');tracks.textContent=sp.state.connected?'Loading album tracks…':'Connect Spotify on the iPod to load and play the tracklist.';
 if(sp.state.connected)sp.albumTracks(v.uri).then(items=>{
  if(cur!==v)return;
  tracks.replaceChildren(...items.map((t,i)=>row((i+1)+'. '+t.name,Math.floor(t.duration_ms/60000)+':'+String(Math.floor(t.duration_ms/1000)%60).padStart(2,'0'),null,()=>playUri(t.uri))));
 }).catch(e=>{tracks.textContent='Could not load tracks: '+e.message});
 $('album').classList.remove('hidden');const st=document.querySelector('.album-stage'),b=st.getBoundingClientRect();
 st.style.transition='none';st.style.transform=`translate(${from.x+from.w/2-b.x-b.width/2}px,${from.y+from.h/2-b.y-b.height/2}px) scale(${from.w/b.width})`;
 void st.offsetWidth;st.style.transition='';st.style.transform=''}
async function playUri(uri){if(!sp.state.connected){toast('Connect Spotify on the iPod first');openIpod();return}
 embedUri=uri;try{await sp.play(uri)}catch(e){toast(e.message)}}
const row=(title,sub,img,fn)=>{const b=document.createElement('button');b.className='row';if(img){const i=new Image();i.src=img;i.alt='';b.append(i)}
 const s=document.createElement('span');s.textContent=title+(sub?' · '+sub:'');b.append(s);b.onclick=fn;return b};
function tab(n){document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===n));$('q').classList.toggle('hidden',n!=='search');$('list').classList.toggle('hidden',n==='embed');$('embed').classList.toggle('hidden',n!=='embed');
 const L=$('list');L.replaceChildren();
 if(n==='embed'){const p=embedUri.split(':');$('embed').src=`https://open.spotify.com/embed/${p[1]}/${p[2]}?theme=0`;return}
 if(!sp.state.connected){L.textContent='Connect Spotify to browse your library.';return}
 if(n==='pl')sp.playlists().then(r=>L.replaceChildren(...r.items.filter(Boolean).map(p=>row(p.name,p.tracks?.total?p.tracks.total+' tracks':'',p.images?.[0]?.url,()=>playUri(p.uri))))).catch(e=>toast(e.message))}
async function doSearch(){const q=$('q').value.trim();if(!q||!sp.state.connected)return;
 try{const r=await sp.search(q),it=k=>(r[k]?.items||[]).filter(Boolean);
  $('list').replaceChildren(...it('tracks').map(t=>row(t.name,t.artists[0]?.name,t.album.images[2]?.url,()=>playUri(t.uri))),
   ...it('albums').map(a=>row(a.name,'Album · '+a.artists[0]?.name,a.images[2]?.url,()=>playUri(a.uri))),
   ...it('artists').map(a=>row(a.name,'Artist',a.images?.[2]?.url,()=>playUri(a.uri))))}catch(e){toast(e.message)}}
function sync(){const tr=sp.state.track;$('np').classList.toggle('hidden',!tr);if(tr)$('np-text').textContent=tr.name+' · '+tr.artist;document.body.classList.toggle('playing',sp.state.playing);$('btn-play').textContent=sp.state.playing?'PAUSE':'PLAY';
 $('btn-conn').textContent=sp.state.connected?'DISCONNECT':'CONNECT SPOTIFY'}
export function initUI(){
 $('np').onclick=openIpod;
 document.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeAll);
 document.querySelectorAll('.overlay').forEach(o=>o.addEventListener('pointerdown',e=>{if(e.target===o)closeAll()}));
 $('album-play').onclick=()=>cur&&playUri(cur.uri);
 const need=f=>()=>sp.state.connected?f():toast('Connect Spotify first');
 $('btn-play').onclick=need(()=>sp.toggle());$('btn-next').onclick=need(()=>sp.next());$('btn-prev').onclick=need(()=>sp.prev());
 $('btn-conn').onclick=()=>sp.state.connected?sp.disconnect():sp.isConfigured()?sp.login():toast('Set your Client ID in spotify.js (see SETUP.md)');
 $('volume').value=sp.state.volume;$('volume-value').textContent=sp.state.volume+'%';
 $('volume').oninput=()=>{$('volume-value').textContent=$('volume').value+'%';sp.setVolume($('volume').value).catch(e=>toast(e.message))};
 $('btn-lib').onclick=()=>{$('browse').classList.toggle('hidden');if(!$('browse').classList.contains('hidden'))tab('pl')};
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
 $('q').oninput=()=>{clearTimeout(dt);dt=setTimeout(doSearch,350)};
 sp.bus.addEventListener('state',sync);sp.bus.addEventListener('auth',sync);sp.bus.addEventListener('error',e=>toast(e.detail));sync()}
export function renderIpod(t){const o=$('ipod');if(o.classList.contains('hidden'))return;
 const cv=$('ipod-screen'),g=cv.getContext('2d'),s=sp.state,tr=s.track,W=cv.width,INK='#1a2a1a',BG='#b8e0a8',F=n=>n+'px VT323,"Courier New",monospace',fit=(txt,f,max)=>{while(f>12){g.font=F(f);if(g.measureText(txt).width<=max)break;f--}return f};
 g.fillStyle=BG;g.fillRect(0,0,W,cv.height);g.fillStyle=INK;g.textBaseline='top';g.textAlign='left';
 g.font=F(20);g.fillText(s.connected?(s.playing?'Playing':'Paused'):'iPod',s.connected?26:8,3);
 if(s.connected){g.beginPath();if(s.playing){g.moveTo(8,5);g.lineTo(8,17);g.lineTo(18,11)}else{g.rect(8,5,4,12);g.rect(14,5,4,12)}g.fill()}
 g.fillRect(W-38,5,26,13);g.fillStyle=BG;g.fillRect(W-36,7,22,9);g.fillStyle=INK;g.fillRect(W-35,8,16,7);g.fillRect(W-10,9,3,5);g.fillRect(0,24,W,2);
 if(!s.connected||!tr){const msg=s.connected?'Pick a record to start':'Connect Spotify to start';g.textAlign='center';
  g.font=F(fit('LITTLE LISTENING',30,W-20));g.fillText('LITTLE LISTENING',W/2,52);g.fillText('ROOM',W/2,82);
  g.font=F(fit(msg,20,W-20));g.fillText(msg,W/2,130);return}
 if(tr.art!==artUrl){artUrl=tr.art;artImg=new Image();artImg.src=artUrl||''}
 if(artImg?.complete&&artImg.naturalWidth)g.drawImage(artImg,10,36,76,76);
 else{g.fillRect(10,36,76,76);g.fillStyle=BG;g.fillRect(14,40,68,68);g.fillStyle=INK;g.fillRect(38,58,20,20)}
 g.fillStyle=INK;
 const line=(txt,y,f)=>{g.font=F(f);const w=g.measureText(txt).width,x0=98,cw=W-x0-8;g.save();g.beginPath();g.rect(x0,y,cw,f+4);g.clip();
  if(w<=cw)g.fillText(txt,x0,y);else{const off=(t*30)%(w+30);g.fillText(txt,x0-off,y);g.fillText(txt,x0-off+w+30,y)}g.restore()};
 line(tr.name,34,26);line(tr.artist,64,22);line(tr.album,90,20);
 const dur=s.dur||0,pos=Math.min(dur,(s.pos||0)+(s.playing?performance.now()-s.stamp:0)),p=dur?pos/dur:0,fmt=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
 g.fillRect(10,128,W-20,10);g.fillStyle=BG;g.fillRect(12,130,W-24,6);g.fillStyle=INK;g.fillRect(12,130,Math.round((W-24)*p),6);
 g.font=F(20);g.fillText(fmt(pos),10,148);g.textAlign='right';g.fillText('-'+fmt(Math.max(0,dur-pos)),W-10,148);g.textAlign='left'}
