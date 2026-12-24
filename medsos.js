// Dibungkus fungsi agar nama variabel tidak bentrok dengan script lain
(function () {
  // ========== GANTI DENGAN AKUN KAMU ==========
  const AKUN = [
    {
      nama: "TikTok",
      ikon: "tiktok",
      warna: "#000000",
      link: "https://www.tiktok.com/@masdayay",
    },
    {
      nama: "Instagram",
      ikon: "instagram",
      warna: "linear-gradient(45deg, #f09433, #dc2743, #bc1888)",
      link: "https://www.instagram.com/masdayay_",
    },
    {
      nama: "WhatsApp",
      ikon: "whatsapp",
      warna: "#25d366",
      link: "https://wa.me/6287751930079",
    },
  ];

  const BERPUTAR = false; // ubah ke true agar ikon terus berputar
  const JARAK = 120; // jarak ikon dari tengah tombol (px)
  // ============================================

  const kotak = document.querySelector(".medsos");
  if (!kotak) return;
  const orbit = kotak.querySelector(".medsos-orbit");
  const tombol = kotak.querySelector(".medsos-tombol");

  kotak.style.setProperty("--n", AKUN.length);
  if (BERPUTAR) kotak.classList.add("berputar");

  AKUN.forEach((akun, i) => {
    // bagi lingkaran sama rata, mulai dari atas
    const sudut = (i / AKUN.length) * 2 * Math.PI - Math.PI / 2;

    const a = document.createElement("a");
    a.className = "medsos-ikon";
    a.href = akun.link;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.title = akun.nama;
    a.setAttribute("aria-label", akun.nama);
    a.style.background = akun.warna;
    a.style.setProperty("--i", i);
    a.style.setProperty("--x", Math.cos(sudut) * JARAK + "px");
    a.style.setProperty("--y", Math.sin(sudut) * JARAK + "px");
    a.innerHTML = '<i class="fa-brands fa-' + akun.ikon + '"></i>';
    orbit.appendChild(a);
  });

  tombol.addEventListener("click", () => {
    const terbuka = kotak.classList.toggle("buka");
    tombol.setAttribute("aria-expanded", terbuka);
  });
})();

// Ikon hiasan melayang di kiri dan kanan tombol (tidak bisa diklik)
(function () {
  const KIRI = [
    {
      nama: "alightmotion",
      gambar: "gambar/alightmotion.jpg",
      warna: "#1b0303",
    },
    { nama: "affinity", gambar: "gambar/affinity.jpg", warna: "#1877f2" },
    { nama: "canva", gambar: "gambar/canva.jpg", warna: "#229ed9" },
  ];
  const KANAN = [
    { nama: "gemini", gambar: "gambar/geminii.jpg", warna: "#000000" },
    { nama: "chatgpt", gambar: "gambar/gpt.jpg", warna: "#1db954" },
    { nama: "claude", gambar: "gambar/claude.jpg", warna: "#5865f2" },
  ];

  const medsos = document.querySelector(".medsos");
  if (!medsos) return;

  // bungkus tombol: kolom kiri - tombol - kolom kanan
  const area = document.createElement("div");
  area.className = "hiasan-area";
  medsos.before(area);

  function buatKolom(daftar, sisi, urutanAwal) {
    const kolom = document.createElement("div");
    kolom.className = "hiasan-kolom " + sisi;

    daftar.forEach((app, i) => {
      const item = document.createElement("div");
      item.className = "hiasan-item";
      item.style.setProperty("--i", urutanAwal + i);
      item.innerHTML =
        '<span class="hiasan-ikon" style="background:' +
        app.warna +
        '">' +
        (app.gambar
          ? '<img src="' + app.gambar + '" alt="">'
          : '<i class="fa-brands fa-' + app.ikon + '"></i>') +
        "</span>" +
        '<span class="hiasan-chat">' +
        app.nama +
        "</span>";
      kolom.appendChild(item);
    });
    return kolom;
  }

  area.append(
    buatKolom(KIRI, "kiri", 0),
    medsos,
    buatKolom(KANAN, "kanan", KIRI.length),
  );
})();
