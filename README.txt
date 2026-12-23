# WEBSITE ULANG TAHUN 💌

## Cara menggunakan

1. Buka folder ini di VS Code.
2. Letakkan file:
   - index.html
   - style.css
   - script.js
   - lagu.mp3
3. Masukkan file lagu kamu dengan nama `lagu.mp3`.
4. Buka `index.html` di browser, atau masukkan folder ke:
   `/Applications/XAMPP/xamppfiles/htdocs/`
5. Jika memakai XAMPP, buka:
   `http://localhost/website_ulang_tahun/`

## Mengganti nama

Buka `script.js`, cari:

const nama = "Nama Kamu";

Contoh:

const nama = "Aulia";

## Mengganti ucapan

Di `script.js`, ubah isi variabel `pesan`.

## Mengganti musik

Masukkan lagu MP3 milikmu ke folder yang sama dan beri nama:

lagu.mp3

Jika nama file berbeda, ubah bagian ini di `index.html`:

<source src="lagu.mp3" type="audio/mpeg">

Catatan:
Browser biasanya memblokir autoplay sebelum pengguna melakukan interaksi. Karena itu musik dibuat mulai setelah surat diklik.
