/* ═══════════════════════════════════════════════════════════
   CONFIGURACIÓN EMAILJS
   ─────────────────────────────────────────────────────────
   1. Regístrate en https://www.emailjs.com (gratis)
   2. Conecta tu Gmail u Outlook en "Email Services"
   3. Crea un template con las variables:
        {{from_name}}  {{reply_to}}  {{subject}}  {{message}}
   4. Sustituye los 4 valores de abajo con los tuyos
═══════════════════════════════════════════════════════════ */
const EMAILJS_PUBLIC_KEY  = '91nBLbmqUSJ_bJerP';    // Account → API Keys
const EMAILJS_SERVICE_ID  = 'service_l3t973i';    // Email Services → Service ID
const EMAILJS_TEMPLATE_ID = 'template_usg36po';   // Email Templates → Template ID
const CONTACT_EMAIL       = 'borjablp2@gmail.com'; // Tu email real

// ─── INIT ───────────────────────────────────────────────
emailjs.init(EMAILJS_PUBLIC_KEY);

// ─── SCROLL REVEAL ───────────────────────────────────────
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(function (el) {
    observer.observe(el);
  });
})();

// ─── NAV: ACTIVE LINK EN SCROLL ─────────────────────────
(function initNavActive() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', function () {
    let current = '';

    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 200) {
        current = section.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
})();

// ─── NAV: MENÚ HAMBURGUESA (MÓVIL) ──────────────────────
(function initBurger() {
  const burger    = document.getElementById('navBurger');
  const navLinks  = document.querySelector('.nav-links');

  if (!burger || !navLinks) return;

  burger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
  });

  // Cerrar al hacer click en un enlace
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
    });
  });
})();

// ─── FORMULARIO DE CONTACTO ──────────────────────────────
function sendEmail() {
  const btn     = document.getElementById('submitBtn');
  const status  = document.getElementById('formStatus');
  const name    = document.getElementById('from_name').value.trim();
  const email   = document.getElementById('reply_to').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  // Validación básica
  if (!name || !email || !message) {
    setStatus('error', '⚠ Por favor rellena nombre, email y mensaje.');
    return;
  }

  if (!isValidEmail(email)) {
    setStatus('error', '⚠ El email no tiene un formato válido.');
    return;
  }

  btn.disabled      = true;
  btn.textContent   = 'Enviando...';
  status.className  = 'form-status';

  const templateParams = {
    from_name : name,
    reply_to  : email,
    subject   : subject || 'Contacto desde portfolio',
    message   : message,
    to_email  : CONTACT_EMAIL
  };

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
    .then(function () {
      setStatus('success', '✓ Mensaje enviado. Te respondo en menos de 24h.');
      clearForm();
      btn.textContent = 'Enviar mensaje →';
      btn.disabled    = false;
    })
    .catch(function (err) {
      console.error('EmailJS error:', err);
      setStatus('error', '✗ Error al enviar. Escríbeme directamente a ' + CONTACT_EMAIL);
      btn.textContent = 'Enviar mensaje →';
      btn.disabled    = false;
    });
}

function setStatus(type, text) {
  const status = document.getElementById('formStatus');
  status.className   = 'form-status ' + type;
  status.textContent = text;
}

function clearForm() {
  document.getElementById('from_name').value = '';
  document.getElementById('reply_to').value  = '';
  document.getElementById('subject').value   = '';
  document.getElementById('message').value   = '';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Atajo de teclado: Ctrl + Enter para enviar
document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && e.ctrlKey) {
    sendEmail();
  }
});

// Enlazar botón de envío
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('submitBtn');
  if (btn) {
    btn.addEventListener('click', sendEmail);
  }
});
