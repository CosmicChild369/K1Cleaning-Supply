const products = [
  {
    id: "h1",
    name: "Ultra Surface Cleaner",
    category: "Home",
    price: 14.99,
    description: "Multipurpose cleaner for kitchens, counters, and tiles."
  },
  {
    id: "h2",
    name: "Bathroom Shine Disinfectant",
    category: "Home",
    price: 12.5,
    description: "Powerful disinfectant for sinks, toilets, and showers."
  },
  {
    id: "c1",
    name: "Premium Car Shampoo",
    category: "Car",
    price: 16.75,
    description: "High-foam formula for a spotless and scratch-safe wash."
  },
  {
    id: "c2",
    name: "Wheel & Tire Cleaner",
    category: "Car",
    price: 13.2,
    description: "Removes brake dust and road grime effectively."
  },
  {
    id: "o1",
    name: "Outdoor Degreaser Pro",
    category: "Outdoor",
    price: 19.99,
    description: "Heavy-duty formula for patios, tools, and driveways."
  },
  {
    id: "o2",
    name: "Patio & Deck Wash",
    category: "Outdoor",
    price: 17.4,
    description: "Cleans weathered outdoor surfaces and restores finish."
  },
  {
    id: "h3",
    name: "Glass Clarity Spray",
    category: "Home",
    price: 9.8,
    description: "Streak-free window and mirror cleaner."
  },
  {
    id: "c3",
    name: "Interior Detail Mist",
    category: "Car",
    price: 11.6,
    description: "Interior-safe cleaner for dashboards and trims."
  }
];

const categories = [
  {
    name: "Home Cleaning",
    key: "Home",
    description: "Reliable daily-use products for kitchens, bathrooms, floors, and glass."
  },
  {
    name: "Car Cleaning",
    key: "Car",
    description: "Detailing-grade solutions for exterior wash, wheels, and interior care."
  },
  {
    name: "Outdoor Cleaning",
    key: "Outdoor",
    description: "Durable cleaners for patios, concrete, garden tools, and external surfaces."
  }
];

const reviews = [
  {
    name: "Maria L.",
    text: "Great quality products and quick delivery. Our home cleaning routine is much easier now.",
    rating: 5
  },
  {
    name: "Daniel K.",
    text: "The car shampoo and wheel cleaner are excellent. Professional results every time.",
    rating: 5
  },
  {
    name: "Nora P.",
    text: "Outdoor degreaser worked perfectly on our patio. Fast support through WhatsApp too.",
    rating: 4
  }
];

const CART_KEY = "k1clean_cart";

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(productId) {
  const cart = getCart();
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }

  saveCart(cart);
  updateCartCount();
  renderCart();
}

function removeFromCart(productId) {
  const updatedCart = getCart().filter((item) => item.id !== productId);
  saveCart(updatedCart);
  updateCartCount();
  renderCart();
}

