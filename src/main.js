import './styles.css';
import '@fontsource/moul';import '@fontsource/moulpali';import '@fontsource/dangrek';
import '@fontsource/kantumruy-pro/400.css';import '@fontsource/kantumruy-pro/600.css';
import '@fontsource/cormorant-garamond/400.css';import '@fontsource/cormorant-garamond/400-italic.css';import '@fontsource/pinyon-script';
import {gsap} from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Lenis from 'lenis';
import {W,PR} from './data/wedding.js';import {T} from './i18n.js';import GAL from './data/gallery.json';
const ph=(n,w)=>`/photos/${n}-${w}.webp`;
let lang='km';
function setLang(l){lang=l;const t=T[l];document.documentElement.lang=l;
 document.querySelectorAll('[data-k]').forEach(e=>{const k=e.dataset.k;if(k==='head'&&e.tagName==='H1'){e.innerHTML=t.head+'<small>The Wedding Invitation</small>'}else e.textContent=t[k]});
 ['dw','dd','dm','dy'].forEach(k=>document.getElementById(k).textContent=t[k]);
 document.getElementById('tap').textContent=t.tap;
 document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===l))}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));

/* ---- name logo ---- */
const logoHTML=`<i class="g foil" style="padding:.3em .2em .2em">${W.groomKm}</i>
<svg class="fl" viewBox="0 0 100 44"><path class="fp" d="M2 6C20 6 26 38 46 30S60 6 72 16 86 38 98 38" fill="none" stroke="url(#g-foil)" stroke-width="1.3" stroke-linecap="round"/></svg>
<svg class="ht"><use href="#hrt"/></svg><svg class="bf"><use href="#bfly"/></svg>
<i class="b foil" style="padding:.3em .2em .2em">${W.brideKm}</i>`;
document.querySelectorAll('.logo').forEach(l=>l.innerHTML=logoHTML);
function logoIn(root,delay=0){const g=root.querySelector('.g'),b=root.querySelector('.b'),p=root.querySelector('.fp'),h=root.querySelector('.ht'),f=root.querySelector('.bf');
 const len=p.getTotalLength();gsap.set(p,{strokeDasharray:len,strokeDashoffset:len});
 gsap.set([g,b],{clipPath:'inset(-40% 110% -40% -10%)'});gsap.set(h,{scale:0,transformOrigin:'50% 50%'});gsap.set(f,{x:60,y:-30,opacity:0,rotate:25});
 const tl=gsap.timeline({delay});
 tl.to(g,{clipPath:'inset(-40% -10% -40% -10%)',duration:1.1,ease:'power3.out',onComplete:()=>g.style.clipPath=''})
  .to(p,{strokeDashoffset:0,duration:1.1,ease:'power2.inOut'},.5)
  .to(b,{clipPath:'inset(-40% -10% -40% -10%)',duration:1.1,ease:'power3.out',onComplete:()=>b.style.clipPath=''},.7)
  .to(h,{scale:1,duration:.7,ease:'back.out(3)'},1.5)
  .to(f,{x:0,y:0,opacity:1,rotate:0,duration:1.1,ease:'power2.out'},1.5);return tl}

/* ---- scalloped flap shape ---- */
function flapPath(){const n=7,amp=4.2,pts=['0% 0%','100% 0%'];
 const edge=(A,B,nx,ny)=>{for(let i=0;i<=n*8;i++){const t=i/(n*8),x=A[0]+(B[0]-A[0])*t,y=A[1]+(B[1]-A[1])*t,s=Math.abs(Math.sin(t*n*Math.PI))*amp;pts.push((x+nx*s).toFixed(2)+'% '+(y+ny*s).toFixed(2)+'%')}};
 edge([95,0],[50,95],.894,.447);edge([50,95],[5,0],-.894,.447);return 'polygon('+pts.join(',')+')'}
