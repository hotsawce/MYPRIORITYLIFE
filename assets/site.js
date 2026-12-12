/* Shared behaviour for My Priority Life product pages */
{
const $=s=>document.querySelector(s);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header, progress, mobile menu */
const hdr=$('#hdr'),prog=$('#prog');
const jump=document.querySelector('.jump');let lastY=scrollY;
const jumpTop=()=>{const p=jump.previousElementSibling;return p?p.offsetTop+p.offsetHeight:0};
const onScroll=()=>{const y=scrollY;
 if(jump){const d=y-lastY;if(Math.abs(d)>6){jump.classList.toggle('away',d>0&&y>jumpTop());lastY=y}if(y<jumpTop()-80)jump.classList.remove('away')}
 hdr&&hdr.classList.toggle('solid',y>40);if(prog){const h=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${h>0?y/h:0})`}};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const menu=$('#menu'),links=$('#links');
if(menu&&links){menu.addEventListener('click',()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
links.addEventListener('click',e=>{if(e.target.tagName==='A'){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}})}

/* riders */
const I={
 heart:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg>',
 shield:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>',
 pulse:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h4l3-8 4 16 3-8h4"/></svg>',
 pause:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
 kid:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7" r="3"/><path d="M6 21v-2a6 6 0 0 1 12 0v2"/></svg>',
 two:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20a6 6 0 0 1 12 0M10 20a6 6 0 0 1 12 0"/></svg>',
 back:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
 bolt:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
 plus:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>',
 swap:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg>',
 grow:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
 lock:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
 home:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9H3z"/></svg>'
};
const N={fe:'Final expense',wl:'Whole life',iul:'IUL',term:'Term',mp:'Mortgage protection'};
/* Living benefits only (Josh, 2026-12-11). Full rider list is in /archive/riders-full.js.
   Whole life and final expense show terminal illness only. */
const R=[
 ['terminal','heart','Terminal illness benefit','Get part of your death benefit early if you are diagnosed with a terminal illness, typically with 12 to 24 months to live.','Example: a $500,000 policy could advance a large share of the benefit to cover treatment, travel or bills while you are still here.',['iul','wl','term','fe','mp']],
 ['chronic','pulse','Chronic illness benefit','Access part of the death benefit if you cannot perform 2 of 6 activities of daily living, such as bathing or dressing, or have severe cognitive impairment.','Pays out monthly or as a lump sum to help with home care, often at no upfront cost.',['iul','term','mp']],
 ['critical','bolt','Critical illness benefit','Unlock a portion of your benefit after a qualifying heart attack, stroke, invasive cancer, major organ transplant and other listed conditions.','Example: after a heart attack, money for the mortgage while you recover and can\'t work.',['iul','term','mp']]
];
const rg=$('#ridergrid');
if(rg){const want=rg.dataset.product;const list=want?R.filter(r=>r[5].includes(want)):R;
 rg.innerHTML=list.map((r,i)=>`<article class="rider rv d${i%3+1}" id="rider-${r[0]}"><div class="t"><span>${I[r[1]]}</span><h3>${r[2]}</h3></div><p>${r[3]}</p><div class="ex">${r[4]}</div><div class="on">${r[5].map(p=>`<em>${N[p]}</em>`).join('')}</div></article>`).join('')}

/* split headings, reveal, count */
document.querySelectorAll('[data-split]').forEach(h=>{h.innerHTML=h.textContent.trim().split(/\s+/).map((w,i)=>`<span class="w"><span style="transition-delay:${i*.06}s">${w}</span></span>`).join(' ')});
function count(el,to,fmt,dur){const t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/dur),e=1-(1-k)**3;el.textContent=fmt(to*e);if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);
 if(e.target.dataset.count){const n=e.target,to=+n.dataset.count,pre=n.dataset.pre||'',suf=n.dataset.suf||'';count(n,to,v=>pre+Math.round(v).toLocaleString()+suf,still?1:1600)}}}),{threshold:.15,rootMargin:'0px 0px -5% 0px'});
document.querySelectorAll('.rv,[data-split],.vis,[data-count]').forEach(el=>io.observe(el));
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

/* helpers for page charts */
window.MPL={
 money:v=>(v<0?'-':'')+'$'+Math.round(Math.abs(v)).toLocaleString(),
 short:v=>{const a=Math.abs(v);return (v<0?'-':'')+'$'+(a>=1e6?(a/1e6).toFixed(a>=1e7?0:1)+'M':a>=1e3?Math.round(a/1e3)+'k':Math.round(a))},
 still
};

/* lightweight SVG line chart with a time cursor */
MPL.chart=(svg,o)=>{
 const W=Math.max(300,svg.clientWidth||svg.parentNode.clientWidth),H=o.fit?MPL.fitH(svg,W):(W<560?280:380),L=W<560?44:58,R=12,T=14,B=30;
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('height',H);
 const n=o.xs.length,cur=Math.min(o.cursor??n-1,n-1);
 let max=0;o.series.forEach(s=>{if(!s.off)s.data.forEach(v=>{if(v>max)max=v})});max=max*1.08||1;
 const nice=(()=>{const p=10**Math.floor(Math.log10(max/4));const c=[1,2,2.5,5,10].map(m=>m*p).find(m=>max/m<=5);return c})();
 max=Math.ceil(max/nice)*nice;
 const x=i=>L+(W-L-R)*(n<2?0:i/(n-1)),y=v=>T+(H-T-B)*(1-v/max);
 const f=o.yfmt||MPL.short;let g='';
 for(let v=0;v<=max+1e-6;v+=nice){g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="${o.grid||'rgba(255,255,255,.08)'}"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end">${f(v)}</text>`}
 const step=Math.ceil(n/(W<560?5:9));
 for(let i=0;i<n;i+=step)g+=`<text x="${x(i)}" y="${H-8}" text-anchor="middle">${o.xfmt?o.xfmt(o.xs[i]):o.xs[i]}</text>`;
 if(o.bands)o.bands.forEach(b=>{g+=`<rect x="${x(b.from)}" y="${T}" width="${Math.max(0,x(b.to)-x(b.from))}" height="${H-T-B}" fill="${b.fill}"/><text x="${(x(b.from)+x(b.to))/2}" y="${T+16}" text-anchor="middle" style="fill:${b.ink||'rgba(255,255,255,.5)'}">${b.label}</text>`});
 const line=(d,a,b)=>d.slice(a,b+1).map((v,k)=>`${k?'L':'M'}${x(a+k).toFixed(1)},${y(v).toFixed(1)}`).join('');
 o.series.forEach(s=>{if(s.off)return;
  const full=line(s.data,0,n-1),now=line(s.data,0,cur);
  g+=`<path d="${full}" fill="none" stroke="${s.color}" stroke-opacity=".18" stroke-width="2" ${s.dash?'stroke-dasharray="6 6"':''}/>`;
  if(s.area)g+=`<path d="${now}L${x(cur)},${y(0)}L${x(0)},${y(0)}Z" fill="${s.color}" fill-opacity="${s.area}"/>`;
  g+=`<path d="${now}" fill="none" stroke="${s.color}" stroke-width="${s.w||3}" stroke-linejoin="round" stroke-linecap="round" ${s.dash?'stroke-dasharray="6 6"':''}/>`;
 });
 (o.markers||[]).forEach(m=>{if(m.i==null||m.i>cur)return;const mx=x(m.i),my=y(m.v);const left=mx>W*.62;
  g+=`<circle cx="${mx}" cy="${my}" r="7" fill="none" stroke="${m.color}" stroke-width="2"/><circle cx="${mx}" cy="${my}" r="3.5" fill="${m.color}"/><text x="${mx+(left?-12:12)}" y="${m.below?my+22:my-(m.up||12)}" text-anchor="${left?'end':'start'}" style="fill:${m.color};font-weight:600;font-size:12.5px">${m.label}</text>`});
 g+=`<line x1="${x(cur)}" x2="${x(cur)}" y1="${T}" y2="${H-B}" stroke="${o.cursorColor||'rgba(255,255,255,.5)'}" stroke-dasharray="3 4"/>`;
 o.series.forEach(s=>{if(!s.off)g+=`<circle cx="${x(cur)}" cy="${y(s.data[cur])}" r="5" fill="${s.color}" stroke="${o.dotRing||'#11141a'}" stroke-width="2"/>`});
 if(svg._hov){const vis=o.series.filter(s=>!s.off&&s.label).slice().sort((p,q)=>q.data[cur]-p.data[cur]);
  if(vis.length){const fs=W<560?11.5:12.5,lh=fs+6,bw=Math.round(Math.max(...vis.map(s=>s.label.length*fs*.56+MPL.money(s.data[cur]).length*fs*.62))+50),bh=12+lh*(vis.length+1),cx=x(cur),left=cx>L+(W-L-R)*.55,bx=left?cx-bw-12:cx+12,by=T+4;
   g+=`<g class="tip"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="10" fill="rgba(11,12,15,.92)" stroke="rgba(255,255,255,.14)"/><text x="${bx+12}" y="${by+6+fs}" style="fill:#fff;font-weight:700;font-size:${fs}px">${o.xfmt?o.xfmt(o.xs[cur]):o.xs[cur]}</text>`;
   vis.forEach((s,k)=>{const ty=by+6+fs+lh*(k+1);g+=`<rect x="${bx+12}" y="${ty-fs+2}" width="8" height="${s.dash?2:8}" rx="${s.dash?0:2}" fill="${s.color}" ${s.dash?`transform="translate(0 ${fs/2-4})"`:''}/><text x="${bx+26}" y="${ty}" style="fill:rgba(255,255,255,.7);font-size:${fs}px">${s.label}</text><text x="${bx+bw-12}" y="${ty}" text-anchor="end" style="fill:#fff;font-weight:600;font-size:${fs}px">${MPL.money(s.data[cur])}</text>`});
   g+='</g>'}}
 svg._geo={L,R,W,n};
 svg.innerHTML=g;
};
/* Fit an interactive tool to one screen: size its chart so the whole .tool box fits
   between the sticky header and the bottom of the small viewport (100svh,
   browser bars showing), so it still fits when the mobile browser bar hides. */
