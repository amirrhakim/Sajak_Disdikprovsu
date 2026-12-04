<div align="center">

# 🏛️ SAJAK — Sistem Rekapitulasi Pajak & BPP
### Dinas Pendidikan Provinsi Sumatera Utara

[![Portal Resmi](https://img.shields.io/badge/Portal%20Resmi-sajak--disdik.provsu.workers.dev-047857?style=for-the-badge)](https://sajak-disdik.provsu.workers.dev)
[![Coretax](https://img.shields.io/badge/Integrasi-Coretax%20DJP-1e3a8a?style=for-the-badge)](https://www.pajak.go.id)
[![PWA Ready](https://img.shields.io/badge/PWA-Pasang%20di%20HP%20%26%20Desktop-d97706?style=for-the-badge)](#)
[![Tahun Anggaran](https://img.shields.io/badge/Tahun%20Anggaran-2026-0f172a?style=for-the-badge)](#)

**Solusi digital satu pintu untuk pencatatan pajak belanja daerah, otomatisasi Buku Pembantu Pajak (BPP) ber-QR Verifikasi, persiapan pelaporan Coretax DJP, dan pengawasan kepatuhan fiskal satuan pendidikan se-Sumatera Utara.**

</div>

---

### ✨ Mengapa SAJAK Hadir?
Mengelola pajak belanja sekolah dan unit dinas tidak lagi perlu rumus Excel manual yang rawan selisih atau berkas bukti yang tercecer. **SAJAK** menyederhanakan seluruh siklus perpajakan bendahara — mulai dari input transaksi, impor BKU ARKAS, pelaporan Coretax, pengingat notifikasi langsung, hingga rekonsiliasi siap audit BPK/Inspektorat — dalam satu aplikasi web modern yang cepat, responsif di HP maupun laptop, dan dapat dipasang seperti aplikasi native (PWA).

### 🚀 Keunggulan Utama Versi 4.0 (Desember 2026)
- 📲 **Bisa Dipasang di HP & Laptop (PWA) + Login Super Cepat:** Pasang langsung ke layar utama HP/Desktop, dilengkapi layar pembuka mulus saat refresh (*anti-kedip*) dan penyimpanan cache pintar.
- ⚡ **Kalkulator Pajak Otomatis & Pelindung Data Ganda:** Hitung **PPN**, **PPh Pasal 21, 22, 23, dan 4(2)** dalam satu klik sesuai aturan terbaru (termasuk pembebasan PPh 22 dana BOSP), lengkap dengan **bilah ringkasan melayang** dan peringatan otomatis jika transaksi ganda.
- 🛍️ **Jalur Cerdas SIPLah & E-Katalog:** Sesuai PMK 58/2022, transaksi marketplace cukup mencatat Nomor Invoice tanpa Kode Billing, tanpa NTPN, dan NPWP bersifat opsional.
- 📥 **Impor BKU ARKAS 4 Multi-Format:** Unggah ekspor Excel BKU ARKAS 4 (format angka Indonesia maupun internasional) — sistem menyaring transaksi belanja & mendeteksi duplikat otomatis.
- 🖨️ **Cetak BPP Bulanan ber-QR Verifikasi & 📤 Bantu Coretax (.xls):** Lembar BPP resmi A4 Landscape dengan QR Code anti-pemalsuan plus ekspor file siap salin ke Coretax DJP.
- 🔔 **Kotak Masuk Pengingat Langsung & 🔒 Tutup Buku Bulanan:** Admin Provinsi & 14 Cabang Dinas dapat mengirim pengingat langsung ke akun sekolah, serta mengunci bulan yang telah selesai direkonsiliasi tanpa menghalangi **Susul NTPN Massal**.
- 🎯 **Dashboard Analitik 14 Cabdis, Filter Cerdas & Paket Audit BPK:** Grafik peringkat kepatuhan 14 Cabang Dinas, komposisi jenis pajak, pilihan jumlah baris di semua tabel (`10` s/d `Semua`), dan ekspor **Paket Rekonsiliasi BPK (.xls)** multi-tahun.

---

# 📘 BUKU PANDUAN PENGGUNAAN APLIKASI SAJAK

> **Edisi:** Versi 4.0 — Panduan Lengkap & Praktis untuk Pengguna Awam (Seluruh Fitur Terkini)  
> **Pembaruan:** Desember 2026 (Terintegrasi Standar Coretax DJP & Dukungan PWA)  
> **Alamat Portal Resmi:** `https://sajak-disdik.provsu.workers.dev`  
> **Sasaran Pembaca:** Bendahara & Kepala Sekolah (SMA/SMK/SLB), Operator 14 Cabang Dinas & Unit Kerja Dinas, serta Admin Keuangan Dinas Pendidikan Provinsi Sumatera Utara

---

## 📌 DAFTAR ISI

1. [BAB I: MENGENAL APLIKASI SAJAK](#bab-i-mengenal-aplikasi-sajak)
   - [1.1 Apa Itu SAJAK?](#11-apa-itu-sajak)
   - [1.2 Manfaat Utama untuk Bendahara & Instansi](#12-manfaat-utama-untuk-bendahara--instansi)
   - [1.3 Tiga Jenis Akun Pengguna](#13-tiga-jenis-akun-pengguna)
   - [1.4 Memasang SAJAK di HP & Desktop (Aplikasi PWA)](#14-memasang-sajak-di-hp--desktop-aplikasi-pwa)
2. [BAB II: PANDUAN PRAKTIS BENDAHARA SEKOLAH (SMA / SMK / SLB)](#bab-ii-panduan-praktis-bendahara-sekolah-sma--smk--slb)
   - [2.1 Cara Masuk (Login), Pemulihan Sesi F5 & Ganti Kata Sandi](#21-cara-masuk-login-pemulihan-sesi-f5--ganti-kata-sandi)
   - [2.2 Langkah Pertama: Mengisi Profil Sekolah](#22-langkah-pertama-mengisi-profil-sekolah)
   - [2.3 Cara Mencatat Transaksi Pajak (Formulir Input & Ringkasan Melayang)](#23-cara-mencatat-transaksi-pajak-formulir-input--ringkasan-melayang)
   - [2.4 Transaksi Khusus Belanja Melalui SIPLah (Cukup No. Invoice)](#24-transaksi-khusus-belanja-melalui-siplah-cukup-no-invoice)
   - [2.5 Menghitung Pajak Otomatis & Pelindung Data Ganda](#25-menghitung-pajak-otomatis--pelindung-data-ganda)
   - [2.6 Menyimpan Tautan Bukti Dokumen (Google Drive / PDF)](#26-menyimpan-tautan-bukti-dokumen-google-drive--pdf)
   - [2.7 Riwayat Pajak, Pilihan Jumlah Baris, Edit & Hapus Terbatas](#27-riwayat-pajak-pilihan-jumlah-baris-edit--hapus-terbatas)
   - [2.8 Fitur Cepat 1: Susul NTPN Massal Sekaligus](#28-fitur-cepat-1-susul-ntpn-massal-sekaligus)
   - [2.9 Fitur Cepat 2: Impor BKU dari ARKAS 4 (Hitungan Detik)](#29-fitur-cepat-2-impor-bku-dari-arkas-4-hitungan-detik)
   - [2.10 Cetak BPP Bulanan ber-QR Verifikasi & Ekspor Bantu Coretax (.xls)](#210-cetak-bpp-bulanan-ber-qr-verifikasi--ekspor-bantu-coretax-xls)
   - [2.11 Kotak Masuk Pengingat (Ikon Lonceng 🔔) & Draf Anti-Hilang](#211-kotak-masuk-pengingat-ikon-lonceng---draf-anti-hilang)
3. [BAB III: PANDUAN OPERATOR CABANG DINAS & UNIT KERJA DINAS](#bab-iii-panduan-operator-cabang-dinas--unit-kerja-dinas)
   - [3.1 Karakteristik Akun Unit Dinas (3 Pejabat: KPA, PPTK, BPP)](#31-karakteristik-akun-unit-dinas-3-pejabat-kpa-pptk-bpp)
   - [3.2 Pencatatan Belanja APBD, SIPD-RI & E-Katalog LKPP](#32-pencatatan-belanja-apbd-sipd-ri--e-katalog-lkpp)
   - [3.3 Dashboard Pengawasan Sekolah Binaan & Kirim Pengingat Wilayah](#33-dashboard-pengawasan-sekolah-binaan--kirim-pengingat-wilayah)
4. [BAB IV: PANDUAN ADMIN PROVINSI (SUBBAG KEUANGAN DINAS)](#bab-iv-panduan-admin-provinsi-subbag-keuangan-dinas)
   - [4.1 Dashboard Eksekutif & Grafik Analitik 14 Cabang Dinas (Tab Ringkasan)](#41-dashboard-eksekutif--grafik-analitik-14-cabang-dinas-tab-ringkasan)
   - [4.2 Radar Kepatuhan 5 Filter Cerdas & Kirim Pengingat Massal](#42-radar-kepatuhan-5-filter-cerdas--kirim-pengingat-massal)
   - [4.3 Rekap Transaksi, Hapus Massal & Unduh Excel Rapi (.xls)](#43-rekap-transaksi-hapus-massal--unduh-excel-rapi-xls)
   - [4.4 Tutup Buku Bulanan (Kunci Periode Audit)](#44-tutup-buku-bulanan-kunci-periode-audit)
   - [4.5 Paket Rekonsiliasi Keseluruhan (Audit BPK / Inspektorat) & Arsip Tahun](#45-paket-rekonsiliasi-keseluruhan-audit-bpk--inspektorat--arsip-tahun)
   - [4.6 Pengelolaan Akun Pengguna & Keamanan Sesi](#46-pengelolaan-akun-pengguna--keamanan-sesi)
5. [BAB V: PANDUAN SINGKAT ATURAN PAJAK BELANJA](#bab-v-panduan-singkat-aturan-pajak-belanja)
   - [5.1 Tabel Ringkas Jenis Pajak & Kapan Harus Dipotong](#51-tabel-ringkas-jenis-pajak--kapan-harus-dipotong)
   - [5.2 Perbedaan Penting Belanja SIPLah vs Toko Langsung](#52-perbedaan-penting-belanja-siplah-vs-toko-langsung)
   - [5.3 Daftar Jumlah Digit Penting yang Wajib Pas](#53-daftar-jumlah-digit-penting-yang-wajib-pas)
6. [BAB VI: TANYA JAWAB & SOLUSI KENDALA (FAQ)](#bab-vi-tanya-jawab--solusi-kendala-faq)
7. [BAB VII: CARA MEMPERBARUI FOTO TAMPILAN SISTEM](#bab-vii-cara-memperbarui-foto-tampilan-sistem)

---

## BAB I: MENGENAL APLIKASI SAJAK

### 1.1 Apa Itu SAJAK?
**SAJAK (Sistem Rekapitulasi Pajak)** adalah portal web resmi **Dinas Pendidikan Provinsi Sumatera Utara** yang dirancang khusus untuk membantu **Bendahara Sekolah (SMA, SMK, SLB)**, **Operator 14 Cabang Dinas & Bidang**, serta **Pengelola Keuangan Provinsi** dalam:
1. Mencatat belanja pengadaan barang/jasa beserta pajaknya secara tertib dan bebas ganda.
2. Menghitung nilai potongan pajak secara otomatis tanpa rumus manual yang rawan keliru.
3. Mencetak **Buku Pembantu Pajak (BPP) Bulanan** resmi format A4 Landscape lengkap dengan **QR Code Verifikasi Digital** siap tanda tangan SPJ.
4. Menyiapkan lembar bantu pelaporan ke sistem perpajakan terbaru Direktorat Jenderal Pajak (**Coretax DJP**).
5. Memantau kepatuhan penyetoran pajak sekolah secara langsung dari tingkat Cabang Dinas hingga Provinsi.

Aplikasi ini dapat diakses cepat melalui alamat resmi **`https://sajak-disdik.provsu.workers.dev`** dari laptop, komputer, maupun HP (Chrome, Edge, Safari) — bahkan dapat **dipasang langsung ke layar utama** seperti aplikasi ponsel.

---

### 1.2 Manfaat Utama untuk Bendahara & Instansi
* **Bebas Salah Hitung & Anti Data Ganda:** Cukup masukkan nilai belanja lalu klik satu tombol — nilai pajak langsung terhitung, dan sistem memberi peringatan jika transaksi yang sama sudah pernah dicatat.
* **Belanja SIPLah & E-Katalog Super Ringkas:** Tidak perlu Kode Billing, Faktur, Bupot, maupun NTPN, dan NPWP bersifat opsional. Cukup masukkan **Nomor Invoice**, selesai!
* **Impor Langsung dari Excel ARKAS 4:** Unggah file BKU ARKAS 4, puluhan transaksi belanja langsung terbaca otomatis dalam hitungan detik.
* **Cetak BPP ber-QR & Bantu Coretax (.xls):** Tidak perlu lagi menyusun BPP manual tiap bulan, dan tersedia file Excel bantu khusus persiapan input Coretax DJP.
* **Komunikasi Resmi di Dalam Aplikasi:** Admin Provinsi dan Cabang Dinas dapat mengirim pesan pengingat langsung ke ikon lonceng 🔔 akun sekolah.
* **Bukti Setor & Audit Aman Terarsip:** Tautan bukti kuitansi/setoran tersimpan rapi, dilengkapi **Kunci Periode Tutup Buku** dan **Paket Rekonsiliasi BPK (.xls)**.

---

### 1.3 Tiga Jenis Akun Pengguna

```mermaid
graph TD
    User([Pengguna Membuka SAJAK]) --> Login[Halaman Login Bersama]
    Login --> Cek{Pengecekan Akun}
    Cek -->|Username: 8 Digit NPSN| Op[1. Akun Sekolah<br>Bendahara SMA/SMK/SLB]
    Cek -->|Username: CABDIS01 s/d 14 / Bidang| Dinas[2. Akun Unit Dinas<br>Cabdis I-XIV & Kantor Induk]
    Cek -->|Username: Khusus Subbag Keuangan| Admin[3. Akun Admin Provinsi<br>Pengawasan se-Sumut]
```

1. **Akun Sekolah (Operator / Bendahara Sekolah):**
   * **Username:** 8 digit **NPSN** sekolah (contoh: `10210455`).
   * **Tugas:** Melengkapi profil sekolah (Kepala Sekolah & Bendahara), mencatat transaksi pajak atau impor BKU ARKAS, menyusulkan NTPN, menerima pengingat lonceng 🔔, mengunduh **Bantu Coretax**, dan mencetak **BPP Bulanan ber-QR**.
2. **Akun Unit Dinas (14 Cabang Dinas & Bidang/UPTD Kantor Induk):**
   * **Username:** Kode resmi unit (contoh: `CABDIS01` s/d `CABDIS14`, `SEKRETARIAT`, `BID-SMA`, `BID-SMK`, `BID-PKLK`, `BID-PTK`, `UPTD-TIK`).
   * **Tugas:** Mencatat belanja APBD/SIPD-RI (KPA, PPTK, BPP) serta — khusus Cabang Dinas I–XIV — memantau kepatuhan dan mengirim pengingat ke sekolah-sekolah binaan di wilayah kerjanya.
3. **Akun Admin Provinsi (Subbagian Keuangan & Program Provsu):**
   * **Tugas:** Memantau analitik dan kepatuhan seluruh sekolah & unit kerja se-Sumatera Utara, mengirim pengingat massal, mengunci periode tutup buku, mengelola akun, mengarsipkan tahun lama, serta mengunduh **Paket Rekonsiliasi BPK**.

---

### 1.4 Memasang SAJAK di HP & Desktop (Aplikasi PWA)
SAJAK kini mendukung teknologi **PWA (*Progressive Web App*)** sehingga dapat dipasang di HP Android, iPhone, maupun laptop Windows/Mac tanpa melalui Play Store:
1. Buka **`https://sajak-disdik.provsu.workers.dev`** di Google Chrome atau Microsoft Edge.
2. Pada bagian bawah kotak Login (atau ikon unduh ⬇️ di pojok kanan atas setelah masuk), klik tombol **[📲 Pasang Aplikasi SAJAK di Perangkat]**.
3. Pilih **Pasang / Install**. Ikon resmi SAJAK berwarna hijau-emas langsung muncul di layar utama HP atau menu aplikasi komputer Anda.
4. *(Khusus pengguna iPhone/iPad Safari)*: Ketuk tombol **Bagikan (Share)** di bawah layar → pilih **Tambahkan ke Layar Utama (*Add to Home Screen*)**.

---

## BAB II: PANDUAN PRAKTIS BENDAHARA SEKOLAH (SMA / SMK / SLB)

### 2.1 Cara Masuk (Login), Pemulihan Sesi F5 & Ganti Kata Sandi
1. Buka **`https://sajak-disdik.provsu.workers.dev`** (atau tautan resmi yang dibagikan Dinas).
2. Pada kotak **Username / NPSN / Kode Unit**, ketik **8 digit NPSN** sekolah Anda (contoh: `10210455`) atau kode unit dinas (contoh: `CABDIS01`).
3. Pada kotak **Password / Kata Sandi**, masukkan kata sandi akun Anda (gunakan ikon mata 👁️ untuk mengintip ketikan agar tidak salah ketik).
4. Klik tombol hijau **[Masuk ke Sistem →]**.
5. **Pemulihan Sesi Mulus (Anti-Kedip saat Refresh F5):** Jika halaman tidak sengaja ter-refresh saat Anda sedang bekerja, sistem menampilkan layar pembuka hijau **"Memulihkan sesi aktif Anda..."** dan langsung mengembalikan Anda ke ruang kerja tanpa perlu login ulang (selama sesi 6 jam masih aktif).
6. **Ganti Kata Sandi Sendiri:** Klik ikon **Kunci 🔑** di pojok kanan atas kapan saja untuk mengganti kata sandi (minimal 8 karakter). Gunakan tombol keyboard **`ESC`** kapan saja untuk menutup jendela popup yang sedang terbuka.

![Tampilan 1: Gerbang Login SAJAK](./assets/screenshots/01_halaman_login.svg)
*Gambar 2.1: Layar Login SAJAK dilengkapi tombol Pasang Aplikasi (PWA) dan validasi akun.*

---

### 2.2 Langkah Pertama: Mengisi Profil Sekolah
> [!IMPORTANT]  
> Saat pertama kali login, sistem akan mengarahkan Anda ke halaman **Profil Sekolah** terlebih dahulu. Menu Input Pajak otomatis terbuka begitu profil berhasil disimpan.

1. Buka menu **Profil Sekolah**.
2. Data identitas sekolah (Nama Sekolah, Alamat, Kelurahan/Kecamatan, Kabupaten/Kota, Cabang Dinas, dan Nomor NITKU Coretax 22 digit) otomatis disinkronkan dari data induk.
3. Lengkapi data **Dua Pejabat Penanggung Jawab**:
   * **Kepala Sekolah:** Nama Lengkap (beserta gelar) dan **NIK KTP (tepat 16 digit angka)**.
   * **Bendahara Sekolah:** Nama Lengkap (beserta gelar) dan **NIK KTP (tepat 16 digit angka)**.
4. Klik tombol hijau **[Simpan Perubahan]**. Nama dan NIK pejabat ini otomatis muncul di blok tanda tangan setiap cetakan BPP bulanan Anda.

![Tampilan 2: Kartu Profil Satuan Pendidikan](./assets/screenshots/02_profil_sekolah.svg)
*Gambar 2.2: Tampilan Profil Sekolah yang sudah tersimpan lengkap.*

---

### 2.3 Cara Mencatat Transaksi Pajak (Formulir Input & Ringkasan Melayang)
Klik menu **Input Pajak**. Formulir dibagi menjadi 5 bagian berurutan yang sangat mudah diikuti:

```mermaid
flowchart LR
    BagA[Bagian A:<br>Data Sekolah<br>Otomatis Terisi] --> BagB[Bagian B:<br>Pilih Toko &<br>Jalur Belanja]
    BagB --> BagC[Bagian C:<br>Isi Belanja &<br>Hitung Pajak]
    BagC --> BagD[Bagian D:<br>Billing & Bukti /<br>Invoice SIPLah]
    BagD --> BagE[Bagian E:<br>No. ARKAS &<br>Simpan Data]
```

1. **Bagian A (Identitas Satuan Pendidikan):** Sudah terisi otomatis dari profil Anda.
2. **Bagian B (Detail Kegiatan & Rekanan/Toko):**
   * Pilih **Jalur Belanja Pengadaan** (**SIPLah** atau **Di Luar SIPLah / Toko Langsung**).
   * Isi **Jenis Pengadaan** dan **Uraian Kegiatan** (contoh: *Belanja ATK & Penggandaan Soal Ujian BOS Reguler*).
   * **Buku Rekanan Pintar (Isi Otomatis):** Ketik nama toko/penyedia. Jika toko sudah pernah tercatat sebelumnya, pilih dari daftar yang muncul maka **Alamat** dan **NPWP** langsung terisi sendiri!
3. **Bilah Ringkasan Melayang (*Sticky Live Summary*):** Saat Anda menggulir formulir ke bawah, bilah ringkasan di bagian bawah layar terus menampilkan jenis pajak, nilai belanja, nilai pajak setor, dan status bulan (terbuka/terkunci) agar Anda bisa mengecek kembali sebelum menekan Simpan.

![Tampilan 3: Formulir Input Pajak Bagian A & B](./assets/screenshots/03_input_pajak_bagian_a_b.svg)
*Gambar 2.3: Formulir Input Pajak dan fitur pengisian otomatis data rekanan/toko.*

---

### 2.4 Transaksi Khusus Belanja Melalui SIPLah (Cukup No. Invoice)
Sesuai **PMK No. 58/PMK.03/2022**, seluruh pajak belanja melalui SIPLah (PPN 11% dan PPh 22 0,5%) **otomatis dipungut dan disetor oleh mitra marketplace SIPLah** (Blibli, SIPLah Telkom, PesonaEdu, Intan Pariwara, dll.).

1. Pada *Jalur Belanja Pengadaan*, pilih **Belanja Melalui SIPLah (Marketplace Resmi Kemendikbud)**.
2. Sistem otomatis menyembunyikan kolom yang tidak dibutuhkan (**tanpa Kode Billing, tanpa Faktur, tanpa Bupot, tanpa NTPN**), dan **NPWP Toko menjadi opsional**.
3. Cukup isi **Nomor Invoice / Pemesanan SIPLah \*** (contoh: `INV-2026/SIPLah/09876`).
4. Transaksi langsung tercatat lunas terpungut negara dengan tanda **`🛍️ SIPLah`**.

---

### 2.5 Menghitung Pajak Otomatis & Pelindung Data Ganda
Pada **Bagian C (Data Buku Pembantu Pajak)**:
1. Pilih **Tanggal BPP** (tanggal kuitansi/transaksi).
2. Pilih **Jenis Pajak BPP**: **`PPh Pasal 21`**, **`PPh Pasal 22`**, **`PPh Pasal 23`**, **`PPh Pasal 4(2)`**, atau **`PPN`**.
3. Masukkan **Nilai Belanja (Rp)** lalu klik tombol emas **[⚡ Hitung Pajak Otomatis]**.
   * *Contoh Belanja Barang Non-SIPLah Rp 3.330.000:* Otomatis menghitung PPN 11% sebesar Rp 330.000 ($\text{Belanja} \times \frac{11}{111}$).
   * *Contoh Belanja Barang $\le$ Rp 2.000.000:* Otomatis mengingatkan bahwa transaksi di bawah ambang batas wajib pungut bendahara.
   * *Belanja Barang Dana BOSP:* Otomatis bebas PPh Pasal 22 (Rp 0 sesuai PMK 59/2022).
4. **Pelindung Data Ganda (*Smart Duplicate Guard*):** Saat Anda menekan **Simpan**, sistem otomatis memeriksa apakah transaksi dengan *Tanggal, Rekanan, Nilai, dan Jenis Pajak* yang sama sudah pernah tercatat. Jika terdeteksi kembar, muncul jendela konfirmasi agar tidak terjadi input ganda tanpa sengaja (jika memang ada 2 kuitansi berbeda bernominal sama di hari yang sama, Anda tetap bisa memilih **Tetap Simpan**).

---

### 2.6 Menyimpan Tautan Bukti Dokumen (Google Drive / PDF)
Pada **Bagian E (Informasi Tambahan & Dokumen Bukti)**:
1. Pilih **Sumber Dana** (misal: **`BOSP Reguler`**, **`BOSP Kinerja`**, **`BOSP Afirmasi`**, **`BPOPP (Provinsi)`**, atau APBD).
2. Isi **No. BKU / Transaksi ARKAS** (contoh: `BKU-042/BOSP/2026`).
3. Pada kolom **Link Bukti Dokumen**, tempelkan (*paste*) tautan Google Drive foto/PDF kuitansi atau bukti setoran (pastikan akses file di Drive diatur ke *"Siapa saja yang memiliki link — Pengamat/Viewer"*).
4. Klik **[Simpan Data Rekap Pajak]**.

![Tampilan 4: Perhitungan Pajak Otomatis Bagian C, D, & E](./assets/screenshots/04_kalkulator_pajak_bagian_c_d_e.svg)
*Gambar 2.4: Kalkulator pajak otomatis dan kolom penyimpanan tautan dokumen bukti.*

---

### 2.7 Riwayat Pajak, Pilihan Jumlah Baris, Edit & Hapus Terbatas
Buka menu **Riwayat Pajak** untuk memantau seluruh catatan pajak sekolah Anda:
* **Filter Bulan & Tahun Tersinkron Langsung:** Memilih **Bulan** dan **Tahun** di bagian atas otomatis menyaring isi tabel Riwayat sekaligus menyiapkan periode cetakan BPP Bulanan.
* **Pilihan Jumlah Baris (`Tampilkan: 10 / 20 / 50 / 100 / Semua`):** Pilih jumlah baris yang nyaman dilihat di layar agar Anda tidak perlu bolak-balik mengklik halaman berikutnya.
* **Status Kelengkapan Warna Jelas:**
  * **Hijau (`✓ Lunas` / `🛍️ SIPLah`):** Pajak sudah ber-NTPN atau belanja lewat marketplace SIPLah.
  * **Kuning/Merah (`Belum NTPN`):** Pajak toko langsung yang masih menunggu input nomor NTPN 16 karakter.
* **Edit / Susul NTPN Satuan:** Klik **[✏️ Edit / NTPN]** pada baris transaksi untuk memperbaiki data atau memasukkan 16 karakter NTPN dari bukti setor bank.
* **Hapus Terbatas oleh Operator:** Jika terjadi salah input, operator dapat menghapus transaksi miliknya sendiri selama transaksi tersebut **belum memiliki NTPN** (atau jalur SIPLah) dan tidak berada pada bulan yang sudah dikunci Admin.

![Tampilan 5: Riwayat Transaksi & Filter BPP Bulanan](./assets/screenshots/05_riwayat_dan_cetak_bpp.svg)
*Gambar 2.5: Halaman Riwayat Pajak dilengkapi filter periode, pilihan jumlah baris, cetak BPP, dan Bantu Coretax.*

---

### 2.8 Fitur Cepat 1: Susul NTPN Massal Sekaligus
Jika Anda menyetorkan beberapa transaksi sekaligus dan ingin melengkapi NTPN secara serentak:
1. Buka tab **Riwayat Pajak** dan centang kotak di sebelah kiri transaksi-transaksi yang belum ber-NTPN.
2. Di bawah layar akan muncul bilah hijau **"[X] transaksi dipilih • [📝 Susul NTPN Massal]"**.
3. Klik tombol tersebut, masukkan **16 karakter NTPN** dan **Tanggal Setor**, lalu simpan. Seluruh baris yang dicentang langsung berstatus lunas sekaligus.
4. *(Catatan Penting)*: Fitur **Susul NTPN Massal** tetap diizinkan meskipun bulan tersebut sudah dikunci (*Tutup Buku*) oleh Admin, supaya sekolah tetap bisa menuntaskan kewajiban setor pajaknya.

---

### 2.9 Fitur Cepat 2: Impor BKU dari ARKAS 4 (Hitungan Detik)
1. **Di Aplikasi ARKAS 4:** Masuk ke **Penatausahaan → Buku Kas Umum (BKU)** → pilih bulan → klik **Ekspor Excel** (`.xlsx` atau `.xls`).
2. **Di Aplikasi SAJAK:** Buka tab **Input Pajak** → klik kartu hijau **[🚀 Buka Import BKU ARKAS]** → pilih file Excel hasil ekspor ARKAS tadi.
3. **Pemilahan Otomatis Cerdas:**
   * Mendukung format angka Indonesia (`3.000.000,50`) maupun format Excel internasional (`3,000,000.50`).
   * Otomatis melewati mutasi kas non-belanja (tarik tunai, saldo awal, bunga bank, baris *Terima/Setor PPN*).
   * Otomatis mengenali belanja SIPLah, makan/minum (PPh 23), honor (PPh 21), serta belanja barang di atas Rp 2 juta (PPN).
   * Otomatis menandai baris yang **duplikat** dengan data yang sudah pernah diinput sebelumnya, serta mengecek apakah ada transaksi di periode bulan yang sudah dikunci Admin.
4. Tinjau tabel pratinjau di layar, lalu klik **[🚀 Simpan ke Database SAJAK]**.

---

### 2.10 Cetak BPP Bulanan ber-QR Verifikasi & Ekspor Bantu Coretax (.xls)
Pada tab **Riwayat Pajak**, setelah memilih **Bulan** dan **Tahun**:
1. **Cetak BPP Bulanan Resmi (`[🖨️ Cetak BPP Bulanan (PDF)]`):**
   * Menghasilkan lembar resmi **A4 Landscape** berisi Kop Dinas Pendidikan Provsu, identitas Sub Unit Coretax, rincian tabel pajak, total belanja & pajak, serta blok tanda tangan pejabat.
   * **Baru di v4.0 — QR Code & Kode Verifikasi Digital:** Di sudut bawah cetakan kini otomatis tercetak **QR Code** dan kode sidik jari dokumen (`SAJAK-<NPSN>-<PERIODE>-<HASH8>`) sebagai penanda keaslian lembar BPP saat pemeriksaan SPJ.
2. **Ekspor Bantu Coretax (`[📤 Bantu Coretax (.xls)]`):**
   * Mengunduh file Excel khusus berformat terstruktur (NPWP, NIK/NITKU, kode objek pajak, nilai DPP/belanja, dan nominal pajak) untuk memudahkan bendahara saat menyalin atau melaporkan pajak ke portal **Coretax DJP**.

![Tampilan 6: Lembar Cetak Dokumen BPP A4 Landscape](./assets/screenshots/06_cetak_bpp_a4_landscape.svg)
*Gambar 2.6: Format Cetak Resmi Buku Pembantu Pajak (BPP) Bulanan siap tanda tangan lengkap dengan QR Verifikasi.*

---

### 2.11 Kotak Masuk Pengingat (Ikon Lonceng 🔔) & Draf Anti-Hilang
* **Kotak Masuk Pengingat (Ikon Lonceng 🔔):** Di pojok kanan atas layar sekolah/unit terdapat ikon lonceng. Jika muncul **angka merah**, artinya ada pesan pengingat resmi dari Admin Provinsi atau Cabang Dinas (misal pengingat batas waktu pelaporan atau kelengkapan NTPN). Klik lonceng untuk membaca seluruh pesan lalu klik **[✓ Tandai Sudah Dibaca]**.
* **Pengaman Draf Otomatis & Deteksi Koneksi:** Setiap ketikan di formulir Input Pajak otomatis tersimpan di perangkat Anda. Jika listrik padam atau tab tertutup, tombol **[Pulihkan Draf]** akan muncul saat Anda membuka menu Input Pajak kembali. Jika jaringan internet putus/tersambung kembali, notifikasi pengingat otomatis tampil di pojok layar.

---

## BAB III: PANDUAN OPERATOR CABANG DINAS & UNIT KERJA DINAS

### 3.1 Karakteristik Akun Unit Dinas (3 Pejabat: KPA, PPTK, BPP)
Khusus untuk **14 Cabang Dinas (Wilayah I s/d XIV)** dan **Bidang/Sekretariat/UPTD Kantor Induk**:
1. Formulir otomatis menyesuaikan istilah kedinasan (tanpa kolom kelurahan/kecamatan sekolah).
2. Cetakan **BPP Bulanan A4 Landscape** otomatis menampilkan **3 Blok Tanda Tangan Pejabat**: **KPA** (kiri), **PPTK** (tengah), dan **BPP** (kanan) lengkap dengan Nama, NIP (18 digit), NIK (16 digit), dan Pangkat/Golongan.

---

### 3.2 Pencatatan Belanja APBD, SIPD-RI & E-Katalog LKPP
1. **E-Katalog / Toko Daring LKPP (PPMSE):** Pajak dipungut oleh mitra penyedia — cukup catat nomor pesanan/invoice tanpa billing mandiri, dan NPWP bersifat opsional.
2. **Non E-Katalog / SPK Langsung (APBD):** Belanja barang APBD $>$ Rp 2.000.000 dikenakan **PPN 11%** dan **PPh Pasal 22 sebesar 1,5%** (pembebasan PPh 22 hanya berlaku bagi dana BOSP sekolah).
3. **Referensi SIPD-RI:** Kolom nomor bukti disesuaikan untuk **No. Bukti BKU SIPD-RI / No. SP2D** dan pilihan sumber dana **APBD** (UP/GU, LS, Program Bidang, DAK).

---

### 3.3 Dashboard Pengawasan Sekolah Binaan & Kirim Pengingat Wilayah
Khusus untuk akun **Cabang Dinas (`CABDIS01` s/d `CABDIS14`)**, tersedia menu eksklusif **[🏛️ Monitoring Cabdis]** yang hanya menampilkan sekolah negeri di wilayah binaannya sendiri:
* **4 Kartu Ringkasan Wilayah:** Total Sekolah Binaan, Profil Coretax Lengkap, Total Belanja Sekolah, dan perbandingan Pajak Lunas NTPN vs Belum NTPN.
* **4 Status Kepatuhan Sekolah:** **✅ Memenuhi Syarat**, **⚠️ Transaksi Belum Lengkap**, **⭕ Belum Ada Transaksi**, dan **❌ Belum Memenuhi Syarat**.
* **Pilihan Jumlah Baris & Detail Sekolah:** Tersedia pilihan jumlah baris (`10` s/d `Semua`), klik nama sekolah untuk mengintip profil Coretax & riwayat transaksi pajaknya.
* **Baru di v4.0 — Kirim Pengingat Langsung ke Sekolah Binaan (`🔔 Kirim Pengingat`):** Cabang Dinas dapat mengirim pesan peringatan resmi ke **1 sekolah** maupun **massal ke seluruh sekolah binaan terfilter yang belum tertib**. Pesan langsung masuk ke ikon lonceng 🔔 di akun sekolah tujuan (sistem secara otomatis mencegah pengiriman lintas wilayah Cabdis lain).
* **Unduh Excel Pengawasan (.xls):** Mengekspor daftar kepatuhan wilayah dengan format teks aman sehingga NPSN dan NITKU 22 digit tidak terpotong di Excel.

---

## BAB IV: PANDUAN ADMIN PROVINSI (SUBBAG KEUANGAN DINAS)

Portal Admin Provinsi merupakan pusat kendali seluruh satuan pendidikan dan unit kerja se-Sumatera Utara dengan 4 tab utama: **`Ringkasan`**, **`Rekap Transaksi`**, **`Radar Kepatuhan`**, dan **`Akun`**.

### 4.1 Dashboard Eksekutif & Grafik Analitik 14 Cabang Dinas (Tab Ringkasan)
Menyajikan kondisi fiskal se-Sumatera Utara secara *real-time* (dapat disaring per jenis entitas maupun per Cabang Dinas):
1. **Kartu Ringkasan Utama:** Total Belanja Provinsi, Pajak Disetor (NTPN), Persentase Kepatuhan NTPN, dan Radar Kelengkapan Profil Coretax.
2. **Baru di v4.0 — Panel Analitik Visual 2 Kolom:**
   * **Peringkat Kepatuhan 14 Cabang Dinas (Wilayah I–XIV):** Grafik batang horizontal untuk melihat perbandingan capaian kepatuhan setiap wilayah secara sekilas.
   * **Rincian Komposisi Jenis Pajak:** Grafik perbandingan kontribusi masing-masing jenis pajak (`PPN`, `PPh Pasal 21`, `PPh Pasal 22`, `PPh Pasal 23`, `PPh Pasal 4(2)`).
3. **3 Tombol Aksi Strategis di Bilah Atas Admin:**
   * **[📊 Rekonsiliasi Keseluruhan]**: Unduh paket audit BPK/Inspektorat 3 bagian.
   * **[🔒 Kunci Periode]**: Atur tutup buku bulanan (mencegah perubahan mundur).
   * **[📦 Arsip Tahun]**: Pindahkan data tahun anggaran lama ke lembar arsip terpisah.

![Tampilan 7: Dashboard Admin & Radar Kepatuhan 5 Filter](./assets/screenshots/07_dashboard_admin.svg)
*Gambar 4.1: Portal Admin Provinsi dilengkapi 4 tab navigasi, analitik 14 Cabdis, Radar 5 filter, Kunci Periode, dan Rekonsiliasi.*

---

### 4.2 Radar Kepatuhan 5 Filter Cerdas & Kirim Pengingat Massal
Tab **Radar Kepatuhan** menampilkan daftar seluruh sekolah & unit dinas se-Sumut dilengkapi **Filter 5 Kolom Cerdas**:
* **🔎 Cari Sekolah / NPSN**, **🏢 Jenis Unit**, **📍 Cabang Dinas (I–XIV)**, **🏙️ Kabupaten / Kota (*Smart Cascading Filter* — otomatis mengikuti Cabdis terpilih)**, dan **📋 Status Profil**, plus tombol **[✕ Reset Semua Filter]** dan **pilihan jumlah baris tabel (`10` s/d `Semua`)**.
* **Baru di v4.0 — Kirim Pengingat Massal (`🔔 Kirim Pengingat`):** Admin dapat mengirim pesan pengingat resmi langsung ke kotak masuk aplikasi satu sekolah atau hingga **250 sekolah sekaligus** berdasarkan hasil saringan (tersedia template siap pakai seperti *Pengingat Kelengkapan NTPN*, *Pengingat Profil Coretax*, dan *Persiapan Tutup Buku*).

---

### 4.3 Rekap Transaksi, Hapus Massal & Unduh Excel Rapi (.xls)
Tab **Rekap Transaksi** memuat seluruh baris transaksi se-Sumatera Utara:
* **Filter Komprehensif & Retensi 14 Cabdis:** Saring berdasarkan Cabang Dinas I–XIV, Kabupaten/Kota, Jenis Pajak, Sumber Dana, Status NTPN, dan Rentang Tanggal BPP, lengkap dengan **pilihan jumlah baris** (`10 / 20 / 50 / 100 / 200 / Semua`).
* **Edit & Hapus Massal:** Admin dapat mengoreksi data transaksi (baik sekolah maupun unit dinas/E-Katalog), serta mencentang banyak baris untuk **Hapus Massal** transaksi bermasalah.
* **Unduh Excel Rapi (.xls):** Menghasilkan berkas Excel dengan proteksi format teks untuk seluruh angka panjang (NPSN, NIK, Billing, NITKU 22 digit).

---

### 4.4 Tutup Buku Bulanan (Kunci Periode Audit)
Fitur **[🔒 Kunci Periode]** menjaga ketertiban data setelah rekonsiliasi bulanan selesai:
1. Klik **[🔒 Kunci Periode]** di bilah atas Admin (tampil badge jumlah bulan yang sedang dikunci).
2. Pilih tahun dan centang bulan-bulan yang ingin dikunci (misalnya Januari s/d Maret), lalu klik **Simpan Pengaturan Kunci**.
3. **Dampaknya di Sisi Sekolah/Unit:**
   * Operator **tidak dapat lagi** menambah, mengedit nominal, menghapus, atau mengimpor BKU ARKAS pada bulan yang terkunci.
   * **Pengecualian Bijak:** Operator **tetap diizinkan** menggunakan **Susul NTPN Massal** pada bulan terkunci agar setoran pajak tetap bisa dilengkapi, dan **Admin Provinsi** tetap memiliki wewenang koreksi penuh bila ada revisi resmi.

---

### 4.5 Paket Rekonsiliasi Keseluruhan (Audit BPK / Inspektorat) & Arsip Tahun
* **Paket Rekonsiliasi BPK (`[📊 Rekonsiliasi Keseluruhan]`):** Pilih filter Tahun Anggaran (*Semua Tahun*, *2025*, *2026*, *2027*), Cabang Dinas, dan Sumber Dana untuk mengunduh 1 dokumen Excel resmi **3 Bagian**:
  1. **Ringkasan per Cabang Dinas (I–XIV)** — dengan perhitungan rasio kepatuhan akurat (`0,0%` untuk wilayah tanpa transaksi).
  2. **Ringkasan per Sumber Dana** (BOSP Reguler, Kinerja, BPOPP, APBD, DAK).
  3. **Daftar Transaksi Rinci 25 Kolom** siap serah terima pemeriksaan.
* **Arsip Tahun Anggaran (`[📦 Arsip Tahun]`):** Memindahkan transaksi tahun anggaran sebelumnya ke lembar arsip khusus (*ARSIP REKAP PAJAK [Tahun]*) secara aman agar database tahun berjalan tetap ringan dan cepat.

---

### 4.6 Pengelolaan Akun Pengguna & Keamanan Sesi
Tab **Akun** dilengkapi pencarian cepat, pilihan jumlah baris, dan kendali penuh:
* Tambah akun baru, edit nama operator, aktifkan/nonaktifkan akun, reset kata sandi, dan hapus akun (dengan proteksi agar Admin tidak dapat menghapus akunnya sendiri).
* **[⚡ Generate Akun Sekolah Massal]:** Membuatkan akun beserta kata sandi awal acak bagi seluruh sekolah baru yang belum memiliki akun hanya dengan 1 klik.
* **Keamanan Sesi Otomatis & Log Audit:** Setiap kali Admin menonaktifkan akun atau mereset kata sandi, sesi login lama pengguna tersebut **langsung terputus seketika**. Seluruh aktivitas penting Admin juga otomatis tercatat di lembar **Log Admin** lengkap dengan waktu WIB dan detailnya.

---

## BAB V: PANDUAN SINGKAT ATURAN PAJAK BELANJA

### 5.1 Tabel Ringkas Jenis Pajak & Kapan Harus Dipotong

| Jenis Pajak | Dikenakan Pada Transaksi Apa? | Tarif Pajak | Keterangan Penting bagi Bendahara |
|---|---|:---:|---|
| **PPN (11%)** | Pembelian barang / ATK / komputer / perlengkapan toko di luar SIPLah. | **$11\%$**<br>$\text{Nilai} \times \frac{11}{111}$ | **Hanya dipotong jika belanja $>$ Rp 2.000.000** dan toko berstatus PKP. Jika belanja $\le$ Rp 2.000.000, **bebas potong bendahara**. |
| **PPh Pasal 22** | Pembelian barang non-BOS (misal dana APBD). | **$1,5\%$** | 🚨 **PENTING: Belanja barang dari dana BOSP (BOS Reguler & BOS Kinerja) BEBAS PPh 22** (nilai setor Rp 0). |
| **PPh Pasal 21** | Pembayaran honor, narasumber rapat/workshop, uang saku kegiatan, atau upah kerja. | **PNS: 0% / 5% / 15%**<br>Non-PNS: **5%** | • PNS Gol I & II = **0% (Bebas)**<br>• PNS Gol III = **5%**<br>• PNS Gol IV = **15%**<br>• Bukan PNS/Narasumber Luar = **5%** |
| **PPh Pasal 23** | Jasa katering / makan minum rapat, jasa servis komputer / AC, sewa alat / genset / tenda. | **$2\%$** | Dihitung $2\%$ dari nilai bruto jasa atau biaya katering (tanpa melihat batasan Rp 2 juta). |
| **PPh Final 4(2)** | Sewa tanah, gedung, ruko, aula pertemuan, atau pekerjaan fisik bangunan/rehab sekolah. | **$10\%$** (Sewa Tanah/Gedung) | Dipotong $10\%$ dari biaya sewa. |

---

### 5.2 Perbedaan Penting Belanja SIPLah vs Toko Langsung

```mermaid
flowchart TD
    Belanja[Transaksi Pengadaan Sekolah] --> Jalur{Di Mana Belanjanya?}
    
    Jalur -->|Marketplace SIPLah| Siplah[🛍️ Belanja Lewat SIPLah]
    Siplah --> SiplahAction[• Pajak dipungut otomatis oleh SIPLah<br>• Nilai Setor Bendahara: Rp 0<br>• Cukup masukkan Nomor Invoice<br>• NPWP Opsional, TANPA Billing & NTPN]
    
    Jalur -->|Toko / Penyedia Langsung| Toko[🏪 Belanja Toko Langsung]
    Toko --> TokoAction[• Bendahara wajib pungut & setor mandiri<br>• Gunakan Kalkulator Pajak Otomatis<br>• Buat Kode Billing 15 digit di DJP<br>• Setor ke Bank/Pos lalu input NTPN 16 karakter]
```

---

### 5.3 Daftar Jumlah Digit Penting yang Wajib Pas
Untuk mencegah kesalahan administratif saat pelaporan dan pemeriksaan, SAJAK memasang pengunci jumlah digit otomatis:
* **NPSN Sekolah:** Tepat **8 angka** (contoh: `10210455`).
* **NIK KTP Pejabat:** Tepat **16 angka** (Kepala Sekolah, Bendahara, KPA, PPTK, BPP).
* **NIP Pejabat Dinas:** Tepat **18 angka** (format NIP BKN).
* **NITKU Sub Unit Coretax:** **16 s/d 22 angka** (sesuai ketetapan Coretax DJP).
* **NPWP Toko / Rekanan:** **15 atau 16 angka** (opsional khusus belanja SIPLah / E-Katalog).
* **Nomor Billing Pajak:** Tepat **15 angka** (khusus belanja di luar SIPLah / E-Katalog).
* **Nomor NTPN:** Tepat **16 karakter huruf & angka** dari Bukti Penerimaan Negara (BPN).

---

## BAB VI: TANYA JAWAB & SOLUSI KENDALA (FAQ)

#### 1. "Mengapa muncul pesan 'Sesi login telah berakhir'?"
* **Penyebab:** Demi keamanan data keuangan, sesi aktif berlaku selama 6 jam sejak login (atau jika Admin baru saja mereset kata sandi akun Anda).
* **Solusi:** Cukup login kembali dengan NPSN dan kata sandi Anda. Tenang, draf formulir yang sedang Anda ketik tetap aman tersimpan di perangkat.

#### 2. "Saya belanja buku di SIPLah seharga Rp 15 juta, berapa pajak yang harus saya setorkan?"
* **Jawab:** **Rp 0 (Nol Rupiah)**. Sesuai PMK 58/2022, pajak belanja SIPLah sudah dipungut langsung oleh sistem marketplace. Di SAJAK, pilih jalur *Belanja Melalui SIPLah*, masukkan nilai belanja dan **Nomor Invoice** pesanan SIPLah Anda. Anda tidak perlu membuat billing maupun menyetor ke bank.

#### 3. "Mengapa saya tidak bisa menginput atau mengedit transaksi pada bulan tertentu?"
* **Penyebab:** Bulan tersebut sedang dikunci (**Tutup Buku**) oleh Admin Provinsi karena proses rekonsiliasi bulanan sudah ditutup.
* **Solusi:** Jika Anda hanya ingin melengkapi **nomor NTPN**, gunakan fitur **Susul NTPN Massal** (tetap diizinkan). Namun jika memang ada revisi nominal mendesak, hubungi Admin Keuangan Provinsi atau Cabang Dinas Anda.

#### 4. "Muncul peringatan 'Terdeteksi Transaksi Serupa / Duplikat', apa yang harus dilakukan?"
* **Jawab:** Itu adalah fitur **Pelindung Data Ganda** agar kuitansi yang sama tidak terinput 2 kali. Periksa kembali apakah transaksi tersebut sudah pernah masuk di tab *Riwayat Pajak*. Jika memang benar ada 2 kuitansi berbeda dengan nominal dan toko yang sama pada tanggal tersebut, Anda dapat menekan **Tetap Simpan**.

#### 5. "Saat klik link bukti dokumen, muncul tulisan 'Access Denied' / Minta Izin Akses?"
* **Penyebab:** Pengaturan privasi berkas di Google Drive bendahara masih berstatus *Dibatasi (Restricted)*.
* **Solusi:** Buka file di Google Drive → klik **Bagikan (Share)** → ubah *Akses umum* menjadi **"Siapa saja yang memiliki link" (*Viewer / Pengamat*)**.

#### 6. "Tabel terasa terlalu panjang halaman demi halaman, apakah bisa langsung melihat banyak data sekaligus?"
* **Jawab:** Bisa! Pada bagian atas setiap tabel (Riwayat Pajak, Monitoring Cabdis, Rekap Transaksi, Radar Kepatuhan, dan Akun) kini tersedia pilihan **`Tampilkan:`** untuk memilih `10`, `20`, `50`, `100`, `200`, atau **`Semua`** baris sekaligus.

#### 7. "Apakah SAJAK bisa dipakai di HP bendahara?"
* **Jawab:** Sangat bisa! Buka `https://sajak-disdik.provsu.workers.dev` di browser HP, lalu ketuk **[📲 Pasang Aplikasi SAJAK di Perangkat]** agar ikon SAJAK terpasang di layar utama HP Anda dan seluruh tabel otomatis menyesuaikan layar ponsel.

---

## BAB VII: CARA MEMPERBARUI FOTO TAMPILAN SISTEM

Buku panduan ini dilengkapi gambar ilustrasi sistem di folder `./assets/screenshots/`. Jika administrator ingin mengganti gambar dengan tangkapan layar terbaru:
1. Buka aplikasi SAJAK pada menu yang ingin difoto lalu gunakan **`Windows + Shift + S`** (*Snipping Tool*).
2. Simpan ke folder `assets/screenshots/` dengan nama berkas standar (`01_halaman_login` s/d `07_dashboard_admin`).
3. Jalankan ulang pembuatan PDF buku panduan agar seluruh gambar otomatis diperbarui.

---

> **Pemerintah Provinsi Sumatera Utara — Dinas Pendidikan**  
> *Subbagian Keuangan dan Program*  
> Jalan Teuku Cik Ditiro No. 1-D, Medan, Sumatera Utara  
> **Aplikasi SAJAK (Sistem Rekapitulasi Pajak Coretax)** • Portal: `https://sajak-disdik.provsu.workers.dev` • **Versi Panduan: 4.0 (Pembaruan Lengkap Desember 2026)**
