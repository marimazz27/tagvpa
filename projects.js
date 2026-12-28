// ====== DAFTAR PROYEK ======
// icon: globe | clipboard | monitor | tiktok | github | heart | code | star | link | server
// href: link proyeknya ('#' kalau belum ada). Tambah atau hapus baris sesuka kamu.
const PROJECTS = [
  {icon:'clipboard', title:'Online CBT',               desc:'Sistem ujian online dengan login siswa dan kisi-kisi.',       href:'https://cbt.fortyex.web.id/'},
  {icon:'link',      title:'Link Bio',                 desc:'Halaman link bio berisi profil, sosial media, dan dukungan.', href:'https://bio.mrjhonmc.web.id/'},
  {icon:'monitor',   title:'Website Portofolio',       desc:'Portofolio dengan kartu ID 3D yang bisa ditarik.',            href:'https://noctyra.fortyex.web.id/'},
  {icon:'star',      title:'Portofolio & Galeri',      desc:'Website portofolio pribadi dengan galeri foto dan playlist.', href:'https://fiiselfi.web.id/'},
  {icon:'server',    title:'Minecraft Server Checker', desc:'Pantau status server Minecraft Java dan Bedrock real-time.',  href:'https://mrjhonmc.web.id/'}
];
// ===========================

const T = '#2ee6b6', D = '#06201b';
const TK = 'M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z';
const GH = 'M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.500 11.500 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.600-2.800 5.600-5.500 5.900.4.4.8 1.100.8 2.200v3.300c0 .3.2.7.8.6A12 12 0 0 0 12 .3';
const S = 'fill="none" stroke="'+T+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const ICONS = {
  globe: '<svg viewBox="0 0 24 24" '+S+'><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2c3 3 4.5 6.5 4.5 10S15 19 12 22c-3-3-4.5-6.5-4.5-10S9 5 12 2z"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="18" rx="3" fill="'+T+'"/><rect x="8" y="2" width="8" height="5" rx="1.5" fill="'+T+'" stroke="'+D+'" stroke-width="1.5"/><path d="M8 12h8M8 16h8" stroke="'+D+'" stroke-width="1.8" stroke-linecap="round"/></svg>',
  monitor: '<svg viewBox="0 0 24 24" '+S+'><rect x="2" y="3" width="20" height="13" rx="2"/><path d="M8 21h8M12 16v5M5 12l4-4 3 3 5-5"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24"><path d="'+TK+'" fill="#25f4ee" transform="translate(-.7 -.7)"/><path d="'+TK+'" fill="#fe2c55" transform="translate(.7 .7)"/><path d="'+TK+'" fill="#fff"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="#fff"><path d="'+GH+'"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="'+T+'"><path d="M12 21s-8-5.2-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 10c0 5.800-8 11-8 11z"/></svg>',
  code: '<svg viewBox="0 0 24 24" '+S+'><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="'+T+'"><path d="M12 2l3 6.500 7 .8-5.200 4.800 1.500 7L12 17.500 5.700 21l1.500-7L2 9.300l7-.8z"/></svg>',
  link: '<svg viewBox="0 0 24 24" '+S+'><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  server: '<svg viewBox="0 0 24 24" '+S+'><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/></svg>'
};
const ARROW = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
document.getElementById('grid').innerHTML = PROJECTS.map(p =>
  '<a class="pj-card" href="'+esc(p.href)+'"'+(p.href && p.href!=='#' ? ' target="_blank" rel="noopener"' : '')+'>'+
  '<span class="pj-ic">'+(ICONS[p.icon]||ICONS.star)+'</span>'+
  '<span class="pj-t"><b>'+esc(p.title)+'</b><p>'+esc(p.desc)+'</p></span>'+
  '<span class="pj-ar">'+ARROW+'</span></a>').join('');

// logo: bagian setelah titik berwarna teal (contoh NOCTYRA.FM)
const logo = document.querySelector('.logo'), nm = SITE.nama.toUpperCase(), i = nm.indexOf('.');
if(i > 0){ logo.textContent = nm.slice(0,i); const sp = document.createElement('span'); sp.textContent = nm.slice(i); logo.appendChild(sp); }
