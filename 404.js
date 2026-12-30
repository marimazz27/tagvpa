// ====== PENGATURAN HALAMAN 404 ======
// Link foto ada langsung di 404.html (dua baris <img src="https://i.imgur.com/...">).
const NAMA_SITUS   = 'NOCTYRA.FM';
const LINK_BERANDA = '/';
// ====================================

document.getElementById('home').href = LINK_BERANDA;
document.getElementById('foot').textContent = '\u00A9 ' + new Date().getFullYear() + ' ' + NAMA_SITUS;
