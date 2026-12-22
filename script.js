(() => {
  const toggle = document.getElementById('tog');
  const menu = document.getElementById('menu');

  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
  };

  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setMenu(false);
      toggle.focus();
    }
  });

  const matchDesktop = window.matchMedia('(min-width: 861px)');
  matchDesktop.addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });

  const form = document.getElementById('f');
  const status = document.getElementById('msg');
  const submit = document.getElementById('sb');

  // Replace these placeholders in production; keep preview behavior until configured.
  const emailJS = {
    publicKey: 'YOUR_PUBLIC_KEY',
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID'
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (emailJS.publicKey.startsWith('YOUR_') || !window.emailjs) {
      status.textContent = 'Vorschau-Modus: Die Formularübermittlung ist noch nicht verbunden.';
      status.className = 'form-status';
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Wird gesendet…';

    try {
      await window.emailjs.sendForm(
        emailJS.serviceId,
        emailJS.templateId,
        form,
        { publicKey: emailJS.publicKey }
      );
      status.textContent = 'Vielen Dank! Ihre Nachricht wurde gesendet.';
      form.reset();
    } catch (error) {
      status.textContent = 'Senden fehlgeschlagen. Bitte rufen Sie uns an: 0660 / 200 41 66.';
    } finally {
      submit.disabled = false;
      submit.textContent = 'Anfrage senden';
    }
  });

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll('.price-image img').forEach((image) => {
    const container = image.closest('.price-image');

    const markLoaded = () => container.classList.add('image-loaded');
    const hideMissingImage = () => {
      image.hidden = true;
      container.classList.remove('image-loaded');
    };

    if (image.complete) {
      image.naturalWidth > 0 ? markLoaded() : hideMissingImage();
    } else {
      image.addEventListener('load', markLoaded);
      image.addEventListener('error', hideMissingImage);
    }
  });
})();
