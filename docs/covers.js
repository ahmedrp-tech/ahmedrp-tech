/* Concept-preview covers: illustrative interface mockups shaped like each project. Not real screenshots. */
(function(){
const MONO="font-family='ui-monospace,Menlo,Consolas,monospace'";
const t=(x,y,s,sz,c,a,w)=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${c}" ${a?`text-anchor="${a}"`:""} ${w?`font-weight="${w}"`:""} ${MONO}>${s}</text>`;
const r=(x,y,w,h,f,rx,st)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx||0}" fill="${f}" ${st?`stroke="${st}"`:""}/>`;
const c=(x,y,rad,f,st)=>`<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" ${st?`stroke="${st}" stroke-width="1.5"`:""}/>`;
const ln=(x1,y1,x2,y2,col,w)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${col}" stroke-width="${w||1.5}" fill="none"/>`;
const WIN=(title,body,bg)=>`${r(0,0,400,200,"#070b12")}${r(14,12,372,176,"#0b1220",9,"#24365e")}${r(14,12,372,20,"#14203a",9)}${r(14,24,372,8,"#14203a")}${c(28,22,3.5,"#ff5f57")}${c(40,22,3.5,"#febc2e")}${c(52,22,3.5,"#28c840")}${t(200,25,title,7.5,"#8fa0c4","middle")}${bg?r(15,32,370,155,bg):""}${body}`;
const STG=["#38bdf8","#38f9d7","#ff7a1a","#a78bfa","#4ade80"];
const M={};
M["CPU-Pipeline-Simulator-Multi-Core-Cache-Coherence-"]=()=>{let g="";const names=["ADD","LW","SUB","BEQ","SW","ADD"];
 for(let i=0;i<6;i++){g+=t(112,53+i*17,names[i],6.5,"#8fa0c4","end");for(let s=0;s<5;s++){let col=s+i+(i>=3&&s>=2?1:0);if(i==2&&s==2)col=s+i+1;g+=r(116+col*19,45+i*17,17,13,STG[s],2)}}
 g+=r(116+6*19,45+2*17,17,13,"#ef4444",2)+t(116+6*19+8.5,54+2*17,"stall",4.5,"#fff","middle");
 let regs="";for(let i=0;i<8;i++)regs+=t(24,50+i*12,"R"+i+"  0x"+(i*37+9).toString(16).padStart(4,"0"),6.5,"#6ee7ff");
 const st=[["CPI",.62,"#38f9d7"],["CACHE HIT",.84,"#4ade80"],["STALLS",.28,"#ff7a1a"]].map((a,i)=>t(318,52+i*26,a[0],6,"#8fa0c4")+r(318,56+i*26,60,6,"#14203a",3)+r(318,56+i*26,60*a[1],6,a[2],3)).join("");
 return WIN("cpu_sim  |  5-stage pipeline  |  2 cores",r(20,38,76,104,"#0e1a30",5)+t(24,45,"REGISTERS",5.5,"#8fa0c4")+regs+g+st+r(24,150,72,16,"#14203a",8)+t(60,161,"MSI: core1 M",6,"#ff7a1a","middle")+r(116,150,60,16,"#38bdf8",8)+t(146,161,"STEP",6.5,"#04121f","middle","700")+r(182,150,60,16,"#14203a",8)+t(212,161,"RUN",6.5,"#8fa0c4","middle")+r(248,150,66,16,"#14203a",8)+t(281,161,"CACHE: 4x4",6,"#8fa0c4","middle")+r(318,150,60,16,"#14203a",8)+t(348,161,"CORES: 2",6,"#8fa0c4","middle"))};
M["8086-Live-32-Bit-Arithmetic-Analyzer"]=()=>WIN("EMU8086  |  arith32.asm  |  console",
 r(20,36,360,148,"#02060c",4)+[["1. ADD   2. SUB   3. MUL   4. DIV","#38f9d7"],["NUM1 HIGH:1234  LOW:5678","#e8eefc"],["NUM2 HIGH:0000  LOW:8000","#e8eefc"],["OP = MUL","#ff7a1a"],["RES3:RES2:RES1:RES0","#8fa0c4"],["0000  091A  2B3C  0000","#4ade80"],["CF=0   BORROW=0","#a78bfa"],["Again? (Y/N) _","#38f9d7"]].map((l,i)=>t(28,50+i*16,l[0],8.5,l[1])).join(""));
M["Smart-Line-Follower-and-Obstacle-Avoidance-Robot"]=()=>{let tr="M40 150C90 150 110 90 170 90S240 140 290 120S340 70 355 60";return WIN("robot telemetry  |  ESP32  |  AUTO",
 `<path d="${tr}" stroke="#1d2b4d" stroke-width="12" fill="none"/><path d="${tr}" stroke="#e8eefc" stroke-width="3" fill="none" stroke-dasharray="6 5"/>`+r(150,74,26,18,"#ff7a1a",4)+r(168,78,8,10,"#38f9d7",2)+c(184,82,0,"none")+
 `<path d="M182 78q10 4 0 8M188 74q14 8 0 16" stroke="#38f9d7" stroke-width="1.5" fill="none" opacity=".8"/>`+
 r(24,40,92,52,"#0e1a30",5)+t(30,50,"IR SENSORS",5.5,"#8fa0c4")+[0,1,2].map(i=>c(44+i*28,72,9,i==1?"#38f9d7":"#14203a","#38bdf8")+t(44+i*28,85,"LCR"[i],5.5,"#8fa0c4","middle")).join("")+
 r(296,40,84,52,"#0e1a30",5)+t(302,50,"ULTRASONIC",5.5,"#8fa0c4")+r(304,60,68,8,"#14203a",4)+r(304,60,38,8,"#4ade80",4)+t(338,82,"obstacle: clear",5.5,"#4ade80","middle")+
 r(24,150,60,18,"#38bdf8",9)+t(54,162,"AUTO",7,"#04121f","middle","700")+r(90,150,60,18,"#14203a",9)+t(120,162,"MANUAL",7,"#8fa0c4","middle")+r(250,150,130,18,"#14203a",9)+t(315,162,"EDGE GUARD: ON",6.5,"#ff7a1a","middle"))};
M["Parallel-Tic-Tac-Toe-Explorer"]=()=>{let b="";const mk=["X","O","X","","X","O","O","","X"];
 for(let i=0;i<9;i++){const x=28+(i%3)*34,y=42+Math.floor(i/3)*34;b+=r(x,y,31,31,"#14203a",4)+(mk[i]?t(x+15.5,y+22,mk[i],18,mk[i]=="X"?"#38bdf8":"#ff7a1a","middle","700"):"")}
 let bars="";[["Single",.9,"#8fa0c4"],["Pool",.45,"#38f9d7"],["Virtual",.28,"#a78bfa"]].forEach((a,i)=>{bars+=t(150,60+i*22,a[0],7,"#8fa0c4")+r(190,53+i*22,150,9,"#14203a",4)+r(190,53+i*22,150*a[1],9,a[2],4)});
 let th="";for(let i=0;i<8;i++){th+=r(150+i*29,140,25,10,i%3==0?"#38f9d7":i%3==1?"#38bdf8":"#a78bfa",3)}
 return WIN("Parallel XO Explorer  |  Swing",b+t(150,46,"EXECUTION TIME",6,"#8fa0c4")+bars+t(150,134,"LIVE THREADS",6,"#8fa0c4")+th+r(28,150,98,22,"#38bdf8",5)+t(77,164,"EXPLORE ALL",7,"#04121f","middle","700"))};
M["Arabic-English-Transformer-PR-Project-"]=()=>{let h="";for(let i=0;i<5;i++)for(let j=0;j<6;j++){const v=Math.abs(Math.sin(i*2.1+j*1.3))*(i==j||i==j-1?1:.35);h+=r(240+j*18,100+i*13,16,11,`rgba(255,122,26,${.15+v*.85})`,2)}
 return WIN("Arabic to English  |  Transformer (PyTorch)",r(24,40,170,46,"#0e1a30",5)+t(30,50,"ARABIC",5.5,"#8fa0c4")+`<text x="186" y="74" font-size="17" fill="#e8eefc" text-anchor="end" direction="rtl" font-family="Segoe UI,Tahoma,Arial,sans-serif">مرحبا بالعالم</text>`+
 r(206,40,170,46,"#0e1a30",5)+t(212,50,"ENGLISH",5.5,"#8fa0c4")+t(212,74,"Hello, world",12,"#38f9d7")+
 t(24,104,"ATTENTION",5.5,"#8fa0c4")+h+t(24,126,"loss",6,"#8fa0c4")+`<path d="M24 170C60 140 80 150 110 140S170 148 200 130" stroke="#38bdf8" stroke-width="2" fill="none"/><path d="M24 172C60 150 90 158 120 150S170 156 200 146" stroke="#ff7a1a" stroke-width="2" fill="none"/>`+t(24,182,"train / val",6,"#8fa0c4"))};
M["Blood-Cell-Detection-CV"]=()=>{let s="";const P=[[50,60],[88,52],[124,70],[70,98],[110,112],[150,96],[190,60],[232,70],[200,108],[170,138],[130,150],[84,142],[250,120],[40,130]];
 P.forEach(([x,y])=>{s+=c(x,y,13,"rgba(239,68,68,.55)","#b91c1c")+c(x,y,5,"rgba(120,20,30,.5)")+r(x-15,y-15,30,30,"none",2,"#4ade80").replace('fill="none"','fill="none" stroke-width="1.2"')});
 s+=c(214,138,19,"rgba(124,58,237,.8)","#4c1d95")+r(193,117,42,42,"none",2,"#38bdf8").replace('fill="none"','fill="none" stroke-width="1.4"');
 s+=c(268,60,19,"rgba(124,58,237,.8)","#4c1d95")+r(247,39,42,42,"none",2,"#38bdf8").replace('fill="none"','fill="none" stroke-width="1.4"');
 return WIN("BCCD  |  detection overlay  |  OpenCV",r(15,32,290,155,"#e7c9d6")+s+r(310,40,70,60,"#0e1a30",5)+t(316,52,"RBC  "+P.length,7,"#ef4444")+t(316,66,"WBC  2",7,"#a78bfa")+t(316,80,"method: Otsu",5.5,"#8fa0c4")+t(316,92,"vs ground truth",5.5,"#8fa0c4")+r(310,108,70,18,"#38bdf8",5)+t(345,120,"COMPARE",6.5,"#04121f","middle","700"))};
M["An-Intelligent-Connect-Four-Player"]=()=>{let b=r(24,38,196,144,"#1d4ed8",8);const f={"5,2":1,"5,3":2,"4,3":1,"5,4":1,"4,2":2,"3,3":2,"5,1":2,"4,4":2,"3,4":1,"2,4":2};
 for(let rr=0;rr<6;rr++)for(let cc=0;cc<7;cc++){const k=rr+","+cc,v=f[k];b+=c(40+cc*26,52+rr*22,9,v==1?"#dc2626":v==2?"#facc15":"#0b1220")}
 return WIN("Connect 4  |  Harry Potter Edition",b+t(238,50,"AI OPPONENT",6,"#8fa0c4")+["Minimax","Alpha-Beta","Heuristic"].map((a,i)=>r(238,56+i*20,130,15,i==1?"#facc15":"#14203a",7)+t(303,66.5+i*20,a,6.5,i==1?"#1a1300":"#8fa0c4","middle")).join("")+t(238,128,"DIFFICULTY",6,"#8fa0c4")+["Easy","Medium","Hard"].map((a,i)=>r(238+i*44,134,40,15,i==2?"#ff7a1a":"#14203a",7)+t(258+i*44,144.5,a,6,i==2?"#1a0d00":"#8fa0c4","middle")).join("")+t(238,168,"search depth 7",6.5,"#38f9d7"))};
M["CS50AI-Projects"]=()=>{let g="";const n=["search","knowledge","uncertainty","optimize","learning","neural","language"];
 n.forEach((a,i)=>{const x=24+(i%4)*68,y=40+Math.floor(i/4)*50;g+=r(x,y,62,44,"#0e1a30",5,"#24365e")+t(x+31,y+17,"P"+i,11,"#38f9d7","middle","700")+t(x+31,y+34,a,6,"#8fa0c4","middle")});
 return WIN("CS50AI  |  7 projects",g+r(298,40,82,94,"#0e1a30",5,"#ff7a1a")+t(339,62,"CERTIFICATE",6,"#ff7a1a","middle","700")+t(339,80,"CS50",13,"#e8eefc","middle","700")+t(339,94,"Intro to AI",6,"#8fa0c4","middle")+t(339,104,"with Python",6,"#8fa0c4","middle")+c(339,120,6,"#ff7a1a")+r(24,148,356,22,"#14203a",6)+t(34,162,">>> python minesweeper.py   # graded: passed",7.5,"#4ade80"))};
M["Computer-Network"]=()=>{const R=[[80,70],[320,70],[80,148],[320,148]],lab=["Administration","Engineering","CS &amp; IT","Medicine"],col=["#38bdf8","#38f9d7","#ff7a1a","#a78bfa"];
 let s=ln(200,110,80,70,"#3a4f80",2)+ln(200,110,320,70,"#3a4f80",2)+ln(200,110,80,148,"#3a4f80",2)+ln(200,110,320,148,"#3a4f80",2)+c(200,110,13,"#0e1a30","#38bdf8")+t(200,113,"CORE",5,"#38bdf8","middle");
 R.forEach(([x,y],i)=>{s+=r(x-14,y-10,28,20,"#0e1a30",4,col[i])+t(x,y+3,"R"+(i+1),7,col[i],"middle","700");const sx=x<200?x-42:x+42;s+=ln(x,y,sx,y,"#3a4f80",1.5)+r(sx-9,y-6,18,12,"#14203a",3,col[i]);for(let k=0;k<3;k++){const py=y-18+k*18,px=sx+(x<200?-24:24);s+=ln(sx,y,px,py,"#3a4f80",1)+r(px-5,py-4,10,8,col[i],2)}s+=t(x,y+(y<100?-18:26),lab[i],6,"#8fa0c4","middle")});
 return WIN("Packet Tracer  |  Campus network  |  VLSM + VLAN + RIP",s)};
M["Operating-Systems-Linux-Tasks"]=()=>{let g="";const rows=[["P1",[0,3,"#38bdf8"],[9,3,"#38bdf8"]],["P2",[3,3,"#38f9d7"],[12,2,"#38f9d7"]],["P3",[6,3,"#ff7a1a"]]];
 rows.forEach((row,i)=>{g+=t(120,70+i*20,row[0],7,"#8fa0c4","end");for(let k=1;k<row.length;k++){const [s,w,col]=row[k];g+=r(126+s*17,60+i*20,w*17,14,col,3)}});
 return WIN("bash  |  ~/os-tasks",r(20,36,360,148,"#02060c",4)+t(28,50,"$ ./scheduler --policy rr --quantum 3",7.5,"#38f9d7")+g+t(28,126,"$ ./fork_tree",7.5,"#38f9d7")+t(28,140,"parent(1000) -> child(1001) -> child(1002)",7,"#e8eefc")+t(28,154,"pipe: child wrote 24 bytes",7,"#8fa0c4")+t(28,168,"$ _",7.5,"#38f9d7"))};
M["PL2-Course-Management-System-Java-GUI-"]=()=>WIN("Course Management System  |  Java Swing",
 r(24,40,110,92,"#0e1a30",5)+t(79,54,"LOGIN",7,"#8fa0c4","middle")+r(32,60,94,14,"#14203a",3)+t(36,70,"username",6,"#51618a")+r(32,80,94,14,"#14203a",3)+t(36,90,"********",6,"#51618a")+r(32,102,94,16,"#38bdf8",4)+t(79,113,"Sign in",7,"#04121f","middle","700")+
 r(144,40,236,18,"#14203a",4)+["Courses","Enrolled","Admin"].map((a,i)=>t(176+i*76,52,a,7,i==0?"#38f9d7":"#8fa0c4","middle")).join("")+
 [["CS101","Intro to Programming","Open"],["OOP2","Object-Oriented Design","Open"],["DB201","Databases","Full"],["NET1","Networks","Open"]].map((a,i)=>r(144,64+i*20,236,17,"#0e1a30",3)+t(150,75.5+i*20,a[0],6.5,"#ff7a1a")+t(190,75.5+i*20,a[1],6.5,"#e8eefc")+t(374,75.5+i*20,a[2],6.5,a[2]=="Full"?"#ef4444":"#4ade80","end")).join("")+
 r(144,146,70,18,"#38bdf8",4)+t(179,158,"Enroll",7,"#04121f","middle","700")+t(24,150,"role: Student",6.5,"#8fa0c4"));
M["Hospital-IT"]=()=>WIN("Hospital  |  Doctors and appointments",
 [["Dr. A. Hassan","Cardiology"],["Dr. M. Salem","Pediatrics"],["Dr. N. Fathy","Dermatology"]].map((d,i)=>{const x=24+i*120;return r(x,40,112,104,"#0e1a30",6,"#24365e")+c(x+56,62,14,["#38bdf8","#38f9d7","#a78bfa"][i])+t(x+56,92,d[0],7,"#e8eefc","middle","700")+t(x+56,104,d[1],6,"#8fa0c4","middle")+["09:00","10:30","12:00"].map((h,k)=>r(x+8+k*34,114,31,14,k==1?"#ff7a1a":"#14203a",4)+t(x+23.5+k*34,124,h,5.5,k==1?"#1a0d00":"#8fa0c4","middle")).join("")}).join("")+r(24,152,356,22,"#14203a",6)+t(34,166,"Filter by specialty:  All   Cardiology   Pediatrics   Dermatology",7,"#8fa0c4"));
M["IS-Course-Project"]=()=>WIN("main.py  |  data.json",
 r(20,36,86,148,"#0e1a30",3)+["📁 project","  main.py","  data.json","  notes/","  README.md"].map((a,i)=>t(26,50+i*16,a.replace(/[^\x00-\x7F]/g,"+"),7,i==1?"#38f9d7":"#8fa0c4")).join("")+
 r(110,36,270,148,"#060b16",3)+[["import os, json","#a78bfa"],["with open('data.json') as f:","#e8eefc"],["    data = json.load(f)","#e8eefc"],["for name in os.listdir('.'):","#38bdf8"],["    print(name)","#e8eefc"],["json.dump(data, out, indent=2)","#ff7a1a"]].map((l,i)=>t(118,52+i*16,l[0],7.5,l[1])).join(""));
M["birthday-cake-candles-python"]=()=>{const h=[4,4,2,1];let s="";h.forEach((v,i)=>{const x=60+i*36,y=118-v*14;s+=r(x,y,8,v*14,i<2?"#facc15":"#e8eefc",2)+`<path d="M${x+4} ${y-12}q-5 6 0 10q5-4 0-10z" fill="${i<2?"#ff7a1a":"#8fa0c4"}"/>`});
 return WIN("candles.py  |  output",r(34,118,150,34,"#c0396b",6)+r(34,118,150,8,"#f9a8d4",3)+s+t(206,60,"candles = [4, 4, 2, 1]",8,"#e8eefc")+t(206,84,"the_tallest_candles -> 4",8,"#38f9d7")+t(206,100,"num_of_them -> 2",8,"#facc15")+t(206,116,"symmetric -> False",8,"#a78bfa")+r(206,130,86,18,"#38bdf8",5)+t(249,142,"RUN",7.5,"#04121f","middle","700"))};
M["Marsad"]=()=>{let rows="";const F=[["HIGH","Missing CSP header","#ef4444"],["MED","Inline script handler","#ff7a1a"],["MED","Cookie without Secure","#ff7a1a"],["LOW","Outdated library","#facc15"],["INFO","robots.txt found","#38bdf8"]];
 F.forEach((f,i)=>{rows+=r(24,66+i*21,250,17,"#0e1a30",4)+r(28,70+i*21,30,9,f[2],3)+t(43,77+i*21,f[0],5.5,"#04121f","middle","700")+t(66,77+i*21,f[1],7,"#d7e3ff")});
 let ring="";const C=2*Math.PI*26;ring=c(335,92,26,"none","#14203a")+`<circle cx="335" cy="92" r="26" fill="none" stroke="#38f9d7" stroke-width="7" stroke-dasharray="${C*.72} ${C}" transform="rotate(-90 335 92)"/>`+t(335,95,"72",13,"#e8f4ff","middle","700")+t(335,130,"SCORE",5.5,"#8fa0c4","middle");
 return WIN("marsad  |  project review  |  EN",r(24,38,86,16,"#14203a",8)+t(67,49,"report.html",6.5,"#6ee7ff","middle")+r(116,38,70,16,"#38bdf8",8)+t(151,49,"RUN 100 CHECKS",5.5,"#04121f","middle","700")+t(378,49,"MARSAD",8,"#38f9d7","end","700")+rows+ring+r(24,176,60,0,"#000")+r(300,150,70,16,"#14203a",8)+t(335,161,"EXPORT PDF",6,"#8fa0c4","middle"))};
M["Tashkeel-AI"]=()=>{const AR="font-family='Amiri,Noto Naskh Arabic,Segoe UI,Tahoma,serif'";
 const ta=(x,y,s,sz,col)=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${col}" text-anchor="end" direction="rtl" ${AR}>${s}</text>`;
 return WIN("tashkeel_web  |  localhost:8765  |  playground",
  t(30,50,"INPUT",6,"#8fa0c4")+r(24,54,352,34,"#0e1a30",5)+ta(366,77,"\u0630\u0647\u0628 \u0627\u0644\u0637\u0627\u0644\u0628 \u0625\u0644\u0649 \u0627\u0644\u0645\u062f\u0631\u0633\u0629",16,"#d7e3ff")+
  r(24,96,70,16,"#38bdf8",8)+t(59,107,"DIACRITISE",6,"#04121f","middle","700")+r(100,96,84,16,"#14203a",8)+t(142,107,"strip existing marks",5.5,"#8fa0c4","middle")+
  t(30,128,"OUTPUT",6,"#8fa0c4")+r(24,132,352,34,"#0e1a30",5,"#38f9d7")+ta(366,155,"\u0630\u064e\u0647\u064e\u0628\u064e \u0627\u0644\u0637\u064e\u0651\u0627\u0644\u0650\u0628\u064f \u0625\u0650\u0644\u064e\u0649 \u0627\u0644\u0652\u0645\u064e\u062f\u0652\u0631\u064e\u0633\u064e\u0629\u0650",16,"#38f9d7")+
  r(300,172,76,10,"#14203a",5)+t(338,179.5,"valid output",5,"#4ade80","middle"))};
window.CONCEPT=function(name){return M[name]?`<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Concept preview">${M[name]()}</svg>`:null};
})();
