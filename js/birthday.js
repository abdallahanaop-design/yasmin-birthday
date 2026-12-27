/* التفاعلات: الرسالة، صندوق الهدية، الموسيقى الاختيارية، والانتقال للمشاهد. */
(() => {
  const cfg = window.YASMIN_CONFIG;
  const toast = document.getElementById('toast');
  const giftBox = document.getElementById('gift-box');
  const letterModal = document.getElementById('letter-modal');
  const letterMessage = document.getElementById('letter-message');
  let toastTimer, messageIndex = 0, giftOpened = false, messageTimer, experienceStarted = false;
  const messageText = document.getElementById('message-text');
  const dots = document.getElementById('message-dots');
  const music = new Audio(); music.loop = true; music.preload = 'none'; music.src = cfg.audioPath;
  music.addEventListener('error', () => { document.getElementById('sound-icon').textContent = '♫'; });

  function showToast(text) { toast.textContent = text; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 3200); }
  function renderMessage(index, animate = true) {
    messageIndex = (index + cfg.messages.length) % cfg.messages.length;
    if (animate) messageText.classList.add('changing');
    setTimeout(() => { messageText.textContent = cfg.messages[messageIndex]; messageText.classList.remove('changing'); }, animate ? 230 : 0);
    [...dots.children].forEach((dot, i) => dot.classList.toggle('active', i === messageIndex));
  }
  cfg.messages.forEach((_, i) => { const dot = document.createElement('button'); dot.type = 'button'; dot.className = 'message-dot'; dot.setAttribute('aria-label', `عرض الرسالة ${i + 1}`); dot.addEventListener('click', () => { renderMessage(i); restartMessageTimer(); }); dots.appendChild(dot); });
  function restartMessageTimer() { clearInterval(messageTimer); messageTimer = setInterval(() => renderMessage(messageIndex + 1), 5200); }
  document.getElementById('previous-message').addEventListener('click', () => { renderMessage(messageIndex - 1); restartMessageTimer(); });
  document.getElementById('next-message').addEventListener('click', () => { renderMessage(messageIndex + 1); restartMessageTimer(); });
  renderMessage(0, false); restartMessageTimer();

  function openLetter() { giftOpened = true; giftBox.classList.add('open'); letterMessage.textContent = cfg.letter; letterModal.classList.add('open'); letterModal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; if (window.YasminEffects) window.YasminEffects.burst(window.innerWidth / 2, window.innerHeight * .38); }
  function closeLetter() { letterModal.classList.remove('open'); letterModal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  document.getElementById('open-gift').addEventListener('click', openLetter);
  document.getElementById('close-letter').addEventListener('click', closeLetter);
  letterModal.querySelector('[data-close-letter]').addEventListener('click', closeLetter);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLetter(); });

  document.getElementById('more-fireworks').addEventListener('click', () => { if (window.YasminEffects) { window.YasminEffects.startFireworks(); setTimeout(() => window.YasminEffects.stopFireworks(), 8500); } showToast('أمنيات حلوة بتنور السما علشانك ✨'); });
  const soundToggle = document.getElementById('sound-toggle');
  soundToggle.addEventListener('click', async () => {
    if (!music.paused) { music.pause(); document.getElementById('sound-icon').textContent = '♫'; showToast('الصوت اتوقف'); return; }
    try { await music.play(); document.getElementById('sound-icon').textContent = '♪'; showToast('الصوت اشتغل'); }
    catch { showToast('أضيفي ملف موسيقى باسم music.mp3 داخل assets/audio لتفعيل الصوت.'); }
  });

  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); if (entry.target.closest('#sky') && cfg.effects.fireworks && !experienceStarted) { experienceStarted = true; if (window.YasminEffects) { window.YasminEffects.startFireworks(); setTimeout(() => window.YasminEffects.stopFireworks(), 6500); } } } }), { threshold: .18 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  window.addEventListener('scroll', () => document.getElementById('topbar').classList.toggle('scrolled', window.scrollY > 25), { passive: true });

  function beginExperience() {
    document.getElementById('home').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    if (window.YasminEffects) window.YasminEffects.burst(window.innerWidth / 2, window.innerHeight * .3);
  }
  function replayAll() {
    closeLetter(); if (window.YasminGallery) window.YasminGallery.close();
    giftBox.classList.remove('open'); giftOpened = false;
    if (window.YasminCake) window.YasminCake.reset();
    if (window.YasminEffects) window.YasminEffects.stopFireworks();
    experienceStarted = false; window.scrollTo({ top: 0, behavior: 'smooth' }); window.YasminIntro.play();
  }
  document.getElementById('replay-all').addEventListener('click', replayAll);
  window.YasminBirthday = { beginExperience, toast: showToast, replayAll };
})();
