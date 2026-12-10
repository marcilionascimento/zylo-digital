/* ==========================================================================
   ZYLO — INTERACTIVITY, CINEMATIC HERO VIDEO/CANVAS & WHATSAPP LEAD WIDGET
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5511969831007';

  /* ------------------------------------------------------------------------
     1. ENSURE HERO VIDEO AUTOPLAY + SUBTLE INTERACTIVE LIGHT PARTICLES OVERLAY
  ------------------------------------------------------------------------ */
  const heroVideo = document.getElementById('heroVideo');
  if (heroVideo) {
    heroVideo.muted = true;
    const playPromise = heroVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay fallback handled gracefully by poster + canvas
      });
    }
  }

  const canvas = document.getElementById('heroCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: -9999, y: -9999, radius: 180 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.floor((width * height) / 21000), 70);
      particles = Array.from({ length: Math.max(count, 26) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        r: Math.random() * 1.9 + 1,
        alpha: Math.random() * 0.5 + 0.25,
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const dxMouse = mouse.x - p.x;
        const dyMouse = mouse.y - p.y;
        const distMouse = Math.hypot(dxMouse, dyMouse);
        if (distMouse < mouse.radius && distMouse > 1) {
          const force = (mouse.radius - distMouse) / mouse.radius;
          p.x -= (dxMouse / distMouse) * force * 0.65;
          p.y -= (dyMouse / distMouse) * force * 0.65;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(92, 232, 255, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 140) {
            const lineAlpha = (1 - dist / 140) * 0.22;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${lineAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(drawFrame);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }, { passive: true });

    resize();
    drawFrame();
  }

  /* ------------------------------------------------------------------------
     2. SCROLL PROGRESS & NAVBAR STATE
  ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');

  const onScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 28);
    }
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     3. MOBILE MENU
  ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileNav.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. SCROLL REVEAL OBSERVER
  ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ------------------------------------------------------------------------
     5. INTERACTIVE CONTAINER SPOTLIGHT FOLLOW
  ------------------------------------------------------------------------ */
  document.querySelectorAll('.interactive-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  /* ------------------------------------------------------------------------
     6. FLOATING WHATSAPP WIDGET & FORMULÁRIO COM TELEFONE -> 1196931007
  ------------------------------------------------------------------------ */
  const waWidget = document.getElementById('waWidget');
  const waFab = document.getElementById('waFab');
  const waPopup = document.getElementById('waPopup');
  const waCloseBtn = document.getElementById('waCloseBtn');
  const waForm = document.getElementById('waForm');
  const waServiceSelect = document.getElementById('waService');
  const waNameInput = document.getElementById('waName');
  const waPhoneInput = document.getElementById('waPhone');

  // Auto-format Brazilian phone number: (XX) XXXXX-XXXX
  if (waPhoneInput) {
    waPhoneInput.addEventListener('input', (e) => {
      let digits = e.target.value.replace(/\D/g, '').slice(0, 11);
      if (digits.length > 6) {
        digits = digits.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
      } else if (digits.length > 2) {
        digits = digits.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
      } else if (digits.length > 0) {
        digits = digits.replace(/^(\d{0,2})/, '($1');
      }
      e.target.value = digits;
    });
  }

  const setWaOpen = (open, preselectedService) => {
    if (!waWidget || !waFab || !waPopup) return;
    waWidget.classList.toggle('open', open);
    waFab.setAttribute('aria-expanded', String(open));
    waPopup.setAttribute('aria-hidden', String(!open));

    if (open) {
      if (preselectedService && waServiceSelect) {
        const match = Array.from(waServiceSelect.options).find(
          (opt) => opt.value.toLowerCase().includes(preselectedService.toLowerCase())
        );
        if (match) waServiceSelect.value = match.value;
      }
      setTimeout(() => waNameInput && waNameInput.focus(), 220);
    }
  };

  if (waFab) {
    waFab.addEventListener('click', () => {
      setWaOpen(!waWidget.classList.contains('open'));
    });
  }

  if (waCloseBtn) {
    waCloseBtn.addEventListener('click', () => setWaOpen(false));
  }

  document.querySelectorAll('.js-open-wa').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service') || '';
      setWaOpen(true, service);
    });
  });

  // Make full container links clickable without double-triggering inner buttons/links
  document.querySelectorAll('.js-container-wa').forEach((container) => {
    const activate = () => {
      const service = container.getAttribute('data-service') || '';
      setWaOpen(true, service);
    };

    container.addEventListener('click', (e) => {
      if (e.target.closest('button, a, input, select, textarea')) return;
      activate();
    });

    container.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest('button, a')) return;
        e.preventDefault();
        activate();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setWaOpen(false);
    }
  });

  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('waName').value.trim();
      const phone = document.getElementById('waPhone').value.trim();
      const business = document.getElementById('waBusiness').value.trim();
      const service = document.getElementById('waService').value;
      const message = document.getElementById('waMessage').value.trim();

      const textLines = [
        `Olá, equipe *Zylo*! Vim pelo site e gostaria de solicitar um orçamento.`,
        ``,
        `*Nome:* ${name}`,
        `*Telefone/WhatsApp:* ${phone}`,
        `*Empresa e Ramo de Atuação:* ${business}`,
        `*Interesse:* ${service}`,
      ];

      if (message) {
        textLines.push(`*Objetivo:* ${message}`);
      }

      const encoded = encodeURIComponent(textLines.join('\n'));
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;

      // Update Block 2 (Success Panel) dynamically
      const successPanel = document.getElementById('successPanel');
      const successTag = document.getElementById('successTag');
      const successTitle = document.getElementById('successTitle');
      const successDesc = document.getElementById('successDesc');

      if (successPanel && successTag && successTitle && successDesc) {
        successPanel.classList.add('is-confirmed');
        successTag.textContent = '✓ Orçamento Solicitado com Sucesso';
        successTitle.textContent = `Excelente decisão, ${name}! Sua solicitação para ${business} foi enviada ao WhatsApp.`;
        successDesc.textContent = `Recebemos seu telefone (${phone}) e seu interesse em "${service}". Caso a janela do WhatsApp não tenha aberto automaticamente, clique no ícone verde no canto inferior direito.`;
      }

      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setWaOpen(false);
      waForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     7. FOOTER YEAR
  ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
