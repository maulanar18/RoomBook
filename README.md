# 📚 RoomBook - Smart Campus Room Booking System

---
![Home Page](/docs/screenshoot/landing-page/homepage.png)
---

> **Project UAS Pemrograman Web Lanjut**
>
> Sistem peminjaman ruangan kampus berbasis web yang responsif, dinamis, dan terintegrasi.
> Dibangun dengan arsitektur **Client-Server** memisahkan Frontend (Vue.js) dan Backend (Node.js/Express).

---

## 🚀 Fitur Utama

### 1. 🔐 Role-Based Access Control (RBAC)

- **Mahasiswa**: Login, cari ruangan, booking ruangan, scan QR Code, lihat history.
- **Admin**: Dashboard statistik, kelola ruangan (CRUD), kelola user, approval/rejection booking.

### 2. 📱 Responsive & Modern UI

- Layout fleksibel (Grid/Flexbox) yang menyesuaikan Desktop, Tablet, dan Mobile.
- **Glassmorphism Design** dengan animasi halus (entry animations, hover effects).
- **Interactive Components**: Custom Dropdown, Modal, Floating Marquee, 3D Hero Graphic.

### 3. ⚡ Core Functionality

- **Real-time Availability**: Status ruangan (Available/Booked) selalu update.
- **Smart Filtering**: Pencarian ruangan berdasarkan nama, lokasi, dan kapasitas.
- **No-Overlap Logic**: Sistem otomatis menolak booking jika jadwal bentrok.
- **QR Code Check-in**: Generate QR Code unik untuk setiap booking yang disetujui.

---

## 🛠️ Tech Stack

### Frontend

- **Framework**: Vue.js 3 (Composition API)
- **State Management**: Pinia (Store Auth, Rooms, Bookings)
- **Styling**: Vanilla CSS (CSS Variables, Flexbox, Grid) - _No CSS Frameworks used_
- **HTTP Client**: Axios (dengan Interceptors untuk JWT)
- **Routing**: Vue Router

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: Prisma (Prepared Statements untuk keamanan)
- **Security**: JWT Authentication, bcrypt hashing, CORS enabled

---

## 📝 Pemenuhan Syarat UAS

Project ini telah memenuhi seluruh kriteria soal UAS:

| Kriteria              | Implementasi di Project                                           | Status   |
| --------------------- | ----------------------------------------------------------------- | -------- |
| **HTML & CSS**        | Semantic HTML5, CSS Grid/Flexbox, Tampilan Rapi & Konsisten       | ✅ |
| **JS DOM & Validasi** | Form validasi, logika `localStorage` history, Error handling      | ✅ |
| **Fetch API**         | `Axios` service terpusat, Load data JSON, Search & Filter dinamis | ✅ |
| **Backend API**       | Node.js Express, Routing modular, Response JSON standar           | ✅ |
| **localStorage**      | Menyimpan Token JWT & **Riwayat Pencarian** user                  | ✅ |
| **Integrasi FE-BE**   | Dashboard real-time, Dropdown dinamis dari API                    | ✅ |
| **Debugging**         | Dokumentasi lengkap di `docs/debugging.md`                        | ✅ |
| **BONUS**             | Upload Gambar, Pagination, Auth, Chart Statistik (Admin)          | 🌟 BONUS |

---

## 📂 Struktur Project

```
room-booking-system/
├── backend/              # Server Side Code
│   ├── src/
│   │   ├── controllers/  # Logika bisnis (CRUD)
│   │   ├── routes/       # Definisi endpoint API
│   │   ├── middlewares/  # Auth & Validation
│   │   └── services/     # Database queries (Prisma)
│   └── prisma/           # Schema Database
│
├── frontend/             # Client Side Code
│   ├── src/
│   │   ├── views/        # Halaman (Dashboard, Rooms, Admin)
│   │   ├── components/   # Komponen Reusable (Navbar, Card)
│   │   ├── stores/       # State Management (Pinia)
│   │   └── assets/       # CSS & Images
│   └── index.html
│
└── docs/                 # Dokumentasi Tambahan
    └── debugging.md      # Screenshot error & solusi
```

---

## 💻 Cara Install & Menjalankan

### Prasyarat

- Node.js (v16+)
- MySQL
- Git

### 1. Setup Backend

```bash
cd backend
npm install

# Setup Environment
cp .env.example .env
# Edit .env sesuaikan dengan database MySQL lokal Anda
# DATABASE_URL="mysql://root:@localhost:3306/roombook_db"

# Migrasi Database
npx prisma migrate dev --name init

# Jalankan Seeder (Data Awal Admin/User/Room)
node src/utils/seed.js

# Jalankan Server
npm run dev
# Server berjalan di http://localhost:3000
```

### 2. Setup Frontend

```bash
cd frontend
npm install

# Jalankan Client
npm run dev
# Website berjalan di http://localhost:5173
```

---

## 🔗 Dokumentasi API

Base URL: `http://localhost:3000/api`

- `POST /auth/login` - Masuk sistem
- `POST /auth/register` - Daftar akun baru
- `GET /rooms` - Ambil daftar ruangan (filter support)
- `POST /bookings` - Buat booking baru
- `GET /bookings/my-bookings` - History user

---

> Dibuat oleh **Mohamad Maulana Rizky/2025806010** untuk Ujian Akhir Semester.
