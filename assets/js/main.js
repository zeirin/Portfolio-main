// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', open);
        menuToggle.textContent = open ? 'Close' : 'Menu';
    });
}

// Contact form: opens the visitor's email app with the message filled in
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = contactForm.name.value.trim();
        const email = contactForm.email.value.trim();
        const subject = contactForm.subject.value.trim();
        const message = contactForm.message.value.trim();

        const body = `${message}\n\n— ${name} (${email})`;
        window.location.href =
            'mailto:victoriousdog@gmail.com' +
            '?subject=' + encodeURIComponent(subject) +
            '&body=' + encodeURIComponent(body);
    });
}

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
