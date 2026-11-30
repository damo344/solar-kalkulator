/* Соларен калкулатор – общ двигател. Настройките идват от window.CALC_CONFIG. */
const CSS = "\n:root{\n  --green:#3abc91; --green-d:#2f9e79; --green-l:#e8f7f1;\n  --dark:#2d3439; --text:#333; --muted:#85868c; --line:#e2e2e2; --bg:#f4f4f4;\n  --warn:#f0a020; --warn-l:#fff6e5; --red:#d9534f;\n}\n*{box-sizing:border-box}\nbody{margin:0;font-family:Roboto,Helvetica,Arial,sans-serif;color:var(--text);background:var(--bg);line-height:1.5}\n.demo-bar{background:#fff3cd;color:#6b5200;font-size:13px;text-align:center;padding:6px 12px;border-bottom:1px solid #f0dc9a}\nheader{background:var(--dark);color:#fff}\n.hwrap{max-width:980px;margin:0 auto;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}\n.logo{display:flex;align-items:center;gap:10px;font-weight:900;font-size:22px;letter-spacing:.5px}\n.logo img{height:40px;background:#fff;border-radius:4px;padding:3px 6px}\n.logo span b{color:var(--accent,var(--green))}\n.hcontact{font-size:14px;color:#cfd3d6}\n.hcontact a{color:#fff;text-decoration:none;font-weight:500}\nmain{max-width:980px;margin:0 auto;padding:24px 20px 60px}\n.card{background:#fff;border-radius:6px;box-shadow:0 1px 3px rgba(0,0,0,.08);padding:28px}\nh1{font-size:28px;margin:0 0 6px;color:var(--dark)}\nh2{font-size:22px;margin:0 0 4px;color:var(--dark)}\n.sub{color:var(--muted);margin:0 0 22px}\n.progress{height:6px;background:var(--line);border-radius:3px;margin:0 0 22px;overflow:hidden}\n.progress i{display:block;height:100%;background:var(--green);transition:width .3s}\n.stepinfo{font-size:13px;color:var(--muted);margin-bottom:6px;text-transform:uppercase;letter-spacing:.6px}\n.opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;margin:18px 0}\n.opt{border:2px solid var(--line);border-radius:8px;padding:12px;cursor:pointer;background:#fff;text-align:left;font:inherit;color:inherit;transition:.15s;display:flex;flex-direction:column}\n.opt:hover{border-color:var(--green)}\n.opt.sel{border-color:var(--green);background:var(--green-l);box-shadow:0 0 0 3px color-mix(in srgb, var(--green) 20%, transparent)}\n.opt svg{width:100%;height:130px;display:block;background:#f7fbfd;border-radius:6px;margin-bottom:10px}\n.ph{position:relative;display:block;margin-bottom:10px}\n.ph img{width:100%;height:130px;object-fit:cover;display:block;border-radius:6px;background:#eef2f4}\n.ph.noimg img{visibility:hidden}\n.ph.noimg::after{content:attr(data-e);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:54px}\n.ph em{position:absolute;left:8px;bottom:8px;background:rgba(45,52,57,.85);color:#fff;font-style:normal;font-weight:700;font-size:14px;padding:3px 10px;border-radius:4px}\n.devimg{width:40px;height:40px;object-fit:cover;border-radius:6px;background:#eef2f4}\n.err{color:var(--red);font-size:13px;min-height:18px}\n.field input.bad{border-color:var(--red)}\n.credits{font-size:11px;color:var(--muted);max-width:980px;margin:0 auto;padding:0 20px 20px;text-align:left}\n.credits a{color:var(--muted)}\n.opt b{display:block;font-size:16px;color:var(--dark)}\n.opt small{display:block;color:var(--muted);font-size:13px;margin-top:3px}\n.row{display:flex;gap:16px;flex-wrap:wrap;align-items:flex-end;margin:14px 0}\n.field{display:flex;flex-direction:column;gap:4px;flex:1;min-width:180px}\n.field label{font-size:14px;font-weight:500}\n.field input,.field select{font:inherit;padding:10px 12px;border:1px solid #ccc;border-radius:4px}\n.field input:focus{outline:2px solid var(--green);border-color:var(--green)}\n.hint{font-size:13px;color:var(--muted)}\n.big{font-size:34px;font-weight:700;color:var(--accent,var(--green))}\ninput[type=range]{width:100%;accent-color:var(--green)}\n.nav{display:flex;justify-content:space-between;gap:10px;margin-top:24px}\n.btn{font:inherit;font-weight:500;border:0;border-radius:4px;padding:12px 24px;cursor:pointer;background:var(--green);color:var(--on,#fff);text-decoration:none;display:inline-block}\n.btn:hover{background:var(--green-d)}\n.btn:disabled{background:#b8bcbe;cursor:not-allowed}\n.btn.ghost{background:#fff;color:var(--dark);border:1px solid #ccc}\n.note{background:var(--warn-l);border-left:4px solid var(--warn);padding:10px 14px;border-radius:4px;font-size:14px;margin:12px 0}\n.info{background:var(--green-l);border-left:4px solid var(--green);padding:10px 14px;border-radius:4px;font-size:14px;margin:12px 0}\n.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:18px 0}\n.kpi{background:var(--bg);border-radius:6px;padding:14px}\n.kpi span{display:block;font-size:13px;color:var(--muted)}\n.kpi b{font-size:24px;color:var(--dark)}\ntable{width:100%;border-collapse:collapse;margin:12px 0;font-size:15px}\nth,td{text-align:left;padding:9px 8px;border-bottom:1px solid var(--line);vertical-align:top}\nth{font-size:13px;color:var(--muted);font-weight:500}\ntd.num,th.num{text-align:right;white-space:nowrap}\ntfoot td{font-weight:700;font-size:17px;border-bottom:0}\ntd a{color:var(--green-d);font-size:13px}\n.dev{display:grid;grid-template-columns:44px 1fr 70px 80px 70px;gap:8px;align-items:center;padding:8px;border:1px solid var(--line);border-radius:6px;margin-bottom:6px}\n.dev.off{opacity:.45}\n\n.dev input{width:100%;padding:6px;border:1px solid #ccc;border-radius:4px;font:inherit;font-size:14px}\n.dev .nm{font-weight:500;font-size:15px}\n.dev .nm small{display:block;color:var(--muted);font-weight:400;font-size:12px}\n.devhead{display:grid;grid-template-columns:44px 1fr 70px 80px 70px;gap:8px;font-size:12px;color:var(--muted);padding:0 8px}\n.lead{border:2px dashed var(--green);border-radius:8px;padding:16px;background:#fbfffd;font-size:14px}\n.lead h3{margin:0 0 8px;font-size:16px}\n.tag{display:inline-block;padding:2px 10px;border-radius:20px;font-size:13px;font-weight:700}\n.tag.hot{background:#ffe1df;color:#b3261e}.tag.warm{background:#fff1cc;color:#8a6100}.tag.cold{background:#e7e9eb;color:#555}\n.check{display:flex;gap:8px;align-items:center;font-size:14px;margin:6px 0}\n.check input{accent-color:var(--green);width:18px;height:18px}\nfooter{text-align:center;color:var(--muted);font-size:13px;padding:20px}\n.assump{font-size:13px;color:var(--muted)}\n.assump summary{cursor:pointer;color:var(--dark);font-weight:500}\n@media(max-width:600px){.card{padding:18px}h1{font-size:23px}\n .dev,.devhead{grid-template-columns:40px repeat(3,minmax(0,1fr))}\n .dev .nm{grid-column:2/5}\n .dev input[data-f]{grid-row:2}\n .dev input[data-f=q]{grid-column:2}.dev input[data-f=w]{grid-column:3}.dev input[data-f=h]{grid-column:4}\n .dev .devimg{grid-row:1/3}\n .devhead span:nth-child(2){display:none}\n .hwrap{justify-content:center;text-align:center}}\n.dev input{min-width:0}\n\n.pkg{display:flex;justify-content:space-between;gap:12px;border:1px solid var(--line);border-radius:8px;padding:14px;margin:8px 0;background:#fff}\n.pkg.main{border:2px solid var(--green);background:var(--green-l)}\n.pkg b{color:var(--dark);font-size:16px}\n.pkg small{display:block;color:var(--muted);font-size:13px;margin-top:3px}\n.pkg a{font-size:13px;color:var(--green-d)}\n.pkg .pp{font-size:20px;font-weight:700;white-space:nowrap;color:var(--dark)}\n@media(max-width:600px){.pkg{flex-direction:column}}\n";

