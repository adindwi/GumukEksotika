// ============================================
// ENHANCED LIGHTBOX WITH IMAGE DESCRIPTIONS
// ============================================

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const captionText = document.getElementById('caption');
const images = document.querySelectorAll('.gallery-item');
let currentIndex = 0;

// Database informasi untuk setiap gambar
const imageInfo = {
  'Masjid': {
    title: 'Masjid Pantai Natuna',
    description: 'Masjid yang terletak strategis di area pantai dengan kapasitas hingga 200 jamaah. Dilengkapi dengan tempat wudhu yang bersih dan nyaman.',
    facilities: ['Tempat Wudhu', 'Kipas Angin', 'Sajadah', 'Al-Quran'],
    hours: 'Buka 24 Jam',
    capacity: '200 Jamaah',
    icon: '🕌'
  },
  'Warung': {
    title: 'Warung Makan Pantai',
    description: 'Berbagai pilihan menu seafood segar dan masakan khas Natuna. Harga terjangkau dengan pemandangan laut yang indah.',
    facilities: ['Menu Seafood', 'Minuman Dingin', 'Area AC', 'WiFi Gratis'],
    hours: '08:00 - 20:00 WIB',
    capacity: '50 Orang',
    icon: '🍽️'
  },
  'Kamar Mandi': {
    title: 'Fasilitas Kamar Mandi',
    description: 'Kamar mandi dan toilet yang bersih dan terawat. Dilengkapi dengan shower air tawar untuk bilas setelah berenang.',
    facilities: ['Shower Air Tawar', 'Toilet Duduk & Jongkok', 'Wastafel', 'Cermin'],
    hours: '07:00 - 18:00 WIB',
    capacity: '10 Bilik',
    icon: '🚿'
  },
  'Pendopo': {
    title: 'Pendopo Serbaguna',
    description: 'Pendopo luas yang dapat digunakan untuk acara gathering, meeting, atau sekedar istirahat sambil menikmati angin pantai.',
    facilities: ['Meja & Kursi', 'Colokan Listrik', 'Atap Luas', 'Dekat Pantai'],
    hours: '24 Jam (Booking Required)',
    capacity: '100 Orang',
    icon: '🏛️'
  },
  'Bermain': {
    title: 'Area Bermain Anak',
    description: 'Playground khusus anak-anak dengan berbagai permainan yang aman dan menyenangkan. Diawasi oleh petugas keamanan.',
    facilities: ['Ayunan', 'Perosotan', 'Jungkat-jungkit', 'Area Berpasir'],
    hours: '08:00 - 17:00 WIB',
    capacity: '30 Anak',
    icon: '🎠'
  },
  'Gym': {
    title: 'Outdoor Gym',
    description: 'Fasilitas olahraga outdoor dengan berbagai alat fitness. Cocok untuk olahraga sambil menikmati pemandangan pantai.',
    facilities: ['Pull Up Bar', 'Bench Press', 'Dumbbell', 'Matras Yoga'],
    hours: '06:00 - 18:00 WIB',
    capacity: '20 Orang',
    icon: '💪'
  }
};

// Fungsi untuk membuka lightbox
function openLightbox(index) {
  lightbox.style.display = 'block';
  currentIndex = index;
  updateLightboxImage();
  document.body.style.overflow = 'hidden';
}

// Fungsi untuk update gambar lightbox dengan info lengkap
function updateLightboxImage() {
  const currentImg = images[currentIndex];
  const altText = currentImg.alt;
  const info = imageInfo[altText] || {};
  
  lightboxImg.src = currentImg.src;
  
  // Update counter
  const counter = document.querySelector('.image-counter');
  if (counter) {
    counter.textContent = `${currentIndex + 1} / ${images.length}`;
  }
  
  // Buat caption dengan informasi lengkap
  let captionHTML = `
    <div class="caption-header">
      <span class="caption-icon">${info.icon || '📷'}</span>
      <h3 class="caption-title">${info.title || altText}</h3>
    </div>
  `;
  
  if (info.description) {
    captionHTML += `<p class="caption-description">${info.description}</p>`;
  }
  
  if (info.facilities && info.facilities.length > 0) {
    captionHTML += `
      <div class="caption-facilities">
        <strong>✨ Fasilitas:</strong>
        <div class="facilities-tags">
          ${info.facilities.map(f => `<span class="facility-tag">${f}</span>`).join('')}
        </div>
      </div>
    `;
  }
  
  if (info.hours || info.capacity) {
    captionHTML += `<div class="caption-details">`;
    if (info.hours) {
      captionHTML += `<div class="detail-item"><i class="fas fa-clock"></i> ${info.hours}</div>`;
    }
    if (info.capacity) {
      captionHTML += `<div class="detail-item"><i class="fas fa-users"></i> Kapasitas: ${info.capacity}</div>`;
    }
    captionHTML += `</div>`;
  }
  
  captionText.innerHTML = captionHTML;
  
  // Animasi fade
  lightboxImg.style.opacity = '0';
  setTimeout(() => {
    lightboxImg.style.opacity = '1';
  }, 50);
}

// Fungsi untuk menutup lightbox
function closeLightbox() {
  lightbox.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Event listener untuk setiap gambar
images.forEach((img, index) => {
  img.addEventListener('click', () => {
    openLightbox(index);
  });
  
  img.setAttribute('tabindex', '0');
  img.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      openLightbox(index);
    }
  });
});

// Tombol Close
document.querySelector('.close').addEventListener('click', closeLightbox);

// Tombol Next
document.querySelector('.next').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateLightboxImage();
});

