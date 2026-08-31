(() => {
  'use strict';

  const header = document.querySelector('[data-header]');
  const nav = document.querySelector('[data-nav]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const reservationForm = document.querySelector('[data-reservation-form]');
  const formNote = document.querySelector('[data-form-note]');

  /* =========================================================
     Header：頁面往下滾動後切換白色背景
  ========================================================= */
  const syncHeader = () => {
    if (!header) return;

    header.classList.toggle(
      'is-scrolled',
      window.scrollY > 40
    );
  };

  syncHeader();

  window.addEventListener('scroll', syncHeader, {
    passive: true
  });


  /* =========================================================
     Mobile Navigation
  ========================================================= */
  const closeNav = () => {
    if (!nav || !navToggle || !header) return;

    nav.classList.remove('is-open');
    navToggle.classList.remove('is-active');

    navToggle.setAttribute(
      'aria-expanded',
      'false'
    );

    header.classList.remove('is-open');

    document.body.classList.remove('is-locked');
  };

  if (nav && navToggle && header) {

    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');

      navToggle.classList.toggle(
        'is-active',
        isOpen
      );

      navToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
      );

      header.classList.toggle(
        'is-open',
        isOpen
      );

      document.body.classList.toggle(
        'is-locked',
        isOpen
      );
    });


    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeNav);
    });
  }


  /* =========================================================
     Scroll Reveal
  ========================================================= */
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add('is-visible');

          observer.unobserve(entry.target);
        });

      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealItems.forEach(item => {
      observer.observe(item);
    });

  } else {

    revealItems.forEach(item => {
      item.classList.add('is-visible');
    });

  }


  /* =========================================================
     婚紗主題切換
  ========================================================= */
  document.querySelectorAll('.style-section').forEach(section => {
    const styleTabs = section.querySelectorAll('[data-style-tab]');
    const stylePanels = section.querySelectorAll('[data-style-panel]');

    styleTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.styleTab;

        if (!target) {
          return;
        }

        styleTabs.forEach(currentTab => {
          const isActive = currentTab === tab;

          currentTab.classList.toggle('is-active', isActive);
          currentTab.setAttribute('aria-selected', String(isActive));
        });

        stylePanels.forEach(panel => {
          const isActive = panel.dataset.stylePanel === target;

          panel.classList.toggle('is-active', isActive);
          panel.hidden = !isActive;
        });
      });
    });
  });


  /* =========================================================
     作品 Lightbox
  ========================================================= */
  const lightboxItems = document.querySelectorAll(
    '[data-lightbox-src]'
  );

  if (lightboxItems.length) {

    const lightbox = document.createElement('div');

    lightbox.className = 'lightbox';

    lightbox.setAttribute(
      'role',
      'dialog'
    );

    lightbox.setAttribute(
      'aria-modal',
      'true'
    );

    lightbox.setAttribute(
      'aria-label',
      '放大查看作品'
    );

    lightbox.innerHTML = `
      <button
        class="lightbox-close"
        type="button"
        aria-label="關閉作品"
      >
        ×
      </button>

      <img
        src=""
        alt="放大的作品照片"
      >
    `;

    document.body.appendChild(lightbox);


    const image = lightbox.querySelector('img');
    const closeButton =
      lightbox.querySelector('.lightbox-close');

    let previousActiveElement = null;
    let isLightboxOpen = false;


    /* 焦點環迴處理 (Focus Trap) */
    const handleLightboxKeyDown = event => {
      if (!isLightboxOpen) {
        return;
      }

      if (event.key === 'Tab') {
        const focusableElements = lightbox.querySelectorAll(
          'button, [href], img'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        const activeElement = document.activeElement;

        if (event.shiftKey) {
          if (activeElement === firstElement) {
            event.preventDefault();
            lastElement?.focus?.();
          }
        } else {
          if (activeElement === lastElement) {
            event.preventDefault();
            firstElement?.focus?.();
          }
        }
      }
    };

    /* 開啟 Lightbox */
    const openLightbox = src => {

      if (!image || !src) {
        return;
      }

      previousActiveElement =
        document.activeElement;

      image.src = src;

      lightbox.classList.add(
        'is-open'
      );

      isLightboxOpen = true;

      document.body.classList.add(
        'is-locked'
      );

      document.addEventListener(
        'keydown',
        handleLightboxKeyDown
      );

      closeButton?.focus();
    };


    /* 關閉 Lightbox */
    const closeLightbox = () => {

      lightbox.classList.remove(
        'is-open'
      );

      isLightboxOpen = false;

      document.body.classList.remove(
        'is-locked'
      );

      document.removeEventListener(
        'keydown',
        handleLightboxKeyDown
      );

      if (image) {
        image.removeAttribute('src');
      }

      previousActiveElement?.focus?.();

      previousActiveElement = null;
    };


    /* 點擊作品 */
    lightboxItems.forEach(item => {

      item.addEventListener(
        'click',
        event => {

          event.preventDefault();

          const source =
            item.getAttribute(
              'data-lightbox-src'
            );

          openLightbox(source);
        }
      );

    });


    /* 關閉按鈕 */
    closeButton?.addEventListener(
      'click',
      closeLightbox
    );


    /* 點擊背景關閉 */
    lightbox.addEventListener(
      'click',
      event => {

        if (event.target === lightbox) {
          closeLightbox();
        }

      }
    );


    /* ESC 關閉 */
    window.addEventListener(
      'keydown',
      event => {

        if (
          event.key === 'Escape' &&
          lightbox.classList.contains('is-open')
        ) {
          closeLightbox();
        }

      }
    );

  }


  /* =========================================================
     預約表單
     
     注意：
     目前只有前端互動示意，
     不會真的傳送到後端。
  ========================================================= */
  if (reservationForm && formNote) {

    reservationForm.addEventListener(
      'submit',
      event => {

        event.preventDefault();

        const formData =
          new FormData(reservationForm);

        const name =
          String(
            formData.get('name') || ''
          ).trim();

        const services =
          formData
            .getAll('service')
            .filter(Boolean);

        const serviceText =
          services.length
            ? services.join('、')
            : '預約諮詢';


        formNote.textContent = name
          ? `${name} 您好，已收到「${serviceText}」的預約需求，我們將盡快與您聯繫。`
          : `已收到「${serviceText}」的預約需求，我們將盡快與您聯繫。`;


        reservationForm.reset();

      }
    );

  }

})();

