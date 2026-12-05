# Panduan Manajemen Repositori GitHub

Gunakan dokumen ini sebagai panduan praktik pengelolaan repository CampusHub.

## 1. Repository
- Nama repository: `manajemen-data-mahasiswa`
- Deskripsi: `Aplikasi web sederhana untuk manajemen data mahasiswa menggunakan HTML, CSS, dan JavaScript.`
- Visibility: Public (atau Private sesuai instruksi dosen)
- Tambahkan `README.md` dan `.gitignore`.

## 2. Label yang disarankan
Buat label berikut melalui menu **Issues → Labels → New label**:
| Label | Warna | Kegunaan |
|---|---|---|
| `bug` | merah | Kesalahan atau fitur yang tidak berjalan |
| `enhancement` | ungu | Peningkatan fitur |
| `documentation` | biru | Perbaikan dokumentasi |
| `task` | hijau | Pekerjaan pengembangan |

## 3. Issue yang disarankan
Buat melalui menu **Issues → New issue**. Isi judul dan deskripsi berikut.

### Issue 1 — Membuat dashboard data mahasiswa
Deskripsi: Membuat halaman dashboard yang menampilkan ringkasan jumlah mahasiswa, program studi, dan angkatan terbaru.
Label: `task`

### Issue 2 — Menambahkan fitur CRUD mahasiswa
Deskripsi: Menambahkan fungsi tambah, edit, dan hapus data mahasiswa agar data dapat dikelola melalui aplikasi.
Label: `enhancement`

### Issue 3 — Menambahkan fitur pencarian
Deskripsi: Menambahkan pencarian berdasarkan nama, NPM, program studi, dan angkatan.
Label: `enhancement`

### Issue 4 — Menyusun dokumentasi proyek
Deskripsi: Menjelaskan tujuan proyek, fitur, teknologi, struktur folder, dan cara menjalankan aplikasi pada README.
Label: `documentation`

### Issue 5 — Memvalidasi NPM agar tidak duplikat
Deskripsi: Mencegah pengguna menyimpan dua data mahasiswa dengan NPM yang sama.
Label: `bug` atau `enhancement`

## 4. Contoh Commit
Gunakan pesan commit yang menjelaskan perubahan:
- `chore: inisialisasi repository CampusHub`
- `feat: menambahkan dashboard mahasiswa`
- `feat: menambahkan fitur CRUD mahasiswa`
- `feat: menambahkan pencarian data mahasiswa`
- `docs: menambahkan dokumentasi proyek`

## 5. Langkah Commit dan Push dari VS Code
Buka Terminal di VS Code, lalu jalankan:

```bash
git init
git add .
git commit -m "chore: inisialisasi repository CampusHub"
git branch -M main
git remote add origin https://github.com/USERNAME/manajemen-data-mahasiswa.git
git push -u origin main
```

Ganti `USERNAME` dengan username GitHub milik sendiri. Jika repository sudah memiliki remote, periksa dengan `git remote -v` dan jangan menambahkan remote yang sama dua kali.

Untuk perubahan berikutnya:

```bash
git status
git add .
git commit -m "feat: deskripsi perubahan"
git push
```

## 6. Bukti pengerjaan yang dapat disiapkan
1. Halaman repository GitHub yang menampilkan nama dan file proyek.
2. Halaman Issues yang menampilkan Issue yang dibuat.
3. Halaman Labels yang menampilkan label proyek.
4. Riwayat Commits yang menampilkan pesan commit.
5. Terminal VS Code setelah perintah `git push` berhasil.

## 7. Alur kerja singkat
Buat Issue → kerjakan perubahan pada kode → uji aplikasi → `git add` → `git commit` → `git push` → periksa hasil di GitHub.
