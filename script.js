const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

/* ---------- nav ---------- */
$("#menuBtn").addEventListener("click", () => $("#nav").classList.toggle("open"));
$$("nav a").forEach(a => a.addEventListener("click", () => $("#nav").classList.remove("open")));

/* ---------- scroll progress + reveal-on-scroll (was dead markup before) ---------- */
addEventListener("scroll", () => {
  const h = document.documentElement;
  const pct = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100;
  $("#progress").style.width = pct + "%";
});
$$(".reveal").forEach(el => new IntersectionObserver(([e], obs) => {
  if (e.isIntersecting) { e.target.classList.add("in"); obs.disconnect(); }
}, { threshold: 0.15 }).observe(el));

/* ---------- modal ---------- */
const modal = $("#modal");
const openModal = (title, body) => { $("#modalTitle").textContent = title; $("#modalBody").textContent = body; modal.classList.add("show"); };
$("#modalClose").addEventListener("click", () => modal.classList.remove("show"));
modal.addEventListener("click", e => e.target === modal && modal.classList.remove("show"));
$("#showProclamation").addEventListener("click", () => openModal("Teks Proklamasi",
  "Proklamasi Kemerdekaan Indonesia dibacakan pada 17 Agustus 1945. Teksnya menyatakan kemerdekaan Indonesia dan menegaskan bahwa pemindahan kekuasaan dilaksanakan dengan cara yang saksama dan dalam tempo yang sesingkat-singkatnya."));

const showToast = t => { const x = $("#toast"); x.textContent = t; x.classList.add("show"); setTimeout(() => x.classList.remove("show"), 1600); };

/* ---------- timeline -> fact panel (was wired to a nonexistent attribute before) ---------- */
const facts = {
  1942: "Pendudukan Jepang dimulai pada 1942 setelah Belanda menyerah kepada Jepang. Pemerintahan pendudukan kemudian mengambil alih berbagai bidang kehidupan.",
  1943: "Pada 1943, Jepang membentuk sejumlah organisasi untuk menggerakkan rakyat. Tokoh Indonesia juga memperoleh pengalaman politik dan organisasi.",
  1944: "Situasi perang Jepang semakin terdesak. Jepang mulai memberikan janji kemerdekaan kepada Indonesia melalui Perdana Menteri Kuniaki Koiso.",
  1945: "Jepang menyerah kepada Sekutu pada Agustus 1945. Momentum ini dimanfaatkan para pemimpin Indonesia untuk memproklamasikan kemerdekaan."
};
$$(".time-card").forEach(card => card.addEventListener("click", () => {
  $$(".time-card").forEach(c => c.classList.remove("active"));
  card.classList.add("active");
  const y = card.dataset.year;
  $("#factYear").textContent = y;
  $("#factText").textContent = facts[y];
}));

