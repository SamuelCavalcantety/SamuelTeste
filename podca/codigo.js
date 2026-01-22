document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.05)';
        card.style.transition = '0.3s';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});
const slides = document.querySelectorAll(".slide");
let current = 0;

document.querySelector(".next").onclick = () => {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
};

document.querySelector(".prev").onclick = () => {
    slides[current].classList.remove("active");
    current = (current - 1 + slides.length) % slides.length;
    slides[current].classList.add("active");
};






function scrollCarousel(direction) {
    const carousel = document.getElementById("carousel");
    const scrollAmount = 300;
    carousel.scrollLeft += direction * scrollAmount;
}



function scrollPreview(direction) {
    const carousel = document.getElementById("previewCarousel");
    carousel.scrollLeft += direction * 320;

}



function toggleMenu() {
    document.querySelector('.nav-menu')
        .classList.toggle('active');
}




function scrollImages(direction) {
    const carousel = document.getElementById("imageCarousel");
    carousel.scrollLeft += direction * 320;
}




function scrollVideo(direction) {
    const carousel = document.getElementById("videoCarousel");
    carousel.scrollLeft += direction * 320;
}


function scrollV(direction) {
    const carousel = document.getElementById("videoCa");
    carousel.scrollLeft += direction * 320;
}








