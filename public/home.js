(function(){

{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* hero words */
const h1=$('h1');
if(!h1.querySelector('.w')){h1.innerHTML=h1.innerHTML.replace(/(<span class="acc">)(.*?)(<\/span>)/,(m,a,b,c)=>a+b.split(' ').map(w=>'@@'+w).join(' ')+c);
h1.innerHTML=h1.innerHTML.split(/(<[^>]+>)/).map(p=>p.startsWith('<')?p:p.split(' ').map(w=>w?(w.startsWith('@@')?`<span class="w">${w.slice(2)}</span>`:`<span class="w">${w}</span>`):w).join(' ')).join('');
}
[...h1.querySelectorAll('.w')].forEach((w,i)=>w.style.transitionDelay=(i*60)+'ms');
requestAnimationFrame(()=>requestAnimationFrame(()=>h1.classList.add('go')));

/* marquee */
const B=['Retail pharmacy','Pharmacy chain','Hospital pharmacy','Godown','Distributor','C&F agent','Pharma company','GST billing','AI Bill Reader','WhatsApp alerts','FEFO picking','Udhaar credit','GSTR-1 export','Expiry returns'];
$('mq').innerHTML=[...B,...B].map(b=>`<span class="up">${esc(b)}</span>`).join('');

/* count up */
const fmt=(v,el)=>(el.dataset.pre||'')+(el.dataset.in?Math.round(v).toLocaleString('en-IN'):Math.round(v))+(el.dataset.suf||'');
const count=root=>root.querySelectorAll('[data-n]').forEach(el=>{if(el.dataset.done)return;el.dataset.done=1;const to=+el.dataset.n;if(RM){el.textContent=fmt(to,el);return}const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1500);el.textContent=fmt(to*(1-(1-k)**3),el);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)});

/* reveal */
const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');count(e.target);if(e.target.id==='bl')scan();io.unobserve(e.target)}},{threshold:.15,rootMargin:'0px 0px -8% 0px'});
const watch=()=>document.querySelectorAll('[data-a]:not(.in)').forEach(x=>io.observe(x));

/* story */
const S=[
 {t:'7:30 am · Bills read',d:'Last night\'s supplier bills are already read and matched to your orders.',h:`<h4>AI Bill Reader</h4><div class="it"><div><b>INV/2627/0418</b><span>24 lines · totals match</span></div><i class="dt" style="background:var(--g)"></i></div><div class="it"><div><b>INV/2627/0419</b><span>18 lines · 1 rate flagged</span></div><i class="dt" style="background:var(--r)"></i></div><div class="bar"><i style="--w:100%"></i></div><small style="color:var(--mu)">Stock entry ready to confirm</small>`},
 {t:'10:00 am · Counter rush',d:'Bills in seconds, oldest expiry batch first, sent on WhatsApp.',h:`<h4>Billing</h4><div class="it"><div><b>Dolo 650 · 2 strips</b><span>Batch DL4521 · exp 08/28</span></div><em>₹52.80</em></div><div class="it"><div><b>Pan 40 · 1 strip</b><span>Batch PN2290</span></div><em>₹98.10</em></div><div class="it"><div><b>Total + GST</b><span>Sent on WhatsApp</span></div><em>₹158.30</em></div>`},
 {t:'2:00 pm · Running low',d:'VignyX spots what is running low and builds the order for your usual distributor.',h:`<h4>Order to distributor</h4><div class="it"><div><b>Pan 40 Tab</b><span>4 strips left</span></div><em>+30</em></div><div class="it"><div><b>Azithral 500</b><span>2 strips left</span></div><em>+20</em></div><div class="it"><div><b>Shelcal 500</b><span>6 strips left</span></div><em>+15</em></div><div class="bar"><i style="--w:70%"></i></div>`},
 {t:'6:00 pm · Expiry caught',d:'Batches near expiry are flagged early, so you return them before the window closes.',h:`<h4>Expiry returns</h4><div class="it"><div><b>3 batches</b><span>Expire within 90 days</span></div><i class="dt" style="background:var(--o)"></i></div><div class="it"><div><b>Return by 28 Feb</b><span>To Sri Venkateswara Pharma</span></div><em>Return</em></div>`},
 {t:'9:00 pm · Day closed',d:'Sales, dues and GST for the day, in one look. Nothing written in a register.',h:`<h4>Today</h4><div class="big">₹38,240</div><small style="color:var(--mu)">142 bills · 7 items low</small><div class="it"><div><b>Due to distributors</b><span>2 bills this week</span></div><em>₹61,400</em></div><div class="it"><div><b>GST for today</b><span>Ready for GSTR-1</span></div><em>₹4,102</em></div>`}
];
$('steps').innerHTML=S.map((s,i)=>`<div class="st" data-i="${i}"><b>${esc(s.t)}</b><span>${esc(s.d)}</span></div>`).join('');
$('sscr').innerHTML=S.map(s=>`<div class="sc">${s.h}</div>`).join('');
$('sdots').innerHTML=S.map(()=>'<i></i>').join('');
const sts=[...document.querySelectorAll('.st')],scs=[...document.querySelectorAll('.sc')],dts=[...document.querySelectorAll('#sdots i')];
let cur=-1;const setStep=i=>{if(i===cur)return;cur=i;[sts,scs,dts].forEach(a=>a.forEach((x,j)=>x.classList.toggle('on',j===i)))};
setStep(0);
/* one swipe = one step. Phones: a normal card you swipe sideways (no scroll tricks). Desktop: pinned story, one wheel/trackpad gesture per step. */
const MOB=matchMedia('(max-width:899px)').matches;
const stEl=$('st'),N=S.length,sgOf=()=>(stEl.offsetHeight-innerHeight)/N,stTop=()=>stEl.getBoundingClientRect().top+scrollY;
let g0=null,auto=false,autoT=0,endT=0,lockY=0,rest=scrollY;
const goStep=i=>{if(MOB){setStep(i);return}auto=true;g0=null;lockY=rest=Math.round(stTop()+(i+.5)*sgOf());scrollTo({top:lockY,behavior:'instant'});clearTimeout(autoT);autoT=setTimeout(()=>{auto=false},450)};
const s0Of=o=>Math.max(0,Math.min(N-1,Math.floor(o/sgOf())));
const guard=()=>{const t=stTop(),sg=sgOf(),run=sg*N,off=scrollY-t,o0=g0-t;
 if(o0<0){if(off>.5*sg&&off<run)goStep(0);return}
 if(o0>run){if(off<run-.5*sg&&off>0)goStep(N-1);return}
 const s0=s0Of(o0);
 if(s0<N-1&&off>(s0+1.5)*sg)goStep(s0+1);else if(s0>0&&off<(s0-.5)*sg)goStep(s0-1)};
const settle=()=>{if(auto||g0===null)return;const t=stTop(),sg=sgOf(),run=sg*N,off=scrollY-t,o0=g0-t;g0=null;rest=scrollY;
 if(off<0||off>run)return;
 let i;if(o0<0)i=0;else if(o0>run)i=N-1;else{const s0=s0Of(o0),dy=off-o0;i=Math.abs(dy)<24?s0:Math.max(0,Math.min(N-1,s0+Math.sign(dy)))}
 if(Math.abs(off-(i+.5)*sg)>3)goStep(i)};
if(!RM&&!MOB){addEventListener('scroll',()=>{if(auto){if(Math.abs(scrollY-lockY)>2)scrollTo({top:lockY,behavior:'instant'});return}if(g0===null)g0=rest;guard();clearTimeout(endT);endT=setTimeout(settle,180)},{passive:true});}
sts.forEach((x,i)=>x.addEventListener('click',()=>goStep(i)));
if(MOB){const pin=stEl.querySelector('.pin');let x0=null,y0=0,idle=0;
 const mh=document.querySelector('.mhd .lead');if(mh)mh.textContent='Swipe the phone left or right to follow one day at the counter.';
 dts.forEach((d,i)=>{d.setAttribute('role','button');d.setAttribute('aria-label','Step '+(i+1));d.addEventListener('click',()=>{idle=Date.now();setStep(i)})});
 pin.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 pin.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2){idle=Date.now();setStep(Math.max(0,Math.min(N-1,cur+(dx<0?1:-1))))}},{passive:true});
 pin.addEventListener('click',e=>{if(e.target.closest('#sdots'))return;if(e.target.closest('.sp')){idle=Date.now();setStep((cur+1)%N)}});
 let vis=false;new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:.4}).observe(pin);
 if(!RM)setInterval(()=>{if(vis&&Date.now()-idle>8000)setStep((cur+1)%N)},3800);}