/* ---------- policies (data-driven: 1 template instead of 4 copy-pasted cards) ---------- */
const policies = [
  { icon: "⚒", title: "Romusha", body: "Mobilisasi tenaga kerja untuk berbagai proyek. Pelaksanaannya menyebabkan penderitaan dan kondisi kerja yang berat.", full: "Romusha adalah pengerahan tenaga kerja paksa untuk kepentingan perang dan pembangunan fasilitas seperti jalan, rel kereta, dan benteng pertahanan. Banyak romusha dikirim ke luar Jawa bahkan ke luar negeri, mengalami kondisi kerja berat, kekurangan makanan, dan angka kematian tinggi." },
  { icon: "◈", title: "Autarki Ekonomi", body: "Produksi dan distribusi barang diarahkan untuk memenuhi kebutuhan perang sehingga rakyat mengalami kekurangan berbagai kebutuhan.", full: "Setiap wilayah pendudukan diwajibkan mencukupi kebutuhan perangnya sendiri (autarki). Hasil pertanian seperti padi dan kapas diserahkan dengan sistem setoran wajib, menyebabkan kelangkaan pangan dan sandang di kalangan rakyat." },
  { icon: "◎", title: "Seikerei", body: "Penghormatan kepada Kaisar Jepang yang diwajibkan dalam lingkungan tertentu.", full: "Seikerei merupakan penghormatan dengan membungkukkan badan ke arah Tokyo setiap pagi. Kebijakan ini dianggap bertentangan dengan akidah sebagian masyarakat dan memicu penolakan, salah satunya di Singaparna." },
  { icon: "▣", title: "Propaganda", body: "Jepang menggunakan semboyan dan media untuk membangun dukungan masyarakat.", full: "Propaganda disebarkan lewat surat kabar, radio, dan film untuk membentuk citra Jepang sebagai pemimpin dan pelindung Asia (Gerakan Tiga A), sekaligus mengajak rakyat mendukung kebutuhan perang." },
  { icon: "✺", title: "Kempetai", body: "Polisi militer rahasia yang mengawasi dan menindak gerakan anti-Jepang.", full: "Kempetai bertugas mengawasi keamanan dan menindak siapa pun yang dicurigai menentang pemerintahan militer Jepang. Metode interogasinya dikenal kejam dan menimbulkan ketakutan di kalangan rakyat." },
  { icon: "▦", title: "Tonarigumi", body: "Sistem rukun tetangga untuk mengontrol dan mengawasi kehidupan warga sehari-hari.", full: "Tonarigumi (rukun tetangga) beranggotakan sekitar 10–20 keluarga, digunakan untuk mendistribusikan kebutuhan pokok sekaligus mengawasi aktivitas warga di tingkat paling bawah." },
  { icon: "✎", title: "Pendidikan & Bahasa", body: "Sekolah dibuka lebih luas namun diarahkan untuk kepentingan militer dan propaganda.", full: "Sekolah rakyat (Kokumin Gakko) dibuka lebih luas bagi pribumi dibanding masa Belanda, tetapi kurikulumnya menekankan latihan fisik (taiso) dan indoktrinasi. Di sisi lain, bahasa Indonesia mulai dipakai resmi menggantikan bahasa Belanda, mempercepat penyebarannya." }
];
$("#policyGrid").innerHTML = policies.map((p, i) => `
  <article class="policy-card">
    <div class="number">0${i + 1}</div>
    <div class="icon">${p.icon}</div>
    <h3>${p.title}</h3>
    <p>${p.body}</p>
    <button class="learn" data-i="${i}">Baca ringkas →</button>
  </article>`).join("");
$$(".learn").forEach(b => b.addEventListener("click", () => { const p = policies[b.dataset.i]; openModal(p.title, p.full); }));

/* ---------- organizations ---------- */
const orgs = {
  tigaa: { symbol: "3A", title: "GERAKAN TIGA A", text: "Dibentuk April 1942, dipimpin Mr. Syamsuddin, dengan semboyan 'Nippon Cahaya Asia, Nippon Pelindung Asia, Nippon Pemimpin Asia'. Dibubarkan 1943 karena gagal menarik simpati rakyat." },
  putera: { symbol: "P", title: "PUTERA", text: "Pusat Tenaga Rakyat dibentuk pada 1943. Organisasi ini dipimpin oleh Empat Serangkai: Soekarno, Mohammad Hatta, Ki Hajar Dewantara, dan K.H. Mas Mansyur." },
  jawa: { symbol: "J", title: "JAWA HOKOKAI", text: "Himpunan Kebaktian Jawa dibentuk pada 1944 untuk mengerahkan masyarakat Jawa agar mendukung kepentingan perang Jepang, menggantikan peran PUTERA." },
  chuo: { symbol: "C", title: "CHUO SANGI IN", text: "Badan Pertimbangan Pusat dibentuk 1943 sebagai dewan penasihat beranggotakan tokoh Indonesia, diketuai Soekarno, meski wewenangnya terbatas hanya mengajukan usul kepada pemerintah militer." },
  seinendan: { symbol: "S", title: "SEINENDAN", text: "Barisan Pemuda dibentuk April 1943 untuk melatih fisik dan semimiliter pemuda usia 14–22 tahun sebagai persiapan mempertahankan wilayah." },
  fujinkai: { symbol: "F", title: "FUJINKAI", text: "Barisan Wanita dibentuk Agustus 1943, mengerahkan kaum perempuan untuk mendukung kebutuhan perang seperti dapur umum dan pengumpulan dana." },
  peta: { symbol: "P", title: "PETA", text: "Pembela Tanah Air dibentuk 1943 untuk membantu pertahanan wilayah. Pendidikan dan pengalaman militer PETA kemudian menjadi bekal penting bagi sebagian pejuang Indonesia." },
  heiho: { symbol: "H", title: "HEIHO", text: "Pasukan pembantu yang direkrut dari penduduk Indonesia untuk membantu tentara Jepang. Anggotanya memperoleh pengalaman militer selama masa pendudukan." },
  bpupki: { symbol: "B", title: "BPUPKI & PPKI", text: "BPUPKI dibentuk 1 Maret 1945, diketuai dr. Radjiman Wedyodiningrat, merumuskan dasar negara termasuk pidato Pancasila Soekarno pada 1 Juni 1945. PPKI dibentuk 7 Agustus 1945 menggantikannya untuk mempersiapkan kemerdekaan." }
};
const orgKeys = Object.keys(orgs);
$("#orgTabs").innerHTML = orgKeys.map((k, i) =>
  `<button class="org-tab${i === 0 ? " active" : ""}" data-org="${k}">${orgs[k].title}</button>`).join("");
