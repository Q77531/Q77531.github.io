(() => {
  const buttons = Array.from(document.querySelectorAll('.copy-button'));
  buttons.forEach((button) => {
    button.addEventListener('click', async () => {
      const block = button.closest('.code-block');
      const code = block ? block.querySelector('code') : null;
      if (!code) return;
      const text = code.textContent || '';
      try {
        await navigator.clipboard.writeText(text);
      } catch (error) {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
      }
      const old = button.textContent;
      button.textContent = '已复制';
      button.classList.add('is-copied');
      window.setTimeout(() => {
        button.textContent = old;
        button.classList.remove('is-copied');
      }, 1400);
    });
  });

  const tocLinks = Array.from(document.querySelectorAll('.page-toc a[href^="#"]'));
  const sections = tocLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setActive = (href) => {
    tocLinks.forEach((link) => {
      const active = link.getAttribute('href') === href;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const syncToc = () => {
    if (!sections.length) return;
    const marker = window.scrollY + 130;
    let current = sections[0];
    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= marker) current = section;
    });
    if (current) setActive('#' + current.id);
  };

  tocLinks.forEach((link) => {
    link.addEventListener('click', () => setActive(link.getAttribute('href')));
  });
  window.addEventListener('scroll', syncToc, { passive: true });
  window.addEventListener('resize', syncToc);
  syncToc();
})();