/* solutions */
const T=[
 {n:'Retail pharmacy',w:'For medical shops that want fast, correct billing and no expiry losses.',p:'Single shop or two-shop owners',f:[['GST billing in seconds','Strips and loose tablets, oldest expiry batch first, bill on WhatsApp.'],['Schedule H, H1 and X register','Prescription details at the counter.'],['Udhaar and customer credit','Balances, settlements and reminders.'],['Expiry and low-stock alerts','On WhatsApp, with rules per medicine.'],['Order from distributors','Running-low list becomes an order in one tap.'],['Distributor payments','Bills, payments, credit notes and due dates.']]},
 {n:'Pharmacy chain',w:'For owners with several branches and a central godown.',p:'3 to 100+ branches',f:[['Group dashboard','Sales, stock and dues for every branch.'],['Requests and transfers','Requisition, approval, dispatch and receipt.'],['Find stock anywhere','Every branch in one search.'],['Central buying','Branch demand rolls into one purchase plan.'],['Staff by branch','Each login sees only its branch and modules.'],['Financial year by branch','Drill into any shop\'s GST and sales.']]},
 {n:'Hospital pharmacy',w:'For hospital and nursing home pharmacies and their stores.',p:'Hospitals and nursing homes',f:[['Counter billing and ward issues','Patients at the counter, issues to wards.'],['Department requisitions','Wards ask, the store approves.'],['Batch traceability','Which batch went where, and when.'],['Expiry and recalls','Find and return affected batches fast.'],['Audit trail','Who issued, approved and adjusted.'],['Purchase to GRN','Orders, receiving and bills checked.']]},
 {n:'Godown',w:'For central stores that supply branches or managed shops.',p:'Central and regional godowns',f:[['Stock by rack and batch','Know where every strip sits.'],['FEFO picking','Oldest expiry is always picked first.'],['Managed shops','Shops inherit your low-stock levels and expiry window.'],['Demand board','Running-low lists from every shop.'],['In-transit tracking','Dispatched, in transit and received.'],['Slow stock','See what is not moving before it expires.']]},
 {n:'Distributor',w:'For stockists and wholesale distributors serving retailers.',p:'Stockists and wholesalers',f:[['Retailer orders','Pharmacies order from you on VignyX for free.'],['GST invoices and dispatch','Invoices, routes and delivery status.'],['Schemes and free units','Offers per product and retailer.'],['Returns and credit notes','Expiry and breakage returns.'],['Collections','Outstanding by retailer with reminders.'],['Company purchasing','Order from C&F agents and companies.']]},
 {n:'C&F agent',w:'For carrying and forwarding agents handling one or more companies.',p:'One or many principal companies',f:[['Company bill to stock','Manual, Excel import or invoice scan; locked once posted.'],['Orders and dispatch','Tax invoice and challan PDF, sent on WhatsApp.'],['Returns at the paid price','After discount and free units.'],['Expiry risk','Per-company return windows and return-by dates.'],['Stock demand','Running-low list and orders to the company.'],['Product analytics','At MRP and cost, by financial year.']]},
 {n:'Pharma company',w:'For manufacturers and brand owners selling through C&Fs and distributors.',p:'Manufacturers and brand owners',f:[['Network view','Stock and sales across C&Fs and distributors.'],['Stock tracing','Follow every batch down the chain.'],['Schemes and claims','Run schemes and reconcile claims.'],['Expiry recovery','Near-expiry stock anywhere in the network.'],['Partner links','Work with partners on one platform.'],['Reports','Stock and sales across partners, by product.']]}];