function showOrg(key) {
  const o = orgs[key];
  $("#orgSymbol").textContent = o.symbol;
  $("#orgTitle").textContent = o.title;
  $("#orgText").textContent = o.text;
}
$$(".org-tab").forEach(tab => tab.addEventListener("click", () => {
  $$(".org-tab").forEach(t => t.classList.remove("active"));
  tab.classList.add("active");
  showOrg(tab.dataset.org);
}));
showOrg(orgKeys[0]);

/* ---------- resistance ---------- */
const resistance = [
  { title: "Singaparna", body: "Perlawanan terhadap kebijakan Jepang, termasuk penolakan terhadap seikerei, dipimpin oleh KH. Zainal Mustafa. Beliau menolak membungkuk ke arah Tokyo karena dianggap bertentangan dengan akidah." },
  { title: "Indramayu", body: "Rakyat melakukan perlawanan terhadap tekanan setoran padi dan kebijakan ekonomi Jepang yang memberatkan petani, dipicu kelaparan akibat autarki ekonomi." },
  { title: "Pemberontakan PETA Blitar", body: "Di Blitar, Supriyadi memimpin perlawanan pasukan PETA terhadap Jepang pada Februari 1945, dipicu perlakuan buruk terhadap romusha dan prajurit PETA." },
  { title: "Cot Plieng, Aceh", body: "Dipimpin Teungku Abdul Jalil pada 1942, perlawanan ini menolak seikerei dan berbagai kebijakan pendudukan yang bertentangan dengan nilai keagamaan masyarakat Aceh." },
  { title: "Kalimantan Barat", body: "Pang Suma memimpin perlawanan masyarakat Dayak terhadap kekejaman dan eksploitasi tentara Jepang di wilayah Kalimantan Barat." },
  { title: "Gerakan Koreri, Biak", body: "Dipimpin Angganita Menufandu di Papua pada 1943, gerakan ini menggabungkan kepercayaan lokal dengan perlawanan terhadap pendudukan Jepang." }
];
$("#resistanceList").innerHTML = resistance.map((r, i) => `
  <article>
    <span>0${i + 1}</span>
    <div><h3>${r.title}</h3><p>${r.body}</p></div>
    <button class="plus">+</button>
  </article>`).join("");
$$(".plus").forEach(b => b.addEventListener("click", () => {
  const p = b.parentElement.querySelector("p");
  p.classList.toggle("expanded");
  b.textContent = p.classList.contains("expanded") ? "−" : "+";
}));

