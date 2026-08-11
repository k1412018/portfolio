/* =========================================================
   共通スクリプト（全ページで読み込み）
   - ハンバーガー / ドロワー（全ページ共通）
   - 制作事例フィルター（index.html のみで発火）
   どちらも対象要素がなければ early return するので、
   全ページで safe に読み込める。
   ========================================================= */

/* ---------- Hamburger / Drawer ---------- */
(function () {
  const hamburger = document.querySelector('.hamburger');
  const drawer = document.getElementById('drawer');
  const closeBtn = document.querySelector('.drawer__close');
  if (!hamburger || !drawer) return;
  function setOpen(open) {
    hamburger.classList.toggle('is-open', open);
    drawer.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    hamburger.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  }
  hamburger.addEventListener('click', function () {
    setOpen(!hamburger.classList.contains('is-open'));
  });
  if (closeBtn) closeBtn.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
  });
})();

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
