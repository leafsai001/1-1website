(() => {

  const root =
    document.querySelector(
      '.new-bridal-page'
    );

  if (!root) return;


  /* =====================================================
     Mobile Navigation
  ====================================================== */

  const header =
    root.querySelector(
      '[data-header]'
    );

  const nav =
    root.querySelector(
      '[data-nav]'
    );

  const navToggle =
    root.querySelector(
      '[data-nav-toggle]'
    );


  if (
    header &&
    nav &&
    navToggle
  ) {

    navToggle.addEventListener(
      'click',
      () => {

        const isOpen =
          nav.classList.toggle(
            'is-open'
          );

        navToggle.classList.toggle(
          'is-active',
          isOpen
        );

        header.classList.toggle(
          'is-open',
          isOpen
        );

        navToggle.setAttribute(
          'aria-expanded',
          String(isOpen)
        );

      }
    );


    nav.querySelectorAll('a')
      .forEach(link => {

        link.addEventListener(
          'click',
          () => {

            nav.classList.remove(
              'is-open'
            );

            navToggle.classList.remove(
              'is-active'
            );

            header.classList.remove(
              'is-open'
            );

            navToggle.setAttribute(
              'aria-expanded',
              'false'
            );

          }
        );

      });

  }


  /* =====================================================
     Scroll Reveal
  ====================================================== */

  const revealItems =
    root.querySelectorAll(
      '.new-bridal-reveal'
    );


  if (
    'IntersectionObserver'
    in window
  ) {

    const observer =
      new IntersectionObserver(
        entries => {

          entries.forEach(
            entry => {

              if (
                !entry.isIntersecting
              ) {
                return;
              }

              entry.target
                .classList
                .add(
                  'is-visible'
                );

              observer.unobserve(
                entry.target
              );

            }
          );

        },
        {
          threshold: 0.12,

          rootMargin:
            '0px 0px -50px 0px'
        }
      );


    revealItems.forEach(
      item => observer.observe(item)
    );

  } else {

    revealItems.forEach(
      item =>
        item.classList.add(
          'is-visible'
        )
    );

  }


  /* =====================================================
     Lightbox
  ====================================================== */

  const lightboxItems =
    root.querySelectorAll(
      '[data-lightbox-src]'
    );


  if (!lightboxItems.length) {
    return;
  }


  const lightbox =
    document.createElement('div');

  lightbox.className =
    'new-bridal-lightbox';

  lightbox.setAttribute(
    'role',
    'dialog'
  );

  lightbox.setAttribute(
    'aria-modal',
    'true'
  );

  lightbox.innerHTML = `

    <button
      class="new-bridal-lightbox-close"
      type="button"
      aria-label="關閉作品預覽"
    >
      ×
    </button>

    <img
      class="new-bridal-lightbox-image"
      src=""
      alt=""
    >

  `;


  root.appendChild(lightbox);


  const lightboxImage =
    lightbox.querySelector(
      '.new-bridal-lightbox-image'
    );

  const closeButton =
    lightbox.querySelector(
      '.new-bridal-lightbox-close'
    );


  const openLightbox =
    (src, alt) => {

      if (
        !src ||
        !lightboxImage
      ) {
        return;
      }

      lightboxImage.src = src;

      lightboxImage.alt =
        alt || '婚紗作品';

      lightbox.classList.add(
        'is-open'
      );

      document.documentElement
        .style
        .overflow = 'hidden';

    };


  const closeLightbox = () => {

    lightbox.classList.remove(
      'is-open'
    );

    document.documentElement
      .style
      .overflow = '';

    lightboxImage
      .removeAttribute('src');

  };


  lightboxItems.forEach(
    item => {

      item.addEventListener(
        'click',
        () => {

          const src =
            item.getAttribute(
              'data-lightbox-src'
            );

          const image =
            item.querySelector(
              'img'
            );

          const alt =
            image?.getAttribute(
              'alt'
            );

          openLightbox(
            src,
            alt
          );

        }
      );

    }
  );


  closeButton?.addEventListener(
    'click',
    closeLightbox
  );


  lightbox.addEventListener(
    'click',
    event => {

      if (
        event.target === lightbox
      ) {

        closeLightbox();

      }

    }
  );


  window.addEventListener(
    'keydown',
    event => {

      if (
        event.key === 'Escape' &&
        lightbox.classList.contains(
          'is-open'
        )
      ) {

        closeLightbox();

      }

    }
  );

})();