/* ---------- quiz (with keyboard 1-4 support) ---------- */
const questions = [
  { q: "Kapan Proklamasi Kemerdekaan Indonesia dibacakan?", a: ["1 Juni 1945", "17 Agustus 1945", "10 November 1945", "20 Mei 1945"], c: 1 },
  { q: "Organisasi yang dikenal dengan nama Pusat Tenaga Rakyat adalah...", a: ["PETA", "Heiho", "PUTERA", "Jawa Hokokai"], c: 2 },
  { q: "Siapa yang memimpin perlawanan PETA di Blitar pada 1945?", a: ["Supriyadi", "Ki Hajar Dewantara", "KH. Zainal Mustafa", "Mohammad Hatta"], c: 0 },
  { q: "Salah satu kebijakan pengerahan tenaga kerja pada masa Jepang disebut...", a: ["Seikerei", "Romusha", "PUTERA", "Hokokai"], c: 1 },
  { q: "Proklamasi dibacakan di...", a: ["Rengasdengklok", "Pegangsaan Timur 56", "Bandung Lautan Api", "Gedung Pancasila"], c: 1 },
  { q: "Siapa yang mengetik naskah Proklamasi?", a: ["Ahmad Soebardjo", "Sayuti Melik", "Laksamana Maeda", "Sukarni"], c: 1 },
  { q: "Naskah Proklamasi dirumuskan di rumah...", a: ["Laksamana Maeda", "Ki Hajar Dewantara", "Radjiman Wedyodiningrat", "Sutan Sjahrir"], c: 0 },
  { q: "Peristiwa 'penculikan' Soekarno-Hatta oleh golongan muda terjadi di...", a: ["Rengasdengklok", "Yogyakarta", "Bandung", "Cirebon"], c: 0 },
  { q: "Siapa ketua BPUPKI?", a: ["Soekarno", "Mohammad Hatta", "dr. Radjiman Wedyodiningrat", "Ahmad Soebardjo"], c: 2 },
  { q: "Bendera Merah Putih yang dikibarkan saat Proklamasi dijahit oleh...", a: ["Fatmawati", "Cut Nyak Dien", "Dewi Sartika", "Kartini"], c: 0 }
];
const TOTAL = questions.length;
$("#total").textContent = TOTAL;
let qi = 0, score = 0, answered = false;

function renderQuiz() {
  if (qi >= questions.length) {
    const verdict = score === TOTAL ? "Mantap! Kamu menguasai materi." : score >= TOTAL * 0.6 ? "Bagus! Tinggal perdalam beberapa bagian." : "Coba baca lagi bagian materi, lalu ulangi quiz.";
    $("#quizBox").innerHTML = `<div class="result"><div class="tag">SELESAI</div><h3>Skormu ${score}/${TOTAL}</h3><p>${verdict}</p><button id="restart">Ulangi Quiz</button></div>`;
    $("#restart").onclick = () => { qi = 0; score = 0; $("#score").textContent = score; renderQuiz(); };
    return;
  }
  answered = false;
  const x = questions[qi];
  $("#quizBox").innerHTML = `<div class="q-count">PERTANYAAN ${qi + 1} DARI ${TOTAL}</div><div class="question">${x.q}</div>
    <div class="options">${x.a.map((a, i) => `<button class="option" data-i="${i}">${a}<kbd>${i + 1}</kbd></button>`).join("")}</div>`;
  $$(".option").forEach(btn => btn.addEventListener("click", () => selectAnswer(+btn.dataset.i)));
}

function selectAnswer(i) {
  if (answered) return;
  answered = true;
  const x = questions[qi];
  $$(".option")[x.c].classList.add("correct");
  if (i === x.c) { score++; $("#score").textContent = score; showToast("Jawaban benar! 🎉"); }
  else { $$(".option")[i].classList.add("wrong"); showToast("Belum tepat, coba lagi di soal berikutnya."); }
  $("#quizBox").insertAdjacentHTML("beforeend", `<button class="next">${qi === TOTAL - 1 ? "Lihat Hasil" : "Pertanyaan Berikutnya"} →</button>`);
  $(".next").onclick = () => { qi++; renderQuiz(); };
}
addEventListener("keydown", e => {
  if (!$("#quiz").contains(document.activeElement) && !document.activeElement.closest?.(".quiz-box")) return;
  if (["1", "2", "3", "4"].includes(e.key)) selectAnswer(+e.key - 1);
  if (e.key === "Enter") $(".next")?.click();
});
renderQuiz();

/* ---------- kelompok penyusun — ganti nama di sini untuk perubahan permanen ---------- */
const KELOMPOK = [
  "Nama Anggota 1", "Nama Anggota 2", "Nama Anggota 3",
  "Nama Anggota 4", "Nama Anggota 5", "Nama Anggota 6"
];
$("#kelompokGrid").innerHTML = KELOMPOK.map((name, i) => `
  <div class="kelompok-card">
    <div class="kelompok-num">${i + 1}</div>
    <div><small>ANGGOTA ${i + 1}</small><span class="kelompok-name" contenteditable="true">${name}</span></div>
  </div>`).join("");
