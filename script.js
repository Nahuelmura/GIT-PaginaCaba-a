/* ============================================
   CABAÑAS DEL BOSQUE - JavaScript Principal
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- NAVBAR: Scroll effect ---- */
  const navbar = document.getElementById('navbar');

  const handleNavbarScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll(); // Estado inicial

  /* ---- NAVBAR: Menú hamburguesa ---- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const overlay = document.getElementById('mobileOverlay');
  const body = document.body;

  const toggleMenu = () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    overlay.classList.toggle('active');
    body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  };

  const closeMenu = () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    overlay.classList.remove('active');
    body.style.overflow = '';
  };

  hamburger.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', closeMenu);

  // Cerrar menú al hacer clic en un link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  /* ---- SCROLL SUAVE entre secciones ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = anchor.getAttribute('href');
      const target = document.querySelector(targetId);

      if (target) {
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ---- NAVBAR: Resaltar sección activa ---- */
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

  const highlightActiveSection = () => {
    const scrollPos = window.scrollY + navbar.offsetHeight + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightActiveSection);

  /* ---- ANIMACIONES AL HACER SCROLL (Reveal) ---- */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const revealPoint = 120;

    revealElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;

      if (elementTop < windowHeight - revealPoint) {
        el.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Ejecutar al cargar

  /* ---- VALIDACIÓN DEL FORMULARIO ---- */
  const form = document.getElementById('contactForm');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Limpiar errores previos
      form.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
      });

      // Validar Nombre
      const nombre = document.getElementById('nombre');
      if (!nombre.value.trim() || nombre.value.trim().length < 2) {
        showError(nombre, 'Por favor, ingresá tu nombre completo.');
        isValid = false;
      }

      // Validar Email
      const email = document.getElementById('email');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
        showError(email, 'Por favor, ingresá un email válido.');
        isValid = false;
      }

      // Validar Teléfono (opcional pero si tiene contenido validar formato)
      const telefono = document.getElementById('telefono');
      if (telefono && telefono.value.trim() && telefono.value.trim().length < 6) {
        showError(telefono, 'Ingresá un teléfono válido.');
        isValid = false;
      }

      // Validar Mensaje
      const mensaje = document.getElementById('mensaje');
      if (!mensaje.value.trim() || mensaje.value.trim().length < 10) {
        showError(mensaje, 'El mensaje debe tener al menos 10 caracteres.');
        isValid = false;
      }

      // Si es válido, mostrar éxito
      if (isValid) {
        const successMsg = document.getElementById('formSuccess');
        successMsg.classList.add('show');

        // Reset form
        form.reset();

        // Ocultar mensaje después de 5 segundos
        setTimeout(() => {
          successMsg.classList.remove('show');
        }, 5000);
      }
    });
  }

  /**
   * Mostrar mensaje de error en un campo
   * @param {HTMLElement} input - El input con error
   * @param {string} message - Mensaje de error
   */
  function showError(input, message) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.add('error');
    const errorMsg = formGroup.querySelector('.error-msg');
    if (errorMsg) {
      errorMsg.textContent = message;
    }
  }

  // Limpiar error al escribir
  document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
    input.addEventListener('input', () => {
      input.closest('.form-group').classList.remove('error');
    });
  });

  /* ---- BOTÓN FAVORITO en las cards ---- */
  document.querySelectorAll('.cabin-card-favorite').forEach(btn => {
    btn.addEventListener('click', () => {
      const isFav = btn.textContent === '❤️';
      btn.textContent = isFav ? '🤍' : '❤️';
      btn.style.transform = 'scale(1.3)';
      setTimeout(() => {
        btn.style.transform = 'scale(1)';
      }, 200);
    });
  });

  /* ---- COUNTER ANIMATION (para el badge de "Años") ---- */
  const counterElements = document.querySelectorAll('[data-count]');
  let counterStarted = false;

  const startCounters = () => {
    if (counterStarted) return;

    counterElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      if (elementTop < window.innerHeight - 100) {
        counterStarted = true;
        const target = parseInt(el.getAttribute('data-count'));
        let current = 0;
        const increment = target / 40;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current) + '+';
        }, 40);
      }
    });
  };

  window.addEventListener('scroll', startCounters);
  startCounters();

  /* ---- PARALLAX sutil en el hero ---- */
  const heroBg = document.querySelector('.hero-bg img');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.15}px)`;
      }
    });
  }

});
