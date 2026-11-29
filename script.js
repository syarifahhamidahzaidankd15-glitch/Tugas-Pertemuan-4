// 1. Mengambil elemen dari HTML menggunakan const
const tombolTema = document.querySelector("#btn-tema");
const formKontak = document.querySelector("#form-kontak");
const konfirmasiPesan = document.querySelector("#konfirmasi");
const navLinks = document.querySelectorAll(".nav-list a");

// 2. Dark Mode Toggle (menggunakan arrow function)
const toggleDarkMode = () => {
    document.body.classList.toggle("dark");
    
    // Ubah tulisan tombol sesuai mode yang sedang aktif
    if (document.body.classList.contains("dark")) {
        tombolTema.textContent = "☀️ Mode Terang";
    } else {
        tombolTema.textContent = "🌙 Mode Gelap";
    }
};

tombolTema.addEventListener("click", toggleDarkMode);

// 3. Form Handling (mencegah reload & menampilkan pesan langsung di halaman)
formKontak.addEventListener("submit", (event) => {
    event.preventDefault(); // Mencegah halaman reload saat klik Submit
    
    const namaPengirim = document.querySelector("#nama").value;
    konfirmasiPesan.textContent = "Halo " + namaPengirim + ", pesan Anda berhasil terkirim!";
    
    // Kosongkan form setelah dikirim
    formKontak.reset();
});

// 4. Smooth Scroll saat menu navigasi diklik
navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        const targetId = link.getAttribute("href");
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: "smooth" });
        }
    });
});