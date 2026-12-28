// logo sama seperti halaman lain: nama dari nav.js (SITE.nama), bagian setelah titik berwarna teal
(function(){
  const logo = document.querySelector('.logo'); if(!logo) return;
  const nm = ((window.SITE && SITE.nama) || logo.textContent).toUpperCase(), dotAt = nm.indexOf('.');
  logo.textContent = dotAt > 0 ? nm.slice(0,dotAt) : nm;
  if(dotAt > 0){ const sp = document.createElement('span'); sp.textContent = nm.slice(dotAt); logo.appendChild(sp); }
})();