(function () {
  var rails = document.querySelectorAll('[data-new-bridal-rail]');

  rails.forEach(function (rail) {
    var wrap = rail.parentElement;
    var realCards = Array.from(rail.querySelectorAll('.new-bridal-card'));
    var dots = Array.from(wrap.querySelectorAll('[data-new-bridal-dots] button'));
    var prevButton = wrap.querySelector('[data-new-bridal-prev]');
    var nextButton = wrap.querySelector('[data-new-bridal-next]');

    var firstClone = realCards[0].cloneNode(true);
    var lastClone = realCards[realCards.length - 1].cloneNode(true);
    firstClone.classList.add('is-clone');
    lastClone.classList.add('is-clone');
    rail.insertBefore(lastClone, realCards[0]);
    var trailingSpacer = realCards[realCards.length - 1].nextElementSibling;
    if (trailingSpacer) {
      rail.insertBefore(firstClone, trailingSpacer);
    } else {
      rail.appendChild(firstClone);
    }

    var cards = Array.from(rail.querySelectorAll('.new-bridal-card'));
    var lastPhysical = cards.length - 1;

    var isDragging = false;
    var dragMoved = false;
    var startX = 0;
    var startScrollLeft = 0;

    function realIndexFor(physicalIndex) {
      if (physicalIndex === 0) return realCards.length - 1;
      if (physicalIndex === lastPhysical) return 0;
      return physicalIndex - 1;
    }

    function applyState(physicalIndex) {
      cards.forEach(function (card, index) {
        card.classList.toggle('is-current', index === physicalIndex);
      });
      var realIndex = realIndexFor(physicalIndex);
      dots.forEach(function (dot, index) {
        var active = index === realIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
      });
    }

    function centerPhysical(physicalIndex, animate) {
      var card = cards[physicalIndex];
      var railRect = rail.getBoundingClientRect();
      var cardRect = card.getBoundingClientRect();
      var delta = (cardRect.left + cardRect.width / 2) - (railRect.left + railRect.width / 2);
      if (!animate) {
        var previousBehavior = rail.style.scrollBehavior;
        rail.style.scrollBehavior = 'auto';
        rail.scrollLeft += delta;
        rail.style.scrollBehavior = previousBehavior;
      } else {
        rail.scrollLeft += delta;
      }
    }

    function centerReal(realIndex, animate) {
      centerPhysical(realIndex + 1, animate);
    }

    function updateCurrent() {
      var railRect = rail.getBoundingClientRect();
      var centerX = railRect.left + railRect.width / 2;

      var nearest = cards.reduce(function (best, card, index) {
        var rect = card.getBoundingClientRect();
        var distance = Math.abs(rect.left + rect.width / 2 - centerX);
        return distance < best.distance ? { index: index, distance: distance } : best;
      }, { index: 0, distance: Infinity });

      applyState(nearest.index);

      if (!isDragging && (nearest.index === 0 || nearest.index === lastPhysical)) {
        var realIndex = realIndexFor(nearest.index);
        centerPhysical(realIndex + 1, false);
        applyState(realIndex + 1);
      }
    }

    centerReal(0, false);
    updateCurrent();

    var scrollTimer = null;
    rail.addEventListener('scroll', function () {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(updateCurrent, 80);
    }, { passive: true });

    dots.forEach(function (dot, index) {
      dot.addEventListener('click', function () { centerReal(index, true); });
    });

    function currentRealIndex() {
      var currentCard = cards.find(function (card) {
        return card.classList.contains('is-current');
      });
      var physicalIndex = currentCard ? cards.indexOf(currentCard) : 1;
      return realIndexFor(physicalIndex);
    }

    if (prevButton) {
      prevButton.addEventListener('click', function () {
        var index = currentRealIndex();
        centerReal((index - 1 + realCards.length) % realCards.length, true);
      });
    }

    if (nextButton) {
      nextButton.addEventListener('click', function () {
        var index = currentRealIndex();
        centerReal((index + 1) % realCards.length, true);
      });
    }

    rail.addEventListener('pointerdown', function (event) {
      isDragging = true;
      dragMoved = false;
      startX = event.clientX;
      startScrollLeft = rail.scrollLeft;
      rail.classList.add('is-dragging');
      event.preventDefault();
    });

    function moveDragging(event) {
      if (!isDragging) return;
      event.preventDefault();
      var delta = event.clientX - startX;
      if (Math.abs(delta) > 10) {
        dragMoved = true;
      }
      rail.scrollLeft = startScrollLeft - delta;
    }

    window.addEventListener('pointermove', moveDragging, { passive: false });

    function stopDragging() {
      if (!isDragging) return;
      isDragging = false;
      rail.classList.remove('is-dragging');
      updateCurrent();
    }

    window.addEventListener('pointerup', stopDragging);
    window.addEventListener('pointercancel', stopDragging);

    rail.addEventListener('click', function (event) {
      var card = event.target.closest('.new-bridal-card');
      if (!card) return;

      if (dragMoved) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }

      if (!card.classList.contains('is-current')) {
        event.preventDefault();
        event.stopImmediatePropagation();
        var physicalIndex = cards.indexOf(card);
        centerReal(realIndexFor(physicalIndex), true);
      }
    }, true);
  });
})();

