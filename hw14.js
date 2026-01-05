const slides = document.querySelectorAll('.slide');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const dotsContainer = document.querySelector('.dots');

let index = 0;

slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');

    dot.addEventListener('click', () => {
        index = i;
        updateSlider();
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateSlider() {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[index].classList.add('active');
    dots[index].classList.add('active');

    prev.style.display = index === 0 ? 'none' : 'block';
    next.style.display = index === slides.length - 1 ? 'none' : 'block';
}

next.addEventListener('click', () => {
    if (index < slides.length - 1) {
        index++;
        updateSlider();
    }
});

prev.addEventListener('click', () => {
    if (index > 0) {
        index--;
        updateSlider();
    }
});

updateSlider();
