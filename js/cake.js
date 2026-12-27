/* تفاعلات التورتة والشموع. */
(() => {
  const candles = document.getElementById('candles');
  const cake = document.getElementById('cake-3d');
  const blow = document.getElementById('blow-candles');
  const relight = document.getElementById('reignite-candles');
  let blown = false, busy = false;
  function showToast(message) { if (window.YasminBirthday) window.YasminBirthday.toast(message); }
  blow.addEventListener('click', () => {
    if (busy || blown) { if (blown) showToast('الشموع اتطفت بالفعل… اتمني أمنية حلوة ♥'); return; }
    busy = true; blow.disabled = true; candles.classList.add('off');
    cake.classList.add('turning');
    if (window.YasminEffects) window.YasminEffects.burst(window.innerWidth / 2, window.innerHeight * .42);
    showToast('يا رب سنتك الجديدة تكون مليانة فرحة ونجاح وأيام جميلة ♥');
    setTimeout(() => { blown = true; busy = false; blow.disabled = false; blow.querySelector('span').textContent = 'الشموع اتطفت ♥'; }, 1400);
  });
  relight.addEventListener('click', () => {
    if (busy) return; blown = false; candles.classList.remove('off'); cake.classList.remove('turning');
    blow.querySelector('span').textContent = 'اطفي الشموع'; showToast('أمنية جديدة؟ الشموع رجعت تنوّر ✨');
  });
  window.YasminCake = { reset() { blown = false; busy = false; candles.classList.remove('off'); cake.classList.remove('turning'); blow.disabled = false; blow.querySelector('span').textContent = 'اطفي الشموع'; } };
})();