(function () {
  var splitFrames = document.querySelectorAll('.new-arrivals-split-frame');

  splitFrames.forEach(function (frame) {
    var range = frame.querySelector('.new-arrivals-split-range');
    if (!range) return;

    function syncSplit(value) {
      frame.style.setProperty('--na-split', value + '%');
    }

    syncSplit(range.value);
    range.addEventListener('input', function () {
      syncSplit(range.value);
    });
    range.addEventListener('change', function () {
      syncSplit(range.value);
    });
  });
})();

(function () {
  var mobileSplits = document.querySelectorAll('[data-split-mobile]');

  mobileSplits.forEach(function (wrap) {
    var tabs = wrap.querySelectorAll('[data-split-tab]');
    var panels = wrap.querySelectorAll('[data-split-panel]');

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-split-tab');

        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        panels.forEach(function (panel) {
          panel.classList.toggle('is-active', panel.getAttribute('data-split-panel') === target);
        });
      });
    });
  });
})();

(() => {
  'use strict';

  const galleryItems = [...document.querySelectorAll('[data-custom-gallery]')];

  if (!galleryItems.length) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'custom-gallery-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', '查看同款婚紗細節');
  lightbox.innerHTML = `
    <button class="custom-gallery-close" type="button" aria-label="關閉圖片">×</button>
    <button class="custom-gallery-prev" type="button" aria-label="上一張細節照片">←</button>
    <figure>
      <img src="" alt="">
      <figcaption></figcaption>
    </figure>
    <button class="custom-gallery-next" type="button" aria-label="下一張細節照片">→</button>
    <div class="custom-gallery-thumbs" aria-label="同款細節照片選擇"></div>
  `;
  document.body.appendChild(lightbox);

  const image = lightbox.querySelector('img');
  const caption = lightbox.querySelector('figcaption');
  const thumbnails = lightbox.querySelector('.custom-gallery-thumbs');
  const closeButton = lightbox.querySelector('.custom-gallery-close');
  const previousButton = lightbox.querySelector('.custom-gallery-prev');
  const nextButton = lightbox.querySelector('.custom-gallery-next');
  let currentPhotos = [];
  let currentIndex = 0;
  let previousFocus = null;

  let fadeTimer = null;

  const render = index => {
    currentIndex = (index + currentPhotos.length) % currentPhotos.length;
    const photo = currentPhotos[currentIndex];

    window.clearTimeout(fadeTimer);
    image.classList.add('is-fading');
    fadeTimer = window.setTimeout(() => {
      image.src = photo.src;
      image.alt = photo.alt;
      image.classList.remove('is-fading');
    }, 180);

    caption.textContent = `${currentIndex + 1} / ${currentPhotos.length}`;
    thumbnails.querySelectorAll('button').forEach((button, buttonIndex) => {
      button.classList.toggle('is-active', buttonIndex === currentIndex);
      button.setAttribute('aria-current', buttonIndex === currentIndex ? 'true' : 'false');
    });
  };

  const close = () => {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    image.removeAttribute('src');
    thumbnails.replaceChildren();
    previousFocus?.focus?.();
    previousFocus = null;
  };

  const open = item => {
    const sources = item.dataset.customGallery.split('|').map(source => source.trim()).filter(Boolean);
    const title = item.dataset.customAlt || item.querySelector('img')?.alt || '婚紗作品';
    currentPhotos = sources.map((src, index) => ({
      src,
      alt: index === 0 ? title : `${title} 細節照片 ${index}`
    }));
    previousFocus = document.activeElement;
    thumbnails.replaceChildren(...currentPhotos.map((photo, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `查看第 ${index + 1} 張細節照片`);
      button.addEventListener('click', () => render(index));
      const thumb = document.createElement('img');
      thumb.src = photo.src;
      thumb.alt = '';
      button.appendChild(thumb);
      return button;
    }));
    render(0);
    lightbox.classList.add('is-open');
    document.body.classList.add('is-locked');
    closeButton.focus();
  };

  galleryItems.forEach(item => item.addEventListener('click', event => {
    event.preventDefault();
    open(item);
  }));

  closeButton.addEventListener('click', close);
  previousButton.addEventListener('click', () => render(currentIndex - 1));
  nextButton.addEventListener('click', () => render(currentIndex + 1));
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) close();
  });
  window.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') render(currentIndex - 1);
    if (event.key === 'ArrowRight') render(currentIndex + 1);
  });
})();


