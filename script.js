var VIDEO_BASE="https://media.oufanzhang.com/";
function videoURL(p){return /^https?:\/\//.test(p)?p:VIDEO_BASE+p.replace(/^assets\/video\//,"")}
(function(){
  var bar=document.querySelector(".bar");
  new IntersectionObserver(function(e){bar.classList.toggle("on",!e[0].isIntersecting)}).observe(document.querySelector(".top"));
})();
(function(){var lb=document.getElementById('lb'),win=lb.querySelector('.lb-win'),vid=lb.querySelector('video'),x=lb.querySelector('.lb-x'),from=null,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function flip(r,show,cb){win.getAnimations().forEach(function(a){a.cancel()});if(!show){var o=win.animate([{transform:'none',opacity:1},{transform:'scale(.94)',opacity:0}],{duration:reduce?1:300,easing:'ease-out',fill:'both'});o.onfinish=cb;return}var t=win.getBoundingClientRect(),a={transform:'translate('+(r.left+r.width/2-t.left-t.width/2)+'px,'+(r.top+r.height/2-t.top-t.height/2)+'px) scale('+r.width/t.width+','+r.height/t.height+')',opacity:.3},b={transform:'none',opacity:1},an=win.animate(show?[a,b]:[b,a],{duration:reduce?1:450,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'});an.onfinish=cb}
function openLb(c){from=c;var g=c.dataset.gallery,A=lb.querySelector('.c-link'),u=c.dataset.link;A.hidden=!u;if(u)A.href=u;lb.querySelector('.lb-ctl').classList.toggle('has-link',!!u);lb.classList.toggle('gal',!!g);if(g)lb.dispatchEvent(new CustomEvent('galopen',{detail:c}));else{vid.src=videoURL(c.dataset.video);lb.dispatchEvent(new CustomEvent('lbopen',{detail:c}))}vid.style.opacity=0;win.setAttribute('aria-label',c.dataset.title);lb.hidden=false;document.documentElement.style.overflow='hidden';lb.classList.add('on');flip(c.getBoundingClientRect(),true,function(){if(!g){vid.style.opacity=1;vid.play().catch(function(){})}x.focus()})}
function closeLb(){if(lb.hidden||!lb.classList.contains('on'))return;if(document.fullscreenElement)document.exitFullscreen();vid.pause();vid.style.opacity=0;lb.classList.remove('on');flip(from.getBoundingClientRect(),false,function(){lb.hidden=true;lb.classList.remove('gal','vid');vid.removeAttribute('src');vid.load();document.documentElement.style.overflow='';from.focus()})}
document.querySelectorAll('.card[data-video]').forEach(function(c){c.insertAdjacentHTML('beforeend','<i class="play" aria-hidden="true"></i>');c.addEventListener('click',function(e){e.preventDefault();openLb(c)})});
document.querySelectorAll('.card[data-gallery]').forEach(function(c){c.addEventListener('click',function(e){e.preventDefault();openLb(c)})});
x.addEventListener('click',closeLb);lb.querySelector('.lb-bg').addEventListener('click',closeLb);
addEventListener('keydown',function(e){if(e.key==='Escape')closeLb()})})();
(function(){var mq=matchMedia('(hover:hover)');
document.querySelectorAll('.row.live').forEach(function(row){var cur=null,pend=null,t=null;
function set(el){if(el===cur)return;if(cur)cur.classList.remove('open');cur=el;row.classList.toggle('has-open',!!el);if(el)el.classList.add('open')}
row.addEventListener('pointermove',function(e){if(!mq.matches||e.pointerType==='touch')return;var el=e.target.closest('.row>*');if(!el||el.parentNode!==row||!el.classList.contains('card'))return;
if(el===cur){clearTimeout(t);pend=null;return}
if(el===pend)return;pend=el;clearTimeout(t);t=setTimeout(function(){set(pend);pend=null},cur?140:60)});
row.addEventListener('pointerenter',function(){clearTimeout(t)});
row.addEventListener('pointerleave',function(){clearTimeout(t);pend=null;t=setTimeout(function(){set(null)},200)})})})();
(function(){var lb=document.getElementById('lb'),vid=lb.querySelector('video'),seek=lb.querySelector('.c-seek'),rng=seek.querySelector('input'),tm=lb.querySelector('.c-time'),pl=lb.querySelector('.c-play'),jp=lb.querySelector('.c-jump'),mu=lb.querySelector('.c-mute'),vo=lb.querySelector('.c-vol'),clip=[];
function svg(d){return '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="'+d+'"/></svg>'}
var I={play:svg('M8 5v14l11-7z'),pause:svg('M6 5h4v14H6zM14 5h4v14h-4z'),vol:svg('M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z'),mute:svg('M3 9v6h4l5 4V5L7 9H3zm13.3.7 1.4-1.4 2.3 2.3 2.3-2.3 1.4 1.4-2.3 2.3 2.3 2.3-1.4 1.4-2.3-2.3-2.3 2.3-1.4-1.4 2.3-2.3z')};
pl.innerHTML=I.play;mu.innerHTML=I.vol;
function f(s){s=Math.floor(s||0);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function mark(){seek.querySelectorAll('.c-clip').forEach(function(n){n.remove()});var d=vid.duration;if(!d)return;clip.forEach(function(r,i){var n=document.createElement('i');n.className='c-clip';n.style.left=r[0]/d*100+'%';n.style.width=(r[1]-r[0])/d*100+'%';n.title=f(r[0])+' - '+f(r[1]);if(clip.length>1)n.dataset.n=i+1;seek.insertBefore(n,seek.firstChild)})}
function nxt(){var t=vid.currentTime||0;for(var i=0;i<clip.length;i++)if(clip[i][0]>t+1)return i;return 0}
function lab(){if(!clip.length)return;var n=clip.length>1?' '+(nxt()+1)+'/'+clip.length:'';jp.textContent=(cm&&cm.matches&&clip.length>1?'Jump to':'Jump to action')+n}
function upd(){var d=vid.duration||0,t=vid.currentTime||0;rng.value=d?t/d*1000:0;seek.style.setProperty('--p',d?t/d*100+'%':'0%');tm.textContent=f(t)+' / '+f(d);lab()}
function toggle(){vid.paused?vid.play():vid.pause()}
lb.addEventListener('lbopen',function(e){var c=e.detail,s=c.dataset.clips;clip=s?s.split(',').map(function(x){var p=x.split('-');return [+p[0],+p[1]]}):[];jp.hidden=!clip.length;mark();upd()});
vid.addEventListener('loadedmetadata',function(){mark();upd()});
vid.addEventListener('timeupdate',upd);
['play','pause','ended'].forEach(function(n){vid.addEventListener(n,function(){pl.innerHTML=vid.paused?I.play:I.pause})});
vid.addEventListener('volumechange',function(){mu.innerHTML=vid.muted||!vid.volume?I.mute:I.vol;vo.value=vid.muted?0:vid.volume});
pl.addEventListener('click',toggle);vid.addEventListener('click',toggle);
rng.addEventListener('input',function(){if(vid.duration)vid.currentTime=rng.value/1000*vid.duration});
jp.addEventListener('click',function(){if(clip.length){vid.currentTime=clip[nxt()][0];vid.play()}});
var fb=lb.querySelector('.c-full'),W=lb.querySelector('.lb-win'),FS='M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z',XS='M8 4v4H4v2h6V4zM14 4v6h6V8h-4V4zM4 14v2h4v4h2v-6zM14 14v6h2v-4h4v-2z';fb.innerHTML=svg(FS);
fb.addEventListener('click',function(){if(document.fullscreenElement)document.exitFullscreen();else if(W.requestFullscreen)W.requestFullscreen();else if(vid.webkitEnterFullscreen)vid.webkitEnterFullscreen()});
document.addEventListener('fullscreenchange',function(){fb.innerHTML=svg(document.fullscreenElement?XS:FS)});
var cm=matchMedia('(max-width:720px)'),ctl=lb.querySelector('.lb-ctl');cm.addEventListener('change',function(){ctl.classList.remove('vol-open');lab()});
lb.addEventListener('lbopen',function(){ctl.classList.remove('vol-open')});
mu.addEventListener('click',function(e){if(cm.matches){e.stopPropagation();ctl.classList.toggle('vol-open')}else vid.muted=!vid.muted});
document.addEventListener('click',function(e){if(!e.target.closest('.c-vol'))ctl.classList.remove('vol-open')});
vo.addEventListener('input',function(){vid.muted=false;vid.volume=+vo.value});
document.addEventListener('keydown',function(e){if(lb.hidden||lb.classList.contains('gal'))return;var t=e.target;if(e.key===' '&&!/^(BUTTON|INPUT)$/.test(t.tagName)){e.preventDefault();toggle()}else if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&t.type!=='range'){e.preventDefault();vid.currentTime=Math.max(0,vid.currentTime+(e.key==='ArrowRight'?5:-5))}});
})();
(function(){var lb=document.getElementById('lb'),vid=lb.querySelector('video'),img=lb.querySelector('.lb-gal img'),pv=lb.querySelector('.g-prev'),nx=lb.querySelector('.g-next'),items=[],i=0;
function show(n){i=(n+items.length)%items.length;var m=items[i];if(m.v){lb.classList.add('vid');img.removeAttribute('src');vid.src=videoURL(m.s);vid.style.opacity=1;lb.dispatchEvent(new CustomEvent('lbopen',{detail:{dataset:{}}}));vid.play().catch(function(){})}else{vid.pause();vid.removeAttribute('src');vid.load();lb.classList.remove('vid');img.src=m.s}}
lb.addEventListener('galopen',function(e){var tp=document.getElementById(e.detail.dataset.gallery);items=[].map.call(tp.content.children,function(m){return m.dataset.video?{v:1,s:m.dataset.video}:{v:0,s:m.getAttribute('src')}});show(0)});
pv.addEventListener('click',function(){show(i-1)});nx.addEventListener('click',function(){show(i+1)});
document.addEventListener('keydown',function(e){if(lb.hidden||!lb.classList.contains('gal'))return;if(e.key==='ArrowLeft'){e.preventDefault();show(i-1)}else if(e.key==='ArrowRight'){e.preventDefault();show(i+1)}else if(e.key===' '&&lb.classList.contains('vid')&&!/^(BUTTON|INPUT)$/.test(e.target.tagName)){e.preventDefault();vid.paused?vid.play():vid.pause()}})})();
(function(){var cs=[].slice.call(document.querySelectorAll('.has-img')),i=0;
function nxt(){var c=cs[i++];if(!c)return;var m=/url\(["']?([^"')]+)["']?\)/.exec(getComputedStyle(c).getPropertyValue('--im'));if(m){var im=new Image();im.src=m[1];(im.decode?im.decode():Promise.resolve()).catch(function(){})}setTimeout(nxt,120)}
function go(){(window.requestIdleCallback||setTimeout)(nxt,200)}
if(document.readyState==='complete')go();else addEventListener('load',go)})();
