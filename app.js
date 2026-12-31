const WHATSAPP = '923135781613';

const products = [
  {id:'zee-max-dumbbells',name:'Zee Max Dumbbells',category:'Dumbbells',price:390,original:450,description:'Dumbbells for strength and resistance training.',image:'public/images/products/zee-max-dumbbells.webp',imageAlt:'Pair of black hexagonal dumbbells',illustrative:true},
  {id:'solid-rod',name:'Solid Rod',category:'Strength Equipment',price:880,original:1000,description:'A strength training rod for structured workout routines.',image:'public/images/products/solid-rod.webp',imageAlt:'Loaded barbell standing in a fitness gym',illustrative:true},
  {id:'yoga-balls',name:'Yoga Balls',category:'Yoga & Fitness Balls',price:null,description:'Premium quality yoga balls in 65 and 75 sizes. Anti-burst design with pump included.',image:'public/images/products/yoga-balls.webp',imageAlt:'Blue exercise stability ball with a seated exerciser',illustrative:true,sizes:['65','75'],info:['65 size','75 size','Pump included','Anti-burst design','Premium quality']},
  {id:'kettlebells',name:'Kettlebells',category:'Kettlebells',price:null,description:'Kettlebells for strength, conditioning and functional training.',image:'public/images/products/kettlebells.webp',imageAlt:'Collection of rounded kettlebells with handles',illustrative:true},
  {id:'home-gym-setups',name:'Home Gym Setups',category:'Home Gym Setups',price:null,description:'Equipment setups for building a practical home training space.',image:'public/images/products/home-gym-setups.webp',imageAlt:'Complete home gym setup with bench, weight rack and plates',illustrative:true},
  {id:'rubber-coated-weight-plates',name:'Rubber Coated Weight Plates',category:'Weight Plates',price:null,description:'Weight plates for strength training and plate-based exercises.',image:'public/images/products/weight-plates.webp',imageAlt:'Round black rubber-coated weight plates stacked for strength training',illustrative:true},
  {id:'bench-press',name:'Bench Press',category:'Strength Equipment',price:null,description:'Bench equipment for strength training routines.',image:'public/images/products/bench-press.webp',imageAlt:'Weightlifting bench press setup with barbell',illustrative:true}
];

const categories = [
  {name:'Dumbbells',description:'Classic free-weight training.',image:'https://images.unsplash.com/photo-1586401100295-7a8096fd231a?auto=format&fit=crop&w=900&q=82'},
  {name:'Weight Plates',description:'Build strength plate by plate.',image:'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=900&q=82'},
  {name:'Kettlebells',description:'Strength and functional control.',image:'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=900&q=82'},
  {name:'Yoga & Fitness Balls',description:'Mobility, balance and recovery.',image:'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=900&q=82'},
  {name:'Strength Equipment',description:'Focused equipment for progression.',image:'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=82'},
  {name:'Home Gym Setups',description:'Complete your own training space.',image:'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=900&q=82'}
];

let activeCategory = 'All';
let cart = JSON.parse(localStorage.getItem('kfa-cart') || '[]');

const money = value => `PKR ${Number(value).toLocaleString('en-PK')}`;
const waUrl = message => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

function productCard(product) {
  const price = product.price == null ? 'Contact for Price' : `<strong>${money(product.price)}</strong>${product.original ? `<span class="old">${money(product.original)}</span>` : ''}`;
  const media = product.image ? `<img src="${product.image}" alt="${product.imageAlt || product.name}" width="600" height="500" loading="lazy">` : `<div class="product-placeholder"><span>Fitness<br>Equipment</span></div>`;
  return `<article class="product-card reveal"><div class="product-image">${media}${product.illustrative ? '<span class="image-note">Illustrative photo</span>' : ''}</div><div class="product-info"><h3>${product.name}</h3><div class="price">${price}</div><div class="card-actions"><button class="details-button" type="button" data-details="${product.id}">View details</button><a class="whatsapp-card" href="${waUrl(`Hello, I am interested in ${product.name}.${product.price != null ? ` The displayed price is ${money(product.price)}.` : ''}`)}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp enquiry for ${product.name}">WhatsApp</a><button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to cart">Add</button></div></div></article>`;
}

