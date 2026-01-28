document.addEventListener('DOMContentLoaded', () => {
  // Slider
  const slidesContainer = document.querySelector('.slides');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  const dotsContainer = document.getElementById('slider-dots');
  let index = 0; let autoTimer = null; const interval = 5000;

  // Build dots
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.className = 'slider-dot';
    b.setAttribute('aria-label', `Go to slide ${i+1}`);
    b.addEventListener('click', () => { goTo(i); });
    dotsContainer.appendChild(b);
  });

  const dots = dotsContainer.querySelectorAll('.slider-dot');

  function update() {
    slidesContainer.style.transform = `translateX(-${index*100}%)`;
    dots.forEach((d, i)=> d.classList.toggle('active', i===index));
  }

  function next() { index = (index+1) % slides.length; update(); }
  function prev() { index = (index-1+slides.length) % slides.length; update(); }
  function goTo(i){ index = i%slides.length; update(); }

  nextBtn.addEventListener('click', ()=>{ next(); resetAuto(); });
  prevBtn.addEventListener('click', ()=>{ prev(); resetAuto(); });

  // Auto-play
  function startAuto(){ autoTimer = setInterval(next, interval); }
  function stopAuto(){ clearInterval(autoTimer); }
  function resetAuto(){ stopAuto(); startAuto(); }

  document.querySelector('.slider').addEventListener('mouseenter', stopAuto);
  document.querySelector('.slider').addEventListener('mouseleave', startAuto);

  // Touch support
  let startX = 0;
  slidesContainer.addEventListener('touchstart', e => { startX = e.touches[0].clientX; stopAuto(); });
  slidesContainer.addEventListener('touchend', e => { const diff = (e.changedTouches[0].clientX - startX); if (diff > 50) prev(); else if (diff < -50) next(); resetAuto(); });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => { if(e.key === 'ArrowLeft') prev(); if(e.key === 'ArrowRight') next(); });

  // Init
  update(); startAuto();

  // Mobile nav toggle (with close-on-link)
  const hamburger = document.querySelector('.hamburger');
  const mainNav = document.querySelector('.main-nav');
  const navLinks = document.querySelectorAll('.nav-links a');

  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', (!expanded).toString());
    mainNav.classList.toggle('open');
  });

  // Close mobile nav when a link is clicked
  navLinks.forEach(link => link.addEventListener('click', () => {
    if (mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded','false');
    }
  }));

  // Scroll reveal for elements with .reveal
  const reveals = document.querySelectorAll('.reveal');
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    // If user prefers reduced motion, reveal everything immediately without animations
    reveals.forEach(r => r.classList.add('in-view'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12});
    reveals.forEach((r, i) => {
      // add stagger delay for service cards
      if (r.classList.contains('service-card')) r.style.transitionDelay = `${i * 80}ms`;
      observer.observe(r);
    });
  }

  // Staggered animation for About section: left content then right image
  const aboutSection = document.querySelector('.about-section');
  if (aboutSection) {
    if (prefersReduced) {
      const left = aboutSection.querySelector('.about-content');
      const right = aboutSection.querySelector('.about-image');
      if (left) left.classList.add('in-view');
      if (right) right.classList.add('in-view');
    } else {
      const seqObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const left = aboutSection.querySelector('.about-content');
            const right = aboutSection.querySelector('.about-image');
            if (left) left.classList.add('in-view');
            if (right) setTimeout(() => right.classList.add('in-view'), 200);
            seqObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      seqObserver.observe(aboutSection);
    }
  }

  // Gallery Filter Buttons
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryRows = document.querySelectorAll('.gallery-row');
  
  if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        // Hide all rows
        galleryRows.forEach(row => row.style.display = 'none');
        
        // Show selected row
        const rowFilter = button.getAttribute('data-filter');
        const selectedRow = document.querySelector(`[data-row="${rowFilter}"]`);
        if (selectedRow) {
          selectedRow.style.display = 'grid';
        }
      });
    });
  }

  // Gallery Item Click - Open Modal
  const galleryItems = document.querySelectorAll('.gallery-item');
  const imageModal = document.getElementById('imageModal');
  const modalClose = document.querySelector('.modal-close');

  if (galleryItems.length > 0) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.getAttribute('data-title') || 'Photo';
        const location = item.getAttribute('data-location') || 'Location TBD';
        const charges = item.getAttribute('data-charges') || '25000';
        const discount = item.getAttribute('data-discount') || '10%';
        const feedback = item.getAttribute('data-feedback') || 'Great experience!';
        const likes = item.getAttribute('data-likes') || '0';

        document.getElementById('modalImage').src = img.src;
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalLocation').textContent = location + ', Pakistan';
        document.getElementById('modalCharges').textContent = 'PKR ' + charges.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        document.getElementById('modalDiscount').textContent = discount + ' off';
        document.getElementById('modalFeedback').textContent = feedback;
        document.getElementById('modalLikes').textContent = likes + ' people liked this';

        imageModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });
  }

  // Close Modal
  if (modalClose) {
    modalClose.addEventListener('click', () => {
      imageModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  }

  // Close modal when clicking outside
  if (imageModal) {
    imageModal.addEventListener('click', (e) => {
      if (e.target === imageModal) {
        imageModal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && imageModal.classList.contains('active')) {
        imageModal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  }
});
