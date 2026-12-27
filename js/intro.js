/* المقدمة التلقائية، مع إمكانية تخطيها أو تشغيلها من جديد. */
(() => {
  const cfg = window.YASMIN_CONFIG;
  const screen = document.getElementById('intro-screen');
  const y = document.getElementById('intro-y');
  const name = document.getElementById('intro-name');
  const greeting = document.getElementById('intro-greeting');
  const subtitle = document.getElementById('intro-subtitle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timers = [], done = false;
  function later(fn, ms) { const id = setTimeout(fn, reduced ? Math.min(ms, 250) : ms); timers.push(id); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function finish() {
    if (done) return; done = true; clearTimers(); screen.classList.add('is-hidden');
    document.body.classList.add('intro-complete');
    if (window.YasminBirthday) window.YasminBirthday.beginExperience();
  }
  function play() {
    done = false; clearTimers(); screen.classList.remove('is-hidden');
    y.className = 'intro-y'; name.className = 'intro-name'; [...name.children].forEach(el => { el.style.animation = 'none'; el.style.opacity = '0'; });
    greeting.className = 'intro-greeting'; subtitle.className = 'intro-subtitle';
    greeting.textContent = cfg.greeting;
    const strong = document.createElement('strong'); strong.textContent = cfg.arabicName;
    // إعادة إبراز الاسم داخل التهنئة باستخدام عقد نصية آمنة.
    greeting.replaceChildren(document.createTextNode('كل سنة وإنتي طيبة يا أجمل ما في الحياة يا '), strong, document.createTextNode(' '));
    const heart = document.createElement('span'); heart.textContent = '♥'; greeting.appendChild(heart);
    y.classList.add('animate');
    later(() => { y.style.opacity = '0'; y.style.transition = 'opacity .5s'; name.classList.add('show'); [...name.children].forEach((el, i) => { el.style.animation = `letterArrive .8s cubic-bezier(.2,.75,.2,1) ${i * .22}s forwards`; }); }, cfg.timings.y);
    later(() => { name.style.transition = 'opacity .45s, filter .45s'; name.style.opacity = '0'; name.style.filter = 'blur(10px)'; }, cfg.timings.y + cfg.timings.name);
    later(() => { greeting.classList.add('show'); subtitle.classList.add('show'); }, cfg.timings.y + cfg.timings.name + 450);
    later(finish, cfg.timings.y + cfg.timings.name + cfg.timings.greeting + 600);
  }
  document.getElementById('skip-intro').addEventListener('click', finish);
  document.getElementById('replay-intro').addEventListener('click', play);
  window.YasminIntro = { play, finish };
  play();
})();
