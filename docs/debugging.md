# Dokumentasi Debugging & Perbaikan Bug

## 1. Masalah Layout Responsif (Responsive Layout)

### Masalah

Navigation bar dan kartu dashboard tidak tampil dengan benar di perangkat mobile (HP).

- **Gejala**: Tampilan melebar ke samping (horizontal overflow), kartu terlihat sangat kecil, dan tombol menu hamburger tidak berfungsi.
- **Penyebab**: Penggunaan lebar tetap (fixed width) pada CSS dan kurangnya media query.

### Solusi

- Menerapkan `max-width: 100vw` untuk container mobile.
- Mengubah grid menjadi `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))` agar kartu menyesuaikan lebar layar.
- Menambahkan komponen hamburger menu yang layak dan overlay untuk mobile.

### Screenshot

_(Masukkan screenshot layout mobile yang sudah diperbaiki di sini)_

---

## 2. Konflik Layering (Z-Index) Dropdown

### Masalah

Filter dropdown kustom di halaman Rooms tertutup oleh kartu ruangan di bawahnya.

- **Gejala**: Saat memilih filter, menu dropdown terpotong atau tertutup elemen lain.
- **Penyebab**: Kartu ruangan memiliki `stacking context` (tumpukan layer) yang lebih tinggi daripada bar filter.
- **Error**: Ketidaksesuaian nilai `z-index`.

### Solusi

- Meningkatkan `z-index` pada `.select-options` menjadi 100.
- Menambahkan `position: relative; z-index: 50` pada container `.filters-bar` agar berada di atas konten lainnya.

### Screenshot

_(Masukkan screenshot dropdown yang sudah berfungsi normal di sini)_

---

## 3. Error Koneksi API (CORS)

### Masalah

Frontend tidak bisa berkomunikasi dengan Backend saat awal setup.

- **Gejala**: Muncul "Network Error" atau blokir kebijakan CORS di console browser.
- **Penyebab**: Backend belum mengizinkan _origin_ (asal domain) dari frontend untuk mengakses data.

### Solusi

- Menginstall middleware `cors` di Express.js.
- Mengkonfigurasi `app.use(cors())` di file `app.js` backend.

### Screenshot

_(Masukkan screenshot tab Network yang menampilkan respon 200 OK)_

---

## 4. Debugging Middleware & Autentikasi

### Masalah

Route halaman Admin bisa diakses oleh mahasiswa biasa.

- **Gejala**: Mahasiswa yang login bisa melihat tab "Admin" di navigasi.
- **Penyebab**: Kesalahan logika pada store `auth.js` atau kurangnya pengecekan `role` di sisi backend.

### Solusi

- Membuat properti computed `isAdmin` di `AppNavbar.vue` untuk menyembunyikan menu secara visual.
- Menambahkan middleware `verifyToken` dan `isAdmin` di setiap route backend yang sensitif.
