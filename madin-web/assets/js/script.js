document.addEventListener("DOMContentLoaded", function() {
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    const tombolMenu = document.createElement("div");
    tombolMenu.innerHTML = "☰";
    tombolMenu.style.fontSize = "28px";
    tombolMenu.style.cursor = "pointer";
    tombolMenu.style.display = "none";
    tombolMenu.style.color = "#2e8b57";

    navbar.insertBefore(tombolMenu, navLinks);

    tombolMenu.addEventListener("click", function() {
        if (navLinks.style.display === "none" || navLinks.style.display === "") {
            navLinks.style.display = "flex";
        } else {
            navLinks.style.display = "none";
        }
    });

    function aturTampilanLayar() {
        if (window.innerWidth <= 768) {
            tombolMenu.style.display = "block";
            navLinks.style.display = "none";
            navLinks.style.flexDirection = "column";
            navLinks.style.width = "100%";
            navLinks.style.position = "absolute";
            navLinks.style.top = "70px";
            navLinks.style.left = "0";
            navLinks.style.backgroundColor = "#ffffff";
            navLinks.style.padding = "10px 0";
            navLinks.style.zIndex = "999";
            navLinks.style.boxShadow = "0 4px 5px rgba(0,0,0,0.1)";
        } else {
            tombolMenu.style.display = "none";
            navLinks.style.display = "flex";
            navLinks.style.flexDirection = "row";
            navLinks.style.position = "static";
            navLinks.style.padding = "0";
            navLinks.style.backgroundColor = "transparent";
            navLinks.style.boxShadow = "none";
        }
    }

    aturTampilanLayar();
    window.addEventListener("resize", aturTampilanLayar);

    const gayaTambahan = document.createElement('style');
    gayaTambahan.innerHTML = `
        @media (max-width: 768px) {
            .nav-links li {
                text-align: center;
                margin: 15px 0;
            }
        }
    `;
    document.head.appendChild(gayaTambahan);

    const elemenYangDianimasi = document.querySelectorAll("section, .kartu, .hero-content, .peringatan, .halaman-header, .tabel-biasa, .peta");

    elemenYangDianimasi.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
    });

    function jalankanAnimasiHitung(elemen) {
        elemen.classList.add("sudah-dianimasi");
        const teksAsli = elemen.innerText;
        const targetAngka = parseInt(teksAsli.replace(/[^0-9]/g, ''));
        const simbolTambahan = teksAsli.replace(/[0-9]/g, '');

        if (isNaN(targetAngka)) return;

        let angkaSekarang = 0;
        const durasi = 2000;
        const penambahan = targetAngka / (durasi / 16);

        const timer = setInterval(() => {
            angkaSekarang += penambahan;
            if (angkaSekarang >= targetAngka) {
                elemen.innerText = targetAngka + simbolTambahan;
                clearInterval(timer);
            } else {
                elemen.innerText = Math.floor(angkaSekarang) + simbolTambahan;
            }
        }, 16);
    }

    const pemantau = new IntersectionObserver((elemen) => {
        elemen.forEach((bagian) => {
            if (bagian.isIntersecting) {
                bagian.target.style.opacity = "1";
                bagian.target.style.transform = "translateY(0)";
                
                const elemenAngka = bagian.target.querySelector(".angka-santri");
                if (elemenAngka && !elemenAngka.classList.contains("sudah-dianimasi")) {
                    jalankanAnimasiHitung(elemenAngka);
                }

                pemantau.unobserve(bagian.target);
            }
        });
    }, { threshold: 0.1 });

    elemenYangDianimasi.forEach((el) => {
        pemantau.observe(el);
    });

    const accordions = document.querySelectorAll(".accordion");
    accordions.forEach((acc) => {
        acc.addEventListener("click", function() {
            this.classList.toggle("aktif");
            const panel = this.nextElementSibling;
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
                panel.style.borderBottom = "none";
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
                panel.style.borderBottom = "1px solid #e8e0d5";
            }
        });
    });

    const gambarGaleri = document.querySelectorAll(".foto-galeri");
    const lightbox = document.getElementById("lightbox");
    const isiLightbox = document.getElementById("gambar-lightbox");
    const tutupLightbox = document.querySelector(".tutup-lightbox");

    if (lightbox) {
        gambarGaleri.forEach((gambar) => {
            gambar.addEventListener("click", function() {
                lightbox.style.display = "block";
                isiLightbox.src = this.src;
            });
        });

        tutupLightbox.addEventListener("click", function() {
            lightbox.style.display = "none";
        });

        window.addEventListener("click", function(event) {
            if (event.target == lightbox) {
                lightbox.style.display = "none";
            }
        });
    }
});