function renderCategories() {
  document.getElementById('categoryGrid').innerHTML = categories.map(category => `<article class="category-card reveal"><img src="${category.image}" alt="" loading="lazy"><div class="category-card-content"><h3>${category.name}</h3><p>${category.description}</p><button type="button" data-category-link="${category.name}">View products <span>→</span></button></div></article>`).join('');
  const filterRow = document.getElementById('filterRow');
  filterRow.innerHTML = `<button class="filter ${activeCategory === 'All' ? 'active' : ''}" data-category="All">All</button>` + categories.map(category => `<button class="filter ${activeCategory === category.name ? 'active' : ''}" data-category="${category.name}">${category.name}</button>`).join('');
}

function renderProducts() {
  const query = document.getElementById('productSearch').value.trim().toLowerCase();
  const filtered = products.filter(product => (activeCategory === 'All' || product.category === activeCategory) && product.name.toLowerCase().includes(query));
  document.getElementById('productCount').textContent = `${filtered.length} ${filtered.length === 1 ? 'product' : 'products'}`;
  document.getElementById('productGrid').innerHTML = filtered.length ? filtered.map(productCard).join('') : `<div class="empty-state"><div><h3>No equipment found</h3><p>Try another name or clear the filters.</p><button class="button button-outline" type="button" id="emptyClear">Clear filters</button></div></div>`;
  observeReveals();
}

function setCategory(category, scrollToShop = false) {
  activeCategory = category;
  renderCategories();
  renderProducts();
  if (scrollToShop) document.getElementById('shop').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start'});
}

function openProduct(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  const media = product.image ? `<img src="${product.image}" alt="${product.imageAlt || product.name}" width="600" height="520">` : `<div class="product-placeholder"><span>Fitness<br>Equipment</span></div>`;
  const options = product.info ? `<div class="dialog-options">${product.info.map(info => `<span>${info}</span>`).join('')}</div>` : '';
  const related = products.filter(item => item.category === product.category && item.id !== product.id).concat(products.filter(item => item.category !== product.category && item.id !== product.id)).slice(0,3);
  document.getElementById('dialogContent').innerHTML = `<div class="dialog-grid"><div class="dialog-image">${media}</div><div class="dialog-details"><div class="section-kicker">${product.category}</div><h2>${product.name}</h2><p>${product.description}</p>${options}<div class="dialog-price">${product.price == null ? 'Contact for Price' : money(product.price)}</div><div class="dialog-qty"><span>Quantity</span><div class="qty"><button type="button" data-detail-qty="-1">−</button><span id="detailQty">1</span><button type="button" data-detail-qty="1">+</button></div></div><div class="dialog-actions"><button class="button button-primary" type="button" data-detail-add="${product.id}">Add to cart</button><a class="button button-outline" href="${waUrl(`Hello, I am interested in ${product.name}.${product.price != null ? ` The displayed price is ${money(product.price)}.` : ' Please confirm the price.'}`)}" target="_blank" rel="noopener">WhatsApp enquiry</a></div></div></div><div class="related"><h3>Related equipment</h3><div class="related-row">${related.map(item => `<button class="related-card" type="button" data-details="${item.id}"><strong>${item.name}</strong><span>${item.category}</span></button>`).join('')}</div></div>`;
  document.getElementById('productDialog').showModal();
}

function saveCart() {
  localStorage.setItem('kfa-cart', JSON.stringify(cart));
  renderCart();
}

function addToCart(id, quantity = 1) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += quantity; else cart.push({id,quantity});
  saveCart();
  const count = document.getElementById('cartCount');
  count.animate([{transform:'scale(1)'},{transform:'scale(1.45)'},{transform:'scale(1)'}],{duration:360});
}

