// ============ HERO CAROUSEL ============
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");
let currentSlide = 0;
let autoSlideTimer;

// build dots dynamically based on slide count
slides.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToSlide(i));
  dotsContainer.appendChild(dot);
});
const dots = document.querySelectorAll(".dot");

function goToSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startAutoSlide() {
  autoSlideTimer = setInterval(nextSlide, 4000);
}
function resetAutoSlide() {
  clearInterval(autoSlideTimer);
  startAutoSlide();
}

document.getElementById("nextBtn").addEventListener("click", () => {
  nextSlide();
  resetAutoSlide();
});
document.getElementById("prevBtn").addEventListener("click", () => {
  prevSlide();
  resetAutoSlide();
});

startAutoSlide();

// ============ ACCOUNT DROPDOWN ============
const accountBlock = document.getElementById("accountBlock");
const accountDropdown = document.getElementById("accountDropdown");

accountBlock.addEventListener("click", (e) => {
  e.stopPropagation();
  accountDropdown.classList.toggle("open");
});

document.addEventListener("click", (e) => {
  if (!accountBlock.contains(e.target)) {
    accountDropdown.classList.remove("open");
  }
});

// ============ SIDE MENU ("All" hamburger) ============
const sideMenu = document.getElementById("sideMenu");
const overlay = document.getElementById("overlay");

document.getElementById("allMenuBtn").addEventListener("click", () => {
  sideMenu.classList.add("open");
  overlay.classList.add("show");
});

function closeSideMenu() {
  sideMenu.classList.remove("open");
  overlay.classList.remove("show");
}

document.getElementById("closeMenuBtn").addEventListener("click", closeSideMenu);
overlay.addEventListener("click", closeSideMenu);

// ============ CART ============
let cartCount = 0;
const cartCountEl = document.getElementById("cartCount");

function addToCart() {
  cartCount++;
  cartCountEl.textContent = cartCount;
  // tiny bounce animation for feedback
  cartCountEl.style.transform = "scale(1.4)";
  setTimeout(() => (cartCountEl.style.transform = "scale(1)"), 150);
}

document.querySelectorAll(".add-cart-img").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    addToCart();
  });
});

document.getElementById("cartBlock").addEventListener("click", (e) => {
  e.preventDefault();
  alert(`You have ${cartCount} item(s) in your cart.`);
});

// ============ SEARCH ============
document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const query = document.getElementById("searchInput").value.trim();
  if (query) {
    alert(`Searching for: "${query}"\n(Connect this to a backend/API to return real results.)`);
  }
});

// ============ BACK TO TOP ============
document.getElementById("backToTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ============ SIGN IN BUTTON DEMO ============
document.querySelectorAll(".signin-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("This is a demo project — hook this up to your authentication backend.");
  });
});