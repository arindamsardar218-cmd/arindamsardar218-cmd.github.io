(()=>{
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const q=s=>document.querySelector(s),rnd=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
const mk=(tag,html,cls)=>{const e=document.createElement(tag);e.innerHTML=html;if(cls)e.className=cls;return e};

/* ---- experience counter and timeline ---- */
const start=new Date((C.joined||"2023-06-26")+"T00:00:00"),now=new Date();
let y=now.getFullYear()-start.getFullYear(),m=now.getMonth()-start.getMonth(),d=now.getDate()-start.getDate();
if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate();d=Math.max(d,0)}
if(m<0){y--;m+=12}
q("#ey").textContent=y;q("#em").textContent=m;q("#ed").textContent=d;
q("#since").textContent=start.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
const mon=(a,b)=>a*12+b-1,first=mon(start.getFullYear(),start.getMonth()+1),today=mon(now.getFullYear(),now.getMonth()+1),span=today-first+1;
[["Star Agribazaar",mon(2026,7),today,"Jul 2026 - now"],["Semantic Technologies",mon(2026,1),mon(2026,6),"Jan - Jun 2026"],["RMSI Cropalytics",mon(2023,10),mon(2025,12),"Oct 2023 - Dec 2025"],["CyberSwift",first,mon(2023,9),"Jun - Oct 2023"]].forEach(([n,a,b,t])=>{
 q("#gantt").append(mk("div",`<div class="gl"><span>${n}</span><span>${t}</span></div><div class="gt"><i style="--x:${100*(a-first)/span}%;--w2:${100*(b-a+1)/span}%"></i></div>`))});

/* ---- accuracy gauges and per-class chart ---- */
q("#gauges").innerHTML='<h3>🎯 Model scores</h3><div class="gauges">'+[["Overall",73.44,"73.4%","#22d3a6"],["Kappa",69.2,"0.692","#4f8cff"],["Macro F1",68.2,"0.682","#f5a524"]].map(([n,p,t,c])=>
`<figure><svg viewBox="0 0 100 100" role="img" aria-label="${n} ${t}"><circle cx="50" cy="50" r="42" stroke="#0a101c"/><circle class="v" cx="50" cy="50" r="42" stroke="${c}" pathLength="100" transform="rotate(-90 50 50)" style="--p:${p}"/><text x="50" y="56" text-anchor="middle" fill="#e6edf7" font-size="17">${t}</text></svg><figcaption>${n}</figcaption></figure>`).join("")+"</div>";
q("#pacc").innerHTML='<h3>📈 Per-class accuracy</h3><p><span style="color:#22d3a6">■</span> user\'s <span style="color:#4f8cff">■</span> producer\'s</p><div class="cols">'+[["🌳","Tree cover",82.8,79.2],["🌿","Shrubland",74.9,69.1],["🌱","Grassland",68.2,61.9],["🌾","Cropland",67,77.3],["🏙️","Built-up",86.9,90.9],["🏜️","Bare",61,77.5],["💧","Water",77.1,83.9],["🪷","Wetland",81.1,10.4]].map(([i,n,u,p])=>
`<div title="${n}: user's ${u}%, producer's ${p}%"><i style="--h:${u}%"></i><i style="--h:${p}%"></i><span>${i}</span></div>`).join("")+"</div>";

/* ---- project mix chart ---- */
const counts={};P.forEach(p=>counts[p[0]]=(counts[p[0]]||0)+1);const top=Math.max(...Object.values(counts));
q("#mix").innerHTML="<h3>📊 Projects by theme</h3>";
Object.entries(counts).forEach(([k,v],i)=>q("#mix").append(mk("div",`<span>${ICON[k]} ${k}</span><em style="--v:${100*v/top}%;--c:${["#22d3a6","#4f8cff","#f5a524","#f096ff"][i%4]}"></em><b>${v} projects</b>`,"row")));

/* ---- animated space background ---- */
q("#yrs").textContent=y+"+";
(C.photos||[]).slice(0,2).forEach((p,i)=>{document.querySelectorAll("#space i")[i].style.backgroundImage=`url("${p.src}")`});
q("#credit").textContent="Background images: "+(C.photos||[]).map(p=>p.credit).join("; ");

/* ---- videos ---- */
(C.videos||[]).forEach(v=>{const card=mk("div","<h3></h3><video controls playsinline preload=\"metadata\"></video>","card");
 card.querySelector("h3").textContent="🎬 "+v.title;const el=card.querySelector("video");el.poster=v.poster||"";el.src=v.file;
 el.onplay=()=>document.querySelectorAll("video").forEach(o=>o!==el&&o.pause());q("#vids").append(card)});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));