function renderCart() {
  const count = cart.reduce((sum,item) => sum + item.quantity,0);
  document.getElementById('cartCount').textContent = count;
  const itemsRoot = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (!cart.length) {
    itemsRoot.innerHTML = '<div class="cart-empty"><h3>Your bag is empty</h3><p>Add equipment to prepare a WhatsApp enquiry.</p></div>';
    footer.innerHTML = '';
    return;
  }
  itemsRoot.innerHTML = cart.map(entry => {
    const product = products.find(item => item.id === entry.id);
    const thumb = product.image ? `<img src="${product.image}" alt="" width="72" height="72">` : '<span>Equipment</span>';
    return `<div class="cart-item"><div class="cart-thumb">${thumb}</div><div><h3>${product.name}</h3><p>${product.price == null ? 'Contact for Price' : money(product.price)}</p><div class="qty"><button type="button" data-cart-minus="${product.id}">−</button><span>${entry.quantity}</span><button type="button" data-cart-plus="${product.id}">+</button></div></div><button class="remove" type="button" data-cart-remove="${product.id}" aria-label="Remove ${product.name}">×</button></div>`;
  }).join('');

  const knownOnly = cart.every(entry => products.find(item => item.id === entry.id).price != null);
  const subtotal = knownOnly ? cart.reduce((sum,entry) => sum + products.find(item => item.id === entry.id).price * entry.quantity,0) : null;
  footer.innerHTML = `${subtotal != null ? `<div class="cart-total"><span>Estimated subtotal</span><strong>${money(subtotal)}</strong></div>` : ''}<button class="button button-primary" type="button" id="orderCart">Order via WhatsApp</button><button class="clear-cart" type="button" id="clearCart">Clear cart</button>`;
}

function cartWhatsAppMessage() {
  const lines = [`Hello Khabib's Fitness Arena, I would like to order the following:`];
  cart.forEach(entry => {
    const product = products.find(item => item.id === entry.id);
    lines.push(`- ${product.name} × ${entry.quantity}${product.price != null ? ` (${money(product.price)} each)` : ' — Price confirmation required'}`);
  });
  const knownOnly = cart.every(entry => products.find(item => item.id === entry.id).price != null);
  if (knownOnly) {
    const subtotal = cart.reduce((sum,entry) => {const product = products.find(item => item.id === entry.id);return sum + product.price * entry.quantity},0);
    lines.push(`Estimated subtotal: ${money(subtotal)}`);
  } else {
    lines.push('Please confirm the prices for items marked for price confirmation.');
  }
  return lines.join('\n');
}

