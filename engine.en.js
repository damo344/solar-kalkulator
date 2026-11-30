/* Solar calculator – shared engine. Settings come from window.CALC_CONFIG. */
const CSS = "\n:root{\n  --green:#3abc91; --green-d:#2f9e79; --green-l:#e8f7f1;\n  --dark:#2d3439; --text:#333; --muted:#85868c; --line:#e2e2e2; --bg:#f4f4f4;\n  --warn:#f0a020; --warn-l:#fff6e5; --red:#d9534f;\n}\n*{box-sizing:border-box}\nbody{margin:0;font-family:Roboto,Helvetica,Arial,sans-serif;color:var(--text);background:var(--bg);line-height:1.5}\n.demo-bar{background:#fff3cd;color:#6b5200;font-size:13px;text-align:center;padding:6px 12px;border-bottom:1px solid #f0dc9a}\nheader{background:var(--dark);color:#fff}\n.hwrap{max-width:980px;margin:0 auto;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}\n.logo{display:flex;align-items:center;gap:10px;font-weight:900;font-size:22px;letter-spacing:.5px}\n.logo img{height:40px;background:#fff;border-radius:4px;padding:3px 6px}\n.logo span b{color:var(--accent,var(--green))}\n.hcontact{font-size:14px;color:#cfd3d6}\n.hcontact a{color:#fff;text-decoration:none;font-weight:500}\nmain{max-width:980px;margin:0 auto;padding:24px 20px 60px}\n.card{background:#fff;border-radius:6px;box-shadow:0 1px 3px rgba(0,0,0,.08);padding:28px}\nh1{font-size:28px;margin:0 0 6px;color:var(--dark)}\nh2{font-size:22px;margin:0 0 4px;color:var(--dark)}\n.sub{color:var(--muted);margin:0 0 22px}\n.progress{height:6px;background:var(--line);border-radius:3px;margin:0 0 22px;overflow:hidden}\n.progress i{display:block;height:100%;background:var(--green);transition:width .3s}\n.stepinfo{font-size:13px;color:var(--muted);margin-bottom:6px;text-transform:uppercase;letter-spacing:.6px}\n.opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;margin:18px 0}\n.opt{border:2px solid var(--line);border-radius:8px;padding:12px;cursor:pointer;background:#fff;text-align:left;font:inherit;color:inherit;transition:.15s;display:flex;flex-direction:column}\n.opt:hover{border-color:var(--green)}\n.opt.sel{border-color:var(--green);background:var(--green-l);box-shadow:0 0 0 3px color-mix(in srgb, var(--green) 20%, transparent)}\n.opt svg{width:100%;height:130px;display:block;background:#f7fbfd;border-radius:6px;margin-bottom:10px}\n.ph{position:relative;display:block;margin-bottom:10px}\n.ph img{width:100%;height:130px;object-fit:cover;display:block;border-radius:6px;background:#eef2f4}\n.ph.noimg img{visibility:hidden}\n.ph.noimg::after{content:attr(data-e);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:54px}\n.ph em{position:absolute;left:8px;bottom:8px;background:rgba(45,52,57,.85);color:#fff;font-style:normal;font-weight:700;font-size:14px;padding:3px 10px;border-radius:4px}\n.devimg{width:40px;height:40px;object-fit:cover;border-radius:6px;background:#eef2f4}\n.err{color:var(--red);font-size:13px;min-height:18px}\n.field input.bad{border-color:var(--red)}\n.credits{font-size:11px;color:var(--muted);max-width:980px;margin:0 auto;padding:0 20px 20px;text-align:left}\n.credits a{color:var(--muted)}\n.opt b{display:block;font-size:16px;color:var(--dark)}\n.opt small{display:block;color:var(--muted);font-size:13px;margin-top:3px}\n.row{display:flex;gap:16px;flex-wrap:wrap;align-items:flex-end;margin:14px 0}\n.field{display:flex;flex-direction:column;gap:4px;flex:1;min-width:180px}\n.field label{font-size:14px;font-weight:500}\n.field input,.field select{font:inherit;padding:10px 12px;border:1px solid #ccc;border-radius:4px}\n.field input:focus{outline:2px solid var(--green);border-color:var(--green)}\n.hint{font-size:13px;color:var(--muted)}\n.big{font-size:34px;font-weight:700;color:var(--accent,var(--green))}\ninput[type=range]{width:100%;accent-color:var(--green)}\n.nav{display:flex;justify-content:space-between;gap:10px;margin-top:24px}\n.btn{font:inherit;font-weight:500;border:0;border-radius:4px;padding:12px 24px;cursor:pointer;background:var(--green);color:var(--on,#fff);text-decoration:none;display:inline-block}\n.btn:hover{background:var(--green-d)}\n.btn:disabled{background:#b8bcbe;cursor:not-allowed}\n.btn.ghost{background:#fff;color:var(--dark);border:1px solid #ccc}\n.note{background:var(--warn-l);border-left:4px solid var(--warn);padding:10px 14px;border-radius:4px;font-size:14px;margin:12px 0}\n.info{background:var(--green-l);border-left:4px solid var(--green);padding:10px 14px;border-radius:4px;font-size:14px;margin:12px 0}\n.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:18px 0}\n.kpi{background:var(--bg);border-radius:6px;padding:14px}\n.kpi span{display:block;font-size:13px;color:var(--muted)}\n.kpi b{font-size:24px;color:var(--dark)}\ntable{width:100%;border-collapse:collapse;margin:12px 0;font-size:15px}\nth,td{text-align:left;padding:9px 8px;border-bottom:1px solid var(--line);vertical-align:top}\nth{font-size:13px;color:var(--muted);font-weight:500}\ntd.num,th.num{text-align:right;white-space:nowrap}\ntfoot td{font-weight:700;font-size:17px;border-bottom:0}\ntd a{color:var(--green-d);font-size:13px}\n.dev{display:grid;grid-template-columns:44px 1fr 70px 80px 70px;gap:8px;align-items:center;padding:8px;border:1px solid var(--line);border-radius:6px;margin-bottom:6px}\n.dev.off{opacity:.45}\n\n.dev input{width:100%;padding:6px;border:1px solid #ccc;border-radius:4px;font:inherit;font-size:14px}\n.dev .nm{font-weight:500;font-size:15px}\n.dev .nm small{display:block;color:var(--muted);font-weight:400;font-size:12px}\n.devhead{display:grid;grid-template-columns:44px 1fr 70px 80px 70px;gap:8px;font-size:12px;color:var(--muted);padding:0 8px}\n.lead{border:2px dashed var(--green);border-radius:8px;padding:16px;background:#fbfffd;font-size:14px}\n.lead h3{margin:0 0 8px;font-size:16px}\n.tag{display:inline-block;padding:2px 10px;border-radius:20px;font-size:13px;font-weight:700}\n.tag.hot{background:#ffe1df;color:#b3261e}.tag.warm{background:#fff1cc;color:#8a6100}.tag.cold{background:#e7e9eb;color:#555}\n.check{display:flex;gap:8px;align-items:center;font-size:14px;margin:6px 0}\n.check input{accent-color:var(--green);width:18px;height:18px}\nfooter{text-align:center;color:var(--muted);font-size:13px;padding:20px}\n.assump{font-size:13px;color:var(--muted)}\n.assump summary{cursor:pointer;color:var(--dark);font-weight:500}\n@media(max-width:600px){.card{padding:18px}h1{font-size:23px}\n .dev,.devhead{grid-template-columns:40px repeat(3,minmax(0,1fr))}\n .dev .nm{grid-column:2/5}\n .dev input[data-f]{grid-row:2}\n .dev input[data-f=q]{grid-column:2}.dev input[data-f=w]{grid-column:3}.dev input[data-f=h]{grid-column:4}\n .dev .devimg{grid-row:1/3}\n .devhead span:nth-child(2){display:none}\n .hwrap{justify-content:center;text-align:center}}\n.dev input{min-width:0}\n\n.pkg{display:flex;justify-content:space-between;gap:12px;border:1px solid var(--line);border-radius:8px;padding:14px;margin:8px 0;background:#fff}\n.pkg.main{border:2px solid var(--green);background:var(--green-l)}\n.pkg b{color:var(--dark);font-size:16px}\n.pkg small{display:block;color:var(--muted);font-size:13px;margin-top:3px}\n.pkg a{font-size:13px;color:var(--green-d)}\n.pkg .pp{font-size:20px;font-weight:700;white-space:nowrap;color:var(--dark)}\n@media(max-width:600px){.pkg{flex-direction:column}}\n";

