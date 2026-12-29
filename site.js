// Tabby website: small interactions only. The demo runs in an iframe from newtab.html.
(function () {
  // Header gets a soft glass background after the page scrolls.
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu.
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const setMenu = open => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
  document.addEventListener('click', event => {
    if (links.classList.contains('open') && !event.target.closest('.nav')) setMenu(false);
  });

  // Water background gallery.
  const styles = {
    text: { name: 'Text Waves', note: 'Your word, drawn in waves', alt: 'Tabby new tab with the Text Waves background' },
    photo: { name: 'Your Photo or Video', note: 'Your own wallpaper', alt: 'Tabby new tab with your own photo as the wallpaper' },
    bends: { name: 'Color Bends', note: 'Wide ribbons of light', alt: 'Tabby new tab with the Color Bends background' },
    flux: { name: 'Flux Lines', note: 'Thin lines of light', alt: 'Tabby new tab with the Flux Lines background' },
    pixels: { name: 'Pixel Blast', note: 'A field of glowing dots', alt: 'Tabby new tab with the Pixel Blast background' }
  };
  const tabs = Array.from(document.querySelectorAll('.water-tab'));
  const preview = document.getElementById('waterPreview');
  const nameEl = document.getElementById('waterName');
  const noteEl = document.getElementById('waterNote');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let fadeTimer;
  const showStyle = key => {
    const style = styles[key];
    if (!style) return;
    tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.style === key)));
    nameEl.textContent = style.name;
    noteEl.textContent = style.note;
    const src = `assets/shots/${key}.webp`;
    clearTimeout(fadeTimer);
    if (reducedMotion.matches) {
      preview.src = src;
      preview.alt = style.alt;
      return;
    }
    preview.classList.add('is-swapping');
    fadeTimer = setTimeout(() => {
      let done = false;
      let showTimer;
      const show = () => {
        if (done) return;
        done = true;
        clearTimeout(showTimer);
        preview.classList.remove('is-swapping');
      };
      showTimer = setTimeout(show, 700);
      preview.addEventListener('load', show, { once: true });
      preview.addEventListener('error', show, { once: true });
      preview.src = src;
      preview.alt = style.alt;
    }, 180);
  };
  tabs.forEach(tab => tab.addEventListener('click', () => showStyle(tab.dataset.style)));
  const tabGroup = document.querySelector('.water-tabs');
  if (tabGroup) {
    tabGroup.addEventListener('keydown', event => {
      const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      const current = tabs.indexOf(document.activeElement);
      if (current === -1) return;
      event.preventDefault();
      let next = current;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (current - 1 + tabs.length) % tabs.length;
      else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (current + 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      tabs[next].focus();
      showStyle(tabs[next].dataset.style);
    });
  }

  // Preload the other shots after the page is idle, so switching feels instant.
  const warm = () => Object.keys(styles).forEach(key => { const img = new Image(); img.src = `assets/shots/${key}.webp`; });
  if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 3000 });
  else window.addEventListener('load', warm, { once: true });

  // Active nav link follows the section in view.
  const navItems = Array.from(document.querySelectorAll('.nav-links > a[href^="#"]'))
    .map(link => ({ link, section: document.querySelector(link.getAttribute('href')) }))
    .filter(item => item.section);
  const setActiveNav = () => {
    const y = window.scrollY + 140;
    let current = null;
    navItems.forEach(({ section }) => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= y) current = section;
    });
    const afterNav = document.getElementById('open-source');
    if (afterNav) {
      const top = afterNav.getBoundingClientRect().top + window.scrollY;
      if (top <= y) current = null;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = null;
    navItems.forEach(({ link, section }) => {
      const on = section === current;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  if (navItems.length) {
    setActiveNav();
    window.addEventListener('scroll', setActiveNav, { passive: true });
    window.addEventListener('resize', setActiveNav);
  }

  // Download button: the caret opens the Chrome / Firefox choices on touch screens.
  const downloadMenus = Array.from(document.querySelectorAll('.download-menu'));
  const closeDownloads = except => downloadMenus.forEach(menu => {
    if (menu === except) return;
    menu.classList.remove('open');
    const caret = menu.querySelector('.download-caret');
    if (caret) caret.setAttribute('aria-expanded', 'false');
  });
  downloadMenus.forEach(menu => {
    const caret = menu.querySelector('.download-caret');
    if (!caret) return;
    caret.addEventListener('click', event => {
      event.stopPropagation();
      const open = !menu.classList.contains('open');
      closeDownloads(menu);
      menu.classList.toggle('open', open);
      caret.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.download-menu')) closeDownloads();
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeDownloads(); });

  // Chrome download links also scroll down to the Install in a minute steps.
  // The link still downloads tabby.zip. Firefox links do nothing extra.
  document.querySelectorAll('.download-menu a[href*="tabby.zip"]').forEach(link => {
    link.addEventListener('click', () => {
      closeDownloads();
      document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Copy buttons for the extension addresses in the install steps.
  const copyText = async text => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch (_) { /* fall back below */ }
    }
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  };
  const copyStatus = document.getElementById('copyStatus');
  let copyStatusTimer;
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy || '';
      await copyText(text);
      btn.classList.add('copied');
      btn.setAttribute('aria-label', 'Copied');
      if (copyStatus) {
        copyStatus.textContent = `Copied ${text}`;
        clearTimeout(copyStatusTimer);
        copyStatusTimer = setTimeout(() => { copyStatus.textContent = ''; }, 1600);
      }
      clearTimeout(btn.copyTimer);
      btn.copyTimer = setTimeout(() => {
        btn.classList.remove('copied');
        btn.setAttribute('aria-label', `Copy ${text}`);
      }, 1600);
    });
  });

  // Smooth entrance: content fades in, unblurs and lifts up as it enters the screen.
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const targets = [];
    document.querySelectorAll('.hero-copy > *, .showcase').forEach((el, i) => targets.push({ el, delay: Math.min(i, 4) * 90 }));
    document.querySelectorAll('main > section:not(.hero) > .wrap > *, .site-footer .footer-inner > *').forEach((el, i) => targets.push({ el, delay: Math.min(i, 4) * 70 }));
    targets.forEach(({ el, delay }) => {
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', delay + 'ms');
    });
    let observerWorked = false;
    const revealAll = () => targets.forEach(({ el }) => el.classList.add('is-in'));
    const observer = new IntersectionObserver(entries => {
      observerWorked = true;
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(({ el }) => observer.observe(el));
    // Fail-safe: if the observer gives no answer, show everything.
    setTimeout(() => {
      if (observerWorked) return;
      revealAll();
      observer.disconnect();
    }, 2500);
    window.addEventListener('beforeprint', revealAll);
  }
})();
