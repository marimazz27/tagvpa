(function(){
  window.SITE = {nama:'noctyra.fm', email:'noctyra@lonely.web.id', github:'https://github.com/noctyrafm', instagram:'https://instagram.com/noctyra.fm', whatsapp:'https://wa.me/6285143590940'};
  document.querySelectorAll('[data-site]').forEach(e=>{ e.textContent = SITE[e.dataset.site]; });
  document.querySelectorAll('[data-href]').forEach(e=>{ e.href = e.dataset.href==='email' ? 'mailto:'+SITE.email : SITE[e.dataset.href]; });
  const logo=document.querySelector('.logo'); if(logo) logo.textContent=SITE.nama;
  const yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();
  const ln=document.querySelector('.links'), mb=document.querySelector('.menu');
  mb.addEventListener('click',()=>ln.classList.toggle('open'));
  ln.addEventListener('click',e=>{ if(e.target.tagName==='A') ln.classList.remove('open'); });
})();