const vhProbe=document.createElement('div');vhProbe.style.cssText='position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none';
document.body.appendChild(vhProbe);
MPL.fitH=(svg,W)=>{
 const tool=svg.closest('.tool'),max=W<560?300:400,min=W<560?150:160;if(!tool)return W<560?280:380;
 const vh=vhProbe.offsetHeight||innerHeight,key=W+'x'+vh;
 if(!svg.getAttribute('height')){svg.setAttribute('viewBox',`0 0 ${W} ${min}`);svg.setAttribute('height',min)}
 const other=tool.offsetHeight-(+svg.getAttribute('height'));
 const hd=document.getElementById('hdr');
 const top=hd?hd.offsetHeight:0; /* the jump bar slides away on scroll down, so it is not counted */
 const sp=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
 tool.style.scrollMarginTop=Math.max(0,top+12-sp)+'px';
 const want=Math.round(Math.max(min,Math.min(max,vh-top-(W<560?14:22)-other)));
 /* shrink right away so nothing spills off screen; grow only for real layout changes, so the chart doesn't bounce while the callout text changes */
 if(svg._fitKey!==key||want<svg._fitH-4||want>svg._fitH+28){svg._fitH=want;svg._fitKey=key}
 return svg._fitH};
MPL.player=(range,btn,onTick)=>{let t=null;const stop=()=>{clearInterval(t);t=null;btn.textContent='Play'};
 const play=()=>{if(t){stop();return}if(+range.value>=+range.max)range.value=range.min;btn.textContent='Pause';
  t=setInterval(()=>{if(+range.value>=+range.max){stop();return}range.value=+range.value+1;onTick()},MPL.still?0:110)};
 btn.addEventListener('click',play);range.addEventListener('input',()=>{if(t)stop();onTick()});return{play,stop}};
/* hover or drag on the chart to read values at any age */
MPL.hover=(svg,range,onTick,player)=>{svg.style.touchAction='pan-y';svg.style.cursor='crosshair';
 const at=e=>{const g=svg._geo;if(!g)return;const r=svg.getBoundingClientRect(),px=(e.clientX-r.left)*g.W/r.width;
  const i=Math.max(0,Math.min(g.n-1,Math.round((px-g.L)/(g.W-g.L-g.R)*(g.n-1))));
  if(player)player.stop();svg._hov=true;if(+range.value!==i)range.value=i;onTick()};
 svg.addEventListener('pointermove',at);svg.addEventListener('pointerdown',at);
 svg.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){svg._hov=false;onTick()}});
 const btn=range.parentNode.querySelector('button');if(btn)btn.addEventListener('click',()=>{svg._hov=false},true)};
MPL.onView=(el,fn)=>{const ob=new IntersectionObserver(es=>{if(es[0].isIntersecting){ob.disconnect();fn()}},{threshold:.35});ob.observe(el)};
}
