const navmenu = document.querySelector(".nav-menu");
const menu = document.querySelector("#menu");

menu.onclick = () => {
  navmenu.classList.toggle("active");
};

document.addEventListener("click", function (event) {
  if (!navmenu.contains(event.target) && !menu.contains(event.target)) {
    navmenu.classList.remove("active");
  }
});

function tampilkanSection(...daftarId) {
  const semuaSection = document.querySelectorAll("section");
  semuaSection.forEach((sec) => {
    sec.classList.add("sembunyi");
  });

  daftarId.forEach((idTujuan) => {
    const target = document.getElementById(idTujuan);
    if (target) {
      target.classList.remove("sembunyi");
    }
  });
}

function tampilkanUtama() {
  document.getElementById("home").classList.remove("sembunyi");
  document.getElementById("about").classList.remove("sembunyi");
  document.getElementById("contact").classList.remove("sembunyi");
  document.getElementById("data").classList.add("sembunyi");
  document.getElementById("bio").classList.add("sembunyi");
  document.getElementById("pict").classList.add("sembunyi");
  document.getElementById("extra").classList.add("sembunyi");
  document.getElementById("design").classList.add("sembunyi");
}
//kontainer kartu
function pilihKartu(kartuDiklik) {
  // 1. Jika kartu yang diklik sudah paling depan, abaikan
  if (kartuDiklik.classList.contains("pos-1")) return;

  // 2. Cari wadah .tumpukan-kartu tempat kartu ini berada (bukan seluruh halaman)
  const wadahTumpukan = kartuDiklik.closest(".tumpukan-kartu");

  // 3. Cari kartu paling depan HANYA di dalam tumpukan tersebut
  const kartuDepan = wadahTumpukan.querySelector(".kartu-foto.pos-1");

  // 4. Tukar posisi kartu yang diklik dengan kartu paling depan
  if (kartuDiklik.classList.contains("pos-2")) {
    kartuDiklik.classList.replace("pos-2", "pos-1");
    kartuDepan.classList.replace("pos-1", "pos-2");
  } else if (kartuDiklik.classList.contains("pos-3")) {
    kartuDiklik.classList.replace("pos-3", "pos-1");
    kartuDepan.classList.replace("pos-1", "pos-3");
  }
}

function geserKartu(indexDepan) {
  const semuaKartu = Array.from(document.querySelectorAll(".kartu-foto"));
  const total = semuaKartu.length;

  semuaKartu.forEach((kartu, i) => {
    kartu.classList.remove("pos-1", "pos-2", "pos-3");

    // Hitung urutan posisi tangga baru untuk setiap kartu
    const urutan = (i - indexDepan + total) % total;
    kartu.classList.add(`pos-${urutan + 1}`);
  });
}
const wrapper = document.getElementById("sliderWrapper");
const cards = document.querySelectorAll(".card-item");

function updateActiveCard() {
  const wrapperRect = wrapper.getBoundingClientRect();
  const wrapperCenter = wrapperRect.left + wrapperRect.width / 2;

  let closestCard = null;
  let closestDistance = Infinity;

  cards.forEach((card) => {
    const cardRect = card.getBoundingClientRect();
    const cardCenter = cardRect.left + cardRect.width / 2;
    const distance = Math.abs(wrapperCenter - cardCenter);

    if (distance < closestDistance) {
      closestDistance = distance;
      closestCard = card;
    }
  });

  cards.forEach((card) => {
    card.classList.toggle("aktif", card === closestCard);
  });
}

// Jalankan saat scroll dan saat pertama kali halaman dimuat
wrapper.addEventListener("scroll", () => {
  window.requestAnimationFrame(updateActiveCard);
});
window.addEventListener("load", updateActiveCard);

// Jika card diklik, geser otomatis ke tengah
cards.forEach((card) => {
  card.addEventListener("click", () => {
    card.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  });
});

