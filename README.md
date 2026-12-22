# Salara · Salak Kering Lumajang

Profil usaha Salara dalam Bahasa Indonesia dan Inggris. Halaman ini memperkenalkan salak pondoh kering sebagai oleh-oleh dari Lumajang, menyajikan cerita bergambar, dan menghubungkan pengunjung dengan wisata di Pronojiwo.

Semua gambar, font, HTML, CSS, dan JavaScript disimpan di repositori. Website dapat dibuka tanpa instalasi, paket npm, server aplikasi, atau layanan ChatGPT. Tautan Google Maps dan WhatsApp memerlukan internet.

## Memulai di komputer

1. Ekstrak seluruh isi ZIP.
2. Buka `index.html` dengan peramban pilihanmu.
3. Coba tombol **ID** dan **EN**, **Lihat Produk**, **Cerita Salara**, serta pertanyaan di bagian FAQ.

## Memasang di GitHub Pages

1. Buat repositori di [GitHub](https://github.com/new), misalnya `salara-lumajang`. Untuk GitHub Free, gunakan repositori publik.
2. Unggah **isi** folder hasil ekstraksi lewat **Add file → Upload files** atau tautan unggah pada repositori kosong. Pertahankan struktur folder. Pastikan `index.html`, `style.css`, `app.js`, `config.js`, dan folder `assets` berada sejajar pada tingkat teratas. Simpan perubahan dengan **Commit changes** ke cabang `main`.
3. Buka **Settings → Pages** di repositori. Pada **Build and deployment**, atur **Source → Deploy from a branch**. Pilih **main** dan **/(root)**, lalu klik **Save**.
4. Setelah proses penerbitan selesai, buka alamat yang tampil di **Settings → Pages**. Alamat untuk repositori contoh biasanya berbentuk `https://USERNAME.github.io/salara-lumajang/`. Ganti USERNAME dengan nama akun GitHub.
5. Setiap pembaruan berkas sumber di cabang yang dipilih akan memperbarui website. Jika halaman 404, periksa lokasi dan huruf kecil pada nama `index.html`, kemudian lihat status penerbitan di **Actions**.

Berkas kosong `.nojekyll` memberi tahu Pages agar menyajikan berkas statis apa adanya. Jika aplikasi pengunggah menyembunyikannya, kamu juga bisa membuat berkas ini melalui **Add file → Create new file**.

## Menyesuaikan profil

| Berkas | Yang dapat diubah |
| --- | --- |
| `index.html` | Isi Bahasa Indonesia, teks Inggris dalam atribut `data-en`, deskripsi gambar `alt` dan `data-alt`, FAQ, dan tujuan tautan peta. |
| `style.css` | Warna di `:root`, ukuran teks, posisi foto, tata letak komputer, tablet, dan ponsel. |
| `app.js` | Teks cerita `scenes`, terjemahan judul dan deskripsi, navigasi, galeri, dan penyimpanan pilihan bahasa. |
| `config.js` | Nomor WhatsApp usaha. Kosongkan agar tombol kontak tetap tersembunyi. |
| `assets/` | Gambar WebP, ilustrasi SVG, serta font lokal dan lisensinya. |

### Menyalakan tombol WhatsApp

Di `config.js`, isi nilai `whatsapp` di antara tanda petik dengan nomor WhatsApp bisnis yang akan dipublikasikan. Gunakan kode negara, misalnya awalan **62** untuk Indonesia, tanpa nol awal nomor lokal, spasi, tanda tambah, atau tanda hubung. Setelah nomor terisi dengan format yang benar, tombol kontak akan muncul di bawah FAQ. Pengunjung tetap menentukan apakah akan mengirim pesan.

Jangan memasukkan kata sandi, token, atau data pribadi ke berkas situs publik.

### Bahasa untuk wisatawan

Bawaan kunjungan pertama adalah Bahasa Indonesia. Pilihan pada tombol ID dan EN disimpan di peramban jika penyimpanan lokal tersedia. Tambahkan `?lang=en` untuk membagikan versi Inggris atau `?lang=id` untuk membuka versi Indonesia. Parameter pada tautan didahulukan.

Contoh untuk tautan promosi setelah situs aktif

- `https://USERNAME.github.io/salara-lumajang/?lang=en`
- `https://USERNAME.github.io/salara-lumajang/?lang=id#product`

### Sebelum promosi

Salara adalah nama contoh. Semua visual utama merupakan ilustrasi konsep yang dibuat dengan AI, termasuk kemasan, kebun, lokasi wisata, dan bentuk camilan. Ganti dengan foto nyata bila tersedia. Gambar kemasan sudah memuat tulisan Salara, sehingga penggantian nama perlu disertai penyesuaian gambar.

- `assets/salara.webp` untuk sampul lebar, produk berada di sisi kanan.
- `assets/salara-mobile.webp` untuk sampul ponsel, produk berada di bawah.
- `assets/kebun.webp`, `assets/salak.webp`, dan `assets/sewu.webp` untuk cerita kebun, produk, dan wisata.

Sesuaikan asal bahan, proses, keterangan kemasan, ketersediaan, harga, dan kontak dengan kondisi usaha sebelum dibagikan. Hindari menambahkan klaim sertifikasi atau gizi tanpa dokumen pendukung.

## Rujukan

- [Budidaya salak pondoh di lereng Semeru, Lumajang — detikJatim](https://www.detik.com/jatim/bisnis/d-7517858/meraup-cuan-jutaan-rupiah-dari-manisnya-salak-pondoh-lereng-semeru)
- [Potensi Kecamatan Pronojiwo — Pemerintah Kabupaten Lumajang](https://pronojiwo.lumajangkab.go.id/index.php/profil/potensi)
- [Kapas Biru dan Tumpak Sewu — Indonesia Travel](https://www.indonesia.travel/gb/en/travel-ideas/adventure/discover-8-breathtaking-waterfalls-in-east-java)
- [Salak dan sebutan snake fruit — Tropentag](https://www.tropentag.de/2003/proceedings/node107.html)
- [Panduan membuat situs GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Pengaturan sumber penerbitan GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Font Fraunces dan DM Sans disertakan dengan SIL Open Font License di folder `assets/fonts/`.
