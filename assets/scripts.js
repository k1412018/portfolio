/* =========================================================
   共通スクリプト（全ページで読み込み）
   - 制作事例フィルター（index.html のみで発火）
   対象要素がなければ early return するので、
   全ページで safe に読み込める。
   ========================================================= */

/* ---------- Works Filter (index.html) ---------- */
(function () {
  const buttons = document.querySelectorAll('.works__filter-btn');
  if (buttons.length === 0) return;
  const cards = document.querySelectorAll('.work-card');
  const countNum = document.getElementById('worksCount');
  const empty = document.getElementById('worksEmpty');

  function animateIn() {
    cards.forEach(function (card) {
      card.classList.remove('is-in');
      card.style.animationDelay = '';
    });
    void document.body.offsetWidth; // reflowを挟んでアニメーションを再生し直す
    let i = 0;
    cards.forEach(function (card) {
      if (card.classList.contains('is-hidden')) return;
      card.style.animationDelay = Math.min(i * 40, 320) + 'ms';
      card.classList.add('is-in');
      i++;
    });
  }

  function applyFilter(filter) {
    let visible = 0;
    cards.forEach(function (card) {
      const tags = (card.dataset.tags || '').split(',').map(function (t) { return t.trim(); });
      const show = filter === 'all' || tags.indexOf(filter) !== -1;
      card.classList.toggle('is-hidden', !show);
      if (show) visible++;
    });
    if (countNum) countNum.textContent = String(visible);
    if (empty) empty.hidden = visible !== 0;
    animateIn();
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      applyFilter(btn.dataset.filter);
    });
  });

  animateIn(); // 初回表示もフィルター時と同じ動きで揃える
})();


/* ---------- Page Top（スクロールすると右下に現れる） ---------- */
(function () {
  const el = document.querySelector('.page-top');
  if (!el) return;

  const SHOW_FROM = 300;   // これ以上スクロールしたら表示
  let ticking = false;

  function update() {
    el.classList.toggle('is-visible', window.scrollY > SHOW_FROM);
    ticking = false;
  }
  // scroll は高頻度で飛んでくるので rAF で間引く
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });

  update();  // 再読み込みで途中位置から始まる場合に備えて初期判定
})();
