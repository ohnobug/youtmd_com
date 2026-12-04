(() => {
  'use strict';
  document.documentElement.classList.add('js-enabled');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const setMenu = (open) => {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false); menu.focus();
    }
  });
  matchMedia('(min-width: 40.001em)').addEventListener('change', (event) => { if (event.matches) setMenu(false); });

  const tabs = [...document.querySelectorAll('[data-tab]')];
  const selectTab = (tab, focus = false) => {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); selectTab(tabs[next], true); }
    });
  });
  document.querySelectorAll('[data-screen-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      const tab = tabs.find((item) => item.dataset.tab === link.dataset.screenJump);
      if (tab) selectTab(tab);
    });
  });

  const previews = [...document.querySelectorAll('[data-image]')];
  const dialog = document.querySelector('.image-dialog');
  const image = document.getElementById('preview-image');
  const title = document.getElementById('preview-title');
  const description = document.getElementById('preview-description');
  let previewIndex = 0;
  const renderPreview = () => {
    const preview = previews[previewIndex];
    const source = preview.querySelector('img');
    const panel = preview.closest('[role="tabpanel"]');
    image.src = source.src;
    image.alt = source.alt;
    title.textContent = document.getElementById(panel.getAttribute('aria-labelledby')).textContent;
    description.textContent = panel.querySelector('figcaption').textContent;
  };
  const changePreview = (delta) => {
    previewIndex = (previewIndex + delta + previews.length) % previews.length;
    renderPreview();
  };
  previews.forEach((preview, index) => preview.addEventListener('click', () => {
    previewIndex = index; renderPreview(); dialog.showModal(); document.body.classList.add('preview-open');
  }));
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => document.body.classList.remove('preview-open'));
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.querySelectorAll('[data-preview-direction]').forEach((button) => button.addEventListener('click', () => changePreview(Number(button.dataset.previewDirection))));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault(); changePreview(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
})();
