(() => {
  const header = document.querySelector('[data-header]');
  const nav = document.querySelector('[data-nav]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const appointmentForm = document.querySelector('[data-appointment-form]');
  const formNote = document.querySelector('[data-form-note]');

  const heroScroll = document.querySelector('.hero-scroll');

  const easeInOutCubic = t => (
    t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2
  );

  const smoothScrollTo = (targetY, duration = 1300) => {
    const startY = window.pageYOffset;
    const distance = targetY - startY;
    const startTime = performance.now();

    const step = currentTime => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  if (heroScroll && header) {
    heroScroll.addEventListener('click', event => {
      event.preventDefault();

      const hero = document.querySelector('.hero');
      if (!hero) return;

      const headerHeight = header.offsetHeight || 0;
      const targetY = hero.getBoundingClientRect().bottom + window.pageYOffset - headerHeight;
      smoothScrollTo(targetY, 1400);
    });
  }


  if (navToggle && nav && header) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      navToggle.classList.toggle('is-active', isOpen);
      header.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        navToggle.classList.remove('is-active');
        header.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const initCarousel = carousel => {
    const track = carousel.querySelector('[data-carousel-track]');
    const slides = track ? Array.from(track.children) : [];
    const prev = carousel.querySelector('[data-carousel-prev]');
    const next = carousel.querySelector('[data-carousel-next]');
    const dotsWrap = carousel.querySelector('[data-carousel-dots]');

    if (!track || slides.length === 0) return;

    let index = 0;
    const dots = [];

    const update = () => {
      track.style.setProperty('--carousel-index', index);
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle('is-active', dotIndex === index);
        dot.setAttribute('aria-selected', String(dotIndex === index));
      });
    };

    if (dotsWrap && dotsWrap.children.length === 0) {
      slides.forEach((_, slideIndex) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', `第 ${slideIndex + 1} 張`);
        dot.addEventListener('click', () => {
          index = slideIndex;
          update();
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    } else if (dotsWrap) {
      dots.push(...dotsWrap.querySelectorAll('.carousel-dot'));
    }

    prev?.addEventListener('click', () => {
      index = (index - 1 + slides.length) % slides.length;
      update();
    });

    next?.addEventListener('click', () => {
      index = (index + 1) % slides.length;
      update();
    });

    update();
  };

  document.querySelectorAll('[data-carousel]').forEach(initCarousel);

  document.querySelectorAll('[data-gown-tab]').forEach(button => {
    button.addEventListener('click', () => {
      const target = button.dataset.gownTab;
      const tabsRoot = button.closest('[data-gown-tabs]');
      if (!target || !tabsRoot) return;

      tabsRoot.querySelectorAll('[data-gown-tab]').forEach(tab => {
        const isActive = tab === button;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
      });

      tabsRoot.querySelectorAll('[data-gown-panel]').forEach(panel => {
        const isActive = panel.dataset.gownPanel === target;
        panel.classList.toggle('is-active', isActive);
        panel.hidden = !isActive;
      });
    });
  });

  const lightboxItems = document.querySelectorAll('[data-lightbox-src]');

  if (lightboxItems.length) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.innerHTML = `
      <button class="lightbox-close" type="button" aria-label="關閉燈箱">×</button>
      <img alt="放大的作品照片" />
    `;
    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector('img');
    const closeButton = lightbox.querySelector('.lightbox-close');

    const openLightbox = src => {
      if (!lightboxImage) return;
      lightboxImage.src = src;
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
      if (lightboxImage) lightboxImage.removeAttribute('src');
    };

    lightboxItems.forEach(item => {
      item.addEventListener('click', () => {
        const src = item.getAttribute('data-lightbox-src');
        if (src) openLightbox(src);
      });
    });

    closeButton?.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) closeLightbox();
    });

    window.addEventListener('keydown', event => {
      if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  if (appointmentForm && formNote) {
    appointmentForm.addEventListener('submit', event => {
      event.preventDefault();

      const formData = new FormData(appointmentForm);
      const name = String(formData.get('name') || '').trim();
      const consultItems = formData.getAll('consultItems').filter(Boolean);
      const sources = formData.getAll('sources').filter(Boolean);
      const serviceText = consultItems.length ? consultItems.join('、') : '預約諮詢';
      const sourceText = sources.length ? `；消息來源：${sources.join('、')}` : '';

      formNote.textContent = name
        ? `${name} 您好，已收到「${serviceText}」預約需求${sourceText}，我們將盡快與您聯繫。`
        : `已收到「${serviceText}」預約需求${sourceText}，我們將盡快與您聯繫。`;

      formNote.classList.add('is-success');
      appointmentForm.reset();
    });
  }
})();
