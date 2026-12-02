(async function(){
const $=s=>document.querySelector(s);
const COL={Python:"#3572A5",JavaScript:"#f1e05a",CSS:"#a78bfa",HTML:"#e34c26",Java:"#b07219","Jupyter Notebook":"#DA5B0B",C:"#8b9aa8",Assembly:"#6E4C13","C++":"#f34b7d",TypeScript:"#3178c6",Shell:"#89e051"};
const LOGIN="ahmedrp-tech";
let data;
try{data=await (await fetch("data/projects.json",{cache:"no-cache"})).json()}catch(e){data={profile:{},projects:[],languages:[],excluded:[]}}
const P=data.profile||{};
// Live merge: any public repo created after the last automated refresh still appears.
try{
  const r=await fetch(`https://api.github.com/users/${LOGIN}/repos?type=owner&per_page=100&sort=pushed`);
  if(r.ok){const live=await r.json();const known=new Set(data.projects.map(p=>p.name));
    live.forEach(x=>{if(x.private||x.archived||known.has(x.name)||(data.excluded||[]).includes(x.name))return;
      data.projects.unshift({name:x.name,title:x.name.replace(/[-_]+/g," ").trim(),summary:(x.description||"A recent project.").slice(0,200),category:"New",tags:x.topics||[],featured:false,language:x.language,url:x.html_url,homepage:x.homepage||null,stars:x.stargazers_count,pushed_at:x.pushed_at,isNew:true});});}
}catch(e){}
// header
$("#tagline").textContent=P.tagline||"";
$("#li-link").href=$("#li-link2").href=P.linkedin||"#";
$("#mail-link").href="mailto:"+(P.email||"");
if(P.avatar)$("#avatar").src=P.avatar;else $("#avatar").remove();
$("#about-text").textContent=`I'm a ${P.headline||"student"} who loves low-level systems, operating systems and CPU architecture. I build educational projects in C, Python, Assembly and Java to understand how computers really work, and I enjoy turning course assignments into reusable tools and simulators: from an 8086 arithmetic analyzer and a multi-core CPU pipeline simulator to an ESP32 line-following robot and a Transformer that translates Arabic to English.`;
$("#location").textContent=P.location||"";$("#learning").textContent=P.learning||"";
$("#interests").innerHTML=(P.interests||[]).map(i=>`<li>${i}</li>`).join("");
$("#tools").innerHTML=(P.tools||[]).map(i=>`<li>${i}</li>`).join("");
if((P.certificates||[]).length)$("#certs").innerHTML=`<div class="panel"><h3>Learning</h3>`+P.certificates.map(c=>`<p><a href="${c.url}" target="_blank" rel="noopener">${c.title}</a><br><span style="color:var(--mute);font-size:13px">${c.note||""}</span></p>`).join("")+`</div>`;
// stats
const cats=new Set(data.projects.map(p=>p.category));
const stats=[[data.projects.length,"projects"],[(data.languages||[]).length,"languages"],[cats.size,"areas"]];
$("#stats").innerHTML=stats.map(([n,l])=>`<li><b data-n="${n}">0</b><span>${l}</span></li>`).join("");
document.querySelectorAll("[data-n]").forEach(el=>{const n=+el.dataset.n;let i=0;const t=setInterval(()=>{i++;el.textContent=i;if(i>=n)clearInterval(t)},60)});
// typed line
const phrases=["Robotics Engineering student","Low-level & systems enthusiast","8086 | OS | CPU pipelines","Python, C, Assembly, Linux"];
let pi=0,ci=0,del=false;const ty=$("#typed");
(function tick(){const w=phrases[pi];ci+=del?-1:1;ty.textContent=w.slice(0,ci);let d=del?35:70;
 if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;pi=(pi+1)%phrases.length;d=300}setTimeout(tick,d)})();
// terminal
const lines=[["p","$ ./cpu_sim --cores 2 --cache small"],["","loading core0: loop.asm"],["","loading core1: memory_heavy.asm"],["ok","[IF][ID][EX][MEM][WB] pipeline ready"],["st","hazard: load-use -> stall +1"],["st","branch mispredict -> flush"],["ok","MSI: core1 write -> core0 line INVALID"],["ok","done: timeline and stats written"],["p","$ _"]];
const term=$("#term");let li=0;
(function nextLine(){if(li>=lines.length){setTimeout(()=>{term.innerHTML="";li=0;nextLine()},3500);return}
 const [c,t]=lines[li++];const s=document.createElement("div");s.className=c;s.textContent=t;term.appendChild(s);setTimeout(nextLine,650)})();
// projects
const order=["All",...[...cats].sort()];
$("#filters").innerHTML=order.map((c,i)=>`<button role="tab" class="${i?"":"on"}" data-c="${c}">${c}</button>`).join("");
const esc=s=>String(s||"").replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
$("#grid").innerHTML=data.projects.map((p,i)=>`<a class="card" href="${esc(p.url)}" target="_blank" rel="noopener" data-c="${esc(p.category)}" style="animation-delay:${i*70}ms">
 <div class="meta"><span>${p.language?`<span class="dot" style="background:${COL[p.language]||"#7c9cff"}"></span>${esc(p.language)}`:esc(p.category)}</span><span>${p.isNew?'<span class="badge new">new</span> ':""}${p.featured?'<span class="badge">featured</span>':esc(p.category)}</span></div>
 <h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
 <div class="tags">${(p.tags||[]).slice(0,4).map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div></a>`).join("");
$("#filters").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 document.querySelectorAll("#filters button").forEach(x=>x.classList.toggle("on",x===b));
 document.querySelectorAll(".card").forEach(c=>c.classList.toggle("hide",b.dataset.c!=="All"&&c.dataset.c!==b.dataset.c))});
// tilt + glow
document.querySelectorAll(".card").forEach(c=>{c.addEventListener("mousemove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%");c.style.transform=`rotateY(${(x-.5)*8}deg) rotateX(${(.5-y)*8}deg) translateY(-4px)`});
 c.addEventListener("mouseleave",()=>c.style.transform="")});
// language bars
const mx=Math.max(1,...(data.languages||[]).map(l=>l.repos||0));
$("#bars").innerHTML=(data.languages||[]).map(l=>`<div class="bar"><span>${esc(l.name)}</span><div class="track"><div class="fill" data-w="${(l.repos/mx)*100}" style="background:${COL[l.name]||"#7c9cff"}"></div></div><em>${l.repos} repo${l.repos>1?"s":""}</em></div>`).join("");
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");e.target.querySelectorAll(".fill").forEach(f=>f.style.width=f.dataset.w+"%");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
// particle network background
const cv=$("#bg"),cx=cv.getContext("2d");let W,H,pts=[];
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;pts=Array.from({length:Math.min(70,Math.floor(W*H/22000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))}
size();addEventListener("resize",size);
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)(function draw(){cx.clearRect(0,0,W,H);
 pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;cx.fillStyle="#7c9cff";cx.fillRect(p.x,p.y,2,2)});
 for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);if(d<130){cx.strokeStyle=`rgba(124,156,255,${.22*(1-d/130)})`;cx.beginPath();cx.moveTo(pts[i].x,pts[i].y);cx.lineTo(pts[j].x,pts[j].y);cx.stroke()}}
 requestAnimationFrame(draw)})();
})();
