/* main.js
   - renders 12 product cards
   - provides Add / Remove to cart functionality (localStorage)
   - validates contact form (simple)
*/

// Sample product data (12 items)
const products = [
  {id:1, name:'Burnay Pottery', price:180, img:'assets/burnay.jpg', desc:'Handmade earthenware.'},
  {id:2, name:'Vigan Longganisa', price:220, img:'assets/longganisa.jpg', desc:'Savory local sausage.'},
  {id:3, name:'Abel Iloko Fabric', price:450, img:'assets/fabric.webp', desc:'Traditional woven fabric.'},
  {id:4, name:'Vigan Empanada', price:80, img:'assets/empanada.webp', desc:'Crispy flavorful snack.'},
  {id:5, name:'Narra Wood Souvenir', price:350, img:'assets/wood.jpg', desc:'Hand-carved wood item.'},
  {id:6, name:'Ilocos Chichacorn', price:120, img:'assets/chicharon.jpg', desc:'Crunchy corn snack.'},
  {id:7, name:'Brassware', price:300, img:'assets/Brassware.jpg', desc:'Polished brass decor.'},
  {id:8, name:'Herbal Tea Mix', price:160, img:'assets/Herbal Tea Mix.jpg', desc:'Local herbal blend.'},
  {id:9, name:'Handmade Basket', price:200, img:'assets/Handmade Basket.webp', desc:'Woven carry basket.'},
  {id:10, name:'Ilocos Salt', price:90, img:'assets/Ilocos Salt.jpg', desc:'Artisanal sea salt.'},
  {id:11, name:'Souvenir Keychain', price:50, img:'assets/Souvenir Keychain.jpg', desc:'Keepsake keychain.'},
  {id:12, name:'Local Coffee', price:210, img:'assets/Local Coffee.jpg', desc:'Roasted local beans.'}
];

const STORAGE_KEY = 'exam_cart_v1';
let cart = [];

// Utilities
function qs(sel){ return document.querySelector(sel) }
function qsa(sel){ return Array.from(document.querySelectorAll(sel)) }

// Render products into #products-grid
function renderProducts(){
  const grid = qs('#products-grid');
  if(!grid) return;
  grid.innerHTML = products.map(p => `
    <div class="product-card" data-id="${p.id}">
      <img src="${p.img}" alt="${p.name}" />
      <div class="product-info">
        <h4>${p.name}</h4>
        <p style="color:#666;font-size:0.95rem;margin:0.35rem 0">${p.desc}</p>
        <p style="font-weight:600">₱ ${p.price}</p>
      </div>
      <div class="product-actions">
        <button class="btn btn-add" data-id="${p.id}">Add to Cart</button>
        <button class="btn btn-remove" data-id="${p.id}" style="display:none">Remove</button>
      </div>
    </div>
  `).join('');
  refreshButtons();
}

// Load cart from localStorage
function loadCart(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    cart = raw ? JSON.parse(raw) : [];
  }catch(e){ cart = [] }
  updateCartCount();
}

// Save cart
function saveCart(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  updateCartCount();
}

// Update cart count UI
function updateCartCount(){
  const el = qs('#cart-count');
  if(el) el.textContent = cart.length;
  refreshButtons();
}

// Toggle button visibility based on cart state
function refreshButtons(){
  qsa('.product-card').forEach(card => {
    const id = Number(card.dataset.id);
    const inCart = cart.includes(id);
    const addBtn = card.querySelector('.btn-add');
    const removeBtn = card.querySelector('.btn-remove');
    if(inCart){
      addBtn.style.display = 'none';
      removeBtn.style.display = 'inline-block';
    } else {
      addBtn.style.display = 'inline-block';
      removeBtn.style.display = 'none';
    }
  });
}

// Add item
function addToCart(id){
  id = Number(id);
  if(!cart.includes(id)){
    cart.push(id);
    saveCart();
  }
}

// Remove item
function removeFromCart(id){
  id = Number(id);
  cart = cart.filter(x => x !== id);
  saveCart();
}

// Event listeners (delegation for add/remove buttons)
function attachProductListeners(){
  const grid = qs('#products-grid');
  if(!grid) return;
  grid.addEventListener('click', (e) => {
    const add = e.target.closest('.btn-add');
    const rem = e.target.closest('.btn-remove');
    if(add){
      const id = add.dataset.id;
      addToCart(id);
      refreshButtons();
    } else if(rem){
      const id = rem.dataset.id;
      removeFromCart(id);
      refreshButtons();
    }
  });
}

// Contact form handling
function attachContactForm(){
  const form = qs('#contactForm');
  if(!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simple validation
    const name = qs('#name').value.trim();
    const title = qs('#title').value.trim();
    const message = qs('#message').value.trim();
    if(!name || !title || !message){
      alert('Please fill all fields.');
      return;
    }
    // In real app you would post to a server. For this exam, show success and reset.
    alert('Thanks for your message — it has been recorded (demo).');
    form.reset();
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // put current year in footer
  const y = new Date().getFullYear();
  if(qs('#year')) qs('#year').textContent = y;
  if(qs('#year2')) qs('#year2').textContent = y;

  renderProducts();
  loadCart();
  attachProductListeners();
  attachContactForm();

  // cart button example: just shows alert with cart items for demo
  const cartBtn = qs('#cartBtn');
  if(cartBtn) cartBtn.addEventListener('click', () => {
    if(cart.length === 0) return alert('Cart is empty.');
    const items = cart.map(id => {
      const p = products.find(x => x.id === id);
      return `${p.name} — ₱${p.price}`;
    }).join('\n');
    alert('Cart:\n' + items);
  });
});