/* ======================= DATA ======================= */
const C = (typeof window!=='undefined' && window.CALC_CONFIG) || globalThis.CALC_CONFIG;
const CAT = C.catalog || {};
const SHOP = C.shopSearch || null;
const GMODE = C.grid.mode;
const OMODE = C.offgrid ? C.offgrid.mode : null;
const OFF_TYPES = C.offgrid ? (C.offgrid.types||['villa','camper','boat']) : [];
const INTRO = GMODE==='catalog' ? `equipment with prices from the shop of ${C.brand.name}` : GMODE==='packages' ? `which package from ${C.brand.name} suits you` : 'what equipment you need';
/* ======================= CONSTANTS (with sources) ======================= */
const K = {
  pricePerKwh: 0.155,      // default electricity price, overridden per region
  yieldVarna: 1400,        // kWh/kWp/yr, south, optimal tilt, 14% losses (PVGIS, conservative)
  orient: {S:1.0, SESW:0.95, EW:0.82, N:0.6, FLAT:0.97},
  shade: {none:1.0, part:0.85, heavy:0.65},
  m2PerPanelPitched: 2.8,  // Longi 620W ~2.7 m² + spacing
  m2PerPanelFlat: 5.0,     // flat roof/ground: tilted frames with spacing between rows
  dcAc: 1.25,              // max. DC (panels) / AC (inverter) ratio
  selfUse: {grid:0.6, hybrid:0.85},
  // Off-grid: kWh per 1 kWp per day (seasonal averages) – design values
  psh: {summer:5.0, season:3.1, year:1.8},
  offEff: 0.85,            // lead battery charging, cables, temperature
  dod: 0.5,                // allowed depth of discharge for AGM/GEL
  invEff: 0.9,
  maxParallel: 3,
};
const REGION = Object.assign({name:'your area', yield:K.yieldVarna}, C.region||{});
if (C.region && C.region.price) K.pricePerKwh = C.region.price;

/* ======================= LOGIC ======================= */
const ceil = Math.ceil, r1 = x => Math.round(x*10)/10, r0 = Math.round;
function cheapest(list){ return list.length ? list.reduce((a,b)=> b.p < a.p ? b : a) : null; }

const STD_INV=[3,3.6,5,6,8,10,12,15,20,25,30,40,50,60,80,100];
function gridBase(i){
  const notes=[]; const price=i.price||K.pricePerKwh;
  const annual = i.kwhMonth ? i.kwhMonth*12 : (i.bill*12)/price;
  const flat = (i.roof==='flat'||i.roof==='ground');
  const orientF = flat ? K.orient.FLAT : K.orient[i.orient||'S'];
  const yieldEff = REGION.yield*orientF*K.shade[i.shade||'none'];
  const pw = GMODE==='catalog' ? CAT.panelBig.w : (C.grid.panelW||550);
  const parea = GMODE==='catalog' ? CAT.panelBig.area : (C.grid.panelArea||2.6);
  const cover = i.goal==='hybrid'?1.0:0.9;
  let panels = Math.max(2, ceil(annual*cover/(yieldEff*pw/1000)));
  if (i.area>0){
    const per = flat ? K.m2PerPanelFlat : Math.max(K.m2PerPanelPitched, parea+0.1);
    const maxP = Math.floor(i.area/per);
    if (maxP<panels){ notes.push(`An area of ${i.area} m² fits about ${maxP} panels. The system is limited by the area and will cover a smaller share of your usage.`); panels=Math.max(1,maxP); }
  }
  const kwp = panels*pw/1000, prod = kwp*yieldEff;
  const phase = i.phase==='unknown' ? (kwp>7.5?3:1) : +i.phase;
  if (kwp>20) notes.push('Systems above 20 kW may need extra approvals. The specialist will advise on the procedure.');
  if (i.orient==='N' && !flat) notes.push('A north-facing roof gives about 40% less power. The specialist will check whether it is worth it.');
  const used = Math.min(prod,annual)*K.selfUse[i.goal==='hybrid'?'hybrid':'grid'];
  const battKwh = i.goal==='hybrid' ? Math.max(5, ceil(annual/365*0.5/5)*5) : 0;
  return {notes, price, annual:r0(annual), pw, panels, kwp:r1(kwp), kwpRaw:kwp, prod:r0(prod), phase,
          savings:r0(used*price), battKwh, area:r0(panels*parea), mode:GMODE, items:[], eq:0};
}
function sizeGrid(i){
  const R = gridBase(i); const needAc = R.kwpRaw/K.dcAc; const nm = C.brand.name;
  if (GMODE==='catalog'){
    const list = i.goal==='hybrid'?CAT.hybridInv:CAT.gridInv;
    let cands=list.filter(x=>x.ph===R.phase&&x.kw>=needAc);
    if(!cands.length&&R.phase===1){ R.notes.push(`For ${R.kwp} kWp a three-phase supply is needed. Single-phase inverters in the shop go up to ${i.goal==='hybrid'?10:6} kW.`); R.phase=3; cands=list.filter(x=>x.ph===3&&x.kw>=needAc); }
    const inv=cheapest(cands); R.inv=inv;
    if(inv && R.kwpRaw/inv.kw<0.6) R.notes.push(`The inverter (${inv.kw} kW) has a lot of headroom compared with the panels. The specialist may suggest a better-matched model.`);
    if(!inv) R.notes.push('The system is larger than the inverters in the online shop. You will need a custom design.');
    R.items=[{n:CAT.panelBig.n,q:R.panels,p:CAT.panelBig.p}]; if(inv) R.items.push({n:inv.n,q:1,p:inv.p});
    R.eq=r0(R.items.reduce((s,x)=>s+x.q*x.p,0)*100)/100;
    R.summary=`${R.kwp} kWp (${R.panels}×${R.pw} W), ${inv?inv.n:'custom inverter'}`;
  } else if (GMODE==='packages'){
    const P=C.grid.packages; const wantBatt=i.goal==='hybrid';
    const roofOk=p=>!p.roof||[].concat(p.roof).includes(i.roof);
    let P0=P.filter(roofOk);
    const fitsIn=(L,ph)=>L.filter(p=>(p.ph==null||p.ph===ph)&&p.kw>=needAc-1e-9);
    if(!fitsIn(P0,R.phase).length && fitsIn(P,R.phase).length){ if(P.some(p=>p.roof)) R.notes.push(`For this size ${nm} has a ready package for a different roof type. The price for your roof may differ slightly and will be confirmed in the quote.`); const cnt={};P.forEach(p=>{if(p.roof)cnt[p.roof]=(cnt[p.roof]||0)+1;});const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];const T=P.filter(p=>p.roof===top);P0=fitsIn(T,R.phase).length?T:P; }
    const fits=ph=>fitsIn(P0,ph);
    let c=fits(R.phase);
    if(!c.length && R.phase===1 && fits(3).length){ R.notes.push(`For ${R.kwp} kWp a three-phase supply is needed.`); R.phase=3; c=fits(3); }
    let pref=c.filter(p=>(p.batt>0)===wantBatt);
    if(!pref.length && c.length) R.notes.push(wantBatt ? `${nm} has no suitable package with a battery for this size. Showing the closest one.` : `The suitable packages from ${nm} for this size include a battery. It also lowers your bill and gives you backup power during outages.`);
    if(!pref.length) pref=c;
    const minKw = pref.length ? Math.min(...pref.map(p=>p.kw)) : null;
    const bt=R.battKwh||0;
    const bScore=p=>!(wantBatt&&p.batt>0)?0:(p.batt>=bt-0.5?p.batt-bt:1000+(bt-p.batt));
    const same = pref.filter(p=>p.kw===minKw).sort((a,b)=>(bScore(a)-bScore(b))||((a.p==null?1e12:a.p)-(b.p==null?1e12:b.p)));
    R.pkg=same[0]||null; R.alts=same.slice(1,3);
    if(!R.pkg) R.notes.push(`The required size (~${R.kwp} kWp) is above the ready packages from ${nm}. You will receive a custom quote.`);
    R.eq = R.pkg && R.pkg.p ? R.pkg.p : 0;
    R.summary = `need ~${R.kwp} kWp → ${R.pkg?R.pkg.n:'custom quote'}`;
  } else {
    const maxMono = i.goal==='hybrid'?10:6;
    const invKw = STD_INV.find(k=>k>=needAc-1e-9)||ceil(needAc);
    if(R.phase===1 && invKw>maxMono){ R.notes.push(`For ${R.kwp} kWp a three-phase supply is usually needed.`); R.phase=3; }
    R.invKw=invKw;
    R.items=[{n:`Solar panels of ~${R.pw} W`,q:R.panels},
             {n:`${i.goal==='hybrid'?'Hybrid':'Grid-tied'} inverter ~${String(invKw)} kW, ${R.phase===3?'three-phase':'single-phase'}`,q:1}];
    if(R.battKwh) R.items.push({n:`Lithium battery ~${R.battKwh} kWh`,q:1});
    R.summary=`${R.kwp} kWp (${R.panels}×${R.pw} W), inverter ~${invKw} kW${R.battKwh?', battery ~'+R.battKwh+' kWh':''}`;
  }
  return R;
}

