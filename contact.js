document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        formMessage.textContent = '';

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            formMessage.textContent = 'Please fill in all fields.';
            formMessage.style.color = 'red';
            return;
        }

        // Simulate sending message (replace with real backend integration if needed)
        setTimeout(() => {
            formMessage.textContent = 'Thank you for contacting us, ' + name + '!';
            formMessage.style.color = 'green';
            form.reset();
        }, 800);
    });
});
