# Form Builder - Local Setup Guide

Panduan ini akan membantu Anda menjalankan project Form Builder di mesin lokal Anda tanpa menggunakan Docker.

## Prasyarat

Pastikan Anda telah menginstal perangkat lunak berikut di komputer Anda:
- **Go** (versi 1.23 atau terbaru)
- **Node.js** (versi 18 atau terbaru) dan **npm**
- **PostgreSQL** (tersedia dan berjalan di komputer Anda)

---

## 1. Persiapan Database (PostgreSQL)

Secara default, aplikasi mengharapkan database dengan konfigurasi berikut:
- **Host**: `localhost`
- **Port**: `5432`
- **User**: `user`
- **Password**: `password`
- **Database Name**: `formbuilder`

**Langkah-langkah:**
1. Buka PostgreSQL (menggunakan pgAdmin, DBeaver, atau terminal `psql`).
2. Buat user dan database baru dengan kredensial di atas, atau sesuaikan file `.env` di folder `backend` jika Anda menggunakan kredensial yang berbeda.
   ```sql
   CREATE USER "user" WITH PASSWORD 'password';
   CREATE DATABASE formbuilder;
   GRANT ALL PRIVILEGES ON DATABASE formbuilder TO "user";
   ```

---

## 2. Menjalankan Backend (Go)

Backend menggunakan Go dan Gin Framework. File `.env` sudah disiapkan di folder `backend`.

1. Buka terminal baru dan masuk ke folder `backend`:
   ```bash
   cd backend
   ```
2. Unduh dan rapikan semua dependensi:
   ```bash
   go mod tidy
   ```
3. Jalankan server backend:
   ```bash
   go run cmd/server/main.go
   ```
4. Backend akan berjalan di `http://localhost:8080`.
   *(Catatan: Aplikasi akan otomatis melakukan migrasi database saat pertama kali dijalankan).*

---

## 3. Menjalankan Frontend (Next.js)

Frontend dibangun menggunakan Next.js. File `.env.local` sudah disiapkan di folder `frontend` untuk mengarahkan API ke backend lokal.

1. Buka terminal baru (biarkan terminal backend tetap berjalan) dan masuk ke folder `frontend`:
   ```bash
   cd frontend
   ```
2. Instal semua dependensi frontend:
   ```bash
   npm install
   ```
3. Jalankan server frontend dalam mode development:
   ```bash
   npm run dev
   ```
4. Buka browser dan akses frontend di `http://localhost:3000`.

---

## Troubleshooting

- **Database Error di Backend**: Pastikan PostgreSQL sudah berjalan dan kredensial di `backend/.env` sesuai dengan konfigurasi PostgreSQL Anda.
- **CORS Error**: Pastikan URL di `frontend/.env.local` (`NEXT_PUBLIC_API_URL`) benar-benar mengarah ke URL backend (`http://localhost:8080`).
