// ========================================
// FIÃES ARTES V2.1
// JAVASCRIPT PRINCIPAL
// ========================================


// ========================================
// ELEMENTOS
// ========================================

const header = document.getElementById("header");

const navbar = document.getElementById("navbar");

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.querySelectorAll(".nav-link");

const phone = "5521977617782";


// ========================================
// HEADER DINÂMICO
// ========================================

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

        if (
            section &&
            section.getBoundingClientRect().top <= 160
        ) {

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

function openMenu() {

    navbar.classList.add("open");

    menuToggle.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");

    menuToggle.setAttribute("aria-label", "Fechar menu");

    menuToggle.innerHTML = '<i class="bx bx-x"></i>';

}

function closeMenu() {

    navbar.classList.remove("open");

    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Abrir menu");

    menuToggle.innerHTML = '<i class="bx bx-menu"></i>';

}

menuToggle.addEventListener("click", event => {

    event.preventDefault();

    event.stopPropagation();

    if (navbar.classList.contains("open")) {

        closeMenu();

    } else {

        openMenu();

    }

});


// FECHAR AO SELECIONAR UMA SEÇÃO

navLinks.forEach(link => {

    link.addEventListener("click", closeMenu);

});


// FECHAR AO CLICAR FORA

document.addEventListener("click", event => {

    if (
        navbar.classList.contains("open") &&
        !navbar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        closeMenu();

    }

});


// FECHAR COM ESC

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        navbar.classList.contains("open")
    ) {

        closeMenu();

        menuToggle.focus();

    }

});


// FECHAR AO VOLTAR PARA DESKTOP

window.addEventListener("resize", () => {

    if (
        window.innerWidth > 900 &&
        navbar.classList.contains("open")
    ) {

        closeMenu();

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
// SISTEMA DE NOTIFICAÇÕES
// ========================================

const toast = document.createElement("div");

toast.className = "toast";

toast.setAttribute("role", "status");

toast.setAttribute("aria-live", "polite");

document.body.appendChild(toast);

let toastTimer;

function showToast(message, iconClass = "bxs-heart") {

    clearTimeout(toastTimer);

    toast.replaceChildren();

    const icon = document.createElement("i");

    icon.className = `bx ${iconClass}`;

    const text = document.createElement("span");

    text.textContent = message;

    toast.append(icon, text);

    toast.classList.add("show");

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2800);

}


// ========================================
// MODAIS
// ========================================

const dialogs = document.querySelectorAll("dialog");

dialogs.forEach(dialog => {

    const closeButton = dialog.querySelector(".close-modal");

    if (closeButton) {

        closeButton.addEventListener("click", () => {

            dialog.close();

        });

    }

    // FECHAR AO CLICAR FORA DO MODAL

    dialog.addEventListener("click", event => {

        if (event.target !== dialog) return;

        const rect = dialog.getBoundingClientRect();

        const outside =

            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {

            dialog.close();

        }

    });

    // RESTAURAR ROLAGEM

    dialog.addEventListener("close", () => {

        if (!document.querySelector("dialog[open]")) {

            document.body.classList.remove("modal-open");

        }

    });

});


// ========================================
// ENCOMENDAS PERSONALIZADAS
// ========================================

const orderModal = document.getElementById("orderModal");

const orderForm = document.getElementById("orderForm");

const openOrder = document.getElementById("openOrder");

openOrder.addEventListener("click", () => {

    closeMenu();

    orderModal.showModal();

    document.body.classList.add("modal-open");

});


// DATA MÍNIMA PARA ENCOMENDA

const deadlineInput = orderForm.querySelector(
    'input[name="prazo"]'
);

if (deadlineInput) {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    deadlineInput.min = `${year}-${month}-${day}`;

}


// ========================================
// ENVIAR ORÇAMENTO PARA O WHATSAPP
// ========================================

orderForm.addEventListener("submit", event => {

    event.preventDefault();

    const data = new FormData(orderForm);

    const name = String(data.get("nome") || "").trim();

    const size = String(data.get("tamanho") || "").trim();

    const idea = String(data.get("ideia") || "").trim();

    const deadline = String(data.get("prazo") || "");

    if (!name || !idea) {

        const invalidField = !name
            ? orderForm.elements.nome
            : orderForm.elements.ideia;

        invalidField.setCustomValidity(
            "Preencha este campo."
        );

        invalidField.reportValidity();

        invalidField.addEventListener("input", () => {

            invalidField.setCustomValidity("");

        }, { once: true });

        return;

    }

    const formattedDeadline = deadline
        ? deadline.split("-").reverse().join("/")
        : "A combinar";

    const message = [

        "Olá! Conheci a Fiães Artes pelo site.",
        "",
        "*Gostaria de solicitar um orçamento.*",
        "",
        `*Nome:* ${name}`,
        `*Tamanho:* ${size || "A definir"}`,
        `*Ideia:* ${idea}`,
        `*Prazo desejado:* ${formattedDeadline}`,
        "",
        "Aguardo mais informações!"

    ].join("\n");

    const url =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(
        url,
        "_blank",
        "noopener,noreferrer"
    );

});


// ========================================
// INICIALIZAÇÃO
// ========================================

console.log("Fiães Artes V2.1 carregada.");
