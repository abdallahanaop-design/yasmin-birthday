/* معرض الصور مع نافذة تكبير وإغلاق بزر Escape. */
(() => {
  const cfg = window.YASMIN_CONFIG;
  const modal = document.getElementById('image-modal');
  const modalImage = document.getElementById('modal-image');
  const caption = document.getElementById('modal-caption');
  const cards = [...document.querySelectorAll('.photo-card')];
  function open(index) {
    const item = cfg.gallery[index]; if (!item) return;
    modalImage.src = item.src; modalImage.alt = item.alt; caption.textContent = item.caption;
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  }
  function close() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); modalImage.removeAttribute('src'); document.body.style.overflow = ''; }
  cards.forEach((card, index) => card.addEventListener('click', () => open(Number(card.dataset.imageIndex ?? index))));
  document.getElementById('close-image').addEventListener('click', close);
  modal.querySelector('[data-close-image]').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  // بديل لطيف إذا تعذر تحميل صورة من الإنترنت.
  cards.forEach(card => card.querySelector('img').addEventListener('error', () => { card.classList.add('image-fallback'); card.querySelector('img').style.display = 'none'; card.style.background = 'radial-gradient(circle at 30% 25%, #a75e91, #30203e 65%, #160d23)'; }));
  window.YasminGallery = { open, close };
})();