function pickBattery(ahNeed, V, type){
  let best=null;
  for (const b of CAT.batt.filter(x=>x.t===type || (type==='AGM' && x.v===6))){
    const series = V / b.v;
    const par = ceil(ahNeed / b.ah);
    if (par > K.maxParallel) continue;
    const q = series*par, cost = q*b.p;
    const score = cost + (par-1)*40; // prefer fewer parallel strings
    if (!best || score < best.score) best = {b, q, series, par, cost, score, ah:par*b.ah};
  }
  return best;
}

function pickMppt(wp, V, useBig){
  // returns [{c, q}] – one or more identical controllers
  const ok = CAT.mppt.filter(c=>c.pw[V] && (!useBig || c.maxV>=150));
  const single = ok.filter(c=>c.pw[V] >= wp);
  if (single.length) return {c:cheapest(single), q:1};
  const top = ok.reduce((a,b)=> (b.pw[V]>a.pw[V]?b:a));
  return {c:top, q:ceil(wp/top.pw[V])};
}

function sizeOffgridCatalog(i){
  const notes = [];
  const on = i.devices.filter(d=>d.on && d.q>0);
  const dcWh = on.filter(d=>d.dc).reduce((s,d)=>s+d.q*d.w*d.h,0);
  const acWh = on.filter(d=>!d.dc).reduce((s,d)=>s+d.q*d.w*d.h,0);
  const wh = dcWh + acWh/K.invEff;
  const acLoads = on.filter(d=>!d.dc).map(d=>d.q*d.w).sort((a,b)=>b-a);
  const peak = acLoads.length ? acLoads[0] + acLoads.slice(1).reduce((s,x)=>s+x,0)*0.5 : 0;
  let V = i.voltage==='auto' ? (wh<=1500 && peak<=1000 ? 12 : wh<=4000 ? 24 : 48) : +i.voltage;
  if ((i.type==='camper'||i.type==='boat') && i.voltage==='auto' && wh<=2500 && peak<=2400) V = 12;
  const ahNeed = wh * i.days / (V * K.dod);
  let bat = pickBattery(ahNeed, V, i.batType);
  if (!bat){ notes.push('The battery needed is very large for lead-acid batteries. We recommend a lithium system (on request).'); }
  const psh = K.psh[i.season];
  const wp = wh / (psh * K.offEff);
  let panelItem, useBig = false;
  if (wp <= 740){
    let best=null;
    for (const p of CAT.panelsSmall){ const q=ceil(wp/p.w); const c=q*p.p; if(!best||c<best.c) best={p,q,c}; }
    panelItem = {n:best.p.n, q:best.q, p:best.p.p, w:best.q*best.p.w};
  } else {
    useBig = true;
    let q = ceil(wp/CAT.panelBig.w); if (q%2) q++; // 2 in series for a 150V controller
    panelItem = {n:CAT.panelBig.n, q, p:CAT.panelBig.p, w:q*CAT.panelBig.w};
    if (i.type==='camper'||i.type==='boat') notes.push(`You need ${r0(wp)} Wp panels. That is a lot for a ${i.type==='boat'?'boat':'camper'}. Consider whether you can reduce consumption.`);
  }
  const mp = pickMppt(panelItem.w, V, useBig);
  let inv = null;
  if (peak > 0){
    const c = CAT.phoenix.filter(x=>x.v===V && x.w >= peak);
    inv = cheapest(c);
    if (!inv) notes.push(`The peak load ${r0(peak)} W is above the inverters for ${V} V in the shop. Choose a higher voltage or use the appliances one at a time.`);
  }
  const items = [panelItem, {n:mp.c.n, q:mp.q, p:mp.c.p}];
  if (bat) items.push({n:bat.b.n, q:bat.q, p:bat.b.p});
  if (inv) items.push({n:inv.n, q:1, p:inv.p});
  if (bat && bat.series>1) notes.push(`Batteries are connected ${bat.series} in series${bat.par>1?`, in ${bat.par} parallel strings`:''} for ${V} V.`);
  if (on.some(d=>d.id==='kettle'||d.id==='heater')) notes.push('Appliances with heating elements (kettle, hob, water heater) put a heavy load on an off-grid system. Gas is the better option.');
  const eq = items.reduce((s,x)=>s+x.q*x.p,0);
  return {wh:r0(wh), peak:r0(peak), V, ahNeed:r0(ahNeed), wp:r0(wp), bat, inv, items, eq:r0(eq*100)/100, notes};
}

const STD_A=[10,15,20,30,40,50,60,70,85,100], STD_W=[300,500,800,1200,1600,2000,3000,5000];
function offCore(i){
  const notes=[];
  const on = i.devices.filter(d=>d.on && d.q>0);
  const dcWh = on.filter(d=>d.dc).reduce((s,d)=>s+d.q*d.w*d.h,0);
  const acWh = on.filter(d=>!d.dc).reduce((s,d)=>s+d.q*d.w*d.h,0);
  const wh = dcWh + acWh/K.invEff;
  const acLoads = on.filter(d=>!d.dc).map(d=>d.q*d.w).sort((a,b)=>b-a);
  const peak = acLoads.length ? acLoads[0] + acLoads.slice(1).reduce((s,x)=>s+x,0)*0.5 : 0;
  let V = i.voltage==='auto' ? (wh<=1500 && peak<=1000 ? 12 : wh<=4000 ? 24 : 48) : +i.voltage;
  if ((i.type==='camper'||i.type==='boat') && i.voltage==='auto' && wh<=2500 && peak<=2400) V = 12;
  const ahNeed = wh * i.days / (V * K.dod);
  const wp = wh / (K.psh[i.season] * K.offEff);
  if (on.some(d=>d.id==='kettle'||d.id==='heater')) notes.push('Appliances with heating elements (kettle, hob, water heater) put a heavy load on an off-grid system. Gas is the better option.');
  return {notes, on, wh, peak, V, ahNeed, wp};
}
function sizeOffgridSize(i){
  const c = offCore(i); const {notes, wh, peak, V, ahNeed, wp} = c;
  const series = V/12; let best=null;
  for (const a of [100,150,200,230]){ const par=ceil(ahNeed/a); if(par>K.maxParallel) continue; const q=par*series; if(!best||q<best.q||(q===best.q&&a*par<best.ah)) best={a,par,q,ah:a*par}; }
  if(!best) notes.push('The battery needed is very large for lead-acid batteries. We recommend a lithium system (on request).');
  const pW=(C.offgrid&&C.offgrid.panelW)||400; const pq=Math.max(1,ceil(wp/pW)); const pTot=pq*pW;
  const amps=pTot/V*1.25; let ctrl=STD_A.find(a=>a>=amps); let cq=1; if(!ctrl){ cq=ceil(amps/100); ctrl=100; }
  let inv=null;
  if (peak>0){
    const list=(C.offgrid&&C.offgrid.inverters)||[];
    inv = list.filter(x=>x.w>=peak).sort((a,b)=>a.w-b.w)[0]||null;
    if(!inv){ const w=STD_W.find(w=>w>=peak); inv = w?{n:`Pure sine wave inverter ~${w} W, ${V} V`,w}:null; }
    if(!inv) notes.push(`The peak load ${r0(peak)} W is very high for an off-grid system. Use the powerful appliances one at a time.`);
    else if(inv.note) notes.push(inv.note);
  }
  const items=[{n:`Solar panels of ~${pW} W`,q:pq,w:pTot},{n:`MPPT charge controller ${ctrl} A for ${V} V`,q:cq}];
  if(best) items.push({n:`${i.batType} 12 V battery, ${best.a} Ah`,q:best.q});
  if(inv) items.push({n:inv.n,q:1});
  if(best && series>1) notes.push(`Batteries are connected ${series} in series${best.par>1?`, in ${best.par} parallel strings`:''} for ${V} V.`);
  return {wh:r0(wh), peak:r0(peak), V, ahNeed:r0(ahNeed), wp:r0(wp), bat:best?{ah:best.ah}:null, inv:inv?{w:inv.w,n:inv.n}:null, items, eq:0, notes, mode:'size'};
}
function sizeOffgrid(i){ return OMODE==='catalog' ? sizeOffgridCatalog(i) : sizeOffgridSize(i); }

