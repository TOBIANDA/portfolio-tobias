/* ==========================================================================
   Verified 29-Project Multi-Image Catalog: Tobias Andra Valentino (TOBIANDA)
   5 Sub-Options: Game (5), AI (11), Web (6), Mobile (4), Otomasi (3)
   Audited live runtime captures, in-game gameplay frames, and ML/PCD outputs.
   ========================================================================== */

const CATEGORIES = [
  { id: "all", label: "Semua", desc: "29 proyek dari lima kategori: Game, AI, Web, Mobile, dan Otomasi." },
  { id: "Game", label: "Game", desc: "5 game yang dibangun di Godot 4 dan Java Swing, lengkap dengan tangkapan gameplay." },
  { id: "AI", label: "AI", desc: "Proyek pengolahan citra (PCD), Deep Learning, MLOps, dan kompetisi data." },
  { id: "Web", label: "Web", desc: "Aplikasi web Next.js, Go, Hono, dan Laravel." },
  { id: "Mobile", label: "Mobile", desc: "Aplikasi Android Flutter dan Kotlin Jetpack Compose." },
  { id: "Otomasi", label: "Otomasi", desc: "Pemetaan Wi-Fi 5 GHz, pemotong video lokal Clipper AI, dan generator IG Story." }
];

const SCHEMATICS = {
  aurora: `
    <svg viewBox="0 0 540 190" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arsitektur 4 modul aplikasi Aurora">
      <rect x="14" y="20" width="150" height="150" stroke="#101419" stroke-width="1.5" fill="#101419"/>
      <text x="26" y="42" font-family="JetBrains Mono, monospace" font-size="9" fill="#C2CFF7">VOICE + TEXT INPUT</text>
      <text x="26" y="64" font-family="Bricolage Grotesque, sans-serif" font-size="13.5" font-weight="700" fill="#F4F6FC">Whisper STT</text>
      <text x="26" y="82" font-family="Golos Text, sans-serif" font-size="10" fill="#C2CFF7">Rekam suara jadwal</text>
      <line x1="26" y1="98" x2="152" y2="98" stroke="rgba(244,246,252,0.22)"/>
      <text x="26" y="118" font-family="JetBrains Mono, monospace" font-size="9" fill="#E8A317">LOCAL RULE ENGINE</text>
      <text x="26" y="136" font-family="Golos Text, sans-serif" font-size="10" fill="#F4F6FC">+ LLM Service</text>
      <text x="26" y="152" font-family="Golos Text, sans-serif" font-size="9.5" fill="#C2CFF7">Notifikasi Prioritas</text>
      <line x1="164" y1="95" x2="194" y2="95" stroke="#1438B8" stroke-width="1.75"/>
      <polygon points="194,91 202,95 194,99" fill="#1438B8"/>
      <rect x="204" y="20" width="152" height="70" stroke="#1438B8" stroke-width="1.5" fill="#1438B8"/>
      <text x="216" y="42" font-family="JetBrains Mono, monospace" font-size="9" fill="#C2CFF7">MODUL 01</text>
      <text x="216" y="62" font-family="Bricolage Grotesque, sans-serif" font-size="13" font-weight="700" fill="#F4F6FC">Jadwal &amp; Kalender</text>
      <text x="216" y="78" font-family="Golos Text, sans-serif" font-size="9.5" fill="#C2CFF7">Pengingat &amp; Konfirmasi</text>
      <rect x="204" y="100" width="152" height="70" stroke="#101419" stroke-width="1.5" fill="#F4F5F2"/>
      <text x="216" y="122" font-family="JetBrains Mono, monospace" font-size="9" fill="#D13B22">MODUL 02</text>
      <text x="216" y="142" font-family="Bricolage Grotesque, sans-serif" font-size="13" font-weight="700" fill="#101419">Keuangan Pribadi</text>
      <text x="216" y="158" font-family="Golos Text, sans-serif" font-size="9.5" fill="#3F4752">FinanceProvider + DB</text>
      <rect x="370" y="20" width="156" height="150" stroke="#101419" stroke-width="1.5" fill="#EAECE6"/>
      <text x="382" y="42" font-family="JetBrains Mono, monospace" font-size="9" fill="#1438B8">MODUL 03 &amp; 04</text>
      <text x="382" y="64" font-family="Bricolage Grotesque, sans-serif" font-size="13" font-weight="700" fill="#101419">Quick Assistant</text>
      <text x="382" y="82" font-family="Golos Text, sans-serif" font-size="10" fill="#3F4752">Catatan &amp; Editor</text>
      <line x1="382" y1="98" x2="514" y2="98" stroke="rgba(16,20,25,0.14)"/>
      <text x="382" y="118" font-family="Bricolage Grotesque, sans-serif" font-size="12.5" font-weight="700" fill="#101419">Kontak Prioritas</text>
      <text x="382" y="136" font-family="Golos Text, sans-serif" font-size="9.5" fill="#3F4752">Notification Listener</text>
      <text x="382" y="154" font-family="JetBrains Mono, monospace" font-size="9" fill="#1438B8">Flutter · Kotlin Native</text>
    </svg>
  `
};

