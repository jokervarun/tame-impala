import * as sp from './spotify.js';
import {renderCover,renderDisc} from './vinyl.js';
const $=id=>document.getElementById(id);let cur=null,embedUri='spotify:album:79dL7FLiJFOO0EoehUHQBv',artUrl='',artImg=null,dt;
export const anyOpen=()=>!!document.querySelector('.overlay:not(.hidden)');
export const closeAll=()=>document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'));
export function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),4200)}
export const openIpod=()=>$('ipod').classList.remove('hidden');
export function openAlbum(v,from){cur=v;$('album-title').textContent=v.title;$('album-artist').textContent=v.artist;renderCover($('cover'),v);renderDisc($('disc'));
 const tracks=$('album-tracks');tracks.textContent=sp.state.connected?'Loading album tracks…':'Connect Spotify on the iPod to load and play all 13 songs.';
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
function tab(n){$('q').classList.toggle('hidden',n!=='search');$('list').classList.toggle('hidden',n==='embed');$('embed').classList.toggle('hidden',n!=='embed');
 const L=$('list');L.replaceChildren();
 if(n==='embed'){const p=embedUri.split(':');$('embed').src=`https://open.spotify.com/embed/${p[1]}/${p[2]}?theme=0`;return}
 if(!sp.state.connected){L.textContent='Connect Spotify to browse your library.';return}
 if(n==='pl')sp.playlists().then(r=>L.replaceChildren(...r.items.filter(Boolean).map(p=>row(p.name,p.tracks?.total?p.tracks.total+' tracks':'',p.images?.[0]?.url,()=>playUri(p.uri))))).catch(e=>toast(e.message))}
async function doSearch(){const q=$('q').value.trim();if(!q||!sp.state.connected)return;
 try{const r=await sp.search(q),it=k=>(r[k]?.items||[]).filter(Boolean);
  $('list').replaceChildren(...it('tracks').map(t=>row(t.name,t.artists[0]?.name,t.album.images[2]?.url,()=>playUri(t.uri))),
   ...it('albums').map(a=>row(a.name,'Album · '+a.artists[0]?.name,a.images[2]?.url,()=>playUri(a.uri))),
   ...it('artists').map(a=>row(a.name,'Artist',a.images?.[2]?.url,()=>playUri(a.uri))))}catch(e){toast(e.message)}}
function sync(){document.body.classList.toggle('playing',sp.state.playing);$('btn-play').textContent=sp.state.playing?'PAUSE':'PLAY';
 $('btn-conn').textContent=sp.state.connected?'DISCONNECT':'CONNECT SPOTIFY'}
export function initUI(){
 document.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeAll);
 document.querySelectorAll('.overlay').forEach(o=>o.addEventListener('pointerdown',e=>{if(e.target===o)closeAll()}));
 $('album-play').onclick=()=>playUri(cur.uri);
 const need=f=>()=>sp.state.connected?f():toast('Connect Spotify first');
 $('btn-play').onclick=need(()=>sp.toggle());$('btn-next').onclick=need(()=>sp.next());$('btn-prev').onclick=need(()=>sp.prev());
 $('btn-conn').onclick=()=>sp.state.connected?sp.disconnect():sp.isConfigured()?sp.login():toast('Set your Client ID in js/spotify.js (see SETUP.md)');
 $('volume').value=sp.state.volume;$('volume-value').textContent=sp.state.volume+'%';
 $('volume').oninput=()=>{$('volume-value').textContent=$('volume').value+'%';sp.setVolume($('volume').value).catch(e=>toast(e.message))};
 $('btn-lib').onclick=()=>{$('browse').classList.toggle('hidden');if(!$('browse').classList.contains('hidden'))tab('pl')};
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
 $('q').oninput=()=>{clearTimeout(dt);dt=setTimeout(doSearch,350)};
 sp.bus.addEventListener('state',sync);sp.bus.addEventListener('auth',sync);sp.bus.addEventListener('error',e=>toast(e.detail));sync()}
export function renderIpod(t){const o=$('ipod');if(o.classList.contains('hidden'))return;const cv=$('ipod-screen'),g=cv.getContext('2d'),s=sp.state,tr=s.track;
 g.fillStyle='#b8e0a8';g.fillRect(0,0,96,72);g.fillStyle='#1a2a1a';g.font='8px monospace';g.textBaseline='top';
 if(!s.connected||!tr){g.fillText('LITTLE',30,14);g.fillText('LISTENING ROOM',10,26);g.fillText(s.connected?'Pick a record':'Connect Spotify',s.connected?20:12,46);return}
 if(tr.art!==artUrl){artUrl=tr.art;artImg=new Image();artImg.src=artUrl||''}
 if(artImg?.complete&&artImg.naturalWidth)g.drawImage(artImg,4,4,32,32);else g.fillRect(4,4,32,32);
 g.fillText(s.playing?'> PLAYING':'|| PAUSED',40,6);
 const line=(txt,y)=>{g.save();g.beginPath();g.rect(40,y,54,9);g.clip();const w=g.measureText(txt).width;
  if(w<=54)g.fillText(txt,40,y);else{const off=(t*14)%(w+16);g.fillText(txt,40-off,y);g.fillText(txt,40-off+w+16,y)}g.restore()};
 line(tr.name,18);line(tr.artist,28);line(tr.album,38);
 const p=s.dur?Math.min(1,(s.pos+(s.playing?performance.now()-s.stamp:0))/s.dur):0;g.fillRect(4,56,88,6);g.fillStyle='#b8e0a8';g.fillRect(5,57,86,4);g.fillStyle='#1a2a1a';g.fillRect(5,57,Math.round(86*p),4)}