document.getElementById('stage').style.setProperty('--fp',flapPath());
(function(){const n=7,amp=4.2,pts=[];const edge=(A,B,nx,ny)=>{for(let i=0;i<=n*8;i++){const t=i/(n*8),x=A[0]+(B[0]-A[0])*t,y=A[1]+(B[1]-A[1])*t,s=Math.abs(Math.sin(t*n*Math.PI))*amp;pts.push([x+nx*s,y+ny*s])}};
 edge([95,0],[50,95],.894,.447);edge([50,95],[5,0],-.894,.447);
 const d=pts.map((p,i)=>(i?'L':'M')+(50+(p[0]-50)*.93).toFixed(2)+' '+(p[1]*.9+2).toFixed(2)).join('');
 document.querySelector('.flap .f').insertAdjacentHTML('beforeend','<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"><path d="'+d+'" fill="none" stroke="url(#g-foil)" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>')})();

document.getElementById('seal').insertAdjacentHTML('beforeend','<svg viewBox="0 0 140 140"><use href="#k-seal" width="140" height="140"/></svg>');
setLang('km');logoIn(document.getElementById('topLogo'),99);

/* ---- idle float / tilt ---- */
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,K=reduce?.35:1;
const stage=document.getElementById('stage');
const float=gsap.to(stage,{y:-8,rotateX:3,rotateY:-3,duration:2.6,ease:'sine.inOut',yoyo:true,repeat:-1});
addEventListener('pointermove',e=>{if(opened)return;gsap.to(stage,{x:(e.clientX/innerWidth-.5)*10,duration:.8,overwrite:'auto'})});

/* ---- opening (~5.5s) ---- */
let opened=false;
/* ---- music: YouTube IFrame API (starts on the seal tap) ---- */
let yt=null,ytReady=false,want=false,musicOn=false;
const VID=W.music.youtubeId;
function setMus(on){musicOn=on;$('#mus').classList.toggle('off',!on)}
const mp3=W.music.mp3 ? new Audio(W.music.mp3) : null;
if(mp3){
 mp3.loop=true;mp3.volume=.7;mp3.onplay=()=>setMus(true);mp3.onpause=()=>setMus(false);
 mp3.onerror=()=>{setMus(false);console.error('Wedding music could not be loaded:',mp3.error)};
}else{
 window.onYouTubeIframeAPIReady=()=>{try{yt=new YT.Player('ytp',{width:200,height:200,videoId:VID,playerVars:{playsinline:1,controls:0,loop:1,playlist:VID,rel:0},events:{
  onReady:()=>{ytReady=true;if(want)musicStart()},
  onStateChange:e=>{setMus(e.data===1)},
  onError:()=>{setMus(false);console.error('YouTube wedding music failed to play')}
 }})}catch(e){console.error('YouTube player could not be initialized:',e)}};
 try{const sc=document.createElement('script');sc.src='https://www.youtube.com/iframe_api';sc.onerror=()=>console.error('YouTube player API could not be loaded');document.head.appendChild(sc)}catch(e){console.error('YouTube player API could not be loaded:',e)}
}
function playMp3(){mp3.play().catch(e=>{setMus(false);console.error('Wedding music playback was blocked:',e)})}
function musicStart(){want=true;if(mp3){playMp3();return}if(ytReady){try{yt.unMute();yt.setVolume(70);yt.playVideo();setTimeout(()=>{if(ytReady&&want&&yt.getPlayerState()!==1)yt.playVideo()},700)}catch(e){console.error('YouTube wedding music failed to start:',e)}}}
document.getElementById('mus').onclick=()=>{if(mp3){if(!mp3.paused){mp3.pause()}else{playMp3()}return}if(!ytReady)return;try{if(musicOn){yt.pauseVideo();setMus(false)}else{yt.unMute();yt.setVolume(70);yt.playVideo()}}catch(e){console.error('YouTube wedding music toggle failed:',e)}};

