(() => {
  const header = document.querySelector('.site-header');
  const nav = document.getElementById('main-nav');
  const toggle = document.getElementById('menu-toggle');
  const compact = window.matchMedia('(max-width: 1100px)');
  const entries = Array.from(nav.querySelectorAll('a[href^="#"]'), link => ({
    link,
    sections: [document.getElementById(link.hash.slice(1))]
  }));
  const explorer = document.getElementById('explore');
  if (explorer) entries.find(({ link }) => link.hash === '#projects').sections.push(explorer);

  let activeLink;
  let frame = 0;
  function updateLocation() {
    frame = 0;
    const readingLine = (compact.matches ? header.offsetHeight : 0) + Math.min(120, innerHeight * 0.18);
    const active = entries.find(({ sections }) => sections.some(section => {
      if (!section) return false;
      const bounds = section.getBoundingClientRect();
      return bounds.top <= readingLine && bounds.bottom > readingLine;
    }))?.link;
    if (active === activeLink) return;
    activeLink?.removeAttribute('aria-current');
    active?.setAttribute('aria-current', 'location');
    activeLink = active;
  }
  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateLocation);
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  new ResizeObserver(scheduleUpdate).observe(document.querySelector('main'));
  updateLocation();

  // The disclosure's expanded state, Escape and outside-click handling live in app.js.
  toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') nav.querySelector('a').focus();
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget) && toggle.getAttribute('aria-expanded') === 'true') {
      toggle.click();
    }
  });
  compact.addEventListener('change', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') toggle.click();
    scheduleUpdate();
  });
})();
