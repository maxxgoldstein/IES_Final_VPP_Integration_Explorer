const DEF={target:3,reward:0.8,keep:0.5,rel:'med',instF:0.5,subsidy:0.3,smax:0.20};
const ST={parkview:{...DEF,N:{...PRESETS.parkview}},bensonhurst:{...DEF,N:{...PRESETS.bensonhurst}}};
let cur='parkview',who='rp';
const $=id=>document.getElementById(id);
const m=v=>(v<-0.005?'−':'')+'$'+Math.abs(v).toFixed(Math.abs(v)<10?1:0)+'M';
const usd=v=>(v<-0.005?'−':'')+'$'+Math.abs(v).toFixed(2);
const k=v=>(v>=10000?Math.round(v/1000)*1000:v>=1000?Math.round(v/100)*100:Math.round(v)).toLocaleString('en-US');
const yrs=n=>n+(n===1?' year':' years');
const pct=v=>Math.round(v*100)+'%';
const mw=v=>v.toFixed(v<10?1:0)+' MW';

/* ---------- street-map style node maps (schematic SVG) ---------- */
const MAPS={
 parkview:{
  water:'M0,0 L36,0 C48,70 60,150 96,210 C130,250 200,262 400,246 L400,300 L0,300Z',
  islands:['M0,30 L22,30 C34,100 46,170 70,215 C60,240 30,262 0,270Z','M118,292 C130,272 200,268 230,284 L230,300 L118,300Z'],
  parks:[[196,146,44,30,"St. Mary's Park"],[252,30,58,36,'Crotona Park']],
  roads:['M110,0 L124,204','M84,168 L334,146','M332,0 C320,80 318,140 338,236','M180,0 C178,60 176,120 178,190','M60,96 L400,84'],
  hwys:[['M46,0 C56,80 70,160 104,214','I-87',70,110],['M104,214 C150,238 230,236 400,212','I-278',300,222],['M58,40 L400,28','I-95',350,30]],
  hoods:[['Mott Haven',150,222],['Melrose',158,128],['Port Morris',268,214],['Morrisania',236,112],['Hunts Point',370,170]],
  wl:[['Harlem River',58,150,72],['East River',300,272,0]],
  isl:[['Manhattan',20,240],['Randalls Is.',172,292]],
  area:'M112,96 C170,78 292,88 322,138 C338,188 322,228 272,236 C212,244 142,236 116,208 C102,170 100,124 112,96Z',
  pin:[276,196],pinlab:'Parkview'},
 bensonhurst:{
  water:'M0,150 C40,170 70,200 90,240 C110,262 150,268 200,262 C260,258 320,262 400,252 L400,300 L0,300Z',
  islands:['M96,272 C150,264 240,266 310,272 L310,290 C240,296 150,296 96,288Z'],
  parks:[[226,0,76,28,'Prospect Park'],[352,170,48,44,'Marine Park'],[22,118,42,24,'Dyker Beach Park']],
  roads:['M232,28 L216,262','M262,28 L252,258','M300,28 C318,90 346,150 372,210','M40,150 L400,118','M40,186 L200,142','M110,0 L150,240','M160,30 L360,20'],
  hwys:[['M0,140 C40,160 70,195 92,232 C120,256 200,254 400,240','Belt Pkwy',150,248],['M0,64 L96,0','I-278',40,40],['M150,0 L196,44','Prospect Expy',196,40]],
  hoods:[['Kensington',212,58],['Flatbush',312,72],['Borough Park',128,74],['Bensonhurst',96,168],['Gravesend',196,196],['Midwood',300,138],['Sheepshead Bay',330,226],['Brighton Beach',252,250],['Coney Island',176,282]],
  wl:[['Gravesend Bay',34,226,0],['Lower Bay',360,292,0]],
  isl:[],
  area:'M70,140 C80,90 140,40 230,35 C300,30 340,60 345,120 C350,180 322,238 262,252 C200,260 130,248 96,214 C76,190 66,166 70,140Z',
  pin:[116,190],pinlab:'Bensonhurst No. 2'}};