const L={'Retail pharmacy':'medical-store-software','Pharmacy chain':'pharmacy-chain-software','Hospital pharmacy':'hospital-pharmacy-software','Godown':'godown-inventory-software','Distributor':'pharma-distributor-software','C&F agent':'cnf-agent-software','Pharma company':'pharma-company-software'};
const seg=$('seg'),panel=$('panel');
seg.innerHTML=T.map((t,i)=>`<button role="tab" aria-selected="${i===0}" aria-controls="panel" data-i="${i}">${esc(t.n)}</button>`).join('');
const show=i=>{const t=T[i];panel.innerHTML=`<div><h3>${esc(t.n)}</h3><p class="who">${esc(t.w)}</p><span class="pr">${esc(t.p)}</span><div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn p" href="#contact">Try it free</a>${L[t.n]?`<a class="btn s" href="/${L[t.n]}">Learn more</a>`:""}</div></div><div class="feats">${t.f.map((f,k)=>`<div class="ft" style="--k:${k}"><b>${esc(f[0])}</b><span>${esc(f[1])}</span></div>`).join('')}</div>`;seg.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-selected',j===i))};
seg.addEventListener('click',e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);b.scrollIntoView({inline:'center',block:'nearest',behavior:RM?'auto':'smooth'})}});
seg.addEventListener('keydown',e=>{const bs=[...seg.children],i=bs.indexOf(document.activeElement);if(i<0)return;const n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:null;if(n===null)return;const m=(n+bs.length)%bs.length;bs[m].focus();show(m)});
show(0);

