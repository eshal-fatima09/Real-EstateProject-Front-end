function titleCase(str){
   return String(str).replace(/(^|[\s(\/"-])([a-z])/g, (m, pre, ch) => pre + ch.toUpperCase());
}

function escapeHTML(str){
   return String(str).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function formatPrice(p){
   const n = p.price;
   let txt;
   if(n >= 10000000){ txt = (n / 10000000).toFixed(2).replace(/\.?0+$/, '') + ' Cr'; }
   else if(n >= 100000){ txt = (n / 100000).toFixed(2).replace(/\.?0+$/, '') + ' Lac'; }
   else { txt = n.toLocaleString('en-US'); }
   return 'PKR ' + txt + (p.offer === 'rent' ? ' / Month' : '');
}

function formatDate(iso){
   const [y, m, d] = iso.split('-');
   return d + '-' + m + '-' + y;
}

function formatSqft(n){ return n.toLocaleString('en-US') + ' Sqft'; }

function shortBudget(n){
   if(n >= 10000000) return (n / 10000000) + ' Cr';
   if(n >= 100000)   return (n / 100000) + ' Lac';
   return (n / 1000) + ' Thousand';
}

function getUserProps(){
   try{ return JSON.parse(localStorage.getItem('eh_user_props')) || []; }catch(e){ return []; }
}
function setUserProps(list){
   try{ localStorage.setItem('eh_user_props', JSON.stringify(list)); }catch(e){}
}
function getAllProps(){
   return PROPERTIES.concat(getUserProps()).sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
}

function getSaved(){
   try{ return JSON.parse(localStorage.getItem('eh_saved')) || []; }catch(e){ return []; }
}
function toggleSaved(id){
   let list = getSaved();
   list = list.includes(id) ? list.filter(x => x !== id) : list.concat(id);
   try{ localStorage.setItem('eh_saved', JSON.stringify(list)); }catch(e){}
   return list.includes(id);
}


const IMG_DIR = '';  
function imgSrc(name){ return IMG_DIR + encodeURI(name); }

/* ---------- Broken image fallback ---------- */
const NO_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
   '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#e9ecef"/>' +
   '<text x="50%" y="50%" fill="#868e96" font-family="Arial" font-size="26" text-anchor="middle">Image Not Available</text></svg>');
document.addEventListener('error', e => {
   const el = e.target;
   if(el && el.tagName === 'IMG' && !el.dataset.fb){
      el.dataset.fb = '1';
      console.warn('Missing image:', el.getAttribute('src'));
      el.src = NO_IMG;
   }
}, true);

/* ---------- Header menu ---------- */

const menu = document.querySelector('.header .menu');
const menuBtn = document.querySelector('#menu-btn');

if(menuBtn && menu){
   menuBtn.onclick = () => menu.classList.toggle('active');
   window.addEventListener('scroll', () => menu.classList.remove('active'));
}

/* ---------- Number inputs maxlength ---------- */

document.querySelectorAll('input[type="number"]').forEach(inputNumber => {
   inputNumber.addEventListener('input', () => {
      if(inputNumber.maxLength > 0 && inputNumber.value.length > inputNumber.maxLength){
         inputNumber.value = inputNumber.value.slice(0, inputNumber.maxLength);
      }
   });
});

/* ---------- FAQ ---------- */

document.querySelectorAll('.faq .box-container .box h3').forEach(h => {
   h.addEventListener('click', () => h.parentElement.classList.toggle('active'));
});

/* ---------- Filter panel (mobile) ---------- */

const filterBtn = document.querySelector('#filter-btn');
const filtersPanel = document.querySelector('.filters');
const closeFilter = document.querySelector('#close-filter');
if(filterBtn && filtersPanel) filterBtn.addEventListener('click', () => filtersPanel.classList.add('active'));
if(closeFilter && filtersPanel) closeFilter.addEventListener('click', () => filtersPanel.classList.remove('active'));

/* ---------- Fill selects (cities & budgets) ---------- */

const BUDGET_STEPS = [50000, 100000, 500000, 1000000, 2000000, 3000000, 4000000, 5000000, 6000000, 7000000, 8000000, 9000000,
   10000000, 20000000, 30000000, 40000000, 50000000, 60000000, 70000000, 80000000, 90000000, 100000000, 150000000, 200000000];

const params = new URLSearchParams(location.search);

function fillSelect(sel, options){
   sel.innerHTML = options.map(o => '<option value="' + o[0] + '">' + o[1] + '</option>').join('');
}

document.querySelectorAll('select[data-fill]').forEach(sel => {
   const kind = sel.dataset.fill;
   const any  = sel.dataset.any || '';
   if(kind === 'cities'){
      fillSelect(sel, [['', any || 'All Cities']].concat(CITIES.map(c => [c, c])));
   }else if(kind === 'min'){
      fillSelect(sel, [['', 'No Minimum']].concat(BUDGET_STEPS.map(n => [n, shortBudget(n)])));
   }else if(kind === 'max'){
      fillSelect(sel, [['', 'No Maximum']].concat(BUDGET_STEPS.map(n => [n, shortBudget(n)])));
   }

   const v = params.get(sel.name);
   if(v !== null) sel.value = v;
});


document.querySelectorAll('.filters select, .home form select').forEach(sel => {
   const v = params.get(sel.name);
   if(v !== null) sel.value = v;
});


document.querySelectorAll('form').forEach(form => {
   const minSel = form.querySelector('select[name="minimum"]');
   const maxSel = form.querySelector('select[name="maximum"]');
   if(!minSel || !maxSel) return;
   form.addEventListener('submit', e => {
      if(minSel.value && maxSel.value && Number(minSel.value) > Number(maxSel.value)){
         e.preventDefault();
         alert('Minimum Budget Maximum Budget Se Zyada Nahi Ho Sakta.');
      }
   });
});

/* ---------- Property card ---------- */

function cardHTML(p){
   const saved = getSaved().includes(p.id);
   return `
      <div class="box">
         <div class="admin">
            <h3>${escapeHTML(p.owner.charAt(0).toUpperCase())}</h3>
            <div>
               <p>${escapeHTML(p.owner)}</p>
               <span>${formatDate(p.date)}</span>
            </div>
         </div>
         <div class="thumb">
            <p class="total-images"><i class="far fa-image"></i><span>${p.gallery.length}</span></p>
            <p class="type"><span>${titleCase(p.type)}</span><span>${titleCase(p.offer)}</span></p>
            <button type="button" class="save ${saved ? 'fas' : 'far'} fa-heart" data-id="${p.id}" aria-label="Save Property"></button>
            <a href="view_property.html?id=${p.id}"><img src="${imgSrc(p.gallery[0])}" alt="${escapeHTML(titleCase(p.title))}" loading="lazy"></a>
         </div>
         <p class="price">${formatPrice(p)}</p>
         <h3 class="name">${escapeHTML(titleCase(p.title))}</h3>
         <p class="location"><i class="fas fa-map-marker-alt"></i><span>${escapeHTML(p.area)}, ${escapeHTML(p.city)}</span></p>
         <div class="flex">
            <p><i class="fas fa-bed"></i><span>${p.bed}</span></p>
            <p><i class="fas fa-bath"></i><span>${p.bath}</span></p>
            <p><i class="fas fa-maximize"></i><span>${formatSqft(p.sqft)}</span></p>
         </div>
         <a href="view_property.html?id=${p.id}" class="btn">View Property</a>
      </div>`;
}

function renderCards(container, list, emptyMsg){
   if(!container) return;
   if(!list.length){
      container.innerHTML = '<p class="empty">' + (emptyMsg || 'No Properties Found.') + '</p>';
      return;
   }
   container.innerHTML = list.map(cardHTML).join('');
}


document.addEventListener('click', e => {
   const btn = e.target.closest('button.save');
   if(!btn) return;
   const now = toggleSaved(Number(btn.dataset.id));
   btn.classList.toggle('fas', now);
   btn.classList.toggle('far', !now);
   if(document.body.dataset.page === 'saved' && !now){
      initSaved();
   }
});

/* ---------- Filtering ---------- */

function filterProps(list, q){
   const min = q.get('minimum') ? Number(q.get('minimum')) : 0;
   const max = q.get('maximum') ? Number(q.get('maximum')) : Infinity;
   const city = q.get('location') || '';
   const offer = q.get('offer') || '';
   const type = q.get('type') || '';
   const bhk = q.get('bhk') || '';
   const status = q.get('status') || '';
   const furnished = q.get('furnished') || '';
   return list.filter(p =>
      (!city || p.city === city) &&
      (!offer || (offer === 'buy' ? (p.offer === 'sale' || p.offer === 'resale') : p.offer === offer)) &&
      (!type || p.type === type) &&
      (!bhk || p.bhk === Number(bhk)) &&
      (!status || p.status === status) &&
      (!furnished || p.furnished === furnished) &&
      p.price >= min && p.price <= max
   );
}

/* ---------- Pages ---------- */

function initHome(){
   renderCards(document.querySelector('#latest-listings'), getAllProps().slice(0, 3));
}

function initListings(){
   const list = filterProps(getAllProps(), params);
   const count = document.querySelector('#result-count');
   if(count) count.textContent = list.length + (list.length === 1 ? ' Property Found' : ' Properties Found');
   renderCards(document.querySelector('#listings-container'), list,
      'No Properties Found. <a href="listings.html">View All Listings</a>');
}


function relaxedSearch(list, q){
   let result = filterProps(list, q);
   if(result.length) return { list: result, dropped: [] };
   const labels = { furnished:'Furnished', status:'Status', bhk:'BHK', minimum:'Minimum Budget', maximum:'Maximum Budget', type:'Property Type', offer:'Offer Type', location:'City' };
   const order = ['furnished', 'status', 'bhk', 'minimum', 'maximum', 'type', 'offer', 'location'];
   const p = new URLSearchParams(q.toString());
   const dropped = [];
   for(const k of order){
      if(!p.get(k)) continue;
      p.delete(k);
      dropped.push(labels[k]);
      result = filterProps(list, p);
      if(result.length) return { list: result, dropped };
   }
   return { list: [], dropped };
}

function initSearch(){
   const res = relaxedSearch(getAllProps(), params);
   const count = document.querySelector('#result-count');
   if(count){
      count.textContent = res.dropped.length
         ? 'No Exact Match Found. Showing Similar Properties (Ignored: ' + res.dropped.join(', ') + ')'
         : res.list.length + (res.list.length === 1 ? ' Property Found' : ' Properties Found');
   }
   renderCards(document.querySelector('#search-results'), res.list,
      'No Properties Available Right Now. <a href="search.html">Clear All Filters</a>');
}

function initSaved(){
   const saved = getSaved();
   const list = getAllProps().filter(p => saved.includes(p.id));
   renderCards(document.querySelector('#saved-container'), list,
      'You Have Not Saved Any Property Yet. <a href="listings.html">Browse Listings</a>');
}

function initView(){
   const wrap = document.querySelector('#property-view');
   const p = getAllProps().find(x => x.id === Number(params.get('id')));
   if(!p){
      wrap.innerHTML = '<p class="empty">Property Not Found. <a href="listings.html">View All Listings</a></p>';
      return;
   }
   document.title = titleCase(p.title) + ' - ' + p.city;
   const yn = v => '<i class="fas ' + (v ? 'fa-check' : 'fa-times') + '"></i>';
   const row = (k, v) => '<p><i>' + k + ' :</i><span>' + v + '</span></p>';
   const half = Math.ceil(AMENITY_LIST.length / 2);
   const amen = AMENITY_LIST.map(a => '<p>' + yn(p.amenities[a]) + '<span>' + titleCase(a) + '</span></p>');
   const saved = getSaved().includes(p.id);
   const isShop = p.type === 'shop';

   wrap.innerHTML = `
      <div class="thumb">
         <div class="big-image"><img src="${imgSrc(p.gallery[0])}" alt="${escapeHTML(titleCase(p.title))}"></div>
         <div class="small-images">${p.gallery.map(g => '<img src="' + imgSrc(g) + '" alt="">').join('')}</div>
      </div>
      <h3 class="name">${escapeHTML(titleCase(p.title))}</h3>
      <p class="location"><i class="fas fa-map-marker-alt"></i><span>${escapeHTML(p.area)}, ${escapeHTML(p.city)}, Pakistan</span></p>
      <div class="info">
         <p><i class="fas fa-tag"></i><span>${formatPrice(p)}</span></p>
         <p><i class="fas fa-user"></i><span>${escapeHTML(p.owner)} (Owner)</span></p>
         <p><i class="fas fa-phone"></i><a href="tel:+92${p.phone.replace(/^0/, '').replace(/-/g, '')}">${p.phone}</a></p>
         <p><i class="fas fa-building"></i><span>${titleCase(p.type)}</span></p>
         <p><i class="fas fa-house"></i><span>${titleCase(p.offer)}</span></p>
         <p><i class="fas fa-calendar"></i><span>${formatDate(p.date)}</span></p>
      </div>
      <h3 class="title">Details</h3>
      <div class="flex">
         <div class="box">
            ${row('Rooms', isShop ? 'Commercial' : p.bhk + ' BHK')}
            ${row('Deposit Amount', p.deposit ? 'PKR ' + p.deposit.toLocaleString('en-US') : '0')}
            ${row('Status', titleCase(p.status))}
            ${row('Bedroom', p.bed)}
            ${row('Bathroom', p.bath)}
            ${row('Balcony', p.balcony)}
         </div>
         <div class="box">
            ${row('Carpet Area', formatSqft(p.sqft) + (p.size.includes('Sqft') ? '' : ' (' + p.size + ')'))}
            ${row('Age', p.age === 0 ? 'New' : p.age + (p.age === 1 ? ' Year' : ' Years'))}
            ${row('Room Floor', p.floor || 'Ground')}
            ${row('Total Floors', p.floors)}
            ${row('Furnished', titleCase(p.furnished))}
            ${row('Loan', titleCase(p.loan))}
         </div>
      </div>
      <h3 class="title">Amenities</h3>
      <div class="flex">
         <div class="box">${amen.slice(0, half).join('')}</div>
         <div class="box">${amen.slice(half).join('')}</div>
      </div>
      <h3 class="title">Description</h3>
      <p class="description">${escapeHTML(p.description)}</p>
      <button type="button" class="inline-btn" id="save-btn">${saved ? 'Saved' : 'Save Property'}</button>`;

   // gallery
   const big = wrap.querySelector('.big-image img');
   wrap.querySelectorAll('.small-images img').forEach(img => img.addEventListener('click', () => { big.src = img.getAttribute('src'); }));

   wrap.querySelector('#save-btn').addEventListener('click', function(){
      this.textContent = toggleSaved(p.id) ? 'Saved' : 'Save Property';
   });
}

function initPost(){
   const form = document.querySelector('#post-form');
   form.addEventListener('submit', e => {
      e.preventDefault();
      const f = new FormData(form);
      const type = f.get('type');
      const list = getUserProps();
      const id = Math.max(1000, ...list.map(x => x.id)) + 1;
      const isShop = type === 'shop';
      const sqft = Number(f.get('sqft'));
      const price = Number(f.get('price'));
      const offer = f.get('offer');
      const gallery = buildGallery(type, id, id);
      const amenities = {};
      AMENITY_LIST.forEach(a => amenities[a] = ['water supply', 'parking area', 'market area', 'schools', 'hospital'].includes(a));
      const d = new Date();
      const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      list.push({
         id, city:f.get('city'), area:f.get('area').trim(), type, offer, title:f.get('title').trim(),
         bhk: isShop ? 0 : Number(f.get('bhk')), bed: isShop ? 0 : Number(f.get('bhk')), bath:Number(f.get('bath')),
         sqft, size: sqft + ' Sqft', price, status:f.get('status'), furnished:f.get('furnished'), date:iso,
         floors:1, floor:0, age:0, owner:f.get('owner').trim(), phone:f.get('phone').trim(),
         balcony:0, deposit: offer === 'rent' ? price * 2 : 0, loan: offer === 'rent' ? 'not available' : 'available',
         gallery, amenities,
         description: f.get('description').trim() || ('This ' + type + ' is located in ' + f.get('area').trim() + ', ' + f.get('city') + '. Contact the owner today to arrange a visit.')
      });
      setUserProps(list);
      location.href = 'dashboard.html';
   });
}

function initDashboard(){
   const box = document.querySelector('#dashboard-container');
   const render = () => {
      const list = getUserProps();
      renderCards(box, list.slice().reverse(), 'You Have Not Posted Any Property Yet. <a href="post-property.html">Post Property</a>');
      box.querySelectorAll('.box').forEach((card, i) => {
         const id = Number(card.querySelector('button.save').dataset.id);
         const del = document.createElement('button');
         del.type = 'button'; del.className = 'delete-btn'; del.textContent = 'Delete Property';
         del.onclick = () => { if(confirm('Delete This Property?')){ setUserProps(getUserProps().filter(x => x.id !== id)); render(); } };
         card.appendChild(del);
      });
   };
   render();
}

const PAGES = { home:initHome, listings:initListings, search:initSearch, saved:initSaved, view:initView, post:initPost, dashboard:initDashboard };
const page = document.body.dataset.page;
if(PAGES[page]) PAGES[page]();

/* ---------- Contact / Login / Register forms (front-end demo) ---------- */

document.querySelectorAll('form[data-form]').forEach(form => {
   form.addEventListener('submit', e => {
      e.preventDefault();
      const kind = form.dataset.form;
      if(kind === 'contact'){
         alert('Thank You! Your Message Has Been Sent. We Will Contact You Soon.');
         form.reset();
      }else if(kind === 'register'){
         if(form.pass.value !== form.c_pass.value){ alert('Passwords Do Not Match.'); return; }
         alert('Account Created Successfully! Please Login.');
         location.href = 'login.html';
      }else if(kind === 'login'){
         alert('Login Successful!');
         location.href = 'home.html';
      }
   });
});