const $=s=>document.querySelector(s);
function open(){if(opened)return;opened=true;musicStart();float.kill();$('.hint').style.display='none';gsap.to('#tap',{opacity:0,duration:.4});
 const flap=$('#flap'),card=$('#card'),parts=['.back','#pocket','#fsh','#flap'];
 gsap.to(stage,{x:0,y:0,rotateX:0,rotateY:0,duration:.6,overwrite:true});
 const tl=gsap.timeline({onComplete:showCover});
 // seal pressed, lifted, set aside
 tl.to('#seal',{scale:.88,duration:.65,ease:'power2.out'})
   .to('#seal',{scale:.95,y:-4,rotate:-2,duration:.45,ease:'power1.inOut'})
   .to('#seal',{scale:1.16,y:-28,rotate:-7,filter:'drop-shadow(0 24px 16px #000a)',duration:.95,ease:'power2.out'})
   .to('#seal',{x:'62vw',y:'-14vh',rotate:24,scale:.9,opacity:0,duration:1.05,ease:'power2.in'})
 // flap folds back
   .to(flap,{rotateX:-180,duration:1.85,ease:'power2.inOut',
      onUpdate(){const a=Math.abs(gsap.getProperty(flap,'rotateX'));flap.style.transform=`translateZ(${a>90?1:6}px) rotateX(-${a}deg)`}},'-=.2')
   .to('#fsh',{opacity:0,duration:0.1},'<')
 // card drawn out, envelope sinks a little
   //.to(card,{y:'-58%',rotate:2.5,duration:1.7,ease:'power2.inOut'},'-=.2')
   //.to(parts,{y:'7%',duration:1.7,ease:'power2.inOut'},'<')
 // envelope dropped out of frame
   .to(parts,{y:'150vh',rotate:0,duration:.8,ease:'power2.in'},'+=.1')
 // card to camera
   .add(()=>{const r=card.getBoundingClientRect(),dx=innerWidth/2-(r.left+r.width/2),dy=innerHeight/2-(r.top+r.height/2);
      gsap.to(card,{x:'+='+dx,y:'+='+dy,rotate:0,scale:Math.min(innerWidth*.9/r.width,2.2),duration:.9,ease:'power3.inOut'})},'-=.15')
   .to('#fade',{opacity:1,duration:.55,ease:'power1.in'},'+=.55')
 tl.timeScale(1/K);return tl}
function showCover(){const c=$('#cover');initRest();c.style.visibility='visible';$('#env').style.display='none';$('#top').style.display='flex';$('#mus').style.display='flex';
 gsap.from('.cv>*,.cv .l1>*,.cv .l2>*',{opacity:0,y:14,duration:.1,stagger:.02,ease:'power2.out',delay:.2});
 gsap.from('.corner',{opacity:0,scale:.8,duration:1.4,ease:'power2.out'});
 gsap.to('#fade',{opacity:0,duration:1.1,ease:'power1.out'});
 logoIn(document.getElementById('coverLogo'),.4);logoIn(document.getElementById('topLogo'),1.2);
 gsap.fromTo('#cover .ph',{scale:1.12},{scale:1,duration:3,ease:'power2.out'})}
