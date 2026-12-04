(() => {
const D = window.KRISHNA_DATA;
const $ = (q, el=document) => el.querySelector(q);
const $$ = (q, el=document) => [...el.querySelectorAll(q)];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));

function nav(){
  const btn=$('.mobile-toggle'); const links=$('.nav-links');
  if(btn&&links) btn.addEventListener('click',()=>links.classList.toggle('open'));
  const here=location.pathname.split('/').pop()||'index.html';
  $$('.nav-links a').forEach(a=>{const h=a.getAttribute('href').split('#')[0]||'index.html'; if(h===here) a.classList.add('active')});
}

function fitCanvas(canvas){
  const r=canvas.getBoundingClientRect(); const d=Math.min(devicePixelRatio||1,2);
  const w=Math.max(1,Math.round(r.width*d)), h=Math.max(1,Math.round(r.height*d));
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
  return {ctx:canvas.getContext('2d'),w,h,d};
}

function seeded(seed=7){let s=seed>>>0;return()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)}

function heroField(){
  const c=$('#fieldCanvas'); if(!c) return;
  const rand=seeded(1729), N=42;
  let x=Array.from({length:N},()=>rand()*2-1), W=[];
  for(let i=0;i<N;i++){W[i]=[];for(let j=0;j<N;j++)W[i][j]=(rand()*2-1)*(rand()<.13?0.22:0)}
  let mx=0,my=0,trail=[],t=0;
  window.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
  function frame(){
    const {ctx,w,h,d}=fitCanvas(c);t+=.015;
    const input=.75*mx+.35*Math.sin(t*.7)+.25*my;
    const next=new Array(N);
    for(let i=0;i<N;i++){let s=0;for(let j=0;j<N;j++)s+=W[i][j]*x[j];next[i]=.82*x[i]+.18*Math.tanh(s+(i%5===0?input:0)+Math.sin(t+i*.31)*.03)}
    x=next;
    const px=w*.73 + (x[3]*.14+x[11]*.08)*w;
    const py=h*.47 + (x[7]*.16+x[19]*.05)*h;
    trail.push([px,py]);if(trail.length>210)trail.shift();
    ctx.clearRect(0,0,w,h);
    const grad=ctx.createRadialGradient(px,py,0,px,py,Math.min(w,h)*.45);grad.addColorStop(0,'rgba(110,231,231,.08)');grad.addColorStop(1,'rgba(110,231,231,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    ctx.lineWidth=1*d;ctx.strokeStyle='rgba(110,231,231,.30)';ctx.beginPath();trail.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.stroke();
    for(let k=0;k<15;k++){const i=(k*7)%N;const a=(k/15)*Math.PI*2+t*.08;const rr=(.10+.11*(x[i]+1)/2)*Math.min(w,h);const nx=px+Math.cos(a)*rr, ny=py+Math.sin(a)*rr;ctx.fillStyle=`rgba(159,247,240,${.10+.22*Math.abs(x[i])})`;ctx.beginPath();ctx.arc(nx,ny,(1.1+2.6*Math.abs(x[i]))*d,0,Math.PI*2);ctx.fill();if(k%3===0){ctx.strokeStyle='rgba(110,231,231,.08)';ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(nx,ny);ctx.stroke()}}
    ctx.fillStyle='rgba(238,242,240,.82)';ctx.beginPath();ctx.arc(px,py,2.2*d,0,Math.PI*2);ctx.fill();
    requestAnimationFrame(frame)
  } frame();
}

function renderPrograms(){
  const el=$('#programGrid'); if(!el) return;
  el.innerHTML=D.researchPrograms.map(p=>`<article class="program" id="${p.id}"><div class="program-num">${p.index} / RESEARCH PROGRAMME</div><div class="program-symbol">${p.symbol}</div><h3>${p.title}</h3><h4>${p.subtitle}</h4><p>${p.body}</p><div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div></article>`).join('');
}

function atlas(){
  const svg=$('#researchAtlas'); if(!svg) return;
  const panel=$('#atlasPanel');
  const nodes=[
    {id:'k',label:'KRISHNA',x:.50,y:.49,r:34,c:'cyan',desc:'Quantum AI researcher across learning, control, hybrid systems, scientific ML and quantum technology policy.',tags:['QuantumAI','Research','Systems']},
    {id:'qrc',label:'QRC',x:.30,y:.30,r:29,c:'cyan',desc:'Quantum reservoir computing: temporal representation, memory, readout design, architecture search and applications.',tags:['NARMA','EEG','PDE','HEP','Architecture Search']},
    {id:'control',label:'CONTROL',x:.70,y:.28,r:22,c:'violet',desc:'Physics-constrained trajectory learning and feedback control for continuously measured quantum systems.',tags:['Kraus Maps','Belief RL','Open Systems']},
    {id:'sciml',label:'SCI ML',x:.26,y:.66,r:21,c:'green',desc:'Physics-informed learning for inverse problems, reduced-order PDE forecasting and scientific dynamics.',tags:['PINNs','PDEs','Brownian Motion']},
    {id:'hybrid',label:'HYBRID',x:.73,y:.61,r:19,c:'amber',desc:'Hybrid quantum-classical optimization, sampling and error-mitigation workflows.',tags:['Bayesian Optimization','Sampling','QEM']},
    {id:'policy',label:'POLICY',x:.51,y:.80,r:23,c:'amber',desc:'Quantum ecosystems, supply chains, state capabilities and Indian technology policy.',tags:['QETCI','India','Value Chains']},
    {id:'finance',label:'FINANCE',x:.88,y:.79,r:14,c:'amber',desc:'An emerging direction connecting finance training with uncertainty, resource allocation and deep-tech decision systems.',tags:['MBA Finance','Uncertainty','Allocation']},
    {id:'bio',label:'BIO',x:.10,y:.25,r:11,c:'green',desc:'Quantum and quantum-inspired learning applied to biometrics, drug design and EEG.',tags:['Drug Design','Face','EEG']},
    {id:'hep',label:'HEP',x:.08,y:.54,r:11,c:'violet',desc:'Temporal forecasting and quantum-computing research motivated by high-energy physics data and workflows.',tags:['QIntern','CHEP','Forecasting']},
    {id:'net',label:'NETWORKS',x:.89,y:.44,r:12,c:'cyan',desc:'Distributed quantum computing, routing, scheduling and quantum-network resource allocation.',tags:['QiOpt4QNet','DQC']}
  ];
  const edges=[['k','qrc'],['k','control'],['k','sciml'],['k','hybrid'],['k','policy'],['qrc','bio'],['qrc','hep'],['control','net'],['hybrid','net'],['policy','finance'],['sciml','qrc']];
  const colors={cyan:'#6ee7e7',violet:'#b8a8ff',green:'#93e6a5',amber:'#f1bf6b'};
  function draw(){
    const w=svg.clientWidth||700,h=svg.clientHeight||590; svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    svg.innerHTML=`<defs><filter id="glow"><feGaussianBlur stdDeviation="5" result="c"/><feMerge><feMergeNode in="c"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
    edges.forEach(([a,b])=>{const A=nodes.find(n=>n.id===a),B=nodes.find(n=>n.id===b);svg.insertAdjacentHTML('beforeend',`<line x1="${A.x*w}" y1="${A.y*h}" x2="${B.x*w}" y2="${B.y*h}" stroke="rgba(180,210,214,.13)" stroke-width="1"/>`)});
    nodes.forEach(n=>{const x=n.x*w,y=n.y*h;svg.insertAdjacentHTML('beforeend',`<g class="atlas-node" data-id="${n.id}" tabindex="0"><circle cx="${x}" cy="${y}" r="${n.r+12}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${n.r}" fill="rgba(9,12,15,.95)" stroke="${colors[n.c]}" stroke-opacity=".58" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${Math.max(3,n.r*.12)}" fill="${colors[n.c]}" fill-opacity=".78" filter="url(#glow)"/><text x="${x}" y="${y+n.r+19}" text-anchor="middle" fill="rgba(220,230,232,.76)" font-family="monospace" font-size="10" letter-spacing="1">${n.label}</text></g>`)});
    $$('.atlas-node',svg).forEach(g=>{const activate=()=>{const n=nodes.find(x=>x.id===g.dataset.id);panel.innerHTML=`<div><div class="kicker">Research state / ${n.label}</div><h3>${n.label==='KRISHNA'?'Research state':n.label}</h3><p>${n.desc}</p><div class="atlas-tags">${n.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div></div><div class="atlas-legend"><span><i style="background:var(--cyan)"></i>learning / systems</span><span><i style="background:var(--violet)"></i>dynamics / control</span><span><i style="background:var(--amber)"></i>translation / decision</span></div>`};g.addEventListener('mouseenter',activate);g.addEventListener('focus',activate);g.addEventListener('click',activate)});
  } draw(); new ResizeObserver(draw).observe(svg);
}

function renderOutputs(){
  const featured=$('#featuredOutputs'); if(featured) featured.innerHTML=D.outputs.filter(o=>o.featured).slice(0,12).map(outputCard).join('');
  const full=$('#fullOutputs'); if(full) buildFullOutputs('all');
  const filters=$('#outputFilters'); if(filters){$$('button',filters).forEach(b=>b.addEventListener('click',()=>{$$('button',filters).forEach(x=>x.classList.remove('active'));b.classList.add('active');buildFullOutputs(b.dataset.filter)}))}
}
function statusClass(s){return s==='preprint'?'status-preprint':s==='accepted'?'status-accepted':s==='presented'?'status-presented':''}
function outputCard(o){return `<article class="output-card"><div><div class="output-meta"><span><i class="status-dot ${statusClass(o.status)}"></i>${o.status}</span><span>${o.year} · ${o.type}</span></div><h3>${o.title}</h3><div class="venue">${o.venue}</div><p class="note">${o.note}</p></div><div class="output-actions"><a href="${o.href}" target="_blank" rel="noopener">${o.recordLabel||"PUBLIC RECORD"} ↗</a>${(o.links||[]).map(l=>`<a href="${l.href}" target="_blank" rel="noopener">${l.label} ↗</a>`).join("")}${o.code?`<a href="${o.code}" target="_blank" rel="noopener">CODE ↗</a>`:''}</div></article>`}
function buildFullOutputs(filter){
  const el=$('#fullOutputs'); if(!el)return; const arr=D.outputs.filter(o=>filter==='all'||o.type===filter||o.status===filter||o.theme===filter).sort((a,b)=>b.year-a.year||a.title.localeCompare(b.title));
  el.innerHTML=arr.map(o=>`<article class="full-output-row" id="${o.id}"><div class="year">${o.year}</div><div class="kind"><i class="status-dot ${statusClass(o.status)}"></i>${o.status}<br>${o.type}</div><div><h3>${o.title}</h3><p>${o.venue}</p><p style="margin-top:6px">${o.authors}</p><p style="margin-top:8px">${o.note}</p></div><div class="links"><a href="${o.href}" target="_blank">${o.recordLabel||"record"} ↗</a>${(o.links||[]).map(l=>`<a href="${l.href}" target="_blank" rel="noopener">${l.label} ↗</a>`).join("")}${o.code?`<a href="${o.code}" target="_blank">code ↗</a>`:''}</div></article>`).join('') || '<p class="dim">No public outputs in this filter.</p>';
}

function trajectory(){
  const mini=$('#trajectoryMini'); if(mini) mini.innerHTML=D.experience.slice(-8).map(e=>`<div class="traj-row ${e.dashed?'dashed':''}"><div class="traj-year">${e.year}</div><div class="traj-role"><b>${e.org}</b><span>${e.role} · ${e.span}</span></div><div class="traj-desc">${e.description}</div></div>`).join('');
  const full=$('#timelineFull'); if(full) full.innerHTML=D.experience.map(e=>`<article class="timeline-event ${e.dashed?'dashed':''}"><time class="timeline-time">${e.span}</time><div class="timeline-card"><div class="kicker">${e.track}</div><h3>${e.org}</h3><h4>${e.role}</h4><p>${e.description}</p></div></article>`).join('');
}

function education(){const el=$('#educationGrid');if(!el)return;el.innerHTML=D.education.map(e=>`<article class="edu-card"><div class="degree">${e.degree}</div><h3>${e.field}</h3><p>${e.institution}</p><p>${e.span}</p><p class="accent">${e.score}</p><p>${e.status}</p></article>`).join('')}
function skills(){const el=$('#skillMatrix');if(!el)return;el.innerHTML=Object.entries(D.skills).map(([k,v])=>`<div class="skill-col"><h3>${k}</h3><ul>${v.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}
function publicCode(){const el=$('#publicCode');if(!el)return;el.innerHTML=D.publicCode.map(x=>`<article class="output-card"><div><div class="output-meta"><span>${x.tag}</span><span>PUBLIC CODE</span></div><h3>${x.name}</h3><p class="note">${x.description}</p></div><div class="output-actions"><a href="${x.href}" target="_blank">GITHUB ↗</a></div></article>`).join('')}

function qrcLab(){
  const inputC=$('#qrcInput'), stateC=$('#qrcState'), readC=$('#qrcReadout'), netC=$('#qrcNetwork'); if(!inputC)return;
  const N=30,rand=seeded(99); let W=Array.from({length:N},()=>Array.from({length:N},()=>rand()<.12?(rand()*2-1):0)), win=Array.from({length:N},()=>rand()*2-1), x=Array(N).fill(0), history=[],outh=[],t=0,signal='sine';
  let memory=+$('#memoryRange').value, coupling=+$('#couplingRange').value, noise=+$('#noiseRange').value;
  const labels={memoryRange:'memoryValue',couplingRange:'couplingValue',noiseRange:'noiseValue'};
  Object.keys(labels).forEach(id=>{$('#'+id).addEventListener('input',e=>{window[id.replace('Range','')]=+e.target.value;$('#'+labels[id]).textContent=(+e.target.value).toFixed(2);if(id==='memoryRange')memory=+e.target.value;if(id==='couplingRange')coupling=+e.target.value;if(id==='noiseRange')noise=+e.target.value})});
  $$('.signal-buttons button').forEach(b=>b.addEventListener('click',()=>{$$('.signal-buttons button').forEach(x=>x.classList.remove('active'));b.classList.add('active');signal=b.dataset.signal;x.fill(0);history=[];stateh.length=0;outh=[];t=0}));
  function u(tt){if(signal==='pulse')return (tt%120<14?1:0);if(signal==='chaos')return Math.sin(tt*.071)*Math.sin(tt*.017+1.2)+.35*Math.sin(tt*.191);if(signal==='random')return Math.sin(tt*12.9898)*43758.5453%1;return Math.sin(tt*.08)+.28*Math.sin(tt*.021)}
  function line(canvas,arr,color){const {ctx,w,h}=fitCanvas(canvas);ctx.clearRect(0,0,w,h);ctx.strokeStyle='rgba(255,255,255,.04)';ctx.lineWidth=1;for(let k=1;k<4;k++){ctx.beginPath();ctx.moveTo(0,h*k/4);ctx.lineTo(w,h*k/4);ctx.stroke()}ctx.strokeStyle=color;ctx.lineWidth=1.4*(devicePixelRatio||1);ctx.beginPath();arr.forEach((v,i)=>{const X=i/(Math.max(1,arr.length-1))*w,Y=h*(.5-.36*clamp(v,-1.3,1.3));i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});ctx.stroke()}
  function net(){const {ctx,w,h}=fitCanvas(netC);ctx.clearRect(0,0,w,h);for(let i=0;i<N;i++){const a=i/N*Math.PI*2;const r=Math.min(w,h)*(.28+.05*Math.sin(i*2.7));const px=w/2+Math.cos(a)*r,py=h/2+Math.sin(a)*r;for(let j=i+1;j<N;j++)if(Math.abs(W[i][j])>.7){const b=j/N*Math.PI*2,rr=Math.min(w,h)*(.28+.05*Math.sin(j*2.7));ctx.strokeStyle='rgba(110,231,231,.055)';ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(w/2+Math.cos(b)*rr,h/2+Math.sin(b)*rr);ctx.stroke()}ctx.fillStyle=`rgba(110,231,231,${.12+.55*Math.abs(x[i])})`;ctx.beginPath();ctx.arc(px,py,(1.2+3*Math.abs(x[i]))*(devicePixelRatio||1),0,Math.PI*2);ctx.fill()}}
  const stateh=[];
  function frame(){t++;const inp=u(t);let nx=[];for(let i=0;i<N;i++){let s=0;for(let j=0;j<N;j++)s+=W[i][j]*x[j]*coupling/N*4;const eps=(Math.random()*2-1)*noise;nx[i]=memory*x[i]+(1-memory)*Math.tanh(s+win[i]*inp*.85+eps)}x=nx;const out=.35*x[2]+.28*x[9]-.25*x[17]+.22*x[26];const stateProbe=x.slice(0,8).reduce((s,v)=>s+v,0)/8;history.push(inp);stateh.push(stateProbe);outh.push(out);if(history.length>180){history.shift();stateh.shift();outh.shift()}line(inputC,history,'rgba(110,231,231,.88)');line(stateC,stateh,'rgba(184,168,255,.84)');line(readC,outh,'rgba(241,191,107,.9)');net();$('#labMemory').textContent=(x.reduce((s,v)=>s+Math.abs(v),0)/N).toFixed(3);$('#labState').textContent=(x.reduce((s,v)=>s+v*v,0)/N).toFixed(3);$('#labReadout').textContent=out.toFixed(3);requestAnimationFrame(frame)}frame();
}

function constellation(){
  const c=$('#constellationCanvas'); if(!c)return; let points=[]; function draw(){const {ctx,w,h,d}=fitCanvas(c);ctx.clearRect(0,0,w,h);ctx.strokeStyle='rgba(255,255,255,.06)';ctx.fillStyle='rgba(152,165,170,.7)';ctx.font=`${9*d}px monospace`;for(let k=1;k<4;k++){const y=h*k/4;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}for(let k=1;k<5;k++){const x=w*k/5;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}ctx.fillText('METHOD ←',12*d,18*d);ctx.fillText('→ APPLICATION',w-112*d,18*d);ctx.fillText('PHYSICAL SYSTEMS',12*d,h-12*d);ctx.fillText('DECISION SYSTEMS',w-130*d,h-12*d);
    points=D.outputs.map((o,i)=>{const tx={qrc:.18,control:.36,sciml:.46,hybrid:.61,qem:.68,qml:.77,policy:.88}[o.theme]||.5;const ty={journal:.24,conference:.36,workshop:.48,preprint:.62,policy:.76,talk:.84,book:.30}[o.type]||.5;const jitter=((i*37)%11-5)*.008;return{o,x:(tx+jitter)*w,y:(ty+(((i*19)%7)-3)*.01)*h,r:(o.featured?5.2:3.5)*d}});
    points.forEach(p=>{ctx.fillStyle=p.o.status==='preprint'?'rgba(184,168,255,.88)':p.o.status==='accepted'?'rgba(241,191,107,.9)':'rgba(110,231,231,.86)';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();if(p.o.featured){ctx.strokeStyle='rgba(255,255,255,.16)';ctx.beginPath();ctx.arc(p.x,p.y,p.r+4*d,0,Math.PI*2);ctx.stroke()}})}draw();new ResizeObserver(draw).observe(c);
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),x=(e.clientX-r.left)*d,y=(e.clientY-r.top)*d;const p=points.find(p=>Math.hypot(p.x-x,p.y-y)<12*d);c.title=p?p.o.title:''});
}

function policyNetwork(){
 const c=$('#policyCanvas'); if(!c)return; const nodes=[['SCIENCE',.16,.5],['TALENT',.32,.2],['HARDWARE',.39,.76],['SUPPLY',.54,.18],['CAPITAL',.65,.78],['POLICY',.76,.36],['MARKET',.9,.6],['ECOSYSTEM',.53,.49]];const edges=[[0,7],[1,7],[2,7],[3,7],[4,7],[5,7],[6,7],[3,2],[4,6],[5,6]];function draw(){const {ctx,w,h,d}=fitCanvas(c);ctx.clearRect(0,0,w,h);edges.forEach(([a,b])=>{ctx.strokeStyle='rgba(241,191,107,.14)';ctx.beginPath();ctx.moveTo(nodes[a][1]*w,nodes[a][2]*h);ctx.lineTo(nodes[b][1]*w,nodes[b][2]*h);ctx.stroke()});nodes.forEach(([n,x,y],i)=>{const X=x*w,Y=y*h,r=(i===7?16:7)*d;ctx.fillStyle=i===7?'rgba(241,191,107,.85)':'rgba(110,231,231,.66)';ctx.beginPath();ctx.arc(X,Y,r,0,Math.PI*2);ctx.fill();ctx.font=`${i===7?11:9} ${d}px monospace`;ctx.fillStyle='rgba(230,235,235,.76)';ctx.fillText(n,X+12*d,Y-10*d)})}draw();new ResizeObserver(draw).observe(c)
}

function cv(){
 const ex=$('#cvExperience');if(ex)ex.innerHTML=D.experience.map(e=>`<div class="cv-entry"><time>${e.span}</time><div><h3>${e.org}</h3><h4>${e.role}</h4><p>${e.description}</p></div></div>`).join('');
 const ed=$('#cvEducation');if(ed)ed.innerHTML=D.education.map(e=>`<div class="cv-entry"><time>${e.span}</time><div><h3>${e.degree} · ${e.field}</h3><h4>${e.institution}</h4><p>${e.score} · ${e.status}</p></div></div>`).join('');
 const out=$('#cvOutputs');if(out)out.innerHTML=D.outputs.slice().sort((a,b)=>b.year-a.year).map(o=>`<div class="cv-entry"><time>${o.year}</time><div><h3><a href="${o.href}">${o.title}</a></h3><h4>${o.venue} · ${o.status}</h4><p>${o.authors}</p></div></div>`).join('');
 const sk=$('#cvSkills');if(sk)sk.innerHTML=Object.entries(D.skills).map(([k,v])=>`<div class="cv-entry"><time>${k}</time><div><p>${v.join(' · ')}</p></div></div>`).join('');
}

function commandPalette(){
 const overlay=$('#cmdOverlay'); if(!overlay)return; const input=$('#cmdInput'),results=$('#cmdResults');
 const records=[
  ...D.outputs.map(o=>({kind:'output',title:o.title,desc:`${o.year} · ${o.venue}`,href:`outputs.html#${o.id}`})),
  ...D.experience.map(e=>({kind:'trajectory',title:e.org,desc:`${e.role} · ${e.span}`,href:'trajectory.html'})),
  ...D.researchPrograms.map(p=>({kind:'research',title:p.title,desc:p.subtitle,href:`index.html#${p.id}`})),
  ...D.profile.links.map(l=>({kind:'link',title:l.label,desc:l.href,href:l.href}))
 ];
 const open=()=>{overlay.classList.add('open');input.value='';show(records.slice(0,10));setTimeout(()=>input.focus(),20)},close=()=>overlay.classList.remove('open');
 $$('.cmd-btn').forEach(b=>b.addEventListener('click',open));document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}if(e.key==='Escape')close()});overlay.addEventListener('click',e=>{if(e.target===overlay)close()});input.addEventListener('input',()=>{const q=input.value.toLowerCase();show(records.filter(r=>(r.title+' '+r.desc+' '+r.kind).toLowerCase().includes(q)).slice(0,16))});
 function show(arr){results.innerHTML=arr.map(r=>`<div class="cmd-result" data-href="${r.href}"><div class="kind">${r.kind}</div><div><b>${r.title}</b><p>${r.desc}</p></div></div>`).join('');$$('.cmd-result',results).forEach(el=>el.addEventListener('click',()=>{const h=el.dataset.href;if(h.startsWith('http')||h.startsWith('mailto'))window.open(h,'_blank');else location.href=h;close()}))}
}

nav(); heroField(); renderPrograms(); atlas(); renderOutputs(); trajectory(); education(); skills(); publicCode(); qrcLab(); constellation(); policyNetwork(); cv(); commandPalette();
})();
