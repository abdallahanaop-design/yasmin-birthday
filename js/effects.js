/* مؤثرات الخلفية: نجوم خفيفة، ألعاب نارية، وهالة مؤشر الماوس. */
(() => {
  const cfg = window.YASMIN_CONFIG;
  const starCanvas = document.getElementById('stars-canvas');
  const starCtx = starCanvas.getContext('2d');
  const fireCanvas = document.getElementById('fireworks-canvas');
  const fireCtx = fireCanvas.getContext('2d');
  const glow = document.querySelector('.cursor-glow');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, stars = [], particles = [], rafId = 0, fireActive = false, lastBurst = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    [starCanvas, fireCanvas].forEach(canvas => { canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); canvas.style.width = `${width}px`; canvas.style.height = `${height}px`; });
    starCtx.setTransform(dpr, 0, 0, dpr, 0, 0); fireCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.min(120, Math.floor(width / 10)) }, () => ({ x: Math.random() * width, y: Math.random() * height, r: Math.random() * 1.5 + .3, a: Math.random() * .65 + .15, speed: Math.random() * .009 + .002 }));
  }
  function drawStars(time = 0) {
    starCtx.clearRect(0, 0, width, height);
    stars.forEach(s => { const twinkle = .65 + Math.sin(time * s.speed + s.x) * .3; starCtx.beginPath(); starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2); starCtx.fillStyle = `rgba(255,225,242,${s.a * twinkle})`; starCtx.fill(); });
  }
  function burst(x = Math.random() * width, y = Math.random() * height * .55) {
    const palette = ['#f5b8d3', '#f0d2a0', '#fff3fb', '#d8a5ee', '#ff8fbd'];
    const count = reducedMotion ? 12 : 42;
    for (let i = 0; i < count; i++) { const angle = Math.PI * 2 * i / count; const speed = Math.random() * 2.8 + .8; particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, decay: Math.random() * .014 + .009, r: Math.random() * 2.2 + .7, color: palette[Math.floor(Math.random() * palette.length)] }); }
  }
  function drawFireworks(now = 0) {
    fireCtx.clearRect(0, 0, width, height);
    if (fireActive && now - lastBurst > (reducedMotion ? 1800 : 950)) { burst(Math.random() * width, Math.random() * height * .48 + 20); lastBurst = now; }
    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .018; p.vx *= .99; p.life -= p.decay; fireCtx.globalAlpha = Math.max(0, p.life); fireCtx.fillStyle = p.color; fireCtx.beginPath(); fireCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); fireCtx.fill(); });
    fireCtx.globalAlpha = 1;
  }
  function frame(now) { drawStars(now); if (fireActive || particles.length) drawFireworks(now); rafId = requestAnimationFrame(frame); }
  function startFireworks() { fireActive = true; fireCanvas.classList.add('active'); burst(width * .5, height * .3); lastBurst = performance.now(); }
  function stopFireworks() { fireActive = false; fireCanvas.classList.remove('active'); }
  window.YasminEffects = { burst, startFireworks, stopFireworks };
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(rafId); } else { cancelAnimationFrame(rafId); rafId = requestAnimationFrame(frame); } });
  if (cfg.effects.cursorGlow && !reducedMotion && matchMedia('(pointer:fine)').matches) { window.addEventListener('pointermove', e => { glow.style.left = `${e.clientX}px`; glow.style.top = `${e.clientY}px`; }, { passive: true }); } else { glow.hidden = true; }
  resize(); rafId = requestAnimationFrame(frame);
})();
