const slides = [

    {
        image: "img/produtos/tigre.png",
        title: "A fera"
    },

    {
        image: "img/produtos/mike.png",
        title: "King of Pop"
    },

    {
        image: "img/produtos/miranha.png",
        title: "Teias Sobre Telas"
    }

];

const heroImage = document.getElementById("heroImage");

const currentSlide = document.getElementById("currentSlide");

const totalSlides = document.getElementById("totalSlides");

const previousSlide = document.getElementById("previousSlide");

const nextSlide = document.getElementById("nextSlide");

let slideIndex = 0;

let slideTimeout;

totalSlides.textContent = String(slides.length).padStart(2, "0");

function changeSlide(direction) {

    slideIndex = (
        slideIndex + direction + slides.length
    ) % slides.length;

    const slide = slides[slideIndex];

    clearTimeout(slideTimeout);

    heroImage.classList.add("changing");

    slideTimeout = setTimeout(() => {

        heroImage.src = slide.image;

        heroImage.alt = slide.title;

        currentSlide.textContent = String(
            slideIndex + 1
        ).padStart(2, "0");

        heroImage.classList.remove("changing");

    }, 250);

}

previousSlide.addEventListener("click", () => {

    changeSlide(-1);

});

nextSlide.addEventListener("click", () => {

    changeSlide(1);

});


// GESTOS NO CELULAR

let touchStart = 0;

heroImage.addEventListener("touchstart", event => {

    touchStart = event.changedTouches[0].clientX;

}, {
    passive: true
});

heroImage.addEventListener("touchend", event => {

    const difference =
        event.changedTouches[0].clientX - touchStart;

    if (Math.abs(difference) > 50) {

        changeSlide(difference < 0 ? 1 : -1);

    }

}, {
    passive: true
});
