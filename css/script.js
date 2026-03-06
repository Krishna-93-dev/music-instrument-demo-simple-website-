document.addEventListener("DOMContentLoaded", function () {

  /* ================= SLIDER ================= */
  const slides = document.querySelectorAll(".slides");
  let index = 0;

  if (slides.length > 0) {
    slides[index].classList.add("active");

    setInterval(() => {
      slides[index].classList.remove("active");
      index = (index + 1) % slides.length;
      slides[index].classList.add("active");
    }, 3000);
  }

  /* ================= SEARCH ================= */
  const searchBtn = document.getElementById("searchBtn");
  const searchOverlay = document.getElementById("searchOverlay");
  const closeSearch = document.getElementById("closeSearch");

  if (searchBtn && searchOverlay && closeSearch) {
    searchBtn.addEventListener("click", () => {
      searchOverlay.style.display = "flex";
    });

    closeSearch.addEventListener("click", () => {
      searchOverlay.style.display = "none";
    });
  }

  /* ================= CART COUNT ================= */
  updateCartCount();
});


/* ================= CART LOGIC ================= */

// get cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// add product only
function addToCart(name, price) {
  const cart = getCart();
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(name + " added to cart");
}

// ✅ add product AND go to cart page
function addToCartAndGoCart(name, price) {
  const cart = getCart();
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  // redirect to cart page
  window.location.href = "cart.html";
}

// update cart count in header
function updateCartCount() {
  const cart = getCart();
  const countEl = document.getElementById("cart-count");
  if (countEl) {
    countEl.innerText = cart.length;
  }
}

// open cart page from header icon
function openCartPage() {
  window.location.href = "cart.html";
}


/* ================= CATEGORY NAV ================= */
function openCategory(cat) {
  if (cat === "keyboard") {
    window.location.href = "keyboards.html";
  } 
  else if (cat === "acoustic") {
    window.location.href = "acoustic.html";
  } 
  else if (cat === "piano") {
    window.location.href = "piano.html";
  } 
  else if (cat === "violin") {
    window.location.href = "violin.html";
  } 
  else if (cat === "soundbar") {
    window.location.href = "soundbar.html";
  }
}