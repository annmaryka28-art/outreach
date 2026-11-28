/* ============================================================
   main.js  -  ALL THE BEHAVIOUR OF THE WEBSITE
   Sections:
    1. Helpers & like storage      7. Router (page switching)
    2. Post card & post page       8. Search
    3. Lightbox (photo viewer)     9. Dark mode
    4. Click handling (likes...)  10. Hero text, terminal, marquee
    5. Mouse effects              11. Particle canvas
    6. Scroll effects             12. Testimonials, slider, forms
   Content comes from data.js (POSTS, TEAM, TIMELINE, QUOTES).
   ============================================================ */

/* ---------- 1. HELPERS & LIKE STORAGE ---------- */
/* $ = find one element, $$ = find all elements (short for querySelector) */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* likes = which posts this visitor liked. Saved in the browser (localStorage), so it is remembered but NOT shared between visitors. */
let likes={};try{likes=JSON.parse(localStorage.getItem("l")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("l",JSON.stringify(likes))}catch(e){}};
/* base(id) gives each post a fake starting like count; cnt(id) adds the visitor's own like. Replace with real numbers if you add a backend. */
const base=id=>[...id].reduce((a,c)=>a+c.charCodeAt(0),0)%40+12;
const cnt=id=>base(id)+(likes[id]?1:0);
/* The heart icon (SVG). Turns red + pops when the .liked class is added. */
const heart='<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';

/* ---------- 2. POST CARD & POST PAGE ---------- */
/* tile(): builds the picture part of a post (real photo if given, otherwise animated colours + emoji) */
<<<<<<< HEAD
const tile=(p,i=0,emoji=p.emoji)=>`<div class="art ${p.img?"ph bd":""}" style="--c1:${p.c1};--c2:${p.c2};${p.img?`background-image:url('${p.img}')`:''}"></div>${p.img?`<img class="pic" src="${p.img}" alt="" loading="lazy" onload="this.classList.add(this.naturalWidth/this.naturalHeight<1.15?'por':'lnd')">`:`<div class="emo" style="animation:fl ${5+i}s ease-in-out infinite">${emoji}</div>`}<div class="shine"></div>`;
=======
const tile=(p,i=0,emoji=p.emoji)=>`<div class="art ${p.img?"ph":""}" style="--c1:${p.c1};--c2:${p.c2};${p.img?`background-image:url('${p.img}')`:''}"></div>${p.img?"":`<div class="emo" style="animation:fl ${5+i}s ease-in-out infinite">${emoji}</div>`}<div class="shine"></div>`;
>>>>>>> ea3f0503f13b82fca0d94b66a21c84f258781a39
/* card(): one post card on the grid = picture + title + short text + LIKE button. Clicking the picture opens #post-<id> */
const card=p=>`<article class="card rv"><a class="tile" href="#post-${p.id}" data-t><span class="badge">${p.type}</span>${tile(p)}</a>
 <div class="info"><div><h3>${p.title}</h3><p>${p.short}</p></div><button class="like ${likes[p.id]?"liked":""}" data-id="${p.id}" aria-label="Like">${heart}<span>${cnt(p.id)}</span></button></div></article>`;
/* fill(): puts a list of posts into a grid element (shows 'No posts found' when empty) */
const fill=(el,l)=>{el.innerHTML=l.length?l.map(card).join(""):'<p class="empty">No posts found.</p>';reveal()};
/* toast(): small pop-up message at the bottom of the screen, e.g. 'Link copied!' */
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("on"),2600)};

/* cur = the post currently open (needed by the lightbox) */
let cur=null;
/* post(): builds the FULL PAGE of one post: cover, title, like + share buttons, description,
   numbers, photo gallery, 'more like this' and 'next post'. */
