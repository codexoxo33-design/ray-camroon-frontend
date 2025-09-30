// === SEARCH BAR ===
const searchBtn = document.querySelector('.search-bar button');
const searchInput = document.querySelector('.search-bar input');

searchBtn.addEventListener('click', () => {
  const query = searchInput.value.trim();
  if (query) {
    alert(`Searching for: ${query}`);
    // Here you could redirect or call a search function
    // window.location.href = `/search?q=${encodeURIComponent(query)}`;
  } else {
    alert('Please enter a product name or brand to search.');
  }
});

// === ADD TO CART ===
let cartCount = 0;
const cartLinks = document.querySelectorAll('.btn-secondary, .btn-primary');
const cartNavLink = document.querySelector('.nav-links a[href="cart3.html"]');

cartLinks.forEach(btn => {
  btn.addEventListener('click', (e) => {
    if (btn.classList.contains('btn-secondary')) {
      e.preventDefault();
      cartCount++;
      updateCartDisplay();
      alert('Product added to cart!');
    }
  });
});

function updateCartDisplay() {
  cartNavLink.textContent = `Cart (${cartCount})`;
}

// === SMOOTH SCROLL FOR INTERNAL LINKS ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// === WISHLIST / LIKE TOGGLE (Optional if you add .like-btn class) ===
document.querySelectorAll('.like-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    btn.textContent = btn.classList.contains('active') ? '❤️ Liked' : '🤍 Like';
  });
});

// === RATING STARS DYNAMIC DISPLAY (Optional if you add .rating spans) ===
document.querySelectorAll('.rating').forEach(ratingEl => {
  const rating = parseFloat(ratingEl.dataset.rating || "4.5");
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    stars += i <= rating ? '⭐' : '☆';
  }
  ratingEl.innerHTML = stars + ` (${rating.toFixed(1)})`;
});

// === PRODUCT IMAGE THUMBNAIL SWITCH (Optional for product pages) ===
const currentImg = document.getElementById('currentImage');
const thumbnails = document.querySelectorAll('.thumb');

if (currentImg && thumbnails.length) {
  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
      // Remove active from all thumbs
      thumbnails.forEach(t => t.classList.remove('active'));
      // Add active to clicked
      thumb.classList.add('active');
      // Update main image
      currentImg.src = thumb.src;
    });
  });
}

// === STICKY NAV SHADOW ON SCROLL ===
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 10) {
    header.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
  } else {
    header.style.boxShadow = 'none';
  }
});
