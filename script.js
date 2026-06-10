// ===== Real snack catalog =====
const SNACKS = [
  { id: 1,  name: "Takis Fuego",          brand: "Barcel",   price: 3.49, cat: "chips",     emoji: "🌶️", desc: "Rolled corn tortilla chips, intense chili & lime.", origin: "🇲🇽 Mexico" },
  { id: 2,  name: "Flamin' Hot Cheetos", brand: "Frito-Lay",   price: 2.99, cat: "chips",     emoji: "🔥", desc: "The iconic spicy crunchy cheese snack.", origin: "🇺🇸 USA" },
  { id: 3,  name: "Doritos Nacho Cheese",        brand: "Frito-Lay",      price: 3.29, cat: "chips", emoji: "🧀", desc: "Bold nacho cheese tortilla chips.", origin: "🇺🇸 USA" },
  { id: 4,  name: "Pringles Sour Cream & Onion", brand: "Kellogg's",      price: 2.79, cat: "chips", emoji: "🥔", desc: "Once you pop, you can't stop.", origin: "🇺🇸 USA" },
  { id: 5,  name: "Lay's Salt & Vinegar",        brand: "Frito-Lay",  price: 2.49, cat: "chips",     emoji: "🥔", desc: "Tangy vinegar kick on a classic chip.", origin: "🇺🇸 USA" },
  { id: 6,  name: "Calbee Shrimp Chips",         brand: "Calbee",  price: 3.99, cat: "chips", emoji: "🦐", desc: "Light, airy baked shrimp-flavored crisps.", origin: "🇯🇵 Japan" },
  { id: 7,  name: "KitKat Matcha Green Tea",     brand: "Nestlé Japan",   price: 5.99, cat: "chocolate", emoji: "🍵", desc: "Japan-exclusive matcha white chocolate wafers.", origin: "🇯🇵 Japan" },
  { id: 8,  name: "Reese's Peanut Butter Cups",  brand: "Hershey's",      price: 1.99, cat: "chocolate", emoji: "🥜", desc: "Milk chocolate cups filled with peanut butter.", origin: "🇺🇸 USA" },
  { id: 9,  name: "Kinder Bueno",         brand: "Ferrero",        price: 2.49, cat: "chocolate", emoji: "🍫", desc: "Crispy wafer with hazelnut cream filling.", origin: "🇮🇹 Italy" },
  { id: 10, name: "Toblerone Milk Chocolate", brand: "Mondelez",       price: 4.49, cat: "chocolate", emoji: "🏔️", desc: "Swiss chocolate with honey & almond nougat.", origin: "🇨🇭 Switzerland" },
  { id: 11, name: "Milka Oreo Bar",         brand: "Mondelez",       price: 3.29, cat: "chocolate", emoji: "🍫", desc: "Alpine milk chocolate meets Oreo crunch.", origin: "🇩🇪 Germany" },
  { id: 12, name: "Haribo Goldbears",      brand: "Haribo",       price: 2.29, cat: "candy",   emoji: "🐻", desc: "The original gummy bears since 1922.", origin: "🇩🇪 Germany" },
  { id: 13, name: "Sour Patch Kids",             brand: "Mondelez",       price: 2.49, cat: "candy",     emoji: "😝", desc: "Sour then sweet chewy candy kids.", origin: "🇺🇸 USA" },
  { id: 14, name: "Hi-Chew Strawberry",       brand: "Morinaga",       price: 2.99, cat: "candy", emoji: "🍓", desc: "Intensely fruity, chewy Japanese candy.", origin: "🇯🇵 Japan" },
  { id: 15, name: "Skittles Original",      brand: "Mars",           price: 1.99, cat: "candy",     emoji: "🌈", desc: "Taste the rainbow.", origin: "🇺🇸 USA" },
  { id: 16, name: "Pocky Chocolate",     brand: "Glico",          price: 2.79, cat: "asian",     emoji: "🥢", desc: "Biscuit sticks dipped in chocolate.", origin: "🇯🇵 Japan" },
  { id: 17, name: "Pocky Strawberry",            brand: "Glico",      price: 2.79, cat: "asian",     emoji: "🍓", desc: "Biscuit sticks dipped in strawberry cream.", origin: "🇯🇵 Japan" },
  { id: 18, name: "Hello Panda Chocolate",       brand: "Meiji",          price: 2.49, cat: "asian",     emoji: "🐼", desc: "Bite-size biscuits with chocolate filling.", origin: "🇯🇵 Japan" },
  { id: 19, name: "Shin Ramyun Cup", brand: "Nongshim",       price: 1.89, cat: "asian",     emoji: "🍜", desc: "Spicy Korean instant noodle cup classic.", origin: "🇰🇷 South Korea" },
  { id: 20, name: "Yan Yan Chocolate Dip",    brand: "Meiji",          price: 2.29, cat: "asian",     emoji: "🍡", desc: "Biscuit sticks with chocolate dipping cream.", origin: "🇯🇵 Japan" },
  { id: 21, name: "Oreo Original",               brand: "Mondelez",    price: 3.49, cat: "cookies",   emoji: "🍪", desc: "Milk's favorite cookie.", origin: "🇺🇸 USA" },
  { id: 22, name: "Chips Ahoy!",  brand: "Mondelez",    price: 3.29, cat: "cookies",   emoji: "🍪", desc: "Classic crunchy chocolate chip cookies.", origin: "🇺🇸 USA" },
  { id: 23, name: "Lotus Biscoff",       brand: "Lotus Bakeries", price: 2.99, cat: "cookies",   emoji: "☕", desc: "Caramelized Belgian biscuits, coffee's best friend.", origin: "🇧🇪 Belgium" },
  { id: 24, name: "Tim Tam Original",            brand: "Arnott's",       price: 4.99, cat: "cookies",   emoji: "🇦🇺", desc: "Chocolate biscuits made for the 'Tim Tam Slam'.", origin: "🇦🇺 Australia" },
];