/* ======================= ДАННИ (от shop.3k-solar.bg, 29.11.2026) ======================= */
const C = (typeof window!=='undefined' && window.CALC_CONFIG) || globalThis.CALC_CONFIG;
const CAT = C.catalog || {};
const SHOP = C.shopSearch || null;
const GMODE = C.grid.mode;
const OMODE = C.offgrid ? C.offgrid.mode : null;
const OFF_TYPES = C.offgrid ? (C.offgrid.types||['villa','camper','boat']) : [];
const INTRO = GMODE==='catalog' ? `оборудване с цените от магазина на ${C.brand.name}` : GMODE==='packages' ? `кой пакет на ${C.brand.name} ви подхожда` : 'какво оборудване ви трябва';
/* ======================= КОНСТАНТИ (с източник) ======================= */
const K = {
  pricePerKwh: 0.155,      // Енерго-Про, дневна тарифа 0,12927 €/kWh без ДДС (КЕВР, от 01.07.2026) + 20% ДДС
  yieldVarna: 1400,        // kWh/kWp/год, юг, оптимален наклон, 14% загуби (PVGIS, консервативно)
  orient: {S:1.0, SESW:0.95, EW:0.82, N:0.6, FLAT:0.97},
  shade: {none:1.0, part:0.85, heavy:0.65},
  m2PerPanelPitched: 2.8,  // Longi 620W ~2.7 m² + разстояние
  m2PerPanelFlat: 5.0,     // плосък покрив/терен: конструкции под наклон с разстояние между редовете
  dcAc: 1.25,              // макс. съотношение DC (панели) / AC (инвертор)
  selfUse: {grid:0.6, hybrid:0.85},
  // Офгрид: kWh на 1 kWp на ден за Варна (сезонни средни 7,02 / 5,22 / 3,14 / 1,84) – проектни стойности
  psh: {summer:5.0, season:3.1, year:1.8},
  offEff: 0.85,            // зареждане на оловна батерия, кабели, температура
  dod: 0.5,                // допустим разряд за AGM/GEL
  invEff: 0.9,
  maxParallel: 3,
};
const REGION = Object.assign({name:'Варна', yield:K.yieldVarna}, C.region||{});

