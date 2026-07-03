const cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Update cart count in navbar
function updateCartCount() {
  const cartCountElement = document.getElementById("cart-count");
  if (cartCountElement) {
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountElement.textContent = total;
  }
}

// Add product to cart
function addToCart(name, price = 0, image = "") {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, image, qty: 1 });
  }
  saveCart();
  updateCartCount();
  alert(`${name} added to cart!`);
}

// Buy now
function buyNow(name, price = 0) {
  alert(`Proceed to buy ${name} for $${price}`);
}

// Show cart section
function displayCart() {
  const cartItemsDiv = document.getElementById("cart-items");
  const cartTotalSpan = document.getElementById("cart-total");
  const cartSection = document.getElementById("cart-section");

  if (!cartItemsDiv || !cartTotalSpan || !cartSection) return;

  let total = 0;
  cartItemsDiv.innerHTML = '';

  cart.forEach((item, index) => {
    total += item.qty * item.price;
    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <div><img src="${item.image}" width="40" /> ${item.name}</div>
        <div class="cart-controls">
          <button onclick="decrement(${index})">-</button>
          ${item.qty}
          <button onclick="increment(${index})">+</button>
          <button onclick="removeItem(${index})">🗑️</button>
        </div>
      </div>
    `;
  });

  cartTotalSpan.textContent = total.toFixed(2);
  cartSection.style.display = 'block';
  updateCartCount();
}

// Increase item qty
function increment(index) {
  cart[index].qty++;
  saveCart();
  displayCart();
}

// Decrease item qty
function decrement(index) {
  if (cart[index].qty > 1) {
    cart[index].qty--;
  } else {
    cart.splice(index, 1);
  }
  saveCart();
  displayCart();
}

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  displayCart();
}

// Checkout
function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty.");
  } else {
    alert("Proceeding to checkout...");
    cart.length = 0;
    saveCart();
    displayCart();
  }
}

// Toggle favorite heart
function toggleFavorite(btn) {
  btn.classList.toggle("active");
  btn.textContent = btn.classList.contains("active") ? "❤️" : "♡";
}

// Update cart count on page load
document.addEventListener("DOMContentLoaded", updateCartCount);


