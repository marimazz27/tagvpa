(function(){
  window.SITE = {nama:'NOCTYRA.FM', email:'halo@email.com', github:'https://github.com/namakamu', instagram:'https://instagram.com/namakamu', whatsapp:'https://wa.me/6281234567890'};
  document.querySelectorAll('[data-site]').forEach(e=>{ e.textContent = SITE[e.dataset.site]; });
  document.querySelectorAll('[data-href]').forEach(e=>{ e.href = e.dataset.href==='email' ? 'mailto:'+SITE.email : SITE[e.dataset.href]; });
  const logo=document.querySelector('.logo'); if(logo) logo.textContent=SITE.nama;
  const yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();
  const ln=document.querySelector('.links'), mb=document.querySelector('.menu');
  mb.addEventListener('click',()=>ln.classList.toggle('open'));
  ln.addEventListener('click',e=>{ if(e.target.tagName==='A') ln.classList.remove('open'); });
})();
