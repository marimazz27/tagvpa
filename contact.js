// ====== LINK KONTAK ======
// Ganti isinya di sini. Semua kartu di halaman Contact membaca dari sini.
const CONTACT = {
  email:     'noctyra@lonely.web.id',
  whatsapp:  'https://wa.me/6285143590940',
  instagram: 'https://instagram.com/noctyra.fm',
  tiktok:    'https://www.tiktok.com/@noctyra.fm',
  github:    'https://github.com/noctyrafm',
  donate:    'https://bio.mrjhonmc.web.id/pay.html'
};
// =========================

document.querySelectorAll('[data-k]').forEach(a => {
  const k = a.dataset.k, v = CONTACT[k] || '#';
  a.href = k === 'email' ? 'mailto:' + v : v;
  if(k !== 'email' && v !== '#'){ a.target = '_blank'; a.rel = 'noopener'; }
});

// logo: bagian setelah titik berwarna teal (contoh NOCTYRA.FM)
const logo = document.querySelector('.logo'), nm = logo.textContent.toUpperCase(), dotAt = nm.indexOf('.');
if(dotAt > 0){ logo.textContent = nm.slice(0,dotAt); const sp = document.createElement('span'); sp.textContent = nm.slice(dotAt); logo.appendChild(sp); }