/* ======================= ЛОГИКА ======================= */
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
    if (maxP<panels){ notes.push(`Площта от ${i.area} m² събира около ${maxP} панела. Системата е ограничена до площта и ще покрие по-малка част от потреблението.`); panels=Math.max(1,maxP); }
  }
  const kwp = panels*pw/1000, prod = kwp*yieldEff;
  const phase = i.phase==='unknown' ? (kwp>7.5?3:1) : +i.phase;
  if (kwp>20) notes.push('Над 20 kW не важи облекченият режим без разрешение за строеж. Специалистът ще уточни процедурата.');
  if (i.orient==='N' && !flat) notes.push('Северен скат дава около 40% по-малко ток. Специалистът ще прецени дали си струва.');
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
    if(!cands.length&&R.phase===1){ R.notes.push(`За ${R.kwp} kWp е нужно трифазно захранване. Монофазните инвертори в магазина са до ${i.goal==='hybrid'?10:6} kW.`); R.phase=3; cands=list.filter(x=>x.ph===3&&x.kw>=needAc); }
    const inv=cheapest(cands); R.inv=inv;
    if(inv && R.kwpRaw/inv.kw<0.6) R.notes.push(`Инверторът (${inv.kw} kW) е с голям резерв спрямо панелите. Специалистът може да предложи по-подходящ модел.`);
    if(!inv) R.notes.push('Системата е по-голяма от инверторите в онлайн магазина. Ще ви трябва индивидуален проект.');
    R.items=[{n:CAT.panelBig.n,q:R.panels,p:CAT.panelBig.p}]; if(inv) R.items.push({n:inv.n,q:1,p:inv.p});
    R.eq=r0(R.items.reduce((s,x)=>s+x.q*x.p,0)*100)/100;
    R.summary=`${R.kwp} kWp (${R.panels}×${R.pw} W), ${inv?inv.n:'индивидуален инвертор'}`;
  } else if (GMODE==='packages'){
    const P=C.grid.packages; const wantBatt=i.goal==='hybrid';
    const roofOk=p=>!p.roof||[].concat(p.roof).includes(i.roof);
    let P0=P.filter(roofOk);
    const fitsIn=(L,ph)=>L.filter(p=>(p.ph==null||p.ph===ph)&&p.kw>=needAc-1e-9);
    if(!fitsIn(P0,R.phase).length && fitsIn(P,R.phase).length){ if(P.some(p=>p.roof)) R.notes.push(`За тази мощност ${nm} има готов пакет за друг вид покрив. Цената за вашия покрив може да се различава леко и ще бъде уточнена в офертата.`); const cnt={};P.forEach(p=>{if(p.roof)cnt[p.roof]=(cnt[p.roof]||0)+1;});const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];const T=P.filter(p=>p.roof===top);P0=fitsIn(T,R.phase).length?T:P; }
    const fits=ph=>fitsIn(P0,ph);
    let c=fits(R.phase);
    if(!c.length && R.phase===1 && fits(3).length){ R.notes.push(`За ${R.kwp} kWp е нужно трифазно захранване.`); R.phase=3; c=fits(3); }
    let pref=c.filter(p=>(p.batt>0)===wantBatt);
    if(!pref.length && c.length) R.notes.push(wantBatt ? `${nm} няма подходящ пакет с батерия за тази мощност. Показваме най-близкия.` : `Подходящите пакети на ${nm} за тази мощност са с батерия. Те също намаляват сметката и дават резервно захранване при спиране на тока.`);
    if(!pref.length) pref=c;
    const minKw = pref.length ? Math.min(...pref.map(p=>p.kw)) : null;
    const bt=R.battKwh||0;
    const bScore=p=>!(wantBatt&&p.batt>0)?0:(p.batt>=bt-0.5?p.batt-bt:1000+(bt-p.batt));
    const same = pref.filter(p=>p.kw===minKw).sort((a,b)=>(bScore(a)-bScore(b))||((a.p==null?1e12:a.p)-(b.p==null?1e12:b.p)));
    R.pkg=same[0]||null; R.alts=same.slice(1,3);
    if(!R.pkg) R.notes.push(`Нужната мощност (~${R.kwp} kWp) е над готовите пакети на ${nm}. Ще получите индивидуална оферта.`);
    R.eq = R.pkg && R.pkg.p ? R.pkg.p : 0;
    R.summary = `нужни ~${R.kwp} kWp → ${R.pkg?R.pkg.n:'индивидуална оферта'}`;
  } else {
    const maxMono = i.goal==='hybrid'?10:6;
    const invKw = STD_INV.find(k=>k>=needAc-1e-9)||ceil(needAc);
    if(R.phase===1 && invKw>maxMono){ R.notes.push(`За ${R.kwp} kWp обикновено е нужно трифазно захранване.`); R.phase=3; }
    R.invKw=invKw;
    R.items=[{n:`Фотоволтаични панели по ~${R.pw} W`,q:R.panels},
             {n:`${i.goal==='hybrid'?'Хибриден':'Мрежов'} инвертор ~${String(invKw).replace('.',',')} kW, ${R.phase===3?'трифазен':'монофазен'}`,q:1}];
    if(R.battKwh) R.items.push({n:`Литиева батерия ~${R.battKwh} kWh`,q:1});
    R.summary=`${R.kwp} kWp (${R.panels}×${R.pw} W), инвертор ~${invKw} kW${R.battKwh?', батерия ~'+R.battKwh+' kWh':''}`;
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
    const score = cost + (par-1)*40; // предпочитаме по-малко паралелни редове
    if (!best || score < best.score) best = {b, q, series, par, cost, score, ah:par*b.ah};
  }
  return best;
}

function pickMppt(wp, V, useBig){
  // връща [{c, q}] – един или няколко еднакви контролера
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
  if (!bat){ notes.push('Нужната батерия е много голяма за оловни батерии. Препоръчваме литиева система (по запитване).'); }
  const psh = K.psh[i.season];
  const wp = wh / (psh * K.offEff);
  let panelItem, useBig = false;
  if (wp <= 740){
    let best=null;
    for (const p of CAT.panelsSmall){ const q=ceil(wp/p.w); const c=q*p.p; if(!best||c<best.c) best={p,q,c}; }
    panelItem = {n:best.p.n, q:best.q, p:best.p.p, w:best.q*best.p.w};
  } else {
    useBig = true;
    let q = ceil(wp/CAT.panelBig.w); if (q%2) q++; // по 2 в серия за 150V контролер
    panelItem = {n:CAT.panelBig.n, q, p:CAT.panelBig.p, w:q*CAT.panelBig.w};
    if (i.type==='camper'||i.type==='boat') notes.push(`Нужни са ${r0(wp)} Wp панели. Това е много за ${i.type==='boat'?'лодка':'кемпер'}. Помислете дали може да намалите консумацията.`);
  }
  const mp = pickMppt(panelItem.w, V, useBig);
  let inv = null;
  if (peak > 0){
    const c = CAT.phoenix.filter(x=>x.v===V && x.w >= peak);
    inv = cheapest(c);
    if (!inv) notes.push(`Пиковото натоварване ${r0(peak)} W е над инверторите за ${V} V в магазина. Изберете по-високо напрежение или ползвайте уредите поотделно.`);
  }
  const items = [panelItem, {n:mp.c.n, q:mp.q, p:mp.c.p}];
  if (bat) items.push({n:bat.b.n, q:bat.q, p:bat.b.p});
  if (inv) items.push({n:inv.n, q:1, p:inv.p});
  if (bat && bat.series>1) notes.push(`Батериите се свързват по ${bat.series} последователно${bat.par>1?`, в ${bat.par} паралелни реда`:''} за ${V} V.`);
  if (on.some(d=>d.id==='kettle'||d.id==='heater')) notes.push('Уреди с нагревател (кана, котлон, бойлер) натоварват силно автономна система. По-изгодно е да ползвате газ.');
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
  if (on.some(d=>d.id==='kettle'||d.id==='heater')) notes.push('Уреди с нагревател (кана, котлон, бойлер) натоварват силно автономна система. По-изгодно е да ползвате газ.');
  return {notes, on, wh, peak, V, ahNeed, wp};
}
function sizeOffgridSize(i){
  const c = offCore(i); const {notes, wh, peak, V, ahNeed, wp} = c;
  const series = V/12; let best=null;
  for (const a of [100,150,200,230]){ const par=ceil(ahNeed/a); if(par>K.maxParallel) continue; const q=par*series; if(!best||q<best.q||(q===best.q&&a*par<best.ah)) best={a,par,q,ah:a*par}; }
  if(!best) notes.push('Нужната батерия е много голяма за оловни батерии. Препоръчваме литиева система (по запитване).');
  const pW=(C.offgrid&&C.offgrid.panelW)||400; const pq=Math.max(1,ceil(wp/pW)); const pTot=pq*pW;
  const amps=pTot/V*1.25; let ctrl=STD_A.find(a=>a>=amps); let cq=1; if(!ctrl){ cq=ceil(amps/100); ctrl=100; }
  let inv=null;
  if (peak>0){
    const list=(C.offgrid&&C.offgrid.inverters)||[];
    inv = list.filter(x=>x.w>=peak).sort((a,b)=>a.w-b.w)[0]||null;
    if(!inv){ const w=STD_W.find(w=>w>=peak); inv = w?{n:`Инвертор с чиста синусоида ~${w} W, ${V} V`,w}:null; }
    if(!inv) notes.push(`Пиковото натоварване ${r0(peak)} W е много голямо за автономна система. Ползвайте мощните уреди поотделно.`);
    else if(inv.note) notes.push(inv.note);
  }
  const items=[{n:`Соларни панели по ~${pW} W`,q:pq,w:pTot},{n:`MPPT соларен контролер ${ctrl} A за ${V} V`,q:cq}];
  if(best) items.push({n:`${i.batType} батерия 12 V, ${best.a} Ah`,q:best.q});
  if(inv) items.push({n:inv.n,q:1});
  if(best && series>1) notes.push(`Батериите се свързват по ${series} последователно${best.par>1?`, в ${best.par} паралелни реда`:''} за ${V} V.`);
  return {wh:r0(wh), peak:r0(peak), V, ahNeed:r0(ahNeed), wp:r0(wp), bat:best?{ah:best.ah}:null, inv:inv?{w:inv.w,n:inv.n}:null, items, eq:0, notes, mode:'size'};
}
function sizeOffgrid(i){ return OMODE==='catalog' ? sizeOffgridCatalog(i) : sizeOffgridSize(i); }

