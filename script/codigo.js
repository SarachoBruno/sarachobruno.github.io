// Navegación móvil
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// Scroll suave para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Texto dinámico del hero
const typingText = document.getElementById('typingText');

if (typingText) {
    const phrases = [
        'Backend en Java',
        'Spring Boot Developer',
        'Creador de APIs REST'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeLoop() {
        const phrase = phrases[phraseIndex];

        if (!deleting) {
            charIndex++;
            typingText.textContent = phrase.slice(0, charIndex);

            if (charIndex === phrase.length) {
                deleting = true;
                setTimeout(typeLoop, 1800);
                return;
            }
        } else {
            charIndex--;
            typingText.textContent = phrase.slice(0, charIndex);

            if (charIndex === 0) {
                deleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
            }
        }

        setTimeout(typeLoop, deleting ? 45 : 80);
    }

    setTimeout(typeLoop, 700);
}

// Animaciones al entrar en pantalla
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(element => observer.observe(element));
} else {
    revealElements.forEach(element => element.classList.add('visible'));
}

// Marcar sección activa en el menú
const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav-links a');

if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            navItems.forEach(item => item.classList.remove('active'));

            const activeLink = document.querySelector(
                `.nav-links a[href="#${entry.target.id}"]`
            );

            if (activeLink) activeLink.classList.add('active');
        });
    }, {
        rootMargin: '-35% 0px -55% 0px'
    });

    sections.forEach(section => sectionObserver.observe(section));
}

// Galerías / modales
document.querySelectorAll('.project-card').forEach(card => {
    const mainImage = card.querySelector('.main-image');
    const imageHint = card.querySelector('.image-hint');
    const modal = card.querySelector('.modal');
    const closeButton = card.querySelector('.close');

    if (!mainImage || !modal) return;

    const openModal = () => {
        modal.classList.add('is-open');
        document.body.classList.add('modal-open');
    };

    const closeModal = () => {
        modal.classList.remove('is-open');
        document.body.classList.remove('modal-open');
    };

    mainImage.addEventListener('click', openModal);

    if (imageHint) {
        imageHint.addEventListener('click', openModal);
    }

    if (closeButton) {
        closeButton.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', event => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });
});

// Formulario de contacto con EmailJS
const contactForm = document.getElementById('contactForm');
const responseMessage = document.getElementById('responseMessage');

if (contactForm && responseMessage && typeof emailjs !== 'undefined') {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const button = contactForm.querySelector('button[type="submit"]');
        const originalText = button.innerHTML;

        button.disabled = true;
        button.innerHTML = 'Enviando...';
        responseMessage.classList.remove('error');
        responseMessage.textContent = '';

        const serviceID = 'default_service';
        const templateID = 'template_ibvxe1k';

        emailjs.sendForm(serviceID, templateID, this)
            .then(() => {
                button.disabled = false;
                button.innerHTML = originalText;
                responseMessage.textContent = '¡Mensaje enviado correctamente!';
                contactForm.reset();
            })
            .catch(error => {
                button.disabled = false;
                button.innerHTML = originalText;
                responseMessage.classList.add('error');
                responseMessage.textContent = 'No se pudo enviar el mensaje. Intentá nuevamente.';
                console.error('EmailJS:', error);
            });
    });
}

// Año automático del footer
const year = document.getElementById('year');
if (year) {
    year.textContent = new Date().getFullYear();
}