/* ---- canvas helpers: size to element, animate only while visible ---- */
function scene(cv,draw,onsize){const x=cv.getContext("2d");let w=0,h=0,on=false,id=0;
 const size=()=>{const r=cv.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;cv.width=w*k;cv.height=h*k;x.setTransform(k,0,0,k,0,0);onsize&&onsize(w,h);draw(x,w,h,performance.now())};
 const loop=t=>{draw(x,w,h,t);id=requestAnimationFrame(loop)};
 new ResizeObserver(size).observe(cv);
 new IntersectionObserver(e=>{on=e[0].isIntersecting;cancelAnimationFrame(id);if(on&&!calm)id=requestAnimationFrame(loop)}).observe(cv)}

/* ---- background: galaxy, stars, asteroids, meteors ---- */
let stars=[],arms=[],rocks=[];
scene(q("#sky"),(x,w,h,t)=>{
 x.clearRect(0,0,w,h);
 const gx=w*.8,gy=h*.3,R=Math.min(w,h)*.55;
 const g=x.createRadialGradient(gx,gy,0,gx,gy,R);g.addColorStop(0,"#7a5cff40");g.addColorStop(.35,"#2b4ea81c");g.addColorStop(1,"#0000");x.fillStyle=g;x.fillRect(0,0,w,h);
 arms.forEach(([r,a,s,c])=>{const b=a+t*.00003*(1.6-r);x.fillStyle=c;x.globalAlpha=.6*(1-r*.7);x.fillRect(gx+Math.cos(b)*r*R,gy+Math.sin(b)*r*R*.45,s,s)});
 x.fillStyle="#cfe3ff";stars.forEach(([a,b,s])=>{x.globalAlpha=.25+.4*Math.abs(Math.sin(t/1400+a));x.beginPath();x.arc(a,b,s,0,TAU);x.fill()});
 x.globalAlpha=.55;x.fillStyle="#6f7890";
 rocks.forEach(o=>{const px=(o.x+t*o.v)%(w+80)-40,py=(o.y+t*o.v*.25)%(h+80)-40;x.beginPath();
  o.shape.forEach((k,i)=>{const a=i/o.shape.length*TAU+t*o.spin;x.lineTo(px+Math.cos(a)*o.r*k,py+Math.sin(a)*o.r*k)});x.fill()});
 const f=(t%5200)/900;if(f<1&&!calm){const sx=w*(.15+.6*((Math.floor(t/5200)*.37)%1)),px=sx+f*w*.3,py=h*.08+f*h*.25;
  const l=x.createLinearGradient(px-90,py-55,px,py);l.addColorStop(0,"#0000");l.addColorStop(1,"#fff");x.globalAlpha=1-f;x.strokeStyle=l;x.lineWidth=2;x.beginPath();x.moveTo(px-90,py-55);x.lineTo(px,py);x.stroke()}
 x.globalAlpha=1;
},(w,h)=>{
 stars=Array.from({length:Math.min(170,w/7)},()=>[rnd(0,w),rnd(0,h),rnd(.3,1.5)]);
 arms=Array.from({length:w<700?450:900},(_,i)=>{const r=Math.pow(Math.random(),.7);return[r,(i%3)*TAU/3+r*5+rnd(-.25,.25),rnd(.6,2),["#b9a6ff","#8fd6ff","#ffffff","#ffd9a0"][i%4]]});
 rocks=Array.from({length:w<700?5:10},()=>({x:rnd(0,w),y:rnd(0,h),r:rnd(3,11),v:rnd(.006,.022),spin:rnd(-.0008,.0008),shape:Array.from({length:8},()=>rnd(.6,1.15))}));
});