/* ======================= СНИМКИ (Wikimedia Commons, свободни лицензи) ======================= */
const PH = {
  house:['Waun Road house rooftop solar panels, Cwmbran - geograph.org.uk - 5787636.jpg','CC BY-SA 2.0','Jaggery'],
  business:['ZIPSA ZIP Vistalago free trade zone, Managua, aerial view.jpg','CC BY-SA 4.0','AWARGENAL'],
  villa:['Chioula.jpg','CC BY-SA 3.0','Joan Simon'],
  camper:['Motorhome de gran porte basado en camión circulando por la Ruta Nacional 12 a la altura de Capioví, provincia de Misiones, Argentina. El vehículo presenta una patente europea y un cartel frontal con la inscripción “France”.jpg','CC BY-SA 4.0','Horacio Cambeiro'],
  boat:['Solar panels on yacht at sea.jpg','CC BY-SA 3.0','автор: виж страницата на файла'],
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
IMG.days = n => photo('days', n===1?'1 ден':n+' дни');
IMG.when = t => photo('when', t);
// Посоката е схема, защото на снимка не се вижда накъде гледа покривът
IMG.compass = (dir)=>{
  const cx=120, cy=62, R=40, col = dir==='N' ? '#d9534f' : G;
  const ang = {S:[180], SESW:[135,225], EW:[90,270], N:[0]}[dir];   // 0° = север, по часовника
  const pt=(deg,r)=>[cx+r*Math.sin(deg*Math.PI/180), cy-r*Math.cos(deg*Math.PI/180)];
  const arrow=deg=>{const [x1,y1]=pt(deg,6),[x2,y2]=pt(deg,R-6);return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="5" stroke-linecap="round" marker-end="url(#ah-${dir})"/>`;};
  const ticks=[0,45,90,135,180,225,270,315].map(d=>{const [a1,b1]=pt(d,R-(d%90?4:7)),[a2,b2]=pt(d,R);return `<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}" stroke="#9aa3aa" stroke-width="${d%90?1:2}"/>`;}).join('');
  const lab=(t,deg)=>{const [x,y]=pt(deg,R+11);return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="700" fill="${t==='С'?'#d9534f':D}">${t}</text>`;};
  return `<svg viewBox="0 0 240 125"><defs><marker id="ah-${dir}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${col}"/></marker></defs><circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="${D}" stroke-width="2"/>${ticks}${lab('С',0)}${lab('И',90)}${lab('Ю',180)}${lab('З',270)}${ang.map(arrow).join('')}<circle cx="${cx}" cy="${cy}" r="4.5" fill="${D}"/></svg>`;
};
const DEV_ICONS = new Proxy({}, {get:(_,k)=>`<img class="devimg" src="${phUrl(k,120)}" alt="" onerror="this.style.visibility='hidden'">`});
function credits(){
  return Object.keys(PH).filter((k,i,a)=>a.findIndex(x=>PH[x][0]===PH[k][0])===i).map(k=>`<a href="${phPage(k)}" target="_blank" rel="noopener">${esc(PH[k][0].replace(/\.(jpe?g|png)$/i,'').slice(0,60))}</a> (${esc(PH[k][2])}, ${PH[k][1]})`).join(' · ');
}

/* ======================= СЪСТОЯНИЕ ======================= */
const DEVICES0 = [
  {id:'led', n:'LED осветление', sub:'брой лампи', q:4, w:8, h:5, dc:true, on:true},
  {id:'fridge12', n:'12V хладилна кутия', sub:'кемпер/лодка, денонощно', q:1, w:45, h:10, dc:true, on:true},
  {id:'fridge', n:'Хладилник 230V', sub:'домашен, ~1 kWh на ден', q:1, w:100, h:9, dc:false, on:false},
  {id:'phone', n:'Зареждане на телефон', sub:'', q:2, w:10, h:2, dc:true, on:true},
  {id:'laptop', n:'Лаптоп', sub:'', q:1, w:60, h:3, dc:false, on:true},
  {id:'tv', n:'Телевизор', sub:'', q:1, w:70, h:3, dc:false, on:false},
  {id:'router', n:'Wi-Fi рутер', sub:'денонощно', q:1, w:10, h:24, dc:false, on:false},
  {id:'pump', n:'Водна помпа', sub:'', q:1, w:400, h:0.5, dc:false, on:false},
  {id:'fan', n:'Вентилатор', sub:'', q:1, w:40, h:4, dc:false, on:false},
  {id:'micro', n:'Микровълнова', sub:'', q:1, w:1000, h:0.2, dc:false, on:false},
  {id:'kettle', n:'Електрическа кана', sub:'нагревател', q:1, w:2000, h:0.1, dc:false, on:false},
  {id:'tool', n:'Ел. инструмент', sub:'бормашина, ъглошлайф', q:1, w:800, h:0.5, dc:false, on:false},
];
const S = {step:0, type:null, goal:null, bill:100, kwhMonth:0, price:K.pricePerKwh, roof:null, area:0, orient:null, shade:null, phase:null, when:null,
  season:null, days:null, batType:null, voltage:'auto', devices:JSON.parse(JSON.stringify(DEVICES0)), owner:null, contact:{name:'',phone:'',email:'',town:'',viber:true}};
const offgrid = ()=> ['camper','boat','villa'].includes(S.type);

/* ======================= СТЪПКИ ======================= */
const opt = (key,val,img,title,small)=>`<button class="opt ${S[key]===val?'sel':''}" data-k="${key}" data-v="${val}">${img}<b>${title}</b>${small?`<small>${small}</small>`:''}</button>`;
const STEPS_GRID = ['type','goal','bill','roof','orient','shade','phase','when','result'];
const STEPS_OFF  = ['type','season','devices','days','batType','when','result'];
const steps = ()=> S.type && offgrid() ? STEPS_OFF : STEPS_GRID;

const VIEWS = {
  type:()=>`<h1>Колко соларна система ви трябва?</h1><p class="sub">Отговорете на няколко въпроса и вижте ориентировъчна мощност и ${INTRO}. Отнема около минута.</p>
    <h2>За какво е системата?</h2><div class="opts">
    ${opt('type','house',IMG.house,'Къща','намаляване на сметката за ток')}
    ${opt('type','business',IMG.business,'Фирма, склад, цех','голяма консумация през деня')}
    ${OFF_TYPES.includes('villa')?opt('type','villa',IMG.villa,'Вила без ток','автономна система с батерии'):''}
    ${OFF_TYPES.includes('camper')?opt('type','camper',IMG.camper,'Кемпер / каравана','12V система'):''}
    ${OFF_TYPES.includes('boat')?opt('type','boat',IMG.boat,'Лодка / яхта','12V система'):''}</div>`,
  goal:()=>`<h2>Каква е основната ви цел?</h2><p class="sub">Ако не сте сигурни, изберете първото. Проектантът ще ви посъветва.</p><div class="opts">
    ${opt('goal','grid',IMG.goalGrid,'По-ниска сметка за ток','система за мрежата, без батерия (най-изгодна)')}
    ${opt('goal','hybrid',IMG.goalHybrid,'По-ниска сметка + резервно захранване','хибридна система с батерия')}</div>`,
  bill:()=>`<h2>Колко плащате средно на месец за ток?</h2><p class="sub">Вземете средното за година. Зимата и лятото често се различават много.</p>
    <div class="big" id="billv">${S.bill} €</div><input type="range" min="20" max="${S.type==='business'?3000:400}" step="${S.type==='business'?20:5}" value="${S.bill}" id="bill">
    <div class="row"><div class="field"><label>Или въведете kWh на месец (от фактурата)</label><input type="number" min="0" id="kwh" value="${S.kwhMonth||''}" placeholder="напр. 450"><span class="hint">Ако въведете kWh, сумата се пренебрегва.</span></div>
    <div class="field"><label>Цена на 1 kWh с ДДС (€)</label><input type="number" step="0.001" id="price" value="${S.price}"><span class="hint">${REGION.priceNote||'По подразбиране: дневна тарифа на Енерго-Про от 01.07.2026 (0,129 € + ДДС). Фирмите с пазарна цена я сменят.'}</span></div></div>`,
  roof:()=>`<h2>Къде ще се монтират панелите?</h2><p class="sub">Изберете снимката, която най-много прилича на вашия покрив.</p><div class="opts">
    ${opt('roof','tile',IMG.roofTile,'Скатен покрив с керемиди','най-честият вариант при къщи')}
    ${opt('roof','metal',IMG.roofMetal,'Ламарина / сандвич панел','складове, навеси, нови къщи')}
    ${opt('roof','flat',IMG.roofFlat,'Плосък покрив','бетон с хидроизолация, тераса')}
    ${opt('roof','ground',IMG.ground,'На земята','двор, парцел')}</div>
    <div class="row"><div class="field"><label>Свободна площ (m²), ако знаете</label><input type="number" min="0" id="area" value="${S.area||''}" placeholder="не знам"><span class="hint">Само частта, която гледа към слънцето, без комини и прозорци.</span></div></div>`,
  orient:()=> (S.roof==='flat'||S.roof==='ground')
    ? `<h2>Посока</h2><div class="info">При плосък покрив и терен панелите се монтират на конструкции, обърнати на юг. Тази стъпка не е нужна. Натиснете „Напред“.</div>`
    : `<h2>Накъде гледа скатът за панелите?</h2><p class="sub">Застанете с гръб към стената под ската. Посоката, в която гледате, е посоката на ската. Може да проверите и в Google Maps.</p><div class="opts">
    ${opt('orient','S',IMG.compass('S'),'Юг','най-много ток')}
    ${opt('orient','SESW',IMG.compass('SESW'),'Югоизток / югозапад','около 5% по-малко')}
    ${opt('orient','EW',IMG.compass('EW'),'Изток / запад','около 18% по-малко')}
    ${opt('orient','N',IMG.compass('N'),'Север','не се препоръчва')}</div>`,
  shade:()=>`<h2>Има ли сянка върху покрива през деня?</h2><p class="sub">Дървета, съседни сгради, комини.</p><div class="opts">
    ${opt('shade','none',IMG.shade('none'),'Няма сянка','слънце целия ден')}
    ${opt('shade','part',IMG.shade('part'),'Малко сянка','сутрин или вечер')}
    ${opt('shade','heavy',IMG.shade('heavy'),'Много сянка','висока сграда или дърво до покрива')}</div>`,
  phase:()=>`<h2>Какво е захранването на имота?</h2><p class="sub">Отворете главното ел. табло (обикновено до електромера) и вижте главния предпазител.</p><div class="opts">
    ${opt('phase','1',IMG.phase1,'Монофазно','един главен предпазител')}
    ${opt('phase','3',IMG.phase3,'Трифазно','три свързани предпазителя или един 3-полюсен')}
    ${opt('phase','unknown',IMG.unknown,'Не знам','ще го определим според мощността')}</div>`,
  season:()=>`<h2>Кога ще ползвате системата?</h2><p class="sub">През зимата слънцето дава около 4 пъти по-малко енергия, затова при целогодишно ползване са нужни повече панели.</p><div class="opts">
    ${opt('season','summer',IMG.sSummer,'Само лятото','сезон, отпуска')}
    ${opt('season','season',IMG.sSeason,'Пролет – есен','')}
    ${opt('season','year',IMG.sYear,'Целогодишно','включително зимата')}</div>`,
  devices:()=>`<h2>Какви уреди ще захранвате?</h2><p class="sub">Отбележете уредите и коригирайте броя и часовете на ден. Мощността (W) е примерна. Точната е написана на табелката на уреда.</p>
    <div class="devhead"><span></span><span>Уред</span><span>Брой</span><span>Мощност W</span><span>Часа/ден</span></div>
    ${S.devices.map((d,ix)=>`<div class="dev ${d.on?'':'off'}">${DEV_ICONS[d.id]}<label class="nm"><input type="checkbox" data-dev="${ix}" ${d.on?'checked':''} style="width:auto;margin-right:6px;accent-color:${G}">${d.n}${d.sub?`<small>${d.sub}${d.dc?' · 12V':''}</small>`:(d.dc?'<small>12V</small>':'')}</label><input type="number" min="0" data-f="q" data-i="${ix}" value="${d.q}"><input type="number" min="0" data-f="w" data-i="${ix}" value="${d.w}"><input type="number" min="0" step="0.1" data-f="h" data-i="${ix}" value="${d.h}"></div>`).join('')}
    <p class="hint" id="whsum"></p>`,
  days:()=>`<h2>Колко облачни дни подред трябва да издържи?</h2><p class="sub">Това определя размера на батерията. За кемпер през лятото обикновено стига 1 ден.</p><div class="opts">
    ${[1,2,3].map(n=>opt('days',n,IMG.days(n),n===1?'1 ден':n+' дни',n===1?'най-евтино':n===3?'максимална сигурност':'препоръчително за вила')).join('')}</div>
    <div class="row"><div class="field"><label>Напрежение на системата</label><select id="volt">${['auto','12','24','48'].map(v=>`<option value="${v}" ${S.voltage===v?'selected':''}>${v==='auto'?'Автоматично (препоръчително)':v+' V'}</option>`).join('')}</select><span class="hint">Кемперите и лодките обикновено са на 12 V.</span></div></div>`,
  batType:()=>`<h2>Какъв тип батерия предпочитате?</h2><div class="opts">
    ${opt('batType','AGM',IMG.agm,'AGM','по-ниска цена, подходяща за сезонно ползване')}
    ${opt('batType','GEL',IMG.gel,'GEL','по-дълъг живот при всекидневно разреждане')}</div>
    <p class="hint">Литиевите батерии (LiFePO4) издържат много повече цикли${OMODE==='catalog'?', но не са в онлайн магазина':''}. За тях поискайте оферта.</p>`,
  when:()=>`<h2>Кога планирате монтажа или покупката?</h2><div class="opts">
    ${opt('when','1m',IMG.when('до 1 мес.'),'До 1 месец','')}
    ${opt('when','3m',IMG.when('1–3 мес.'),'1–3 месеца','')}
    ${opt('when','6m',IMG.when('3–6 мес.'),'3–6 месеца','')}
    ${opt('when','info',IMG.when('проучвам'),'Само проучвам','')}</div>
    ${!offgrid()?`<h2 style="margin-top:20px">Собственик ли сте на имота?</h2><div class="opts">${opt('owner','yes',IMG.house,'Да','')}${opt('owner','no',IMG.unknown,'Не / наемател','')}</div>`:''}`,
  result:()=> offgrid() ? resultOff() : resultGrid(),
};

const eur = x => x.toLocaleString('bg-BG',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';

const notesHtml = n => n.map(x=>`<div class="note">${x}</div>`).join('');

function leadScore(){
  let s=0;
  if (S.when==='1m') s+=3; else if (S.when==='3m') s+=2; else if (S.when==='6m') s+=1;
  if (!offgrid()){ if (S.owner==='yes') s+=2; const R=sizeGrid(gridInput()); if (R.annual>4000) s+=1; if (R.annual>12000) s+=1; }
  else { const R=sizeOffgrid(offInput()); if (R.eq>800||R.wh>1500) s+=1; s+=1; }
  return s>=5?['hot','🔥 Горещ']:s>=3?['warm','🟡 Топъл']:['cold','⚪ Проучва'];
}
const gridInput = ()=>({bill:S.bill, kwhMonth:+S.kwhMonth||0, price:+S.price, goal:S.goal, roof:S.roof, area:+S.area||0, orient:S.orient, shade:S.shade, phase:S.phase});
const offInput = ()=>({type:S.type, devices:S.devices, season:S.season, days:S.days, batType:S.batType, voltage:S.voltage});
const TXT = {house:'Къща',business:'Фирма',villa:'Вила без ток',camper:'Кемпер',boat:'Лодка',tile:'керемиди',metal:'ламарина',flat:'плосък',ground:'терен',S:'юг',SESW:'ЮИ/ЮЗ',EW:'изток/запад',N:'север',none:'няма',part:'малко',heavy:'много',summer:'лято',season:'пролет–есен',year:'целогодишно','1m':'до 1 месец','3m':'1–3 месеца','6m':'3–6 месеца',info:'проучва'};

function contactForm(){
  const c=S.contact;
  return `<h2 style="margin-top:26px">Искате ли точна оферта?</h2><p class="sub">Специалист на ${esc(C.brand.name)} ще се свърже с вас${offgrid()?' и ще провери комплекта':' за безплатна консултация и оглед'}.</p>
  <div class="row" style="align-items:flex-start">
   <div class="field"><label>Име и фамилия *</label><input id="cn" maxlength="60" autocomplete="name" value="${esc(c.name)}"><span class="err" id="en"></span></div>
   <div class="field"><label>Телефон *</label><input id="cp" type="tel" inputmode="tel" maxlength="16" autocomplete="tel" value="${esc(c.phone)}" placeholder="0888 123 456"><span class="err" id="ep"></span></div>
  </div>
  <div class="row" style="align-items:flex-start">
   <div class="field"><label>Имейл *</label><input id="ce" type="email" maxlength="80" autocomplete="email" value="${esc(c.email)}" placeholder="ime@primer.bg"><span class="err" id="ee"></span></div>
   <div class="field"><label>Населено място</label><input id="ct" maxlength="40" value="${esc(c.town)}" placeholder="${esc(C.brand.city||'вашето населено място')}"><span class="err"></span></div>
  </div>
  <label class="check"><input type="checkbox" id="cv" ${c.viber?'checked':''}> Може да ми пишете във Viber</label>
  <label class="check"><input type="checkbox" id="cg"> Съгласен/на съм данните ми да бъдат използвани само за изготвяне на оферта *</label><span class="err" id="eg"></span><br>
  <button class="btn" id="send">Изпрати запитване</button><div id="leadbox"></div>`;
}
// Телефон: български мобилен (08X/09X + 7 цифри) или стационарен, с 0 или +359
function normPhone(v){
  let d=v.replace(/[\s()\-]/g,'');
  if (d.startsWith('00359')) d='+'+d.slice(2);
  if (d.startsWith('+359')) d='0'+d.slice(4);
  return d;
}
const phoneOk = v => /^0(8[789]\d{7}|9[89]\d{7}|[2-7]\d{7,8})$/.test(normPhone(v));
const emailOk = v => /^[^\s@]{1,64}@[^\s@]+\.[a-z]{2,}$/i.test(v) && v.length<=80;
const nameOk = v => /^[A-Za-zА-Яа-яЁёЍѝ' .-]{2,60}$/.test(v.trim()) && /[A-Za-zА-Яа-я]{2}/.test(v);

function itemsTable(items, eq){
  const host = C.shopHost ? ` (${C.shopHost})` : '';
  return `<table><thead><tr><th>Продукт${host}</th><th class="num">Бр.</th><th class="num">Ед. цена</th><th class="num">Сума</th></tr></thead><tbody>
  ${items.map(x=>`<tr><td>${x.n}${SHOP?`<br><a href="${SHOP+encodeURIComponent(x.n.split(' (')[0])}" target="_blank" rel="noopener">виж в магазина ↗</a>`:''}</td><td class="num">${x.q}</td><td class="num">${eur(x.p)}</td><td class="num">${eur(x.q*x.p)}</td></tr>`).join('')}
  </tbody><tfoot><tr><td colspan="3">Оборудване общо</td><td class="num">${eur(eq)}</td></tr></tfoot></table>`;
}
function listTable(items){
  return `<table><thead><tr><th>Компонент</th><th class="num">Бр.</th></tr></thead><tbody>
  ${items.map(x=>`<tr><td>${x.n}</td><td class="num">${x.q}</td></tr>`).join('')}</tbody></table>`;
}
function pkgCard(p, main){
  return `<div class="pkg ${main?'main':''}"><div><b>${p.n}</b>${p.desc?`<small>${p.desc}</small>`:''}<small>${p.install?'✔ с включен монтаж и пускане':'комплект оборудване, монтажът се уточнява'}</small>${p.url?`<a href="${p.url}" target="_blank" rel="noopener">виж на сайта ↗</a>`:''}</div><div class="pp">${p.p?eur(p.p):'цена по запитване'}</div></div>`;
}
const kpiGrid = R => `<div class="kpis"><div class="kpi"><span>Нужна мощност</span><b>${String(R.kwp).replace('.',',')} kWp</b></div><div class="kpi"><span>Панели</span><b>${R.panels} × ${R.pw} W</b></div>
  <div class="kpi"><span>Производство</span><b>~${R.prod.toLocaleString('bg-BG')} kWh/год</b></div><div class="kpi"><span>Икономия</span><b>~${R.savings.toLocaleString('bg-BG')} €/год</b></div></div>
  <p class="hint">Потребление: ~${R.annual.toLocaleString('bg-BG')} kWh/год · заета площ на панелите: ~${R.area} m² · ${R.phase===3?'трифазно':'монофазно'} присъединяване</p>`;

function resultGrid(){
  const R = sizeGrid(gridInput()); const nm = esc(C.brand.name);
  const battInfo = R.battKwh ? `<div class="info">За хибридна система препоръчваме литиева батерия около <b>${R.battKwh} kWh</b> (половината от дневното ви потребление).</div>` : '';
  let body='', how='';
  if (R.mode==='catalog'){
    body = `<h2 style="margin-top:18px">Основно оборудване с цени от магазина</h2>${itemsTable(R.items,R.eq)}${battInfo}
      <div class="note">Не са включени: конструкция, кабели, защити, монтаж, проект и документи за присъединяване към ЕРП. Те зависят от покрива и се уточняват при огледа.</div>`;
    how = `Инверторът е най-евтиният подходящ модел в магазина при съотношение панели/инвертор до ${K.dcAc}.`;
  } else if (R.mode==='packages'){
    body = `<h2 style="margin-top:18px">Подходящ пакет на ${nm}</h2>` + (R.pkg ? pkgCard(R.pkg,true) : '') +
      (R.alts && R.alts.length ? `<p class="hint" style="margin-top:12px">Друг вариант със същата мощност:</p>${R.alts.map(p=>pkgCard(p,false)).join('')}` : '') +
      (R.pkg && R.battKwh && !(R.pkg.batt>0) ? battInfo : '') +
      `<div class="note">${C.grid.packagesNote || 'Съдържанието и цената на пакета се потвърждават при огледа.'}</div>`;
    how = `Пакетът е най-малкият от готовите пакети на ${nm}, чийто инвертор покрива панелите при съотношение до ${K.dcAc}.`;
  } else {
    body = `<h2 style="margin-top:18px">Какво оборудване ви трябва</h2>${listTable(R.items)}
      <div class="note">Цената зависи от избраните марки и от покрива. ${nm} ще ви даде точна оферта след безплатен оглед.</div>`;
    how = `Инверторът е най-близкият стандартен размер при съотношение панели/инвертор до ${K.dcAc}.`;
  }
  return `<h1>Вашата ориентировъчна система</h1><p class="sub">${TXT[S.type]} · ${S.goal==='hybrid'?'хибридна система с батерия':'система за мрежата'} · покрив: ${TXT[S.roof]}</p>
  ${kpiGrid(R)}${notesHtml(R.notes)}${body}
  <details class="assump"><summary>Как е изчислено</summary><p>Производство за района (${esc(REGION.name)}): около ${REGION.yield} kWh на kWp годишно при южна посока (консервативна оценка по PVGIS). Корекция за посока и сянка: ×${r1((S.roof==='flat'||S.roof==='ground'?K.orient.FLAT:K.orient[S.orient])*K.shade[S.shade]*100)/100}. Цена на тока: ${R.price} €/kWh. Икономията приема, че използвате сами около ${S.goal==='hybrid'?85:60}% от произведения ток, а излишъкът не е включен. ${how} Системи до 20 kW на еднофамилни къщи за собствено потребление се изграждат без разрешение за строеж.</p></details>
  ${contactForm()}`;
}
function resultOff(){
  const R = sizeOffgrid(offInput());
  const table = R.mode==='size' ? listTable(R.items) : itemsTable(R.items,R.eq);
  return `<h1>Вашият комплект</h1><p class="sub">${TXT[S.type]} · ${TXT[S.season]} · ${S.days} ${S.days===1?'ден':'дни'} автономия · ${R.V} V</p>
  <div class="kpis"><div class="kpi"><span>Дневна консумация</span><b>${R.wh.toLocaleString('bg-BG')} Wh</b></div><div class="kpi"><span>Панели</span><b>${R.items[0].w} Wp</b></div>
  <div class="kpi"><span>Батерия</span><b>${R.bat?R.bat.ah+' Ah / '+R.V+' V':'—'}</b></div><div class="kpi"><span>Инвертор</span><b>${R.inv?R.inv.w+' W':'не е нужен'}</b></div></div>
  ${notesHtml(R.notes)}${table}
  <div class="note">Не са включени кабели, предпазители, конструкция и монтаж. Специалистът ще ги добави към комплекта${R.mode==='size'?' и ще ви даде цена':''}.</div>
  <details class="assump"><summary>Как е изчислено</summary><p>Енергия от 1 kWp на ден за избрания сезон: ${K.psh[S.season]} kWh (консервативни сезонни стойности за България), с ${r0((1-K.offEff)*100)}% загуби при зареждане. Батерията е оразмерена за ${S.days} ${S.days===1?'ден':'дни'} с разреждане до 50% (за дълъг живот на AGM/GEL): нужни са ${R.ahNeed} Ah при ${R.V} V. Инверторът покрива най-мощния уред плюс половината от останалите (${R.peak} W).</p></details>
  ${contactForm()}`;
}
function leadCard(){
  const [cls,label] = leadScore();
  let body;
  if (offgrid()){ const R=sizeOffgrid(offInput());
    body = `<b>Тип:</b> ${TXT[S.type]} · ${TXT[S.season]} · ${S.days} дни · ${R.V} V<br><b>Консумация:</b> ${R.wh} Wh/ден, пик ${R.peak} W<br><b>Уреди:</b> ${S.devices.filter(d=>d.on).map(d=>`${d.n} ×${d.q}`).join(', ')}<br><b>Предложен комплект:</b> ${R.items.map(x=>`${x.q}× ${x.n}`).join('; ')}${R.eq?`<br><b>Оборудване:</b> ${eur(R.eq)}`:''}`;
  } else { const R=sizeGrid(gridInput());
    body = `<b>Обект:</b> ${TXT[S.type]} · ${S.goal==='hybrid'?'хибридна':'за мрежата'} · собственик: ${S.owner==='yes'?'да':'не'}<br><b>Потребление:</b> ~${R.annual} kWh/год (${S.kwhMonth?S.kwhMonth+' kWh/мес':S.bill+' €/мес'})<br><b>Покрив:</b> ${TXT[S.roof]}${S.area?', '+S.area+' m²':''}${S.orient&&!(S.roof==='flat'||S.roof==='ground')?', '+TXT[S.orient]:''}, сянка: ${TXT[S.shade]}<br><b>Предложение:</b> ${R.summary}${R.eq?`<br><b>Ориентировъчна цена:</b> ${eur(R.eq)}`:''}`;
  }
  return `<div class="lead" style="margin-top:16px"><h3>✅ Запитването е готово. Ето какво ще получи екипът на ${esc(C.brand.name)} в Telegram, имейл или Viber:</h3>
  <p><span class="tag ${cls}">${label}</span> · срок: ${TXT[S.when]}</p>
  <p><b>${esc(S.contact.name)}</b> · ☎ ${esc(S.contact.phone)} · ✉ ${esc(S.contact.email)} · ${esc(S.contact.town||'—')} ${S.contact.viber?'· 📱 Viber: да':''}</p><p>${body}</p>
  <p class="hint">В демото запитването не се изпраща никъде. В реалната версия отива в таблица и като известие към екипа.</p></div>`;
}
function shell(){
  if (typeof document==='undefined' || !document.body) return;
  const b=C.brand, r=document.documentElement.style;
  r.setProperty('--green', b.primary); r.setProperty('--green-d', b.primaryDark||b.primary);
  r.setProperty('--green-l', `color-mix(in srgb, ${b.primary} 12%, white)`); r.setProperty('--on', b.onPrimary||'#fff'); r.setProperty('--accent', b.textAccent||b.primary); r.setProperty('--dark', b.dark||'#2d3439');
  const st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
  document.title='Соларен калкулатор – демо за '+b.name;
  const tel = b.phone ? `<a href="tel:${b.phone.replace(/[^+0-9]/g,'')}">${esc(b.phone)}</a>` : '';
  const mail = b.email ? `<a href="mailto:${esc(b.email)}">${esc(b.email)}</a>` : '';
  document.body.innerHTML = `<div class="demo-bar">Демо версия</div>
  <header><div class="hwrap"><div class="logo">${b.logo?`<img src="${b.logo}" alt="${esc(b.name)}" onerror="this.remove()">`:''}<span>${esc(b.name)} · Калкулатор</span></div>
  <div class="hcontact">${[esc(b.city||''),tel,mail].filter(Boolean).join(' · ')}</div></div></header>
  <main><div class="card" id="app"></div></main>
  <footer>Резултатите са ориентировъчни. Точна оферта се изготвя от специалист на ${esc(b.name)} след оглед.</footer>
  <div class="credits" id="credits"></div>`;
}
shell();

/* ======================= РЕНДЕР ======================= */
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
  app.innerHTML = `<div class="stepinfo">${last?'Резултат':`Стъпка ${S.step+1} от ${st.length-1}`}</div><div class="progress"><i style="width:${pct}%"></i></div>
    ${VIEWS[k]()}
    <div class="nav">${S.step>0?`<button class="btn ghost" id="back">← Назад</button>`:'<span></span>'}${last?`<button class="btn ghost" id="restart">Започни отначало</button>`:`<button class="btn" id="next" ${valid()?'':'disabled'}>${st[S.step+1]==='result'?'Виж резултата →':'Напред →'}</button>`}</div>`;
  bind(); window.scrollTo({top:0,behavior:'smooth'});
}
function refreshNext(){ const b=document.getElementById('next'); if(b) b.disabled=!valid(); }
function updWh(){ const el=document.getElementById('whsum'); if(!el) return; const on=S.devices.filter(d=>d.on); const wh=on.reduce((s,d)=>s+d.q*d.w*d.h,0); el.textContent = `Общо около ${r0(wh)} Wh на ден.`; }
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
    const errs={en:nameOk(S.contact.name)?'':'Въведете име (само букви, поне 2).',
      ep:phoneOk(S.contact.phone)?'':'Въведете валиден български номер, напр. 0888 123 456 или +359 888 123 456.',
      ee:emailOk(S.contact.email)?'':'Въведете валиден имейл, напр. ime@primer.bg.',
      eg:document.getElementById('cg').checked?'':'Нужно е съгласие, за да изпратим запитването.'};
    let ok=true;
    for (const [id,msg] of Object.entries(errs)){ document.getElementById(id).textContent=msg; const inp={en:'cn',ep:'cp',ee:'ce'}[id]; if(inp) document.getElementById(inp).classList.toggle('bad',!!msg); if(msg) ok=false; }
    if(!ok){ document.getElementById('leadbox').innerHTML=''; return; }
    S.contact.phone=normPhone(S.contact.phone);
    document.getElementById('leadbox').innerHTML=leadCard();
  });
}
if (typeof module==='undefined'){ render(); document.getElementById('credits').innerHTML='<details><summary>Източници на снимките (Wikimedia Commons)</summary>'+credits()+'</details>'; }
if (typeof module!=='undefined') module.exports={sizeGrid,sizeOffgrid,CAT,K,DEVICES0,C};
