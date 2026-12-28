// ====== DAFTAR SKILL ======
// icon: html | js | firebase | github | claude | gpt | deepseek | designer | code | star
// level: angka 0 sampai 100. Tambah atau hapus baris sesuka kamu.
const SKILLS = [
  {icon:'html',     name:'HTML & CSS',       level:90},
  {icon:'js',       name:'JavaScript',       level:80},
  {icon:'firebase', name:'Firebase',         level:85},
  {icon:'github',   name:'Git & GitHub',     level:90},
  {icon:'claude',   name:'Claude',           level:95},
  {icon:'gpt',      name:'Chat GPT',         level:90},
  {icon:'deepseek', name:'DeepSeek',         level:70},
  {icon:'designer', name:'Website Designer', level:80}
];
const TAGLINE = ['Belajar', 'Berkembang', 'Berkarya'];   // tulisan di panel kiri
// ===========================

const T = '#2ee6b6';
const GH = 'M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3';
const SS = 'fill="none" stroke="'+T+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const rays = (n,r1,r2) => Array.from({length:n}, (_,k) => '<line x1="12" y1="'+(12-r1)+'" x2="12" y2="'+(12-r2)+'" transform="rotate('+(k*360/n)+' 12 12)"/>').join('');
const petals = [0,1,2,3,4,5].map(k => '<rect x="8.6" y="1.6" width="6.8" height="11.4" rx="3.4" transform="rotate('+(k*60)+' 12 12)"/>').join('');
const ICONS = {
  html: '<svg viewBox="0 0 24 24"><path d="M3.5 2h17l-1.6 18L12 22.5 5.1 20z" fill="#e44d26"/><path d="M12 4v16.8l5.6-1.8L19 4z" fill="#f16529"/><text x="12" y="16" font-size="11" font-weight="800" fill="#fff" text-anchor="middle" font-family="Arial,sans-serif">5</text></svg>',
  js: '<svg viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="2" fill="#f7df1e"/><text x="13" y="19" font-size="12" font-weight="900" fill="#111" text-anchor="middle" font-family="Arial,sans-serif">JS</text></svg>',
  firebase: '<svg viewBox="0 0 24 24"><path d="M4 19.5L7.300 2.500l3.400 6.200z" fill="#ffca28"/><path d="M10.700 8.700l2.600-3.700 5.700 14.500-7 3-8-3z" fill="#ffa000"/><path d="M4 19.500l8 3 7-3-1.400-3.500-6.600 1.500z" fill="#f57c00"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="#fff"><path d="'+GH+'"/></svg>',
  claude: '<svg viewBox="0 0 24 24" stroke="#d97757" stroke-width="2.3" stroke-linecap="round">'+rays(12,3.5,10.5)+'</svg>',
  gpt: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5">'+petals+'</svg>',
  deepseek: '<svg viewBox="0 0 24 24"><path d="M2 13c0-4.200 3.600-7.500 8.300-7.500 3.600 0 6.300 1.600 7.800 4.200 1 .2 2 .9 2.600 1.900-.9-.4-1.700-.4-2.300 0-.6 3-3.900 5.400-8.100 5.400-2.400 0-4.200-.5-5.500-1.600L3 19.500l.8-4.300C2.700 14.700 2 14 2 13z" fill="#4d6bfe"/><circle cx="14.500" cy="11" r="1" fill="#fff"/></svg>',
  designer: '<svg viewBox="0 0 24 24" '+SS+'><rect x="2" y="3" width="20" height="13" rx="2"/><path d="M8 21h8M12 16v5M9 12l1-3 6-6 2 2-6 6z"/></svg>',
  code: '<svg viewBox="0 0 24 24" '+SS+'><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="'+T+'"><path d="M12 2l3 6.500 7 .8-5.200 4.800 1.500 7L12 17.500 5.700 21l1.500-7L2 9.300l7-.8z"/></svg>'
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
document.getElementById('list').innerHTML = SKILLS.map(s => {
  const lv = Math.max(0, Math.min(100, +s.level || 0));
  return '<div class="sk-card"><span class="sk-ic">'+(ICONS[s.icon]||ICONS.star)+'</span>'+
    '<span class="sk-mid"><b>'+esc(s.name)+'</b><span class="sk-bar"><i data-w="'+lv+'"></i></span></span>'+
    '<span class="sk-pct">'+lv+'%</span></div>';
}).join('');
document.getElementById('tl').innerHTML = TAGLINE.map(esc).join('<b>•</b>');
requestAnimationFrame(() => setTimeout(() => document.querySelectorAll('.sk-bar i').forEach(i => { i.style.width = i.dataset.w + '%'; }), 80));

// logo: bagian setelah titik berwarna teal (contoh NOCTYRA.FM)
const logo = document.querySelector('.logo'), nm = SITE.nama.toUpperCase(), dotAt = nm.indexOf('.');
if(dotAt > 0){ logo.textContent = nm.slice(0,dotAt); const sp = document.createElement('span'); sp.textContent = nm.slice(dotAt); logo.appendChild(sp); }