function drawMap(){const M=MAPS[cur];let s='';
 s+=`<defs><clipPath id="landclip"><path clip-rule="evenodd" d="M0,0H400V300H0Z ${M.water}"/>${M.islands.map(d=>`<path d="${d}"/>`).join('')}</clipPath>
 <filter id="pinsh" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.5" flood-opacity=".35"/></filter></defs>`;
 s+=`<rect width="400" height="300" fill="var(--mland)"/><path d="${M.water}" fill="var(--mwater)"/>`;
 M.islands.forEach(d=>s+=`<path d="${d}" fill="var(--mland)"/>`);
 s+='<g clip-path="url(#landclip)">';
 M.parks.forEach(p=>s+=`<rect x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]}" rx="4" fill="var(--mpark)"/>`);
 let g='';for(let x=-40;x<=440;x+=19)g+=`M${x},0 L${x+18},300 `;for(let y=6;y<=300;y+=17)g+=`M0,${y} L400,${y-10} `;
 s+=`<path d="${g}" stroke="var(--mroad)" stroke-width="1.3" fill="none" opacity=".95"/>`;
 M.roads.forEach(d=>s+=`<path d="${d}" stroke="var(--mroadedge)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${d}" stroke="var(--mroad)" stroke-width="4" fill="none" stroke-linecap="round"/>`);
 M.hwys.forEach(h=>s+=`<path d="${h[0]}" stroke="var(--mhwyedge)" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="${h[0]}" stroke="var(--mhwy)" stroke-width="5.5" fill="none" stroke-linecap="round"/>`);
 s+='</g>';
 s+=`<path d="${M.area}" fill="var(--vpp)" fill-opacity=".16" stroke="var(--vpp)" stroke-width="2" stroke-dasharray="6 4"/>`;
 M.parks.forEach(p=>s+=`<text class="pk" x="${p[0]+p[2]/2}" y="${p[1]+p[3]/2+3}" text-anchor="middle">${p[4]}</text>`);
 M.hwys.forEach(h=>{const w=h[1].length*5.6+10;s+=`<g transform="translate(${h[2]},${h[3]})"><rect x="${-w/2}" y="-8" width="${w}" height="14" rx="3" fill="var(--bg)" stroke="var(--mhwyedge)"/><text class="rl" text-anchor="middle" y="2.5">${h[1]}</text></g>`;});
 M.wl.forEach(w=>s+=`<text class="wl" x="${w[1]}" y="${w[2]}" text-anchor="middle" transform="rotate(${w[3]} ${w[1]} ${w[2]})">${w[0]}</text>`);
 M.isl.forEach(w=>s+=`<text class="nb" x="${w[1]}" y="${w[2]}" text-anchor="middle">${w[0]}</text>`);
 M.hoods.forEach(h=>s+=`<text class="nb" x="${h[1]}" y="${h[2]}" text-anchor="middle">${h[0]}</text>`);
 const [px,py]=M.pin;
 s+=`<g transform="translate(${px},${py})" filter="url(#pinsh)"><path d="M0,0 C-2,-8 -11,-13 -11,-23 A11,11 0 1 1 11,-23 C11,-13 2,-8 0,0Z" fill="var(--mpin)"/><circle cy="-23" r="4" fill="#8c1d16"/></g>`;
 s+=`<text class="pinlab" x="${px+15}" y="${py-18}">${M.pinlab}</text>`;
 $('map').innerHTML=s;}

