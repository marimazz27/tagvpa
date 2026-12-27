// ====== PENGATURAN LINK ======
// Gmail, WhatsApp, Instagram, GitHub diambil dari SITE di nav.js. TikTok & Donate isi di sini:
const EXTRA = { tiktok:'https://www.tiktok.com/@noctyra.fm', 
                donate:'https://bio.mrjhonmc.web.id/pay' };
// =============================
const MAP = { email:'mailto:'+SITE.email, whatsapp:SITE.whatsapp, instagram:SITE.instagram, github:SITE.github, tiktok:EXTRA.tiktok, donate:EXTRA.donate };
document.querySelectorAll('[data-k]').forEach(a=>{
  a.href = MAP[a.dataset.k];
  if(a.dataset.k!=='email'){ a.target='_blank'; a.rel='noopener'; }
});