function post(p){
  cur=p;const i=POSTS.indexOf(p),n=POSTS[(i+1)%POSTS.length];
  const rel=POSTS.filter(x=>x!==p&&x.type===p.type).slice(0,3);
  return `<a class="back" href="#home">← All posts</a>
<<<<<<< HEAD
  <div class="cover${p.img?" pc":""}" id="cov">
=======
  <div class="cover" id="cov">${tile(p)}</div>
>>>>>>> ea3f0503f13b82fca0d94b66a21c84f258781a39
  <h2 class="big" style="margin-bottom:0">${p.title}</h2>
  <div class="meta"><span>📅 ${p.date}</span><span>📍 ${p.place}</span><span>🏷️ ${p.type}</span><button class="like ${likes[p.id]?"liked":""}" data-id="${p.id}">${heart}<span>${cnt(p.id)}</span></button><button class="sh" id="shr">🔗 Share</button></div>
  <div class="text">${p.body.map(t=>`<p>${t}</p>`).join("")}</div>
  <div class="facts"><div><b data-n="${p.people}">0</b>People reached</div><div><b data-n="${p.vol}">0</b>Volunteers</div></div>
  <h3 style="font-size:1.9rem;margin-bottom:14px">Photos</h3>
<<<<<<< HEAD
  <div class="gallery">${p.photos.map((ph,k)=>ph?`<div class="tile rv nat" data-lb="${k}"><img class="pic" src="${ph}" alt="" loading="lazy"></div>`:`<div class="tile rv" data-lb="${k}">${tile(gp(p,k),k,gE(k))}</div>`).join("")}}
=======
  <div class="gallery">${p.photos.map((ph,k)=>`<div class="tile rv" data-lb="${k}">${tile(gp(p,k),k,gE(k))}</div>`).join("")}</div>
>>>>>>> ea3f0503f13b82fca0d94b66a21c84f258781a39
  ${rel.length?`<h3 style="font-size:1.9rem;margin:40px 0 16px">More like this</h3><div class="grid">${rel.map(card).join("")}</div>`:""}
  <a class="next" href="#post-${n.id}"><small>Next post</small><h3>${n.title} ↗</h3></a>`;
}
/* gE / gp: pick an emoji and swapped colours for each gallery photo placeholder */
const gE=k=>["📸","🙌","💡","🎉","🌟"][k%5];
const gp=(p,k)=>({...p,img:p.photos[k],c1:k%2?p.c2:p.c1,c2:k%2?p.c1:p.c2});

/* ---------- 3. LIGHTBOX (big photo viewer, opens when a gallery photo is clicked) ---------- */
let li=0;
<<<<<<< HEAD
function lb(k){const p=cur;li=(k+p.photos.length)%p.photos.length;const g=p.photos[li];$("#lbi").innerHTML=g?`<div class="tile lbn"><img class="pic" src="${g}" alt=""></div>`:`<div class="tile">${tile(gp(p,li),li,gE(li))}</div>`;}
=======
function lb(k){const p=cur;li=(k+p.photos.length)%p.photos.length;$("#lbi").innerHTML=`<div class="tile">${tile(gp(p,li),li,gE(li))}</div>`;$("#lb").classList.add("on")}
>>>>>>> ea3f0503f13b82fca0d94b66a21c84f258781a39

/* ---------- 4. CLICK HANDLING ----------
   One listener handles: LIKE buttons (heart burst), gallery photos, lightbox arrows/close,
   filter chips on Home, and the Share button. */
document.addEventListener("click",e=>{
  const b=e.target.closest(".like");
  if(b){const id=b.dataset.id;likes[id]=!likes[id];save();
    $$(`.like[data-id="${id}"]`).forEach(x=>{x.classList.toggle("liked",likes[id]);x.querySelector("span").textContent=cnt(id)});
    if(likes[id]){const r=b.getBoundingClientRect();for(let k=0;k<8;k++){const s=document.createElement("span");s.className="burst";s.textContent=["❤️","🧡","✨"][k%3];
      s.style.cssText=`left:${r.left+12}px;top:${r.top}px;--x:${(Math.random()-.5)*140}px;--y:${-40-Math.random()*90}px`;document.body.append(s);setTimeout(()=>s.remove(),900)}}return}
  const l=e.target.closest("[data-lb]");if(l)return lb(+l.dataset.lb);
  if(e.target.closest("#lb .x")||e.target===$("#lb"))return $("#lb").classList.remove("on");
  if(e.target.closest("#lb .p"))return lb(li-1);if(e.target.closest("#lb .n"))return lb(li+1);
  const c=e.target.closest(".chip");if(c){$$(".chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");fill($("#gHome"),POSTS.filter(p=>c.dataset.f==="all"||p.type===c.dataset.f))}
  if(e.target.closest("#shr")){const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast("Link copied!"),()=>toast("Copy the address bar link to share"))}
});
document.addEventListener("keydown",e=>{if(!$("#lb").classList.contains("on"))return;if(e.key==="Escape")$("#lb").classList.remove("on");if(e.key==="ArrowRight")lb(li+1);if(e.key==="ArrowLeft")lb(li-1)});

