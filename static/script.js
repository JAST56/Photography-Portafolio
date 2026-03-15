/* ============================================================
   PORTAFOLIO FOTOGRÁFICO — script.js
   Efectos interactivos + requisitos del parcial
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------------------------
     NAVBAR: scroll shrink
  ---------------------------------------------------------- */
  const navbar = document.getElementById('mainNav');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  /* ----------------------------------------------------------
     NAVBAR: cerrar menú móvil al click en enlace
  ---------------------------------------------------------- */
  document.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      const collapse = document.getElementById('navMenu');
      const bsCollapse = bootstrap.Collapse.getInstance(collapse);
      if (bsCollapse) bsCollapse.hide();
    });
  });

  /* ----------------------------------------------------------
     LIGHTBOX: abrir foto en modal al click
  ---------------------------------------------------------- */
  const photoModal   = document.getElementById('photoModal');
  const lightboxImg  = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const bsModal = new bootstrap.Modal(photoModal);

  document.querySelectorAll('.photo-card').forEach(function (card) {
    card.addEventListener('click', function () {
      const imgSrc = card.getAttribute('data-img');
      const imgTitle = card.getAttribute('data-title');
      lightboxImg.src  = imgSrc;
      lightboxImg.alt  = imgTitle;
      lightboxTitle.textContent = imgTitle;
      bsModal.show();
    });
  });

  /* Limpiar src al cerrar el modal para evitar carga innecesaria */
  photoModal.addEventListener('hidden.bs.modal', function () {
    lightboxImg.src = '';
  });

  /* ----------------------------------------------------------
     REQUISITO 14: Botones de contacto que al CLICK cambian
     color, background-color y font-size
  ---------------------------------------------------------- */
  const btnEnviar  = document.getElementById('btn-enviar');
  const btnLimpiar = document.getElementById('btn-limpiar');

  if (btnEnviar) {
    btnEnviar.addEventListener('click', function (e) {
      e.preventDefault();
      // Aplicar estado clickeado
      btnEnviar.classList.add('clicked');
      btnEnviar.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i>¡Mensaje enviado!';
      // Restaurar estado original después de 3 segundos
      setTimeout(function () {
        btnEnviar.classList.remove('clicked');
        btnEnviar.innerHTML = '<i class="bi bi-send-fill me-2"></i>Enviar mensaje';
      }, 3000);
    });
  }

  if (btnLimpiar) {
    btnLimpiar.addEventListener('click', function () {
      // Aplicar estado clickeado
      btnLimpiar.classList.add('clicked');
      btnLimpiar.innerHTML = '<i class="bi bi-check2 me-2"></i>¡Formulario limpiado!';
      // Restaurar estado original después de 2 segundos
      setTimeout(function () {
        btnLimpiar.classList.remove('clicked');
        btnLimpiar.innerHTML = '<i class="bi bi-arrow-clockwise me-2"></i>Limpiar';
      }, 2000);
    });
  }

  /* ----------------------------------------------------------
     ANIMACIONES DE ENTRADA (Intersection Observer)
     Para que las secciones aparezcan al hacer scroll
  ---------------------------------------------------------- */
  const sectionsToAnimate = document.querySelectorAll(
    '#sobre-mi, #galeria, #servicios, #contacto, .iframes-section, .photo-card, .service-card, .iframe-wrapper'
  );

  sectionsToAnimate.forEach(function (el) {
    el.classList.add('fade-in-section');
  });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.fade-in-section').forEach(function (el) {
    observer.observe(el);
  });

  /* ----------------------------------------------------------
     REQUISITO 15: Botón de cierre del widget fixed
  ---------------------------------------------------------- */
  const closeBtn    = document.getElementById('close-preview');
  const fixedWidget = document.getElementById('fixed-preview');

  if (closeBtn && fixedWidget) {
    closeBtn.addEventListener('click', function () {
      fixedWidget.style.transform  = 'translateX(300px)';
      fixedWidget.style.opacity    = '0';
      setTimeout(function () {
        fixedWidget.style.display = 'none';
      }, 400);
    });
  }

  /* ----------------------------------------------------------
     GALLERY TABS: reset scroll al cambiar de tab
  ---------------------------------------------------------- */
  document.querySelectorAll('.gallery-tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Scroll suave a la sección galería
      const galeria = document.getElementById('galeria');
      if (galeria) {
        const top = galeria.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ----------------------------------------------------------
     SMOOTH SCROLL para todos los enlaces internos
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 75;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ----------------------------------------------------------
     ACTIVE NAV LINK según la sección visible
  ---------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + entry.target.id) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

});


// ============================================================
// LIGHTBOX SCRIPT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  const galleryImages = document.querySelectorAll('.photo-card img');
  const lightboxModal = new bootstrap.Modal(document.getElementById('lightboxModal'));
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');

  galleryImages.forEach(image => {
    image.addEventListener('click', function() {
      const imgSrc = this.dataset.fullSrc; // Assuming src already points to the full-size image, or use data-src for a different full-size source
      const imgAlt = this.alt; // Use alt text as caption

      lightboxImage.src = imgSrc;
      lightboxCaption.textContent = imgAlt;
      lightboxModal.show();
    });
  });
});


