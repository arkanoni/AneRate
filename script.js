const defaultCatalog = [
  {
    id: 1,
    title: "Darling in the Franxx",
    year: 2018,
    genre: ["Drama", "Romance", "Sci-Fi", "Action", "Mecha"],
    rating: 9.8,
    status: "done",
    poster: "assets/darling-in-the-franxx.jpg",
    desc: "Di masa depan, sisa manusia yang hampir punah diserang monster raksasa (Klaxosaur) tinggal di kota benteng Plantation dan melatih anak-anak berpasangan (cewek-cowok) buat nyetir robot tempur FranXX. Hiro, calon pilot yang putus asa karena gagal tes, bolos acara kelulusannya dan ketemu cewek bertanduk Zero Two yang dijuluki \"Pembunuh Partner\". Pas serangan mendadak bikin partner Zero Two tewas, dia ngajak Hiro nyetir bareng dan sukses ngalahin monster itu—ngasih Hiro kesempatan kedua dengan risiko besar."
  },
  {
    id: 2,
    title: "Attack on Titan S1",
    year: 2013,
    genre: ["Action", "Drama", "Fantasy", "Shounen", "Super Power", "Military"],
    rating: 9.6,
    status: "done",
    poster: "assets/aot-s1.jpg",
    desc: "Setelah umat manusia dibantai raksasa mirip manusia (Titan) dan berlindung di balik tembok raksasa selama seratus tahun, kedamaian itu hancur saat Titan kolosal menjebol tembok terluar. Demi membalas kehilangan besar, Eren Yeager bareng Mikasa Ackerman dan Armin Arlert gabung ke pasukan Survey Corps buat bertarung di luar tembok. Mereka harus berjuang mati-matian melawan para Titan dan cari cara buat menang sebelum pertahanan terakhir manusia runtuh."
  },
  {
    id: 3,
    title: "Attack on Titan S3",
    year: 2019,
    genre: ["Action", "Drama", "Fantasy", "Shounen", "Super Power", "Military", "Mystery"],
    rating: 9.6,
    status: "done",
    poster: "assets/aot-s3.jpg",
    desc: "Setelah para anggota Survey Corps yang tersisa berkumpul kembali, mereka justru harus menghadapi ancaman besar dari dalam tembok sendiri saat kerajaan dan Polisi Militer berusaha membungkam mereka serta merebut Eren dan Historia. Konflik internal yang penuh pengkhianatan dan rahasia kelam ini akhirnya memuncak pada operasi perebutan kembali Wall Maria di Distrik Shiganshina yang penuh pertaruhan nyawa. Lewat perjuangan berat dan pengorbanan besar, mereka pun berhasil menyingkap kebenaran di ruang bawah tanah keluarga Yeager sekaligus membuka mata akan dunia luas di balik tembok."
  },
  {
    id: 4,
    title: "Sousou no Frieren",
    year: 2024,
    genre: ["Adventure", "Drama", "Fantasy", "Shounen"],
    rating: 9.1,
    status: "done",
    poster: "assets/frieren.jpg",
    desc: "Setelah sepuluh tahun ngalahin Raja Iblis, penyihir elf Frieren santai balik ke rutinitas ngumpulin sihir karena bagi dia yang hidup lebih dari seribu tahun, sepuluh tahun itu cuma sebentar. Baru setelah waktu berlalu dan dua mantan rekannya tiada, Frieren nyesel dulu kurang menghargai kebersamaan mereka. Dia pun mulai perjalanan baru buat lebih ngerti manusia dan bikin hubungan yang lebih tulus."
  },
  {
    id: 5,
    title: "Attack on Titan : The Final Season",
    year: 2021,
    genre: ["Action", "Drama", "Gore", "Shounen", "Survival", "Military"],
    rating: 9.7,
    status: "done",
    poster: "assets/aot-final-part1.jpg",
    desc: "Gabi Braun dan Falco Grice latihan seumur hidup buat mewarisi kekuatan Titan demi memusnahkan bangsa Eldia di Pulau Paradis, tapi ketenangan mereka pecah pas Eren Yeager dan Survey Corps datang. Setelah tahu sejarah kelam Titan dari ruang bawah tanah keluarga Yeager, Survey Corps akhirnya melangkah ke dunia luar tembok. Dua dunia yang bertolak belakang ini pun bentrok habis-habisan demi tujuan masing-masing di akhir perjuangan Paradis."
  },
  {
    id: 6,
    title: "Attack on Titan : The Final Season Part 2",
    year: 2022,
    genre: ["Action", "Drama", "Gore", "Shounen", "Super Power", "Military", "Mystery"],
    rating: 9.8,
    status: "done",
    poster: "assets/aot-final-part2.jpg",
    desc: "Eren Yeager berbalik melawan kawan maupun lawan dan jalanin rencana ekstrem bareng Beast Titan (Zeke) buat nyudahin konflik lama Marley dan Eldia, meski niat aslinya masih misterius. Di tengah perang brutal yang bikin Reiner, Falco, dan Gabi kewalahan bertahan hidup, Mikasa, Armin, dan sisa Survey Corps ikut terjun ke medan tempur. Mereka nekat maju demi nyelametin jiwa Eren karena masih percaya dia nyimpen niat baik."
  },
  {
    id: 7,
    title: "Sousou no Frieren Season 2",
    year: 2026,
    genre: ["Adventure", "Drama", "Fantasy", "Shounen"],
    rating: 9.6,
    status: "done",
    poster: "assets/frieren-s2.jpg",
    desc: "Setelah lulus Ujian Penyihir Kelas Satu, Frieren, Stark, dan Fern masuk ke Dataran Tinggi Utara yang bahaya menuju Aureole sambil ngadepin musuh-musuh berat. Stark harus ngelawan rasa ragunya buat jadi garda terdepan, sementara Fern terus ngehargain hal-hal berharga dari orang terdekatnya. Sambil mengenang masa lalu dan janji memahami manusia, Frieren perlahan sadar lewat pilihan-pilihan kecilnya kalau dia udah jadi lebih manusiawi."
  },
  {
    id: 8,
    title: "Ao no Hako",
    year: 2025,
    genre: ["Romance", "School", "Sports", "Shounen", "Team Sports"],
    rating: 8.9,
    status: "done",
    poster: "assets/blue-box.jpg",
    desc: "Tiap pagi Taiki Inomata ke gym sekolah buat latihan bulutangkis, tapi motivasi utamanya sih biar bisa ketemu Chinatsu Kano, kakak kelas gebetannya yang jadi bintang basket cewek. Situasi makin gokil pas keluarga Chinatsu pindah ke luar negeri, sementara Chinatsu milih tetap di Jepang buat ngejar juara nasional dan numpang tinggal di rumah Taiki. Tinggal seatap bikin Taiki makin bertekad tembus level nasional lewat bulutangkis demi ngejar mimpinya bareng Chinatsu, ditemani dukungan teman masa kecilnya, Hina Chouno."
  },
  {
    id: 17,
    title: "Ao no Hako Season 2",
    year: 2026,
    genre: ["Love Polygon", "School", "Shounen", "Team Sports"],
    rating: 0.0,
    status: "watching",
    poster: "assets/blue-box-s2.jpg",
    desc: "-"
  },
  {
    id: 9,
    title: "Hyakkano",
    year: 2023,
    genre: ["Comedy", "Parody", "Harem", "Romance", "School", "Seinen"],
    rating: 9.0,
    status: "done",
    poster: "assets/hyakkano.jpg",
    desc: "Rentarou Aijou sebenarnya punya segalanya—ganteng, pintar, jago olahraga, dan disukai banyak orang—tapi dia baru aja kena tolak cewek ke-100 kalinya pas lulus SMP. Setelah berdoa di kuil perjodohan, dewa di sana malah ngasih tahu kalau dia bakal ketemu seratus belahan jiwa di SMA. Awalnya nggak percaya, tapi hidup Rentarou langsung berubah jadi super heboh pas hari pertama sekolah dia langsung ditembak dua belahan jiwanya sekaligus, Hakari Hanazono dan Karane Inda."
  },
  {
    id: 10,
    title: "Hyakkano Season 2",
    year: 2025,
    genre: ["Comedy", "Parody", "Harem", "Romance", "School", "Seinen"],
    rating: 9.2,
    status: "done",
    poster: "assets/hyakkano-s2.jpg",
    desc: "Sejak tahu punya seratus belahan jiwa di SMA, hari-hari Rentarou Aijou jadi super ramai dan sekarang dia udah bahagia banget punya enam pacar dengan sifat unik masing-masing. Anggotanya nambah lagi pas dia ketemu Kurumi Haraga yang makannya nggak pernah kenyang dan Mei Meido, pelayan keluarga Hanazono. Sambil terus nemu belahan jiwa lainnya, Rentarou harus pinter-pinter bagi waktu pacaran biar nggak kena nasib buruk—untungnya cinta dia emang nggak pernah kurang buat semuanya."
  },
  {
    id: 11,
    title: "Hyakkano Season 3",
    year: 2026,
    genre: ["Comedy", "Parody", "Harem", "Romance", "School", "Seinen"],
    rating: 9.0,
    status: "done",
    poster: "assets/hyakkano-s3.jpg",
    desc: "Rentarou Aijou terus ngegas ngejalanin takdir seratus belahan jiwanya di SMA, dan rombongan pacarnya makin membludak dengan wajah-wajah baru yang nggak kalah nyeleneh. Di tengah makin banyaknya cewek yang harus dia pacarin—dan taruhan nasib buruk kalau sampai ada yang terlantar—Rentarou tetap all-out ngasih perhatian yang adil buat semuanya. Hari-hari absurd penuh cinta, kehebohan, dan momen romantis tak terduga pun bakal makin ramai di season ini."
  },
  {
    id: 12,
    title: "Oni no Hanayome",
    year: 2026,
    genre: ["Drama", "Fantasy", "Mythology", "Romance", "Urban Fantasy"],
    rating: 8.7,
    status: "done",
    poster: "assets/onihana.jpg",
    desc: "Di dunia tempat manusia dan ayakashi hidup berdampingan, Yuzu selalu dibanding-bandingkan dengan kakaknya yang jadi pengantin siluman rubah sekaligus dibenci keluarganya sendiri. Saat sudah nggak kuat lagi menahan tekanan, Yuzu bertemu pria super tampan di atas jembatan yang tiba-tiba mengaku kalau dia adalah istrinya. Ternyata pria itu adalah ayakashi terkuat yang terkenal berhati dingin, tapi malah menunjukkan sisi penuh perhatian dan cinta yang tulus buat Yuzu."
  },
  {
    id: 13,
    title: "Black Clover",
    year: 2017,
    genre: ["Action", "Fantasy", "Comedy", "Magic", "Shounen"],
    rating: 0.0,
    status: "plan",
    poster: "assets/black-clover.jpg",
    desc: "Ditinggal di gereja yang sama pada hari yang sama, Asta dan Yuno tumbuh bareng dan berjanji saling bersaing merebut gelar Raja Penyihir. Masalahnya, Yuno jago banget pakai sihir, sementara Asta sama sekali nggak punya sihir dan cuma ngandelin latihan fisik keras. Pas umur 15, Yuno dapat Grimoire semanggi berdaun empat yang langka, sedangkan Asta sempat nggak dapat apa-apa sampai akhirnya muncul Grimoire berdaun lima saat dia nekat melawan Revchi demi melindungi Yuno. Berbekal kekuatan tak terduga itu, keduanya pun berangkat merantau buat ngejar mimpi yang sama jadi Raja Penyihir."
  },
  {
    id: 14,
    title: "Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e",
    year: 2017,
    genre: ["Drama", "Psychological", "School", "Slice of Life"],
    rating: 9.5,
    status: "done",
    poster: "assets/yokoso-kyoshitsu-e.jpg",
    desc: "Di balik citranya sebagai SMA elit penuh kebebasan, Koudo Ikusei justru membagi siswa ke dalam empat kelas (A sampai D) berdasarkan nilai, dengan fasilitas terbaik cuma buat kelas atas. Kiyotaka Ayanokouji terdampar di Kelas D—tempat berkumpulnya para siswa bermasalah—bersama Suzune Horikita yang dingin dan ambisius naik ke Kelas A, serta Kikyou Kushida yang kelihatan ramah dan doyan cari teman. Peringkat kelas bisa berubah asal nilai mereka ngalahin kelas di atasnya, dan di sekolah yang saling sikut ini, segala cara bisa dipakai buat naik daun."
  },
  {
    id: 15,
    title: "Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e Season 2",
    year: 2022,
    genre: ["Drama", "Psychological", "School", "Suspense"],
    rating: 9.5,
    status: "done",
    poster: "assets/yokoso-kyoshitsu-e-s2.jpg",
    desc: "Balik ke kapal pesiar usai ujian di pulau ternyata nggak bikin keadaan tenang karena siswa tahun pertama langsung dihadapkan ujian khusus baru yang mempertaruhkan poin kelas dan individu. Masalah makin runyam gara-gara Kakeru Ryuuen yang dendam dan siap menghalalkan segala cara buat ngalahin semua kelas, sementara Kei Karuizawa—tumpuan penting Kelas D—mulai goyah karena tekanan masa lalunya. Di tengah ancaman musuh yang makin dekat, Kiyotaka Ayanokouji pun siap beraksi lagi lewat rencana matang, bacaan situasi, dan manipulasi dinginnya buat bawa Kelas D meraih kemenangan."
  },
  {
    id: 16,
    title: "Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e Season 3",
    year: 2024,
    genre: ["Drama", "Psychological", "School", "Suspense"],
    rating: 9.6,
    status: "done",
    poster: "assets/yokoso-kyoshitsu-e-s3.jpg",
    desc: "Masuk semester tiga, siswa lintas kelas dan angkatan dihadapkan kamp pelatihan gabungan dengan taruhan poin kelas, poin individu, plus ancaman drop out bagi kelompok yang gagal capai batas minimal. Setelah sukses naik dari buncit ke Kelas C, Kiyotaka Ayanokouji memanfaatkan situasi buat membaca orang-orang baru di sekitarnya sambil bersiap menghadapi rencana Arisu Sakayanagi dari Kelas A. Di tengah ancaman lawan paling berbahaya sejauh ini, Ayanokouji harus terus memutar otak dan memanfaatkan segala cara demi membawa Kelas C melangkah lebih jauh."
  }
];

