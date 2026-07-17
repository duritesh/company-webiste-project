window.addEventListener("beforeunload", () => {
  localStorage.removeItem("adminLoggedIn");
});

// ===== LOGIN PROTECTION =====
if (localStorage.getItem("adminLoggedIn") !== "true") {
  window.location.href = "admin-login.html";
}

// ===== GET PRODUCTS =====
function getProducts() {
  return JSON.parse(localStorage.getItem("products")) || [];
}

// ===== SAVE PRODUCTS =====
function saveProducts(products) {
  localStorage.setItem("products", JSON.stringify(products));
}

// ===== ADD PRODUCT =====
document.getElementById("addProductForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const price = document.getElementById("price").value;
  const desc = document.getElementById("desc").value;
  const imageInput = document.getElementById("image");

  if (!name || !price) {
    alert("Please fill required fields");
    return;
  }

  let imageURL = "";

  if (imageInput.files.length > 0) {
    const file = imageInput.files[0];
    imageURL = URL.createObjectURL(file);
  }

  const products = getProducts();

  const newProduct = {
    id: Date.now(),
    name,
    price: Number(price),
    desc,
    img: imageURL
  };

  products.push(newProduct);
  saveProducts(products);

  alert("Product added successfully ✅");
  this.reset();
  renderProducts();
});


// ===== RENDER PRODUCTS =====
function renderProducts() {
  const list = document.getElementById("product-list");
  const products = getProducts();
  list.innerHTML = "";

  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "admin-product";
    div.innerHTML = `
      <span>${p.name} – ₹${p.price}</span>
      <div>
        <button onclick="editProduct(${p.id})">Edit</button>
        <button onclick="deleteProduct(${p.id})">Delete</button>
      </div>
    `;
    list.appendChild(div);
  });
}
//====Edit prodect=====

function editProduct(id) {
  const products = getProducts();
  const product = products.find(p => p.id === id);

  const newName = prompt("Edit Product Name", product.name);
  const newPrice = prompt("Edit Price", product.price);
  const newDesc = prompt("Edit Description", product.desc);

  if (!newName || !newPrice) return;

  product.name = newName;
  product.price = Number(newPrice);
  product.desc = newDesc;

  saveProducts(products);
  renderProducts();
}



// ===== DELETE PRODUCT =====
function deleteProduct(id) {
  const products = getProducts().filter(p => p.id !== id);
  saveProducts(products);
  renderProducts();
}

// ===== LOGOUT =====
function logout() {
  localStorage.removeItem("adminLoggedIn");
  window.location.href = "admin-login.html";
}

// ===== INITIAL LOAD =====
renderProducts();
