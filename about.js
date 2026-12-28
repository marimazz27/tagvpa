// ====== ISI HALAMAN ABOUT ======
// Ganti semua tulisan di sini.
const ABOUT = {
  nama1: 'Farhan',
  nama2: 'Maulana',
  headline: 'Seorang pelajar yang selalu ingin belajar, berkembang, dan berkarya di dunia digital.',
  desc: 'Saya tertarik pada teknologi, pemrograman, dan desain digital. Melalui website ini, saya ingin berbagi sedikit tentang diri saya, serta perjalanan belajar saya sebagai pelajar.',
  ukuranFoto: 70,   // ukuran foto dalam persen: 100 = ukuran penuh, 60 = lebih kecil, 50 = setengah
  foto: 'https://i.imgur.com/s0fiiMc.png',   // link foto, contoh: 'https://i.imgur.com/AbCdEf1.png' (kosongkan = siluet)
  // icon: school | mosque | book | star | code | palette | chip | play | music | target
  info: [
    {icon:'school', text:'SMK Darul Abror'},
    {icon:'mosque', text:'Ponpes Darul Abror'},
    {icon:'book',   text:'X DKV 2'}
  ],
  minat: [
    {icon:'code', text:'Coding'}, {icon:'palette', text:'Desain'}, {icon:'chip', text:'Teknologi'},
    {icon:'play', text:'Anime'},  {icon:'music', text:'Musik'}
  ],
  tujuan: 'Terus belajar, mengembangkan kemampuan, dan menciptakan karya digital yang bermanfaat.',
  quote: 'Terus Belajar, Terus Berkarya, Terus Berkembang.'
};
// ===============================

const T = '#2ee6b6';
const SS = 'fill="none" stroke="'+T+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const ICONS = {
  school: '<svg viewBox="0 0 24 24" fill="'+T+'"><path d="M12 3L1 9l11 6 9-4.9V16h2V9z"/><path d="M5 13.2V17c0 1.7 3.1 3 7 3s7-1.3 7-3v-3.8l-7 3.800z"/></svg>',
  mosque: '<svg viewBox="0 0 24 24" fill="'+T+'"><path d="M12 2c.6 1.800 1.800 2.600 3 3.600V7H9V5.600C10.200 4.600 11.400 3.800 12 2zM4 9c0-.5.5-1 1-1h14c.5 0 1 .5 1 1v1H4zM4 11h16v10h-5v-4a3 3 0 0 0-6 0v4H4z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="'+T+'"><path d="M2 5.500C5 4.300 8.500 4.500 11 6.200V20c-2.500-1.600-6-1.800-9-.5zM22 5.500c-3-1.200-6.500-1-9 .7V20c2.500-1.600 6-1.800 9-.5z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="'+T+'"><path d="M12 2l3 6.500 7 .8-5.200 4.800 1.500 7L12 17.500 5.700 21l1.500-7L2 9.300l7-.8z"/></svg>',
  code: '<svg viewBox="0 0 24 24" '+SS+'><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
  palette: '<svg viewBox="0 0 24 24" '+SS+'><path d="M12 3a9 9 0 1 0 0 18c1 0 1.500-.8 1.500-1.600 0-1.200-1-1.400-1-2.400 0-.9.700-1.500 1.600-1.500H16a5 5 0 0 0 5-5c0-4-4-7.500-9-7.500z"/><circle cx="7.500" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/></svg>',
  chip: '<svg viewBox="0 0 24 24" '+SS+'><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.500" y="9.500" width="5" height="5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="'+T+'"><path d="M7 4l13 8-13 8z"/></svg>',
  music: '<svg viewBox="0 0 24 24" '+SS+'><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
  target: '<svg viewBox="0 0 24 24" '+SS+'><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.500" fill="'+T+'"/><path d="M12 12l8-8M16 4h4v4"/></svg>'
};
const ic = k => ICONS[k] || ICONS.star;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $ = id => document.getElementById(id);

document.documentElement.style.setProperty('--fs', (ABOUT.ukuranFoto || 70) / 100);
$('n1').textContent = ABOUT.nama1;
$('n2').textContent = ABOUT.nama2;
$('head').textContent = ABOUT.headline;
$('desc').textContent = ABOUT.desc;
$('goal').textContent = ABOUT.tujuan;
$('quote').textContent = '\u201C' + ABOUT.quote + '\u201D';
$('h-minat').innerHTML = ic('star') + 'Minat Saya';
$('h-tujuan').innerHTML = ic('target') + 'Tujuan Saya';
$('info').innerHTML = ABOUT.info.map(r => '<div class="ab-row">'+ic(r.icon)+'<span>'+esc(r.text)+'</span></div>').join('');
$('minat').innerHTML = ABOUT.minat.map(m => '<span class="ab-chip">'+ic(m.icon)+esc(m.text)+'</span>').join('');

const PH = '<div class="ph"><svg viewBox="0 0 100 100"><circle cx="50" cy="38" r="17" fill="#0b1f1b"/><path d="M12 100c0-24 17-38 38-38s38 14 38 38z" fill="#0b1f1b"/><circle cx="50" cy="38" r="17" fill="none" stroke="#2ee6b655"/></svg></div>';
const photo = $('photo');
photo.innerHTML = PH;
if(ABOUT.foto){ const im = new Image(); im.alt = ABOUT.nama1; im.onload = () => { photo.innerHTML = ''; photo.appendChild(im); }; im.src = ABOUT.foto; }

// logo: bagian setelah titik berwarna teal (contoh NOCTYRA.FM)
const logo = document.querySelector('.logo'), nm = logo.textContent.toUpperCase(), dotAt = nm.indexOf('.');
if(dotAt > 0){ logo.textContent = nm.slice(0,dotAt); const sp = document.createElement('span'); sp.textContent = nm.slice(dotAt); logo.appendChild(sp); }
