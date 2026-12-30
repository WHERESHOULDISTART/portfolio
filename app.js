{
// Fill these in to show them, e.g. email:'you@example.com', instagram:'yourname'
const contact={email:'Priyanshuthakur02@outlook.com',instagram:'',linkedin:'priyanshu-thakur-b55570240',youtube:'Psyfer0g',github:'WHERESHOULDISTART'};

const games=[
 {i:'game-dhwani.jpg',h:'Dhwani',t:'A superhero game set in Dharamshala, 2070.',l:[['Play','https://whereshouldistart.github.io/dhwani/']]},
 {i:'game-ridge.jpg',h:'Ridge Riot',t:'Downhill bike racing. The first load can take a minute.',l:[['Play','https://ridge-riot.onrender.com']]},
 {i:'game-manali.jpg',h:'Nights in Manali',t:'Horror at a snowed-in camp. Best on a computer.',l:[['Play retro','https://whereshouldistart.github.io/nights-in-manali/'],['Play Unity','https://whereshouldistart.github.io/nights-in-manali-unity/']]}];
const sites=[
 {i:'site-nail.jpg',h:'Nailtastic',t:'Salon booking. Demo.',l:[['Open','https://nailtastic-demo.netlify.app']]},
 {i:'site-js.jpg',h:'J’s Barbershop',t:'One-page shop site.',l:[['Open','https://js-barbershop-vancouver.netlify.app']]},
 {i:'site-tona.jpg',h:'Toña Bakery & Café',t:'Concept, not the official site.',l:[['Open','https://tona-bakery-demo.netlify.app']]}];
const songs=[
 {i:'mashoor.jpg',h:'Mashoor',t:'Psyfer. Explicit.',l:[['Listen','https://www.youtube.com/watch?v=U8uTp9TtTak']]},
 {i:'himkalash.jpg',h:'Himkalash Freestyle',t:'Psyfer. Explicit.',l:[['Listen','https://www.youtube.com/watch?v=ZdFtkeX_TMk']]}];
const reels=[
 {n:7,h:'Taakat',t:'Red words sit behind the lifter.'},{n:8,h:'Pahad',t:'Tiles break into the next shot.'},{n:9,h:'Aag',t:'A heat-camera look.'},
 {n:10,h:'1 Ghanta',t:'Big numbers make the point.'},{n:11,h:'Ek Aur',t:'Black and white into colour.'},{n:12,h:'Result',t:'One triangle carries the story.'}];

const $=id=>document.getElementById(id), ext='target="_blank" rel="noopener"', calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('games').innerHTML=games.map(x=>`<article class="game"><img src="media/${x.i}" alt="${x.h} screenshot"><div><section><h2>${x.h}</h2><p>${x.t}</p></section><span>${x.l.map(l=>`<a class="btn" href="${l[1]}" ${ext} aria-label="${l[0]}: ${x.h}">${l[0]}</a>`).join('')}</span></div></article>`).join('');

// Websites: pick a name, the preview wipes to it
$('names').innerHTML=sites.map((x,i)=>`<button data-i="${i}"><b>${x.h}</b><span>${x.t}</span></button>`).join('');
$('view').innerHTML=sites.map(x=>`<img src="media/${x.i}" alt="${x.h} home page">`).join('')+'<span class="btn">Open site</span>';
const shots=[...$('view').querySelectorAll('img')], names=[...$('names').children];
let site=-1;
const pick=i=>{if(i===site)return;shots.forEach((s,k)=>{s.classList.toggle('was',k===site);s.classList.toggle('on',k===i)});site=i;names.forEach((n,k)=>n.setAttribute('aria-pressed',k===i));$('view').href=sites[i].l[0][1];$('view').setAttribute('aria-label','Open '+sites[i].h)};
names.forEach((n,i)=>{n.onclick=n.onmouseenter=n.onfocus=()=>pick(i)});pick(0);

$('links').innerHTML=[contact.email&&`<a href="mailto:${contact.email}">${contact.email}</a>`,contact.instagram&&`<a href="https://www.instagram.com/${contact.instagram}/" ${ext}>Instagram</a>`,contact.linkedin&&`<a href="https://www.linkedin.com/in/${contact.linkedin}/" ${ext}>LinkedIn</a>`,`<a href="https://www.youtube.com/@${contact.youtube}" ${ext}>YouTube</a>`,`<a href="https://github.com/${contact.github}" ${ext}>GitHub</a>`].filter(Boolean).join('');

const dlg=$('dlg'),full=$('full');
const open=f=>{full.src='media/'+f;dlg.showModal();full.play().catch(()=>{})};
document.querySelectorAll('[data-play]').forEach(b=>b.onclick=()=>open(b.dataset.play));
$('close').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
dlg.onclose=()=>{full.pause();full.removeAttribute('src');full.load()};

// Motion plays only on screen
const see=(el,f)=>new IntersectionObserver(e=>f(e[0].isIntersecting)).observe(el);
see($('motion'),v=>$('motion').classList.toggle('live',v));
document.querySelectorAll('video.loop').forEach(x=>see(x,v=>v&&!calm?x.play().catch(()=>{}):x.pause()));
let c=0;if(!calm)setInterval(()=>{if(!$('motion').classList.contains('live'))return;c=(c+1)%90;$('num').textContent=Math.round(Math.min(1,c/45)**.5*96)+'%'},50);

// Reels ring: tiles travel a tilted circle, small at the back and large at the front
const ring=$('ring'), N=12, step=Math.PI*2/N, fine=matchMedia('(hover:hover)').matches;
const tiles=Array.from({length:N},(_,k)=>{const r=reels[k%6],d=document.createElement('div');d.className='tile';d.innerHTML=`<img src="media/f/${r.n}-${k<6?0:1}.jpg" alt="">`;ring.append(d);return d});
const live=document.createElement('video');live.muted=live.loop=live.playsInline=true;live.setAttribute('aria-hidden','true');
let W,H,goal=0,pos=0,from=0,t0=0,busy=false,on=false,hold=false,last=0,drag=null;
const size=()=>{const b=ring.getBoundingClientRect();W=b.width;H=b.height;draw(0)};
function draw(v){
  const small=W<760, L=small?Math.min(W*.44,H*.3):Math.min(H*.42,W*.3), cx=W*(small?.5:.6), cy=H*(small?.47:.46), base=small?W*.26:H*.245;
  tiles.forEach((d,k)=>{const a=(k-pos)*step+Math.PI/2, u=Math.cos(a), z=Math.sin(a), s=1/(1-.5*z), w=base*s*.8, h=w*1.25;
    const x=cx-u*L*.86+z*L*.42, y=cy+u*L*.72+z*L*.34;
    d.style.width=w+'px';d.style.height=h+'px';d.style.transform=`translate(${x-w/2}px,${y-h/2}px)`;d.style.zIndex=Math.round(100+z*90);
    d.style.filter=fine&&v>.004&&z>-.2?`blur(${Math.min(5,v*70*(z+.4))}px)`:'';});
}
const front=()=>((Math.round(pos)%N)+N)%N;
function settle(){const k=front(),r=reels[k%6];$('rn').textContent=r.h;$('rt').textContent=r.t;
  if(on&&!calm){live.src=`media/reel-${r.n}.mp4`;live.poster='';tiles[k].append(live);live.play().catch(()=>{})}}
function go(n){goal=n;from=pos;t0=performance.now();live.pause();live.remove();if(calm){pos=goal;draw(0);settle();return}if(!busy){busy=true;requestAnimationFrame(tick)}}
function tick(t){const p=Math.min(1,Math.max(0,(t-t0)/850)),e=p<.5?16*p**5:1-((-2*p+2)**5)/2,n=from+(goal-from)*e;draw(Math.abs(n-pos));pos=n;
  if(p<1)requestAnimationFrame(tick);else{pos=goal;busy=false;draw(0);last=t;settle()}}
const turn=d=>go(Math.round(goal)+d);
$('next').onclick=()=>turn(1);$('prev').onclick=()=>turn(-1);
const playFront=()=>open(`reel-${reels[front()%6].n}.mp4`);$('playr').onclick=playFront;
ring.onkeydown=e=>{if(e.key==='ArrowRight')turn(1);else if(e.key==='ArrowLeft')turn(-1);else if(e.key==='Enter')playFront()};
ring.onpointerdown=e=>{drag={x:e.clientX,p:pos,m:0};ring.setPointerCapture(e.pointerId)};
ring.onpointermove=e=>{if(!drag||busy)return;drag.m=Math.abs(e.clientX-drag.x);if(drag.m>6){live.pause();live.remove();pos=drag.p-(e.clientX-drag.x)/150;goal=pos;draw(0)}};
ring.onpointerup=ring.onpointercancel=e=>{if(!drag)return;const m=drag.m;drag=null;if(busy)return;
  if(m>6)return go(Math.round(pos));
  if(e.type==='pointerup'){const b=ring.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
    const hit=tiles.map((d,k)=>[k,d]).filter(([,d])=>{const r=d.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom}).sort((p,q)=>q[1].style.zIndex-p[1].style.zIndex)[0];
    if(!hit)return;if(hit[0]===front())return playFront();let d=((hit[0]-front())%N+N)%N;if(d>N/2)d-=N;turn(d)}};
$('reels').onpointerenter=()=>hold=fine;$('reels').onpointerleave=()=>hold=false;$('reels').onfocusin=()=>hold=true;$('reels').onfocusout=()=>hold=false;
see($('reels'),v=>{on=v;if(v){last=performance.now();if(!busy)settle()}else live.pause()});
if(!calm)setInterval(()=>{if(on&&!hold&&!drag&&!busy&&!dlg.open&&performance.now()-last>2600)turn(1)},300);
addEventListener('resize',size);size();settle();
}
