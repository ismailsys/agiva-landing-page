/**
 * AGIVA MILK PROTEIN DUO — Landing Page Conversion Logic
 * Personnalisez simplement l'objet CONFIG ci-dessous avant le lancement Meta Ads.
 */
const CONFIG = {
  currency: 'DH',
  whatsappNumber: '212600000000', // Format international sans '+' (ex: 212612345678)
  metaPixelId: '1640671104165646', // Renseignez votre ID Meta Pixel (ex: '123456789012345')
  orderEndpoint: '',              // Optionnel : URL webhook (Google Sheets, Make, Zapier, API)
  packs: {
    duo1: {
      id: 'duo1',
      label: '1 Duo Agiva (2 produits)',
      short: '2 produits • 600 mL',
      price: 179,
      compareAt: 299,
      qty: 1
    },
    duo2: {
      id: 'duo2',
      label: '2 Duos Agiva (4 produits)',
      short: '4 produits • 1 200 mL',
      price: 319,
      compareAt: 598,
      qty: 2
    },
    duo3: {
      id: 'duo3',
      label: '3 Duos Agiva (6 produits)',
      short: '6 produits • 1 800 mL',
      price: 449,
      compareAt: 897,
      qty: 3
    }
  }
};

/* ---------- Meta Pixel Helper ---------- */
function initMetaPixel() {
  if (!CONFIG.metaPixelId) return;
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', CONFIG.metaPixelId);
  window.fbq('track', 'PageView');
  window.fbq('track', 'ViewContent', {
    content_name: 'Agiva Milk Protein Duo',
    content_type: 'product',
    value: CONFIG.packs.duo1.price,
    currency: 'MAD'
  });
}

function trackMetaEvent(eventName, payload) {
  if (typeof window.fbq === 'function') {
    window.fbq('track', eventName, payload || {});
  }
}

function formatPrice(amount) {
  return `${amount} ${CONFIG.currency}`;
}

