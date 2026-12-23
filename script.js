/* ====== 1. UBAH NAMA & UCAPAN DI SINI ====== */
const nama = "Sahla Nasika";
const pesan = `Happy Birthday Capricorn! ♑❤️ 🎂✨

Selamat bertambah usia, Lala. Nggak terasa sekarang kamu sudah bertambah umur. Di hari spesial ini, aku cuma mau berharap semoga kamu selalu diberikan kebahagiaan, kesehatan, dan banyak hal baik di dalam hidupmu. Semoga semua yang selama ini kamu harapkan bisa perlahan-lahan terwujud, segala urusanmu dipermudah, dan apa pun yang sedang kamu perjuangkan bisa mendapatkan hasil terbaik. Semoga ke depannya ada lebih banyak alasan untuk tersenyum dan lebih banyak hal indah yang bisa kamu rasakan.

Dari yang aku tau selama berkomunikasi denganmu Capricorn dikenal sebagai seseorang yang kuat, mandiri, ambisius, dan terkadang terlalu keras terhadap dirinya sendiri. kamu juga seperti itu, selalu berusaha terlihat baik-baik saja, berusaha menyelesaikan semuanya sendiri, dan jarang menunjukkan ketika sebenarnya sedang lelah. But please, don't forget to take care of yourself. Kamu juga berhak untuk beristirahat, mengeluh, merasa lelah, dan mendapatkan perhatian tanpa harus selalu menjadi orang yang kuat.

Di umur yang semakin bertambah ini, semoga langkahmu semakin dekat dengan semua impian yang sedang kamu perjuangkan. Semoga setiap usaha yang kamu lakukan tidak pernah berakhir sia-sia. Kalau ada hal yang belum berhasil kamu dapatkan, semoga kamu diberikan kesabaran untuk menunggu waktu terbaiknya. And I hope life treats you gently, because you deserve so many beautiful things.

Aku juga berharap kamu selalu dikelilingi oleh orang-orang yang tulus, orang-orang yang tidak hanya datang ketika semuanya menyenangkan, tetapi juga tetap tinggal ketika keadaan sedang tidak baik-baik saja. Semoga kamu tidak perlu mempertanyakan seberapa berharganya dirimu, karena kamu pantas dicintai, dihargai, didengarkan, dan diperlakukan dengan baik.

Kalau boleh berharap lebih, aku ingin kamu punya lebih banyak cerita bahagia di tahun ini. Lebih banyak tawa, lebih banyak pengalaman baru, lebih banyak kesempatan, dan lebih banyak momen sederhana yang nantinya bisa kamu kenang dengan senyuman. Jangan kehilangan sisi dirimu yang membuatmu menjadi seseorang yang berbeda. Tetaplah menjadi kamu, dengan segala kelebihan, kekurangan, keras kepala, dan hal-hal kecil yang membuatmu begitu spesial.

And one more thing, I hope you never feel alone in facing everything. Semoga selalu ada seseorang yang bisa kamu ceritakan tentang hari-harimu, tempat kamu pulang ketika sedang lelah, dan seseorang yang bisa mengingatkan bahwa kamu tidak harus menghadapi semuanya sendirian.

Terima kasih sudah hadir dan menjadi bagian dari cerita di dunia ini. Terima kasih sudah accompanying me in my nights and thank you for being someone I could confide in, as well as a source of encouragement, lately. I may not know what the future holds, but I genuinely wish to see you happy, growing, and achieving everything you've ever dreamed of.

Once again, happy birthday, my Capricorn. May this year be kinder, brighter, and full of unexpected happiness. Keep smiling, keep growing, and never stop believing that beautiful things are waiting for you.

You deserve to be loved in ways that make you feel safe, appreciated, and never questioned.❤️

Enjoy your special day. Jangan lupa bahagia, ya. You deserve it more than you know. ♑✨`;
const TYPING_SPEED = 90; // ms per huruf, makin kecil makin cepat

/* ====== 2. ELEMEN ====== */
const $ = (id) => document.getElementById(id);
const screens = ["cakeScreen", "opening", "message", "photoScreen", "vnScreen"].map($);
const music = $("birthdayMusic"), musicBtn = $("musicBtn");
const typedText = $("typedText"), cursor = $("cursor"), envelope = $("envelope");
$("name").textContent = nama;
let typingTimer, typingIndex = 0, musicWasPlaying = false;

function show(id) {
  screens.forEach(s => s.classList.toggle("active", s.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ====== 3. TIUP LILIN ====== */
$("blowBtn").addEventListener("click", () => {
  $("cakeScreen").classList.add("cake-screen-blown");
  $("blowBtn").hidden = true;
  $("wishText").textContent = "Yeay, lilinnya sudah padam! Semoga harapanmu terkabul. 💗";
  $("goToLetterBtn").hidden = false;
  launchConfetti();
});
$("goToLetterBtn").addEventListener("click", () => show("opening"));

/* ====== 4. BUKA SURAT ====== */
function openLetter() {
  if (envelope.classList.contains("opened")) return;
  envelope.classList.add("opened");
  setTimeout(() => { show("message"); startTyping(); startMusic(); launchConfetti(); }, 850);
}
envelope.addEventListener("click", openLetter);
envelope.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLetter(); }
});


