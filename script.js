// Tunggu hingga dokumen HTML selesai dimuat sepenuhnya
document.addEventListener('DOMContentLoaded', () => {
    
    // Inisialisasi AOS (Animate On Scroll)
    AOS.init({
        once: true,         // Animasi hanya berjalan satu kali saat di-scroll ke bawah
        offset: 80,         // Jarak (px) dari elemen asli sebelum animasi terpicu
        duration: 800,      // Durasi animasi berlangsung (milidetik)
        easing: 'ease-out-cubic' // Gaya transisi efek gerakan animasi
    });
    
});

// Efek interaktif pada Navbar saat halaman di-scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('nav');
    
    if (window.scrollY > 40) {
        navbar.classList.add('shadow-md', 'bg-white/90');
    } else {
        navbar.classList.remove('shadow-md', 'bg-white/90');
    }
});