const STORAGE_KEY = "anerate_data_v2";
let catalogData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultCatalog;

const featuredIds = [1, 2, 3, 4];
let heroIndex = 0;
let autoSlideTimer = null;

let currentView = "all";
let currentGenre = "All";
let searchQuery = "";
let activeItemId = null;

const heroSection = document.getElementById("heroSection");
const heroSlideContent = document.getElementById("heroSlideContent");
const heroPrev = document.getElementById("heroPrev");
const heroNext = document.getElementById("heroNext");
const heroDots = document.getElementById("heroDots");

const catalogGrid = document.getElementById("catalogGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const genreFilters = document.getElementById("genreFilters");
const navTabs = document.querySelectorAll(".nav-tab");
const allCount = document.getElementById("allCount");
const watchingCount = document.getElementById("watchingCount");
const doneCount = document.getElementById("doneCount");
const sectionTitle = document.getElementById("sectionTitle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const detailModal = document.getElementById("detailModal");
const closeModal = document.getElementById("closeModal");
const modalPoster = document.getElementById("modalPoster");
const modalGenre = document.getElementById("modalGenre");
const modalTitle = document.getElementById("modalTitle");
const modalYear = document.getElementById("modalYear");
const modalDesc = document.getElementById("modalDesc");
const statusSelect = document.getElementById("statusSelect");
const ratingSlider = document.getElementById("ratingSlider");
const ratingValueDisplay = document.getElementById("ratingValueDisplay");
const saveModalBtn = document.getElementById("saveModalBtn");

const STATUS_LABELS = {
  plan: "Belum Ditonton",
  watching: "On Watch",
  done: "Sudah Ditonton"
};

const NEXT_STATUS = {
  plan: "watching",
  watching: "done",
  done: "plan"
};

function formatGenre(genre) {
  return Array.isArray(genre) ? genre.join(" • ") : genre;
}

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(catalogData));
}

