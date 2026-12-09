document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. MENÚ RESPONSIVO MÓVIL
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. MODAL DE ARQUITECTURA (PROYECTO ESTRELLA)
     ------------------------------------------------------------------------ */
  const openModalBtn = document.getElementById('openArchitectureModal');
  const closeModalBtn = document.getElementById('closeArchitectureModal');
  const modal = document.getElementById('architectureModal');

  const openModal = () => {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeModalBtn?.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    openModalBtn?.focus();
  };

  openModalBtn?.addEventListener('click', openModal);
  closeModalBtn?.addEventListener('click', closeModal);

  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     3. VALIDACIÓN DEL FORMULARIO DE CONTACTO EN EL CLIENTE
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('nameError'),
      validate: (val) => val.trim().length >= 3 || 'Ingresa tu nombre completo (mínimo 3 caracteres).'
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) || 'Ingresa un correo electrónico válido.'
    },
    subject: {
      input: document.getElementById('subject'),
      error: document.getElementById('subjectError'),
      validate: (val) => val.trim() !== '' || 'Selecciona el motivo de tu mensaje.'
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: (val) => val.trim().length >= 15 || 'Escribe un mensaje de al menos 15 caracteres.'
    }
  };

  const validateField = (fieldKey) => {
    const { input, error, validate } = fields[fieldKey];
    const result = validate(input.value);
    if (result === true) {
      error.textContent = '';
      input.style.borderColor = '';
      return true;
    } else {
      error.textContent = result;
      input.style.borderColor = '#f87171';
      return false;
    }
  };

  Object.keys(fields).forEach((key) => {
    fields[key].input?.addEventListener('blur', () => validateField(key));
  });

  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    formFeedback.textContent = '';

    const isFormValid = Object.keys(fields).every((key) => validateField(key));

    if (!isFormValid) {
      formFeedback.style.color = '#f87171';
      formFeedback.textContent = 'Por favor corrige los campos marcados antes de enviar.';
      return;
    }

    const senderName = fields.name.input.value.trim();
    formFeedback.style.color = '#34d399';
    formFeedback.textContent = `¡Gracias, ${senderName}! Tu mensaje ha sido validado y está listo para enviarse a marlennelopez616@gmail.com.`;
    contactForm.reset();
  });
});