Projek Magang
perancangan aplikasi penjualan produk emping berbasis web menggunakan next.js dan node.js

| Teknologi         | Keterangan                     |
| ----------------- | ------------------------------ |
| Next.js           | Framework React untuk frontend |
| Node.js + Express | Backend API sederhana          |
| Prisma ORM        | Manajemen database (MySQL)     |
| MySQL             | Database                       |
| Tailwind CSS      | Styling frontend               |

<p>1. File `.env` di Direktori Root, isi konfigurasi: `username` dan `password` dengan kredensial MySQL lokal</p>

```
DATABASE_URL="mysql://root:sepakbola>123@localhost:3306/db_ecommerce_kressmping"
NEXTAUTH_SECRET=12D16C923BA17672F89B18C1DB22A
NEXTAUTH_URL=http://localhost:3000
```

<p>2. File .env di Folder server/ file .env  berisi konfigurasi database yang sama</p>

```
DATABASE_URL="mysql://username:sepakbola>123@localhost:3306/db_ecommerce_kressmping"
```

<p>3. Migrasi Database Prisma. Pastikan berada di dalam folder server/, lalu jalankan: npx prisma migrate dev</p>

<p>4. Jalankan Server Backend server/, lalu jalankan backend: node app.js "Jangan tutup terminal ini karena backend harus tetap berjalan"</p>

<p>5. Jalankan Frontend Buka terminal baru, pastikan berada di direktori root proyek, lalu jalankan: npm run dev</p>

<p>6. Akses Aplikasi, Setelah backend dan frontend berjalan, buka browser dan akses: http://localhost:3000</p>

<p>7. Akses halaman admin, Register dan masuk terlebih dahulu seperti biasa -> setelah berhasil akun terdaftar -> ubah role melalui database(prisma studio) -> role user(default) ganti "admin" -> ganti langsung pada tulisan "user". Kembali ke browser -> pada URL http://localhost:3000 -> ditambahkan /admin -> menjadi http://localhost:300/admin </p>

ID Pesanan(UUID) secara otomatis dihasilkan oleh Prisma. lalu langsung disimpan ke dalam tabel customer_order Menjadi primary key dan referensi utama untuk relasi. UUID Dikirim Balik ke Frontend. Frontend menerima data ini dan menyimpan UUID ke dalam state/modal instruksi pembayaran

Database berjalan di port 3306