/* ---------- 5. MOUSE EFFECTS ----------
   Orange glow, custom cursor ring, 3D tilt on cards, 'magnetic' buttons (class .mag). */
let mx=0,my=0,cx=0,cy=0;
document.addEventListener("mousemove",e=>{
  mx=e.clientX;my=e.clientY;const g=$("#glow");g.style.left=mx+"px";g.style.top=my+"px";
  $("#cr").classList.toggle("big",!!e.target.closest("a,button,input,[data-lb],select"));
  const t=e.target.closest&&e.target.closest("[data-t]");$$("[data-t]").forEach(x=>{if(x!==t)x.style.transform=""});
  if(t){const r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;t.style.transform=`rotateY(${px*14}deg) rotateX(${-py*14}deg) scale(1.03)`}
  $$(".mag").forEach(m=>{const r=m.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
    m.style.transform=Math.hypot(dx,dy)<90?`translate(${dx*.25}px,${dy*.35}px)`:""});
});
(function loop(){cx+=(mx-cx)*.18;cy+=(my-cy)*.18;$("#cr").style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})();

/* ---------- 6. SCROLL EFFECTS ----------
   reveal(): fades in every .rv element when it enters the screen.
   Scroll listener: progress bar, header shadow, back-to-top button, timeline fill, cover parallax. */
let io;function reveal(){io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.style.transitionDelay=(x.target.dataset.d||0)+"s";x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.08});
  $$(".view.show .rv").forEach((el,i)=>{el.dataset.d=(i%4)*.08;el.classList.remove("in");io.observe(el)})}
addEventListener("scroll",()=>{
  const d=document.documentElement;$("#prog").style.width=scrollY/(d.scrollHeight-innerHeight)*100+"%";
  $("#hd").classList.toggle("sc",scrollY>20);$("#top").classList.toggle("on",scrollY>600);
  const t=$("#tl");if(t&&t.offsetParent){const r=t.getBoundingClientRect();$("#tf").style.height=Math.max(0,Math.min(r.height,innerHeight*.6-r.top))+"px"}
  const c=$("#cov");if(c&&c.offsetParent)c.firstElementChild.style.translate=`0 ${scrollY*.12}px`;
});
$("#top").onclick=()=>scrollTo({top:0});

/* ---------- 7. ROUTER (page switching) ----------
   The site is ONE html file. The address after # decides which 'view' is shown:
   #home  #about  #extension  #outreach  #team  #post-<id>
   route() hides all views and shows the right one. This is how every post gets its own page. */
function route(){
  const h=location.hash.slice(1)||"home";let v=h;
  if(h==="join")v="home";
  $$(".view").forEach(x=>x.classList.remove("show"));
  if(h.startsWith("post-")){const p=POSTS.find(x=>"post-"+x.id===h);if(p){$("#pb").innerHTML=post(p);v="post"}else v="home"}
  if(!$("#v-"+v))v="home";
  $("#v-"+v).classList.add("show");
  $("#hero").style.display=v==="home"?"":"none";
  document.body.classList.toggle("home",v==="home"); /* makes the header float over the hero on Home */
  $$("nav a").forEach(a=>a.classList.toggle("on",a.dataset.v===v));$("#nav").classList.remove("open");
  setTimeout(()=>{reveal();counters(v)},30);
  if(h==="join")setTimeout(()=>$("#join").scrollIntoView({behavior:"smooth"}),150);else scrollTo({top:0});
}
/* counters(): animates numbers from 0 up to their data-n value */
function counters(v){$$(`#v-${v} [data-n]`).forEach(el=>{const t=+el.dataset.n;let n=0;const s=Math.max(1,Math.ceil(t/60));const id=setInterval(()=>{n=Math.min(t,n+s);el.textContent=n;if(n>=t)clearInterval(id)},22)})}

/* ---------- 8. SEARCH ----------
   Filters posts by title, description, type and place while typing. Clearing the box returns to the page. */
