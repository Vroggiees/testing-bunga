// =====================================================
//  EDIT BAGIAN INI SAJA 👇
// =====================================================
const CONFIG = {
  nama: "Sayang",              // nama yang berulang tahun
  pengirim: "Namamu",          // nama kamu
  foto: "foto.jpg",            // nama file foto (taruh di folder yang sama)

  pesanUtama:
    "Di antara jutaan bunga di dunia ini, kamulah yang paling indah di hatiku. " +
    "Seperti bunga ini mekar karena disentuh, hatiku pun selalu berbunga setiap kali melihatmu. " +
    "Selamat ulang tahun, cintaku 🌷",

  kataKata: [
    "🌹 Kamu adalah alasan di balik senyumku setiap hari.",
    "💞 Bersamamu, hal sederhana pun terasa begitu istimewa.",
    "🌸 Terima kasih sudah hadir dan mewarnai hidupku.",
    "💫 Semoga kita terus tumbuh dan mekar bersama, selamanya.",
  ],
};
// =====================================================

const $ = (id) => document.getElementById(id);

$("nama").textContent = CONFIG.nama;
$("pengirim").textContent = CONFIG.pengirim;
document.title = `Happy Birthday, ${CONFIG.nama}! 🌷`;

// ---------- Foto di tengah bunga ----------
const pusat = $("pusat");
const tes = new Image();
tes.onload = () => { pusat.style.backgroundImage = `url("${CONFIG.foto}")`; };
tes.onerror = () => pusat.classList.add("kosong"); // foto tidak ada -> tampil 💗
tes.src = CONFIG.foto;

// ---------- Buat kelopak ----------
const kepala = $("kepala");
function buatKelopak(jumlah, offset, dalam) {
  for (let i = 0; i < jumlah; i++) {
    const p = document.createElement("div");
    p.className = "petal" + (dalam ? " dalam" : "");
    p.style.setProperty("--r", `${offset + (360 / jumlah) * i}deg`);
    p.style.setProperty("--d", `${(dalam ? 0.3 : 0) + i * 0.07}s`);
    kepala.insertBefore(p, pusat);
  }
}
buatKelopak(10, 0, false);   // kelopak luar
buatKelopak(8, 22.5, true);  // kelopak dalam

// ---------- Efek mengetik ----------
let typingTimer;
function ketik(teks, el, kecepatan = 38) {
  clearInterval(typingTimer);
  el.textContent = "";
  let i = 0;
  typingTimer = setInterval(() => {
    el.textContent += teks[i++];
    if (i >= teks.length) clearInterval(typingTimer);
  }, kecepatan);
}

// ---------- Kata-kata romantis ----------
function tampilkanKata() {
  const box = $("kata");
  box.innerHTML = "";
  CONFIG.kataKata.forEach((k, i) => {
    const d = document.createElement("div");
    d.textContent = k;
    d.style.animationDelay = `${1.5 + i * 0.6}s`;
    box.appendChild(d);
  });
}

// ---------- Konfeti ----------
const canvas = $("confetti");
const ctx = canvas.getContext("2d");
let partikel = [];
let animasi = null;

function ukuranCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
ukuranCanvas();
window.addEventListener("resize", ukuranCanvas);

function konfeti(jumlah = 140) {
  const warna = ["#ff4d88", "#ff8fb0", "#ffc2d4", "#ffd166", "#ffffff", "#c77dff"];
  const jenis = ["kotak", "kelopak", "hati"];
  for (let i = 0; i < jumlah; i++) {
    partikel.push({
      jenis: jenis[Math.floor(Math.random() * jenis.length)],
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.5,
      ukuran: 7 + Math.random() * 8,
      vy: 2 + Math.random() * 3.5,
      vx: -1.2 + Math.random() * 2.4,
      rot: Math.random() * 360,
      vr: -5 + Math.random() * 10,
      warna: warna[Math.floor(Math.random() * warna.length)],
    });
  }
  if (!animasi) loop();
}

function gambar(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate((p.rot * Math.PI) / 180);
  ctx.fillStyle = p.warna;
  if (p.jenis === "kotak") {
    ctx.fillRect(-p.ukuran / 2, -p.ukuran / 3, p.ukuran, p.ukuran * 0.66);
  } else if (p.jenis === "kelopak") {
    ctx.beginPath();
    ctx.ellipse(0, 0, p.ukuran / 3, p.ukuran / 1.6, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.font = `${p.ukuran * 1.6}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("❤", 0, 0);
  }
  ctx.restore();
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  partikel.forEach((p) => {
    p.x += p.vx + Math.sin(p.y / 40) * 0.6;
    p.y += p.vy;
    p.rot += p.vr;
    gambar(p);
  });
  partikel = partikel.filter((p) => p.y < canvas.height + 40);
  if (partikel.length) {
    animasi = requestAnimationFrame(loop);
  } else {
    animasi = null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// ---------- Mekar! ----------
const bunga = $("bunga");
let sudahMekar = false;
let jadwal = [];

function mekar() {
  if (sudahMekar) return;
  sudahMekar = true;
  bunga.classList.add("mekar");
  $("petunjuk").classList.add("hilang");

  // Konfeti otomatis saat bunga hampir mekar penuh
  jadwal = [
    setTimeout(() => konfeti(160), 900),
    setTimeout(() => konfeti(100), 2600),
    setTimeout(() => konfeti(80), 4300),
    setTimeout(() => {
      $("pesan").classList.add("tampil");
      ketik(CONFIG.pesanUtama, $("typing"));
      tampilkanKata();
      $("pesan").scrollIntoView({ behavior: "smooth", block: "center" });
    }, 2200),
  ];
}

function tutup() {
  jadwal.forEach(clearTimeout);
  clearInterval(typingTimer);
  sudahMekar = false;
  bunga.classList.remove("mekar");
  $("pesan").classList.remove("tampil");
  $("petunjuk").classList.remove("hilang");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

bunga.addEventListener("click", mekar);
bunga.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); mekar(); }
});
$("btnConfetti").addEventListener("click", () => konfeti(180));
$("btnUlang").addEventListener("click", tutup);