const PROJECTS = [
  /* ===================== MOBILE (4) ===================== */
  {
    id: "tobitube",
    code: "SPEC-01",
    year: "2026",
    name: "Tobitube: Ad-Free Video & Audio Player",
    short: "Aplikasi Android Flutter pemutar video YouTube bebas iklan dengan audio latar belakang saat layar mati, mode landscape penuh, docked mini-player, dan dukungan multi-bahasa.",
    category: "Mobile",
    stage: true,
    stack: ["Flutter", "Dart", "Riverpod", "GoRouter", "Background Audio", "Android APK"],
    problem: "Menonton video dan mendengarkan audio di ponsel sering terganggu iklan, pemutaran berhenti saat layar terkunci, serta elemen web yang bocor menindih navigasi native.",
    architecture: "Dibangun dengan Flutter, Riverpod, dan mesin pemutar latar belakang khusus yang membersihkan elemen web lewat MutationObserver, menjaga state orientasi via GlobalKey, dan dikompilasi ke APK Android release.",
    repo: null,
    localOrigin: "Documents/Tobitube",
    media: [
      { type: "phone", src: "assets/web/tobitube-home.webp", caption: "Beranda Tobitube pada Android: feed video, chip kategori, dan navigasi bawah native" },
      { type: "phone", src: "assets/web/tobitube-player.webp", caption: "Layar pemutar video Tobitube lengkap dengan kontrol audio dan daftar terkait" },
      { type: "phone", src: "assets/web/tobitube-expanded.webp", caption: "Mode pemutar layar penuh bebas gangguan dengan kontrol latar belakang" },
      { type: "phone", src: "assets/web/tobitube-current.webp", caption: "Sesi pemutaran aktif dengan docked mini-player di bagian bawah" }
    ]
  },
  {
    id: "submarine",
    code: "SPEC-02",
    year: "2026",
    name: "Submarine: Music Player & AI Playlist",
    short: "Pemutar musik ringan lintas platform (Web App + Android APK) bergaya Spotify dengan kurasi playlist AI otomatis, Radio Untukmu, filter mood, dan backend Cloudflare Workers Hono.",
    category: "Mobile",
    stage: true,
    stack: ["Flutter", "JavaScript", "Hono", "Cloudflare Workers", "AI Playlist", "Offline Audio"],
    problem: "Pengguna membutuhkan pemutar musik ringan yang bisa memutar lagu di latar belakang, menyimpan lagu luring di Android, serta menyusun playlist otomatis dari deskripsi suasana hati.",
    architecture: "Memadukan aplikasi Android Flutter (Submarine-VIP.apk), web player responsif dengan modal pembuat playlist AI dan radio adaptif, serta layanan API edge berbasis Hono di Cloudflare Workers (subsky).",
    repo: "https://github.com/TOBIANDA/submarine",
    localOrigin: "Documents/Submarine",
    media: [
      { type: "image", src: "assets/web/submarine-web-1.webp", caption: "Beranda Submarine Music Player: Pilihan Hari Ini, filter mood, panel Sedang Diputar, dan tautan Unduh APK" },
      { type: "image", src: "assets/web/submarine-web-3.webp", caption: "Modal Buat Playlist Otomatis berbasis AI dari deskripsi suasana atau daftar judul lagu" },
      { type: "image", src: "assets/web/submarine-web-2.webp", caption: "Halaman Jelajah Sedang Populer dengan kontrol pemutar audio persisten di bagian bawah" },
      { type: "image", src: "assets/web/submarine-web-4.webp", caption: "Seksi bawah beranda: Radio Untukmu, kurasi playlist, dan daftar rekomendasi" },
      { type: "image", src: "assets/web/submarine-web-5.webp", caption: "Filter suasana hati (Mood Chip) pertama untuk penyaringan lagu instan" },
      { type: "image", src: "assets/web/submarine-web-6.webp", caption: "Filter suasana hati kedua dengan pembaruan daftar lagu otomatis" },
      { type: "phone", src: "assets/web/submarine-mobile-1.webp", caption: "Tampilan mobile responsif beranda Submarine Music Player" },
      { type: "phone", src: "assets/web/submarine-mobile-2.webp", caption: "Halaman Jelajah Submarine pada layar ponsel 390px" },
      { type: "phone", src: "assets/web/submarine-mobile-3.webp", caption: "Modal Buat Playlist AI otomatis dalam tampilan mobile" }
    ]
  },
  {
    id: "yap",
    code: "SPEC-03",
    year: "2026",
    name: "YAP: Android AI App Builder",
    short: "Aplikasi Android Kotlin dan Jetpack Compose untuk mengirim ide aplikasi ke Muse AI Secure VM dan mengunduh APK siap pasang.",
    category: "Mobile",
    stage: false,
    stack: ["Kotlin", "Jetpack Compose", "Android SDK", "Node.js", "fflate", "Muse VM"],
    problem: "Proses prototipe aplikasi Android biasanya membutuhkan IDE berat di komputer dan kompilasi manual sebelum bisa dicoba langsung di ponsel.",
    architecture: "Klien Android native (Kotlin + Jetpack Compose) berkomunikasi dengan YAP HTTPS Gateway berautentikasi token menuju Muse Secure VM untuk memicu build Gradle jarak jauh dan mengirimkan kembali berkas APK.",
    repo: "https://github.com/EdgarJason/YAP-Final-Project-PAPB",
    localOrigin: "Documents/Yap",
    media: [
      { type: "phone", src: "assets/web/yap-chat-studio.webp", caption: "Layar utama YAP Mobile AI Studio (Chat, Preview, Code)" },
      { type: "phone", src: "assets/web/yap-chat-history.webp", caption: "Riwayat sesi percakapan dan daftar proyek build APK" },
      { type: "phone", src: "assets/web/yap-api-settings.webp", caption: "Pengaturan API AI Provider dan model Gemini" },
      { type: "phone", src: "assets/web/yap-profile.webp", caption: "Halaman profil pengguna pada aplikasi Android YAP" },
      { type: "phone", src: "assets/web/yap-phone-live-1.webp", caption: "Layar sambutan awal Welcome to YAP sebelum masuk ke Studio" },
      { type: "phone", src: "assets/web/yap-clean-5.webp", caption: "Halaman selesai onboarding (All Set) siap membuat aplikasi pertama" },
      { type: "phone", src: "assets/web/yap-history.webp", caption: "Daftar riwayat percakapan proyek sebelumnya di drawer samping" },
      { type: "phone", src: "assets/web/yap-clean-4.webp", caption: "Pratinjau konfigurasi API Settings dan autentikasi penyedia AI" },
      { type: "phone", src: "assets/web/yap-clean-2.webp", caption: "Layar pengaturan ubah nama tampilan akun (Change Name)" },
      { type: "phone", src: "assets/web/yap-clean-3.webp", caption: "Layar pengaturan ubah alamat surel akun (Change Email)" },
      { type: "phone", src: "assets/web/yap-clean-1.webp", caption: "Layar pengaturan keamanan ubah kata sandi (Change Password)" }
    ]
  },
  {
    id: "aurora-flutter",
    code: "SPEC-29",
    year: "2026",
    name: "Aurora: AI Personal Assistant",
    short: "Aplikasi asisten pribadi Flutter dengan input suara Whisper STT, mesin aturan lokal + LLM, kalender jadwal, pencatat keuangan, catatan, dan filter notifikasi prioritas.",
    category: "Mobile",
    stage: false,
    stack: ["Flutter", "Dart", "Kotlin", "Whisper STT", "LLM Service", "Local Rule Engine"],
    problem: "Aktivitas harian seperti jadwal kuliah, pengeluaran keuangan, catatan cepat, dan notifikasi penting tersebar di banyak aplikasi yang tidak saling terhubung.",
    architecture: "Arsitektur modular Flutter dengan layanan Whisper voice-to-text, parser hybrid (Local Rule Engine + LLM), NotificationListener native Android untuk kontak prioritas, serta provider terpisah untuk jadwal dan keuangan.",
    repo: null,
    localOrigin: "Documents/aurora",
    media: [
      { type: "svg", svg: SCHEMATICS.aurora, caption: "Arsitektur 4 modul inti Aurora (Whisper STT, Kalender, Keuangan, Notifikasi Prioritas)" },
      { type: "image", src: "assets/web/aurora-logo.webp", caption: "Identitas visual utama aplikasi Aurora" }
    ]
  },

  /* ===================== AI (11) ===================== */
  {
    id: "parking-pcd",
    code: "SPEC-04",
    year: "2026",
    name: "Proyek PCD: Deteksi Area Parkir Motor",
    short: "Segmentasi lantai terhadap sepeda motor dari kamera atas menggunakan Pengolahan Citra Digital (PCD), Optuna Random Forest/XGBoost, dan benchmark Deep Learning.",
    category: "AI",
    stage: true,
    stack: ["Python", "OpenCV / PCD", "Optuna", "Random Forest", "XGBoost", "Deep Learning", "Docker"],
    problem: "Menghitung jumlah petak parkir motor yang masih kosong dari rekaman kamera atas tanpa memasang sensor perangkat keras di tiap slot.",
    architecture: "Pipeline dua jalur: ekstraksi ROI dan masker lantai murni berbasis Pengolahan Citra Digital (PCD), dilanjutkan dataset fitur (.pkl) yang melatih model Random Forest dan XGBoost tertala Optuna serta benchmark DL di Kaggle.",
    repo: "https://github.com/dindawijayanto/parking-area-detection",
    localOrigin: "Documents/projek pcd",
    media: [
      { type: "image", src: "assets/web/pcd-parking.webp", caption: "Grid komparasi deteksi slot parkir kosong (Optuna RF dan XGBoost)" },
      { type: "image", src: "assets/web/pcd-samples.webp", caption: "Sampel dataset kamera atas beserta anotasi area parkir" },
      { type: "image", src: "assets/web/pcd-rf-xgb.webp", caption: "Perbandingan prediksi test set Random Forest dan XGBoost v1" },
      { type: "image", src: "assets/web/pcd-v2-grid.webp", caption: "Evaluasi grid iterasi v2 segmentasi lantai terhadap motor" },
      { type: "image", src: "assets/web/parking-ext-8.webp", caption: "Arsitektur sistem dua tahap: segmentasi mask lantai-motor hingga proyeksi BEV" },
      { type: "image", src: "assets/web/parking-ext-6.webp", caption: "Verifikasi kalibrasi poligon ROI pada seluruh sesi rekaman kamera atas" },
      { type: "image", src: "assets/web/parking-ext-2.webp", caption: "Grid evaluasi 18 frame BEV untuk estimasi ruang kosong lintas kondisi cahaya" },
      { type: "image", src: "assets/web/parking-ext-1.webp", caption: "Ringkasan pipeline fitur 26-dimensi Random Forest v2 vs XGBoost v2" },
      { type: "image", src: "assets/web/parking-ext-4.webp", caption: "Matriks skenario eksperimen dan tuning Optuna Random Forest vs XGBoost" },
      { type: "image", src: "assets/web/parking-ext-9.webp", caption: "Benchmark kuantitatif PCD klasik, Machine Learning, dan Deep Learning (mIoU & BEV MAE)" },
      { type: "image", src: "assets/web/parking-ext-10.webp", caption: "Analisis sensitivitas batas mask tepi terhadap galat hitungan kapasitas tapak motor" }
    ]
  },
  {
    id: "mlops-usdidr",
    code: "SPEC-05",
    year: "2026",
    name: "MLOps Prediksi Kurs USD/IDR",
    short: "Sistem prediksi kurs USD/IDR dengan Continual Learning, versioning dataset DVC, pelacakan MLflow, layanan FastAPI, serta pemantauan Prometheus dan Grafana.",
    category: "AI",
    stage: true,
    stack: ["Python", "FastAPI", "MLflow", "DVC", "Scikit-Learn", "Docker", "Prometheus", "Grafana"],
    problem: "Model prediksi nilai tukar cepat mengalami degradasi akurasi ketika rezim pasar berubah tanpa pelacakan versi data dan pemantauan drift berkala.",
    architecture: "Menggunakan struktur Cookiecutter Data Science, versioning dataset DVC, pelacakan eksperimen MLflow, layanan inferensi FastAPI dalam kontainer Docker, serta observabilitas metrik langsung via Prometheus dan Grafana.",
    repo: "https://github.com/TOBIANDA/MLOps-USD-IDR-Exchange-Rate-Prediction",
    localOrigin: "Documents/MLOPS",
    media: [
      { type: "image", src: "assets/web/mlops-diag.webp", caption: "Panel diagnostik residual dan evaluasi model kurs USD/IDR" },
      { type: "image", src: "assets/web/mlops-eda.webp", caption: "Panel EDA historis volatilitas nilai tukar USD/IDR" },
      { type: "image", src: "assets/web/mlops-arch.webp", caption: "Diagram arsitektur data dan alur Continual Learning MLOps" },
      { type: "image", src: "assets/web/mlops-hist.webp", caption: "Visualisasi deret waktu historis pergerakan kurs USD/IDR" },
      { type: "image", src: "assets/web/mlops-ext-2.webp", caption: "Eksekusi pipeline data ingestion Bank Indonesia dan unit test otomatis" },
      { type: "image", src: "assets/web/mlops-ext-3.webp", caption: "Log ETL harian: validasi skema, ekstraksi fitur lag, dan penyimpanan SQLite" },
      { type: "image", src: "assets/web/mlops-ext-4.webp", caption: "Bukti tabel historis kurs beli, jual, dan kurs tengah hasil ingestion" },
      { type: "image", src: "assets/web/mlops-ext-9.webp", caption: "Versioning dataset Continual Learning menggunakan DVC dan Git tag" },
      { type: "image", src: "assets/web/mlops-ext-5.webp", caption: "Orkestrasi kontainer Docker Compose (FastAPI inference & MLflow server)" },
      { type: "image", src: "assets/web/mlops-ext-6.webp", caption: "Dokumentasi interaktif Swagger UI untuk endpoint /health dan /predict/h1" },
      { type: "image", src: "assets/web/mlops-ext-7.webp", caption: "Uji inferensi antar-kontainer JSON dengan interval kepercayaan 95%" },
      { type: "image", src: "assets/web/mlops-ext-8.webp", caption: "MLflow Model Registry melacak versi USD_IDR_Exchange_Rate_Regressor" }
    ]
  },
  {
    id: "begomovirus-kti",
    code: "SPEC-06",
    year: "2026",
    name: "Deteksi Begomovirus Cross-Crop (Grad-CAM)",
    short: "Riset Karya Tulis Ilmiah Deep Learning untuk deteksi penyakit kuning Begomovirus lintas komoditas tanaman (cabai, tomat) dengan interpretabilitas Grad-CAM.",
    category: "AI",
    stage: false,
    stack: ["Python", "PyTorch", "Grad-CAM", "Cross-Crop LOCO CV", "PlantVillage"],
    problem: "Model visi komputer pertanian sering gagal menggeneralisasi ketika diuji pada jenis tanaman yang berbeda dari dataset pelatihannya.",
    architecture: "Evaluasi Leave-One-Crop-Out (LOCO) lintas dataset PlantVillage dan dataset lapangan Mendeley disertai peta aktivasi Grad-CAM untuk memverifikasi fokus jaringan pada gejala daun kuning.",
    repo: null,
    localOrigin: "Documents/Kreatif",
    media: [
      { type: "image", src: "assets/web/begomovirus-gradcam.webp", caption: "Peta panas Grad-CAM sampel daun terinfeksi Begomovirus 1" },
      { type: "image", src: "assets/web/begomovirus-gradcam3.webp", caption: "Peta panas Grad-CAM sampel daun terinfeksi Begomovirus 2" },
      { type: "image", src: "assets/web/begomovirus-healthy.webp", caption: "Perbandingan aktivasi Grad-CAM pada sampel daun sehat" }
    ]
  },
  {
    id: "pcd-cbir-yolo",
    code: "SPEC-07",
    year: "2026",
    name: "PCD: Segmentasi, ORB & CBIR Tomat",
    short: "Eksperimen Pengolahan Citra Digital mencakup segmentasi warna, pencocokan fitur ORB, temu kembali citra berbasis konten (CBIR) tomat, dan deteksi objek YOLO.",
    category: "AI",
    stage: false,
    stack: ["Python", "OpenCV", "ORB Feature Matching", "CBIR", "YOLO"],
    problem: "Membangun alur pengolahan citra klasik hingga modern untuk ekstraksi bentuk, kemiripan warna buah tomat, dan deteksi objek otomatis.",
    architecture: "Rangkaian notebook eksperimen segmentasi citra, ekstraksi deskriptor ORB, sistem query CBIR, dan inferensi deteksi objek YOLO dengan visualisasi grid evaluasi.",
    repo: null,
    localOrigin: "Documents/pcd",
    media: [
      { type: "image", src: "assets/web/pcd-seg.webp", caption: "Grid evaluasi hasil segmentasi citra digital" },
      { type: "image", src: "assets/web/pcd-orb.webp", caption: "Visualisasi pencocokan titik kunci fitur ORB" },
      { type: "image", src: "assets/web/pcd-cbir.webp", caption: "Hasil pencarian kemiripan citra berbasis konten (CBIR Tomat)" },
      { type: "image", src: "assets/web/pcd-overview.webp", caption: "Ringkasan sampel dataset eksperimen PCD" },
      { type: "image", src: "assets/web/pcd-yolo-ext-1.webp", caption: "Grafik komparasi jumlah deteksi YOLO pada threshold 0.25 vs 0.60" },
      { type: "image", src: "assets/web/pcd-yolo-ext-2.webp", caption: "Uji deteksi YOLO citra indoor 1: perbandingan recall tinggi vs presisi tinggi" },
      { type: "image", src: "assets/web/pcd-yolo-ext-3.webp", caption: "Uji deteksi YOLO citra outdoor 2 dengan latar dedaunan dan cahaya terang" },
      { type: "image", src: "assets/web/pcd-yolo-ext-4.webp", caption: "Uji deteksi YOLO citra 3: deteksi subjek utama dan objek sekitar" },
      { type: "image", src: "assets/web/pcd-yolo-ext-5.webp", caption: "Uji deteksi YOLO citra 4: stabilitas bounding box lintas ambang kepercayaan" },
      { type: "image", src: "assets/web/pcd-yolo-ext-6.webp", caption: "Uji deteksi YOLO citra 5: multi-subjek dan objek latar belakang" }
    ]
  },
  {
    id: "ckd-ml",
    code: "SPEC-08",
    year: "2026",
    name: "Klasifikasi Penyakit Ginjal Kronis (CKD)",
    short: "Pipeline Machine Learning medis dengan seleksi fitur berulang, pencarian grid diperluas, visualisasi pohon keputusan terbaik, dan kurva ROC.",
    category: "AI",
    stage: false,
    stack: ["Python", "Scikit-Learn", "Decision Tree", "Feature Selection", "ROC-AUC"],
    problem: "Membandingkan kombinasi seleksi fitur dan hiperparameter untuk mendeteksi Chronic Kidney Disease secara akurat dan tetap dapat dijelaskan secara klinis.",
    architecture: "Eksperimen komparatif lintas nilai k fitur, evaluasi confusion matrix, pohon keputusan terbaik, dan perbandingan kurva ROC antar model.",
    repo: null,
    localOrigin: "Documents/projek bu candra",
    media: [
      { type: "image", src: "assets/web/ckd-comp.webp", caption: "Ringkasan metrik komparasi seluruh konfigurasi seleksi fitur" },
      { type: "image", src: "assets/web/ckd-tree.webp", caption: "Visualisasi struktur pohon keputusan terbaik" },
      { type: "image", src: "assets/web/ckd-cm.webp", caption: "Confusion matrices evaluasi klasifikasi klinis CKD" },
      { type: "image", src: "assets/web/ckd-fi.webp", caption: "Peringkat kepentingan fitur klinis (Feature Importance)" },
      { type: "image", src: "assets/web/ckd-roc.webp", caption: "Kurva ROC perbandingan performa antar model" }
    ]
  },
  {
    id: "jst-som-elm",
    code: "SPEC-09",
    year: "2026",
    name: "JST: Segmentasi SOM & Klasifikasi ELM",
    short: "Implementasi Jaringan Saraf Tiruan meliputi Self-Organizing Map (SOM) untuk segmentasi pelanggan mall, Extreme Learning Machine (ELM), dan neuron McCulloch-Pitts.",
    category: "AI",
    stage: false,
    stack: ["Python", "Self-Organizing Map", "Extreme Learning Machine", "NumPy", "Matplotlib"],
    problem: "Memetakan segmen perilaku pelanggan tanpa label supervisi sekaligus menguji kecepatan pelatihan jaringan Extreme Learning Machine.",
    architecture: "Parameter sweep topologi peta SOM, pemetaan U-Matrix dan component planes, serta evaluasi klaster segmen pelanggan dan klasifikasi ELM.",
    repo: null,
    localOrigin: "Documents/JST & uap jst",
    media: [
      { type: "image", src: "assets/web/jst-som.webp", caption: "Peta topologi Self-Organizing Map (SOM) terbaik" },
      { type: "image", src: "assets/web/jst-scatter.webp", caption: "Sebaran klaster segmen pelanggan hasil pemetaan SOM" },
      { type: "image", src: "assets/web/jst-curves.webp", caption: "Kurva parameter sweep kuantisasi dan kesalahan topologi" },
      { type: "image", src: "assets/web/jst-poster.webp", caption: "Poster rangkuman studi kasus SOM Mall Customers" },
      { type: "image", src: "assets/web/jst-ext-1.webp", caption: "EDA perbedaan skala fitur dan dampak normalisasi terhadap jarak Euclidean" },
      { type: "image", src: "assets/web/jst-ext-2.webp", caption: "Kurva konvergensi Quantization Error (QE) selama 200 epoch pelatihan SOM" },
      { type: "image", src: "assets/web/jst-ext-5.webp", caption: "Studi ablasi: perbandingan QE, Silhouette 3D, dan variasi data dengan/tanpa normalisasi" },
      { type: "image", src: "assets/web/jst-ext-6.webp", caption: "Profil rata-rata fitur dan distribusi gender pada enam segmen pelanggan SOM" },
      { type: "image", src: "assets/web/jst-ext-8.webp", caption: "Hasil regresi linear model ADALINE pada data latih dan ekstrapolasi uji" }
    ]
  },
  {
    id: "datavidia",
    code: "SPEC-10",
    year: "2026",
    name: "Datavidia 11.0: Shipment Logistics ML",
    short: "Pipeline klasifikasi tabular multikelas tidak seimbang pada dataset logistik ekspedisi antarpulau untuk kompetisi Arkavidia 11.0 ITB.",
    category: "AI",
    stage: false,
    stack: ["Python", "CatBoost GPU", "LightGBM", "Graph Features", "Domain Adaptation"],
    problem: "Memprediksi status penanganan paket secara akurat pada data historis logistik antarpulau dengan distribusi kelas yang sangat tidak seimbang.",
    architecture: "Eksperimen iteratif delapan versi pipeline mulai dari GBDT baseline, LightGBM, hingga CatBoost GPU dengan fitur berbasis graf dan adaptasi domain.",
    repo: null,
    localOrigin: "Documents/datavidia",
    media: [
      { type: "image", src: "assets/web/datavidia-plot.webp", caption: "Plot analisis distribusi dan fitur dari notebook Datavidia 11.0" },
      { type: "image", src: "assets/web/datavidia-plot2.webp", caption: "Visualisasi evaluasi eksperimen kedua pipeline Datavidia" },
      { type: "image", src: "assets/web/datavidia-plot3.webp", caption: "Grafik validasi fitur ketiga dari notebook kompetisi" },
      { type: "image", src: "assets/web/datavidia-plot4.webp", caption: "Plot perbandingan performa iterasi model keempat" }
    ]
  },
  {
    id: "sector",
    code: "SPEC-11",
    year: "2026",
    name: "Second Thing (IDX Supply-Chain AI)",
    short: "Pemetaan katalis berita dan kebijakan ke kebutuhan fisik rantai pasok serta emiten IDX yang omzetnya benar-benar terkait, berbasis Go dan Sectors API.",
    category: "AI",
    stage: false,
    stack: ["Go", "Sectors API", "AI Catalyst Engine", "HTML/CSS/JS"],
    problem: "Investor pemula sering melihat berita makro tanpa tahu perusahaan mana di Bursa Efek Indonesia yang benar-benar menerima dampak pendapatan lapis kedua.",
    architecture: "Backend Go memetakan katalis ke kebutuhan fisik rantai pasok, lalu menarik bukti segmen omzet, transaksi broker institusi, arus asing 14 hari bursa, dan arus kas operasi dari Sectors API.",
    repo: "https://github.com/TOBIANDA/sector",
    localOrigin: "Documents/sector",
    media: [
      { type: "image", src: "assets/web/sector-live-v1.webp", caption: "Tangkapan layar desktop antarmuka utama Second Thing IDX" },
      { type: "image", src: "assets/web/sector-live-v2.webp", caption: "Bagian tengah panel analisis katalis dan emiten terkait" },
      { type: "image", src: "assets/web/sector-live-v3.webp", caption: "Bagian bawah panel riset dan referensi sumber data" },
      { type: "phone", src: "assets/web/sector-live-v4.webp", caption: "Tampilan responsif mobile Second Thing IDX" }
    ]
  },
  {
    id: "geminizero",
    code: "SPEC-12",
    year: "2026",
    name: "GeminiZero PRO",
    short: "Studio lokal audit integritas akademik dengan Winnowing Document Fingerprinting (MOSS) dan analisis stilometrik (Shannon Entropy, Yule's K, Hapax Legomena).",
    category: "AI",
    stage: false,
    stack: ["Python", "Winnowing / MOSS", "Stylometrics", "HTML/CSS/JS"],
    problem: "Pemeriksaan plagiarisme dan deteksi pola penulisan AI sering bergantung pada layanan berbayar tertutup tanpa transparansi metrik linguistik.",
    architecture: "Aplikasi web mandiri (self-hosted) yang menggabungkan algoritma Winnowing untuk kemiripan verbatim bersama metrik teori informasi dan parafrasa stilometrik.",
    repo: null,
    localOrigin: "Documents/geminizero",
    media: [
      { type: "image", src: "assets/web/geminizero-fix-1.webp", caption: "Studio Dual-Mode GeminiZero PRO: Deteksi AI dan Humanizer" },
      { type: "image", src: "assets/web/geminizero-fix-2.webp", caption: "Panel metrik stilometrik (Shannon Entropy, Yule K, Winnowing MOSS)" }
    ]
  },
  {
    id: "dateraquest",
    code: "SPEC-13",
    year: "2026",
    name: "DateraQuest 2.0: Botanical SOTA Pipeline",
    short: "Pipeline klasifikasi daun botani 30 kelas (3.014 citra) dengan SIFT + RANSAC Homography, DualAttnGAPClassifier, Noisy Student EMA, Multi-View TTA, dan Bayesian Ensemble (Public LB 0.85004).",
    category: "AI",
    stage: false,
    stack: ["Python", "PyTorch", "SIFT + RANSAC", "DualAttnGAP", "Noisy Student EMA", "Bayesian TTA"],
    problem: "Dataset uji daun botani mengandung pola korupsi citra dan sudut tangkapan berbeda dari data latih sehingga model standar mengalami penurunan akurasi tajam.",
    architecture: "Menggabungkan pencocokan geometris SIFT+RANSAC, arsitektur DualAttnGAPClassifier, transductive self-training EMA, Multi-View TTA, serta fusi probabilitas Bayesian untuk 2.010 sampel uji.",
    repo: null,
    localOrigin: "Documents/datera submit",
    media: [
      { type: "image", src: "assets/web/dateraquest-plot.webp", caption: "Distribusi prediksi Top-15 kelas dari submissio.csv (Public LB 0.85004)" },
      { type: "image", src: "assets/web/dateraquest-plot2.webp", caption: "Distribusi prediksi kelas 16 sampai 30 pada 2.010 sampel uji" }
    ]
  },
  {
    id: "buatprd",
    code: "SPEC-14",
    year: "2026",
    name: "BuatPRD.ai",
    short: "Perencana spesifikasi perangkat lunak lokal sebelum dieksekusi oleh agen pemrograman AI (Cursor, Claude Code, Antigravity).",
    category: "AI",
    stage: false,
    stack: ["Node.js", "Express", "HTML/CSS/JS", "Agentic Planning"],
    problem: "Agen pemrograman AI mudah melenceng apabila diberi instruksi mentah tanpa dokumen kebutuhan produk yang terstruktur.",
    architecture: "Aplikasi web lokal berbasis Express.js yang memandu penyusunan PRD dan rencana eksekusi agar siap dikonsumsi oleh coding agent.",
    repo: null,
    localOrigin: "Documents/BuatPRD",
    media: [
      { type: "image", src: "assets/web/buatprd-live-v1.webp", caption: "Antarmuka desktop perencana spesifikasi BuatPRD.ai" },
      { type: "phone", src: "assets/web/buatprd-live-v4.webp", caption: "Tampilan responsif mobile BuatPRD.ai" }
    ]
  },

  /* ===================== WEB (6) ===================== */
  {
    id: "kompaskuliah",
    code: "SPEC-15",
    year: "2026",
    name: "KompasKuliah: Portal Kurikulum & Jurusan",
    short: "Platform web Next.js 16 bagi calon mahasiswa Indonesia untuk menelusuri isi kurikulum, beban praktikum, prasyarat mata kuliah, perbandingan hingga 3 program studi, dan kuis minat.",
    category: "Web",
    stage: true,
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Lucide"],
    problem: "Calon mahasiswa sering memilih jurusan hanya dari nama program studi tanpa mengetahui mata kuliah inti, beban praktikum, dan perbedaan kurikulum antar kampus.",
    architecture: "Aplikasi Next.js App Router dengan katalog kampus dan fakultas terstruktur, perbandingan berdampingan 2 hingga 3 program studi, dialog detail mata kuliah beserta prasyarat, serta modul kuis minat dan penasihat interaktif.",
    repo: null,
    localOrigin: "Documents/kompaskuliah",
    media: [
      { type: "image", src: "assets/web/kompaskuliah-home.webp", caption: "Beranda dan pencarian program studi KompasKuliah" },
      { type: "image", src: "assets/web/kompaskuliah-compare.webp", caption: "Halaman perbandingan kurikulum antar program studi" },
      { type: "image", src: "assets/web/kompaskuliah-advisor.webp", caption: "Antarmuka penasihat dan kuis minat jurusan" },
      { type: "image", src: "assets/web/kompaskuliah-course.webp", caption: "Dialog detail mata kuliah, SKS, dan prasyarat" },
      { type: "image", src: "assets/web/kompaskuliah-campus.webp", caption: "Pemilih kampus dan fakultas terstruktur" },
      { type: "phone", src: "assets/web/kompaskuliah-curriculum.webp", caption: "Tampilan mobile daftar lengkap mata kuliah per semester" }
    ]
  },
  {
    id: "geazy",
    code: "SPEC-16",
    year: "2026",
    name: "Geazy: Asisten Gizi 1000 HPK",
    short: "Platform pencegahan stunting MPASI usia 6 hingga 24 bulan dengan perhitungan antropometri deterministik Kemenkes/WHO dan parser catatan makan Groq.",
    category: "Web",
    stage: true,
    stack: ["Go", "Next.js", "React", "TanStack Query", "GSAP", "Groq API", "Docker"],
    problem: "Penggunaan LLM langsung untuk menghitung angka gizi anak berisiko halusinasi matematis yang berbahaya bagi pemantauan stunting pada masa 1000 Hari Pertama Kehidupan.",
    architecture: "Memisahkan peran AI dan matematika secara ketat: Groq hanya menerjemahkan catatan makan bahasa alami orang tua ke entitas bahan, sedangkan seluruh angka gizi dan Z-score dihitung deterministik oleh RESTful API Go.",
    repo: "https://github.com/Geazyz/geazy-backend",
    localOrigin: "Documents/geazy",
    media: [
      { type: "image", src: "assets/web/geazy-live-v1.webp", caption: "Beranda Next.js Geazy 1000 HPK termuat penuh pasca-animasi" },
      { type: "image", src: "assets/web/geazy-live-v2.webp", caption: "Seksi fitur pemantauan gizi dan pengenalan Geazy" },
      { type: "image", src: "assets/web/geazy-live-v3.webp", caption: "Seksi alur kerja dan ajakan pemantauan harian" },
      { type: "phone", src: "assets/web/geazy-live-v4.webp", caption: "Tampilan responsif mobile Geazy 1000 HPK" },
      { type: "image", src: "assets/web/geazy-live-home.webp", caption: "Hero Tumbuh Sehat Dimulai dari Suapan Pertama pada beranda Geazy" },
      { type: "image", src: "assets/web/geazy-meet.webp", caption: "Dasbor Halo Bunda: pemantauan grafik pertumbuhan dan asupan MPASI harian" },
      { type: "phone", src: "assets/web/geazy-live-mobile.webp", caption: "Tampilan vertikal responsif beranda Geazy di perangkat ponsel" },
      { type: "image", src: "assets/web/geazy-hero.webp", caption: "Ilustrasi karakter ibu dan anak untuk panduan gizi 1000 HPK" }
    ]
  },
  {
    id: "pmk-daniel",
    code: "SPEC-17",
    year: "2026",
    name: "Ekosistem Aplikasi PMK Daniel",
    short: "Platform web multi-aplikasi: portal utama, aplikasi voting real-time, sistem check-in QR Natal, dan editor kode Kejar berbasis Monaco.",
    category: "Web",
    stage: false,
    stack: ["Next.js", "Hono", "Cloudflare Workers", "Supabase", "Monaco Editor", "GSAP"],
    problem: "Kebutuhan operasional komunitas mencakup beberapa kegiatan sekaligus, mulai dari pendaftaran acara QR hingga pemungutan suara dan latihan pemrograman.",
    architecture: "Arsitektur monorepo aplikasi Next.js terpisah (portal utama, voting-app, natal QR, dan kejar editor) yang dilayani oleh backend Hono di Cloudflare Workers dan basis data Supabase.",
    repo: "https://github.com/PMK-Daniel/pmkdaniel",
    localOrigin: "Documents/web pmk & daniel-apps-publish",
    media: [
      { type: "image", src: "assets/web/pmk-main-v1.webp", caption: "Portal utama PMK Daniel (termuat penuh pasca-intro GSAP)" },
      { type: "image", src: "assets/web/pmk-main-v2.webp", caption: "Seksi kegiatan Persekutuan Doa dan Camp Daniel" },
      { type: "image", src: "assets/web/pmk-main-v3.webp", caption: "Seksi lanjutan informasi dan footer portal PMK Daniel" },
      { type: "image", src: "assets/web/pmk-vote-v1.webp", caption: "Aplikasi Voting real-time terpisah (voting-app)" },
      { type: "image", src: "assets/web/pmk-natal-v1.webp", caption: "Aplikasi Check-in QR Natal PMK Daniel" },
      { type: "image", src: "assets/web/pmkdaniel-live-voting.webp", caption: "Halaman Pemilihan Calon Ketua PMK Daniel 2026 dengan autentikasi peserta" },
      { type: "image", src: "assets/web/pmkdaniel-live-natal.webp", caption: "Landing page acara Merry Christmas PMK Daniel dengan hitung mundur" },
      { type: "image", src: "assets/web/pmkdaniel-banner.webp", caption: "Dokumentasi foto bersama pengurus dan komunitas PMK Daniel FILKOM UB" }
    ]
  },
  {
    id: "kembangarum",
    code: "SPEC-18",
    year: "2026",
    name: "Portal Profil Desa Kembangarum",
    short: "Situs web informasi publik dan agregasi berita untuk Desa Kembangarum, Kecamatan Sutojayan, Blitar.",
    category: "Web",
    stage: false,
    stack: ["Next.js", "React", "Supabase", "Framer Motion", "RSS Parser"],
    problem: "Menyediakan kanal informasi desa yang cepat diakses warga serta mudah diperbarui oleh perangkat desa.",
    architecture: "Aplikasi Next.js dengan autentikasi dan penyimpanan Supabase SSR, animasi Framer Motion, pemetaan fasilitas publik, serta pembaca umpan RSS terintegrasi.",
    repo: "https://github.com/kembangarum-sutojayan/profile-desa-kembangarum",
    localOrigin: "Documents/kembangarum deploy",
    media: [
      { type: "image", src: "assets/web/kembangarum-live-v1.webp", caption: "Beranda utama Eksplorasi Kelurahan Kembangarum" },
      { type: "image", src: "assets/web/kembangarum-live-v2.webp", caption: "Seksi potensi wilayah dan informasi fasilitas desa" },
      { type: "image", src: "assets/web/kembangarum-live-v3.webp", caption: "Seksi profil UMKM dan struktur pemerintahan desa" },
      { type: "phone", src: "assets/web/kembangarum-live-v4.webp", caption: "Tampilan responsif mobile Portal Desa Kembangarum" }
    ]
  },
  {
    id: "chord-stage",
    code: "SPEC-19",
    year: "2026",
    name: "Chord Stage Navigator",
    short: "Aplikasi web mobile-first bagi musisi panggung untuk menavigasi 24 lagu dasar nada C tanpa harus scroll manual saat memegang instrumen.",
    category: "Web",
    stage: false,
    stack: ["HTML5", "CSS3", "JavaScript", "Python"],
    problem: "Teks akor yang terlalu kecil di layar ponsel dan keharusan menggulir layar saat kedua tangan sedang memainkan instrumen musik.",
    architecture: "Antarmuka panggung kontras tinggi mobile-first dengan navigasi cepat antar bagian lagu dan peluncur lokal sekali klik.",
    repo: null,
    localOrigin: "Documents/web chord",
    media: [
      { type: "phone", src: "assets/web/chord-live-v4.webp", caption: "Tampilan panggung mobile-first Chord Stage Navigator" },
      { type: "image", src: "assets/web/chord-live-v1.webp", caption: "Tampilan desktop bagian atas daftar lagu dan kontrol" },
      { type: "image", src: "assets/web/chord-live-v2.webp", caption: "Tampilan tengah daftar 24 lagu dasar nada C" },
      { type: "image", src: "assets/web/chord-live-v3.webp", caption: "Tampilan bawah navigasi akor panggung" },
      { type: "image", src: "assets/web/chord-ext-1.webp", caption: "Modal pemilihan cepat 24 lagu dasar nada C dengan filter bahasa" },
      { type: "image", src: "assets/web/chord-ext-4.webp", caption: "Daftar lagu Bahasa Indonesia siap tampil pada modal navigasi" },
      { type: "phone", src: "assets/web/chord-mob-1.webp", caption: "Mode ponsel: catatan panggung, tempo BPM, dan tombol lompat bagian lagu" },
      { type: "phone", src: "assets/web/chord-mob-2.webp", caption: "Mode ponsel: tampilan lirik dan akor kontras tinggi bagian Verse 1" },
      { type: "phone", src: "assets/web/chord-mob-3.webp", caption: "Mode ponsel: transisi Chorus dengan warna blok akor yang mudah dibaca di panggung" }
    ]
  },
  {
    id: "siklus",
    code: "SPEC-20",
    year: "2026",
    name: "Siklus: Platform Tukar & Pinjam Buku Real-Time",
    short: "Aplikasi web perpustakaan komunitas berbasis Laravel, MySQL, dan Socket.IO untuk katalog buku populer, permintaan peminjaman, profil pembaca, dan pesan real-time.",
    category: "Web",
    stage: false,
    stack: ["Laravel", "PHP", "MySQL", "Vite", "Express", "Socket.IO"],
    problem: "Sirkulasi peminjaman buku antar pembaca sering terhambat karena tidak ada katalog terpusat, status ketersediaan yang jelas, dan komunikasi langsung antara peminjam dan pemilik buku.",
    architecture: "Backend Laravel dan basis data MySQL mengelola autentikasi, katalog buku populer dan rekomendasi, profil koleksi, serta sistem permintaan peminjaman yang dipadukan dengan server Express/Socket.IO untuk pesan real-time.",
    repo: "https://github.com/TOBIANDA/siklus-",
    localOrigin: "Documents/siklus",
    media: [
      { type: "image", src: "assets/web/siklus-live-1.webp", caption: "Beranda Siklus: Sorotan Bumi Manusia, rak Buku Populer, dan rekomendasi personal" },
      { type: "image", src: "assets/web/siklus-live-4.webp", caption: "Halaman Profil: Status Verified, statistik buku, koleksi terkurasi, dan lencana" },
      { type: "image", src: "assets/web/siklus-live-3.webp", caption: "Kotak Masuk Pesan: Daftar permintaan peminjaman buku aktif antar anggota" },
      { type: "image", src: "assets/web/siklus-live-login.webp", caption: "Halaman autentikasi Log In aplikasi web Siklus" }
    ]
  },

  /* ===================== GAME (5) ===================== */
  {
    id: "capibara",
    code: "SPEC-21",
    year: "2026",
    name: "Angry Capibara & Lab OpenGL/GLM",
    short: "Gim aksi fisika 2.5D/3D di Godot 4 dengan 7 karakter kapibara berjurus unik, 3 sudut kamera dinamis (2.5D, Serong, 3D), serta praktikum grafika C++/OpenGL/GLM.",
    category: "Game",
    stage: true,
    gameMeta: {
      genre: "Physics Action · 2.5D / 3D",
      engine: "Godot 4.7",
      platform: "Windows Desktop",
      controls: "Mouse Drag · Spasi (Zen Bump) · 1/2/3 Kamera"
    },
    stack: ["Godot 4", "GDScript", "C++", "OpenGL", "GLM", "FreeGLUT"],
    problem: "Membangun permainan berbasis lintasan fisika dengan pergantian perspektif kamera mulus serta memahami dasar rendering tekstur OpenGL.",
    architecture: "Proyek Godot 4 multi-dunia (level_runner, mode_tester sandbox 7 kapibara, world select, hero gallery) dilengkapi proyek C++/OpenGL berbasis FreeGLUT dan GLM.",
    repo: "https://github.com/TOBIANDA/angry-capibara",
    localOrigin: "Documents/kompgraf",
    media: [
      { type: "image", src: "assets/games/capibara-play-sandbox.webp", caption: "In-Game Gameplay: Mode Sandbox 3D Serong dengan 7 pion Kapibara dan struktur bambu" },
      { type: "image", src: "assets/games/capibara-play-action.webp", caption: "In-Game Gameplay: W1 1-1 Gerbang Lembah Bambu dengan busur lintasan dan jurus Zen Bump" },
      { type: "image", src: "assets/web/capibara-in-2.webp", caption: "In-Game Gameplay: Perspektif 2.5D stage Gerbang Lembah Bambu melawan buaya" },
      { type: "image", src: "assets/web/capibara-in-5.webp", caption: "Galeri 7 karakter Kapibara beserta massa dan jurus khususnya" },
      { type: "image", src: "assets/web/capibara-in-1.webp", caption: "Layar Menu Utama Angry Capibara dengan tombol Main dan Peta Dunia" },
      { type: "image", src: "assets/web/capibara-in-3.webp", caption: "Peta World 1: Lembah Onsen Bambu (10 stage + stage bos)" },
      { type: "image", src: "assets/web/capibara-in-4.webp", caption: "Peta World 2: Kebun Yuzu & Wasabi Turret dengan progres bintang" },
      { type: "image", src: "assets/web/capibara-live-2.webp", caption: "In-Game HUD: Skor langsung, penghitung pion tersisa, dan lintasan tembak" },
      { type: "image", src: "assets/web/capibara-bg.webp", caption: "Key Art dunia Angry Capibara dan kelompok musuh buaya" },
      { type: "image", src: "assets/web/capibara-logo.webp", caption: "Identitas logo resmi gim Angry Capibara" }
    ]
  },
  {
    id: "project-echoes",
    code: "SPEC-23",
    year: "2026",
    name: "Project: Echoes (Gamevidia)",
    short: "Gim ritme tawar-menawar pasca-apokaliptik di Godot 4 dengan mekanik vocal beat-track A/S/D/F, deal bar dinamis, dan pertarungan negosiasi melawan Tribal Leader.",
    category: "Game",
    stage: false,
    gameMeta: {
      genre: "Rhythm Barter · Post-Apocalyptic",
      engine: "Godot 4.7",
      platform: "Windows Desktop",
      controls: "Tombol A / S / D / F (Beat Track)"
    },
    stack: ["Godot 4", "GDScript", "Remotion", "React", "Zod"],
    problem: "Merancang mekanik negosiasi tanpa bahasa verbal pasca-bencana sekaligus menyelaraskan produksi trailer promosi secara terprogram.",
    architecture: "Repositori gim Godot 4 dengan jam ritme, reseptor vokal A/S/D/F, bar tawar-menawar dinamis, serta pipeline trailer video terprogram berbasis Remotion.",
    repo: "https://github.com/TOBIANDA/project-echoes",
    localOrigin: "Documents/gamevidia",
    media: [
      { type: "image", src: "assets/games/echoes-gameplay-2.webp", caption: "In-Game Boss Gameplay: Duel ritme 4-tombol A/S/D/F melawan Tribal Leader untuk The First Voice" },
      { type: "image", src: "assets/games/echoes-gameplay-1.webp", caption: "In-Game Gameplay: Sesi barter aktif Elder Trader dengan Deal Bar dan Beat Track" },
      { type: "image", src: "assets/web/echoes-play-1.webp", caption: "In-Game Negotiation: Pemilihan tawaran Easy Haggle atau Bold Haggle" },
      { type: "image", src: "assets/web/echoes-play-2.webp", caption: "In-Game Trade Offer: Daftar barang barter dan indikator keberhasilan negosiasi" },
      { type: "image", src: "assets/web/echoes-live-1.webp", caption: "Layar Menu Utama Projek Ekhos dengan tombol Play, Settings, dan Quit" },
      { type: "image", src: "assets/web/echoes-ig-1.webp", caption: "In-Game Opening: Transisi narasi pembuka dunia pasca-bencana" },
      { type: "image", src: "assets/web/echoes-ig-2.webp", caption: "In-Game Lore: Kutipan sejarah perang nuklir era YEAR-3XXX" },
      { type: "image", src: "assets/web/echoes-ig-3.webp", caption: "In-Game Cutscene: Narasi hilangnya bahasa verbal umat manusia" },
      { type: "image", src: "assets/web/echoes-scene.webp", caption: "Ilustrasi latar reruntuhan kota gurun siang hari" },
      { type: "image", src: "assets/web/echoes-scene2.webp", caption: "Ilustrasi latar reruntuhan kota senja pasca-apokaliptik" }
    ]
  },
  {
    id: "overload",
    code: "SPEC-25",
    year: "2026",
    name: "OVERLOAD",
    short: "Gim puzzle-aksi sirkuit listrik di Godot 4 dengan batas beban elektron mengorbit, spotlight gelap dinamis, emitter tembak, dan unit testing skrip otomatis.",
    category: "Game",
    stage: false,
    gameMeta: {
      genre: "Circuit Puzzle · Action",
      engine: "Godot 4.7",
      platform: "Windows Desktop",
      controls: "WASD / Panah · Klik Tembak Elektron"
    },
    stack: ["Godot 4", "GDScript", "Automated Tests"],
    problem: "Menjaga kestabilan mekanik kelistrikan, batas orbit elektron, dan desain level saat iterasi fitur berlangsung cepat.",
    architecture: "Struktur proyek Godot modular berbasis circuit_lab.gd dengan progresi 5 level, spotlight visibilitas berbasis muatan, HUD timer, serta suite pengujian skrip terpisah.",
    repo: "https://github.com/TOBIANDA/OVERLOAD",
    localOrigin: "Documents/OVERLOAD-Git",
    media: [
      { type: "image", src: "assets/games/overload-play-lv5.webp", caption: "In-Game Gameplay: Level 5 Final Circuit dengan emitter SHOOT dan elektron mengorbit" },
      { type: "image", src: "assets/games/overload-play-lv2.webp", caption: "In-Game Gameplay: Level 2 More is Worse dengan 3 elektron aktif dan batas beban 2e" },
      { type: "image", src: "assets/web/overload-ig-2.webp", caption: "In-Game Gameplay: Level 4 Forced Compression dengan spotlight sirkuit dan HUD timer" },
      { type: "image", src: "assets/games/overload-play-lv1.webp", caption: "In-Game Gameplay: Level 1 Ignition pengenalan lintasan kabel dan indikator panas" },
      { type: "image", src: "assets/web/overload-live-1.webp", caption: "Layar Menu Utama OVERLOAD (New Game, Level Select, Endless Mode, Options)" },
      { type: "image", src: "assets/web/overload-ig-1.webp", caption: "In-Game Level 4: Detik awal pola orbit elektron melingkar di arena gelap" },
      { type: "image", src: "assets/web/overload-ig-3.webp", caption: "In-Game Level 4: Navigasi celah sempit antar muatan elektron aktif" },
      { type: "image", src: "assets/web/overload-ig-4.webp", caption: "In-Game Level 4: Fase kompresi muatan sebelum mencapai node tujuan" },
      { type: "image", src: "assets/web/overload-art.webp", caption: "Desain peta arena sirkuit laboratorium OVERLOAD dengan jalur kabel bercabang" },
      { type: "image", src: "assets/web/overload-chassis.webp", caption: "Tata letak arena chassis dasar sebelum aktivasi efek spotlight gelap" }
    ]
  },
  {
    id: "pokemanan",
    code: "SPEC-24",
    year: "2025",
    name: "Pokemanan (Retro 2D Battle RPG)",
    short: "Gim pertarungan monster 2D bergaya retro di Java Swing lengkap dengan arena duel turn-based, peta eksplorasi overworld, sistem elemen, 5 save slot, dan OST orisinal.",
    category: "Game",
    stage: false,
    gameMeta: {
      genre: "Turn-Based RPG · Retro 2D",
      engine: "Java Swing / 2D",
      platform: "Desktop JVM",
      controls: "WASD Eksplorasi · Klik Fight / Skill"
    },
    stack: ["Java", "Java Swing / 2D", "OOP Battle Engine", "Save System", "Original OST"],
    problem: "Merancang arsitektur gim turn-based RPG berorientasi objek secara murni di Java lengkap dengan peta 2D, arena pertarungan, AI lawan, dan persistensi data.",
    architecture: "Memisahkan GamePanel overworld, Choose starter screen, arena pertarungan HPG dengan bar HP dan energi elemen, serta layar Victory/Defeat dengan soundtrack buatan sendiri.",
    repo: null,
    localOrigin: "IdeaProjects/proyekpemlan & Downloads/game pokemon",
    media: [
      { type: "image", src: "assets/games/pokemanan-battle-1.webp", caption: "In-Game Battle Gameplay: Duel turn-based Arcanine vs Blastoise dengan bar HP, energi, dan tombol Fight" },
      { type: "image", src: "assets/web/pokemanan-in-overworld.webp", caption: "In-Game Overworld Gameplay: Eksplorasi peta 2D Pokemanan dengan NPC lawan" },
      { type: "image", src: "assets/web/pokemanan-in-choose.webp", caption: "In-Game Roster: Layar pemilihan monster starter sebelum memasuki arena" },
      { type: "image", src: "assets/web/pokemanan-in-victory.webp", caption: "In-Game Result: Layar kemenangan pasca-pertarungan (VictoryScreen)" },
      { type: "image", src: "assets/web/pokemanan-live-1.webp", caption: "Layar Menu Utama Pokemanan (New, Load, About, Quit) di Java Swing" },
      { type: "image", src: "assets/web/pokemanan-in-defeat.webp", caption: "In-Game Result: Layar kekalahan (DefeatScreen) dengan opsi Continue" },
      { type: "image", src: "assets/web/pokemanan-stage.webp", caption: "Layar transisi Character Select sebelum memilih monster tempur" }
    ]
  },
  {
    id: "benedict",
    code: "SPEC-22",
    year: "2026",
    name: "Kasus Terakhir Benedict (GAMIT)",
    short: "Gim naratif investigasi misteri supranatural di Godot 4 tentang kota berkabut yang jamnya membeku pada pukul 16:04.",
    category: "Game",
    stage: false,
    gameMeta: {
      genre: "Mystery Investigation · Top-Down",
      engine: "Godot 4.7",
      platform: "Windows Desktop",
      controls: "WASD Gerak · E Interaksi Petunjuk"
    },
    stack: ["Godot 4", "GDScript", "Narrative State Graph"],
    problem: "Merancang atmosfer investigasi detektif yang tegang dengan percabangan dialog, petunjuk visual, dan transisi lokasi rumah korban serta rumah sakit.",
    architecture: "Dibangun di Godot 4 dengan graf status investigasi bercabang, sistem misi HUD aktif, eksplorasi 2D top-down, dan papan bukti detektif.",
    repo: "https://github.com/TOBIANDA/GAMIT",
    localOrigin: "Documents/game ipb",
    media: [
      { type: "image", src: "assets/web/benedict-ig-1.webp", caption: "In-Game Gameplay: Detektif Benedict menyusuri jalanan kota berkabut (Godot 4)" },
      { type: "image", src: "assets/web/benedict-ig-2.webp", caption: "In-Game Gameplay: Penyelidikan lorong rumah sakit dengan misi HUD aktif" },
      { type: "image", src: "assets/web/benedict-ig-3.webp", caption: "In-Game Gameplay: Pemeriksaan ruang perawatan rumah sakit untuk mencari petunjuk" },
      { type: "image", src: "assets/web/benedict-ig-4.webp", caption: "In-Game Gameplay: Eksplorasi lanjutan koridor rumah sakit dengan misi aktif" },
      { type: "image", src: "assets/web/benedict-live-1.webp", caption: "Papan investigasi detektif dengan benang merah dan petunjuk kasus" },
      { type: "image", src: "assets/web/benedict-in-1.webp", caption: "Layar Menu Utama Benedict Case (Play, Options, Credits, Quit)" },
      { type: "image", src: "assets/web/benedict-in-4.webp", caption: "Suasana meja kerja detektif dan arsip bukti sebelum memulai investigasi" }
    ]
  },

  /* ===================== OTOMASI (3) ===================== */
  {
    id: "jarnik-wifi",
    code: "SPEC-26",
    year: "2026",
    name: "Pemetaan Sinyal Wi-Fi 5 GHz FILKOM",
    short: "Site survey Wi-Fi 5 GHz Lantai 4 Gedung F FILKOM UB dengan digitalisasi denah kartesius, model redaman dinding (WAF), dan heatmap Ekahau-style.",
    category: "Otomasi",
    stage: false,
    stack: ["Python", "Wall Attenuation Factor", "Heatmap Visualization", "Site Survey"],
    problem: "Mengidentifikasi titik lemah cakupan sinyal nirkabel 5 GHz di lantai gedung perkuliahan bertembok tebal secara terukur.",
    architecture: "Berperan sebagai Juru Denah: mendigitalisasi denah kartesius berskala, memodelkan propagasi gelombang mikro berbasis Wall Attenuation Factor (WAF), dan menghasilkan peta heatmap Ekahau-style.",
    repo: "https://github.com/3k0sakti/wifi-scan",
    localOrigin: "Documents/Jarnik",
    media: [
      { type: "image", src: "assets/web/jarnik-heatmap.webp", caption: "Peta heatmap kualitas sinyal Wi-Fi 5 GHz Lantai 4 Gedung F FILKOM UB" },
      { type: "image", src: "assets/web/jarnik-status.webp", caption: "Peta status jangkauan dan zona redaman sinyal Lantai 4" },
      { type: "image", src: "assets/web/jarnik-spec.webp", caption: "Analisis spektrogram kanal sinyal nirkabel" },
      { type: "image", src: "assets/web/jarnik-ext-1.webp", caption: "Analisis autokorelasi Cyclic Prefix dan metrik simbol OFDM sinyal 1" },
      { type: "image", src: "assets/web/jarnik-ext-2.webp", caption: "Deteksi Primary Synchronization Signal (PSS) PCI 278 kanal LTE 20 MHz" },
      { type: "image", src: "assets/web/jarnik-ext-3.webp", caption: "Selubung daya domain waktu TDD: identifikasi slot uplink, downlink, dan guard" },
      { type: "image", src: "assets/web/jarnik-ext-4.webp", caption: "Spektrogram 12 ms pada frekuensi tengah 2329.8 MHz (resolusi 78 kHz)" },
      { type: "image", src: "assets/web/jarnik-ext-5.webp", caption: "Spektrum rata-rata blok rata OFDM selebar 18.20 MHz (100 RB)" },
      { type: "image", src: "assets/web/jarnik-ext-6.webp", caption: "Verifikasi autokorelasi Cyclic Prefix pada rekaman sinyal misteri 2" },
      { type: "image", src: "assets/web/jarnik-ext-7.webp", caption: "Spektrogram 12 ms pada frekuensi 2050 MHz untuk identifikasi kanal" },
      { type: "image", src: "assets/web/jarnik-ext-8.webp", caption: "Korelasi PSS lintas 2 PCI (PCI 54 dan PCI 202) pada sinyal 3" },
      { type: "image", src: "assets/web/jarnik-ext-9.webp", caption: "Identifikasi sinyal carrier GSM 200 kHz, pola FCCH BCCH, dan frame TDMA" }
    ]
  },
  {
    id: "clipper-ai",
    code: "SPEC-27",
    year: "2026",
    name: "Clipper AI (Local Shorts Generator)",
    short: "Studio web lokal pemotong video panjang menjadi klip vertikal 9:16 otomatis dengan pelacakan wajah, takarir karaoke, dan generator AI Story & Gameplay.",
    category: "Otomasi",
    stage: false,
    stack: ["Python", "yt-dlp", "Face Tracking 9:16", "Whisper STT", "Web UI"],
    problem: "Layanan pemotong video otomatis berbasis cloud membatasi durasi gratis, memberi watermark, dan membutuhkan unggah berkas video berukuran besar.",
    architecture: "Pipeline Python lokal dengan input tautan YouTube melalui yt-dlp maupun berkas lokal, pelacakan wajah vertikal 9:16, takarir karaoke animasi, serta modul AI Story & Gameplay Shorts.",
    repo: null,
    localOrigin: "Documents/clipper",
    media: [
      { type: "image", src: "assets/web/clipper-styled-1.webp", caption: "Studio Video Clipper: Input tautan YouTube/lokal, Auto-Reframe 9:16, dan gaya takarir karaoke" },
      { type: "image", src: "assets/web/clipper-styled-3.webp", caption: "Modul AI Story & Gameplay: Generator naskah horor/fakta dengan suara AI dan latar gameplay" },
      { type: "image", src: "assets/web/clipper-styled-2.webp", caption: "Preset AI Clipping Prompt dan tombol Generate Viral Clips pada antarmuka lokal" }
    ]
  },
  {
    id: "otomasi-ig",
    code: "SPEC-28",
    year: "2026",
    name: "Otomasi Instagram Story Ulang Tahun",
    short: "Batch generator grafis Python dan notifikasi ponsel untuk memproduksi ucapan ulang tahun bulanan otomatis tanpa desain manual di Canva.",
    category: "Otomasi",
    stage: false,
    stack: ["Python", "Pillow", "Batch Automation", "Web UI"],
    problem: "Pembuatan ucapan ulang tahun anggota organisasi secara manual di Canva setiap minggu memakan waktu dan rentan terlewat.",
    architecture: "Skrip Python yang memotong foto dengan sudut membulat secara otomatis, menempatkannya ke templat bulanan, mencetak nama pada kotak teks, dan mengirim notifikasi ke ponsel.",
    repo: null,
    localOrigin: "Documents/otomasi",
    media: [
      { type: "image", src: "assets/web/otomasi-clean-2.webp", caption: "Studio Pratinjau: Editor Story langsung dengan render 9:16 real-time" },
      { type: "image", src: "assets/web/otomasi-clean-1.webp", caption: "Jadwal & Dashboard: Daftar ulang tahun otomatis dan batch generator .ZIP" },
      { type: "phone", src: "assets/web/otomasi-story.webp", caption: "Hasil akhir render otomatis Instagram Story resolusi 2160x3840" },
      { type: "phone", src: "assets/web/otomasi-ext-1.webp", caption: "Output batch templat ungu gelap: pemotongan foto bulat dan tipografi ayat otomatis" },
      { type: "phone", src: "assets/web/otomasi-ext-2.webp", caption: "Output batch templat biru cerah: kartu ucapan otomatis anggota pertama" },
      { type: "phone", src: "assets/web/otomasi-ext-3.webp", caption: "Output batch templat biru cerah: penyesuaian panjang nama dan tata letak otomatis" },
      { type: "phone", src: "assets/web/otomasi-ext-4.webp", caption: "Output batch templat biru cerah: render multi-baris untuk nama panjang" }
    ]
  }
];