// Tombol Previous
document.querySelector('.prev').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateLightboxImage();
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
  if (lightbox.style.display === 'block') {
    switch(e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowRight':
        document.querySelector('.next').click();
        break;
      case 'ArrowLeft':
        document.querySelector('.prev').click();
        break;
    }
  }
});

// Klik di luar gambar untuk menutup lightbox
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// Prevent right-click
images.forEach(img => {
  img.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    return false;
  });
});

// Preload gambar
function preloadImages() {
  images.forEach(img => {
    const preloadImg = new Image();
    preloadImg.src = img.src;
  });
}

window.addEventListener('load', preloadImages);

// Smooth transition
lightboxImg.style.transition = 'opacity 0.3s ease';

// Touch/Swipe support
let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, false);

lightbox.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
}, false);

function handleSwipe() {
  const swipeThreshold = 50;
  
  if (touchEndX < touchStartX - swipeThreshold) {
    document.querySelector('.next').click();
  }
  
  if (touchEndX > touchStartX + swipeThreshold) {
    document.querySelector('.prev').click();
  }
}

// Zoom feature
let isZoomed = false;
lightboxImg.addEventListener('dblclick', () => {
  if (!isZoomed) {
    lightboxImg.style.transform = 'scale(1.5)';
    lightboxImg.style.cursor = 'zoom-out';
    isZoomed = true;
  } else {
    lightboxImg.style.transform = 'scale(1)';
    lightboxImg.style.cursor = 'zoom-in';
    isZoomed = false;
  }
});

// Reset zoom
document.querySelector('.next').addEventListener('click', () => {
  lightboxImg.style.transform = 'scale(1)';
  isZoomed = false;
});

document.querySelector('.prev').addEventListener('click', () => {
  lightboxImg.style.transform = 'scale(1)';
  isZoomed = false;
});

// ============================================
// SHOPPING CART FUNCTIONS (tetap ada)
// ============================================

let cart = [];

function addToCart(name, price) {
  const existingItem = cart.find(item => item.name === name);
  
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById('cartItems');
  const totalSection = document.getElementById('totalSection');
  
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-shopping-cart"></i>
        <p>Belum ada item dipilih</p>
        <p style="font-size: 0.9em; margin-top: 5px;">Klik "Tambah" untuk menghitung biaya</p>
      </div>
    `;
    totalSection.style.display = 'none';
    return;
  }
  
  totalSection.style.display = 'block';
  
  let html = '';
  let total = 0;
  let itemCount = 0;
  
  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    itemCount += item.quantity;
    
    html += `
      <div class="calc-item">
        <div class="calc-item-info">
          <div class="calc-item-name">${item.name}</div>
          <div class="calc-item-price">Rp ${item.price.toLocaleString('id-ID')} x ${item.quantity}</div>
        </div>
        <div class="calc-controls">
          <button class="qty-btn" onclick="decreaseQty(${index})">−</button>
          <span class="qty-display">${item.quantity}</span>
          <button class="qty-btn" onclick="increaseQty(${index})">+</button>
          <button class="remove-btn" onclick="removeItem(${index})">
            <i class="fas fa-times"></i>
          </button>
        </div>
      </div>
    `;
  });
  
  cartItems.innerHTML = html;
  document.getElementById('subtotal').textContent = `Rp ${total.toLocaleString('id-ID')}`;
  document.getElementById('itemCount').textContent = itemCount;
  document.getElementById('grandTotal').textContent = `Rp ${total.toLocaleString('id-ID')}`;
}

function increaseQty(index) {
  cart[index].quantity++;
  updateCart();
}

function decreaseQty(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    cart.splice(index, 1);
  }
  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function clearCart() {
  if (confirm('Hapus semua item dari keranjang?')) {
    cart = [];
    updateCart();
  }
}

function orderNow() {
  if (cart.length === 0) {
    alert('Keranjang masih kosong!');
    return;
  }
  
  let message = '*PEMESANAN PANTAI PARANGTRITIS*\n\n';
  let total = 0;
  
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    message += `• ${item.name}\n  ${item.quantity}x @ Rp ${item.price.toLocaleString('id-ID')} = Rp ${itemTotal.toLocaleString('id-ID')}\n\n`;
  });
  
  message += `*TOTAL: Rp ${total.toLocaleString('id-ID')}*\n\n`;
  message += 'Mohon konfirmasi ketersediaan dan jadwal kunjungan.';
  
  const whatsappNumber = '6281338489939';
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  
  window.open(whatsappURL, '_blank');
}

// Search function
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const categories = document.querySelectorAll('.price-category');
    
    categories.forEach(category => {
      const items = category.querySelectorAll('.price-item, .package-card');
      let hasVisibleItems = false;
      
      items.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
          item.style.display = '';
          hasVisibleItems = true;
          
          const itemName = item.querySelector('.item-name, .package-title');
          if (itemName) {
            const originalText = itemName.textContent;
            const regex = new RegExp(`(${searchTerm})`, 'gi');
            if (searchTerm) {
              itemName.innerHTML = originalText.replace(regex, '<span class="highlight">$1</span>');
            } else {
              itemName.textContent = originalText;
            }
          }
        } else {
          item.style.display = 'none';
        }
      });
      
      category.style.display = hasVisibleItems ? '' : 'none';
    });
  });
}

console.log('✅ Enhanced Gallery with Descriptions initialized!');

document.getElementById("searchBtn").addEventListener("click", function () {
    searchContent(); // jalankan fungsi pencarian
});
