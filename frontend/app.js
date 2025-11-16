// Fetch products from backend
async function loadProducts() {
  const res = await fetch("http://localhost:5000/products");
  const products = await res.json();

  let html = "";
  products.forEach(p => {
    html += `
      <div class="product">
        <img src="${p.img}" />
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });

  if (document.getElementById("product-list"))
    document.getElementById("product-list").innerHTML = html;
}

if (window.location.pathname.includes("index.html")) loadProducts();

// CART FUNCTIONS
function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id) {
  let cart = getCart();
  let item = cart.find(c => c.id === id);
  if (item) item.qty++;
  else cart.push({ id, qty: 1 });

  saveCart(cart);
  alert("Item added!");
}

async function loadCart() {
  const res = await fetch("http://localhost:5000/products");
  const products = await res.json();

  let cart = getCart();
  let html = "";
  let total = 0;

  cart.forEach(item => {
    const p = products.find(prod => prod.id === item.id);
    total += p.price * item.qty;

    html += `
    <div class="cart-item">
      <img src="${p.img}" alt="${p.name}" class="cart-img"/>
      <div class="cart-info">
        <h3>${p.name}</h3>
        <p>Price: ₹${p.price}</p>
      </div>
      <div class="quantity-controls">
        <button class="quantity-btn" onclick="changeQty(${p.id}, -1)">-</button>
        ${item.qty}
        <button class="quantity-btn" onclick="changeQty(${p.id}, 1)">+</button>
        <button onclick="removeItem(${p.id})">Remove</button>
      </div>
    </div>
  `;
  });

  if (document.getElementById("cart-items")) {
    document.getElementById("cart-items").innerHTML = html;
    document.getElementById("total").innerText = total;
  }
}

if (window.location.pathname.includes("cart.html")) loadCart();

function changeQty(id, amount) {
  let cart = getCart();
  let item = cart.find(i => i.id === id);

  item.qty += amount;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);

  saveCart(cart);
  loadCart();
}

function removeItem(id) {
  let cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  loadCart();
}

function goToCheckout() {
  window.location = "checkout.html";
}

async function makePayment() {
  const cart = getCart();

  const res = await fetch("http://localhost:5000/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cart })
  });

  const data = await res.json();

  if (data.success) {
    alert("Payment Successful!");
    localStorage.removeItem("cart");
    window.location = "index.html";
  }
}