/* bill scan */
const bl=$('bl');let scanned=false;
function scan(){if(scanned)return;scanned=true;bl.classList.add('scan');const ls=[...bl.querySelectorAll('.ln:not(.hd)')];ls.forEach((l,i)=>setTimeout(()=>l.classList.add('rd'),RM?0:350+i*380));setTimeout(()=>bl.classList.add('done'),RM?0:350+ls.length*380+200)}

/* sideways flow */
const F=[['Branch','Stock request','A branch asks for what is running low, with quantities suggested from its sales.','req'],['Godown','Approval','Approve all or part, batch by batch, in one screen.','ok'],['Godown','FEFO picking','The oldest expiry batch is picked first, every time.','pick'],['On the road','Dispatch','Tracked from the godown door until it arrives.','truck'],['Branch','Receipt','Short or damaged items recorded; stock updates at once.','rec'],['Owner','Find stock anywhere','Search a medicine and see every branch and godown.','find']];
const ill=k=>k==='truck'?'<div class="road"></div><svg class="truck" viewBox="0 0 58 30"><rect x="0" y="4" width="36" height="20" rx="4" fill="#4338ca"/><path d="M36 10h12l8 8v6H36z" fill="#818cf8"/><circle cx="12" cy="26" r="4" fill="#1a1f36"/><circle cx="46" cy="26" r="4" fill="#1a1f36"/></svg>':
 k==='pick'?'<i class="box" style="left:18%;top:30px;opacity:.45"></i><i class="box" style="left:42%;top:30px;opacity:.7"></i><i class="box" style="left:66%;top:30px;animation:bob 1.6s ease-in-out infinite"></i>':
 `<div style="position:absolute;inset:18px;display:grid;gap:8px"><div class="bar"><i style="--w:${k==='req'?'40%':k==='ok'?'80%':k==='rec'?'100%':'60%'}"></i></div><div class="bar"><i style="--w:${k==='find'?'90%':'55%'}"></i></div><div class="bar"><i style="--w:30%"></i></div></div>`;
