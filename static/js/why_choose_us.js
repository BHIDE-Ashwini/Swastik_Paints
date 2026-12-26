function initWhyUsScroll() {
  const section = document.querySelector('#why-us');

  if (!section) return;

  const sticky = section.querySelector('.why-sticky');
  const cards = section.querySelectorAll('.why-card');

  if (!sticky || !cards.length) return;

  let ticking = false;

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function updateCards() {
    ticking = false;

    if (window.innerWidth < 992) {
      return;
    }

    const sectionRect = section.getBoundingClientRect();
    const stickyRect = sticky.getBoundingClientRect();

    /*
     * Calculate how far the sticky section has progressed.
     *
     * 0 = first card
     * 1 = last card
     */
    const scrollDistance =
      sectionRect.height - stickyRect.height;

    if (scrollDistance <= 0) return;

    const stickyTop = parseFloat(
      getComputedStyle(sticky).top
    ) || 0;

    const progress = clamp(
      (stickyTop - sectionRect.top) / scrollDistance,
      0,
      1
    );

    /*
     * Convert section progress into card progress.
     *
     * 0 -> Card 1
     * 1 -> Card 2
     * 2 -> Card 3
     */
    const cardProgress = progress * (cards.length - 1);

    cards.forEach((card, index) => {
      const distance = index - cardProgress;
      const absoluteDistance = Math.abs(distance);

      /*
       * Each card independently moves through the viewport.
       */
      const offset = distance * 105;

      /*
       * Fade cards as they move away from the active position.
       */
      const opacity = clamp(
        1 - absoluteDistance * 1.35,
        0,
        1
      );

      const scale = 1 - Math.min(
        absoluteDistance,
        1
      ) * 0.035;

      card.style.setProperty(
        '--card-offset',
        offset
      );

      card.style.setProperty(
        '--card-opacity',
        opacity
      );

      card.style.transform =
        `translate3d(0, ${offset}%, 0) scale(${scale})`;

      card.style.zIndex =
        String(100 - Math.round(absoluteDistance * 10));

      card.setAttribute(
        'aria-hidden',
        absoluteDistance > 0.75 ? 'true' : 'false'
      );
    });
  }

  function requestUpdate() {
    if (ticking) return;

    ticking = true;

    requestAnimationFrame(updateCards);
  }

  window.addEventListener('scroll', requestUpdate, {
    passive: true
  });

  window.addEventListener('resize', requestUpdate);

  updateCards();
}
window.addEventListener('load', initWhyUsScroll);