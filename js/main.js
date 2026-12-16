// ========================================
// HEADER
// ========================================

const header = document.getElementById("header");

const navbar = document.getElementById("navbar");

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.querySelectorAll(".nav-link");

const phone = "5521977617782";

function updateHeader() {

    header.classList.toggle(
        "scrolled",
        window.scrollY > 40
    );

    let current = "inicio";

    navLinks.forEach(link => {

        const section = document.querySelector(
            link.getAttribute("href")
        );

        if (section && section.getBoundingClientRect().top <= 160) {

            current = section.id;

        }

    });

    navLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${current}`
        );

    });

}

window.addEventListener("scroll", updateHeader, {
    passive: true
});

updateHeader();


// ========================================
// MENU MOBILE
// ========================================

function setMenu(open) {

    navbar.classList.toggle("open", open);

    menuToggle.setAttribute("aria-expanded", String(open));

    menuToggle.setAttribute(
        "aria-label",
        open ? "Fechar menu" : "Abrir menu"
    );

    menuToggle.innerHTML = open
        ? '<i class="bx bx-x"></i>'
        : '<i class="bx bx-menu"></i>';

}

menuToggle.addEventListener("click", () => {

    setMenu(!navbar.classList.contains("open"));

});

navLinks.forEach(link => {

    link.addEventListener("click", () => setMenu(false));

});

document.addEventListener("click", event => {

    if (!header.contains(event.target)) {

        setMenu(false);

    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        setMenu(false);

    }

});


// ========================================
// ANIMAÇÕES DE ROLAGEM
// ========================================

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.05
    });

    document.querySelectorAll(
        ".section-heading, .section-content, .section-image, .faq details"
    ).forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}


// ========================================
// MODAIS
// ========================================

document.querySelectorAll(".close-modal").forEach(button => {

    button.addEventListener("click", () => {

        button.closest("dialog").close();

    });

});


// ========================================
// ENCOMENDAS
// ========================================

const orderModal = document.getElementById("orderModal");

const orderForm = document.getElementById("orderForm");

document.getElementById("openOrder").addEventListener("click", () => {

    orderModal.showModal();

});

orderForm.addEventListener("submit", event => {

    event.preventDefault();

    const data = new FormData(orderForm);

    const message = [
        "Olá! Gostaria de solicitar um orçamento.",
        "",
        `Nome: ${data.get("nome")}`,
        `Tamanho: ${data.get("tamanho") || "A definir"}`,
        `Ideia: ${data.get("ideia")}`,
        `Prazo: ${data.get("prazo") || "A combinar"}`
    ].join("\n");

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer"
    );

});