$('track').innerHTML=F.map(f=>`<div class="fc up"><span class="who">${esc(f[0])}</span><h3>${esc(f[1])}</h3><p>${esc(f[2])}</p><div class="ill">${ill(f[3])}</div></div>`).join('');

/* different */
const icD=p=>`<span class="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4338ca" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg></span>`;
const V=[['AI reads every supplier bill','Typing each bill line by hand','Photo, PDF or Excel from any distributor becomes a checked stock entry. It learns each layout and never guesses a rate or GST.','<path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4M4 12h16"/>'],
['One platform for the whole chain','A different software for every business','Pharmacy, chain, godown, distributor, C&F agent and pharma company on one cloud, with partner accounts linked to each other.','<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M7.3 11l9.4-5M7.3 13l9.4 5"/>'],
['Maker-checker for stock','Anyone can change stock, no one knows who','Staff request an adjustment, the owner approves or rejects it. Every change has a reason code and a name.','<path d="M9 12l2 2 4-4"/><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>'],
['Physical counts that reconcile','Stock-taking in a notebook, then guesswork','Count a location on the phone; counts never touch stock until reviewed. Ledger vs inventory and stock buckets show every gap.','<path d="M9 5h6M9 3h6v4H9zM6 5H4v16h16V5h-2"/><path d="M8 12h8M8 16h5"/>'],
['Claims and credits to the rupee','Expiry and rate claims forgotten in a file','Expiry, damage, recall, short-supply and rate claims tracked from draft to credit note, with documents attached.','<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'],
['It thinks ahead','Find out when the shelf is empty','Stock-out risk, slow and dead stock, expiry risk and demand forecasting from your real sales and lead times.','<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'],
['WhatsApp at the centre','Calling distributors one by one','Tax invoices go out automatically, orders are shared in one tap, and alerts and a daily report arrive on WhatsApp.','<path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z"/>'],
['A modern app, phone and web','Old desktop screens from another decade','Swipe-card home, floating tab bar, night mode and Liquid Glass on new iPhones; a keyboard-first web app; one account and shared settings.','<rect x="7" y="2" width="10" height="20" rx="3"/><path d="M11 18h2"/>']];
$('vs').innerHTML=V.map((v,i)=>`<div class="vr up" data-a="${i%2?'right':'left'}" style="--d:${(i%2)*0.1}s">${icD(v[3])}<div><h3>${esc(v[0])}</h3><span class="old">${esc(v[1])}</span><span class="new">${esc(v[2])}</span></div></div>`).join('');

/* C&F */
const ic=p=>`<span class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg></span>`;
const C=[['Stock in three ways','Manual entry, Excel import or invoice scan. Every stock-in is tied to the company\'s bill and locked once posted.','<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/>'],
['Orders, dispatch and tax invoice','Distributor orders with schemes and stock hints. Tax invoice, challan and packing list, with the invoice sent on WhatsApp.','<path d="M3 7h11v10H3zM14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/>'],
['Returns at the paid price','Credit what the distributor actually paid, after discount and free units. A dispatch line can never be returned twice.','<path d="M9 14l-5-5 5-5"/><path d="M4 9h11a5 5 0 010 10h-3"/>'],
['Claims and credits','Expiry, damage, recall, short-supply and rate claims, from draft to credit note and reconciliation, with photos and PDFs.','<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'],
['Batch stock and transfers','Every batch in every location, soonest expiry first. Move stock between godowns with a transfer challan.','<path d="M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7"/>'],
['Maker-checker adjustments','Staff request, owners approve. Reason codes, counted quantities and full history on every change.','<path d="M9 12l2 2 4-4"/><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>'],
['Reconciliation','Physical counts per location, ledger vs inventory, and stock buckets: good, reserved, expired, damaged and quarantine.','<path d="M9 5h6M9 3h6v4H9zM6 5H4v16h16V5h-2"/>'],
['Stock demand','Running-low list, orders to pharma distributors shared on WhatsApp, forecast suggestions and every order tracked.','<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'],
['Intelligence','Stock-out risk, slow and dead stock, expiry risk, product analytics and demand forecasting, each in plain words.','<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'],
['Partners','Distributors, pharma companies and pharma distributors with call, WhatsApp, credit limits, stock held and history.','<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M15 15c3 0 6 1.5 6 5"/>'],
['Alerts and daily report','Low stock, out of stock, expiring and expired, with rules per product and WhatsApp, email or SMS channels.','<path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 004 0"/>'],
['Financial year and GST','Distributor sales, returns and purchases by financial year, GST summaries and Excel export.','<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>']];
$('cnfT').innerHTML=C.map((c,i)=>`<div class="tl" data-a="${i%2?'right':'left'}" style="--d:${(i%3)*0.1}s">${ic(c[2])}<h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></div>`).join('');

