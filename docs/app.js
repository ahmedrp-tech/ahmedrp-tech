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
$("#avatar").src=(P.photo||P.avatar)+"?v=3";if(P.cv){document.querySelectorAll("a[href='Ahmed-Sameh-CV.pdf']").forEach(a=>a.href=P.cv)}
$("#about-text").innerHTML=(P.about||[]).map(t=>`<p>${t}</p>`).join("");$("#highlights").innerHTML=(P.highlights||[]).map(i=>`<li>${i}</li>`).join("");$("#spoken").textContent=(P.languages_spoken||[]).map(x=>x.name+" ("+x.level+")").join(", ");
$("#timeline").innerHTML=(P.education||[]).map(e=>`<div class="tl"><div class="when">${e.period}</div><h3>${e.degree}</h3><div class="org">${e.school}, ${e.place}</div><p>${e.detail}</p></div>`).join("")+(P.experience||[]).map(e=>`<div class="tl exp"><div class="when">${e.period}</div><h3>${e.role}</h3><div class="org">${e.org}</div><p>${e.detail}</p></div>`).join("");
$("#learning").textContent=P.learning||"";
$("#interests").innerHTML=(P.interests||[]).map(i=>`<li>${i}</li>`).join("");
$("#skillgroups").innerHTML=(P.skill_groups||[]).map(g=>`<div class="panel"><h3>${g.name}</h3><ul class="chips">${g.items.map(i=>`<li>${i}</li>`).join("")}</ul></div>`).join("");
if((P.certificates||[]).length)$("#certs").classList.add("cert");$("#certs").innerHTML=`<h3>Certificates</h3>`+P.certificates.map(c=>`<p>${c.url?`<a href="${c.url}" target="_blank" rel="noopener">${c.title}</a>`:c.title}<br><span style="color:var(--mute);font-size:13px">${c.note||""}</span></p>`).join("");
// stats
const cats=new Set(data.projects.map(p=>p.category));
const stats=[[data.projects.length,"public projects"],[(data.languages||[]).length,"languages"],[cats.size,"focus areas"],[data.projects.filter(p=>p.featured).length,"flagship builds"]];
$("#metrics").innerHTML=stats.map(([n,l])=>`<li><b data-n="${n}">0</b><span>${l}</span></li>`).join("");
document.querySelectorAll("[data-n]").forEach(el=>{const n=+el.dataset.n;let i=0;const t=setInterval(()=>{i++;el.textContent=i;if(i>=n)clearInterval(t)},70)});
// typed line
const phrases=["Robotics Engineering student","ESP32 | sensors | automation","8086 | OS | CPU pipelines","Python, C, Assembly, Linux"];
let pi=0,ci=0,del=false;const ty=$("#typed");
(function tick(){const w=phrases[pi];ci+=del?-1:1;ty.textContent=w.slice(0,ci);let d=del?35:70;
 if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;pi=(pi+1)%phrases.length;d=300}setTimeout(tick,d)})();
