**Bahasa Indonesia**　·　[English](README.en.md)

# Velvet Noir

Studio merah dengan cahaya hangat, judul krem, sisipan kertas dan layar ponsel, serta caption melengkung yang mengikuti ucapan.

**Remotion　/　9:16　/　1080 × 1920　/　30 fps**

![Velvet Noir · 4 frames](preview.svg)

## Pakai dengan agen AI

> Pasang skill Velvet Noir dari https://github.com/bosskiing/velvet-noir. Baca SKILL.md, siapkan salinan kerja baru dan cek satu frame contoh. Saat mengedit, pakai hanya bahan baru yang aku berikan. Simpan semua bahanku secara lokal.

Agen perlu akses ke repo, terminal, dan izin untuk memasang paket. Membuka tautan saja tidak memasang skill. Jika agen mendukung folder skill, pasang seluruh repo dengan nama `velvet-noir` dan [SKILL.md](SKILL.md) di dalamnya. Kalau tidak, minta agen membaca file itu dari salinan kerja setiap kali mengedit.

## Coba demo tujuh detik

Siapkan Git, Node.js 22 atau lebih baru, dan npm. Koneksi internet diperlukan untuk mengunduh paket dan browser saat pertama kali dipakai. Di Linux, pastikan pustaka untuk Chrome tanpa antarmuka sudah tersedia. Mulai di folder baru.

```sh
git clone https://github.com/bosskiing/velvet-noir.git
cd velvet-noir
npm run setup
npm run still -- --frame=30
```

Proses ini memasang dependensi sesuai versi yang dikunci, menyiapkan aset lokal dan menyalin [example.json](example.json) ke `src/project.json` jika belum ada. Lihat `out/preview.png`. Jalankan `npm run studio` untuk melihat linimasa atau `npm run render` untuk menghasilkan `out/film.mp4`. Amankan hasil lama lebih dulu.

## Mulai dengan video sendiri

Di salinan baru yang sudah disiapkan, masukkan video vertikal yang sudah dipotong, jumlah frame sebenarnya pada 30 fps, judul pendek dan berkas waktu ucapan jika ada. Contoh ini memakai 210 frame atau tujuh detik.

```sh
npm run footage -- "../take.mp4" 210 "IDE" "../words.json"
```

Hilangkan argumen terakhir jika belum punya transkrip. Berkas opsional itu berisi kata dan waktu mulainya dalam milidetik setelah video dipotong.

```json
[{"text":"Satu","startMs":0},{"text":"ide","startMs":420}]
```

Perintah ini menyalin video ke `public/` dan hanya mengganti konfigurasi demo yang masih utuh. Proyek yang sudah diedit dilindungi. Gunakan editor atau agen untuk membuat transkrip dan memisahkan subjek dari latar jika diperlukan.

## Sesuaikan linimasa

- Edit `src/project.json`. Tulis nama file relatif terhadap `public/`. Nomor frame dimulai dari nol. `duration` adalah jumlah frame. Kelompokkan kata di `captions`, misalnya `[[[0,"Satu"],[13,"ide"]]]`. Setiap kelompok tampil sampai kelompok berikutnya. Untuk jeda, tambahkan kelompok dengan kata kosong.
- `video` menyediakan gambar dan suara bawaan. Isi `voice` untuk mengganti suara di seluruh video. Jika videonya transparan, atur `alpha` ke true dan masukkan audio terpisah bila perlu. Pilihan lain, isi `matte` dengan nama folder seperti `masks` yang berisi PNG transparan seukuran layar bernama `0.png`, `1.png` dan seterusnya. Cocokkan sebelum zoom. Pilih satu metode.
- Isi `music` dengan `_set/pulse.wav` untuk musik sintetis. Atur volume `gain` dari 0 sampai 1. Isi `snaps` dan `chimes` dengan nomor frame untuk efek suara. Kosongkan nama musik untuk mematikannya atau gunakan file lokal. Folder `public/_set/` khusus untuk aset yang dibuat otomatis.
- Urutkan `scenes` dari `start` frame nol. Adegan berakhir saat adegan berikutnya dimulai. Adegan `studio` menerima `title`, `zoom` (0–2), maksimal dua `photos`, serta opsi `cta`, `button`, `click` dan `after`. Tandai kata penting di `keywords`. Video biasa tampil dalam bingkai. Untuk potongan penuh, buat bagian orang terlihat dan latar transparan pada setiap frame studio.
- Adegan `paper` dan `phone` menerima `number`, `title`, `image` atau `clip` tanpa suara, serta `note` dan `label`. Isi `sourceWidth` dengan lebar asli. Format `rows` adalah `[frame absolut, y atas, tinggi]` dalam piksel gambar asli. Geser `noteY` dan `labelY` dalam piksel kanvas. Dua latar buatan sendiri disiapkan secara lokal dari berkas teks WebP di `src/`.

Jalankan `npm run check` setelah mengubah proyek. Periksa teks, tepi subjek, posisi sorotan dan suara sebelum menyerahkan hasil. Jaga kerahasiaan `public/`, `src/project.json` dan `out/`. Git mengabaikan ketiganya. Hanya contoh sintetis yang disertakan. Demo bisa berjalan tanpa kunci akun.
