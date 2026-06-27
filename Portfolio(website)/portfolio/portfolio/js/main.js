/* ═══════════════════════════════════════
   PORTFOLIO — main.js
   ✏️  Easy edits marked with ✏️
   ═══════════════════════════════════════ */


/* ══════════════════════════
   BURGER MENU
══════════════════════════ */
const burger  = document.getElementById('burgerBtn');
const overlay = document.getElementById('menuOverlay');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  overlay.classList.toggle('open');
  // prevent page scroll while menu is open
  document.body.style.overflow = overlay.classList.contains('open') ? 'hidden' : '';
});

// toggle accordion categories inside the menu
function toggleCat(id) {
  document.getElementById(id).classList.toggle('expanded');
}

// filter and close menu at same time (called from menu links)
function filterAndClose(cat) {
  filterCards(cat, null);
  burger.classList.remove('open');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => {
    document.getElementById('workGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}


/* ══════════════════════════
   FILTER CARDS
══════════════════════════ */
function filterCards(cat, btn) {
  // update active button style
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  // show / hide cards based on category
  document.querySelectorAll('.card').forEach(card => {
    if (cat === 'all' || card.dataset.cat === cat) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}


/* ══════════════════════════
   LIGHTBOX
   Opens when you click a card
══════════════════════════ */
function openLightbox(type, src) {
  const box     = document.getElementById('lightbox');
  const content = document.getElementById('lightboxContent');

  if (type === 'image') {
    content.innerHTML = `<img src="${src}" alt="Work preview">`;
  } else if (type === 'video') {
    content.innerHTML = `<video src="${src}" controls autoplay style="max-width:100%;max-height:80vh;border-radius:8px;"></video>`;
  }

  box.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(e) {
  // close if clicked on backdrop or close button
  const box = document.getElementById('lightbox');
  if (!e || e.target === box || e.target.classList.contains('lightbox-close')) {
    // pause video before clearing so it doesn't keep playing in background
    const vid = document.querySelector('#lightboxContent video');
    if (vid) vid.pause();
    box.classList.remove('open');
    document.getElementById('lightboxContent').innerHTML = '';
    document.body.style.overflow = '';
  }
}

// close lightbox with Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox({ target: document.getElementById('lightbox') });
});


/* ══════════════════════════
   CONTACT FORM
   ✏️  To actually send emails,
   sign up at https://formspree.io
   and replace the form action
══════════════════════════ */
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.submit-btn');

  // ✏️ Replace this block with a real fetch() to Formspree when ready
  btn.textContent = 'Sent!';
  btn.style.background = '#4a7a5a';

  setTimeout(() => {
    btn.textContent = 'Send message';
    btn.style.background = '';
    e.target.reset();
  }, 2500);
}