function initMore(){
 const g=document.getElementById('gal');const mp=document.querySelector('.map');mp.src=`https://maps.google.com/maps?q=${W.venue.lat},${W.venue.lng}&output=embed`;document.querySelector('[data-k=vmap]').href=`https://www.google.com/maps?q=${W.venue.lat},${W.venue.lng}`;
 GAL.forEach((p,i)=>{const im=new Image();im.src=ph(p.name,640);im.srcset=`${ph(p.name,640)} 640w, ${ph(p.name,1280)} 1280w`;im.sizes='(min-width:760px) 270px, 47vw';im.width=p.w;im.height=p.h;im.decoding='async';im.alt='';im.loading='lazy';im.onclick=()=>openV(i);g.appendChild(im)});
 document.getElementById('trk').innerHTML=W.story.map((nm,n)=>`<figure><img src="${ph(nm,640)}" srcset="${ph(nm,640)} 640w, ${ph(nm,1280)} 1280w" sizes="(min-width:760px) 340px, 74vw" alt=""><figcaption data-k="c${n+1}"></figcaption></figure>`).join('');
 document.getElementById('qr').src=W.qr;document.getElementById('qrs').href=W.qr;
 const V=document.getElementById('vw'),VT=document.getElementById('vt');let built=false;
 function openV(i){if(!built){VT.innerHTML=GAL.map(p=>`<div><img src="${ph(p.name,2000)}" alt="" loading="lazy"></div>`).join('');built=true}V.classList.add('on');document.documentElement.style.overflow='hidden';VT.style.scrollBehavior='auto';VT.scrollLeft=i*VT.clientWidth;VT.style.scrollBehavior=''}
 const cl=()=>{V.classList.remove('on');document.documentElement.style.overflow=''};
 document.getElementById('vx').onclick=cl;addEventListener('keydown',e=>{if(e.key==='Escape')cl()});
 document.getElementById('vp').onclick=()=>VT.scrollBy({left:-VT.clientWidth,behavior:'smooth'});document.getElementById('vn').onclick=()=>VT.scrollBy({left:VT.clientWidth,behavior:'smooth'});
 // love story pin
 if(typeof ScrollTrigger==='undefined'||reduce){document.getElementById('ls').style.overflowX='auto';return}
 gsap.registerPlugin(ScrollTrigger);const tr=document.getElementById('trk'),d=()=>Math.max(0,tr.scrollWidth-innerWidth);
 gsap.to(tr,{x:()=>-d(),ease:'none',scrollTrigger:{trigger:'#ls',start:'top top',end:()=>'+='+d(),pin:true,scrub:.6,invalidateOnRefresh:true}});
 gsap.to('#dusk',{opacity:1,ease:'none',scrollTrigger:{trigger:'#ls',start:'top top',end:()=>'+='+d(),scrub:true}});
 if(matchMedia('(pointer:fine)').matches){const ln=new Lenis({lerp:.09});ln.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>ln.raf(t*1000));gsap.ticker.lagSmoothing(0)}
}

document.getElementById('prog').innerHTML=PR.map(([d,a])=>`<div class="dy">${d}</div>`+a.map(([t,x])=>`<div class="it"><svg class="lt"><use href="#lotus"/></svg><div class="tm">ម៉ោង ${t}</div><p>${x}</p></div>`).join('')).join('');
const kd=n=>String(n).replace(/\d/g,d=>'០១២៣៤៥៦៧៨៩'[d]);
const CDL={km:['ថ្ងៃ','ម៉ោង','នាទី','វិនាទី'],en:['days','hours','min','sec']};
function tick(){let s=Math.max(0,(new Date(W.countdownTo)-Date.now())/1000|0);const v=[s/86400|0,s/3600%24|0,s/60%60|0,s%60];
 document.getElementById('cd').innerHTML=v.map((n,i)=>`<div><b>${lang==='km'?kd(n):n}</b><span>${CDL[lang][i]}</span></div>`).join('')}