$("#q").addEventListener("input",e=>{const t=e.target.value.trim().toLowerCase();if(!t){route();return}
  $$(".view").forEach(x=>x.classList.remove("show"));$("#hero").style.display="none";$("#v-search").classList.add("show");
  $("#sq").textContent=`Results for “${e.target.value}”`;fill($("#gS"),POSTS.filter(p=>(p.title+p.short+p.type+p.place).toLowerCase().includes(t)))});

/* ---------- 9. DARK MODE (button in the header; choice is remembered) ---------- */
const setTh=d=>{document.documentElement.dataset.theme=d?"dark":"";$("#th").textContent=d?"☀️":"🌙";try{localStorage.setItem("d",d?1:"")}catch(e){}};
let dk=false;try{dk=!!localStorage.getItem("d")}catch(e){}setTh(dk);
$("#th").onclick=()=>{dk=!dk;setTh(dk)};

/* ---------- 10. HERO: HEADLINE, COUNTDOWN, TOP BAR, WELCOME SECTION & MARQUEE ----------
   Builds the headline words (HEAD / OUTLINE / WORDS in data.js), rotates the last word,
   fills the hero texts, runs the countdown to NEXT.date, builds the welcome section
   from ABOUT_HOME, and . */
$("#h1").innerHTML=HEAD.map((w,i)=>`<span class="w"><i style="animation-delay:${i*.12}s">${w}</i></span>`).join(" ")+" "+OUTLINE.map((w,i)=>`<span class="w"><i class="ol" style="animation-delay:${.24+i*.12}s">${w}</i></span>`).join(" ")+' <span class="w"><i class="swap" id="sw">'+WORDS[0]+'</i></span>';
let wi=0;setInterval(()=>{wi=(wi+1)%WORDS.length;const s=$("#sw");s.style.transition=".3s";s.style.opacity=0;setTimeout(()=>{s.textContent=WORDS[wi];s.style.opacity=1},300)},3000);

/* Hero texts, top info bar, background photo */
const pin='<svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.800 7 12 7 12z"/><circle cx="12" cy="10" r="2.500"/></svg>';
const cal='<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>';
$("#tbc").innerHTML=`Phone no: <a href="tel:${SITE.phone.replace(/\s/g,"")}">${SITE.phone}</a> or email us: <a href="mailto:${SITE.email}">${SITE.email}</a>`;
$("#hk").textContent=HERO.kicker;$("#hl").textContent=HERO.lead;
$("#hm").innerHTML=`<span>${pin}${NEXT.place}</span><span>${cal}${NEXT.dateText}</span>`;
/* Background photo: fades in once loaded; falls back to the colour gradient if the file is missing */
(function(){const bg=$("#hbg");if(!HERO.img){bg.classList.add("ph");return}
  const im=new Image();im.onload=()=>{bg.style.backgroundImage=`url('${HERO.img}')`;bg.classList.add("ld")};im.onerror=()=>bg.classList.add("ph");im.src=HERO.img})();

/* Countdown: updates every second, digits flip when they change */
function tickCD(){
  let t=Math.max(0,new Date(NEXT.date)-Date.now())/1000;
  const v={d:Math.floor(t/86400),h:Math.floor(t%86400/3600),m:Math.floor(t%3600/60),s:Math.floor(t%60)};
  for(const k in v){const el=$("#cd-"+k),n=String(v[k]).padStart(2,"0");if(el.textContent!==n){el.textContent=n;el.classList.remove("tk");void el.offsetWidth;el.classList.add("tk")}}
}
tickCD();setInterval(tickCD,1000);

/* Welcome section (photo + text + badge) built from ABOUT_HOME */
const A=ABOUT_HOME;
$("#wel").innerHTML=`<div class="wimg"><div class="clip">${tile({img:A.img,c1:A.c1,c2:A.c2,emoji:A.emoji})}</div>
  <div class="wb"><i>📅</i><div><b>${A.badgeNum}</b><small>${A.badgeText}</small></div></div></div>
  <div class="wt"><p class="k">${A.kicker}</p><h2>${A.title}</h2>${A.text.map(t=>`<p>${t}</p>`).join("")}
  <ul>${A.points.map(p=>`<li>${p}</li>`).join("")}</ul><a class="btn mag" href="#about">Learn more about us ↗</a></div>`;

/* ---------- 11. PARTICLE NETWORK (canvas behind the hero) ----------
   Glowing dots + code symbols that drift, connect with lines, and move away from the mouse. */