const INFO={
 parkview:{name:'Parkview Area Station',where:'South Bronx · Triboro network',fix:'Con Ed plans a new area station, in service June 2029.',
  hoods:['Mott Haven','Melrose','Port Morris','Morrisania'],hoodNote:'Nearby South Bronx area named in a 2022 conservation request.',
  tl:[['2022','Con Ed asked 63,700 customers in Mott Haven, Melrose, Port Morris and Morrisania to conserve and cut voltage 8% during repairs.'],['2022','DPS Staff testimony puts the Parkview project at $202M.'],['2024','Construction begins.'],['2029','Network peak of 180 MW passes its 174 MW capability; station due in service June 1.']]},
 bensonhurst:{name:'Bensonhurst No. 2 Substation',where:'Southern Brooklyn · Flatbush and Brighton Beach networks',fix:'Con Ed plans a fifth transformer, after dropping a non-wires alternative in 2023.',
  hoods:['Bensonhurst','Flatbush','Kensington','Borough Park','Gravesend','Midwood','Brighton Beach','Sheepshead Bay'],hoodNote:'Neighborhoods named in Con Ed conservation requests for this part of Brooklyn.',
  tl:[['2019','~132,000 customers around Flatbush asked to conserve; voltage cut in Brighton Beach and Sheepshead Bay.'],['2021','100,000 customers in southeast Brooklyn asked to conserve, including Flatbush and Brighton Beach.'],['2023','Non-wires alternative dropped: Con Ed could not assemble a cost-effective portfolio.'],['2026','122,000 customers in Bensonhurst, Flatbush, Kensington and nearby asked to conserve (July 3). Peak of 424 MW passes 416 MW capability.']]}};

