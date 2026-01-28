// Services Page Animation
function handleScrollAnimation() {
  document.querySelectorAll('.service-card').forEach(el => {
    const triggerBottom = window.innerHeight * 0.85;
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add('in-view');
    }
  });
}

document.addEventListener('DOMContentLoaded', function() {
  handleScrollAnimation();
  window.addEventListener('scroll', handleScrollAnimation);
});
