# Product Requirements Document (PRD) - Form Builder System

## 1. Project Overview

**Form Builder** adalah platform berbasis web yang memungkinkan pengguna untuk merancang tata letak dokumen (Layout Builder) secara dinamis dan mengisi data berdasarkan template tersebut. Sistem ini mendukung elemen statis (teks/instruksi) dan elemen input data.

- **Frontend:** Next.js 14+ (App Router), Tailwind CSS 3, shadcn/ui.
- **Backend:** Golang (Gin/Echo/Fiber).
- **Database:** PostgreSQL (JSONB Support).

---

## 2. Fitur Utama

### 2.1 Autentikasi User

- Login & Register menggunakan email dan password.
- Keamanan berbasis JWT (JSON Web Token) yang dikirim melalui Header/Cookie.

### 2.2 Template Form (Layout Builder)

Modul untuk mendesain "Cetak Biru" atau susunan dokumen.

- **CRUD Template:** Membuat, membaca, memperbarui, dan menghapus template.
- **Dynamic Elements:**
  - **Statis:** Heading (H1, H2, H3), Paragraph (untuk kalimat/instruksi), Separator.
  - **Input:** Text, Number, Date, Textarea, Select.
- **JSON-Based Storage:** Seluruh tata letak disimpan dalam satu kolom `structure` bertipe JSONB.

### 2.3 Management Document

Proses pengisian data asli berdasarkan template.

- **Dynamic Renderer:** Frontend secara otomatis merender UI berdasarkan JSON dari template.
- **Privacy:** Dokumen hanya bisa diakses oleh pemilik (`user_id`).
- **Data Persistence:** Hasil input disimpan dalam format JSONB agar fleksibel mengikuti perubahan template.

---

## 3. Arsitektur Database (PostgreSQL)

### Tabel: `users`

| Kolom      | Tipe      | Deskripsi       |
| :--------- | :-------- | :-------------- |
| `id`       | `UUID`    | Primary Key     |
| `email`    | `VARCHAR` | Unique, Indexed |
| `password` | `VARCHAR` | Hashed (Bcrypt) |

### Tabel: `form_templates`

| Kolom        | Tipe        | Deskripsi                            |
| :----------- | :---------- | :----------------------------------- |
| `id`         | `UUID`      | Primary Key                          |
| `user_id`    | `UUID`      | Pembuat template                     |
| `title`      | `VARCHAR`   | Nama Template (e.g. Form Izin Kerja) |
| `structure`  | `JSONB`     | Array objek urutan elemen (Dinamis)  |
| `created_at` | `TIMESTAMP` | Waktu pembuatan                      |

### Tabel: `documents`

| Kolom         | Tipe        | Deskripsi                    |
| :------------ | :---------- | :--------------------------- |
| `id`          | `UUID`      | Primary Key                  |
| `template_id` | `UUID`      | Relasi ke Template           |
| `user_id`     | `UUID`      | Pemilik/Pengisi dokumen      |
| `content`     | `JSONB`     | Data nilai input (Key-Value) |
| `created_at`  | `TIMESTAMP` | Waktu submit                 |

---

## 4. Struktur Data Dinamis (Contoh JSON)

### Struktur Template (`form_templates.structure`)

```json
[
  { "id": "h1-unique", "type": "heading", "content": "Judul Dokumen" },
  {
    "id": "p1-unique",
    "type": "paragraph",
    "content": "Harap isi formulir ini sebelum batas waktu."
  },
  {
    "id": "in-name",
    "type": "input_text",
    "label": "Nama Lengkap",
    "required": true
  },
  { "id": "sep-1", "type": "separator" },
  { "id": "in-date", "type": "input_date", "label": "Tanggal Kejadian" }
]
```