function observeReveals() {
  const elements = document.querySelectorAll('.reveal:not(.visible)');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {elements.forEach(element => element.classList.add('visible'));return}
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {if(entry.isIntersecting){const siblings=[...entry.target.parentElement.children];const index=siblings.indexOf(entry.target);entry.target.style.transitionDelay=`${Math.min(index,5)*55}ms`;entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
  elements.forEach(element => observer.observe(element));
}

const header = document.getElementById('siteHeader');
const heroVisual = document.querySelector('.hero-visual');
window.addEventListener('scroll',() => {
  header.classList.toggle('scrolled',window.scrollY > 30);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && window.innerWidth > 768 && window.scrollY < 900) {
    heroVisual.style.transform=`translate3d(0,${window.scrollY * 0.035}px,0)`;
  }
},{passive:true});

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle.addEventListener('click',() => {const open = mobileMenu.classList.toggle('open');menuToggle.setAttribute('aria-expanded',open);});
mobileMenu.addEventListener('click',event => {if(event.target.tagName === 'A'){mobileMenu.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',event => {if(event.key === 'Escape'){mobileMenu.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}});

const drawer = document.getElementById('cartDrawer');
const backdrop = document.getElementById('drawerBackdrop');
function openCart(){drawer.classList.add('open');backdrop.classList.add('open');drawer.setAttribute('aria-hidden','false');document.body.classList.add('drawer-open')}
function closeCart(){drawer.classList.remove('open');backdrop.classList.remove('open');drawer.setAttribute('aria-hidden','true');document.body.classList.remove('drawer-open')}
document.querySelector('.cart-toggle').addEventListener('click',openCart);
document.getElementById('closeCart').addEventListener('click',closeCart);backdrop.addEventListener('click',closeCart);
document.querySelector('.search-toggle').addEventListener('click',() => {document.getElementById('productSearch').scrollIntoView({behavior:'smooth'});setTimeout(() => document.getElementById('productSearch').focus(),500)});

document.getElementById('productSearch').addEventListener('input',renderProducts);
document.getElementById('clearFilters').addEventListener('click',() => {activeCategory='All';document.getElementById('productSearch').value='';renderCategories();renderProducts()});

document.addEventListener('click',event => {
  const categoryButton = event.target.closest('[data-category-link],[data-category]');
  if(categoryButton){setCategory(categoryButton.dataset.categoryLink || categoryButton.dataset.category, Boolean(categoryButton.dataset.categoryLink));return}
  const addButton = event.target.closest('[data-add]');
  if(addButton){addToCart(addButton.dataset.add);return}
  const detailsButton = event.target.closest('[data-details]');
  if(detailsButton){openProduct(detailsButton.dataset.details);return}
  const detailAdd = event.target.closest('[data-detail-add]');
  if(detailAdd){addToCart(detailAdd.dataset.detailAdd,Number(document.getElementById('detailQty').textContent));return}
  const detailQty = event.target.closest('[data-detail-qty]');
  if(detailQty){const qty=document.getElementById('detailQty');qty.textContent=Math.max(1,Number(qty.textContent)+Number(detailQty.dataset.detailQty));return}
  const plus = event.target.closest('[data-cart-plus]');
  if(plus){const item=cart.find(entry=>entry.id===plus.dataset.cartPlus);item.quantity++;saveCart();return}
  const minus = event.target.closest('[data-cart-minus]');
  if(minus){const item=cart.find(entry=>entry.id===minus.dataset.cartMinus);item.quantity--;if(item.quantity<1)cart=cart.filter(entry=>entry.id!==item.id);saveCart();return}
  const remove = event.target.closest('[data-cart-remove]');
  if(remove){cart=cart.filter(entry=>entry.id!==remove.dataset.cartRemove);saveCart();return}
  if(event.target.closest('#clearCart')){cart=[];saveCart();return}
  if(event.target.closest('#orderCart') && cart.length){window.open(waUrl(cartWhatsAppMessage()),'_blank','noopener');return}
  if(event.target.closest('#emptyClear')){activeCategory='All';document.getElementById('productSearch').value='';renderCategories();renderProducts();}
});

document.getElementById('dialogClose').addEventListener('click',() => document.getElementById('productDialog').close());
document.getElementById('productDialog').addEventListener('click',event => {if(event.target===event.currentTarget)event.currentTarget.close()});

document.getElementById('enquiryForm').addEventListener('submit',event => {
  event.preventDefault();
  const form = event.currentTarget;
  const submitButton = form.querySelector('.whatsapp-form-button');
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const message = form.message.value.trim();
  const feedback = document.getElementById('formFeedback');

  form.querySelectorAll('input, textarea').forEach(field => field.removeAttribute('aria-invalid'));
  if(!name || !phone || !message){
    feedback.textContent='Please complete all required fields before continuing.';
    feedback.className='form-feedback form-error';
    form.querySelectorAll('[required]').forEach(field => {if(!field.value.trim()) field.setAttribute('aria-invalid','true')});
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }

  const text = `Hello Khabib's Fitness Arena,\nMy name is ${name}.\nPhone: ${phone}\nI am interested in: ${message}`;
  submitButton.disabled = true;
  submitButton.innerHTML='<span class="whatsapp-form-icon" aria-hidden="true">WA</span><span>Opening WhatsApp...</span>';
  window.open(waUrl(text),'_blank','noopener,noreferrer');
  feedback.textContent='Your WhatsApp enquiry is ready in a new tab.';
  feedback.className='form-feedback form-success';
  window.setTimeout(() => {
    submitButton.disabled = false;
    submitButton.innerHTML='<span class="whatsapp-form-icon" aria-hidden="true">WA</span><span>Send via WhatsApp</span>';
  },900);
});

const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = [...document.querySelectorAll('main section[id]')];
const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href') === `#${entry.target.id}`))}}),{rootMargin:'-35% 0px -55%',threshold:0});
sections.forEach(section=>navObserver.observe(section));

renderCategories();renderProducts();renderCart();observeReveals();
