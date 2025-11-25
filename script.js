// module-style script for Roman Rentals
const listingsUrl = 'listings.json'; // change path if needed

// DOM refs
const grid = document.getElementById('listingsGrid');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');
const yearSpan = document.getElementById('year');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const bedroomsSel = document.getElementById('bedrooms');
const noResults = document.getElementById('noResults');

yearSpan.textContent = new Date().getFullYear();

// fetch listings
let listings = [];
async function loadListings(){
  try{
    const res = await fetch(listingsUrl);
    listings = await res.json();
    renderListings(listings);
  }catch(e){
    grid.innerHTML = '<p class="muted">Could not load listings.</p>';
    console.error(e);
  }
}

function renderListings(items){
  grid.innerHTML = '';
  if(!items.length){
    noResults.hidden = false;
    return;
  } else { noResults.hidden = true; }

  items.forEach(item=>{
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${item.photo || 'images/placeholder.jpg'}" alt="${escapeHtml(item.title)}">
      <div class="card-body">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div class="price">$${item.price}/mo</div>
            <div class="muted">${escapeHtml(item.address)}</div>
          </div>
          <div class="meta">${item.beds}bd • ${item.baths}ba</div>
        </div>
        <p class="muted" style="margin:8px 0 0">${truncate(item.summary, 110)}</p>
        <div style="margin-top:12px;display:flex;gap:8px;align-items:center">
          <button class="btn detail-btn" data-id="${item.id}">View</button>
          <a class="muted" href="mailto:leasing@roman-rentals.example?subject=Inquiry about listing ${item.id}">Email</a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // attach view handlers
  grid.querySelectorAll('.detail-btn').forEach(btn=>{
    btn.addEventListener('click', ()=> openModal(btn.dataset.id));
  });
}

function openModal(id){
  const item = listings.find(x=>String(x.id) === String(id));
  if(!item) return;
  modalContent.innerHTML = `
    <h3>${escapeHtml(item.title)} — <span class="price">$${item.price}/mo</span></h3>
    <p class="muted">${escapeHtml(item.address)} • ${item.beds} bd • ${item.baths} ba • ${item.sqft || ''} sqft</p>
    <img src="${item.photo || 'images/placeholder.jpg'}" alt="${escapeHtml(item.title)}" style="width:100%;max-height:360px;object-fit:cover;border-radius:8px;margin:12px 0">
    <p>${escapeHtml(item.description)}</p>
    <p><strong>Lease:</strong> ${escapeHtml(item.lease || 'Contact for details')}</p>
    <p><strong>Deposit:</strong> ${item.deposit ? ('$'+item.deposit) : 'Contact for details'}</p>
    <p><strong>Pets:</strong> ${escapeHtml(item.pets || 'Contact for details')}</p>
    <p><a class="btn" href="#contact">Apply / Contact</a></p>
  `;
  modal.setAttribute('aria-hidden','false');
}

modalClose.addEventListener('click', ()=> modal.setAttribute('aria-hidden','true'));
modal.addEventListener('click', (e)=> { if(e.target === modal) modal.setAttribute('aria-hidden','true'); });

// search
searchForm.addEventListener('submit', e=>{
  e.preventDefault();
  const q = searchInput.value.trim().toLowerCase();
  const beds = bedroomsSel.value;
  const filtered = listings.filter(l=>{
    const matchesQ = !q || (l.title + ' ' + l.address + ' ' + l.summary).toLowerCase().includes(q);
    const matchesBeds = !beds || Number(l.beds) >= Number(beds);
    return matchesQ && matchesBeds;
  });
  renderListings(filtered);
});

// Helpers
function truncate(s,n){ return s && s.length>n ? s.slice(0,n-1)+'…' : s || ''; }
function escapeHtml(unsafe){
  return String(unsafe || '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#039;"}[m]));
}

// load now
loadListings();