function getFeaturedItems() {
  const matched = featuredIds
    .map((id) => catalogData.find((item) => item.id === id))
    .filter(Boolean);
  return matched.length > 0 ? matched : catalogData.slice(0, 3);
}

function renderHero() {
  const items = getFeaturedItems();
  if (items.length === 0) return;

  if (heroIndex >= items.length) heroIndex = 0;
  if (heroIndex < 0) heroIndex = items.length - 1;

  const current = items[heroIndex];
  heroSlideContent.innerHTML = `
    <div class="hero-text">
      <span class="badge-featured">PILIHAN UTAMA</span>
      <h1>${current.title}</h1>
      <p>${current.desc}</p>
      <div class="hero-meta">
        <span class="rating-pill">★ ${Number(current.rating).toFixed(1)} / 10</span>
        <span>${formatGenre(current.genre)} • ${current.year}</span>
      </div>
    </div>
    <div class="hero-poster-wrap">
      <img src="${current.poster}" alt="${current.title}" />
    </div>
  `;

  heroDots.innerHTML = "";
  items.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.className = `hero-dot ${idx === heroIndex ? "active" : ""}`;
    dot.setAttribute("aria-label", `Slide ${idx + 1}`);
    dot.addEventListener("click", () => {
      heroIndex = idx;
      renderHero();
      restartAutoSlide();
    });
    heroDots.appendChild(dot);
  });
}

