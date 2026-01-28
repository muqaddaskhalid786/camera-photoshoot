// About Page Animations & Slider
const sliderImages = [
  'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1465101178521-c1a9136a3b41?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1465101178521-c1a9136a3b41?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80'
];

let currentSlide = 0;
let sliderInterval;

function renderSlider() {
  const track = document.querySelector('.slider-track');
  if (!track) return;
  track.innerHTML = sliderImages.map(src => `<img class="slider-img" src="${src}" alt="Slider Image">`).join('');
  track.style.transform = `translateX(-${currentSlide * 240}px)`;
}

function nextSlide() {
  if (currentSlide < sliderImages.length - 4) currentSlide++;
  else currentSlide = 0;
  renderSlider();
}
function prevSlide() {
  if (currentSlide > 0) currentSlide--;
  else currentSlide = sliderImages.length - 4;
  renderSlider();
}

function startAutoplay() {
  sliderInterval = setInterval(nextSlide, 2000);
}
function stopAutoplay() {
  clearInterval(sliderInterval);
}

// Scroll Animation
function handleScrollAnimation() {
  const lefts = document.querySelectorAll('.animate-left');
  const rights = document.querySelectorAll('.animate-right');
  const ups = document.querySelectorAll('.animate-up');
  const triggerBottom = window.innerHeight * 0.85;
  [...lefts, ...rights, ...ups].forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add('in-view');
    }
  });
}

document.addEventListener('DOMContentLoaded', function() {
  renderSlider();
  document.querySelector('.slider-btn.left').addEventListener('click', prevSlide);
  document.querySelector('.slider-btn.right').addEventListener('click', nextSlide);
  startAutoplay();
  document.querySelector('.slider-wrapper').addEventListener('mouseenter', stopAutoplay);
  document.querySelector('.slider-wrapper').addEventListener('mouseleave', startAutoplay);

  // Add animation classes
  document.querySelectorAll('.about-content').forEach(el => el.classList.add('animate-left'));
  document.querySelectorAll('.about-img').forEach(el => el.classList.add('animate-right'));
  document.querySelectorAll('.journey-heading').forEach(el => el.classList.add('animate-up'));
  document.querySelectorAll('.timeline-row').forEach((el, i) => el.classList.add(i % 2 === 0 ? 'animate-left' : 'animate-right'));
  document.querySelectorAll('.team-heading').forEach(el => el.classList.add('animate-up'));
  document.querySelectorAll('.team-card').forEach((el, i) => el.classList.add(i % 2 === 0 ? 'animate-left' : 'animate-right'));

  handleScrollAnimation();
  window.addEventListener('scroll', handleScrollAnimation);
});
