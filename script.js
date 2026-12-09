(() => {
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#primary-navigation');

  if (!header || !menuToggle || !navigation) return;

  const setMenuOpen = (isOpen) => {
    header.classList.toggle('is-menu-open', isOpen);
    navigation.inert = !isOpen && window.matchMedia('(max-width: 760px)').matches;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
  };

  navigation.inert = window.matchMedia('(max-width: 760px)').matches;

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) setMenuOpen(false);
  });

  window.addEventListener('resize', () => {
    if (window.matchMedia('(min-width: 761px)').matches) {
      setMenuOpen(false);
      navigation.inert = false;
    } else if (menuToggle.getAttribute('aria-expanded') !== 'true') {
      navigation.inert = true;
    }
  });
})();


// Each gallery owns its controls. Scrolling one carousel never affects another.
(() => {
  document.querySelectorAll('.placement-carousel').forEach((carousel) => {
    const track = carousel.querySelector('.placement-track');
    if (!track) return;

    const getStep = () => {
      const card = track.querySelector('.placement-card');
      if (!card) return track.clientWidth * 0.8;
      const styles = window.getComputedStyle(track);
      const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
      return card.getBoundingClientRect().width + gap;
    };

    carousel.querySelectorAll('[data-carousel-scroll]').forEach((button) => {
      button.addEventListener('click', () => {
        const direction = Number(button.dataset.carouselScroll) || 1;
        track.scrollBy({ left: direction * getStep(), behavior: 'smooth' });
      });
    });
  });
})();
