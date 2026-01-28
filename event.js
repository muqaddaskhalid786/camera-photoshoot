document.addEventListener('DOMContentLoaded', function() {
  // Animate headings from top
  document.querySelectorAll('.event-heading, .charges-heading').forEach(function(heading) {
    heading.classList.add('slide-down');
  });

  // Animate event cards from bottom
  document.querySelectorAll('.event-card, .charge-card').forEach(function(card, i) {
    setTimeout(function() {
      card.classList.add('slide-up');
    }, 100 * i);
  });
});