(function(){const cv=$("#cv"),x=cv.getContext("2d");let W,H,P=[];const GL=["{ }","</>","01","if","for","&&"];
  function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(70,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5,g:Math.random()<.18?GL[Math.random()*6|0]:0}))}
  addEventListener("resize",size);size();
  (function draw(){requestAnimationFrame(draw);if(!cv.offsetParent)return;if(!W)return size();x.clearRect(0,0,W,H);const r=cv.getBoundingClientRect(),mX=mx-r.left,mY=my-r.top;
    P.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      const dx=p.x-mX,dy=p.y-mY,d=Math.hypot(dx,dy);if(d<130){p.x+=dx/d*1.4;p.y+=dy/d*1.4}
      if(p.g){x.font="600 14px JetBrains Mono";x.fillStyle="rgba(255,170,90,.45)";x.fillText(p.g,p.x,p.y)}else{x.beginPath();x.arc(p.x,p.y,2.4,0,7);x.fillStyle="rgba(255,178,60,.55)";x.fill()}
      for(let j=i+1;j<P.length;j++){const q=P[j],e=Math.hypot(p.x-q.x,p.y-q.y);if(e<120){x.strokeStyle=`rgba(255,140,60,${.2*(1-e/120)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}})})()})();

/* ---------- 12. TESTIMONIALS, SLIDER, TIMELINE, TEAM, FORM ---------- */
/* Testimonials: shows one quote at a time, changes every 5.5 seconds, dots to jump */
let qi=0;const bq=$("#bq");
$("#dt").innerHTML=QUOTES.map((_,i)=>`<button data-q="${i}" aria-label="Quote ${i+1}"></button>`).join("");
function showQ(i){qi=i;bq.style.opacity=0;bq.style.transform="translateY(14px)";setTimeout(()=>{bq.textContent=QUOTES[i][0];$("#ci").textContent="— "+QUOTES[i][1];bq.style.opacity=1;bq.style.transform="none";$$("#dt button").forEach((b,k)=>b.classList.toggle("on",k===i))},350)}
$("#dt").onclick=e=>{const b=e.target.closest("button");if(b)showQ(+b.dataset.q)};showQ(0);setInterval(()=>showQ((qi+1)%QUOTES.length),5500);

/* Builds: featured slider (first 5 posts), timeline, team cards; wires the volunteer form and first page load */
$("#rail").innerHTML=POSTS.slice(0,5).map(p=>`<a class="tile" href="#post-${p.id}" data-t><span class="badge">${p.type}</span>${tile(p)}<div class="ov"><h3>${p.title}</h3><p>${p.date} · ${p.place}</p></div></a>`).join("");
$("#rl").onclick=()=>$("#rail").scrollBy({left:-400,behavior:"smooth"});$("#rr").onclick=()=>$("#rail").scrollBy({left:400,behavior:"smooth"});
$("#tl").insertAdjacentHTML("beforeend",TIMELINE.map(t=>`<div class="ti rv"><b>${t[0]}</b><h3>${t[1]}</h3><p>${t[2]}</p></div>`).join(""));
$("#tg").innerHTML=TEAM.map(([n,r])=>`<div class="mem rv"><div class="av"><i>${n.split(" ").map(w=>w[0]).slice(0,2).join("")}</i></div><h3>${n}</h3><small>${r}</small></div>`).join("");
$("#jf").onsubmit=e=>{e.preventDefault();toast(`Thank you, ${e.target.n.value}! We will contact you soon.`);e.target.reset()}; /* connect to Formspree/Google Forms to receive real submissions */
fill($("#gHome"),POSTS);fill($("#gOut"),POSTS.filter(p=>p.type==="outreach"));fill($("#gExt"),POSTS.filter(p=>p.type==="extension"));
$("#yr").textContent=new Date().getFullYear();$("#mb").onclick=()=>$("#nav").classList.toggle("open");
addEventListener("hashchange",()=>{$("#q").value="";route()});route();

/* ---------- Preloader: counts to 100% then slides the curtain away and starts the hero animation ---------- */
let pc=0;const pi=setInterval(()=>{pc=Math.min(100,pc+Math.ceil(Math.random()*14));$("#pp").textContent="loading "+pc+"%";
  if(pc>=100){clearInterval(pi);setTimeout(()=>{$("#pre").classList.add("go");document.body.classList.add("ready")},250)}},90);
