// ========================================
// FIÃES ARTES V2.1
// CATÁLOGO, GALERIA E FAVORITOS
// ========================================


// ========================================
// CADASTRO DE PRODUTOS
// ========================================

const products = [

    {
        id: 1,
        name: "BLUETHERFLY",
        image: "img/galeria/borboleta.jpeg",
        category: "animais",
        price: null,
        description: "Pintura artesanal de uma borboleta azul."
    },

    {
        id: 2,
        name: "Tucano",
        image: "img/galeria/tucano.jpeg",
        category: "animais",
        price: null,
        description: "Pintura artesanal de um tucano."
    },

    {
        id: 3,
        name: "Encontro",
        image: "img/galeria/gato.jpeg",
        category: "animais",
        price: null,
        description: "Pintura de um gato e uma borboleta."
    },

    {
        id: 4,
        name: "A fera",
        image: "img/produtos/tigre.png",
        category: "animais",
        price: 270,
        description: "Tinta acrílica • 27 × 35 cm"
    },

    {
        id: 5,
        name: "King of Pop",
        image: "img/produtos/mike.png",
        category: "personalizados",
        price: 300,
        description: "Tinta acrílica • 30 × 40 cm"
    },

    {
        id: 6,
        name: "Teias Sobre Telas",
        image: "img/produtos/miranha.png",
        category: "personalizados",
        price: 300,
        description: "Tinta acrílica • 30 × 40 cm"
    },

    {
        id: 7,
        name: "Noite Estrelada",
        image: "img/categorias/noiteestrelada.png",
        category: "repinturas",
        price: null,
        description: "Releitura artesanal de Noite Estrelada."
    },

    {
        id: 8,
        name: "BOLSA DA MÃE",
        image: "img/categorias/bolsa da mae.png",
        category: "religioso",
        price: null,
        description: "Bolsa com pintura religiosa artesanal."
    },

    {
        id: 9,
        name: "Retrato Pet",
        image: "img/hero/encomenda.png",
        category: "personalizados",
        price: null,
        description: "Pintura personalizada do seu animal."
    }

];


// ========================================
// ELEMENTOS
// ========================================

const productsGrid = document.getElementById("productsGrid");

const showAll = document.getElementById("showAll");

const catalogTools = document.getElementById("catalogTools");

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const sortProducts = document.getElementById("sortProducts");

const favoriteCount = document.getElementById("favoriteCount");

const favoriteButton = document.getElementById("favoriteButton");

const emptyProducts = document.getElementById("emptyProducts");

const collection = document.getElementById("colecao");

const collectionTitle = collection.querySelector("h2");

const artModal = document.getElementById("artModal");


// ========================================
// ESTADO DO CATÁLOGO
// ========================================

let expanded = false;

let favoritesOnly = false;

let favorites = [];


// ========================================
// RECUPERAR FAVORITOS
// ========================================

try {

    const saved = JSON.parse(
        localStorage.getItem("fiaesFavorites") || "[]"
    );

    if (Array.isArray(saved)) {

        favorites = [...new Set(saved)].filter(id =>

            products.some(product => product.id === id)

        );

    }

} catch {

    favorites = [];

}


// ========================================
// FORMATAR PREÇO
// ========================================

function formatPrice(price) {

    if (price === null) {

        return "Sob consulta";

    }

    return price.toLocaleString("pt-BR", {

        style: "currency",
        currency: "BRL"

    });

}


// ========================================
// NORMALIZAR PESQUISA
// ========================================

function normalizeText(value) {

    return value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

}


// ========================================
// ATUALIZAR CONTADOR DE FAVORITOS
// ========================================

function updateFavoritesUI() {

    favoriteCount.textContent = favorites.length;

    favoriteCount.hidden = favorites.length === 0;

    favoriteButton.setAttribute(
        "aria-pressed",
        String(favoritesOnly)
    );

    favoriteButton.setAttribute(
        "aria-label",
        favoritesOnly
            ? "Voltar à coleção"
            : `Ver favoritos (${favorites.length})`
    );

    const icon = favoriteButton.querySelector("i");

    if (icon) {

        icon.className = favoritesOnly
            ? "bx bxs-heart"
            : "bx bx-heart";

    }

    favoriteButton.classList.toggle(
        "active",
        favoritesOnly
    );

}


// ========================================
// RENDERIZAR CATÁLOGO
// ========================================

