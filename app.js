// Products with Images
const products = [
  { id: 1, name: "Apple iPhone 14", category: "Electronics", price: 95000, image: "https://www.applegadgetsbd.com/_next/image?url=https%3A%2F%2Fadminapi.applegadgetsbd.com%2Fstorage%2Fmedia%2Flarge%2FiPhone-14-Purple-6116.jpg&w=3840&q=100"},
  { id: 2, name: "Samsung Galaxy S23", category: "Electronics", price: 85000, image:"https://www.applegadgetsbd.com/_next/image?url=https%3A%2F%2Fadminapi.applegadgetsbd.com%2Fstorage%2Fmedia%2Flarge%2FPurple-4034.jpg&w=3840&q=100"},
  { id: 3, name: "Sony WH-1000XM5 Headphones", category: "Electronics", price: 35000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzMA0BK51jrKA3wqOKj-bbsVKHdggb7Lmt2A&s" },
  { id: 4, name: "Logitech Mechanical Keyboard", category: "Accessories", price: 6000, image: "https://m.media-amazon.com/images/I/61sKc7fW76L._AC_SL1500_.jpg" },
  { id: 5, name: "Nike Air Max 270", category: "Footwear", price: 12000, image: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/bb96e30b-fde8-4444-aefc-1e933769db22/W+NIKE+AIR+MAX+270.png" },
  { id: 6, name: "Adidas Running Shoes", category: "Footwear", price: 10000, image: "https://storage.apex4u.com/2e7d14c0-f389-45b1-92f8-bb9a8ede7579.jpg" },
  { id: 7, name: "Plain White T-Shirt", category: "Clothing", price: 1200, image: "https://www.craftclothing.ph/cdn/shop/files/standard-plain-round-neck-shirt-white_3f96896d-60d3-4b52-b0d2-dfc42cf1462b_large.png?v=1750322576" },
  { id: 8, name: "Blue Denim Jeans", category: "Clothing", price: 2500, image: "https://wrogn.com/cdn/shop/files/1_6b8140c5-6f1f-4483-9452-2c5fa2f45e09.jpg?v=1749210688" }
];

// State
let cart = [];
let wishlist = [];
let balance = 1000;
let bannerIndex = 0;

// DOM Elements
const balanceEl = document.getElementById('balance');
const balanceWarn = document.getElementById('balanceWarn');
const cartList = document.getElementById('cartList');
const cartEmpty = document.getElementById('cartEmpty');
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const bannerImgs = document.querySelectorAll('.hero .banner img');
const wishListEl = document.getElementById('wishList');
const wishEmpty = document.getElementById('wishEmpty');

// Initialize
function init() {
  renderBalance();
  populateCategories();
  renderProducts(products);
  updateCart();
  renderWishlist();
  setupBanner();
}

// Balance Functions
function renderBalance() { balanceEl.textContent = balance; }

document.getElementById('addMoney').addEventListener('click', () => { balance += 1000; renderBalance(); });
document.getElementById('resetBalance').addEventListener('click', () => { balance = 1000; renderBalance(); });

// Products
function renderProducts(list) {
  productGrid.innerHTML = '';
  if(list.length === 0) { productGrid.innerHTML = '<p>No products found.</p>'; return; }
  list.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product-card';
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}" class="product-img">
      <h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p>Price: ৳${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
      <button onclick="addToWishlist(${p.id})">❤️ Wishlist</button>
    `;
    productGrid.appendChild(div);
  });
}

function populateCategories() {
  const cats = [...new Set(products.map(p => p.category))];
  cats.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });
}

searchInput.addEventListener('input', filterProducts);
categorySelect.addEventListener('change', filterProducts);

function filterProducts() {
  const search = searchInput.value.toLowerCase();
  const category = categorySelect.value;
  const filtered = products.filter(p => p.name.toLowerCase().includes(search) && (category === '' || p.category === category));
  renderProducts(filtered);
}

// Cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if(product.price > balance) {
    balanceWarn.classList.remove('hidden');
    setTimeout(() => balanceWarn.classList.add('hidden'), 2000);
    return;
  }
  balance -= product.price;
  cart.push(product);
  renderBalance();
  updateCart();
}

function updateCart() {
  cartList.innerHTML = '';
  if(cart.length === 0){ cartEmpty.style.display='block'; return; } else { cartEmpty.style.display='none'; }
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ৳${item.price}`;
    cartList.appendChild(li);
  });
}

// Wishlist
function addToWishlist(id) {
  const product = products.find(p => p.id === id);
  if(!wishlist.includes(product)) wishlist.push(product);
  renderWishlist();
}

function renderWishlist() {
  wishListEl.innerHTML = '';
  if(wishlist.length === 0){ wishEmpty.style.display='block'; return; } else { wishEmpty.style.display='none'; }
  wishlist.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ৳${item.price}`;
    wishListEl.appendChild(li);
  });
}

// Banner Slider
function setupBanner() {
  showBanner(bannerIndex);
  document.getElementById('prevBanner').addEventListener('click', () => {
    bannerIndex = (bannerIndex - 1 + bannerImgs.length) % bannerImgs.length;
    showBanner(bannerIndex);
  });
  document.getElementById('nextBanner').addEventListener('click', () => {
    bannerIndex = (bannerIndex + 1) % bannerImgs.length;
    showBanner(bannerIndex);
  });
  setInterval(() => {
    bannerIndex = (bannerIndex + 1) % bannerImgs.length;
    showBanner(bannerIndex);
  }, 5000);
}

function showBanner(index) {
  bannerImgs.forEach((img, i) => img.style.display = i === index ? 'block' : 'none');
}

// Initialize everything
init();