/* =========================================================
   Bridal Collection Slider
========================================================= */

(() => {

  const slider = document.querySelector(
    "[data-bridal-collection-slider]"
  );

  if (!slider) return;


  const slides = slider.querySelectorAll(
    "[data-bridal-collection-slide]"
  );

  const prevButton = slider.querySelector(
    "[data-bridal-collection-prev]"
  );

  const nextButton = slider.querySelector(
    "[data-bridal-collection-next]"
  );

  const currentNumber = slider.querySelector(
    "[data-bridal-collection-current]"
  );


  if (slides.length <= 1) return;


  let currentIndex = 0;
  let autoplayTimer;


  const updateSlider = (nextIndex) => {

    slides[currentIndex].classList.remove(
      "is-active"
    );

    currentIndex =
      (nextIndex + slides.length) % slides.length;

    slides[currentIndex].classList.add(
      "is-active"
    );


    if (currentNumber) {

      currentNumber.textContent =
        String(currentIndex + 1).padStart(2, "0");

    }

  };


  const nextSlide = () => {

    updateSlider(currentIndex + 1);

  };


  const previousSlide = () => {

    updateSlider(currentIndex - 1);

  };


  const startAutoplay = () => {

    window.clearInterval(autoplayTimer);

    autoplayTimer = window.setInterval(
      nextSlide,
      4500
    );

  };


  const stopAutoplay = () => {

    window.clearInterval(autoplayTimer);

  };


  nextButton?.addEventListener(
    "click",
    () => {

      nextSlide();
      startAutoplay();

    }
  );


  prevButton?.addEventListener(
    "click",
    () => {

      previousSlide();
      startAutoplay();

    }
  );


  slider.addEventListener(
    "mouseenter",
    stopAutoplay
  );


  slider.addEventListener(
    "mouseleave",
    startAutoplay
  );


  slider.addEventListener(
    "focusin",
    stopAutoplay
  );


  slider.addEventListener(
    "focusout",
    startAutoplay
  );


  startAutoplay();

})();