tick();setInterval(tick,1000);
const ic=(p)=>`<svg viewBox="0 0 24 24"><path d="${p}"/></svg>`;
const SH=[['Telegram','ផ្ញើតាម Telegram','Send via Telegram',()=>'https://t.me/share/url?url='+encodeURIComponent(location.href),'M21.5 3.5 2.8 10.8c-.8.3-.8 1.4 0 1.7l4.6 1.5 1.8 5.6c.2.6 1 .8 1.4.3l2.6-2.5 4.8 3.5c.6.4 1.3.1 1.5-.6l3-15.6c.2-.8-.5-1.4-1-1.2zM8.6 13.3l9.6-6-7.2 7.4-.3 3z'],
['Messenger','ផ្ញើតាម Messenger','Send via Messenger',()=>'https://www.facebook.com/dialog/send?link='+encodeURIComponent(location.href)+'&redirect_uri='+encodeURIComponent(location.href),'M12 2C6.5 2 2 6.2 2 11.5c0 2.9 1.4 5.5 3.6 7.2V22l3.3-1.8c1 .3 2 .4 3.1.4 5.5 0 10-4.2 10-9.5S17.500 2 12 2zm1 12.800-2.500-2.700-4.800 2.700 5.300-5.600 2.600 2.700 4.700-2.700z'],
['Facebook','ផ្ញើតាម Facebook','Share on Facebook',()=>'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(location.href),'M14 8.500V6.800c0-.8.2-1.300 1.400-1.300H17V2.200C16.700 2.100 15.800 2 14.700 2 12.300 2 10.700 3.500 10.700 6.100v2.400H8v3.600h2.700V22H14v-9.900h2.700l.4-3.600z'],
['Copy','ចម្លងតំណភ្ជាប់','Copy link',null,'M16 1H4a2 2 0 0 0-2 2v14h2V3h12zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11z']];
const sh=document.getElementById('share');SH.forEach(([n,k,e,u,p])=>{const a=document.createElement(u?'a':'button');a.className='btn';a.dataset.n=n;a.innerHTML=ic(p)+'<span></span>';if(u){a.target='_blank';a.rel='noopener';a.onclick=()=>{a.href=u()}}else a.onclick=()=>{try{navigator.clipboard.writeText(location.href);a.lastChild.textContent=lang==='km'?'បានចម្លង':'Copied'}catch(_){}};sh.appendChild(a)});
const shL=()=>sh.querySelectorAll('.btn').forEach((a,i)=>{if(!a.textContent.match(/បានចម្លង|Copied/))a.lastChild.textContent=SH[i][lang==='km'?1:2]});
const _sl=setLang;setLang=function(l){_sl(l);shL();tick()};
document.getElementById('ics').onclick=()=>{const t=['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT','DTSTART:'+W.ics.start,'DTEND:'+W.ics.end,'SUMMARY:'+T[lang].head,'LOCATION:'+T[lang].venue.replace(/,/g,'\\,'),'END:VEVENT','END:VCALENDAR'].join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='wedding.ics';a.click()};
function initRest(){document.documentElement.classList.add('on');document.getElementById('rest').style.display='block';initMore();setLang(lang);
 document.getElementById('tyLogo').innerHTML=logoHTML;
 if(typeof ScrollTrigger==='undefined'||reduce){document.querySelectorAll('.it,.fm').forEach(e=>e.classList.add('lit'));gsap.set('#thr,.fm',{scaleY:1,opacity:1});return}
 gsap.registerPlugin(ScrollTrigger);
 gsap.to('#thr',{scaleY:1,ease:'none',scrollTrigger:{trigger:'.th',start:'top 70%',end:'bottom 70%',scrub:.6}});
 document.querySelectorAll('.it').forEach(e=>ScrollTrigger.create({trigger:e,start:'top 72%',onEnter:()=>e.classList.add('lit')}));
 gsap.to('.fm',{opacity:1,scale:1,duration:.8,stagger:.45,ease:'back.out(2)',scrollTrigger:{trigger:'#ty',start:'top 55%'},onComplete:()=>document.querySelectorAll('.fm').forEach(f=>f.classList.add('lit'))});
 gsap.from('.arch',{scale:.9,opacity:0,duration:1.4,ease:'power3.out',scrollTrigger:{trigger:'.arch',start:'top 85%'}});
 logoIn(document.getElementById('tyLogo'),0.2);document.querySelector('.scroll').onclick=()=>document.getElementById('rest').scrollIntoView({behavior:'smooth'})}
$('#seal').onclick=open;$('#seal').style.touchAction='manipulation';
if(location.hash==='#cover'){opened=true;showCover();}
