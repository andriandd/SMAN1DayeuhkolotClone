// ========================
// EVENT HANDLER UNTUK FORM LOGIN
// Validasi sesuai UTS:
// 1. Username & password kosong
// 2. Username kosong
// 3. Password kosong
// ========================

// Ambil elemen DOM
const modal = document.getElementById('loginModal');
const openBtn = document.getElementById('openLoginBtn');
const closeBtn = document.querySelector('.close-modal');
const submitBtn = document.getElementById('submitLoginBtn');
const usernameInput = document.getElementById('loginUsername');
const passwordInput = document.getElementById('loginPassword');

// Buka modal ketika tombol Login diklik
openBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
    // Reset field input setiap kali modal dibuka
    usernameInput.value = '';
    passwordInput.value = '';
});

// Tutup modal ketika tombol X diklik
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Tutup modal jika klik di luar area modal
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// ========== VALIDASI UTAMA (Event Handling pada tombol Submit) ==========
submitBtn.addEventListener('click', () => {
    // Ambil nilai dan trim spasi
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Kondisi 1: Username DAN Password kosong
    if (username === '' && password === '') {
        alert('⚠️ Username dan password masih kosong!');
        return;
    }

    // Kondisi 2: Username kosong
    if (username === '') {
        alert('⚠️ Username masih kosong!');
        return;
    }

    // Kondisi 3: Password kosong
    if (password === '') {
        alert('⚠️ Password masih kosong!');
        return;
    }

    // Jika semua terisi, beri notifikasi sukses (demo)
    alert(`✅ Login berhasil!\nSelamat datang, ${username}.\n`);
    
    // Opsional: tutup modal setelah sukses
    modal.style.display = 'none';
});

// ========== MENAMBAHKAN ENTER KEY UNTUK SUBMIT (UX Lebih Baik) ==========
usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        submitBtn.click();
    }
});

passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        submitBtn.click();
    }
});

// ========== HAMBURGER MENU (Responsif Mobile) ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// ========== SMOOTH SCROLL UNTUK NAVIGASI ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Tutup menu mobile setelah klik
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});