// ===== State =====
let cart = JSON.parse(localStorage.getItem("snackCart") || "{}");
let activeCat = "all";
let searchTerm = "";

// ===== Elements =====
const grid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const closeCart = document.getElementById("closeCart");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const searchInput = document.getElementById("searchInput");
const toast = document.getElementById("toast");

// ===== Render products =====
function renderProducts() {
  const filtered = SNACKS.filter(s => {
    const matchesCat = activeCat === "all" || s.cat === activeCat;
    const q = searchTerm.toLowerCase();
    const matchesSearch = !q || s.name.toLowerCase().includes(q) || s.brand.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  emptyState.hidden = filtered.length > 0;
  grid.innerHTML = filtered.map(s => `
    <article class="card">
      <div class="card-img">
     <img src="images/${s.id}.jpg" alt="${s.name}" loading="lazy">
        <span class="card-emoji-fallback">${s.emoji}</span>
      </div>
      <div class="card-body">
        <span class="card-origin">${s.origin}</span>
        <h3>${s.name}</h3>
    <p class="card-brand">${s.brand}</p>
  <p class="card-desc">${s.desc}</p>
        <div class="card-footer">
        <span class="price">$${s.price.toFixed(2)}</span>
     <button class="add-btn" data-id="${s.id}">Add +</button>
        </div>
      </div>
    </article>
  `).join("");
}

// If a product photo is missing or fails to load, show the emoji instead
grid.addEventListener("error", e => {
  if (e.target.tagName === "IMG") {
 e.target.parentElement.classList.add("img-missing");
  }
}, true);

// ===== Cart logic =====
function saveCart() { localStorage.setItem("snackCart", JSON.stringify(cart)); }

function cartCount() { return Object.values(cart).reduce((a, b) => a + b, 0); }

function cartTotal() {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
  const snack = SNACKS.find(s => s.id === Number(id));
    return sum + (snack ? snack.price * qty : 0);
  }, 0);
}

function renderCart() {
  cartCountEl.textContent = cartCount();
  cartTotalEl.textContent = `$${cartTotal().toFixed(2)}`;

  const entries = Object.entries(cart).filter(([, qty]) => qty > 0);
  if (entries.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Your cart is empty. Go grab some snacks!</p>`;
    return;
  }

  cartItemsEl.innerHTML = entries.map(([id, qty]) => {
    const s = SNACKS.find(x => x.id === Number(id));
    return `
      <div class="cart-item">
        <span class="ci-emoji">${s.emoji}</span>
     <div class="ci-info">
          <strong>${s.name}</strong>
          <span>$${s.price.toFixed(2)} each</span>
        </div>
        <div class="ci-qty">
      <button class="qty-btn" data-id="${s.id}" data-delta="-1">−</button>
    <span>${qty}</span>
 <button class="qty-btn" data-id="${s.id}" data-delta="1">+</button>
        </div>
      </div>`;
  }).join("");
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
const snack = SNACKS.find(s => s.id === id);
  showToast(`${snack.emoji} ${snack.name} added to cart!`);
}

function changeQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  renderCart();
}

// ===== Toast =====
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
}

// ===== Events =====
grid.addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (btn) addToCart(Number(btn.dataset.id));
});

cartItemsEl.addEventListener("click", e => {
  const btn = e.target.closest(".qty-btn");
  if (btn) changeQty(Number(btn.dataset.id), Number(btn.dataset.delta));
});

document.getElementById("filters").addEventListener("click", e => {
  const chip = e.target.closest(".filter-chip");
  if (!chip) return;
  document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  activeCat = chip.dataset.cat;
  renderProducts();
});

searchInput.addEventListener("input", e => {
  searchTerm = e.target.value;
  renderProducts();
});

function openCart() { cartDrawer.classList.add("open"); overlay.classList.add("show"); }
function hideCart() { cartDrawer.classList.remove("open"); overlay.classList.remove("show"); }

cartBtn.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
overlay.addEventListener("click", hideCart);

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cartCount() === 0) { showToast("Your cart is empty! 🫤"); return; }
  showToast(`🎉 Order placed! ${cartCount()} snacks — $${cartTotal().toFixed(2)}`);
  cart = {};
  saveCart();
  renderCart();
  setTimeout(hideCart, 800);
});

// ===== Init =====
renderProducts();
renderCart();