function updateCartCount() {
  const totalItems = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll("#cartCount").forEach((el) => {
    el.textContent = totalItems;
  });
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <span class="tag">${product.category}</span>
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <div class="product-meta">
      <span class="price">$${product.price.toFixed(2)}</span>
      <button class="btn btn-primary" data-add="${product.id}">Add to cart</button>
    </div>
  `;
  return card;
}

function renderProductGrid(containerId, list) {
  const container = document.getElementById(containerId);
  if (!container) {
    return;
  }

  container.innerHTML = "";

  if (!list.length) {
    container.innerHTML = "<p>No products found for your search.</p>";
    return;
  }

  list.forEach((product) => {
    container.appendChild(createProductCard(product));
  });
}

function renderCategories(containerId) {
  const container = document.getElementById(containerId);
  if (!container) {
    return;
  }

  container.innerHTML = "";
  categories.forEach((category) => {
    const card = document.createElement("article");
    card.className = "category-card";
    card.innerHTML = `
      <h3>${category.name}</h3>
      <p>${category.description}</p>
      <a class="text-link" href="products.html?category=${encodeURIComponent(category.key)}">View products →</a>
    `;
    container.appendChild(card);
  });
}

function renderReviews(containerId) {
  const container = document.getElementById(containerId);
  if (!container) {
    return;
  }

  container.innerHTML = "";
  reviews.forEach((review) => {
    const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    const card = document.createElement("article");
    card.className = "review-card";
    card.innerHTML = `
      <p>“${review.text}”</p>
      <p><strong>${review.name}</strong></p>
      <p>${stars}</p>
    `;
    container.appendChild(card);
  });
}

function renderFilters(initialCategory = "All") {
  const wrapper = document.getElementById("categoryFilters");
  if (!wrapper) {
    return;
  }

  const options = ["All", ...new Set(products.map((p) => p.category))];
  wrapper.innerHTML = "";

  options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-btn" + (option === initialCategory ? " active" : "");
    button.dataset.category = option;
    button.textContent = option;
    wrapper.appendChild(button);
  });
}

function getQueryCategory() {
  const params = new URLSearchParams(window.location.search);
  return params.get("category") || "All";
}

function renderCart() {
  const cartContainer = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const whatsappButton = document.getElementById("whatsappOrderButton");

  if (!cartContainer || !cartTotal || !whatsappButton) {
    return;
  }

  const cart = getCart();

  if (!cart.length) {
    cartContainer.innerHTML = "<p>Your cart is empty. Add products to start your order.</p>";
    cartTotal.textContent = "$0.00";
    whatsappButton.href = "https://wa.me/27659880436?text=Hello%20K1Clean%2C%20I%20want%20to%20order%20cleaning%20products.";
    return;
  }

  let total = 0;
  const messageItems = [];

  cartContainer.innerHTML = "";

  cart.forEach((item) => {
    const product = products.find((p) => p.id === item.id);
    if (!product) {
      return;
    }

    const subtotal = product.price * item.qty;
    total += subtotal;
    messageItems.push(`${product.name} x${item.qty}`);

    const row = document.createElement("article");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <p><strong>${product.name}</strong></p>
        <p>${item.qty} × $${product.price.toFixed(2)} = $${subtotal.toFixed(2)}</p>
      </div>
      <button class="btn btn-secondary" data-remove="${item.id}">Remove</button>
    `;
    cartContainer.appendChild(row);
  });

  cartTotal.textContent = `$${total.toFixed(2)}`;

  const message = encodeURIComponent(
    `Hello K1Clean, I'd like to place an order for: ${messageItems.join(", "
    )}. Total: $${total.toFixed(2)}.`
  );
  whatsappButton.href = `https://wa.me/27659880436?text=${message}`;
}

function initProductsPage() {
  const searchInput = document.getElementById("productSearch");
  const initialCategory = getQueryCategory();

  let activeCategory = initialCategory;
  let searchText = "";

  renderFilters(initialCategory);

  const applyFilters = () => {
    const filtered = products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        product.description.toLowerCase().includes(searchText);
      return matchesCategory && matchesSearch;
    });

    renderProductGrid("productsGrid", filtered);
  };

  applyFilters();

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchText = event.target.value.toLowerCase().trim();
      applyFilters();
    });
  }

  const categoryFilters = document.getElementById("categoryFilters");
  if (categoryFilters) {
    categoryFilters.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-category]");
      if (!button) {
        return;
      }

      activeCategory = button.dataset.category;
      document.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.classList.toggle("active", btn === button);
      });
      applyFilters();
    });
  }

  renderCart();
}

function initGlobalEvents() {
  document.body.addEventListener("click", (event) => {
    const addButton = event.target.closest("button[data-add]");
    if (addButton) {
      addToCart(addButton.dataset.add);
      return;
    }

    const removeButton = event.target.closest("button[data-remove]");
    if (removeButton) {
      removeFromCart(removeButton.dataset.remove);
    }
  });

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      contactForm.reset();
      alert("Thank you! Your message has been sent.");
    });
  }
}

function initPage() {
  const page = document.body.dataset.page;

  renderCategories("homeCategoryGrid");
  renderCategories("categoriesPageGrid");
  renderReviews("reviewGrid");
  renderReviews("aboutReviewGrid");

  if (page === "home") {
    renderProductGrid("featuredProducts", products.slice(0, 4));
  }

  if (page === "products") {
    initProductsPage();
  }

  updateCartCount();
  initGlobalEvents();
}

document.addEventListener("DOMContentLoaded", initPage);
