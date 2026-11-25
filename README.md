# 🎂 Website Ulang Tahun Lucu & Interaktif 💖✨

Website perayaan ulang tahun interaktif, super gemas (cute kawaii pastel aesthetic), dan penuh animasi untuk teman perempuanmu!

Dibuat menggunakan HTML5 murni, CSS3 modern, dan JavaScript tanpa perlu instalasi atau dependencies tambahan. Bisa langsung dibuka di browser apa saja!

---

## ✨ Fitur & Animasi Interaktif

1. **🔐 Kunci Sandi Rahasia (Secret Passcode: `28112007`) & Auto-Ingat Login**
   - Layar awal diamankan dengan gembok bertopi pesta lucu (`🔒🎉`).
   - Tanpa petunjuk / *clue* tanggal lahir di layar (dibuat misterius agar temanmu menebak sendiri!).
   - Dilengkapi papan tombol angka interaktif (*Cute Numpad*) dan 8 titik indikator PIN (*Pin Dots*). Bisa diketik langsung lewat keyboard/HP atau disentuh di layar.
   - **Sandi yang digunakan**: `28112007` (28 November 2007).
   - **Ingat Login (Tidak Login Ulang Saat Refresh)**: Begitu sandi berhasil dibuka, statusnya tersimpan di browser sehingga saat halaman di-*refresh* tidak perlu memasukkan sandi lagi!
   - Terdapat tombol **"🔒 Kunci Ulang Halaman"** di bagian footer paling bawah jika ingin menguji sandi dari awal lagi.

2. **🎨 Tema Hitam Abu (Stealth Dark Aesthetic) & Tombol Pengganti Warna**
   - **Default: Hitam Abu (Charcoal / Matte Dark)**: Aman dan elegan saat dibuka di tempat umum/luar ruangan tanpa warna mencolok!
   - Dilengkapi tombol melayang **"🖤 Hitam Abu / 🌸 Pastel"** untuk beralih kapan saja antara tema gelap keren dan pastel gemas.

3. **🎈 Animasi Transisi Balon-Balon Beterbangan (*Grand Balloon Flight*)**
   - Begitu sandi berhasil dibuka, **puluhan balon warna-warni** terbang meluncur dari bawah layar ke angkasa dengan ayunan angin alami dan efek audio perayaan!
   - Balon-balon ini membuka tirai ke halaman utama website ulang tahun yang penuh pesona.
   - BGM kotak musik (*Happy Birthday*) otomatis mulai mengalun lembut.

4. **🎂 Kue Ulang Tahun Interaktif (Bisa Tiup Lilin!)**
   - Lilin 3D dengan animasi api berkedip (*flickering flame*).
   - Tombol **"Tiup Lilin Sekarang!"** atau klik langsung pada lilin.
   - Efek asap mengepul (*smoke effect*) saat lilin padam dan ucapan selamat make-a-wish!
   - Tombol untuk menyalakan lilin kembali jika ingin mengulang.

5. **🎁 Buka Kado Keberuntungan (Gift Unboxing)**
   - Kotak kado berpita yang membal (*bouncy animation*).
   - Klik kotak kado untuk membuka tutup pita dan mengeluarkan **4 Voucher Spesial Teman**:
     - 🧋 *Traktir Minuman Boba Kapan Saja*
     - 🍿 *Nonton Bioskop & Jajan Popcorn*
     - 🧸 *Teman Curhat 24 Jam Anti Kadaluarsa*
     - 👑 *1 Hari Menjadi Ratu (VIP Access Bebas Minta Bantuan)*

6. **🎈 Mini-Game: Pecahkan Balon Harapan!**
   - Balon-balon melayang di layar dengan animasi mengapung.
   - Klik balon untuk meletuskannya dengan suara *Pop!* dan semburan confetti mini.
   - Setiap balon yang diletuskan akan memunculkan kata-kata pujian dan doa manis acak.