function startTyping() {
  clearInterval(typingTimer);

  typingIndex = 0;
  typedText.textContent = "";
  cursor.style.display = "inline";

  // Kembalikan halaman ke posisi awal surat
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  typingTimer = setInterval(() => {

    // Tambahkan satu karakter
    typedText.textContent += pesan.charAt(typingIndex++);

    // Scroll mengikuti tulisan
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth"
    });

    // Jika seluruh pesan sudah selesai
    if (typingIndex >= pesan.length) {
      clearInterval(typingTimer);
      cursor.style.display = "none";

      // Pastikan bagian akhir surat terlihat
      setTimeout(() => {
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: "smooth"
        });
      }, 300);
    }

  }, TYPING_SPEED);
}

$("replayBtn").addEventListener("click", () => { startTyping(); launchConfetti(); });

/* ====== 5. MUSIK LATAR ====== */
function startMusic() {
  music.play().then(() => musicBtn.textContent = "⏸ Pause Musik")
    .catch(() => musicBtn.textContent = "🎵 Putar Musik");
}
musicBtn.addEventListener("click", () => {
  if (music.paused) music.play().then(() => musicBtn.textContent = "⏸ Pause Musik").catch(() => musicBtn.textContent = "🎵 Coba Putar Musik");
  else { music.pause(); musicBtn.textContent = "🎵 Putar Musik"; }
});

/* ====== 6. NAVIGASI HALAMAN FOTO & VN ====== */
$("toPhotoBtn").addEventListener("click", () => { clearInterval(typingTimer); show("photoScreen"); });
$("photoBackBtn").addEventListener("click", () => show("message"));
$("toVnBtn").addEventListener("click", () => show("vnScreen"));
$("vnBackBtn").addEventListener("click", () => { stopAllVN(); show("photoScreen"); });
$("restartBtn").addEventListener("click", () => {
  stopAllVN(); envelope.classList.remove("opened");
  $("cakeScreen").classList.remove("cake-screen-blown");
  $("blowBtn").hidden = false; $("goToLetterBtn").hidden = true;
  $("wishText").textContent = "Semoga semua harapan baikmu menjadi nyata ✨";
  show("cakeScreen");
});

/* ====== 7. PEMUTAR VOICE NOTE ====== */
const fmt = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
const vns = [...document.querySelectorAll(".vn")].map(el => {
  const audio = new Audio(el.dataset.src);
  const btn = el.querySelector(".vn-play"), bar = el.querySelector(".vn-bar i"), time = el.querySelector(".vn-time");
  audio.preload = "metadata";
  audio.addEventListener("loadedmetadata", () => time.textContent = fmt(audio.duration));
  audio.addEventListener("timeupdate", () => {
    bar.style.width = (audio.currentTime / (audio.duration || 1)) * 100 + "%";
    time.textContent = fmt(audio.currentTime);
  });
  audio.addEventListener("ended", () => {
    reset();
    stopAllVN();
  });
  audio.addEventListener("error", () => time.textContent = "file?");
  function reset() { btn.textContent = "▶"; el.classList.remove("playing"); bar.style.width = "0"; time.textContent = fmt(audio.duration || el.dataset.dur); }
  btn.addEventListener("click", () => {
    if (!audio.paused) { audio.pause(); btn.textContent = "▶"; el.classList.remove("playing"); return; }
    stopAllVN(audio);
    if (!music.paused) { musicWasPlaying = true; music.pause(); musicBtn.textContent = "🎵 Putar Musik"; }
    audio.play().then(() => { btn.textContent = "⏸"; el.classList.add("playing"); }).catch(() => time.textContent = "file?");
  });
  return { audio, reset };
});
function stopAllVN(except) {
  vns.forEach(v => { if (v.audio !== except) { v.audio.pause(); v.audio.currentTime = 0; v.reset(); } });
  if (!except && musicWasPlaying) { musicWasPlaying = false; music.play().then(() => musicBtn.textContent = "⏸ Pause Musik").catch(() => { }); }
}

/* ====== 8. CONFETTI & HATI MELAYANG ====== */
function launchConfetti() {
  const colors = ["#b84f73", "#e8a2b9", "#ffe6a7", "#fff8f5", "#7d294b"];
  for (let i = 0; i < 90; i++) {
    const p = document.createElement("span");
    p.className = "confetti-piece";
    p.style.left = Math.random() * 100 + "vw";
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDelay = Math.random() * 1.2 + "s";
    p.style.animationDuration = 2.5 + Math.random() * 2 + "s";
    $("confetti").appendChild(p);
    setTimeout(() => p.remove(), 5500);
  }
}
setInterval(() => {
  if (!$("message").classList.contains("active") && !$("vnScreen").classList.contains("active")) return;
  const h = document.createElement("span");
  h.className = "floating-heart";
  h.textContent = ["♥", "♡", "💗", "✨"][Math.floor(Math.random() * 4)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 12 + Math.random() * 18 + "px";
  h.style.animationDuration = 5 + Math.random() * 4 + "s";
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 9500);
}, 800);
