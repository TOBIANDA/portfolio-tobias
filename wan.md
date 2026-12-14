# WAN.md — Standar UI/UX Web, Deteksi AI Slop, dan Audit Bukti Visual

Dokumen ini menjadi aturan kerja wajib (*living design constitution*) untuk seluruh perancangan, audit visual, dan implementasi antarmuka web pada proyek ini.

---

## Bagian 1: 24 Prinsip & Tips UI/UX Web Berkelas Dunia

1. **Tunjukkan Karya Nyata Sebelum Menjelaskan (*Show, Don't Tell*):** Viewport pertama harus langsung menampilkan artefak atau fungsionalitas inti produk, bukan paragraf perkenalan generik atau ilustrasi kosong.
2. **Satu Fokus Utama per Viewport (*Single Focal Point*):** Setiap layar hanya boleh memiliki satu elemen dominan yang menarik mata pertama kali; dua elemen yang sama-sama berteriak saling meniadakan.
3. **Hierarki Melalui Skala, Berat, dan Ruang — Bukan Kotak:** Jangan membungkus setiap kelompok informasi di dalam kartu berbingkai. Gunakan jarak (*proximity*), ukuran huruf, dan garis tipis struktural agar halaman terasa lapang.
4. **Hukum Kedekatan (*Law of Proximity*):** Jarak antar elemen dalam satu kelompok harus jauh lebih sempit daripada jarak antarkelompok (minimal rasio 1 : 2,5), dan ruang di atas judul harus lebih besar daripada ruang di bawah judul.
5. **Panjang Baris Baca Optimal (*Measure* 55–70ch):** Paragraf yang terlalu lebar melelahkan mata; batasi lebar teks tubuh pada 55 hingga 70 karakter per baris.
6. **Rasio Kontras Fungsional (WCAG AA/AAA):** Teks tubuh minimal rasio kontras 4.5:1 dan teks besar minimal 3:1. Di atas permukaan berwarna, gunakan variasi warna (*tinted foreground*) alih-alih abu-abu mati.
7. **Konsistensi Aspek Rasio & Framing Media (*Visual Matte Discipline*):** Jangan memaksa tangkapan layar potret ponsel masuk ke ruang lanskap kosong berbingkai abu-abu muram. Berikan bingkai yang proporsional dengan orientasi asli perangkat (mis. strip multi-layar potret berdampingan untuk aplikasi mobile, bingkai penuh tanpa ruang mati berlebih untuk desktop/gim).
8. **Bukti Inti, Bukan Sekadar Beranda (*Core-State First*):** Pada portofolio produk, gambar pertama harus menampilkan fitur inti yang membedakan produk tersebut (misalnya *gameplay* aktif, editor utama, hasil analisis/inferensi), bukan layar *splash*, *login*, atau *landing page* kosong.
9. **Komposisi Asimetris Berirama (*Editorial Rhythm*):** Variasikan kepadatan dan proporsi antar seksi (penuh, split editorial, daftar padat, galeri lebar) agar ritme gulir terasa hidup dan tidak monoton seperti templat tabel.
10. **Pengungkapan Bertahap (*Progressive Disclosure*):** Tampilkan informasi ringkas yang paling penting di permukaan (nama, konteks inti, visual utama), lalu sediakan laci detail (*drawer*) atau halaman studi kasus untuk arsitektur mendalam agar antarmuka tetap bersih.
11. **Angka Tabular untuk Semua Data Terukur (`tabular-nums`):** Tahun, penghitung slide, jumlah proyek, dan metrik harus memakai `font-variant-numeric: tabular-nums` agar tidak bergeser saat angka berubah.
12. **Umpan Balik Instan di Bawah 100ms (*Perceived Responsiveness*):** Setiap interaksi (pindah kategori, ganti gambar, salin teks, buka palet pencarian) harus memberi respons visual instan tanpa jeda canggung.
13. **Gerak Bermakna, Bukan Dekorasi (*Purposeful Motion*):** Gunakan kurva *exponential ease-out* (`cubic-bezier(0.16, 1, 0.3, 1)`) hanya pada transisi keadaan yang membantu orientasi spasial (buka drawer, pindah fokus), dan selalu hormati `prefers-reduced-motion`.
14. **Aksesibilitas Keyboard Kelas Satu (*Keyboard-First UX*):** Seluruh navigasi utama, galeri, modal, dan pencarian cepat (`Ctrl+K` / `/`, `Arrow`, `Escape`) harus dapat dioperasikan tanpa mouse dengan indikator `:focus-visible` yang jelas dan pemulihan fokus saat modal ditutup.
15. **Target Sentuh Ergonomis Minimal 40–44px di Mobile:** Tombol navigasi, panah galeri, dan tab filter pada layar sentuh tidak boleh sempit atau berdempetan agar tidak salah tekan.
16. **Permukaan Browser Bagian dari Desain:** `::selection`, `caret-color`, scrollbar, `text-underline-offset`, dan warna *focus ring* harus diselaraskan dengan palet sistem desain, bukan dibiarkan default browser.
17. **Warna Berkomitmen pada Bidang, Bukan Percikan Aksen:** Pilih 1 warna karakter utama yang benar-benar memikul peran struktural, 1 latar netral berkarakter, 1 warna tinta gelap, dan maksimal 1 aksen sinyal untuk status aktif/fokus.
18. **Tipografi Berkarakter dengan Maksimal 2–3 Suara:** Pasangkan 1 font display berkarakter, 1 font tubuh yang sangat mudah dibaca, dan 1 font monospace khusus data/kode/metadata — jangan mencampur banyak gaya sekaligus.
19. **Tautan yang Dapat Dibagikan (*Deep-Linkable State*):** Filter kategori aktif dan detail proyek yang terbuka sebaiknya tercermin pada URL hash agar mudah dibagikan ke perekrut atau kolaborator.
20. **Keadaan Kosong & Galat yang Membantu (*Graceful Empty States*):** Saat pencarian tidak menemukan hasil, jelaskan dengan lugas dan sediakan satu tombol pemulihan instan (*reset*).
21. **Bahasa Produk yang Manusiawi dan Spesifik:** Tulis label tombol berdasarkan aksi nyata ("Buka studi kasus", "Salin surel") dan deskripsi berdasarkan masalah serta keputusan teknis nyata, bukan jargon pemasaran kosong.
22. **Optimasi Performa Visual (*Fast First Paint*):** Kompresi seluruh visual ke WebP terukur, terapkan `loading="lazy"` + `decoding="async"` untuk media di bawah lipatan, dan hindari aset beresolusi raksasa yang memblokir muat halaman.
23. **Keseimbangan Ruang Kosong (*Active Whitespace*):** Ruang kosong bukan sisa halaman, melainkan alat pemisah hierarki agar mata dapat beristirahat di antara proyek-proyek padat visual.
24. **Desain Mobile Bukan Sekadar Desktop yang Diciutkan:** Atur ulang prioritas informasi di viewport 390px: tab kategori satu baris geser (*horizontal swipe*), gambar tidak terpotong, dan tombol aksi sejajar nyaman di jangkauan ibu jari.

---

## Bagian 2: 24 Ciri-Ciri Web AI Slop yang Wajib Dihindari

1. **Eyebrow / Kicker Klise di Atas Setiap Judul:** Label kecil huruf kapital renggang seperti `01 / SELECTED WORKS`, `FEATURED PROJECTS`, atau `ABOUT ME` di atas setiap heading.
2. **Grid Kartu Seragam Berisi Ikon + Judul + 2 Baris Teks:** Struktur 3-kolom atau 2-kolom kartu kotak identik yang mengulang templat SaaS generik tanpa ritme editorial.
3. **Banjir Border Kotak Berlapis (*Box-in-Box-in-Box*):** Kartu berbingkai berisi kotak media berbingkai, berisi gambar berbingkai, berisi deretan pil stack berbingkai — membuat tampilan terasa kaku, sempit, dan penuh garis semrawut.
4. **Pil Tag / Badge Berlebihan (*Pill Soup*):** Lima sampai delapan pil persegi/bulat penuh warna di bawah setiap proyek yang memecah fokus mata dari konten utama.
5. **Teks Gradasi (*Gradient Text*) & Efek Glow Neon:** Judul bergradasi ungu-biru-cyan atau bayangan berpendar di atas latar hitam pekat (`#09090B`) yang langsung menandakan keluaran templat AI.
6. **Glassmorphism Dekoratif Tanpa Fungsi:** Latar `backdrop-filter: blur` bertebaran di kartu dan tombol tanpa konteks lapisan yang membutuhkannya.
7. **Font Default Latihan AI Tanpa Pertimbangan:** Mengandalkan `Inter`, `Space Grotesk`, `Plus Jakarta Sans`, `DM Sans`, `Outfit`, atau `Playfair Display` + latar krem + aksen terakota sebagai pilihan otomatis.
8. **Emoji Menggantikan Sistem Ikon:** Menggunakan 🚀, ✨, 🔥, 💻, 🎯 di judul atau tombol alih-alih ikon vektor SVG bergaris seragam.
9. **Angka Metrik Palsu / Karang-karangan:** Klaim seperti "99.9% Uptime", "50+ Happy Clients", atau "10x Faster" yang tidak berasal dari data nyata.
10. **Copywriting Klise AI:** Pembuka seperti *"Passionate full-stack developer"*, *"Crafting digital experiences"*, *"Dalam era transformasi digital"*, *"Bukan sekadar X, melainkan Y"*, atau penumpukan *em-dash* (`—`) di prosa Bahasa Indonesia.
11. **Tangkapan Layar Rusak / Error OS / Sedang Loading:** Memasang screenshot yang masih menampilkan dialog error (`System UI isn't responding`), animasi setengah transparan, spinner loading, atau halaman kosong karena tidak diaudit mata langsung.
12. **Screenshot Hanya Halaman Home / Menu Utama:** Memajang 4 gambar yang semuanya hanya beranda/menu/splash atau sudut gulir yang nyaris sama, tanpa menampilkan fitur inti atau gameplay sebenarnya.
13. **Ruang Mati Raksasa di Sekitar Tangkapan Ponsel (*Lonely Phone in a Huge Gray Box*):** Menaruh 1 screenshot ponsel vertikal kecil di tengah kotak abu-abu lebar 600px sehingga 75% area gambar hanyalah latar kosong mati.
14. **Animasi Scroll Berlebihan yang Menyembunyikan Konten:** Setiap elemen memudar masuk dari `opacity: 0` saat digulir sehingga halaman terasa lambat atau kosong saat digulir cepat.
15. **Tombol Aksi Kembar Tanpa Hierarki Visual:** Dua tombol dengan bobot visual sama kuat atau tombol utama yang tenggelam oleh dekorasi sekitar.
16. **Garis Samping Berwarna (`border-left: 4px solid`) pada Kartu & Daftar:** Kebiasaan default AI untuk menandai kutipan, kartu, atau daftar.
17. **Shadow Ganda + Border 1px (*Ghost Card*):** Menggabungkan border abu-abu tipis bersama drop-shadow lebar yang membuat permukaan tampak kotor.
18. **Monospace Sebagai Kostum "Teknis":** Memakai font monospace pada kalimat deskripsi panjang atau caption biasa hanya agar terlihat seperti situs programmer.
19. **Header/Navigasi Sesak Berbungkus Dua Baris:** Terlalu banyak tautan di topbar sehingga meluber atau melompat ke dua baris pada layar laptop/tablet.
20. **Ilustrasi SVG Sketsa/Doodle Murahan:** Menggambar diagram ilustrasi rumit dengan SVG seadanya yang terlihat seperti grafik vektor mentah alih-alih tangkapan nyata produk.
21. **Kontras Rendah pada Teks Sekunder:** Memakai abu-abu pucat (`#999` di atas `#F5F5F5`) yang sulit dibaca di layar terang.
22. **Modal Berlebihan untuk Interaksi Sederhana:** Memaksa pengguna membuka pop-up hanya untuk membaca satu paragraf informasi.
23. **Footer Kosong atau Penuh Tautan Mati (`#`):** Menyertakan tautan sosial media palsu atau halaman yang tidak pernah dibuat.
24. **Tidak Ada Audit Visual Nyata Sebelum Rilis:** Hanya memeriksa kode atau angka log tanpa pernah melihat hasil render sebenarnya dengan mata sendiri di berbagai ukuran layar.

---

## Bagian 3: Gerbang Wajib Audit Gambar & Rilis (*Eyes-On Gate*)

Setiap gambar yang masuk ke portofolio **WAJIB** lolos 5 pemeriksaan mata langsung (*visual contact-sheet inspection*):
1. **0 Error / Popup OS:** Tidak boleh ada dialog `System UI isn't responding`, error runtime, 404, atau konsol galat.
2. **0 Frame Loading / Mid-Animation:** Tidak boleh ada teks setengah muncul, gambar belum termuat, atau animasi intro yang belum selesai.
3. **0 Gambar Duplikat / Nyaris Sama:** Setiap slide dalam satu proyek harus menampilkan keadaan, fitur, atau bagian yang benar-benar berbeda.
4. **Core-Feature First:** Slide #1 wajib menampilkan inti produk (gameplay aktif, fitur utama, hasil evaluasi ML/PCD), bukan sekadar logo atau layar kosong.
5. **Proporsi Framing Bersih:** Tangkapan ponsel ditampilkan berdampingan atau dalam bingkai proporsional tanpa 70% ruang kosong abu-abu.
