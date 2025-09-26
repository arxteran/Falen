document.addEventListener('DOMContentLoaded', () => {
  const galeri = document.getElementById("galeri");
  const lightbox = document.getElementById("lightbox");
  const lbImage = document.getElementById("lbImage");
  const lbText = document.getElementById("lbText");

  // Data foto
  const dataFoto = [
    {judul: "Tujuan Aku Bikin Web Ini", url: "assets/gya 1.jpg", caption: "This special just for u. Aku baru pertama kali bikin website, one and only for u. Aku harap kamu baca deskripsi setiap foto yaa."},
    {judul: "Kenapa Spesial?", url: "assets/gya 2.jpg", caption: "Karena memang aku dari kelas 8 sekagum itu sama kamu dan aku baru bisa ungkapin dengan sangat jelas lewat website ini. Aku juga selalu excited kalo mau ketemu sama kamu. Aku seneng dan aku juga bisa ngelupain semua masalah yg aku punya kalo sama kamu. And thats why, u are very special for me"},
    {judul: "I Wish", url: "assets/gya 3.jpg", caption: "Aku harap setelah kamu baca setiap foto itu, kamu bisa tau apa yg aku rasain ke kamu sekarang. And one day, i hope u will be mine."}
  ];
  // Render galeri
  dataFoto.forEach((foto) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-lg shadow hover:shadow-lg overflow-hidden cursor-pointer transition";
    card.innerHTML = `
      <img src="${foto.url}" alt="${foto.judul}" class="w-full h-40 object-cover">
    `;
    card.addEventListener("click", () => {
      lbImage.src = foto.url;
      lbText.textContent = `${foto.judul} — ${foto.caption}`;
      lightbox.classList.remove('hidden');
      lightbox.classList.add('flex');
      document.body.style.overflow = 'hidden';
    });
    galeri.appendChild(card);
  });

  // Tutup lightbox saat klik di luar isi (overlay)
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.add('hidden');
      lightbox.classList.remove('flex');
      lbImage.src = '';
      lbText.textContent = '';
      document.body.style.overflow = '';
    }
  });

  // Tutup lightbox dengan tombol Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
      lightbox.classList.add('hidden');
      lightbox.classList.remove('flex');
      lbImage.src = '';
      lbText.textContent = '';
      document.body.style.overflow = '';
    }
  });
});
