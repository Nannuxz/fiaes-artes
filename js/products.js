// ========================================
// CADASTRO DE OBRAS
// ========================================

const products = [

    {
        id: 1,
        name: "Borboleta Azul",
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
        name: "Nossa Senhora",
        image: "img/categorias/bolsa da mae.png",
        category: "religioso",
        price: null,
        description: "Pintura religiosa personalizada."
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

let expanded = false;

let favoritesOnly = false;

let favorites = [];

try {

    const saved = JSON.parse(
        localStorage.getItem("fiaesFavorites") || "[]"
    );

    if (Array.isArray(saved)) {

        favorites = saved.filter(id =>
            products.some(product => product.id === id)
        );

    }

} catch {

    favorites = [];

}


// ========================================
// FORMATAÇÃO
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

function normalizeText(value) {

    return value.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

}


// ========================================
// RENDERIZAÇÃO
// ========================================

function renderProducts() {

    let filtered = [...products];

    if (favoritesOnly) {

        filtered = filtered.filter(product =>
            favorites.includes(product.id)
        );

    }

    if (!expanded && !favoritesOnly) {

        filtered = filtered.slice(0, 3);

    }

    if (expanded) {

        const search = normalizeText(searchInput.value);

        filtered = filtered.filter(product =>
            normalizeText(product.name).includes(search)
        );

        if (categoryFilter.value !== "all") {

            filtered = filtered.filter(product =>
                product.category === categoryFilter.value
            );

        }

        if (sortProducts.value !== "default") {

            filtered.sort((a, b) => {

                if (a.price === null && b.price === null) return 0;

                if (a.price === null) return 1;

                if (b.price === null) return -1;

                return sortProducts.value === "asc"
                    ? a.price - b.price
                    : b.price - a.price;

            });

        }

    }

    productsGrid.innerHTML = filtered.map(product => {

        const saved = favorites.includes(product.id);

        return `

            <article class="product-card">

                <div class="product-image">

                    <button class="product-open"
                        data-open="${product.id}"
                        aria-label="Ver ${product.name}">

                        <img
                            src="${product.image}"
                            alt="${product.name}"
                            loading="lazy">

                    </button>

                    <button
                        class="save-product ${saved ? "saved" : ""}"
                        data-save="${product.id}"
                        aria-pressed="${saved}"
                        aria-label="Favoritar ${product.name}">

                        <i class="bx ${saved ? "bxs-heart" : "bx-heart"}"></i>

                    </button>

                </div>

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p>${product.description}</p>

                    <div class="product-bottom">

                        <span class="price">

                            ${formatPrice(product.price)}

                        </span>

                        <button class="text-link"
                            data-open="${product.id}">

                            Ver detalhes ↗

                        </button>

                    </div>

                </div>

            </article>

        `;

    }).join("");

    emptyProducts.hidden = filtered.length !== 0;

    emptyProducts.textContent = favoritesOnly && !favorites.length
        ? "Você ainda não adicionou nenhuma obra aos favoritos."
        : "Nenhuma obra encontrada.";

    favoriteCount.textContent = favorites.length;

    favoriteCount.hidden = favorites.length === 0;

    catalogTools.hidden = !expanded;

    showAll.textContent = favoritesOnly
        ? "Ver coleção ↗"
        : expanded
            ? "Ver menos ↑"
            : "Ver todas ↗";

    document.querySelector(".collection h2").textContent =
        favoritesOnly
            ? "Meus favoritos"
            : expanded
                ? "Nossa coleção"
                : "Obras em destaque";

}


// ========================================
// FAVORITOS
// ========================================

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(item => item !== id);

    } else {

        favorites.push(id);

    }

    try {

        localStorage.setItem(
            "fiaesFavorites",
            JSON.stringify(favorites)
        );

    } catch {

        // Mantém os favoritos durante a sessão.

    }

    renderProducts();

}

favoriteButton.addEventListener("click", () => {

    favoritesOnly = !favoritesOnly;

    expanded = false;

    renderProducts();

    document.getElementById("colecao").scrollIntoView();

});


// ========================================
// FILTROS
// ========================================

showAll.addEventListener("click", () => {

    if (favoritesOnly) {

        favoritesOnly = false;

        expanded = true;

    } else {

        expanded = !expanded;

    }

    searchInput.value = "";

    categoryFilter.value = "all";

    sortProducts.value = "default";

    renderProducts();

});

searchInput.addEventListener("input", renderProducts);

categoryFilter.addEventListener("change", renderProducts);

sortProducts.addEventListener("change", renderProducts);


// ========================================
// MODAL DA OBRA
// ========================================

const artModal = document.getElementById("artModal");

function openArtwork(product) {

    const image = document.getElementById("modalImage");

    image.src = product.image;
    image.alt = product.name;

    document.getElementById("modalTitle").textContent =
        product.name;

    document.getElementById("modalDescription").textContent =
        `${product.description} • ${formatPrice(product.price)}`;

    const message =
        `Olá! Vi a obra "${product.name}" no site da Fiães Artes e gostaria de mais informações.`;

    document.getElementById("modalWhatsApp").href =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    artModal.showModal();

}

productsGrid.addEventListener("click", event => {

    const saveButton = event.target.closest("[data-save]");

    const openButton = event.target.closest("[data-open]");

    if (saveButton) {

        toggleFavorite(Number(saveButton.dataset.save));

        return;

    }

    if (openButton) {

        const product = products.find(item =>
            item.id === Number(openButton.dataset.open)
        );

        if (product) openArtwork(product);

    }

});


// ========================================
// GALERIA
// ========================================

const gallery = [

    ["zootopia.jpeg", "Zootopia"],
    ["dalmata.jpeg", "Dálmata"],
    ["gato.jpeg", "Gato e borboleta"],
    ["tucano.jpeg", "Tucano"],
    ["senna.jpeg", "Ayrton Senna"],
    ["jack.jpeg", "Retrato de Jack"],
    ["flores.jpeg", "Flores"],
    ["lago.jpeg", "Lago"],
    ["piriquitos.jpeg", "Pássaros"]

];

const galleryGrid = document.getElementById("galleryGrid");

gallery.forEach(([file, title]) => {

    const button = document.createElement("button");

    button.className = "gallery-item";

    button.setAttribute("aria-label", `Ampliar ${title}`);

    const image = document.createElement("img");

    image.src = `img/galeria/${file}`;

    image.alt = title;

    image.loading = "lazy";

    button.appendChild(image);

    button.addEventListener("click", () => {

        openArtwork({

            name: title,
            image: image.src,
            description: "Consulte a possibilidade de uma obra semelhante",
            price: null

        });

    });

    galleryGrid.appendChild(button);

});

renderProducts();