/* money */
const icI=p=>`<span class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4338ca" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg></span>`;
const M=[['Distributor payments','Bills booked on receipt, due dates from credit days, payments and credit notes in one ledger.','<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>'],['Customer credit','Udhaar balances, part payments and reminders for every customer.','<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M17 11h4M19 9v4"/>'],['GST and financial year','GSTR-1 export, sales, purchases and returns by year, with input tax credit.','<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'],['Expiry returns','Find expiring stock early, return it and track the credit until settled.','<path d="M3 12a9 9 0 109-9"/><path d="M3 4v5h5"/>'],['Missed sales','Note what customers asked for and you didn\'t have, then order it.','<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>'],['Reports for your accountant','Sales, stock, margin and ledgers in Excel or PDF.','<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>']];
$('mg').innerHTML=M.map((m,i)=>`<div class="mc up" data-a="${['up','zoom','flip'][i%3]}" style="--d:${(i%3)*0.1}s">${icI(m[2])}<h3>${esc(m[0])}</h3><p>${esc(m[1])}</p></div>`).join('');

/* pricing */
const P={'Retail pharmacy':[{n:'Starter',s:'A single medical shop moving off paper',l:['GST billing with WhatsApp bills','Strip and loose tablet billing','Schedule H, H1 and X register','Udhaar and customer credit','Expiry and low-stock alerts','Sales, stock and GST reports']},{n:'Professional',s:'Busy pharmacies buying from many distributors',h:1,l:['Everything in Starter','AI Bill Reader for supplier bills','Purchase orders and bill checking','Expiry returns and credit recovery','Distributor payments and due dates','Advanced reports']},{n:'Business',s:'High-volume stores and two-shop owners',l:['Everything in Professional','Two locations','More users and AI bill scans','Priority support','Dedicated onboarding']}],
'Chains & godowns':[{n:'Pharmacy chain',s:'Three or more branches',h:1,l:['Group dashboard for all branches','Stock requests and transfers','Replenishment suggestions','Chain-wide stock search','Central purchasing','Unlimited users by branch']},{n:'Godown',s:'Central or regional warehouse',l:['Stock by rack, batch and expiry','FEFO picking and dispatch','Managed shops','In-transit tracking','Demand board from every shop']},{n:'Large networks',s:'Ten or more branches',l:['Custom setup for your network','Data migration','Staff training','Dedicated support']}],
'Hospitals':[{n:'Hospital pharmacy',s:'Hospitals and nursing homes',h:1,l:['Counter billing and ward issues','Department requisitions','Batch traceability','Expiry and recall handling','Purchase to GRN','Full audit trail','Free onboarding']}],
'Distribution':[{n:'Distributor',s:'Stockists and wholesalers',h:1,l:['Retailer orders, free for your retailers','GST invoices and dispatch','Schemes and free units','Returns and credit notes','Collections and reminders']},{n:'C&F agent',s:'One or many principal companies',l:['Company bill to stock','Distributor orders and dispatch','Tax invoice on WhatsApp','Returns at the paid price','Expiry risk and stock demand','Product analytics and GST']},{n:'Pharma company',s:'Manufacturers and brand owners',l:['Network view across partners','Stock tracing down the chain','Schemes and claims','Expiry recovery','Partner links']}]};
const pt=$('pt'),pr=$('prices'),pk=Object.keys(P);
pt.innerHTML=pk.map((k,i)=>`<button role="tab" aria-selected="${i===0}" data-k="${esc(k)}">${esc(k)}</button>`).join('');
const showP=k=>{pr.innerHTML=P[k].map((p,i)=>`<div class="pc ${p.h?'hot':'up'}" style="--k:${i}"><small>${esc(p.n)}</small><div class="amt" style="font-size:22px">${esc(p.s)}</div><ul>${p.l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><a class="btn ${p.h?'s':'p'}" style="margin-top:auto;align-self:flex-start;margin-top:18px" href="#contact">Get a quote</a></div>`).join('');pt.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.k===k))};
pt.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showP(b.dataset.k)});showP(pk[0]);