/* ======================= PHOTOS (Wikimedia Commons, free licences) ======================= */
const PH = {
  house:['Waun Road house rooftop solar panels, Cwmbran - geograph.org.uk - 5787636.jpg','CC BY-SA 2.0','Jaggery'],
  business:['ZIPSA ZIP Vistalago free trade zone, Managua, aerial view.jpg','CC BY-SA 4.0','AWARGENAL'],
  villa:['Chioula.jpg','CC BY-SA 3.0','Joan Simon'],
  camper:['Motorhome de gran porte basado en camión circulando por la Ruta Nacional 12 a la altura de Capioví, provincia de Misiones, Argentina. El vehículo presenta una patente europea y un cartel frontal con la inscripción “France”.jpg','CC BY-SA 4.0','Horacio Cambeiro'],
  boat:['Solar panels on yacht at sea.jpg','CC BY-SA 3.0','author: see the file page'],
  goalGrid:['House Meter - Flickr - Brian in Cleveland.jpg','CC BY 2.0','Brian Cassidy'],
  goalHybrid:['Household battery storage.png','CC BY-SA 4.0','Batterlution'],
  roofTile:['Roof tiles packed in crate 1.jpg','CC BY-SA 4.0','W.carter'],
  roofMetal:['Corrugated metal roof-2.jpg','CC0','Wikideas1'],
  roofFlat:['Dornbirn-Forachstrasse 74-Subconstruction photovoltaic-07ASD.jpg','CC BY-SA 4.0','Asurnipal'],
  ground:['Ground mounted solar panels.gk.jpg','CC BY-SA 4.0','Grendelkhan'],
  shadeNone:['Solar panels on house roof.jpg','CC BY-SA 3.0','Gray Watson'],
  shadePart:['DSC 8700 A peaceful tropical guesthouse with wooden balconies and a red roof surrounded by lush gardens and shaded by large trees.jpg','CC BY-SA 4.0','PattayaPatrol'],
  shadeHeavy:['Sosnowiec, Biała 2 , 4 wrzesień 2024, KsP 220.jpg','CC BY-SA 4.0','Krzysztof Popławski'],
  phase1:['Circuit breaker 2 pole on DIN rail.JPG','CC BY-SA 3.0','Kae'],
  phase3:['Tarifschalter 1x(Eaton Z-TS50-3) 000.jpg','CC0','SweetWood'],
  unknown:['Question Mark Icon.png','CC0','SW.Games.USA'],
  sSummer:['Ground mounted solar panels.gk.jpg','CC BY-SA 4.0','Grendelkhan'],
  sSeason:['Spring meadow flowers, Runnymede - geograph.org.uk - 4498578.jpg','CC BY-SA 2.0','Stephen Craven'],
  sYear:['Solar panels in the snow (9250).jpg','CC BY 2.0','Stephen Yang / The Solutions Project'],
  days:['Overcast sky with a tree, sep 9 2026.jpg','CC0','Logan M Diel'],
  agm:['VRLA Valve-Regulated-Lead-Acid-Batteries 82645.jpg','CC BY 2.0','Emilian Robert Vicol'],
  gel:['12V VRLA Gel Battery.jpg','CC BY-SA 4.0','Paxtonphan'],
  when:['WallCalendar.jpg','Public domain','Claudio Elias'],
  led:['LED-E27-Light-Bulb-1134.jpg','CC BY-SA 4.0','Loadmaster (David R. Tribble)'],
  fridge12:['Rubbermaid DuraChill Cooler - Ice Chest (2613253830).jpg','CC BY 2.0','Rubbermaid Products'],
  fridge:['Freezer door open on refrigerator in home kitchen in New Orleans, March 2025.jpg','CC BY-SA 2.0','Infrogmation of New Orleans'],
  phone:['Inductive charging of LG smartphone (1).jpg','CC BY 2.0','LG Electronics'],
  laptop:['Laptop der Marke exone go 20240203 HOF06886 RAW-Export 000276.png','CC BY 4.0','PantheraLeo1359531'],
  tv:['A flat-screen television.jpg','CC BY-SA 4.0','EvanProdromou'],
  router:['ASUS Wi-Fi ROUTER TUF 6500.jpg','CC BY-SA 4.0','Dinkun Chen'],
  pump:['Abandoned electric water pump-IMG 1056.jpg','CC BY-SA 4.0','Bijay Chaurasia'],
  fan:['Polish made Clatronic 9" desk fan from the 1990s.jpg','CC BY 4.0','DiopherCava'],
  micro:['Microwave oven flashon.jpg','Public domain','Wrightmt'],
  kettle:['General electric - electric water kettle.jpg','CC BY-SA 4.0',"Cantons-de-l'Est"],
  tool:['Cordless drill Metabo BS 14,4 Li.JPG','CC0','Загрузкафайла'],
};
const phUrl = (k,w=480)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(PH[k][0])+'?width='+w;
const phPage = k=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(PH[k][0].replace(/ /g,'_'));
const esc = t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const EMO={house:'🏠',business:'🏭',villa:'🏡',camper:'🚐',boat:'⛵',goalGrid:'💡',goalHybrid:'🔋',roofTile:'🧱',roofMetal:'🏚️',roofFlat:'🏢',ground:'🌾',shadeNone:'☀️',shadePart:'🌤️',shadeHeavy:'🌳',phase1:'🔌',phase3:'⚡',unknown:'❓',sSummer:'☀️',sSeason:'🌼',sYear:'❄️',days:'☁️',agm:'🔋',gel:'🔋',when:'📅'};
const photo = (k,badge)=>`<span class="ph" data-e="${EMO[k]||'🖼️'}"><img src="${phUrl(k)}" alt="" onerror="this.parentNode.classList.add('noimg')">${badge?`<em>${badge}</em>`:''}</span>`;
const D='#2d3439', G=C.brand.primary;
const IMG = {};
['house','business','villa','camper','boat','goalGrid','goalHybrid','roofTile','roofMetal','roofFlat','ground','phase1','phase3','unknown','sSummer','sSeason','sYear','agm','gel'].forEach(k=>IMG[k]=photo(k));
IMG.shade = lvl => photo({none:'shadeNone',part:'shadePart',heavy:'shadeHeavy'}[lvl]);
IMG.days = n => photo('days', n===1?'1 day':n+' days');
IMG.when = t => photo('when', t);
// The direction is a diagram, because a photo cannot show which way the roof faces
IMG.compass = (dir)=>{
  const cx=120, cy=62, R=40, col = dir==='N' ? '#d9534f' : G;
  const ang = {S:[180], SESW:[135,225], EW:[90,270], N:[0]}[dir];   // 0° = north, clockwise
  const pt=(deg,r)=>[cx+r*Math.sin(deg*Math.PI/180), cy-r*Math.cos(deg*Math.PI/180)];
  const arrow=deg=>{const [x1,y1]=pt(deg,6),[x2,y2]=pt(deg,R-6);return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="5" stroke-linecap="round" marker-end="url(#ah-${dir})"/>`;};
  const ticks=[0,45,90,135,180,225,270,315].map(d=>{const [a1,b1]=pt(d,R-(d%90?4:7)),[a2,b2]=pt(d,R);return `<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}" stroke="#9aa3aa" stroke-width="${d%90?1:2}"/>`;}).join('');
  const lab=(t,deg)=>{const [x,y]=pt(deg,R+11);return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="700" fill="${t==='N'?'#d9534f':D}">${t}</text>`;};
  return `<svg viewBox="0 0 240 125"><defs><marker id="ah-${dir}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${col}"/></marker></defs><circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="${D}" stroke-width="2"/>${ticks}${lab('N',0)}${lab('E',90)}${lab('S',180)}${lab('W',270)}${ang.map(arrow).join('')}<circle cx="${cx}" cy="${cy}" r="4.5" fill="${D}"/></svg>`;
};
const DEV_ICONS = new Proxy({}, {get:(_,k)=>`<img class="devimg" src="${phUrl(k,120)}" alt="" onerror="this.style.visibility='hidden'">`});
function credits(){
  return Object.keys(PH).filter((k,i,a)=>a.findIndex(x=>PH[x][0]===PH[k][0])===i).map(k=>`<a href="${phPage(k)}" target="_blank" rel="noopener">${esc(PH[k][0].replace(/\.(jpe?g|png)$/i,'').slice(0,60))}</a> (${esc(PH[k][2])}, ${PH[k][1]})`).join(' · ');
}

/* ======================= STATE ======================= */
const DEVICES0 = [
  {id:'led', n:'LED lighting', sub:'number of lamps', q:4, w:8, h:5, dc:true, on:true},
  {id:'fridge12', n:'12V cool box', sub:'camper/boat, 24 h', q:1, w:45, h:10, dc:true, on:true},
  {id:'fridge', n:'Fridge 230V', sub:'household, ~1 kWh per day', q:1, w:100, h:9, dc:false, on:false},
  {id:'phone', n:'Phone charging', sub:'', q:2, w:10, h:2, dc:true, on:true},
  {id:'laptop', n:'Laptop', sub:'', q:1, w:60, h:3, dc:false, on:true},
  {id:'tv', n:'TV', sub:'', q:1, w:70, h:3, dc:false, on:false},
  {id:'router', n:'Wi-Fi router', sub:'24 h', q:1, w:10, h:24, dc:false, on:false},
  {id:'pump', n:'Water pump', sub:'', q:1, w:400, h:0.5, dc:false, on:false},
  {id:'fan', n:'Fan', sub:'', q:1, w:40, h:4, dc:false, on:false},
  {id:'micro', n:'Microwave', sub:'', q:1, w:1000, h:0.2, dc:false, on:false},
  {id:'kettle', n:'Electric kettle', sub:'heating element', q:1, w:2000, h:0.1, dc:false, on:false},
  {id:'tool', n:'Power tool', sub:'drill, angle grinder', q:1, w:800, h:0.5, dc:false, on:false},
];
const S = {step:0, type:null, goal:null, bill:100, kwhMonth:0, price:K.pricePerKwh, roof:null, area:0, orient:null, shade:null, phase:null, when:null,
  season:null, days:null, batType:null, voltage:'auto', devices:JSON.parse(JSON.stringify(DEVICES0)), owner:null, contact:{name:'',phone:'',email:'',town:'',viber:true}};
const offgrid = ()=> ['camper','boat','villa'].includes(S.type);

/* ======================= STEPS ======================= */
const opt = (key,val,img,title,small)=>`<button class="opt ${S[key]===val?'sel':''}" data-k="${key}" data-v="${val}">${img}<b>${title}</b>${small?`<small>${small}</small>`:''}</button>`;
const STEPS_GRID = ['type','goal','bill','roof','orient','shade','phase','when','result'];
const STEPS_OFF  = ['type','season','devices','days','batType','when','result'];
const steps = ()=> S.type && offgrid() ? STEPS_OFF : STEPS_GRID;

const VIEWS = {
  type:()=>`<h1>How big a solar system do you need?</h1><p class="sub">Answer a few questions and see an estimated system size and ${INTRO}. It takes about a minute.</p>
    <h2>What is the system for?</h2><div class="opts">
    ${opt('type','house',IMG.house,'House','lower electricity bills')}
    ${opt('type','business',IMG.business,'Business, warehouse, workshop','high daytime usage')}
    ${OFF_TYPES.includes('villa')?opt('type','villa',IMG.villa,'Off-grid cottage','standalone system with batteries'):''}
    ${OFF_TYPES.includes('camper')?opt('type','camper',IMG.camper,'Camper / caravan','12V system'):''}
    ${OFF_TYPES.includes('boat')?opt('type','boat',IMG.boat,'Boat / yacht','12V system'):''}</div>`,
  goal:()=>`<h2>What is your main goal?</h2><p class="sub">If you are not sure, choose the first option. The designer will advise you.</p><div class="opts">
    ${opt('goal','grid',IMG.goalGrid,'Lower electricity bill','grid-tied system, no battery (best value)')}
    ${opt('goal','hybrid',IMG.goalHybrid,'Lower bill + backup power','hybrid system with battery')}</div>`,
  bill:()=>`<h2>How much do you pay for electricity per month on average?</h2><p class="sub">Use the average for the year. Winter and summer often differ a lot.</p>
    <div class="big" id="billv">${S.bill} €</div><input type="range" min="20" max="${S.type==='business'?3000:400}" step="${S.type==='business'?20:5}" value="${S.bill}" id="bill">
    <div class="row"><div class="field"><label>Or enter kWh per month (from your bill)</label><input type="number" min="0" id="kwh" value="${S.kwhMonth||''}" placeholder="e.g. 450"><span class="hint">If you enter kWh, the amount above is ignored.</span></div>
    <div class="field"><label>Price of 1 kWh incl. VAT (€)</label><input type="number" step="0.001" id="price" value="${S.price}"><span class="hint">${REGION.priceNote||'Default: a typical household unit rate in your area. Change it to the rate on your bill.'}</span></div></div>`,
  roof:()=>`<h2>Where will the panels be installed?</h2><p class="sub">Choose the photo that looks most like your roof.</p><div class="opts">
    ${opt('roof','tile',IMG.roofTile,'Pitched tiled or slate roof','the most common option for houses')}
    ${opt('roof','metal',IMG.roofMetal,'Metal sheet / panel roof','sheds, farm buildings, new houses')}
    ${opt('roof','flat',IMG.roofFlat,'Flat roof','concrete with waterproofing, terrace')}
    ${opt('roof','ground',IMG.ground,'On the ground','garden, field')}</div>
    <div class="row"><div class="field"><label>Free area (m²), if you know it</label><input type="number" min="0" id="area" value="${S.area||''}" placeholder="not sure"><span class="hint">Only the part that faces the sun, without chimneys and windows.</span></div></div>`,
  orient:()=> (S.roof==='flat'||S.roof==='ground')
    ? `<h2>Direction</h2><div class="info">On flat roofs and on the ground the panels go on frames facing south. This step is not needed. Press “Next”.</div>`
    : `<h2>Which way does the roof slope for the panels face?</h2><p class="sub">Stand with your back to the wall under the roof slope. The direction you are looking in is the direction of the slope. You can also check on Google Maps.</p><div class="opts">
    ${opt('orient','S',IMG.compass('S'),'South','most power')}
    ${opt('orient','SESW',IMG.compass('SESW'),'South-east / south-west','about 5% less')}
    ${opt('orient','EW',IMG.compass('EW'),'East / west','about 18% less')}
    ${opt('orient','N',IMG.compass('N'),'North','not recommended')}</div>`,
  shade:()=>`<h2>Is there shade on the roof during the day?</h2><p class="sub">Trees, neighbouring buildings, chimneys.</p><div class="opts">
    ${opt('shade','none',IMG.shade('none'),'No shade','sun all day')}
    ${opt('shade','part',IMG.shade('part'),'Some shade','morning or evening')}
    ${opt('shade','heavy',IMG.shade('heavy'),'Heavy shade','tall building or tree next to the roof')}</div>`,
  phase:()=>`<h2>What is the electricity supply to the property?</h2><p class="sub">Open the main fuse board (usually next to the meter) and look at the main switch.</p><div class="opts">
    ${opt('phase','1',IMG.phase1,'Single-phase','one main fuse')}
    ${opt('phase','3',IMG.phase3,'Three-phase','three linked fuses or one 3-pole switch')}
    ${opt('phase','unknown',IMG.unknown,'Not sure','we will decide based on the system size')}</div>`,
  season:()=>`<h2>When will you use the system?</h2><p class="sub">In winter the sun gives about 4 times less energy, so year-round use needs more panels.</p><div class="opts">
    ${opt('season','summer',IMG.sSummer,'Summer only','season, holidays')}
    ${opt('season','season',IMG.sSeason,'Spring – autumn','')}
    ${opt('season','year',IMG.sYear,'All year','including winter')}</div>`,
  devices:()=>`<h2>Which appliances will you power?</h2><p class="sub">Tick the appliances and adjust the number and hours per day. The power (W) is an example. The exact value is on the appliance label.</p>
    <div class="devhead"><span></span><span>Appliance</span><span>Qty</span><span>Power W</span><span>Hours/day</span></div>
    ${S.devices.map((d,ix)=>`<div class="dev ${d.on?'':'off'}">${DEV_ICONS[d.id]}<label class="nm"><input type="checkbox" data-dev="${ix}" ${d.on?'checked':''} style="width:auto;margin-right:6px;accent-color:${G}">${d.n}${d.sub?`<small>${d.sub}${d.dc?' · 12V':''}</small>`:(d.dc?'<small>12V</small>':'')}</label><input type="number" min="0" data-f="q" data-i="${ix}" value="${d.q}"><input type="number" min="0" data-f="w" data-i="${ix}" value="${d.w}"><input type="number" min="0" step="0.1" data-f="h" data-i="${ix}" value="${d.h}"></div>`).join('')}
    <p class="hint" id="whsum"></p>`,
  days:()=>`<h2>How many cloudy days in a row should it last?</h2><p class="sub">This sets the battery size. For a camper in summer, 1 day is usually enough.</p><div class="opts">
    ${[1,2,3].map(n=>opt('days',n,IMG.days(n),n===1?'1 day':n+' days',n===1?'cheapest':n===3?'maximum security':'recommended for a cottage')).join('')}</div>
    <div class="row"><div class="field"><label>System voltage</label><select id="volt">${['auto','12','24','48'].map(v=>`<option value="${v}" ${S.voltage===v?'selected':''}>${v==='auto'?'Automatic (recommended)':v+' V'}</option>`).join('')}</select><span class="hint">Campers and boats are usually 12 V.</span></div></div>`,
  batType:()=>`<h2>Which battery type do you prefer?</h2><div class="opts">
    ${opt('batType','AGM',IMG.agm,'AGM','lower price, suitable for seasonal use')}
    ${opt('batType','GEL',IMG.gel,'GEL','longer life with daily discharge')}</div>
    <p class="hint">Lithium batteries (LiFePO4) last many more cycles${OMODE==='catalog'?', but are not in the online shop':''}. Ask for a quote for them.</p>`,
  when:()=>`<h2>When are you planning the installation?</h2><div class="opts">
    ${opt('when','1m',IMG.when('within 1 month'),'Within 1 month','')}
    ${opt('when','3m',IMG.when('1–3 months'),'1–3 months','')}
    ${opt('when','6m',IMG.when('3–6 months'),'3–6 months','')}
    ${opt('when','info',IMG.when('researching'),'Just researching','')}</div>
    ${!offgrid()?`<h2 style="margin-top:20px">Do you own the property?</h2><div class="opts">${opt('owner','yes',IMG.house,'Yes','')}${opt('owner','no',IMG.unknown,'No / tenant','')}</div>`:''}`,
  result:()=> offgrid() ? resultOff() : resultGrid(),
};

const eur = x => '€'+x.toLocaleString('en-IE',{minimumFractionDigits:2,maximumFractionDigits:2});

const notesHtml = n => n.map(x=>`<div class="note">${x}</div>`).join('');

function leadScore(){
  let s=0;
  if (S.when==='1m') s+=3; else if (S.when==='3m') s+=2; else if (S.when==='6m') s+=1;
  if (!offgrid()){ if (S.owner==='yes') s+=2; const R=sizeGrid(gridInput()); if (R.annual>4000) s+=1; if (R.annual>12000) s+=1; }
  else { const R=sizeOffgrid(offInput()); if (R.eq>800||R.wh>1500) s+=1; s+=1; }
  return s>=5?['hot','🔥 Hot']:s>=3?['warm','🟡 Warm']:['cold','⚪ Researching'];
}
const gridInput = ()=>({bill:S.bill, kwhMonth:+S.kwhMonth||0, price:+S.price, goal:S.goal, roof:S.roof, area:+S.area||0, orient:S.orient, shade:S.shade, phase:S.phase});
const offInput = ()=>({type:S.type, devices:S.devices, season:S.season, days:S.days, batType:S.batType, voltage:S.voltage});
const TXT = {house:'House',business:'Business',villa:'Off-grid cottage',camper:'Camper',boat:'Boat',tile:'tiles',metal:'metal',flat:'flat',ground:'ground',S:'south',SESW:'SE/SW',EW:'east/west',N:'north',none:'none',part:'some',heavy:'heavy',summer:'summer',season:'spring–autumn',year:'all year','1m':'within 1 month','3m':'1–3 months','6m':'3–6 months',info:'researching'};

function contactForm(){
  const c=S.contact;
  return `<h2 style="margin-top:26px">Would you like an exact quote?</h2><p class="sub">A specialist from ${esc(C.brand.name)} will contact you${offgrid()?' and check the kit':' for a free consultation and site survey'}.</p>
  <div class="row" style="align-items:flex-start">
   <div class="field"><label>Full name *</label><input id="cn" maxlength="60" autocomplete="name" value="${esc(c.name)}"><span class="err" id="en"></span></div>
   <div class="field"><label>Phone *</label><input id="cp" type="tel" inputmode="tel" maxlength="20" autocomplete="tel" value="${esc(c.phone)}" placeholder="${esc(C.brand.phoneExample||'+353 87 123 4567')}"><span class="err" id="ep"></span></div>
  </div>
  <div class="row" style="align-items:flex-start">
   <div class="field"><label>Email *</label><input id="ce" type="email" maxlength="80" autocomplete="email" value="${esc(c.email)}" placeholder="name@example.com"><span class="err" id="ee"></span></div>
   <div class="field"><label>Town / area</label><input id="ct" maxlength="40" value="${esc(c.town)}" placeholder="${esc(C.brand.city||'your town')}"><span class="err"></span></div>
  </div>
  <label class="check"><input type="checkbox" id="cv" ${c.viber?'checked':''}> You can contact me on WhatsApp</label>
  <label class="check"><input type="checkbox" id="cg"> I agree that my details are used only to prepare a quote *</label><span class="err" id="eg"></span><br>
  <button class="btn" id="send">Send enquiry</button><div id="leadbox"></div>`;
}
// Phone: international format check
function normPhone(v){
  let d=v.replace(/[\s()\-]/g,'');
  if (d.startsWith('00359')) d='+'+d.slice(2);
  if (d.startsWith('+359')) d='0'+d.slice(4);
  return d;
}
const phoneOk = v => /^\+?\d{7,15}$/.test(v.replace(/[\s()\-.]/g,''));
const emailOk = v => /^[^\s@]{1,64}@[^\s@]+\.[a-z]{2,}$/i.test(v) && v.length<=80;
const nameOk = v => /^[\p{L}' .-]{2,60}$/u.test(v.trim()) && /\p{L}{2}/u.test(v);

function itemsTable(items, eq){
  const host = C.shopHost ? ` (${C.shopHost})` : '';
  return `<table><thead><tr><th>Product${host}</th><th class="num">Qty</th><th class="num">Unit price</th><th class="num">Total</th></tr></thead><tbody>
  ${items.map(x=>`<tr><td>${x.n}${SHOP?`<br><a href="${SHOP+encodeURIComponent(x.n.split(' (')[0])}" target="_blank" rel="noopener">view in shop ↗</a>`:''}</td><td class="num">${x.q}</td><td class="num">${eur(x.p)}</td><td class="num">${eur(x.q*x.p)}</td></tr>`).join('')}
  </tbody><tfoot><tr><td colspan="3">Equipment total</td><td class="num">${eur(eq)}</td></tr></tfoot></table>`;
}
function listTable(items){
  return `<table><thead><tr><th>Component</th><th class="num">Qty</th></tr></thead><tbody>
  ${items.map(x=>`<tr><td>${x.n}</td><td class="num">${x.q}</td></tr>`).join('')}</tbody></table>`;
}
function pkgCard(p, main){
  return `<div class="pkg ${main?'main':''}"><div><b>${p.n}</b>${p.desc?`<small>${p.desc}</small>`:''}<small>${p.install?'✔ installation and commissioning included':'equipment kit, installation quoted separately'}</small>${p.url?`<a href="${p.url}" target="_blank" rel="noopener">view on website ↗</a>`:''}</div><div class="pp">${p.p?eur(p.p):'price on request'}</div></div>`;
}
const kpiGrid = R => `<div class="kpis"><div class="kpi"><span>System size</span><b>${String(R.kwp)} kWp</b></div><div class="kpi"><span>Panels</span><b>${R.panels} × ${R.pw} W</b></div>
  <div class="kpi"><span>Generation</span><b>~${R.prod.toLocaleString('en-IE')} kWh/yr</b></div><div class="kpi"><span>Savings</span><b>~€${R.savings.toLocaleString('en-IE')}/yr</b></div></div>
  <p class="hint">Usage: ~${R.annual.toLocaleString('en-IE')} kWh/yr · panel area: ~${R.area} m² · ${R.phase===3?'three-phase':'single-phase'} connection</p>`;

function resultGrid(){
  const R = sizeGrid(gridInput()); const nm = esc(C.brand.name);
  const battInfo = R.battKwh ? `<div class="info">For a hybrid system we recommend a lithium battery of about <b>${R.battKwh} kWh</b> (half of your daily usage).</div>` : '';
  let body='', how='';
  if (R.mode==='catalog'){
    body = `<h2 style="margin-top:18px">Main equipment with shop prices</h2>${itemsTable(R.items,R.eq)}${battInfo}
      <div class="note">Not included: mounting frame, cables, protection, installation, design and grid connection paperwork. These depend on the roof and are confirmed at the site survey.</div>`;
    how = `The inverter is the cheapest suitable model in the shop, with a panel/inverter ratio of up to ${K.dcAc}.`;
  } else if (R.mode==='packages'){
    body = `<h2 style="margin-top:18px">Suggested package from ${nm}</h2>` + (R.pkg ? pkgCard(R.pkg,true) : '') +
      (R.alts && R.alts.length ? `<p class="hint" style="margin-top:12px">Another option of the same size:</p>${R.alts.map(p=>pkgCard(p,false)).join('')}` : '') +
      (R.pkg && R.battKwh && !(R.pkg.batt>0) ? battInfo : '') +
      `<div class="note">${C.grid.packagesNote || 'The package contents and price are confirmed at the site survey.'}</div>`;
    how = `The package is the smallest ready package from ${nm}, whose inverter covers the panels at a ratio of up to ${K.dcAc}.`;
  } else {
    body = `<h2 style="margin-top:18px">What equipment you need</h2>${listTable(R.items)}
      <div class="note">The price depends on the brands chosen and on the roof. ${nm} will give you an exact quote after a free site survey.</div>`;
    how = `The inverter is the nearest standard size, with a panel/inverter ratio of up to ${K.dcAc}.`;
  }
  return `<h1>Your estimated system</h1><p class="sub">${TXT[S.type]} · ${S.goal==='hybrid'?'hybrid system with battery':'grid-tied system'} · roof: ${TXT[S.roof]}</p>
  ${kpiGrid(R)}${notesHtml(R.notes)}${body}
  <details class="assump"><summary>How this was calculated</summary><p>Generation for the area (${esc(REGION.name)}): about ${REGION.yield} kWh per kWp per year facing south (conservative PVGIS-based estimate). Correction for direction and shade: ×${r1((S.roof==='flat'||S.roof==='ground'?K.orient.FLAT:K.orient[S.orient])*K.shade[S.shade]*100)/100}. Electricity price: ${R.price} €/kWh. The savings assume you use about ${S.goal==='hybrid'?85:60}% of the power you generate yourself; exported power is not included. ${how} Grants and export payments are not included in the savings.</p></details>
  ${contactForm()}`;
}
function resultOff(){
  const R = sizeOffgrid(offInput());
  const table = R.mode==='size' ? listTable(R.items) : itemsTable(R.items,R.eq);
  return `<h1>Your kit</h1><p class="sub">${TXT[S.type]} · ${TXT[S.season]} · ${S.days} ${S.days===1?'day':'days'} autonomy · ${R.V} V</p>
  <div class="kpis"><div class="kpi"><span>Daily consumption</span><b>${R.wh.toLocaleString('en-IE')} Wh</b></div><div class="kpi"><span>Panels</span><b>${R.items[0].w} Wp</b></div>
  <div class="kpi"><span>Battery</span><b>${R.bat?R.bat.ah+' Ah / '+R.V+' V':'—'}</b></div><div class="kpi"><span>Inverter</span><b>${R.inv?R.inv.w+' W':'not needed'}</b></div></div>
  ${notesHtml(R.notes)}${table}
  <div class="note">Cables, fuses, mounting and installation are not included. The specialist will add them to the kit${R.mode==='size'?' and give you a price':''}.</div>
  <details class="assump"><summary>How this was calculated</summary><p>Energy from 1 kWp per day for the chosen season: ${K.psh[S.season]} kWh (conservative seasonal values), with ${r0((1-K.offEff)*100)}% charging losses. The battery is sized for ${S.days} ${S.days===1?'day':'days'} with discharge down to 50% (for long AGM/GEL life): you need ${R.ahNeed} Ah at ${R.V} V. The inverter covers the most powerful appliance plus half of the others (${R.peak} W).</p></details>
  ${contactForm()}`;
}
function leadCard(){
  const [cls,label] = leadScore();
  let body;
  if (offgrid()){ const R=sizeOffgrid(offInput());
    body = `<b>Type:</b> ${TXT[S.type]} · ${TXT[S.season]} · ${S.days} days · ${R.V} V<br><b>Consumption:</b> ${R.wh} Wh/day, peak ${R.peak} W<br><b>Appliances:</b> ${S.devices.filter(d=>d.on).map(d=>`${d.n} ×${d.q}`).join(', ')}<br><b>Suggested kit:</b> ${R.items.map(x=>`${x.q}× ${x.n}`).join('; ')}${R.eq?`<br><b>Equipment:</b> ${eur(R.eq)}`:''}`;
  } else { const R=sizeGrid(gridInput());
    body = `<b>Property:</b> ${TXT[S.type]} · ${S.goal==='hybrid'?'hybrid':'grid-tied'} · owner: ${S.owner==='yes'?'yes':'no'}<br><b>Usage:</b> ~${R.annual} kWh/yr (${S.kwhMonth?S.kwhMonth+' kWh/mo':S.bill+' €/mo'})<br><b>Roof:</b> ${TXT[S.roof]}${S.area?', '+S.area+' m²':''}${S.orient&&!(S.roof==='flat'||S.roof==='ground')?', '+TXT[S.orient]:''}, shade: ${TXT[S.shade]}<br><b>Proposal:</b> ${R.summary}${R.eq?`<br><b>Estimated price:</b> ${eur(R.eq)}`:''}`;
  }
  return `<div class="lead" style="margin-top:16px"><h3>✅ The enquiry is ready. This is what the team at ${esc(C.brand.name)} will receive by email, Telegram or WhatsApp:</h3>
  <p><span class="tag ${cls}">${label}</span> · timeframe: ${TXT[S.when]}</p>
  <p><b>${esc(S.contact.name)}</b> · ☎ ${esc(S.contact.phone)} · ✉ ${esc(S.contact.email)} · ${esc(S.contact.town||'—')} ${S.contact.viber?'· 📱 WhatsApp: yes':''}</p><p>${body}</p>
  <p class="hint">In this demo the enquiry is not sent anywhere. In the live version it goes into a spreadsheet and as a notification to the team.</p></div>`;
}
function shell(){
  if (typeof document==='undefined' || !document.body) return;
  const b=C.brand, r=document.documentElement.style;
  r.setProperty('--green', b.primary); r.setProperty('--green-d', b.primaryDark||b.primary);
  r.setProperty('--green-l', `color-mix(in srgb, ${b.primary} 12%, white)`); r.setProperty('--on', b.onPrimary||'#fff'); r.setProperty('--accent', b.textAccent||b.primary); r.setProperty('--dark', b.dark||'#2d3439');
  const st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
  document.title='Solar calculator – demo for '+b.name;
  const tel = b.phone ? `<a href="tel:${b.phone.replace(/[^+0-9]/g,'')}">${esc(b.phone)}</a>` : '';
  const mail = b.email ? `<a href="mailto:${esc(b.email)}">${esc(b.email)}</a>` : '';
  document.body.innerHTML = `<div class="demo-bar">Demo version</div>
  <header><div class="hwrap"><div class="logo">${b.logo?`<img src="${b.logo}" alt="${esc(b.name)}" onerror="this.remove()"${b.logoBg?` style="background:${b.logoBg}"`:''}>`:''}<span>${esc(b.name)} · Calculator</span></div>
  <div class="hcontact">${[esc(b.city||''),tel,mail].filter(Boolean).join(' · ')}</div></div></header>
  <main><div class="card" id="app"></div></main>
  <footer>Results are estimates. An exact quote is prepared by a specialist from ${esc(b.name)} after a site survey.</footer>
  <div class="credits" id="credits"></div>`;
}
shell();

/* ======================= RENDER ======================= */
const app = document.getElementById('app');
function valid(){
  const k = steps()[S.step];
  if (['type','goal','roof','shade','phase','season','days','batType'].includes(k)) return S[k]!==null;
  if (k==='orient') return (S.roof==='flat'||S.roof==='ground') || S.orient!==null;
  if (k==='when') return S.when!==null && (offgrid() || S.owner!==null);
  if (k==='devices') return S.devices.some(d=>d.on && d.q>0 && d.w>0 && d.h>0);
  if (k==='bill') return (+S.kwhMonth>0) || (S.bill>0 && +S.price>0);
  return true;
}
function render(){
  const st = steps(), k = st[S.step], last = k==='result';
  const pct = r0(S.step/(st.length-1)*100);
  app.innerHTML = `<div class="stepinfo">${last?'Result':`Step ${S.step+1} of ${st.length-1}`}</div><div class="progress"><i style="width:${pct}%"></i></div>
    ${VIEWS[k]()}
    <div class="nav">${S.step>0?`<button class="btn ghost" id="back">← Back</button>`:'<span></span>'}${last?`<button class="btn ghost" id="restart">Start again</button>`:`<button class="btn" id="next" ${valid()?'':'disabled'}>${st[S.step+1]==='result'?'See the result →':'Next →'}</button>`}</div>`;
  bind(); window.scrollTo({top:0,behavior:'smooth'});
}
function refreshNext(){ const b=document.getElementById('next'); if(b) b.disabled=!valid(); }
function updWh(){ const el=document.getElementById('whsum'); if(!el) return; const on=S.devices.filter(d=>d.on); const wh=on.reduce((s,d)=>s+d.q*d.w*d.h,0); el.textContent = `In total about ${r0(wh)} Wh per day.`; }
function bind(){
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
    const k=b.dataset.k; let v=b.dataset.v; if(k==='days') v=+v;
    S[k]=v;
    if (k==='type'){ S.step=0; if(v==='camper'||v==='boat'){S.devices.find(d=>d.id==='fridge12').on=true;S.devices.find(d=>d.id==='fridge').on=false;} if(v==='villa'){S.devices.find(d=>d.id==='fridge12').on=false;S.devices.find(d=>d.id==='fridge').on=true;S.devices.find(d=>d.id==='tv').on=true;} }
    app.querySelectorAll(`.opt[data-k="${k}"]`).forEach(x=>x.classList.toggle('sel',x===b));
    refreshNext();
  });
  const on=(id,ev,fn)=>{const e=document.getElementById(id); if(e) e[ev]=fn;};
  on('next','onclick',()=>{ if(valid()){S.step++;render();} });
  on('back','onclick',()=>{S.step--;render();});
  on('restart','onclick',()=>{location.reload();});
  on('bill','oninput',e=>{S.bill=+e.target.value;document.getElementById('billv').textContent=S.bill+' €';refreshNext();});
  on('kwh','oninput',e=>{S.kwhMonth=+e.target.value||0;refreshNext();});
  on('price','oninput',e=>{S.price=+e.target.value||0;refreshNext();});
  on('area','oninput',e=>{S.area=+e.target.value||0;});
  on('volt','onchange',e=>{S.voltage=e.target.value;});
  app.querySelectorAll('[data-dev]').forEach(c=>c.onchange=()=>{S.devices[+c.dataset.dev].on=c.checked;c.closest('.dev').classList.toggle('off',!c.checked);updWh();refreshNext();});
  app.querySelectorAll('[data-f]').forEach(inp=>inp.oninput=()=>{S.devices[+inp.dataset.i][inp.dataset.f]=Math.max(0,+inp.value||0);updWh();refreshNext();});
  updWh();
  const cp=document.getElementById('cp');
  if (cp) cp.oninput=()=>{ cp.value=cp.value.replace(/[^0-9+ ()-]/g,'').slice(0,16); };
  on('send','onclick',()=>{
    const v=id=>document.getElementById(id).value.trim();
    S.contact={name:v('cn'),phone:v('cp'),email:v('ce'),town:v('ct'),viber:document.getElementById('cv').checked};
    const errs={en:nameOk(S.contact.name)?'':'Enter your name (letters only, at least 2).',
      ep:phoneOk(S.contact.phone)?'':'Enter a valid phone number.',
      ee:emailOk(S.contact.email)?'':'Enter a valid email address, e.g. name@example.com.',
      eg:document.getElementById('cg').checked?'':'Consent is needed to send the enquiry.'};
    let ok=true;
    for (const [id,msg] of Object.entries(errs)){ document.getElementById(id).textContent=msg; const inp={en:'cn',ep:'cp',ee:'ce'}[id]; if(inp) document.getElementById(inp).classList.toggle('bad',!!msg); if(msg) ok=false; }
    if(!ok){ document.getElementById('leadbox').innerHTML=''; return; }
    S.contact.phone=normPhone(S.contact.phone);
    document.getElementById('leadbox').innerHTML=leadCard();
  });
}
if (typeof module==='undefined'){ render(); document.getElementById('credits').innerHTML='<details><summary>Photo sources (Wikimedia Commons)</summary>'+credits()+'</details>'; }
if (typeof module!=='undefined') module.exports={sizeGrid,sizeOffgrid,CAT,K,DEVICES0,C};
