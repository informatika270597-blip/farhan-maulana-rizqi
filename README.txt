BETTERHABITS — COMPLETE EXPERIENCE
==================================

Website demo BetterHabits dengan tepat empat halaman HTML utama, CSS dan JavaScript terpisah, fitur habit-building, toko demo, serta BetterGuide AI hybrid.

STRUKTUR PROYEK
---------------
- index.html      Beranda, Habit Starter Quiz, Habit Tracker, 7-Day Better Challenge, Daily Inspiration, newsletter.
- produk.html     Katalog 8 produk, pencarian global, filter, sorting, wishlist, Quick View, Recently Viewed, Bundle Builder.
- tentang.html    Cerita brand, prinsip, BetterHabits Notes, artikel, FAQ.
- keranjang.html  Keranjang, kupon, diskon bundle, ongkir, checkout simulasi, konfirmasi, riwayat pesanan lokal.
- style.css       Sistem desain, tata letak responsif, animasi, aksesibilitas, tema.
- script.js       Logika katalog, penyimpanan, tracker, challenge, checkout, dan BetterGuide demo/hybrid.
- server.js       Backend Express opsional untuk menghubungkan BetterGuide ke OpenAI Responses API.
- assets/         Foto karakter, still-life, banner, favicon.
- .env.example    Contoh konfigurasi backend; bukan API key aktif.

MENJALANKAN WEBSITE DALAM MODE DEMO
-----------------------------------
1. Ekstrak ZIP.
2. Buka folder BetterHabits-Final-Experience di VS Code.
3. Jalankan index.html dengan Live Server.
4. Semua fitur front-end tersedia. BetterGuide akan memakai mode demo jika backend AI tidak aktif.

MENGAKTIFKAN BETTERGUIDE AI SUNGGUHAN (MODE HYBRID)
---------------------------------------------------
1. Pastikan Node.js versi 20 atau lebih baru telah terpasang.
2. Buka terminal di folder proyek dan jalankan: npm install
3. Salin .env.example menjadi .env.
4. Isi OPENAI_API_KEY di file .env menggunakan API key dari project yang memang berhak kamu gunakan. Jangan menaruh API key di HTML atau script.js, dan jangan membagikannya di screenshot atau repositori publik.
5. Jalankan: npm start
6. Buka http://localhost:3000 di browser (bukan alamat Live Server) agar frontend dan endpoint /api/betterguide berada di server yang sama.
7. Jika project API memiliki akses ke model lain, ubah OPENAI_MODEL di .env. Default proyek ini adalah gpt-6.3-astra.

Jika API key belum disetel, status API gagal, atau endpoint tidak tersedia, BetterGuide menampilkan mode demo. Mode demo menggunakan respons berbasis aturan, bukan AI generatif.

KONFIGURASI BETTERGUIDE
-----------------------
- Mode: hybrid (AI sungguhan saat backend/API tersedia, mode demo sebagai cadangan).
- Batas awal: 10 konsultasi per hari menurut tanggal Asia/Jakarta.
- Percakapan: sementara di sesi/tab browser; tidak disimpan sebagai riwayat permanen.
- Rencana: hanya disimpan ke penyimpanan lokal jika pengguna menekan tombol simpan.
- Katalog rekomendasi: antarmuka rekomendasi menggunakan produk yang ada di katalog BetterHabits.
- Backend menyetel store: false pada Responses API. Kebijakan pemrosesan dan retensi layanan AI tetap berlaku.
- Batas backend saat ini memakai Map dalam memori proses, jadi ini batas demo, bukan sistem anti-penyalahgunaan produksi. Batas server akan mulai lagi setelah proses server di-restart; produksi memerlukan rate limiter persisten dan kontrol penyalahgunaan yang lebih kuat.
- API key dan penggunaan API dikelola terpisah dari website. Perhatikan pengaturan akses dan biaya API sebelum mengaktifkan AI sungguhan. Untuk pengguna di bawah umur, mintalah bantuan orang tua/wali atau guru dalam mengatur akun dan tagihan.

PRIVASI DAN KEAMANAN
--------------------
- Jangan masukkan kata sandi, alamat, nomor identitas, data sekolah, atau informasi pribadi sensitif ke BetterGuide.
- BetterGuide bukan psikolog, dokter, atau layanan darurat dan tidak memberikan diagnosis.
- Chat tidak disimpan sebagai riwayat permanen oleh kode website. Rencana hanya disimpan atas pilihan pengguna.
- .env diabaikan oleh .gitignore. Jangan menghapus perlindungan ini atau mengirim file .env ke orang lain.

FITUR DEMO YANG BELUM MEMERLUKAN BACKEND
----------------------------------------
- Keranjang, kupon, diskon bundle, ongkir, checkout, konfirmasi, dan riwayat pesanan.
- Habit Starter Quiz, Habit Tracker, 7-Day Better Challenge, Daily Inspiration.
- Wishlist, Recently Viewed, Bundle Builder, Quick View, newsletter demo.
- Data tersebut disimpan di browser/perangkat pengguna. Menghapus data browser dapat menghapus sebagian data demo.
- Pembayaran, pengiriman, email newsletter, akun pengguna, sinkronisasi multi-perangkat, dan database belum terhubung.

KODE PROMO DEMO
---------------
- HABIT10     Potongan 10%.
- WELCOME15   Potongan 15%.
- Diskon bundle: 5% untuk 2 pilihan item, 10% untuk 3 item, 15% untuk 4+ item.
- Diskon bundle dan kupon tidak digabung; sistem memilih diskon terbesar.

PENGUJIAN
---------
Pemeriksaan statis dan smoke test browser dilakukan untuk empat halaman, modal Quick View, BetterGuide mode demo, simpan rencana, Habit Tracker, 7-Day Challenge, pencarian/reset katalog, responsivitas 390px, validasi checkout, dan penyimpanan riwayat pesanan. Detail hasil ada di CHECKLIST.txt.
