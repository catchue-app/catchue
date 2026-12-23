const query = new URLSearchParams(location.search);
const english = query.get('lang') === 'en' || (query.get('lang') !== 'ja' && !(navigator.language || 'ja').toLowerCase().startsWith('ja'));

if (english) {
  const translations = {
    navHow: 'How to play',
    navFeatures: 'Features',
    navContact: 'Contact',
    title: 'Snap it. Stick it.',
    titleAccent: 'Make a photo strip.',
    description: 'Turn something you love into a sticker. Take photo strips with friends and decorate them together.',
    release: 'For iPhone · In testing',
    promoNote: 'The video has no sound, and its text is in Japanese. It combines app screens with illustrations and sample photos.',
    promoDescription: 'A dessert photo becomes a sticker. Friends take photos in a booth, add stickers and drawings, and print a finished photo strip.',
    stickerTitle: 'Snap it. It’s a sticker.',
    stickerShoot: 'Choose the camera icon on the shooting screen to open Sticker Hunt, then snap a photo of something you like.',
    stickerSave: 'Check the cutout and tap Save Sticker. Find your saved sticker under Sticker in Gallery.',
    availability: 'Screens for stickers, Today, PURI, and other sharing features are shown from supported test builds.',
    puriTitle: 'Take a photo strip with friends.',
    puriShoot: 'Swipe right from the camera to open PURI. Invite friends, take photos, and vote for which shots to use.',
    puriDecorate: 'Add drawings and stickers together. When you’re done, tap the print slot to collect your photo strip.',
    todayDetail: 'Post photos taken that day in any selected color, or share a completed PURI photo strip. See your mutual friends’ posts for the day whether or not you have posted.',
    giftsDetail: 'Send stickers you made to mutual friends. Find claimed stickers under Gifts in Gallery and use them in PURI.',
    roomsDetail: 'Create a room and invite friends to find matching colors together. Everyone in the room can see the photos once shooting ends.',
    worksDetail: 'Get your Today collage the next morning and your PURI print after the session. Revisit your creations in the calendar.',
    collageTitle: 'Collages and Y2K',
    collageDetail: 'Choose a shape and background color for your collage. The Y2K skin adds frames such as liquid metal and hologram.',
    access: 'Shoot and edit without signing in. Sign in with Apple to share with friends.',
    privacy: 'Privacy policy',
    bookTitle: 'A sticker book of things you love.',
    moreTitle: 'More fun after the photo.',
    promoLabel: 'Catchue promo video',
    altPhoto: 'A photo of a caramel pudding on a checked background.',
    altSticker: 'The same pudding as a sticker with a white border.',
    altWalkers: 'A cat and a mouse seen from behind, heading for the booth.',
    altPrint: 'A finished four-photo print decorated with stickers and drawings.',
    altBooth: 'A light blue photo booth.',
    altToday: 'Today shows photos posted by your mutual friends.',
    altRooms: 'Rooms shows a button to create a room and a list of joined rooms.',
    altWorks: 'Works shows artwork deliveries in a calendar.',
    altCollage: 'Y2K collage background settings show a photo preview and background, shape, and frame choices.'
  };
  document.documentElement.lang = 'en';
  document.title = 'Catchue — Sticker Hunt and PURI';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = translations[el.dataset.i18n]; });
  document.querySelectorAll('[data-alt]').forEach(el => { el.alt = translations[el.dataset.alt]; });
  document.querySelectorAll('[data-label]').forEach(el => { el.setAttribute('aria-label', translations[el.dataset.label]); });
  document.querySelectorAll('[data-screen]').forEach(link => {
    const url = 'assets/screens/' + link.dataset.screen + '-en.webp';
    link.href = url;
    link.querySelector('img').src = url;
  });
  document.querySelector('.brand').href = '?lang=en';
  document.querySelector('.footer-brand').href = '?lang=en';
  document.querySelector('.brand').setAttribute('aria-label', 'Catchue home');
  document.querySelector('nav').setAttribute('aria-label', 'Main navigation');
  document.querySelector('[data-i18n="privacy"]').href = 'privacy/en/';
  const languageLink = document.getElementById('language-link');
  languageLink.href = '?lang=ja';
  languageLink.textContent = '日本語';
  languageLink.lang = 'ja';
}

// 紹介動画：見えている間だけ再生する。動きを減らす設定の人と、自分で止めた人には自動再生しない
const promo = document.getElementById('promo-video');
const toggle = document.getElementById('promo-toggle');
let promoVisible = false;
let stoppedByUser = matchMedia('(prefers-reduced-motion: reduce)').matches;
const showPromoState = () => {
  toggle.classList.toggle('stopped', promo.paused);
  toggle.setAttribute('aria-label', promo.paused ? (english ? 'Play video' : '動画を再生する') : (english ? 'Pause video' : '動画を止める'));
};
promo.controls = false;
toggle.hidden = false;
promo.addEventListener('play', showPromoState);
promo.addEventListener('pause', showPromoState);
toggle.addEventListener('click', () => {
  stoppedByUser = !promo.paused;
  if (stoppedByUser) promo.pause();
  else promo.play().catch(() => {});
});
showPromoState();
new IntersectionObserver(entries => {
  promoVisible = entries[entries.length - 1].isIntersecting;
  if (!promoVisible) promo.pause();
  else if (!stoppedByUser) promo.play().catch(() => {});
}, { threshold: .3 }).observe(promo);

// ステッカー帳：マウスでつまんで動かせる
const sheet = document.getElementById('sheet');
const stickers = ['pudding', 'headphones', 'mikan', 'skate', 'matcha', 'tulip', 'record', 'softcream', 'burger', 'camera', 'banana', 'cake', 'sunglasses', 'cherry', 'fan', 'donut', 'sneaker', 'melon', 'star', 'croissant', 'basketball'];
stickers.forEach((name, i) => {
  const img = new Image();
  img.loading = 'lazy';
  img.alt = '';
  img.width = img.height = 280;
  img.draggable = false;
  img.src = 'assets/home/' + name + '.webp';
  img.style.setProperty('--r', [-8, 6, -3, 9, -6, 4, -10][i % 7] + (i > 6 ? 3 : 0) + 'deg');
  sheet.append(img);
});
let held = null;
let order = 1;
sheet.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse' || e.button !== 0 || e.target === sheet) return;
  const img = e.target;
  held = { img, x: e.clientX - (img.dx || 0), y: e.clientY - (img.dy || 0) };
  img.setPointerCapture(e.pointerId);
  img.classList.add('held');
  img.style.position = 'relative';
  img.style.zIndex = order++;
});
sheet.addEventListener('pointermove', e => {
  if (!held) return;
  held.img.dx = e.clientX - held.x;
  held.img.dy = e.clientY - held.y;
  held.img.style.translate = held.img.dx + 'px ' + held.img.dy + 'px';
});
const release = () => { if (held) held.img.classList.remove('held'); held = null; };
sheet.addEventListener('pointerup', release);
sheet.addEventListener('pointercancel', release);