const SL=['target','reward','keep','subsidy','smax'];
function fit(){const o=ST[cur];SL.forEach(x=>$(x).value=x==='target'?o.target:Math.round(o[x]*100));$('inst').value=Math.round(o.instF*100);$('g').value=o.N.g;$('tax').checked=FIN.taxOn;
 [['rel',o.rel],['who',who]].forEach(([id,v])=>document.querySelectorAll('#'+id+' button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v))));}
function read(){const o=ST[cur];SL.forEach(x=>o[x]=x==='target'?+$(x).value:$(x).value/100);o.instF=$('inst').value/100;o.N.g=+$('g').value;}

/* ---------- chart ---------- */
function draw(r){const svg=$('chart'),W=svg.clientWidth||900,H=420,L=50,R=16,T=26,B=36;const rows=r.rows;
 const x0=rows[0].t,x1=rows[rows.length-1].t;const ymax=Math.max(...rows.map(x=>Math.max(x.need,x.enr)))*1.15||1;
 const X=t=>L+(W-L-R)*(t-x0+0.5)/(x1-x0+1),Y=v=>T+(H-T-B)*(1-v/ymax),dx=(W-L-R)/(x1-x0+1);
 let s=`<defs><linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--vpp2)"/><stop offset="1" stop-color="var(--vpp)"/></linearGradient>
 <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--bad)" stop-opacity=".22"/><stop offset="1" stop-color="var(--bad)" stop-opacity=".02"/></linearGradient>
 <filter id="bsh" x="-20%" y="-10%" width="140%" height="130%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#0b2a5c" flood-opacity=".25"/></filter></defs>`;
 rows.filter(x=>x.t<r.tb).forEach(x=>{s+=`<rect x="${X(x.t)-dx/2}" y="${T}" width="${dx}" height="${H-T-B}" fill="var(--plane)"/>`;});
 const step=[1,2,5,10,20,50,100,200].find(v=>ymax/v<=7)||500;for(let v=0;v<=ymax;v+=step)s+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-dasharray="${v?'2 4':''}"/><text x="${L-8}" y="${Y(v)+4}" text-anchor="end">${v}</text>`;
 s+=`<text x="${L-8}" y="14" text-anchor="end">MW</text>`;const ev=Math.ceil((x1-x0+1)/(W<520?6:W<800?10:18));rows.forEach(x=>{if((x.t-x0)%ev===0)s+=`<text x="${X(x.t)}" y="${H-12}" text-anchor="middle">${x.t}</text>`;});
 const bw=Math.min(dx*0.62,56);
 rows.filter(x=>x.t<r.tb).forEach(x=>{s+=`<g><title>${x.t}: enrolled ${x.enr.toFixed(1)} MW, firm ${x.firm.toFixed(1)} MW, shortfall ${x.need.toFixed(1)} MW</title><rect x="${X(x.t)-bw/2}" y="${Y(x.enr)}" width="${bw}" height="${Y(0)-Y(x.enr)}" rx="4" fill="var(--vppbg)"/><rect x="${X(x.t)-bw/2}" y="${Y(x.firm)}" width="${bw}" height="${Y(0)-Y(x.firm)}" rx="4" fill="url(#gf)" filter="url(#bsh)"/></g>`;
  if(bw>30)s+=`<text x="${X(x.t)}" y="${Y(x.firm)+16}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:12px">${x.firm.toFixed(1)}</text>`;});
 const pts=rows.map(x=>[X(x.t),Y(x.need)]);
 s+=`<path d="M${pts[0][0]},${Y(0)} ${pts.map(p=>`L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')} L${pts[pts.length-1][0]},${Y(0)}Z" fill="url(#ga)"/>`;
 s+=`<path d="${pts.map((p,i)=>`${i?'L':'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('')}" fill="none" stroke="var(--bad)" stroke-width="3" stroke-linejoin="round"/>`;
 rows.forEach((x,i)=>s+=`<circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="3.5" fill="var(--bg)" stroke="var(--bad)" stroke-width="2"><title>${x.t}: shortfall ${x.need.toFixed(1)} MW</title></circle>`);
 const mk=(t,lab,col,dy,dash)=>{if(t<x0||t>x1+1)return;const xx=X(t)-dx/2,right=xx>W*0.62;s+=`<line x1="${xx}" x2="${xx}" y1="${T-8}" y2="${H-B}" stroke="${col}" stroke-width="2" stroke-dasharray="${dash||''}"/><text x="${xx+(right?-6:6)}" y="${T+dy}" text-anchor="${right?'end':'start'}" style="fill:${col};font-weight:700">${lab}</text>`;};
 mk(r.N.t0,'Build on schedule: '+r.N.t0,'var(--bad)',8,'5 4');if(r.D>0)mk(r.tb,'Built with VPPs: '+r.tb,'var(--good)',26);
 if(r.status==='partial'||r.status==='none')mk(r.N.t0+r.T,'Your target: '+(r.N.t0+r.T),'var(--mute)',44,'2 4');
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=s;}

/* ---------- stakeholder table ---------- */
function stake(r){const N=r.D>0;const c=(v,inv)=>{const good=inv?v<0:v>0;return Math.abs(v)<0.005?'n':'n '+(good?'up':'down');};
 const T={
  rp:[['Upgrade charges, present value',m(r.sqRR),m(r.progRR-r.budget),''],['Incentive paid to Con Ed (VPP pool included)','$0',m(r.budget),''],['Total cost to ratepayers',m(r.sqRR),m(r.progRR),c(r.progRR-r.sqRR,true),m(r.progRR-r.sqRR)],
      ['Per Con Ed customer, each deferred year','—',N?usd(r.rpPerCustYr)+' saved':'—',N?'n up':'n',N?usd(r.rpPerCustYr):'—'],['Program cost per customer, each deferred year','—',N?usd(r.progPerCustYr):'—','']],
  ce:[['Earnings on the upgrade, present value',m(r.sqNI),m(r.progNI),c(r.progNI-r.sqNI),m(r.progNI-r.sqNI)],['Incentive Con Ed keeps as profit','$0',m(r.keep),c(r.keep),m(r.keep)],['Net for shareholders',m(r.sqNI),m(r.progNI+r.keep),c(r.ceDelta),m(r.ceDelta)]],
  vpp:[['Payments and subsidies received','$0',m(r.share),c(r.share),m(r.share)],['Price paid per enrolled kW-yr','—',N?'$'+r.p.toFixed(0):'—',''],['New VPP capacity enrolled','0 MW',N?r.E.toFixed(1)+' MW':'0 MW','']]}[who];
 $('stake').innerHTML='<thead><tr><th></th><th>Build on schedule</th><th>With program</th><th>Change</th></tr></thead><tbody>'+T.map(x=>`<tr><td>${x[0]}</td><td class="n">${x[1]}</td><td class="n">${x[2]}</td><td class="${x[3]||'n'}">${x[4]||''}</td></tr>`).join('')+'</tbody>';}

/* ---------- node story ---------- */
function nodeCard(r,o){const I=INFO[cur],N=r.N;const needEnd=needAt(N,N.t0+o.target-1),relEnd=Math.min(0.95,REL[o.rel]+0.01*(N.t0+o.target-1-FIN.y0));
 $('nname').textContent=I.name;$('nwhere').textContent=I.where;
 $('beats').innerHTML=[
  ['The problem','bad',`${N.S0} MW short`,`In ${N.t0}, peak load (${N.C+N.S0} MW) passes what the network can safely carry (${N.C} MW). The gap grows about ${N.g.toFixed(1)} MW a year.`],
  ['The usual fix','',m(N.K),`${I.fix} That's about $${k(N.K*1e6/(N.S0*1000))} per kW of the first year's gap.`],
  ['The VPP option','vp',`${mw(needEnd)} firm`,`needed by ${N.t0+o.target-1} to hold the upgrade off ${yrs(o.target)}: about ${mw(needEnd/relEnd)} enrolled at ${pct(relEnd)} reliability.`]
 ].map(b=>`<div class="beat"><div><em>${b[0]}</em><b class="${b[1]}">${b[2]}</b></div><span>${b[3]}</span></div>`).join('');
 $('popn').textContent='~'+k(r.cust);$('popl').textContent='electric customers (estimate from network size)';
 $('hoods').innerHTML=I.hoods.map(h=>`<span>${h}</span>`).join('');
 $('hoodneed').textContent=I.hoodNote+' Data need: Con Ed does not publish network boundaries, so the map area is approximate.';
 $('tl').innerHTML=I.tl.map(x=>`<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('');}

/* ---------- recommendation ---------- */
function recommend(r,o){const ok=r.D>0,rpG=ok&&r.rpSave>0.005,ceG=ok&&r.ceDelta>=0,vG=ok&&r.share>0.005,n=[rpG,ceG,vG].filter(Boolean).length;const t=r.tgt;
 const newMW=Math.max(0,r.E-o.inst),firm0=r.E*Math.min(0.95,REL[o.rel]+0.01*(r.N.t0-FIN.y0));
 const gap=t.need==null?`No price pays for ${yrs(o.target)}: the shortfall outgrows the most VPP capacity this network could enroll.`:`Covering all ${yrs(o.target)} needs a ${m(t.need)} VPP pool; this deal gives ${m(t.share)}.`;
 const beKeep=r.lost; // keep needed to break even
 const procure=`Procure ${mw(r.E)} of new VPP capacity at about $${r.p.toFixed(0)}/kW-yr (${mw(firm0)} firm in ${r.N.t0})${newMW>0.05?`, including ${mw(newMW)} of new devices with a ${pct(o.subsidy)} subsidy`:''}.`;
 let cls,h,p,steps;
 if(!ok){cls='bad';h='Build on schedule';p=`${gap} No shorter deferral works either, so keep the ${r.N.t0} in-service date.`;
  steps=[`Keep the ${r.N.t0} in-service date for the ${m(r.N.K)} upgrade.`,`Revisit if the incentive rises, more batteries are already installed, or reliability improves.`,t.need!=null?`Benchmark: a ${m(t.need)} VPP pool would fund ${yrs(o.target)}.`:`Benchmark: try a shorter deferral; this network can't enroll enough for ${yrs(o.target)}.`];}
 else if(!ceG){cls='mid';h=`Defer ${yrs(r.D)} only if the incentive improves`;p=`VPPs can cover the shortfall through ${r.tb-1} and ratepayers save ${m(r.rpSave)}, but Con Ed keeps ${m(r.keep)} against ${m(r.lost)} of earnings pushed later, so shareholders end up ${m(r.ceDelta)}.`;
  steps=[`Seek a larger incentive or profit share: Con Ed must keep at least ${m(beKeep)} to break even.`,`If approved: ${procure.charAt(0).toLowerCase()+procure.slice(1)}`,`Move the upgrade to ${r.tb} and re-check load and VPP performance each summer.`];}
 else if(r.status==='partial'){cls='mid';h=`Defer ${yrs(r.D)}, not ${o.target}`;p=`${gap} The money covers ${yrs(r.D)}, and ${n} of 3 stakeholders come out ahead.`;
  steps=[`Petition the PSC for ${/^(8|11|18)/.test(pct(o.reward))?'an':'a'} ${pct(o.reward)} shared-savings incentive on this deferral.`,procure,`Plan the upgrade for ${r.tb}; to reach ${r.N.t0+o.target}, raise the incentive or the installed base.`];}
 else{cls='good';h=`Defer ${yrs(r.D)} with a VPP program`;p=`The incentive pays for enough VPP capacity to cover the shortfall through ${r.tb-1}, and all three stakeholders come out ahead.${r.maxD>o.target?` The same terms could stretch to ${yrs(r.maxD)}.`:''}`;
  steps=[`Petition the PSC for ${/^(8|11|18)/.test(pct(o.reward))?'an':'a'} ${pct(o.reward)} shared-savings incentive on this deferral.`,procure,`Move the upgrade's in-service date to ${r.tb}; re-check load and VPP performance each summer.`];}
 $('rec').className='rec '+cls;$('rech').textContent=h;$('recp').textContent=p;$('tag').className='tag '+(n===3?'good':n===0?'bad':'mid');$('tag').textContent=`${n} of 3 stakeholders better off`;
 $('steps').innerHTML=steps.map(x=>`<li>${x}</li>`).join('');
 const card=(c,name,g,val,sub)=>`<div class="${c}"><b>${name}</b><strong class="${g===null?'z':g?'y':'x'}">${g===null?'No change':(g?'✓ ':'✗ ')+val}</strong><small>${sub}</small></div>`;
 $('who3').innerHTML=ok?card('rp','Ratepayers',rpG,m(r.rpSave)+' saved',`${usd(r.rpPerCustYr)} per customer each deferred year`)+card('ce','Con Ed',ceG,(r.ceDelta>=0?'+':'')+m(r.ceDelta),`keeps ${m(r.keep)}, earns ${m(r.lost)} less on the upgrade`)+card('vp','VPP providers',vG,m(r.share)+' paid',`${r.E.toFixed(1)} MW enrolled at $${r.p.toFixed(0)}/kW-yr`)
  :card('rp','Ratepayers',null,'','pay for the upgrade on schedule')+card('ce','Con Ed',null,'','earns its usual return')+card('vp','VPP providers',null,'','no new program');}

function money(r,o){const ok=r.D>0;const S=ok?r.pool:r.tgt.pool,I=ok?r.budget:r.tgt.budget,P=ok?r.share:r.tgt.share,D=ok?r.D:o.target;
 $('pooltxt').textContent=`Deferring doesn't save the ${m(r.N.K)} upgrade, only the cost of paying for it later. ${ok?`Figures are for the ${yrs(D)} the money covers.`:`Nothing is deferred at these settings; figures show what a ${D}-year deferral would have offered.`}`;
 $('flow').innerHTML=[['k0',m(r.N.K),'Upgrade cost'],['k0',m(S),`Customer savings from a ${D}-year deferral (${pct(S/r.N.K)} of cost)`],['k1',m(I),`Con Ed's incentive (${pct(o.reward)} of savings)`],['k2',m(P),`VPP pool (${pct(1-o.keep)} of incentive)`]].map(f=>`<div class="${f[0]}"><b>${f[1]}</b><span>${f[2]}</span></div>`).join('');
 const tot=Math.max(r.pool,1e-9);const parts=[[r.rpSave,'var(--rp)','Ratepayers keep'],[r.keep,'var(--ce)','Con Ed profit'],[r.share,'var(--vpp)','VPP providers']];
 $('split').innerHTML=ok?parts.map(p=>{const f=p[0]/tot;return `<div style="width:${(f*100).toFixed(1)}%;background:${p[1]}" title="${p[2]}: ${m(p[0])}">${f>0.12?`${m(p[0])}<small>${p[2]} · ${pct(f)}</small>`:''}</div>`;}).join(''):'<div style="width:100%;background:var(--plane);color:var(--mute)">Nothing to split: the upgrade is built on schedule</div>';}

function render(){const o=ST[cur];o.inst=o.instF*refMW(o.N);const r=run(o.N,o);
 $('target-o').textContent=o.target+(o.target===1?' yr':' yrs')+' → '+(o.N.t0+o.target);$('reward-o').textContent=pct(o.reward);$('keep-o').textContent=pct(o.keep);
 $('subsidy-o').textContent=pct(o.subsidy);$('inst-o').textContent=o.inst.toFixed(1)+' MW · '+pct(o.instF);$('g-o').textContent=o.N.g.toFixed(2);$('smax-o').textContent=pct(o.smax);
 nodeCard(r,o);drawMap();draw(r);recommend(r,o);money(r,o);stake(r);}

/* ---------- sources table: status pills, filter, sort ---------- */
const RANK={'Data need':0,'Assumption':1,'Proxy':2,'Derived':3,'Public':4};
const stOf=s=>Object.keys(RANK).filter(x=>s.toLowerCase().includes(x.toLowerCase()));
const cls1=s=>({'Data need':'need','Assumption':'assumption','Proxy':'proxy','Derived':'derived','Public':'public'})[s];
let sf='All',sc=null,sd=1;
function srcRender(){let rows=SRC.map((r,i)=>({r,i,st:stOf(r[2])}));
 if(sf!=='All')rows=rows.filter(x=>x.st.includes(sf));
 if(sc!==null)rows.sort((a,b)=>sd*(sc===2?(Math.min(...a.st.map(s=>RANK[s]))-Math.min(...b.st.map(s=>RANK[s]))):a.r[0].localeCompare(b.r[0]))||a.i-b.i);
 $('src').innerHTML=rows.map(({r,st})=>`<tr class="${st.includes('Data need')?'needrow':''}"><td>${r[0]}</td><td>${r[1]}</td><td>${st.map(s=>`<span class="k ${cls1(s)}">${s}</span>`).join(' ')}</td><td>${r[3]}</td></tr>`).join('');
 $('fbar').innerHTML='<span class="small mute" style="margin-right:4px">Show</span>'+['All',...Object.keys(RANK)].map(s=>{const n=s==='All'?SRC.length:SRC.filter(r=>stOf(r[2]).includes(s)).length;return `<button type="button" data-f="${s}" aria-pressed="${s===sf}"${s==='Data need'?' style="color:var(--bad);border-color:var(--bad)"':''}>${s} (${n})</button>`;}).join('');
 document.querySelectorAll('#srct th button').forEach(b=>{const c=+b.dataset.c;b.querySelector('span').textContent=sc===c?(sd>0?'↑':'↓'):'↕';b.closest('th').setAttribute('aria-sort',sc===c?(sd>0?'ascending':'descending'):'none');});}
$('fbar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sf=b.dataset.f;srcRender();});
document.querySelectorAll('#srct th button').forEach(b=>b.addEventListener('click',()=>{const c=+b.dataset.c;if(sc===c)sd=-sd;else{sc=c;sd=1;}srcRender();}));
srcRender();

const VIEWS=['parkview','bensonhurst','sources'];
function route(){const h=location.hash.slice(1);const v=VIEWS.includes(h)?h:'parkview';
 VIEWS.forEach(x=>{const a=$('t-'+x);if(x===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 $('v-sources').hidden=v!=='sources';$('v-node').hidden=v==='sources';if(v!=='sources'){cur=v;fit();render();}}
[...SL,'g','inst'].forEach(id=>$(id).addEventListener('input',()=>{read();render();}));
$('tax').addEventListener('change',()=>{FIN.taxOn=$('tax').checked;render();});
[['rel',v=>ST[cur].rel=v],['who',v=>who=v]].forEach(([id,f])=>document.querySelectorAll('#'+id+' button').forEach(b=>b.addEventListener('click',()=>{f(b.dataset.v);fit();render();})));
addEventListener('hashchange',route);
const ro=new ResizeObserver(()=>{if(!$('v-node').hidden)render();});ro.observe($('chart'));
route();