document.addEventListener('DOMContentLoaded', () => {
  initMetaPixel();

  /* ---------- Mobile Navigation Toggle ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Gallery Switcher ---------- */
  const mainGalleryImg = document.getElementById('gallery-main-img');
  const thumbButtons = document.querySelectorAll('.gallery-thumb');
  if (mainGalleryImg && thumbButtons.length) {
    thumbButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextSrc = btn.getAttribute('data-src');
        const nextAlt = btn.getAttribute('data-alt');
        if (!nextSrc) return;
        thumbButtons.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        mainGalleryImg.style.opacity = '0.25';
        setTimeout(() => {
          mainGalleryImg.src = nextSrc;
          if (nextAlt) mainGalleryImg.alt = nextAlt;
          mainGalleryImg.style.opacity = '1';
        }, 120);
      });
    });
  }

  /* ---------- Offer Selection & Live Summary ---------- */
  let selectedPackKey = 'duo1';
  let checkoutTracked = false;
  const offerOptions = document.querySelectorAll('.offer-option');
  const summaryPack = document.getElementById('summary-pack');
  const summarySavings = document.getElementById('summary-savings');
  const summaryTotal = document.getElementById('summary-total');
  const submitBtnLabel = document.getElementById('submit-btn-label');

  function updateSummary() {
    const pack = CONFIG.packs[selectedPackKey] || CONFIG.packs.duo1;
    const savings = pack.compareAt - pack.price;
    if (summaryPack) summaryPack.textContent = pack.label;
    if (summarySavings) summarySavings.textContent = `−${formatPrice(savings)}`;
    if (summaryTotal) summaryTotal.textContent = formatPrice(pack.price);
    if (submitBtnLabel) {
      submitBtnLabel.textContent = `Confirmer ma commande — ${formatPrice(pack.price)}`;
    }
  }

  offerOptions.forEach((label) => {
    label.addEventListener('click', () => {
      const input = label.querySelector('input[type="radio"]');
      if (!input) return;
      selectedPackKey = input.value;
      offerOptions.forEach((opt) => opt.classList.remove('is-selected'));
      label.classList.add('is-selected');
      input.checked = true;
      updateSummary();
      if (!checkoutTracked) {
        checkoutTracked = true;
        trackMetaEvent('InitiateCheckout', {
          content_name: CONFIG.packs[selectedPackKey].label,
          value: CONFIG.packs[selectedPackKey].price,
          currency: 'MAD'
        });
      }
    });
  });
  updateSummary();

  /* ---------- Pre-fill Checkout CTAs ---------- */
  document.querySelectorAll('[data-select-pack]').forEach((cta) => {
    cta.addEventListener('click', () => {
      const targetPack = cta.getAttribute('data-select-pack');
      const targetOption = document.querySelector(`.offer-option input[value="${targetPack}"]`);
      if (targetOption) {
        targetOption.closest('.offer-option').click();
      }
    });
  });

  /* ---------- Form Validation & Submission ---------- */
  const orderForm = document.getElementById('order-form');
  const confirmationPanel = document.getElementById('order-confirmation');
  const resetBtn = document.getElementById('order-reset-btn');
  const whatsappBtn = document.getElementById('whatsapp-order-btn');

  function clearError(fieldId) {
    const input = document.getElementById(fieldId);
    if (!input) return;
    const wrapper = input.closest('.form-field');
    if (wrapper) wrapper.classList.remove('has-error');
    const err = document.getElementById(`${fieldId}-error`);
    if (err) err.textContent = '';
  }

  function setError(fieldId, msg) {
    const input = document.getElementById(fieldId);
    if (!input) return;
    const wrapper = input.closest('.form-field');
    if (wrapper) wrapper.classList.add('has-error');
    const err = document.getElementById(`${fieldId}-error`);
    if (err) err.textContent = msg;
  }

  ['customer-name', 'customer-phone', 'customer-city', 'customer-address'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => clearError(id));
  });

  function readFormValues() {
    return {
      name: (document.getElementById('customer-name')?.value || '').trim(),
      phone: (document.getElementById('customer-phone')?.value || '').trim(),
      city: (document.getElementById('customer-city')?.value || '').trim(),
      address: (document.getElementById('customer-address')?.value || '').trim(),
      pack: CONFIG.packs[selectedPackKey] || CONFIG.packs.duo1
    };
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const { name, phone, city, address, pack } = readFormValues();
      const lines = [
        'Bonjour, je souhaite commander le Duo Agiva Milk Protein :',
        `• Offre : ${pack.label} (${formatPrice(pack.price)})`,
        name ? `• Nom : ${name}` : '',
        phone ? `• Téléphone : ${phone}` : '',
        city ? `• Ville : ${city}` : '',
        address ? `• Adresse : ${address}` : '',
        '• Paiement : À la livraison'
      ].filter(Boolean);
      const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
      trackMetaEvent('Contact', { content_name: pack.label, value: pack.price, currency: 'MAD' });
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  if (orderForm && confirmationPanel) {
    orderForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const values = readFormValues();
      let valid = true;

      if (values.name.length < 2) {
        setError('customer-name', 'Veuillez entrer votre nom complet.');
        valid = false;
      }
      const digits = values.phone.replace(/\D/g, '');
      if (digits.length < 9) {
        setError('customer-phone', 'Veuillez entrer un numéro de téléphone valide.');
        valid = false;
      }
      if (!values.city) {
        setError('customer-city', 'Veuillez sélectionner votre ville.');
        valid = false;
      }
      if (values.address.length < 5) {
        setError('customer-address', 'Veuillez préciser votre adresse ou quartier.');
        valid = false;
      }

      if (!valid) {
        const firstInvalid = orderForm.querySelector('.has-error input, .has-error select');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const refCode = `AGV-${Math.floor(1000 + Math.random() * 9000)}`;
      const payload = {
        ref: refCode,
        pack: values.pack.label,
        total: values.pack.price,
        currency: CONFIG.currency,
        name: values.name,
        phone: values.phone,
        city: values.city,
        address: values.address,
        status: 'Nouvelle',
        source: 'Meta Ads Landing Page',
        createdAt: new Date().toISOString()
      };

      try {
        const existing = JSON.parse(localStorage.getItem('agiva_orders_v1') || '[]');
        existing.unshift(payload);
        localStorage.setItem('agiva_orders_v1', JSON.stringify(existing));
      } catch (err) {
        console.warn('Stockage local indisponible :', err);
      }

      if (CONFIG.orderEndpoint) {
        try {
          await fetch(CONFIG.orderEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
        } catch (err) {
          console.warn('Webhook non joignable :', err);
        }
      }

      trackMetaEvent('Purchase', {
        content_name: values.pack.label,
        content_type: 'product',
        value: values.pack.price,
        currency: 'MAD',
        num_items: values.pack.qty * 2
      });

      document.getElementById('conf-ref').textContent = `Référence : #${refCode}`;
      document.getElementById('conf-pack').textContent = values.pack.label;
      document.getElementById('conf-total').textContent = formatPrice(values.pack.price);
      document.getElementById('conf-name').textContent = values.name;
      document.getElementById('conf-phone').textContent = values.phone;
      document.getElementById('conf-location').textContent = `${values.address}, ${values.city}`;

      orderForm.style.display = 'none';
      confirmationPanel.classList.add('is-visible');
      confirmationPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  if (resetBtn && orderForm && confirmationPanel) {
    resetBtn.addEventListener('click', () => {
      orderForm.reset();
      orderForm.style.display = '';
      confirmationPanel.classList.remove('is-visible');
      selectedPackKey = 'duo1';
      offerOptions.forEach((opt) => {
        const isFirst = opt.querySelector('input')?.value === 'duo1';
        opt.classList.toggle('is-selected', isFirst);
      });
      updateSummary();
    });
  }

  /* ---------- FAQ Accordion ---------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Sticky Mobile CTA Visibility ---------- */
  const mobileSticky = document.getElementById('mobile-sticky');
  const heroSection = document.getElementById('top');
  const orderSection = document.getElementById('commander');
  if (mobileSticky && heroSection && orderSection && 'IntersectionObserver' in window) {
    let pastHero = false;
    let inOrder = false;
    const syncBar = () => {
      mobileSticky.classList.toggle('is-visible', pastHero && !inOrder);
    };
    const heroObs = new IntersectionObserver(
      (entries) => {
        pastHero = !entries[0].isIntersecting;
        syncBar();
      },
      { threshold: 0.1 }
    );
    const orderObs = new IntersectionObserver(
      (entries) => {
        inOrder = entries[0].isIntersecting;
        syncBar();
      },
      { threshold: 0.12 }
    );
    heroObs.observe(heroSection);
    orderObs.observe(orderSection);
  }

  /* ---------- Subtle Scroll Reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revealObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }
});
