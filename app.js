/* ============================================================
   Tboli East District RUP — shared application logic
   ============================================================ */
(function(){
'use strict';

/* Mark JS as available so CSS can safely hide reveal elements. */
document.documentElement.classList.add('js');

/* ---------- Theme (dark mode) ---------- */
const THEME_KEY='tbolieast-theme';
function applyTheme(t){
  document.documentElement.setAttribute('data-theme',t);
  try{localStorage.setItem(THEME_KEY,t);}catch(e){}
  document.querySelectorAll('[data-theme-toggle]').forEach(b=>{
    b.setAttribute('aria-label', t==='dark'?'Switch to light mode':'Switch to dark mode');
    b.setAttribute('aria-pressed', t==='dark');
    const s=b.querySelector('.theme-sun'), m=b.querySelector('.theme-moon');
    if(s&&m){ s.style.display = t==='dark'?'block':'none'; m.style.display = t==='dark'?'none':'block'; }
  });
}
let saved=null; try{saved=localStorage.getItem(THEME_KEY);}catch(e){}
applyTheme(saved || (window.matchMedia&&matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));

/* ---------- Nav shell (injected on every page) ---------- */
const NAV = [
  ['index.html','Home'],
  ['about.html','About'],
  ['agenda.html','Research Agenda'],
  ['repository.html','Repository'],
  ['utilization.html','Utilization'],
  ['congress.html','Congress'],
  ['dashboard.html','Analytics'],
  ['gallery.html','Gallery'],
  ['publications.html','Publications'],
  ['downloads.html','Downloads'],
  ['contact.html','Contact']
];

function buildShell(){
  const here=(location.pathname.split('/').pop()||'index.html');
  const navHost=document.getElementById('site-nav');
  if(navHost){
    navHost.innerHTML=`
    <div class="topbar">
      <div class="wrap">
        <div class="gov"><span class="dot"></span> Republic of the Philippines · Department of Education · Region XII SOCCSKSARGEN</div>
        <div><a href="admin.html">Admin Portal</a> · <a href="contact.html">Contact</a></div>
      </div>
    </div>
    <div class="pattern-band" role="presentation"></div>
    <nav class="nav" aria-label="Main navigation">
      <div class="wrap nav-inner">
        <a class="brand" href="index.html">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none"><path d="M16 2l14 14-14 14L2 16z" stroke="#C9A227" stroke-width="1.6"/><path d="M16 8l8 8-8 8-8-8z" fill="#C9A227" opacity=".35"/><path d="M16 12.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill="#fff"/></svg>
          </span>
          <span class="brand-text"><b>Tboli East District</b><span>Research Utilization Portal</span></span>
        </a>
        <ul class="nav-links" id="navlinks">
          ${NAV.map(([h,l])=>`<li><a href="${h}"${h===here?' aria-current="page"':''}>${l}</a></li>`).join('')}
        </ul>
        <div class="nav-actions">
          <button class="icon-btn" data-theme-toggle title="Toggle dark mode">
            <svg class="theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
            <svg class="theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="display:none"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
          </button>
          <button class="icon-btn nav-toggle" id="navtoggle" aria-expanded="false" aria-controls="navlinks" aria-label="Open menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
        </div>
      </div>
    </nav>`;
    const tg=document.getElementById('navtoggle'), links=document.getElementById('navlinks');
    tg.addEventListener('click',()=>{
      const open=links.classList.toggle('open');
      tg.setAttribute('aria-expanded',open);
    });
    links.addEventListener('click',e=>{ if(e.target.tagName==='A') links.classList.remove('open'); });
  }

  const f=document.getElementById('site-footer');
  if(f){
    f.innerHTML=`
    <div class="pattern-band" role="presentation"></div>
    <footer class="footer">
      <div class="wrap">
        <div class="footer-grid">
          <div>
            <div class="footer-brand">
              <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M16 2l14 14-14 14L2 16z" stroke="#C9A227" stroke-width="1.6"/><path d="M16 8l8 8-8 8-8-8z" fill="#C9A227" opacity=".35"/><path d="M16 12.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill="#fff"/></svg></span>
              <b>Tboli East District RUP</b>
            </div>
            <p style="font-size:.87rem;line-height:1.65">The official digital repository and dissemination platform for research, action research, innovation projects and research utilization in Tboli East District.</p>
            <p style="font-size:.87rem"><strong style="color:#fff">${DISTRICT.division}</strong><br>${DISTRICT.region}</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><a href="repository.html">Research Repository</a></li>
              <li><a href="agenda.html">Research Agenda</a></li>
              <li><a href="utilization.html">Research Utilization</a></li>
              <li><a href="dashboard.html">Analytics Dashboard</a></li>
              <li><a href="impact.html">Research Impact</a></li>
            </ul>
          </div>
          <div>
            <h4>Resources</h4>
            <ul>
              <li><a href="publications.html">Publications</a></li>
              <li><a href="downloads.html">Download Center</a></li>
              <li><a href="gallery.html">Gallery</a></li>
              <li><a href="congress.html">Research Congress</a></li>
              <li><a href="admin.html">Admin Portal</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>${DISTRICT.address}</li>
              <li><a href="mailto:${DISTRICT.email}">${DISTRICT.email}</a></li>
              <li>${DISTRICT.supervisor} — ${DISTRICT.supervisorTitle}</li>
            </ul>
            <p style="font-size:.8rem;margin-top:1rem;color:#8E7E70">Anchored on DepEd Order No. 39, s. 2016 (BERA) and DepEd Order No. 16, s. 2017.</p>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${DISTRICT.name}, ${DISTRICT.division}. All rights reserved.</span>
          <span>Built from the BERF 2025 study on Research Utilization · Data synced from Google Drive</span>
        </div>
      </div>
    </footer>`;
  }
}

/* ---------- Animated counters ---------- */
function animateCounters(root=document){
  const els=[...root.querySelectorAll('[data-count]:not([data-counted])')];
  if(!els.length) return;
  const finalText=el=>{
    const t=parseFloat(el.getAttribute('data-count'));
    return t.toFixed(el.getAttribute('data-decimals')|0)+(el.getAttribute('data-suffix')||'');
  };
  const run=el=>{
    if(el.hasAttribute('data-counted')) return;
    el.setAttribute('data-counted','1');
    const target=parseFloat(el.getAttribute('data-count'));
    const dec=(el.getAttribute('data-decimals')|0);
    const suffix=el.getAttribute('data-suffix')||'';
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){ el.textContent=finalText(el); return; }
    const dur=900+Math.min(700,target*8);
    const t0=performance.now();
    (function tick(now){
      const p=Math.min(1,(now-t0)/dur);
      const e=1-Math.pow(1-p,3);
      el.textContent=(target*e).toFixed(dec)+suffix;
      if(p<1) requestAnimationFrame(tick); else el.textContent=target.toFixed(dec)+suffix;
    })(t0);
  };
  if(!('IntersectionObserver' in window)){ els.forEach(run); return; }
  const io=new IntersectionObserver(entries=>{
    entries.forEach(en=>{ if(en.isIntersecting){ io.unobserve(en.target); run(en.target); } });
  },{threshold:.35});
  els.forEach(e=>io.observe(e));
  // Safety net: a counter that never scrolls into view must still show its value
  // (full-page capture, print, tall viewports, offscreen tab panels).
  setTimeout(()=>els.forEach(el=>{ if(!el.hasAttribute('data-counted')){ el.setAttribute('data-counted','1'); el.textContent=finalText(el); } }),2600);
  window.addEventListener('beforeprint',()=>els.forEach(el=>{ el.setAttribute('data-counted','1'); el.textContent=finalText(el); }));
}

/* ---------- Scroll reveal ---------- */
function initReveal(){
  const els=document.querySelectorAll('.reveal:not([data-revealed])');
  if(!els.length) return;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(reduce || !('IntersectionObserver' in window)){
    els.forEach(e=>{ e.classList.add('in'); e.setAttribute('data-revealed','1'); });
    return;
  }
  const io=new IntersectionObserver(en=>{
    en.forEach(x=>{ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target);} });
  },{threshold:.12,rootMargin:'0px 0px -40px'});
  els.forEach(e=>{ e.setAttribute('data-revealed','1'); io.observe(e); });
  // Safety net: never leave content hidden (e.g. print, offscreen containers,
  // or elements the observer never fires for).
  setTimeout(()=>document.querySelectorAll('.reveal:not(.in)').forEach(e=>e.classList.add('in')),2500);
  window.addEventListener('beforeprint',()=>document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in')));
}