/*-----------------------------------------------------*/



  

(function () {

  var section = document.querySelector('.bridal-split');
  if (!section) return;

  var stage = section.querySelector('.bridal-split-stage');
  var frame = section.querySelector('.bridal-split-frame');
  var image = section.querySelector('.bridal-split-image');
  if (!stage || !frame || !image) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var small  = window.matchMedia('(max-width: 699px)');

  var travel = 0;
  var ticking = false;


  function measure() {
    travel = image.offsetHeight - frame.offsetHeight;
    if (travel < 0) travel = 0;
  }


  function update() {
    ticking = false;

    if (reduce.matches || small.matches || travel === 0) {
      image.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    var rect = section.getBoundingClientRect();

    var total = rect.height - stage.offsetHeight;
    var progress = total > 0 ? -rect.top / total : 0;

    if (progress < 0) progress = 0;
    if (progress > 1) progress = 1;

    image.style.transform =
      'translate3d(0, ' + (-travel * progress) + 'px, 0)';
  }


  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }


  function onResize() {
    measure();
    update();
  }


  if (image.complete) {
    onResize();
  } else {
    image.addEventListener('load', onResize);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);

  reduce.addEventListener('change', onResize);
  small.addEventListener('change', onResize);

  if (window.ResizeObserver) {
    new ResizeObserver(onResize).observe(frame);
  }

})();

(function () {
  var frame = document.querySelector('.brand-story-scroll-frame');
  var image = document.querySelector('.brand-story-scroll-image');
  if (!frame || !image) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var ticking = false;

  function update() {
    ticking = false;

    if (reduce.matches) {
      image.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    var travel = image.offsetHeight - frame.offsetHeight;
    var rect = frame.getBoundingClientRect();
    var progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);

    progress = Math.max(0, Math.min(1, progress));
    image.style.transform = 'translate3d(0, ' + (-travel * progress) + 'px, 0)';
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  function onResize() {
    requestUpdate();
  }

  if (image.complete) {
    onResize();
  } else {
    image.addEventListener('load', onResize);
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', onResize);
  reduce.addEventListener('change', onResize);
})();