7. **📸 Galeri Foto Polaroid & Surat Ucapan (Diedit Lewat Kode)**
   - Bagian foto dibuat dengan latar hijau estetik (*green placeholder*).
   - Seluruh teks nama, usia, surat ucapan, dan foto diedit langsung melalui file `index.html` (tidak ada menu/tombol edit di halaman web).

---

## 🛠️ Panduan Edit Langsung di Kode (`index.html`)

Semua teks dan foto dapat diubah dengan membuka file `index.html` di VS Code:

1. **Ubah Nama & Usia** (sekitar baris 125):
   ```html
   <span class="name-highlight recipient-name">Nama Temanmu</span>
   <span class="age-number recipient-age">18</span>
   ```

2. **Pasang Foto Asli** (sekitar baris 295):
   Letakkan file foto (misal `foto1.jpg`) di folder proyek, lalu tambahkan tag `<img>` di dalam `.photo-frame`:
   ```html
   <div class="photo-frame">
     <img src="foto1.jpg" alt="Foto 1" class="photo-img">
   </div>
   ```
   *(Jika tidak menambahkan `<img>`, slot akan tetap berwarna hijau polos estetik).*

3. **Ubah Isi Surat Ucapan** (sekitar baris 375):
   Edit langsung paragraf di dalam `<div class="letter-body">` dan nama pengirim di `<strong class="sender-name">`.

6. **💌 Surat Manis Penuh Makna**
   - Kertas surat bergaris pastel dengan pesan yang menyentuh hati dan ucapan hangat.

7. **🔮 Kartu Ramalan & Doa Bintang (3D Flip Card)**
   - Kartu ramalan ajaib dengan animasi putar 3 dimensi (3D Flip).
   - Tombol kocok ramalan untuk menampilkan doa dan prediksi keberuntungan baru.

8. **🎵 Web Audio Synthesizer (BGM Musik Box & SFX)**
   - Memainkan melodi *"Happy Birthday to You"* bergaya *music box* lonceng lembut menggunakan Web Audio API tanpa resiko file MP3 rusak/hilang.
   - Tombol kontrol audio melayang untuk menyalakan/mematikan musik kapan saja.
   - Jejak kursor (*Sparkle Trail*) hati dan bintang yang mengikuti gerakan mouse / jari di layar sentuh.

9. **⚙️ Panel Pengaturan Nama & Link Berbagi Cepat**
   - Klik tombol gear (⚙️) di pojok kanan bawah.
   - Kamu bisa mengganti **Nama Teman**, **Usia**, **Nama Pengirim**, dan **Isi Surat**.
   - Tombol **"🔗 Salin Link Berbagi"**: Menghasilkan tautan siap kirim ke WhatsApp (contoh: `index.html?name=Amanda&age=21`). Begitu dibuka oleh temanmu, namanya langsung otomatis tampil di seluruh halaman!

---

## 🚀 Cara Menjalankan & Membuka

Cukup buka file `index.html` langsung di browser favoritmu (Google Chrome, Microsoft Edge, Safari, Firefox) dengan cara:
- **Double click** file `index.html`, atau
- Klik kanan `index.html` -> **Open with** -> Browser pilihanmu.

---

## 🌐 Cara Mengirimkan / Hosting ke Temanmu

Agar temanmu bisa membukanya lewat HP dengan mudah, kamu bisa:
1. **GitHub Pages (Gratis & Selamanya)**:
   - Buat repository baru di GitHub.
   - Upload file `index.html`, `style.css`, dan `script.js`.
   - Di tab **Settings** -> **Pages**, aktifkan source ke branch `main`.
   - Link website siap dikirimkan!

2. **Vercel / Netlify (1 Klik Drag & Drop)**:
   - Buka [Netlify Drop](https://app.netlify.com/drop).
   - Tarik folder `ultah web` ke halaman tersebut.
   - Dapatkan link website gratis dalam beberapa detik!

3. **Kirim via ZIP / Folder**:
   - Kompres folder ini dan kirimkan ke temanmu untuk dibuka di laptop/PC.

---

Dibuat dengan segenap cinta & kreativitas untuk merayakan hari paling bahagia! 🎂💖✨
