/* نقطة الدخول: توحيد إعدادات الموقع والتأكد من أن الصور البديلة لا توقف التجربة. */
(() => {
  const cfg = window.YASMIN_CONFIG;
  document.title = `${cfg.name} — عالم عيد ميلادك`;
  // تحميل صور المعرض من الإعدادات حتى تكون جميعها قابلة للتعديل من ملف واحد.
  document.querySelectorAll('.photo-card').forEach((card, index) => {
    const item = cfg.gallery[index]; if (!item) return;
    const img = card.querySelector('img'); img.src = item.src; img.alt = item.alt;
    const caption = card.querySelector('.photo-caption'); if (caption) caption.firstChild.textContent = item.caption + ' ';
  });
  // إظهار رسالة بسيطة بدلًا من ترك روابط صور مكسورة.
  document.querySelectorAll('img').forEach(img => img.addEventListener('error', () => { img.setAttribute('data-load-error', 'true'); }, { once: true }));
  // دعم زر Enter/Space الطبيعي متوفر لأن عناصر التفاعل أزرار HTML أصلية.
})();