function renderProducts() {

    let filtered = [...products];


    // FAVORITOS

    if (favoritesOnly) {

        filtered = filtered.filter(product =>

            favorites.includes(product.id)

        );

    }


    // OBRAS EM DESTAQUE

    if (!expanded && !favoritesOnly) {

        filtered = filtered.slice(0, 3);

    }


    // FILTROS E PESQUISA

    if (expanded && !favoritesOnly) {

        const search = normalizeText(searchInput.value);

        filtered = filtered.filter(product => {

            const name = normalizeText(product.name);

            const description = normalizeText(
                product.description
            );

            return (

                name.includes(search) ||
                description.includes(search)

            );

        });


        // FILTRAR POR CATEGORIA

        if (categoryFilter.value !== "all") {

            filtered = filtered.filter(product =>

                product.category === categoryFilter.value

            );

        }


        // ORDENAÇÃO POR PREÇO

        if (sortProducts.value !== "default") {

            filtered.sort((a, b) => {

                if (a.price === null && b.price === null) {

                    return 0;

                }

                if (a.price === null) return 1;

                if (b.price === null) return -1;

                return sortProducts.value === "asc"
                    ? a.price - b.price
                    : b.price - a.price;

            });

        }

    }


    // GERAR CARDS DOS PRODUTOS

    productsGrid.innerHTML = filtered.map(product => {

        const saved = favorites.includes(product.id);

        return `

            <article class="product-card">

                <div class="product-image">

                    <button
                        type="button"
                        class="product-open"
                        data-open="${product.id}"
                        aria-label="Ver ${product.name}">

                        <img
                            src="${product.image}"
                            alt="${product.name}"
                            loading="lazy">

                    </button>

                    <button
                        type="button"
                        class="save-product ${saved ? "saved" : ""}"
                        data-save="${product.id}"
                        aria-pressed="${saved}"
                        aria-label="${saved ? "Remover dos favoritos" : "Favoritar"} ${product.name}">

                        <i class="bx ${saved ? "bxs-heart" : "bx-heart"}"></i>

                    </button>

                </div>

                <div class="product-info">

                    <h3>

                        ${product.name}

                    </h3>

                    <p>

                        ${product.description}

                    </p>

                    <div class="product-bottom">

                        <span class="price">

                            ${formatPrice(product.price)}

                        </span>

                        <button
                            type="button"
                            class="text-link"
                            data-open="${product.id}">

                            Ver detalhes ↗

                        </button>

                    </div>

                </div>

            </article>

        `;

    }).join("");


    // RESULTADO VAZIO

    emptyProducts.hidden = filtered.length !== 0;

    emptyProducts.textContent = favoritesOnly
        ? "Você ainda não adicionou nenhuma obra aos favoritos."
        : "Nenhuma obra encontrada.";


    // FERRAMENTAS DO CATÁLOGO

    catalogTools.hidden = !expanded || favoritesOnly;


    // TÍTULO DA SEÇÃO

    collectionTitle.textContent = favoritesOnly
        ? "Meus favoritos"
        : expanded
            ? "Nossa coleção"
            : "Obras em destaque";


    // BOTÃO PRINCIPAL

    showAll.textContent = favoritesOnly
        ? "Ver coleção ↗"
        : expanded
            ? "Ver menos ↑"
            : "Ver todas ↗";


    // ATUALIZAR FAVORITOS

    updateFavoritesUI();

}


// ========================================
// LIMPAR FILTROS
// ========================================

function clearFilters() {

    searchInput.value = "";

    categoryFilter.value = "all";

    sortProducts.value = "default";

}


// ========================================
// RESTAURAR COLEÇÃO
// ========================================

function restoreCollection() {

    favoritesOnly = false;

    expanded = true;

    clearFilters();

    renderProducts();

}


// ========================================
// ADICIONAR E REMOVER FAVORITOS
// ========================================

function toggleFavorite(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const alreadySaved = favorites.includes(id);

    if (alreadySaved) {

        favorites = favorites.filter(item => item !== id);

    } else {

        favorites.push(id);

    }

    let persisted = true;

    try {

        localStorage.setItem(
            "fiaesFavorites",
            JSON.stringify(favorites)
        );

    } catch {

        persisted = false;

    }

    renderProducts();


    // NOTIFICAÇÕES

    if (!persisted) {

        showToast(
            "Alteração válida apenas nesta sessão.",
            "bx-info-circle"
        );

    } else if (alreadySaved) {

        showToast(
            "Obra removida dos favoritos.",
            "bx-heart"
        );

    } else {

        showToast(
            "Obra adicionada aos favoritos!",
            "bxs-heart"
        );

    }

}


// ========================================
// BOTÃO DE FAVORITOS DO HEADER
// ========================================

favoriteButton.addEventListener("click", () => {

    closeMenu();

    if (favoritesOnly) {

        restoreCollection();

    } else {

        favoritesOnly = true;

        expanded = false;

        clearFilters();

        renderProducts();

    }

    collection.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

});


// ========================================
// LINKS DA COLEÇÃO
// ========================================