/* faq */
const Q=[['What is VignyX?','VignyX is pharmacy billing software and a pharma ERP in the cloud, made in India. It handles GST billing, medical store inventory by batch and expiry, purchase orders, an AI supplier bill reader, distributor payments, expiry returns and GST reports for retail pharmacies, pharmacy chains, hospital pharmacies, godowns, distributors, C&F agents and pharma companies.'],['Which is the best billing software for a medical shop in India?','A good medical shop billing software should bill strips and loose tablets with GST, sell the oldest expiry batch first, keep the Schedule H, H1 and X register, track udhaar, alert you before medicines expire and read supplier bills for you. VignyX does all of this on your Android phone and computer.'],['How much does VignyX cost?','Pricing depends on your business type, number of locations and users. Share your details through the form or WhatsApp and we\'ll send a plan that fits, usually the same day. Your first month is free.'],['Is there a free trial?','Yes. Your first month is free with every feature of your plan, and no card is needed.'],['How does the AI Bill Reader work?','Upload a photo, PDF or Excel bill from any distributor. VignyX reads each line (batch, expiry, quantity, free units, rate, MRP, GST, HSN, discount), matches it to your medicines and purchase order, and fills the stock entry for you to confirm. It flags rate differences, short supply and duplicate invoices.'],['Can I switch from Marg or other pharmacy software?','Yes. Our team moves your medicines, stock and parties for you, free for our first 100 customers. You can also import opening stock from Excel.'],['Does VignyX support pharmacy chains and a central godown?','Yes. Branches send stock requests, the godown approves and picks the oldest expiry first, dispatch is tracked until receipt, and you can see stock at every location in one search.'],['Is there software for C&F agents and pharma distributors?','Yes. VignyX has a full C&F workspace (company bills, distributor orders, dispatch with tax invoice on WhatsApp, returns, schemes, expiry risk and analytics) and a distributor workspace where your retailers order for free.'],['How is VignyX Labs different from other pharmacy software?','Most pharmacy software only records bills and stock. VignyX Labs reads supplier bills with AI, checks them against your orders, uses maker-checker approval for stock changes, reconciles physical counts, tracks claims to the credit note, forecasts stock-outs and expiry, works over WhatsApp, and links pharmacies, distributors, C&F agents and pharma companies on one platform.'],['Is VignyX GST compliant?','Yes. Bills carry GST and HSN, input tax credit is worked out on purchases, and you can export GSTR-1 and financial year reports for your accountant.'],['Do I need special hardware?','No. VignyX runs on Android phones, tablets and computers you already have. A barcode scanner or bill printer is optional.'],['Does it work offline?','VignyX needs internet to keep billing and stock in sync across devices and branches, and is built for everyday mobile networks.'],['How do I get help?','Email vignyx.labs@gmail.com or message us on WhatsApp at +91 95155 85898. We reply personally.']];
$('fq').innerHTML=Q.map((q,i)=>`<details data-a="up" style="--d:${Math.min(i,4)*0.06}s"${i===0?' open':''}><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('');

watch();

/* swipe deck in hero phone */
{const cs=[...document.querySelectorAll('#deck .dc2')];let o=[0,1,2];const lay=()=>o.forEach((c,i)=>{cs[c].classList.remove('p0','p1','p2','out');cs[c].classList.add('p'+i)});lay();
if(!RM)setInterval(()=>{const top=o[0];cs[top].classList.add('out');setTimeout(()=>{o=[o[1],o[2],top];lay()},450)},2600);}

/* scroll engine */
const prog=$('prog'),hp=$('hp'),st=$('st'),hz=$('hz'),tr=$('track'),hzb=$('hzb'),stk=$('stk');
let tick=false;
const onScroll=()=>{tick=false;const y=scrollY,vh=innerHeight,H=document.documentElement.scrollHeight-vh;
 prog.style.transform=`scaleX(${H>0?y/H:0})`;
 stk.classList.toggle('show',y>vh*.6);
 if(RM)return;
 const k=Math.min(1,y/vh);hp.style.transform=`perspective(1000px) rotateX(${k*14}deg) rotateY(${-k*10}deg) translateY(${k*-30}px) scale(${1-k*.08})`;
 if(!MOB){const r=st.getBoundingClientRect(),p=Math.min(.999,Math.max(0,-r.top/(r.height-vh)));setStep(Math.floor(p*S.length))}
 const h=hz.getBoundingClientRect(),q=Math.min(1,Math.max(0,-h.top/(h.height-vh)));const max=tr.scrollWidth-innerWidth;tr.style.transform=`translateX(${-q*Math.max(0,max)}px)`;hzb.style.width=(q*100)+'%';
};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener('resize',onScroll);onScroll();

/* menu + form */
const mb=$('mb'),dr=$('drawer');
mb.addEventListener('click',()=>{const o=dr.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
dr.addEventListener('click',e=>{if(e.target.closest('a')){dr.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
const form=$('lead');let tok=null;
fetch('/api/lead/token').then(r=>r.ok?r.json():null).then(t=>{tok=t}).catch(()=>{});
const err=document.createElement('p');err.id='err';err.setAttribute('role','alert');$('done').after(err);
const fail=m=>{err.textContent=m;err.style.display='block';$('done').style.display='none'};
form.addEventListener('submit',async e=>{e.preventDefault();err.style.display='none';
 const name=$('fn').value.trim(),phone=$('fp').value.replace(/[\s-]/g,''),city=$('fc').value.trim(),businessType=$('ftp').value;
 if(name.length<2)return fail('Please enter your name.');
 if(!/^(\+?91)?[6-9]\d{9}$/.test(phone))return fail('Please enter a valid 10-digit Indian mobile number.');
 if(!tok)return fail('The form could not load. Please message us on WhatsApp at +91 95155 85898.');
 const btn=form.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='Sending…';
 try{const r=await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({formType:'early_access',name,phone,city,businessType,website:$('hpot').value,timestamp:tok.timestamp,token:tok.token})});
  const d=await r.json().catch(()=>({}));
  if(r.ok&&d.success){form.querySelectorAll('input,select').forEach(x=>x.disabled=true);$('done').style.display='block';btn.textContent='Sent';try{window.gtag&&gtag('event','generate_lead',{form:'home'})}catch(_){}}
  else{fail(d.error||'Something went wrong. Please try WhatsApp.');btn.disabled=false;btn.textContent='Start my free month'}
 }catch(_){fail('Network error. Please try again or message us on WhatsApp.');btn.disabled=false;btn.textContent='Start my free month'}
});
}

})();
