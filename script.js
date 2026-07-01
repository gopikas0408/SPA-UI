/* =========================================================
   ICON SPRITE SETUP (lucide via inline symbol defs)
   ========================================================= */
const ICONS = {
  'flower-2':'<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8H8m7 0a3 3 0 1 1-3 3m3-3h1m-3 3v-1m0 1a3 3 0 1 0-3 3m3-3a3 3 0 1 1 3 3m-3-3v1m0-1v1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12"/><path d="M12 22c4-1 4-4 4-4s-4-1-4 2Z"/><path d="M12 22c-4-1-4-4-4-4s4-1 4 2Z"/>',
  'moon':'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  'sun':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  'calendar':'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  'calendar-check':'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  'leaf':'<path d="M11 20A7 7 0 0 1 4 13c0-6 4-10 12-11 1 8-3 12-9 18Z"/><path d="M4 13c3.5 0 6-2 6-6"/>',
  'play':'<polygon points="6 3 20 12 6 21 6 3"/>',
  'arrow-right':'<path d="M5 12h14M13 6l6 6-6 6"/>',
  'chevron-left':'<path d="m15 18-6-6 6-6"/>',
  'chevron-right':'<path d="m9 18 6-6-6-6"/>',
  'x':'<path d="M18 6 6 18M6 6l12 12"/>',
  'volume-x':'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/>',
  'droplet':'<path d="M12 2s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12Z"/>',
  'flower':'<circle cx="12" cy="12" r="3"/><path d="M12 2a3 3 0 0 0 0 6 3 3 0 0 0 0-6ZM12 16a3 3 0 0 0 0 6 3 3 0 0 0 0-6ZM22 12a3 3 0 0 0-6 0 3 3 0 0 0 6 0ZM8 12a3 3 0 0 0-6 0 3 3 0 0 0 6 0Z"/>',
  'heart':'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/>',
  'sparkles':'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
  'clock':'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  'star':'<polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9 12 2"/>',
  'heart-pulse':'<path d="M19 14c1.5-1.5 3-3.5 3-6a5 5 0 0 0-9-3 5 5 0 0 0-9 3c0 4 4.5 7.5 9 12 1.4-1.3 2.7-2.5 4-3.7"/><path d="M3.5 12h4l1.5-3 3 6 1.5-3H17"/>',
  'facebook':'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z"/>',
  'instagram':'<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',
  'twitter':'<path d="M22 4.01c-1 .49-1.98.689-3 .99-1.121-1.265-2.783-1.335-4.38-.737S11.977 6.323 12 8v1c-3.245.083-6.135-1.395-8-4 0 0-4.182 7.433 4 11-1.872 1.247-3.739 2.088-6 2 2.4 1.462 5.02 2.16 7.97 1.97 9.11-.58 14.08-9.66 13.79-16.19A9.55 9.55 0 0 0 24 3c-.95.5-1.96.85-3 1.01Z"/>',
  'map-pin':'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  'phone':'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/>',
  'message-circle':'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/>',
  'mail':'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
  'shield-check':'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  'award':'<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/>',
  'gem':'<path d="m6 3 6 3 6-3 3 6-9 12L3 9Z"/><path d="M3 9h18M12 3v18M9 3l3 6 3-6"/>',
  'thermometer':'<path d="M14 4a2 2 0 0 0-4 0v10.5a4 4 0 1 0 4 0Z"/>',
  'wind':'<path d="M9.6 4.6a2 2 0 1 1 2 3.4H2M12.6 19.4a2 2 0 1 0 2-3.4H2M17.7 8a2.5 2.5 0 1 1 2.5 4.3H2"/>',
  'user':'<circle cx="12" cy="8" r="4"/><path d="M6 21v-1a6 6 0 0 1 12 0v1"/>',
  'gift':'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  'shopping-bag':'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
  'crown':'<path d="m2 20 2-10 5 4 3-7 3 7 5-4 2 10Z"/>',
  'check':'<path d="M20 6 9 17l-5-5"/>',
  'expand':'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  'zap':'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  'waves':'<path d="M2 6c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 3.5 2 5 0"/><path d="M2 12c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 3.5 2 5 0"/><path d="M2 18c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 3.5 2 5 0"/>',
  'sunrise':'<path d="M12 2v6M4.93 10.93l1.41 1.41M2 18h2M20 18h2M17.66 12.34l1.41-1.41M22 22H2M8 6l4-4 4 4M16 18a4 4 0 0 0-8 0"/>',
  'moon-star':'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M19 3v4M17 5h4"/>',
  'clipboard-check':'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3"/><path d="m9 14 2 2 4-4"/>',
  'flame':'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 17a2.5 2.5 0 0 0 2.5-2.5c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7.5 7.5 0 1 1-15 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5Z"/>'
};
const defs = document.getElementById('iconDefs');
Object.entries(ICONS).forEach(([name, path])=>{
  const s = document.createElementNS('http://www.w3.org/2000/svg','symbol');
  s.setAttribute('id','i-'+name);
  s.setAttribute('viewBox','0 0 24 24');
  s.setAttribute('fill','none');
  s.setAttribute('stroke','currentColor');
  s.setAttribute('stroke-width','1.8');
  s.setAttribute('stroke-linecap','round');
  s.setAttribute('stroke-linejoin','round');
  s.innerHTML = path;
  defs.appendChild(s);
});
document.querySelectorAll('svg:not(#iconDefs svg)').forEach(svg=>{
  if(!svg.getAttribute('viewBox') && svg.querySelector('use')) svg.setAttribute('viewBox','0 0 24 24');
});
try{ lucide.createIcons(); }catch(e){}

