/* ==========================================================================
   ANYWHERE - Script principal
   ========================================================================== */

(function() {
  'use strict';

  // ============== Suivi des conversions (Meta Pixel + GA4) ==============
  // Délégation de clic : WhatsApp -> Lead, téléphone -> Contact.
  // Le no-op est géré côté AWTrack tant que le consentement n'est pas accordé.
  document.addEventListener('click', function (e) {
    const a = e.target.closest && e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (/wa\.me|api\.whatsapp\.com/i.test(href) || a.classList.contains('whatsapp-fab')) {
      if (window.AWTrack) window.AWTrack.lead('whatsapp');
    } else if (href.indexOf('tel:') === 0) {
      if (window.AWTrack) window.AWTrack.contact('phone');
    }
  }, true);

  // ============== Année dans le footer ==============
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ============== Header sticky scroll ==============
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');
  let lastScroll = 0;

  function onScroll() {
    const scroll = window.scrollY;

    // Header avec ombre quand on a scrollé
    if (scroll > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Back to top
    if (scroll > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }

    lastScroll = scroll;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ============== Menu mobile ==============
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  function closeMenu() {
    menuToggle.classList.remove('open');
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
  function toggleMenu() {
    const isOpen = mainNav.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      menuToggle.classList.add('open');
      mainNav.classList.add('open');
      menuToggle.setAttribute('aria-expanded', 'true');
    }
  }
  menuToggle.addEventListener('click', toggleMenu);

  // Fermer le menu mobile au clic sur un lien
  document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 968) closeMenu();
    });
  });

  // ============== Tabs Fonctionnalités ==============
  const tabs = document.querySelectorAll('.tab');
  const featuresGroups = {
    essentielles: document.getElementById('features-essentielles'),
    avancees: document.getElementById('features-avancees')
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      Object.keys(featuresGroups).forEach(key => {
        if (key === target) {
          featuresGroups[key].classList.remove('hidden');
          // Réactiver les animations
          featuresGroups[key].querySelectorAll('.feature-card').forEach((card, i) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
              card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, i * 80);
          });
        } else {
          featuresGroups[key].classList.add('hidden');
        }
      });
    });
  });

  // ============== Reveal au scroll (Intersection Observer) ==============
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback : tout afficher
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // ============== Compteurs animés (chiffres du hero) ==============
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateCount(el) {
    const raw = el.textContent.trim();
    const m = raw.match(/^(\D*?)([\d   ,.]+)(.*)$/);
    if (!m) return;
    const prefix = m[1];
    const target = parseInt(m[2].replace(/[^\d]/g, ''), 10);
    const suffix = m[3];
    if (isNaN(target)) return;
    const group = target >= 1000;
    const duration = 1100;
    const startTime = performance.now();

    function fmt(n) {
      const s = group ? n.toLocaleString('fr-FR').replace(/[  ,]/g, ' ') : String(n);
      return prefix + s + suffix;
    }
    function stepFrame(now) {
      const p = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(stepFrame);
      else el.textContent = raw;
    }
    requestAnimationFrame(stepFrame);
  }

  const statEls = document.querySelectorAll('.trust-item strong');
  if (statEls.length && !reduceMotion && 'IntersectionObserver' in window) {
    const statObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          statObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    statEls.forEach(el => statObs.observe(el));
  }

  // ============== Formulaire de contact ==============
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  // Messages selon la langue de la page
  const isEn = (document.documentElement.lang || 'fr').startsWith('en');
  const MSG = isEn ? {
    mailto: 'Your email app is opening. Send the email to complete your request.',
    captcha: 'Please complete the anti-spam check before sending.',
    sending: 'Sending...',
    success: '✓ Request sent successfully! Our team will get back to you within 24 business hours.',
    error: 'Something went wrong. Please contact us directly by phone or email.',
    mailSubject: 'Quote request ANYWHERE',
    noMessage: '(no message)'
  } : {
    mailto: 'Votre logiciel de messagerie s\'ouvre. Envoyez l\'email pour finaliser votre demande.',
    captcha: 'Merci de valider le contrôle anti-spam avant d\'envoyer.',
    sending: 'Envoi en cours...',
    success: '✓ Demande envoyée avec succès ! Notre équipe vous recontacte sous 24h ouvrables.',
    error: 'Une erreur est survenue. Merci de nous contacter directement par téléphone ou email.',
    mailSubject: 'Demande de devis ANYWHERE',
    noMessage: '(aucun message)'
  };

  // Annonce accessible : les erreurs sont assertives, les succès polis
  function showStatus(kind, text) {
    formStatus.className = 'form-status ' + kind;
    formStatus.setAttribute('role', kind === 'error' ? 'alert' : 'status');
    formStatus.textContent = text;
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Vérifier si la clé Web3Forms est configurée
      const accessKey = form.querySelector('input[name="access_key"]').value;
      if (!accessKey || accessKey === 'VOTRE_CLE_WEB3FORMS_ICI') {
        // Fallback : ouvrir le client mail avec un mailto:
        const data = new FormData(form);
        const corps =
          `Nom : ${data.get('nom') || ''}\n` +
          `Téléphone : ${data.get('telephone') || ''}\n` +
          `Email : ${data.get('email') || ''}\n` +
          `Profil : ${data.get('profil') || ''}\n` +
          `Nombre de véhicules : ${data.get('vehicules') || ''}\n\n` +
          `Message :\n${data.get('message') || MSG.noMessage}`;
        const subject = encodeURIComponent(MSG.mailSubject);
        window.location.href = `mailto:commercial-anywhere@mkexpertise.com?subject=${subject}&body=${encodeURIComponent(corps)}`;

        showStatus('success', MSG.mailto);
        return;
      }

      // Captcha anti-spam : vérifier qu'il est validé
      const captchaField = form.querySelector('textarea[name="h-captcha-response"], input[name="h-captcha-response"]');
      if (captchaField && !captchaField.value) {
        showStatus('error', MSG.captcha);
        return;
      }

      // Envoi via Web3Forms
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalLabel = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = MSG.sending;

      try {
        const formData = new FormData(form);
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData
        });

        if (response.ok) {
          showStatus('success', MSG.success);
          // Conversion "Lead" (Pixel + GA4 + CAPI) avec advanced matching
          if (window.AWTrack && window.AWTrack.formLead) {
            const emailEl = form.querySelector('[name="email"]');
            const phoneEl = form.querySelector('[name="telephone"]');
            window.AWTrack.formLead({
              email: emailEl ? emailEl.value : '',
              phone: phoneEl ? phoneEl.value : ''
            });
          }
          form.reset();
          if (window.hcaptcha && typeof window.hcaptcha.reset === 'function') {
            try { window.hcaptcha.reset(); } catch (err) { /* widget absent */ }
          }
        } else {
          throw new Error('network');
        }
      } catch (err) {
        showStatus('error', MSG.error);
      } finally {
        submitBtn.innerHTML = originalLabel;
        submitBtn.disabled = false;
      }
    });
  }

})();
