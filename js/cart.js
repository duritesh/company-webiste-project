// Format price in Indian currency style
function formatPrice(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

// Get cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Add product to cart
function addToCart(product) {
  let cart = getCart();

  const index = cart.findIndex(item => item.id === product.id);

  if (index !== -1) {
    cart[index].qty += 1; // same product
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      qty: 1
    });
  }

  saveCart(cart);
  alert("Product added to cart");
}

// Remove product from cart
function removeFromCart(id) {
  let cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
  displayCart();
}

// Display cart items
function displayCart() {
  let cart = getCart();
  let container = document.getElementById("cart-items");
  let totalBox = document.getElementById("cart-total");

  if (!container || !totalBox) return; // safety check

  container.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty</p>";
    totalBox.innerText = formatPrice(0);
    return;
  }

  cart.forEach(item => {
    total += item.price * item.qty;

    container.innerHTML += `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <p>${formatPrice(item.price)} × ${item.qty}</p>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">
          Remove
        </button>
      </div>
    `;
  });

  totalBox.innerText = formatPrice(total);
}
