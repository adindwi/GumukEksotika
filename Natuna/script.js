function searchContent() {
    let input = document.getElementById('searchInput').value.toLowerCase().trim();
    
    // Daftar elemen yang bisa dicari
    let searchableElements = [
        // Section utama
        ...document.querySelectorAll('.hero-content h1, .hero-content p'),
        ...document.querySelectorAll('.about-content h2, .about-content p'),
        ...document.querySelectorAll('.umkm-card h3, .umkm-card p'),
        ...document.querySelectorAll('.pengurus-card h3, .pengurus-card p'),
        ...document.querySelectorAll('.hubungi-left h2, .hubungi-left p'),
        ...document.querySelectorAll('.hubungi-right h2')
    ];
    
    let foundResults = false;
    let firstMatch = null;
    
    // Reset semua highlights sebelumnya
    removeAllHighlights();
    
    // Jika input kosong, tampilkan semua dan keluar
    if (input === '') {
        showAllSections();
        return;
    }
    
    // Sembunyikan semua section dulu
    hideAllSections();
    
    // Cari di semua elemen
    searchableElements.forEach(element => {
        let text = element.textContent.toLowerCase();
        
        if (text.includes(input)) {
            foundResults = true;
            
            // Tampilkan section parent
            let section = element.closest('section');
            if (section) {
                section.style.display = '';
            }
            
            // Tampilkan card parent jika ada
            let card = element.closest('.umkm-card, .pengurus-card');
            if (card) {
                card.style.display = '';
            }
            
            // Highlight text yang cocok
            highlightText(element, input);
            
            // Simpan elemen pertama yang cocok
            if (!firstMatch) {
                firstMatch = element;
            }
        }
    });
    
    // Tampilkan pesan jika tidak ada hasil
    if (!foundResults) {
        showNoResultsMessage();
    } else {
        removeNoResultsMessage();
        // Scroll ke hasil pertama
        if (firstMatch) {
            setTimeout(() => {
                firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
    }
}

// Fungsi untuk highlight text
function highlightText(element, searchTerm) {
    let originalText = element.textContent;
    let regex = new RegExp(`(${searchTerm})`, 'gi');
    
    // Jangan highlight jika element sudah punya child nodes kompleks
    if (element.children.length === 0) {
        let highlightedText = originalText.replace(regex, '<mark class="search-highlight">$1</mark>');
        element.innerHTML = highlightedText;
    }
}

// Hapus semua highlight
function removeAllHighlights() {
    document.querySelectorAll('.search-highlight').forEach(mark => {
        let parent = mark.parentNode;
        parent.replaceChild(document.createTextNode(mark.textContent), mark);
        parent.normalize();
    });
}

// Sembunyikan semua section
function hideAllSections() {
    document.querySelectorAll('section:not(header)').forEach(section => {
        if (!section.closest('header')) {
            section.style.display = 'none';
        }
    });
    
    document.querySelectorAll('.umkm-card, .pengurus-card').forEach(card => {
        card.style.display = 'none';
    });
}

// Tampilkan semua section
function showAllSections() {
    document.querySelectorAll('section').forEach(section => {
        section.style.display = '';
    });
    
    document.querySelectorAll('.umkm-card, .pengurus-card').forEach(card => {
        card.style.display = '';
    });
    
    removeNoResultsMessage();
}

// Tampilkan pesan "tidak ada hasil"
function showNoResultsMessage() {
    removeNoResultsMessage(); // Hapus dulu jika ada
    
    let message = document.createElement('div');
    message.id = 'noResultsMessage';
    message.style.cssText = `
        text-align: center;
        padding: 60px 20px;
        font-size: 1.2em;
        color: #666;
        background: #f9f9f9;
        margin: 20px;
        border-radius: 10px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    `;
    message.innerHTML = `
        <i class="fas fa-search" style="font-size: 3em; color: #ddd; margin-bottom: 20px;"></i>
        <p><strong>Tidak ada hasil ditemukan</strong></p>
        <p style="font-size: 0.9em;">Coba kata kunci lain seperti "pantai", "warung", "speedboat", atau "basarnas"</p>
    `;
    
    document.querySelector('.hero').insertAdjacentElement('afterend', message);
}

// Hapus pesan "tidak ada hasil"
function removeNoResultsMessage() {
    let message = document.getElementById('noResultsMessage');
    if (message) {
        message.remove();
    }
}

// Reset search saat klik di luar search box
document.addEventListener('click', function(e) {
    let searchBox = document.getElementById('searchInput');
    if (e.target !== searchBox && searchBox.value === '') {
        showAllSections();
        removeAllHighlights();
    }
});

// Tambahkan event listener untuk ESC key (clear search)
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        let searchBox = document.getElementById('searchInput');
        searchBox.value = '';
        showAllSections();
        removeAllHighlights();
        removeNoResultsMessage();
    }
});