function nextHeroSlide() {
  const items = getFeaturedItems();
  heroIndex = (heroIndex + 1) % items.length;
  renderHero();
}

function prevHeroSlide() {
  const items = getFeaturedItems();
  heroIndex = (heroIndex - 1 + items.length) % items.length;
  renderHero();
}

function startAutoSlide() {
  stopAutoSlide();
  autoSlideTimer = setInterval(nextHeroSlide, 4500);
}

function stopAutoSlide() {
  if (autoSlideTimer) {
    clearInterval(autoSlideTimer);
    autoSlideTimer = null;
  }
}

function restartAutoSlide() {
  startAutoSlide();
}

function updateCounters() {
  allCount.textContent = catalogData.length;
  watchingCount.textContent = catalogData.filter((item) => item.status === "watching").length;
  doneCount.textContent = catalogData.filter((item) => item.status === "done").length;
}

function renderCatalog() {
  const filtered = catalogData.filter((item) => {
    const matchView = currentView === "all" || item.status === currentView;
    const itemGenres = Array.isArray(item.genre) ? item.genre : [item.genre];
    const matchGenre = currentGenre === "All" || itemGenres.includes(currentGenre);
    const matchSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchView && matchGenre && matchSearch;
  });

  catalogGrid.innerHTML = "";
  emptyState.classList.toggle("hidden", filtered.length > 0);

  filtered.forEach((item) => {
    const statusClass = item.status === "watching" ? "status-watching" : item.status === "done" ? "status-done" : "";
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-poster-wrap" data-id="${item.id}">
        <img src="${item.poster}" alt="${item.title}" loading="lazy" />
        <span class="card-status-badge ${item.status}">${STATUS_LABELS[item.status]}</span>
        <span class="card-rating-badge">★ ${Number(item.rating).toFixed(1)}</span>
      </div>
      <div class="card-body">
        <span class="card-genre">${formatGenre(item.genre)}</span>
        <h3 class="card-title" data-id="${item.id}">${item.title}</h3>
        <p class="card-year">${item.year}</p>
        <div class="card-actions">
          <button class="btn-card btn-rate" data-id="${item.id}">Rating & Status</button>
          <button class="btn-card btn-cycle-status ${statusClass}" data-id="${item.id}" title="Klik untuk ganti status">
            ${STATUS_LABELS[item.status]}
          </button>
        </div>
      </div>
    `;
    catalogGrid.appendChild(card);
  });

  updateCounters();
  renderHero();
}

function cycleStatus(id) {
  const target = catalogData.find((item) => item.id === id);
  if (!target) return;
  target.status = NEXT_STATUS[target.status] || "plan";
  saveToStorage();
  renderCatalog();
}

function openDetailModal(id) {
  const item = catalogData.find((entry) => entry.id === id);
  if (!item) return;

  activeItemId = id;
  modalPoster.src = item.poster;
  modalGenre.textContent = formatGenre(item.genre);
  modalTitle.textContent = item.title;
  modalYear.textContent = `Rilis: ${item.year}`;
  modalDesc.textContent = item.desc;
  statusSelect.value = item.status;
  ratingSlider.value = item.rating;
  ratingValueDisplay.textContent = Number(item.rating).toFixed(1);

  detailModal.classList.remove("hidden");
}

heroNext.addEventListener("click", () => {
  nextHeroSlide();
  restartAutoSlide();
});

heroPrev.addEventListener("click", () => {
  prevHeroSlide();
  restartAutoSlide();
});

heroSection.addEventListener("mouseenter", stopAutoSlide);
heroSection.addEventListener("mouseleave", startAutoSlide);

catalogGrid.addEventListener("click", (e) => {
  const cycleBtn = e.target.closest(".btn-cycle-status");
  if (cycleBtn) {
    cycleStatus(Number(cycleBtn.dataset.id));
    return;
  }

  const trigger = e.target.closest("[data-id]");
  if (trigger) {
    openDetailModal(Number(trigger.dataset.id));
  }
});

ratingSlider.addEventListener("input", () => {
  ratingValueDisplay.textContent = Number(ratingSlider.value).toFixed(1);
});

saveModalBtn.addEventListener("click", () => {
  const target = catalogData.find((item) => item.id === activeItemId);
  if (target) {
    target.rating = parseFloat(ratingSlider.value);
    target.status = statusSelect.value;
    saveToStorage();
    renderCatalog();
  }
  detailModal.classList.add("hidden");
});

closeModal.addEventListener("click", () => detailModal.classList.add("hidden"));
detailModal.addEventListener("click", (e) => {
  if (e.target === detailModal) detailModal.classList.add("hidden");
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

genreFilters.addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
  e.target.classList.add("active");
  currentGenre = e.target.dataset.genre;
  renderCatalog();
});

navTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    navTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    currentView = tab.dataset.view;

    const titles = {
      all: "Semua Katalog",
      watching: "Sedang Ditonton (On Watch)",
      done: "Sudah Ditonton"
    };
    sectionTitle.textContent = titles[currentView];
    navLinks.classList.remove("open");
    renderCatalog();
  });
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

renderCatalog();
startAutoSlide();