/* ---------- Progress bars ---------- */
function initProgress(){
  const bars=document.querySelectorAll('.progress-fill[data-pct]');
  const io=new IntersectionObserver(en=>{
    en.forEach(x=>{ if(x.isIntersecting){ x.target.style.width=x.target.dataset.pct+'%'; io.unobserve(x.target);} });
  },{threshold:.4});
  bars.forEach(b=>io.observe(b));
  document.querySelectorAll('.lb-bar div[data-pct]').forEach(d=>{
    setTimeout(()=>{ d.style.width=d.dataset.pct+'%'; },120);
  });
}

/* ============================================================
   AI ENGINE — runs fully client-side (no external API, private)
   ============================================================ */
const STOP=new Set(('a an the and or of in on for to with by from as at is are was were be been being this that these those it its into their there here we our they he she his her you your i study research paper action results result data using used use also can may might shall should would could such than then thus hence however moreover furthermore between among during within without through about above below over under more most other some any each both few many much very not no nor only own same so too s t don now'.split(' ')));

function tokenize(s){
  return (s||'').toLowerCase().replace(/[^a-z0-9\s'-]/g,' ').split(/\s+/)
    .filter(w=>w.length>2 && !STOP.has(w));
}
function corpusOf(r){
  return [r.title,r.abstract,(r.keywords||[]).join(' '),(r.authors||[]).join(' '),r.school,r.theme,
          r.learningArea,r.gradeLevel,r.type,(r.findings||[]).join(' ')].join(' ');
}
/* --- TF-IDF index --- */
let IDF=null, DOCVEC=null;
function buildIndex(){
  if(IDF) return;
  const docs=RESEARCH.map(corpusOf).map(tokenize);
  const df={};
  docs.forEach(d=>{ new Set(d).forEach(w=>df[w]=(df[w]||0)+1); });
  const N=docs.length; IDF={};
  Object.keys(df).forEach(w=>IDF[w]=Math.log(1+N/df[w]));
  DOCVEC=docs.map(d=>{
    const tf={}; d.forEach(w=>tf[w]=(tf[w]||0)+1);
    const v={}; let norm=0;
    Object.keys(tf).forEach(w=>{ const x=(1+Math.log(tf[w]))*(IDF[w]||0); v[w]=x; norm+=x*x; });
    norm=Math.sqrt(norm)||1;
    Object.keys(v).forEach(w=>v[w]/=norm);
    return v;
  });
}
/* --- semantic-ish search with synonym expansion --- */
const SYN={
  math:['mathematics','numeracy','integers','number'], mathematics:['math','numeracy','integers'],
  numeracy:['mathematics','math','integers','psim'], literacy:['reading','writing','penmanship','cursive'],
  reading:['literacy','comprehension'], writing:['penmanship','cursive','literacy'],
  teacher:['teachers','faculty','educator','guro'], teachers:['teacher','faculty','guro'],
  training:['development','capacity','mentoring','orientation','seminar'],
  leadership:['governance','management','administration','school head'],
  governance:['management','leadership','qms','administration'],
  bullying:['child protection','safety','welfare','discipline'],
  mental:['health','wellbeing','guidance','counseling'],
  technology:['digital','ict','online','internet','cyberloafing','gadget'],
  digital:['technology','online','internet','cyberloafing'],
  assessment:['evaluation','test','tos','examination','specifications'],
  utilization:['adoption','implementation','integration','aip','sip'],
  promotion:['merit','ranking','rpms','career'],
  filipino:['language','wika','out-of-field']
};
function expand(tokens){
  const out=new Set(tokens);
  tokens.forEach(t=>{ (SYN[t]||[]).forEach(s=>tokenize(s).forEach(x=>out.add(x))); });
  return [...out];
}
function aiSearch(query,limit=20){
  buildIndex();
  const q=expand(tokenize(query));
  if(!q.length) return RESEARCH.map((r,i)=>({r,score:0,i}));
  const qv={}; let n=0;
  q.forEach(w=>{ const x=IDF[w]||0.35; qv[w]=(qv[w]||0)+x; n+=x*x; });
  n=Math.sqrt(n)||1; Object.keys(qv).forEach(w=>qv[w]/=n);
  const scored=RESEARCH.map((r,i)=>{
    let s=0;
    Object.keys(qv).forEach(w=>{ if(DOCVEC[i][w]) s+=qv[w]*DOCVEC[i][w]; });
    const tl=r.title.toLowerCase();
    q.forEach(w=>{ if(tl.includes(w)) s+=0.14; });
    (r.keywords||[]).forEach(k=>{ if(q.some(w=>k.toLowerCase().includes(w))) s+=0.10; });
    return {r,score:s,i};
  }).filter(x=>x.score>0.012).sort((a,b)=>b.score-a.score);
  return scored.slice(0,limit);
}
/* --- keyword extraction (TF-IDF top terms) --- */
function extractKeywords(text,k=8){
  buildIndex();
  const toks=tokenize(text); const tf={};
  toks.forEach(w=>tf[w]=(tf[w]||0)+1);
  return Object.keys(tf)
    .map(w=>({w,s:(1+Math.log(tf[w]))*(IDF[w]||Math.log(1+RESEARCH.length))}))
    .sort((a,b)=>b.s-a.s).slice(0,k).map(x=>x.w);
}
/* --- extractive summariser --- */
function summarize(text,sentences=3){
  const raw=(text||'').replace(/\s+/g,' ').trim();
  const sents=raw.match(/[^.!?]+[.!?]+/g)||[raw];
  if(sents.length<=sentences) return raw;
  const freq={}; tokenize(raw).forEach(w=>freq[w]=(freq[w]||0)+1);
  const max=Math.max(1,...Object.values(freq));
  const scored=sents.map((s,i)=>{
    const t=tokenize(s);
    let sc=t.reduce((a,w)=>a+(freq[w]||0)/max,0)/Math.sqrt(t.length||1);
    if(i===0) sc*=1.35;
    if(/conclu|recommend|result|finding|significant|improve/i.test(s)) sc*=1.22;
    return {s:s.trim(),sc,i};
  });
  return scored.sort((a,b)=>b.sc-a.sc).slice(0,sentences).sort((a,b)=>a.i-b.i).map(x=>x.s).join(' ');
}
/* --- recommendation engine (cosine over TF-IDF + agenda affinity) --- */
function recommend(id,k=3){
  buildIndex();
  const i=RESEARCH.findIndex(r=>r.id===id);
  if(i<0) return [];
  return RESEARCH.map((r,j)=>{
    if(j===i) return null;
    let s=0; Object.keys(DOCVEC[i]).forEach(w=>{ if(DOCVEC[j][w]) s+=DOCVEC[i][w]*DOCVEC[j][w]; });
    if(r.agenda===RESEARCH[i].agenda) s+=0.09;
    if(r.school===RESEARCH[i].school) s+=0.05;
    return {r,score:s};
  }).filter(Boolean).sort((a,b)=>b.score-a.score).slice(0,k);
}
/* --- duplicate / near-duplicate title detection (trigram Jaccard) --- */
function trigrams(s){
  const t=' '+(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' ';
  const g=new Set(); for(let i=0;i<t.length-2;i++) g.add(t.slice(i,i+3));
  return g;
}
function jaccard(a,b){
  let inter=0; a.forEach(x=>{ if(b.has(x)) inter++; });
  return inter/(a.size+b.size-inter||1);
}
function findDuplicates(title,threshold=0.32){
  const g=trigrams(title);
  return RESEARCH.map(r=>({r,sim:jaccard(g,trigrams(r.title))}))
    .filter(x=>x.sim>=threshold).sort((a,b)=>b.sim-a.sim);
}
/* --- auto-categorisation against the BERA themes --- */
const AGENDA_SIGNALS={
  curriculum:['learning','teaching','literacy','numeracy','mathematics','reading','writing','curriculum','matatag','instruction','assessment','module','material','lesson','learner','pupil','penmanship','intervention','competency','melc','subject','classroom','remediation','integers','cursive'],
  governance:['governance','leadership','management','sbm','policy','planning','budget','finance','financial','school head','principal','stakeholder','satisfaction','qms','quality','aip','sip','improvement','administration','service','client','coordination'],
  hrd:['teacher','professional','development','training','mentoring','coaching','tpack','performance','rpms','promotion','competence','capacity','workshop','out-of-field','ipcrf','merit','career','staff'],
  child:['child','protection','safety','mental','health','bullying','welfare','rights','inclusive','guidance','counseling','discipline','wellbeing','abuse','cyberloafing','safe','learner welfare','dropout','attendance']
};
function categorize(text){
  const toks=tokenize(text); const set=new Set(toks); const t=(text||'').toLowerCase();
  const scores={};
  Object.keys(AGENDA_SIGNALS).forEach(k=>{
    let s=0;
    AGENDA_SIGNALS[k].forEach(sig=>{
      if(sig.includes(' ')){ if(t.includes(sig)) s+=2; }
      else if(set.has(sig)) s+=1;
    });
    scores[k]=s;
  });
  const total=Object.values(scores).reduce((a,b)=>a+b,0)||1;
  return Object.keys(scores).map(k=>({key:k,name:AGENDA[k].name,score:scores[k],pct:Math.round(scores[k]/total*100)}))
    .sort((a,b)=>b.score-a.score);
}
/* --- trend analysis --- */
function trendAnalysis(){
  const byYear={};
  RESEARCH.forEach(r=>{ (byYear[r.year]=byYear[r.year]||[]).push(r); });
  const years=Object.keys(byYear).sort();
  const kw={};
  RESEARCH.forEach(r=>(r.keywords||[]).forEach(k=>{
    const key=k.toLowerCase(); kw[key]=kw[key]||{n:0,years:[]};
    kw[key].n++; kw[key].years.push(r.year);
  }));
  const rising=Object.keys(kw).filter(k=>kw[k].n>1)
    .map(k=>({k,n:kw[k].n,latest:Math.max(...kw[k].years)}))
    .sort((a,b)=>b.n-a.n||b.latest-a.latest).slice(0,6);
  const themeByYear={};
  years.forEach(y=>{
    themeByYear[y]={};
    byYear[y].forEach(r=>themeByYear[y][r.agenda]=(themeByYear[y][r.agenda]||0)+1);
  });
  return {years,byYear,rising,themeByYear};
}

/* ---------- Exports (CSV / print-to-PDF) ---------- */
function toCSV(rows){
  return rows.map(r=>r.map(c=>{
    const s=String(c==null?'':c).replace(/"/g,'""');
    return /[",\n]/.test(s)?`"${s}"`:s;
  }).join(',')).join('\r\n');
}
function downloadCSV(filename,rows){
  const blob=new Blob(['\ufeff'+toCSV(rows)],{type:'text/csv;charset=utf-8;'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob); a.download=filename; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1500);
}

/* ---------- Chart.js theming ---------- */
const PALETTE={
  maroon:'#6B1414', maroonSoft:'#8C2A22', gold:'#C9A227', goldLight:'#E8C766',
  forest:'#1F4D2E', forestLight:'#2E7048', ink:'#1A1210', clay:'#A85A3C', sand:'#D9BE8B'
};
const CHART_COLORS=[PALETTE.maroon,PALETTE.forest,PALETTE.gold,PALETTE.ink,PALETTE.maroonSoft,PALETTE.forestLight,PALETTE.goldLight,PALETTE.clay,PALETTE.sand];
function chartDefaults(){
  if(typeof Chart==='undefined') return;
  const dark=document.documentElement.getAttribute('data-theme')==='dark';
  Chart.defaults.font.family="'Inter',system-ui,sans-serif";
  Chart.defaults.font.size=12;
  Chart.defaults.color= dark?'#B3A093':'#6E5F55';
  Chart.defaults.borderColor= dark?'#3A2A26':'#E7DBC9';
  Chart.defaults.plugins.legend.labels.usePointStyle=true;
  Chart.defaults.plugins.legend.labels.boxWidth=8;
  Chart.defaults.plugins.legend.labels.padding=14;
  Chart.defaults.plugins.tooltip.backgroundColor= dark?'#261A18':'#1A1210';
  Chart.defaults.plugins.tooltip.padding=11;
  Chart.defaults.plugins.tooltip.cornerRadius=8;
  Chart.defaults.plugins.tooltip.titleFont={weight:'700',size:12.5};
  Chart.defaults.maintainAspectRatio=false;
}

/* ---------- Escape ---------- */
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded',()=>{
  buildShell();
  document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.addEventListener('click',()=>{
    const next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
    applyTheme(next);
    chartDefaults();
    document.dispatchEvent(new CustomEvent('themechange',{detail:{theme:next}}));
  }));
  animateCounters(); initReveal(); initProgress();
  applyTheme(document.documentElement.getAttribute('data-theme'));
});

window.RUP={ animateCounters, initReveal, initProgress, aiSearch, extractKeywords, summarize,
  recommend, findDuplicates, categorize, trendAnalysis, downloadCSV, toCSV,
  PALETTE, CHART_COLORS, chartDefaults, esc, buildIndex, tokenize };
})();
