// Gallery Page JavaScript

// Filter gallery items
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    const filters = document.querySelectorAll('.gallery-filter');
    
    // Update filter buttons
    filters.forEach(filter => {
        filter.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter items
    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
            }, 50);
        } else {
            item.style.opacity = '0';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// Initialize gallery on page load
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers for gallery items (lightbox can be added here)
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // Open lightbox or expand image
            const img = this.querySelector('img');
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
            `;
            
            const imgContainer = document.createElement('div');
            imgContainer.style.cssText = `
                position: relative;
                max-width: 90%;
                max-height: 90%;
            `;
            
            const largeImg = document.createElement('img');
            largeImg.src = img.src;
            largeImg.style.cssText = `
                max-width: 100%;
                max-height: 100%;
                border-radius: 10px;
            `;
            
            const closeBtn = document.createElement('button');
            closeBtn.innerHTML = '&times;';
            closeBtn.style.cssText = `
                position: absolute;
                top: -30px;
                right: 0;
                background: none;
                border: none;
                color: white;
                font-size: 2rem;
                cursor: pointer;
            `;
            
            closeBtn.addEventListener('click', () => {
                modal.remove();
            });
            
            imgContainer.appendChild(largeImg);
            imgContainer.appendChild(closeBtn);
            modal.appendChild(imgContainer);
            document.body.appendChild(modal);
            
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.remove();
                }
            });
        });
    });
});
