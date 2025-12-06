let container = document.getElementById("container");
const pageTitle = document.getElementById("page-title");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
let allProducts = [];

async function fetchProducts() {
  try {
    const data = await fetch("https://fakestoreapi.com/products");
    allProducts = await data.json();

    populateCategories();

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("productId");

    if (productId) {
      const product = allProducts.find((p) => p.id == productId);
      if (product) {
        showProductDetails(product);
      } else {
        showProducts(allProducts);
      }
    } else {
      showProducts(allProducts);
    }
  } catch (error) {
    container.innerHTML = "<p>Error loading products.</p>";
    console.error("Error fetching products:", error);
  }
}

function populateCategories() {
  const categories = [...new Set(allProducts.map((p) => p.category))];
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.innerText = category;
    categorySelect.appendChild(option);
  });
}

function showProducts(products) {
  pageTitle.innerText = "All Products";
  document.getElementById("controls").style.display = "flex";
  container.innerHTML = "";

  if (products.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
    return;
  }

  products.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";
    card.onclick = () => {
      history.pushState(null, "", `?productId=${p.id}`);
      showProductDetails(p);
    };
    card.innerHTML = `
      <img style="width:100px" src="${p.image}" />
      <h4>${p.title.slice(0, 40)}...</h4>
      <p><b>₹${p.price}</b></p>
      <span>${p.category}</span>
    `;
    container.appendChild(card);
  });
}

function showProductDetails(product) {
  pageTitle.innerText = "Product Details";
  document.getElementById("controls").style.display = "none";
  container.innerHTML = `
    <div class ="details">
      <img src="${product.image}" style="width: 120px; height:120px" />
      <h2>${product.title}</h2>
      <p><b>Price:</b> ₹${product.price}</p>
      <p><b>Category:</b> ${product.category}</p>
      <button onclick="goBack()">Back to Products</button>
    </div>
  `;
}

function goBack() {
  history.pushState(null, "", window.location.pathname);
  showProducts(allProducts);
}

function applyFilters() {
  let filtered = [...allProducts];
  const search = searchInput.value.toLowerCase();
  style = "gap:6px";
  const category = categorySelect.value;
  const sort = sortSelect.value;

  if (search) {
    filtered = filtered.filter((p) => p.title.toLowerCase().includes(search));
  }

  if (category) {
    filtered = filtered.filter((p) => p.category === category);
  }

  if (sort === "price-ascending") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "price-descending") {
    filtered.sort((a, b) => b.price - a.price);
  }

  showProducts(filtered);
}

// Event listeners
searchInput.addEventListener("input", applyFilters);
categorySelect.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);

// Handle browser back/forward
window.addEventListener("popstate", () => {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("productId");
  if (productId) {
    const product = allProducts.find((p) => p.id == productId);
    if (product) showProductDetails(product);
  } else {
    showProducts(allProducts);
  }
});

fetchProducts();
