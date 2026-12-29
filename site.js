'use strict';
/* ====== EDIT HERE ====== */
const AUTHOR = 'Sivashankari Pandian';
const EMAIL = 'psshankari1999@gmail.com';   // where reviews and messages arrive
const TAG = 'BookSite';                      // every email subject starts with [BookSite ...] so Gmail can filter it
/* ======================= */
const $ = id => document.getElementById(id), BOOKS = window.BOOKS || [];
const fmt = d => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const param = k => new URLSearchParams(location.search).get(k);
const find = s => BOOKS.find(b => b.slug === s);
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const page = document.body.dataset.page;

/* shared header and footer */
const nav = [['index.html', 'Books', 'home'], ['about.html', 'About', 'about'], ['contact.html', 'Contact', 'contact']];
const hd = document.querySelector('header');
if (hd) {
  hd.innerHTML = '<div class="wrap"><a class="brand" href="index.html"></a><nav></nav></div>';
  hd.querySelector('.brand').textContent = AUTHOR;
  nav.forEach(([h, t, p]) => { const a = el('a', '', t); a.href = h; if (page === p || (p === 'home' && page === 'book')) a.setAttribute('aria-current', 'page'); hd.querySelector('nav').append(a); });
  const s = el('a', 'btn main', 'Support the author'); s.href = 'support.html'; hd.querySelector('nav').append(s);
}
const ft = document.querySelector('footer');
if (ft) { ft.innerHTML = '<div class="wrap"><span></span><a href="contact.html?type=subscribe">Get told about new books</a></div>'; ft.querySelector('span').textContent = '© 2026 ' + AUTHOR; }

function sealEl(n) { const s = el('div', 'seal'); s.setAttribute('aria-label', 'Book number ' + n); s.append(el('i', '', 'Book'), el('b', '', n)); return s; }
function coverEl(b) { const w = el('div', 'cw'), i = el('img', 'cover'); i.src = b.cover; i.alt = 'Cover of ' + b.title; w.append(i, sealEl(b.number)); return w; }
function chips(b) { const c = el('div', 'chips'); b.genre.forEach(g => c.append(el('span', 'chip', g))); return c; }

/* HOME: list of books */
if (page === 'home') {
  const g = $('books');
  BOOKS.forEach(b => {
    const a = el('a', 'card'); a.href = 'book.html?b=' + b.slug;
    a.append(coverEl(b), el('h3', '', b.title), chips(b), el('div', 'muted', 'Published ' + fmt(b.published)));
    g.append(a);
  });
}

/* BOOK: one page per book, filled from books.js */
if (page === 'book') {
  const b = find(param('b')), box = $('book');
  if (!b) { box.append(el('p', '', 'This book could not be found.')); }
  else {
    document.title = b.title + ' – ' + AUTHOR;
    const r = el('div', 'book'), side = coverEl(b), main = el('div');
    main.append(el('h1', '', b.title), el('div', 'muted', 'by ' + b.author + ' · Published ' + fmt(b.published)), chips(b));
    const row = el('div', 'row');
    const dl = el('a', 'btn main', 'Download PDF'); dl.href = b.pdf; dl.setAttribute('download', b.title.replace(/[^\w]+/g, '-') + '.pdf');
    const rv = el('a', 'btn', 'Write a review'); rv.href = 'contact.html?type=review&b=' + b.slug;
    row.append(dl, rv);
    if (b.amazon) { const am = el('a', 'btn', 'Buy on Amazon'); am.href = b.amazon; am.target = '_blank'; am.rel = 'noopener'; row.append(am); }
    main.append(row);
    main.append(el('h2', '', 'Overview'), el('p', 'hook', b.hook), el('div', 'ov', b.overview));
    if (b.reviews && b.reviews.length) {
      main.append(el('h2', '', 'Reader reviews')); const l = el('div', 'revs');
      b.reviews.slice().sort((x, y) => (y.date || '').localeCompare(x.date || '')).forEach(v => {
        const d = el('div', 'rev'), t = el('div', 'top'), s = el('span'); s.append(el('span', 'stars', '★'.repeat(v.stars) + '☆'.repeat(5 - v.stars)), el('b', '', ' ' + v.name));
        t.append(s, el('span', 'muted', v.date ? fmt(v.date) : '')); d.append(t, el('p', '', v.text)); l.append(d);
      });
      main.append(l);
    }
    r.append(side, main); box.append(r);
  }
}

/* SUPPORT: UPI QR */
if (page === 'support') { const i = $('qrimg'), none = () => { i.hidden = true; $('qrnone').hidden = false; }; i.addEventListener('error', none); if (i.complete && i.naturalWidth === 0) none(); }

/* CONTACT: builds an email with a standard subject so it is easy to filter */
if (page === 'contact') {
  const sel = $('book'); BOOKS.forEach(b => { const o = el('option', '', b.title); o.value = b.slug; sel.append(o); });
  const og = el('option', '', 'No particular book'); og.value = ''; sel.append(og);
  const T = { review: 'Review', suggestion: 'Suggestion', subscribe: 'Subscribe', message: 'Message' };
  const t0 = param('type'); if (T[t0]) $('type').value = t0;
  const b0 = param('b'); if (b0 && find(b0)) sel.value = b0; else if (t0 === 'subscribe' || t0 === 'message') sel.value = '';
  function build() {
    const type = $('type').value, b = find(sel.value), bt = b ? b.title : 'General', st = $('stars').value, name = $('name').value.trim(), msg = $('msg').value.trim();
    $('starsRow').hidden = type !== 'review'; $('bookRow').hidden = type === 'subscribe'; $('msgLabel').textContent = type === 'subscribe' ? 'Anything you want to add (optional)' : 'Your message';
    let su = '[' + TAG + ' ' + T[type] + '] ' + (type === 'subscribe' ? 'New book alerts' : bt) + (type === 'review' ? ' – ' + st + '/5' : '');
    let body = type === 'subscribe' ? 'Please add me to the list for new-book news.\n' : 'Book: ' + bt + '\n' + (type === 'review' ? 'Rating: ' + st + '/5\n' : '');
    body += 'Name: ' + (name || '-') + '\n\n' + msg + '\n';
    return { su, body, ok: !!name && (type === 'subscribe' || !!msg) };
  }
  function refresh() {
    const m = build(); $('subj').textContent = m.su;
    $('gm').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(EMAIL) + '&su=' + encodeURIComponent(m.su) + '&body=' + encodeURIComponent(m.body);
    $('ml').href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(m.su) + '&body=' + encodeURIComponent(m.body.replace(/\n/g, '\r\n'));
  }
  ['type', 'book', 'stars', 'name', 'msg'].forEach(i => $(i).addEventListener('input', refresh));
  ['gm', 'ml'].forEach(i => $(i).addEventListener('click', e => { if (!build().ok) { e.preventDefault(); $('err').textContent = 'Please add your name and a message first.'; } else $('err').textContent = ''; }));
  refresh();
}