/* =========================================================
   TOAST
   ========================================================= */
function showToast(msg, icon='sparkles'){
  const wrap = document.getElementById('toast-wrap');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<svg><use href="#i-${icon}"/></svg><span>${msg}</span>`;
  wrap.appendChild(el);
  requestAnimationFrame(()=> el.classList.add('show'));
  setTimeout(()=>{ el.classList.remove('show'); setTimeout(()=> el.remove(), 500); }, 3600);
}

/* =========================================================
   LOADER
   ========================================================= */
window.addEventListener('load', ()=>{
  setTimeout(()=> document.getElementById('loader').classList.add('hide'), 500);
});

/* =========================================================
   THEME TOGGLE (safe storage fallback)
   ========================================================= */
let memTheme = 'light';
function safeGet(key){ try{ return localStorage.getItem(key); }catch(e){ return memTheme; } }
function safeSet(key,val){ try{ localStorage.setItem(key,val); }catch(e){ memTheme = val; } }

const root = document.documentElement;
const savedTheme = safeGet('spa-theme');
if(savedTheme === 'dark'){ root.setAttribute('data-theme','dark'); }
document.getElementById('themeToggle').addEventListener('click', ()=>{
  const isDark = root.getAttribute('data-theme') === 'dark';
  if(isDark){ root.removeAttribute('data-theme'); safeSet('spa-theme','light'); }
  else{ root.setAttribute('data-theme','dark'); safeSet('spa-theme','dark'); }
  showToast(isDark ? 'Light mode enabled' : 'Dark mode enabled', isDark ? 'sun' : 'moon');
});

/* =========================================================
   NAVBAR SCROLL + ACTIVE LINK
   ========================================================= */
const navbar = document.getElementById('navbar');
const scrollbar = document.getElementById('scrollbar');
const sections = document.querySelectorAll('main section[id], #hero');
const navLinkEls = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', ()=>{
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  const h = document.documentElement;
  const pct = (h.scrollTop || document.body.scrollTop) / ((h.scrollHeight || document.body.scrollHeight) - h.clientHeight) * 100;
  scrollbar.style.width = pct + '%';

  let current = 'hero';
  sections.forEach(sec=>{
    const top = sec.offsetTop - 140;
    if(window.scrollY >= top) current = sec.id;
  });
  navLinkEls.forEach(a=>{
    a.classList.toggle('active', a.getAttribute('href') === '#'+current);
  });
}, {passive:true});

/* =========================================================
   MOBILE DRAWER
   ========================================================= */
const hamburger = document.getElementById('hamburger');
const drawer = document.getElementById('mobileDrawer');
const overlay = document.getElementById('drawerOverlay');
function closeDrawer(){
  hamburger.classList.remove('open'); hamburger.setAttribute('aria-expanded','false');
  drawer.classList.remove('open'); overlay.classList.remove('open');
}
hamburger.addEventListener('click', ()=>{
  const open = drawer.classList.toggle('open');
  overlay.classList.toggle('open', open);
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
});
overlay.addEventListener('click', closeDrawer);
drawer.querySelectorAll('a').forEach(a=> a.addEventListener('click', closeDrawer));

/* =========================================================
   REVEAL ON SCROLL
   ========================================================= */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      if(entry.target.classList.contains('reveal-stagger')){
        Array.from(entry.target.children).forEach((child,i)=>{
          child.style.setProperty('--i', i);
          child.classList.add('reveal','in');
        });
      } else {
        entry.target.classList.add('in');
      }
      io.unobserve(entry.target);
    }
  });
}, {threshold:0.14});
document.querySelectorAll('.reveal, .reveal-stagger').forEach(el=> io.observe(el));

/* =========================================================
   AMBIENT MUSIC BUTTON (visual toggle only; no external audio)
   ========================================================= */
document.getElementById('musicToggle').addEventListener('click', function(){
  this.classList.toggle('playing');
  showToast(this.classList.contains('playing') ? 'Ambient sound on' : 'Ambient sound off', 'waves');
});
document.getElementById('watchVideoBtn').addEventListener('click', ()=> showToast('Film coming soon', 'play'));

/* =========================================================
   DATA — TREATMENTS
   ========================================================= */
const TREATMENTS = [
  {cat:'massage', name:'Swedish Massage', img:'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200&auto=format&fit=crop', dur:'60 min', price:'₹4,500', rating:'4.9', desc:'A gentle full-body ritual to ease tension and restore circulation.', tags:['relax','full-body']},
  {cat:'massage', name:'Deep Tissue Massage', img:'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=1200&auto=format&fit=crop', dur:'75 min', price:'₹5,000', rating:'4.8', desc:'Targeted pressure to release chronic muscular tension.', tags:['therapeutic','deep']},
  {cat:'therapy', name:'Hot Stone Therapy', img:'https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=1200&auto=format&fit=crop', dur:'90 min', price:'₹6,200', rating:'5.0', desc:'Heated basalt stones melt away tension layer by layer.', tags:['warmth','signature']},
  {cat:'massage', name:'Thai Massage', img:'https://www.soothe.com/wp-content/uploads/2025/04/thaimassageontable-600x600.png', dur:'90 min', price:'₹5,500', rating:'4.7', desc:'Assisted stretching rooted in ancient Thai technique.', tags:['stretch','energy']},
  {cat:'massage', name:'Balinese Massage', img:'https://tse4.mm.bing.net/th/id/OIP.hYjw1M8FKLEQvgSkjPQYowHaEK?rs=1&pid=ImgDetMain&o=7&rm=3', dur:'75 min', price:'₹5,800', rating:'4.9', desc:'Long flowing strokes with warm aromatic oils.', tags:['oil','flow']},
  {cat:'therapy', name:'Aromatherapy', img:'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=1200&auto=format&fit=crop', dur:'60 min', price:'₹4,200', rating:'4.8', desc:'Essential oils selected to calm mind and body.', tags:['scent','calm']},
  {cat:'therapy', name:'Ayurvedic Therapy', img:'https://images.unsplash.com/photo-1611072965169-e1d566b3d81c?q=80&w=1200&auto=format&fit=crop', dur:'90 min', price:'₹5,200', rating:'4.9', desc:'Warm herbal oils in the ancient Indian tradition.', tags:['herbal','tradition']},
  {cat:'therapy', name:'Reflexology', img:'https://images.unsplash.com/photo-1519824145371-296894a0daa9?q=80&w=1200&auto=format&fit=crop', dur:'45 min', price:'₹3,200', rating:'4.6', desc:'Pressure-point work along the feet to restore balance.', tags:['feet','pressure']},
  {cat:'massage', name:'Couple Spa Ritual', img:'https://images.unsplash.com/photo-1596178060810-72660cec3f3e?q=80&w=1200&auto=format&fit=crop', dur:'90 min', price:'₹10,500', rating:'5.0', desc:'A shared suite, side-by-side massage, and champagne.', tags:['couple','private']},
  {cat:'facial', name:'Facial Therapy', img:'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop', dur:'60 min', price:'₹3,800', rating:'4.8', desc:'Deep cleanse, exfoliation, and hydration for radiant skin.', tags:['skin','glow']},
  {cat:'facial', name:'Body Polish', img:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop', dur:'50 min', price:'₹3,600', rating:'4.7', desc:'Full-body exfoliation with organic salt and herbs.', tags:['exfoliate','glow']},
  {cat:'therapy', name:'Steam Therapy', img:'https://images.unsplash.com/photo-1554058185-8f0d1c25091c?q=80&w=1200&auto=format&fit=crop', dur:'30 min', price:'₹1,800', rating:'4.6', desc:'Herbal steam to open pores and clear the senses.', tags:['heat','cleanse']},
  {cat:'therapy', name:'Hydro Therapy', img:'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1200&auto=format&fit=crop', dur:'45 min', price:'₹4,000', rating:'4.7', desc:'Underwater jet massage for deep muscular release.', tags:['water','pressure']},
  {cat:'therapy', name:'Luxury Bath Ritual', img:'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=1200&auto=format&fit=crop', dur:'40 min', price:'₹3,000', rating:'4.9', desc:'Petal-strewn soak with mineral salts and candlelight.', tags:['soak','petals']},
  {cat:'facial', name:'Hair Spa', img:'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=1200&auto=format&fit=crop', dur:'50 min', price:'₹2,800', rating:'4.6', desc:'Scalp massage and nourishing treatment for shine.', tags:['scalp','shine']}
];

const grid = document.getElementById('treatmentsGrid');
function renderTreatments(filter='all'){
  grid.className = 'grid-treatments reveal-stagger';
  const list = filter==='all' ? TREATMENTS : TREATMENTS.filter(t=>t.cat===filter);
  grid.innerHTML = list.slice(0,6).map(t=>`
    <article class="t-card">
      <div class="t-media">
        <img src="${t.img}" alt="${t.name} treatment room" loading="lazy">
        <span class="t-badge"><svg><use href="#i-sparkles"/></svg>Signature</span>
        <button class="t-fav" aria-label="Save ${t.name} to favorites"><svg><use href="#i-heart"/></svg></button>
      </div>
      <div class="t-body">
        <div class="meta-row"><h4>${t.name}</h4><span class="t-price">${t.price}</span></div>
        <p class="t-desc">${t.desc}</p>
        <div class="t-tags">
          <span><svg><use href="#i-clock"/></svg>${t.dur}</span>
          ${t.tags.map(tag=>`<span>${tag}</span>`).join('')}
        </div>
        <div class="t-foot">
          <span class="rating"><svg><use href="#i-star"/></svg>${t.rating}</span>
          <a href="#booking" class="t-book">Book Now <svg><use href="#i-arrow-right"/></svg></a>
        </div>
      </div>
    </article>
  `).join('');
  io.observe(grid);
}
renderTreatments();
document.querySelectorAll('.tab-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    renderTreatments(btn.dataset.filter);
  });
});

/* =========================================================
   DATA — PACKAGES
   ========================================================= */
const PACKAGES = [
  {icon:'sunrise', name:'Weekend Relax', price:'₹8,500', unit:'/ couple', badge:'Popular', items:['90-min Swedish massage','Steam & sauna access','Herbal tea lounge','Complimentary petals bath']},
  {icon:'crown', name:'Royal Luxury', price:'₹18,000', unit:'/ person', badge:'Best Value', items:['3-hour full journey','Hot stone + facial + polish','Private suite & champagne','Take-home gift box']},
  {icon:'gem', name:'Bridal Glow', price:'₹22,000', unit:'/ person', badge:'Seasonal', items:['Full body brightening ritual','Hair spa & manicure','Makeup-ready skin prep','Complimentary consultation']},
  {icon:'heart', name:'Couple Retreat', price:'₹15,500', unit:'/ couple', badge:'Romantic', items:['Shared private suite','Side-by-side massage','Rose petal bath','Chilled refreshments']},
  {icon:'flame', name:'Detox Package', price:'₹9,800', unit:'/ person', badge:'Wellness', items:['Herbal steam therapy','Body polish & wrap','Infused water lounge','Nutrition consultation']},
  {icon:'award', name:'Corporate Wellness', price:'Custom', unit:'/ group', badge:'Groups', items:['On-site chair massage','Mindfulness sessions','Flexible scheduling','Team wellness reports']},
  {icon:'gift', name:'Family Package', price:'₹24,000', unit:'/ family of 4', badge:'Family', items:['Kid-friendly foot spa','Parent massages','Shared lounge access','Healthy snack platter']},
  {icon:'zap', name:'Premium Membership', price:'₹35,000', unit:'/ year', badge:'Elite', items:['Unlimited lounge access','20% off all treatments','2 free sessions monthly','Priority booking']}
];
document.getElementById('packagesGrid').innerHTML = PACKAGES.map(p=>`
  <div class="p-card">
    <span class="badge">${p.badge}</span>
    <span class="p-icon"><svg><use href="#i-${p.icon}"/></svg></span>
    <h4>${p.name}</h4>
    <div class="p-price">${p.price} <span>${p.unit}</span></div>
    <ul>${p.items.map(i=>`<li><svg><use href="#i-check"/></svg>${i}</li>`).join('')}</ul>
    <a href="#booking" class="btn btn-gold btn-sm btn-ripple">Book Package</a>
  </div>
`).join('');

/* =========================================================
   DATA — WHY CHOOSE US
   ========================================================= */
const WHY = [
  {icon:'shield-check', title:'Certified Therapists', desc:'Internationally trained & licensed'},
  {icon:'leaf', title:'Natural Products', desc:'Organic herbs & premium oils'},
  {icon:'gem', title:'Luxury Private Rooms', desc:'Designed for total privacy'},
  {icon:'sparkles', title:'100% Hygiene', desc:'International sanitation standards'},
  {icon:'heart-pulse', title:'Holistic Approach', desc:'Mind, body & soul in balance'},
  {icon:'award', title:'Experienced Team', desc:'Average 8+ years per therapist'}
];
document.getElementById('whyList').innerHTML = WHY.map(w=>`
  <div class="why-item">
    <span class="icon"><svg><use href="#i-${w.icon}"/></svg></span>
    <div><h5>${w.title}</h5><p>${w.desc}</p></div>
  </div>
`).join('');

/* =========================================================
   DATA — THERAPISTS
   ========================================================= */
const THERAPISTS = [
  {name:'Anjali Rao', role:'Senior Massage Therapist', img:'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=900&auto=format&fit=crop', exp:'10 yrs', rating:'4.9', lang:'EN, TA, HI'},
  {name:'Kavi Sundaram', role:'Ayurvedic Specialist', img:'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=900&auto=format&fit=crop', exp:'8 yrs', rating:'4.8', lang:'EN, TA'},
  {name:'Meera Nair', role:'Facial & Skin Expert', img:'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=900&auto=format&fit=crop', exp:'6 yrs', rating:'4.9', lang:'EN, ML, HI'},
  {name:'Rohan Iyer', role:'Deep Tissue Specialist', img:'https://images.unsplash.com/photo-1618077360395-f3068be8e001?q=80&w=900&auto=format&fit=crop', exp:'9 yrs', rating:'4.7', lang:'EN, TA'}
];
document.getElementById('therapistsGrid').innerHTML = THERAPISTS.map(t=>`
  <article class="th-card">
    <div class="th-media">
      <img src="${t.img}" alt="Portrait of ${t.name}, ${t.role}" loading="lazy">
      <span class="th-avail"><i></i>Available Today</span>
      <div class="th-social">
        <a href="#" aria-label="${t.name} Instagram"><svg><use href="#i-instagram"/></svg></a>
        <a href="#" aria-label="Message ${t.name}"><svg><use href="#i-message-circle"/></svg></a>
      </div>
    </div>
    <div class="th-body">
      <h4>${t.name}</h4>
      <p class="th-role">${t.role}</p>
      <div class="th-meta">
        <span>${t.exp} · ${t.lang}</span>
        <span class="rating"><svg><use href="#i-star"/></svg>${t.rating}</span>
      </div>
    </div>
  </article>
`).join('');

/* =========================================================
   DATA — WELLNESS
   ========================================================= */
const WELLNESS = [
  {icon:'moon-star', name:'Meditation'},
  {icon:'user', name:'Yoga Studio'},
  {icon:'wind', name:'Steam Bath'},
  {icon:'thermometer', name:'Sauna'},
  {icon:'droplet', name:'Jacuzzi'},
  {icon:'waves', name:'Ice Bath'},
  {icon:'sparkles', name:'Sound Healing'},
  {icon:'wind', name:'Breath Therapy'},
  {icon:'leaf', name:'Herbal Tea Lounge'},
  {icon:'flower', name:'Relaxation Lounge'}
];
document.getElementById('wellnessGrid').innerHTML = WELLNESS.map(w=>`
  <div class="w-card">
    <span class="w-icon"><svg><use href="#i-${w.icon}"/></svg></span>
    <h5>${w.name}</h5>
  </div>
`).join('');

/* =========================================================
   DATA — GALLERY
   ========================================================= */
const GALLERY = [
  {img:'https://i.pinimg.com/474x/6a/d3/79/6ad379a8acecfdd5c4021e6ff8846785.jpg?nii=t', h:420, cap:'Luxury Reception'},
  {img:'https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=900&auto=format&fit=crop', h:560, cap:'Massage Suite'},
  {img:'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=900&auto=format&fit=crop', h:480, cap:'Hot Stone Therapy'},
  {img:'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=900&auto=format&fit=crop', h:400, cap:'Essential Oils'},
  {img:'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=900&auto=format&fit=crop', h:520, cap:'Candlelit Ritual'},
  {img:'https://images.unsplash.com/photo-1610555356070-d0efb6505f81?q=80&w=900&auto=format&fit=crop', h:460, cap:'Zen Garden'},
  {img:'https://res.klook.com/images/fl_lossy.progressive,q_65/c_fill,w_1295,h_863/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/mdduaku0nu3vb0lv8nxg/NewTaipei%EF%BD%9CZhenpinSPA%EF%BD%9CKoreansteamroom%E3%83%BBMassageexperience%EF%BD%9CTelephoneappointmentrequired.jpg', h:400, cap:'Steam Room'},
  {img:'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=900&auto=format&fit=crop', h:540, cap:'Jacuzzi'},
  {img:'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=900&auto=format&fit=crop', h:460, cap:'Yoga Studio'},
  {img:'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=900&auto=format&fit=crop', h:500, cap:'Facial Treatment'},
  {img:'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=900&auto=format&fit=crop', h:420, cap:'Relaxation Area'},
  {img:'https://tse3.mm.bing.net/th/id/OIP.n6-3rJzBCNRXktmnhfgQYgHaEC?rs=1&pid=ImgDetMain&o=7&rm=3', h:500, cap:'Wood Interior'}
];
document.getElementById('galleryGrid').innerHTML = GALLERY.map((g,i)=>`
  <div class="g-item" data-index="${i}">
    <img src="${g.img}" alt="${g.cap}" loading="lazy" style="height:${g.h}px; object-fit:cover;">
    <div class="g-overlay"><span><svg><use href="#i-expand"/></svg>${g.cap}</span></div>
  </div>
`).join('');

/* Lightbox */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');
let lbIndex = 0;
function openLightbox(i){
  lbIndex = i;
  lbImg.src = GALLERY[i].img.replace('w=900','w=1600');
  lbImg.alt = GALLERY[i].cap;
  lbCaption.textContent = GALLERY[i].cap;
  lightbox.classList.add('open');
}
document.querySelectorAll('.g-item').forEach(el=>{
  el.addEventListener('click', ()=> openLightbox(parseInt(el.dataset.index)));
});
document.getElementById('lbClose').addEventListener('click', ()=> lightbox.classList.remove('open'));
lightbox.addEventListener('click', (e)=>{ if(e.target === lightbox) lightbox.classList.remove('open'); });
document.getElementById('lbPrev').addEventListener('click', ()=> openLightbox((lbIndex-1+GALLERY.length)%GALLERY.length));
document.getElementById('lbNext').addEventListener('click', ()=> openLightbox((lbIndex+1)%GALLERY.length));
document.addEventListener('keydown', (e)=>{
  if(!lightbox.classList.contains('open')) return;
  if(e.key==='Escape') lightbox.classList.remove('open');
  if(e.key==='ArrowLeft') openLightbox((lbIndex-1+GALLERY.length)%GALLERY.length);
  if(e.key==='ArrowRight') openLightbox((lbIndex+1)%GALLERY.length);
});

/* =========================================================
   DATA — PRODUCTS
   ========================================================= */
const PRODUCTS = [
  {name:'Lavender Essential Oil', img:'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=700&auto=format&fit=crop', price:'₹1,200', rating:'4.8'},
  {name:'Himalayan Bath Salt', img:'https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?q=80&w=700&auto=format&fit=crop', price:'₹850', rating:'4.7'},
  {name:'Soy Wellness Candle', img:'https://tse3.mm.bing.net/th/id/OIP.Iks0VAX6kU_O6SIBanXZjgHaEL?rs=1&pid=ImgDetMain&o=7&rm=3', price:'₹950', rating:'4.9'},
  {name:'Rejuvenating Face Serum', img:'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=700&auto=format&fit=crop', price:'₹1,800', rating:'4.8'},
  {name:'Shea Body Lotion', img:'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=700&auto=format&fit=crop', price:'₹1,100', rating:'4.6'},
  {name:'Organic Herbal Soap Set', img:'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=700&auto=format&fit=crop', price:'₹650', rating:'4.7'},
  {name:'Chamomile Herbal Tea', img:'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=700&auto=format&fit=crop', price:'₹550', rating:'4.9'},
  {name:'Sanctuary Gift Box', img:'https://healthwisepharmacies.ie/wp-content/uploads/2025/10/71m-bVHdlXL.jpg', price:'₹3,200', rating:'5.0'}
];
document.getElementById('productsGrid').innerHTML = PRODUCTS.map(p=>`
  <div class="prod-card">
    <div class="prod-media"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
    <div class="prod-body">
      <h5>${p.name}</h5>
      <span class="rating" style="display:flex;gap:4px;align-items:center;font-size:12px;color:var(--text-soft);"><svg style="width:12px;height:12px;color:var(--gold);"><use href="#i-star"/></svg>${p.rating}</span>
      <div class="prod-row">
        <span class="prod-price">${p.price}</span>
        <button class="prod-add" aria-label="Add ${p.name} to cart" onclick="showToast('${p.name} added to cart','shopping-bag')"><svg><use href="#i-shopping-bag"/></svg></button>
      </div>
    </div>
  </div>
`).join('');

/* =========================================================
   DATA — REVIEWS
   ========================================================= */
const REVIEWS = [
  {name:'Priya Menon', country:'India', img:'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=200&auto=format&fit=crop', text:'The most restorative two hours I have had in years. Every detail was considered.', treatment:'Royal Luxury Package'},
  {name:'James Whitfield', country:'United Kingdom', img:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop', text:'Impeccable service and a genuinely calming space. Worth the trip alone.', treatment:'Hot Stone Therapy'},
  {name:'Aiko Tanaka', country:'Japan', img:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop', text:'A rare quiet luxury — nothing felt performative, everything felt intentional.', treatment:'Ayurvedic Therapy'},
  {name:'Rahul Verma', country:'India', img:'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?q=80&w=200&auto=format&fit=crop', text:'Booked the couple retreat for our anniversary. Flawless from start to finish.', treatment:'Couple Retreat'},
  {name:'Sofia Marchetti', country:'Italy', img:'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?q=80&w=200&auto=format&fit=crop', text:'The therapists are true professionals. I left feeling entirely renewed.', treatment:'Balinese Massage'},
  {name:'David Chen', country:'Singapore', img:'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop', text:'Best facial I have had anywhere in Asia. Booking again next month.', treatment:'Facial Therapy'}
];
document.getElementById('reviewsTrack').innerHTML = [...REVIEWS, ...REVIEWS].map(r=>`
  <div class="r-card">
    <div class="r-top">
      <img src="${r.img}" alt="${r.name}">
      <div>
        <h5>${r.name} <svg><use href="#i-shield-check"/></svg></h5>
        <span class="country">${r.country}</span>
      </div>
    </div>
    <div class="r-stars">${'★'.repeat(5).split('').map(()=>`<svg><use href="#i-star"/></svg>`).join('')}</div>
    <p>"${r.text}"</p>
    <div class="r-treatment"><svg><use href="#i-sparkles"/></svg>${r.treatment}</div>
  </div>
`).join('');

/* =========================================================
   DATA — MEMBERSHIP
   ========================================================= */
const MEMBERSHIP = [
  {tier:'Silver', price:'₹8,000 / year', items:['10% off treatments','Priority booking','Birthday gift'], featured:false},
  {tier:'Gold', price:'₹15,000 / year', items:['15% off treatments','1 free session / quarter','Priority booking','Birthday gift'], featured:false},
  {tier:'Platinum', price:'₹25,000 / year', items:['20% off treatments','2 free sessions / quarter','Guest passes ×2','Priority booking','Birthday gift'], featured:true},
  {tier:'Diamond', price:'₹40,000 / year', items:['25% off treatments','Monthly free session','Unlimited lounge access','Dedicated therapist','Birthday gift'], featured:false}
];
document.getElementById('membershipGrid').innerHTML = MEMBERSHIP.map(m=>`
  <div class="m-card ${m.featured?'featured':''}">
    <div class="m-tier">${m.tier} Tier</div>
    <h4>${m.tier}</h4>
    <div class="m-price">${m.price}</div>
    <ul>${m.items.map(i=>`<li><svg><use href="#i-check"/></svg>${i}</li>`).join('')}</ul>
    <a href="#booking" class="btn ${m.featured?'btn-gold':'btn-outline'} btn-sm">Choose ${m.tier}</a>
  </div>
`).join('');

/* =========================================================
   DATA — BLOG
   ========================================================= */
const BLOG = [
  {cat:'Wellness', title:'Five Benefits of Regular Massage Therapy', img:'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=700&auto=format&fit=crop', date:'Jun 12', read:'4 min'},
  {cat:'Lifestyle', title:'Building a Sustainable Wellness Routine', img:'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=700&auto=format&fit=crop', date:'May 28', read:'6 min'},
  {cat:'Mindfulness', title:'A Beginner\u2019s Guide to Meditation', img:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=700&auto=format&fit=crop', date:'May 14', read:'5 min'},
  {cat:'Beauty', title:'Seasonal Skin Care: Ritual Over Routine', img:'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=700&auto=format&fit=crop', date:'Apr 30', read:'3 min'},
  {cat:'Wellness', title:'Understanding Stress & the Body', img:'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?q=80&w=700&auto=format&fit=crop', date:'Apr 09', read:'7 min'},
  {cat:'Organic', title:'Why We Choose Organic Ingredients', img:'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=700&auto=format&fit=crop', date:'Mar 22', read:'4 min'}
];
document.getElementById('blogGrid').innerHTML = BLOG.map(b=>`
  <article class="b-card">
    <div class="b-media"><img src="${b.img}" alt="${b.title}" loading="lazy"></div>
    <div class="b-body">
      <span class="b-cat">${b.cat}</span>
      <h4>${b.title}</h4>
      <div class="b-meta">
        <span><svg><use href="#i-calendar"/></svg>${b.date}</span>
        <span><svg><use href="#i-clock"/></svg>${b.read} read</span>
      </div>
    </div>
  </article>
`).join('');

/* =========================================================
   BOOKING FORM LOGIC
   ========================================================= */
const bTreatment = document.getElementById('bTreatment');
const bGuests = document.getElementById('bGuests');
const couponInput = document.getElementById('couponInput');
const applyCoupon = document.getElementById('applyCoupon');
let discountPct = 0;

function fmt(n){ return '₹' + n.toLocaleString('en-IN'); }

function updateSummary(){
  const price = parseInt(bTreatment.value, 10);
  const guests = parseInt(bGuests.value, 10);
  const subtotal = price * guests;
  const gst = Math.round(subtotal * 0.18);
  const discount = Math.round(subtotal * discountPct);
  const total = subtotal + gst - discount;

  document.getElementById('sumTreatment').textContent = fmt(price);
  document.getElementById('sumGuests').textContent = '× ' + guests;
  document.getElementById('sumSubtotal').textContent = fmt(subtotal);
  document.getElementById('sumGst').textContent = fmt(gst);
  document.getElementById('sumDiscount').textContent = '− ' + fmt(discount);
  document.getElementById('sumTotal').textContent = fmt(total);
}
bTreatment.addEventListener('change', updateSummary);
bGuests.addEventListener('change', updateSummary);
applyCoupon.addEventListener('click', ()=>{
  const code = couponInput.value.trim().toUpperCase();
  if(code === 'WELCOME10'){
    discountPct = 0.10;
    showToast('Coupon applied — 10% off', 'check');
  } else if(code.length){
    discountPct = 0;
    showToast('Invalid coupon code', 'x');
  }
  updateSummary();
});
updateSummary();

document.getElementById('bookingForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('bName').value.trim();
  showToast(`Thank you${name?', '+name.split(' ')[0]:''} — your ritual is reserved.`, 'calendar-check');
  e.target.reset();
  discountPct = 0;
  updateSummary();
});

document.getElementById('heroBookBtn').addEventListener('click', ()=>{
  document.getElementById('booking').scrollIntoView({behavior:'smooth'});
});

document.getElementById('newsletterForm').addEventListener('submit', (e)=>{
  showToast('You\u2019re on the list — welcome.', 'mail');
  e.target.reset();
});

/* Footer year */
document.getElementById('year').textContent = new Date().getFullYear();