/* ---- Earth centred on India, with the ISS ---- */
const rad=Math.PI/180;
scene(q("#globe"),(x,w,h,t)=>{
 x.clearRect(0,0,w,h);const cx=w/2,cy=h/2,R=w*.36;
 const lon0=(80+(calm?0:18*Math.sin(t/7000)))*rad,lat0=18*rad,s0=Math.sin(lat0),c0=Math.cos(lat0);
 const proj=(lon,lat)=>{const l=lon*rad-lon0,f=lat*rad,cf=Math.cos(f),sf=Math.sin(f);return[cx+R*cf*Math.sin(l),cy-R*(c0*sf-s0*cf*Math.cos(l)),s0*sf+c0*cf*Math.cos(l)]};
 const a=calm?.6:t/2600,ix=cx+Math.cos(a)*R*1.32,iy=cy+Math.sin(a)*R*.42+Math.cos(a)*R*.3,front=Math.sin(a)>0;
 const iss=()=>{x.save();x.translate(ix,iy);x.rotate(-.25);const k=w/440;x.scale(k,k);
  x.fillStyle="#4f8cff";[-30,-18,12,24].forEach(o=>x.fillRect(o,-13,8,26));
  x.fillStyle="#cfd8e8";x.fillRect(-32,-2,64,4);x.fillRect(-7,-6,14,12);x.fillStyle="#f5a524";x.fillRect(-3,-12,6,24);x.restore();
  x.fillStyle="#e6edf7";x.font="11px ui-monospace,monospace";x.textAlign="center";x.fillText("ISS",ix,iy-18*k)};
 x.strokeStyle="#4f8cff55";x.setLineDash([3,6]);x.beginPath();for(let i=0;i<=90;i++){const b=i/90*TAU;x.lineTo(cx+Math.cos(b)*R*1.32,cy+Math.sin(b)*R*.42+Math.cos(b)*R*.3)}x.stroke();x.setLineDash([]);
 if(!front)iss();
 let g=x.createRadialGradient(cx,cy,R*.95,cx,cy,R*1.18);g.addColorStop(0,"#4f8cff66");g.addColorStop(1,"#4f8cff00");x.fillStyle=g;x.beginPath();x.arc(cx,cy,R*1.18,0,TAU);x.fill();
 g=x.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);g.addColorStop(0,"#1d5f9e");g.addColorStop(.7,"#0c2c55");g.addColorStop(1,"#061327");x.fillStyle=g;x.beginPath();x.arc(cx,cy,R,0,TAU);x.fill();
 const L=window.LAND||[],s=Math.max(1.2,R/75);
 for(let i=0;i<L.length;i+=2){const[px,py,z]=proj(L[i],L[i+1]);if(z<=0)continue;const india=L[i]>68&&L[i]<97&&L[i+1]>7&&L[i+1]<36;x.globalAlpha=.3+.7*z;x.fillStyle=india?"#8fffd9":"#2fae8c";x.fillRect(px-s/2,py-s/2,s,s)}
 x.globalAlpha=1;
 const[mx,my,mz]=proj(77.03,28.46);if(mz>0){const p=(t%1600)/1600;x.strokeStyle="#f5a524";x.globalAlpha=1-p;x.beginPath();x.arc(mx,my,4+p*16,0,TAU);x.stroke();x.globalAlpha=1;x.fillStyle="#f5a524";x.beginPath();x.arc(mx,my,4,0,TAU);x.fill();
  x.fillStyle="#fff";x.font="bold 13px system-ui";x.textAlign="left";x.fillText("India",mx+9,my-7)}
 if(front)iss();
});

/* ---- solar system with asteroid belt ---- */
const planets=[["Mercury",.14,3,"#b9b4ad",88],["Venus",.21,5,"#e8c27a",225],["Earth",.29,5.5,"#4f8cff",365],["Mars",.37,4,"#e2674a",687],["Jupiter",.62,12,"#d9a679",4333],["Saturn",.76,10,"#e6cf8b",10759],["Uranus",.88,7,"#8fe3e8",30687],["Neptune",.98,7,"#5b73e8",60190]];
const belt=Array.from({length:260},()=>[rnd(.44,.53),rnd(0,TAU),rnd(.6,2)]);
scene(q("#solar"),(x,w,h,t)=>{
 x.clearRect(0,0,w,h);const cx=w/2,cy=h/2,rx=w*.47,ry=h*.43,k=Math.max(.6,Math.min(1,w/900));
 const g=x.createRadialGradient(cx,cy,0,cx,cy,34*k);g.addColorStop(0,"#fff6c4");g.addColorStop(.4,"#ffb020");g.addColorStop(1,"#ff802000");x.fillStyle=g;x.beginPath();x.arc(cx,cy,34*k,0,TAU);x.fill();
 x.fillStyle="#8b93a8";belt.forEach(([r,a,s])=>{const b=a+t*.00006;x.fillRect(cx+Math.cos(b)*rx*r,cy+Math.sin(b)*ry*r,s,s)});
 planets.forEach(([n,r,s,c,days],i)=>{x.strokeStyle="#4f8cff30";x.beginPath();x.ellipse(cx,cy,rx*r,ry*r,0,0,TAU);x.stroke();
  const a=i*2.1+t*.0009*Math.pow(365/days,.5),px=cx+Math.cos(a)*rx*r,py=cy+Math.sin(a)*ry*r;
  x.fillStyle=c;x.beginPath();x.arc(px,py,s*k,0,TAU);x.fill();
  if(n==="Saturn"){x.strokeStyle=c;x.beginPath();x.ellipse(px,py,s*k*2,s*k*.6,-.3,0,TAU);x.stroke()}
  if(w>600||n==="Earth"){x.fillStyle="#94a6c4";x.font="11px system-ui";x.textAlign="center";x.fillText(n,px,py+s*k+13)}});
});
})();