document.querySelectorAll('a[href="#colecao"]')
    .forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            closeMenu();

            restoreCollection();

            collection.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

            history.replaceState(
                null,
                "",
                "#colecao"
            );

        });

    });


// ========================================
// BOTÃO VER TODAS
// ========================================

showAll.addEventListener("click", () => {

    if (favoritesOnly) {

        restoreCollection();

    } else {

        expanded = !expanded;

        clearFilters();

        renderProducts();

    }

    collection.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

});


// ========================================
// EVENTOS DE PESQUISA E FILTROS
// ========================================

searchInput.addEventListener(
    "input",
    renderProducts
);

categoryFilter.addEventListener(
    "change",
    renderProducts
);

sortProducts.addEventListener(
    "change",
    renderProducts
);


// ========================================
// ABRIR DETALHES DA OBRA
// ========================================

function openArtwork(product) {

    if (!product) return;

    const image = document.getElementById("modalImage");

    const title = document.getElementById("modalTitle");

    const description = document.getElementById(
        "modalDescription"
    );

    const whatsapp = document.getElementById(
        "modalWhatsApp"
    );

    image.src = product.image;

    image.alt = product.name;

    title.textContent = product.name;

    description.textContent =
        `${product.description} • ${formatPrice(product.price)}`;


    // MENSAGEM PERSONALIZADA DO WHATSAPP

    const message = [

        "Olá! Conheci a Fiães Artes pelo site.",

        "",

        `Tenho interesse na obra *${product.name}*.`,

        "",

        "Gostaria de receber mais informações."

    ].join("\n");

    whatsapp.href =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;


    // ABRIR MODAL

    artModal.showModal();

    artModal.scrollTop = 0;

    document.body.classList.add("modal-open");

}


// ========================================
// EVENTOS DOS CARDS
// ========================================

productsGrid.addEventListener("click", event => {

    const saveButton = event.target.closest("[data-save]");

    const openButton = event.target.closest("[data-open]");


    // FAVORITAR OBRA

    if (saveButton) {

        const id = Number(saveButton.dataset.save);

        toggleFavorite(id);

        const updatedButton = productsGrid.querySelector(
            `[data-save="${id}"]`
        );

        if (updatedButton) {

            updatedButton.focus({

                preventScroll: true

            });

        }

        return;

    }


    // ABRIR DETALHES

    if (openButton) {

        const product = products.find(item =>

            item.id === Number(openButton.dataset.open)

        );

        openArtwork(product);

    }

});


// ========================================
// PINTURA CLICÁVEL NO HERO
// ========================================

const bannerImage = document.getElementById("heroImage");

bannerImage.style.cursor = "pointer";

bannerImage.setAttribute("role", "button");

bannerImage.setAttribute("tabindex", "0");


function openBannerArtwork() {

    const currentImage = bannerImage.getAttribute("src");

    const product = products.find(item =>

        item.image === currentImage

    );

    if (product) {

        openArtwork(product);

    }

}


// CLIQUE NA PINTURA

bannerImage.addEventListener(
    "click",
    openBannerArtwork
);


// ACESSIBILIDADE PELO TECLADO

bannerImage.addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        openBannerArtwork();

    }

});


// ========================================
// GALERIA DE OBRAS
// ========================================

const gallery = [

    ["zootopia.jpeg", "Zootopia"],

    ["dalmata.jpeg", "Dálmata"],

    ["gato.jpeg", "Gato e borboleta"],

    ["tucano.jpeg", "Tucano"],

    ["senna.jpeg", "OLHAR DE CAMPEÃO"],

    ["jack.jpeg", "Retrato de Jack"],

    ["flores.jpeg", "Flores"],

    ["lago.jpeg", "Lago"],

    ["piriquitos.jpeg", "Pássaros"]

];


// ========================================
// RENDERIZAR GALERIA
// ========================================

const galleryGrid = document.getElementById("galleryGrid");

gallery.forEach(([file, title]) => {

    const button = document.createElement("button");

    button.type = "button";

    button.className = "gallery-item";

    button.setAttribute(
        "aria-label",
        `Ampliar ${title}`
    );


    // CRIAR IMAGEM

    const image = document.createElement("img");

    image.src = `img/galeria/${file}`;

    image.alt = title;

    image.loading = "lazy";

    button.appendChild(image);


    // ABRIR IMAGEM EM MODAL

    button.addEventListener("click", () => {

        openArtwork({

            name: title,

            image: image.src,

            description:
                "Consulte a possibilidade de uma obra semelhante",

            price: null

        });

    });

    galleryGrid.appendChild(button);

});


// ========================================
// INICIALIZAÇÃO
// ========================================

if (window.location.hash === "#colecao") {

    expanded = true;

}

renderProducts();

console.log("Catálogo da Fiães Artes carregado.");