// projects
const order=["All",...[...cats].sort()];
$("#filters").innerHTML=order.map((c,i)=>`<button role="tab" class="${i?"":"on"}" data-c="${c}">${c}</button>`).join("");
const esc=s=>String(s||"").replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
const CAT={Systems:["#0b3a8a","#06b6d4"],AI:["#3b1d8a","#a78bfa"],Robotics:["#7a2e00","#ff7a1a"],Networking:["#064e4b","#38f9d7"],Web:["#0b3a6b","#38bdf8"],Software:["#1b2a5c","#6d8bff"],New:["#1b2a5c","#38f9d7"]};
const GLYPH={
Systems:'<rect x="150" y="45" width="100" height="70" rx="8" fill="none" stroke="#fff" stroke-width="3"/><rect x="172" y="62" width="56" height="36" rx="4" fill="rgba(255,255,255,.35)"/>'+[0,1,2,3].map(i=>`<path d="M${162+i*25} 45v-14M${162+i*25} 115v14" stroke="#fff" stroke-width="3"/>`).join("")+'<path d="M40 150h60M300 150h60M40 164h40M320 164h40" stroke="rgba(255,255,255,.5)" stroke-width="3"/>',
AI:[[90,60],[90,100],[90,140],[200,45],[200,85],[200,125],[200,160],[310,80],[310,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#fff"/>`).join("")+[[90,60,200,85],[90,100,200,45],[90,100,200,125],[90,140,200,160],[90,60,200,125],[200,45,310,80],[200,85,310,120],[200,125,310,80],[200,160,310,120]].map(([a,b,c,d])=>`<path d="M${a} ${b}L${c} ${d}" stroke="rgba(255,255,255,.45)" stroke-width="2"/>`).join(""),
Robotics:'<circle cx="200" cy="100" r="42" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="14 9"/><circle cx="200" cy="100" r="16" fill="#fff"/><path d="M40 160h90l14-24h60l14 24h142" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3"/>',
Networking:'<g stroke="rgba(255,255,255,.55)" stroke-width="3"><path d="M200 60L100 140M200 60L300 140M200 60V150"/></g>'+[[200,60,18],[100,140,14],[300,140,14],[200,150,14]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join(""),
Web:'<rect x="80" y="40" width="240" height="130" rx="10" fill="rgba(255,255,255,.12)" stroke="#fff" stroke-width="3"/><path d="M80 66h240" stroke="#fff" stroke-width="3"/><circle cx="98" cy="53" r="4" fill="#fff"/><circle cx="112" cy="53" r="4" fill="#fff"/><rect x="100" y="86" width="90" height="62" rx="4" fill="rgba(255,255,255,.4)"/><path d="M210 90h90M210 108h70M210 126h80" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
Software:'<path d="M150 60L100 100l50 40M250 60l50 40-50 40M222 52l-44 96" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'};
GLYPH.New=GLYPH.Software;
const SYS2=['<g fill="rgba(255,255,255,.9)">'+[0,1,2,3].map(i=>`<rect x="${70+i*65}" y="70" width="52" height="60" rx="6" fill="${i==1?"#fff":"rgba(255,255,255,.35)"}"/>`).join("")+'</g><path d="M96 150h210M96 166h150" stroke="rgba(255,255,255,.55)" stroke-width="4"/><text x="200" y="108" fill="#fff" font-size="20" text-anchor="middle" font-family="monospace" opacity=".0">x</text>','<g stroke="#fff" stroke-width="4" stroke-linecap="round">'+[50,80,110,140,170].map((y,i)=>`<path d="M60 ${y}h${120+i*30}" opacity="${.9-i*.12}"/><circle cx="${190+i*30}" cy="${y}" r="7" fill="#fff"/>`).join("")+'</g>'];
window.cover=cover;function cover(p){const [a,b]=CAT[p.category]||CAT.New;const id="g"+Math.abs([...p.name].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,7));
 const hv=Math.abs([...p.name].reduce((h,c)=>(h*17+c.charCodeAt(0))|0,3));const hue=(hv%30)-15;return `<svg style="filter:hue-rotate(${hue}deg)" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(p.title)} cover"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="200" fill="url(#${id})"/><g opacity=".14"><circle cx="360" cy="30" r="90" fill="#fff"/><circle cx="20" cy="190" r="70" fill="#fff"/></g><g opacity=".08" stroke="#fff"><path d="M0 40h400M0 80h400M0 120h400M0 160h400M80 0v200M160 0v200M240 0v200M320 0v200"/></g>${p.category==='Systems'&&hv%3?SYS2[hv%3-1]:(GLYPH[p.category]||GLYPH.Software)}</svg>`}

$("#grid").innerHTML=data.projects.map((p,i)=>`<a class="card" href="${esc(p.url)}" target="_blank" rel="noopener" data-c="${esc(p.category)}" style="animation-delay:${i*70}ms">
 <div class="cover">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy" onerror="this.parentNode.innerHTML='<span class=ill>illustration</span>'+cover(JSON.parse(decodeURIComponent('${encodeURIComponent(JSON.stringify({name:p.name,title:p.title,category:p.category}))}')))">`:(window.CONCEPT&&CONCEPT(p.name)?CONCEPT(p.name)+'<span class="ill">concept preview</span>':cover(p)+'<span class="ill">illustration</span>')}</div>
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
// circuit-board background: faint traces with data pulses travelling along them
const cv=$("#bg"),cx=cv.getContext("2d");let W,H,traces=[],pulses=[];
function build(){W=cv.width=innerWidth;H=cv.height=innerHeight;traces=[];pulses=[];const g=60;
 for(let i=0;i<Math.max(8,Math.floor(W/110));i++){let x=Math.floor(Math.random()*W/g)*g,y=Math.floor(Math.random()*H/g)*g,pts=[[x,y]],dir=Math.random()<.5;
  for(let k=0;k<6;k++){const len=g*(1+Math.floor(Math.random()*3))*(Math.random()<.5?1:-1);if(dir)x+=len;else y+=len;dir=!dir;pts.push([x,y])}
  traces.push(pts);pulses.push({t:Math.random(),s:.0015+Math.random()*.002,i:traces.length-1})}}
build();addEventListener("resize",build);
function pos(pts,t){const seg=pts.length-1,f=t*seg,i=Math.min(seg-1,Math.floor(f)),u=f-i;return[pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u]}
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)(function draw(){cx.clearRect(0,0,W,H);
 cx.lineWidth=1.2;traces.forEach(pts=>{cx.strokeStyle="rgba(56,189,248,.11)";cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke();
  cx.fillStyle="rgba(56,189,248,.28)";[pts[0],pts[pts.length-1]].forEach(p=>{cx.beginPath();cx.arc(p[0],p[1],3,0,7);cx.fill()})});
 pulses.forEach(p=>{p.t+=p.s;if(p.t>1)p.t=0;const [x,y]=pos(traces[p.i],p.t);const gr=cx.createRadialGradient(x,y,0,x,y,12);gr.addColorStop(0,"rgba(56,249,215,.9)");gr.addColorStop(1,"rgba(56,249,215,0)");cx.fillStyle=gr;cx.beginPath();cx.arc(x,y,12,0,7);cx.fill()});
 requestAnimationFrame(draw)})();
// background glow changes colour with the section in view
const ORB={top:["#0ea5e9","#ff7a1a"],about:["#14b8a6","#6366f1"],journey:["#ff7a1a","#0ea5e9"],projects:["#8b5cf6","#06b6d4"],skills:["#22c55e","#0ea5e9"],contact:["#ff7a1a","#a78bfa"]};
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const o=ORB[e.target.id]||ORB.top;document.documentElement.style.setProperty("--oa",o[0]);document.documentElement.style.setProperty("--ob",o[1])}}),{threshold:.35});
["top","about","journey","projects","skills","contact"].forEach(id=>{const el=document.getElementById(id);el&&so.observe(el)});
// robot eyes follow the cursor
const eyes=[$("#eyeL"),$("#eyeR")],rb=$("#robot");
addEventListener("pointermove",e=>{const r=rb.getBoundingClientRect(),cxr=r.left+r.width/2,cyr=r.top+r.height*.35,dx=Math.max(-1,Math.min(1,(e.clientX-cxr)/300)),dy=Math.max(-1,Math.min(1,(e.clientY-cyr)/300));
 eyes.forEach((el,i)=>el.setAttribute("transform",`translate(${dx*5},${dy*4})`))});
// scroll progress + rover
const rover=$("#rover");let st;
function onScroll(){const m=document.documentElement.scrollHeight-innerHeight,p=m>0?scrollY/m:0;$("#progress").style.width=p*100+"%";
 rover.style.left=(p*(innerWidth-rover.getBoundingClientRect().width-6))+"px";rover.classList.add("run");clearTimeout(st);st=setTimeout(()=>rover.classList.remove("run"),180)}
addEventListener("scroll",onScroll,{passive:true});onScroll();
// mobile menu
$("#burger").addEventListener("click",()=>{const o=$("#menu").classList.toggle("open");$("#burger").setAttribute("aria-expanded",o)});
$("#menu").addEventListener("click",e=>{if(e.target.tagName==="A")$("#menu").classList.remove("open")});
})();
