document.addEventListener("DOMContentLoaded", () => {
    const header   = document.querySelector(".site-header");
    const nav      = document.querySelector("#main-nav");
    const openBtn  = document.querySelector(".menu-toggle");
    const closeBtn = document.querySelector(".nav-close");

    if (!nav || !openBtn) return;

    function setMenuOpen(isOpen) {
        nav.classList.toggle("nav-open", isOpen);
        openBtn.setAttribute("aria-expanded", String(isOpen));
    }

    // Άνοιγμα / κλείσιμο από το burger
    openBtn.addEventListener("click", () => {
        const nowOpen = !nav.classList.contains("nav-open");
        setMenuOpen(nowOpen);
    });

    // Κλείσιμο από το Χ μέσα στο panel
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            setMenuOpen(false);
        });
    }

    // SCROLL NAVBAR EFFECT – *μία φορά*, σωστά δομημένο
    window.addEventListener("scroll", () => {
        if (!header) return;
        if (window.scrollY > 20) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
});
