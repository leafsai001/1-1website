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
  const styleTabs = document.querySelectorAll(
    '[data-style-tab]'
  );

  const stylePanels = document.querySelectorAll(
    '[data-style-panel]'
  );

  styleTabs.forEach(tab => {

    tab.addEventListener('click', () => {

      const target = tab.dataset.styleTab;

      if (!target) {
        return;
      }


      /* 更新 Tab 狀態 */
      styleTabs.forEach(currentTab => {

        const isActive = currentTab === tab;

        currentTab.classList.toggle(
          'is-active',
          isActive
        );

        currentTab.setAttribute(
          'aria-selected',
          String(isActive)
        );
      });


      /* 更新內容 */
      stylePanels.forEach(panel => {

        const isActive =
          panel.dataset.stylePanel === target;

        panel.classList.toggle(
          'is-active',
          isActive
        );

        panel.hidden = !isActive;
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
        () => {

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