// ============================================================
// CONTACT FORM SCRIPT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  const contactFormSuccess = document.getElementById('contactFormSuccess');
  const contactFormError = document.getElementById('contactFormError');

  if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
      event.preventDefault(); // Prevent default form submission

      // Hide any previous messages
      if (contactFormSuccess) contactFormSuccess.classList.add('d-none');
      if (contactFormError) contactFormError.classList.add('d-none');

      // Get form fields
      const nameInput = this.querySelector('input[placeholder="Tu nombre"]');
      const emailInput = this.querySelector('input[placeholder="tu@email.com"]');
      const serviceSelect = this.querySelector('select');
      const messageTextarea = this.querySelector('textarea[placeholder="Cuéntame sobre tu proyecto..."]');

      // Simple validation
      let isValid = true;
      if (!nameInput.value.trim()) {
        isValid = false;
        nameInput.classList.add('is-invalid');
      } else {
        nameInput.classList.remove('is-invalid');
      }

      if (!emailInput.value.trim() || !/^[^@]+@[^@]+\.[a-zA-Z]{2,}$/.test(emailInput.value.trim())) {
        isValid = false;
        emailInput.classList.add('is-invalid');
      } else {
        emailInput.classList.remove('is-invalid');
      }

      if (serviceSelect.value === '') {
        isValid = false;
        serviceSelect.classList.add('is-invalid');
      } else {
        serviceSelect.classList.remove('is-invalid');
      }

      if (!messageTextarea.value.trim()) {
        isValid = false;
        messageTextarea.classList.add('is-invalid');
      } else {
        messageTextarea.classList.remove('is-invalid');
      }

      if (isValid) {
        // Simulate successful submission (in a real app, you'd send data to a server)
        if (contactFormSuccess) contactFormSuccess.classList.remove('d-none');
        this.reset(); // Clear form fields
        // Remove invalid classes after successful submission
        nameInput.classList.remove('is-invalid');
        emailInput.classList.remove('is-invalid');
        serviceSelect.classList.remove('is-invalid');
        messageTextarea.classList.remove('is-invalid');
      } else {
        // Display error message
        if (contactFormError) contactFormError.classList.remove('d-none');
      }
    });
  }
});


// ============================================================
// CONTACT FORM SCRIPT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  const contactFormSuccess = document.getElementById('contactFormSuccess');
  const contactFormError = document.getElementById('contactFormError');

  if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
      event.preventDefault(); // Prevent default form submission

      // Hide any previous messages
      if (contactFormSuccess) contactFormSuccess.classList.add('d-none');
      if (contactFormError) contactFormError.classList.add('d-none');

      // Get form fields
      const nameInput = this.querySelector('input[placeholder="Tu nombre"]');
      const emailInput = this.querySelector('input[placeholder="tu@email.com"]');
      const serviceSelect = this.querySelector('select');
      const messageTextarea = this.querySelector('textarea[placeholder="Cuéntame sobre tu proyecto..."]');

      // Simple validation
      let isValid = true;
      if (!nameInput.value.trim()) {
        isValid = false;
        nameInput.classList.add('is-invalid');
      } else {
        nameInput.classList.remove('is-invalid');
      }

      // Corrected regex for email validation with raw string notation
      if (!emailInput.value.trim() || !/^[^@]+@[^@]+\.{2,}$/.test(emailInput.value.trim())) {
        isValid = false;
        emailInput.classList.add('is-invalid');
      } else {
        emailInput.classList.remove('is-invalid');
      }

      if (serviceSelect.value === '') {
        isValid = false;
        serviceSelect.classList.add('is-invalid');
      } else {
        serviceSelect.classList.remove('is-invalid');
      }

      if (!messageTextarea.value.trim()) {
        isValid = false;
        messageTextarea.classList.add('is-invalid');
      } else {
        messageTextarea.classList.remove('is-invalid');
      }

      if (isValid) {
        // Simulate successful submission (in a real app, you'd send data to a server)
        if (contactFormSuccess) contactFormSuccess.classList.remove('d-none');
        this.reset(); // Clear form fields
        // Remove invalid classes after successful submission
        nameInput.classList.remove('is-invalid');
        emailInput.classList.remove('is-invalid');
        serviceSelect.classList.remove('is-invalid');
        messageTextarea.classList.remove('is-invalid');
      } else {
        // Display error message
        if (contactFormError) contactFormError.classList.remove('d-none');
      }
    });
  }
});


// ============================================================
// THEME TOGGLE SCRIPT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Function to set the theme
  function setTheme(theme) {
    body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeIcons(theme);
  }

  // Function to update theme icons
  function updateThemeIcons(theme) {
    const sunIcon = themeToggleBtn.querySelector('.theme-icon-light');
    const moonIcon = themeToggleBtn.querySelector('.theme-icon-dark');
    if (theme === 'light') {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'inline-block';
    } else {
      sunIcon.style.display = 'inline-block';
      moonIcon.style.display = 'none';
    }
  }

  // Load saved theme from localStorage or default to dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  setTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function() {
      const currentTheme = body.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });
  }
});
