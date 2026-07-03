const cart = JSON.parse(localStorage.getItem("cart")) || [];
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const cartCountElement = document.getElementById("cart-count");
  if (cartCountElement) {
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountElement.textContent = total;
  }
}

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

function displayCart() {
  const cartItemsDiv = document.getElementById("cart-items");
  const cartTotalSpan = document.getElementById("cart-total");
  const cartSection = document.getElementById("cart-section");

  if (!cartItemsDiv || !cartTotalSpan || !cartSection) return;

  let total = 0;
  cartItemsDiv.innerHTML = '';

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = '<p>Your cart is empty.</p>';
    cartTotalSpan.textContent = "0.00";
    cartSection.style.display = 'block';
    updateCartCount();
    return;
  }

  cart.forEach((item, index) => {
    total += item.qty * item.price;
    cartItemsDiv.innerHTML += `
      <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; padding: 10px; border-bottom: 1px solid #ccc;">
        <div class="cart-item-info" style="display: flex; align-items: center; gap: 10px;">
          <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;" />
          <div>
            <div style="font-weight: bold;">${item.name}</div>
            <div>₹${item.price} × ${item.qty} = ₹${(item.qty * item.price).toFixed(2)}</div>
          </div>
        </div>
        <div class="cart-controls" style="display: flex; align-items: center; gap: 5px;">
          <button onclick="decrement(${index})">-</button>
          <span>${item.qty}</span>
          <button onclick="increment(${index})">+</button>
          <button onclick="removeItem(${index})" style="color: red;">🗑️</button>
        </div>
      </div>
    `;
  });

  cartTotalSpan.textContent = total.toFixed(2);
  cartSection.style.display = 'block';
  updateCartCount();
}

function increment(index) {
  cart[index].qty++;
  saveCart();
  displayCart();
}

function decrement(index) {
  if (cart[index].qty > 1) {
    cart[index].qty--;
  } else {
    cart.splice(index, 1);
  }
  saveCart();
  displayCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  displayCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty.");
    return;
  }
  alert("Thank you for your purchase!");
  cart.length = 0;
  saveCart();
  displayCart();
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  if (document.getElementById("cart-items")) {
    displayCart();
  }
});


