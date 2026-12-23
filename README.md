# Daffa Ayyasy — Portfolio

Website portofolio pribadi, tayang di <https://www.daffaayyasy.online/>. Dibuat dengan Next.js (App Router), TypeScript, dan CSS tanpa library UI.

## Menjalankan di lokal

~~~bash
npm install
npm run dev
~~~

Buka <http://localhost:3000>.

| Perintah | Kegunaan |
| --- | --- |
| `npm run lint` | Mengecek kode dengan ESLint |
| `npm run build` | Build production, sekaligus mengecek tipe |
| `npm run start` | Menjalankan hasil build |
| `node scripts/generate-cv.mjs` | Membuat ulang kedua PDF CV |

## Mengubah isi

| Yang diubah | Berkas |
| --- | --- |
| Profil, pengalaman, skill, proyek, pendidikan, sertifikat | `src/content/portfolio-content.json` |
| Studi kasus Internal Audit | `src/content/internal-audit-case-study.ts` |
| CV Inggris dan Indonesia | `scripts/generate-cv.mjs`, lalu jalankan skripnya |
| Alamat website, menu, tautan CV, dan nomor telepon untuk tombol panggil | `src/content/portfolio.ts` |

Hal yang perlu diingat:

- Website menampilkan bagian `en` dari `portfolio-content.json`. Bagian `id` belum ditampilkan, tetapi ikut diperbarui supaya isinya tetap sama.
- Isi CV terpisah dari isi website. Kalau pengalaman berubah, ubah keduanya.
- Logo pengalaman diatur lewat `logo` di tiap entri.
- Gambar kartu proyek diatur lewat `previewImage` (berkas di `public/images`) atau `previewVisual` (ilustrasi di `src/components/project-visuals.tsx`).
- Tombol di kartu proyek muncul kalau `repoUrl` atau `caseStudyUrl` diisi.
- Skill baru memakai ikon umum sampai logonya ditambahkan ke `public/skills` dan didaftarkan di `src/components/sections/skills-section.tsx`.

`generate-cv.mjs` memakai Google Chrome yang terpasang. Kalau Chrome tidak ditemukan, isi `CHROME_PATH` dengan lokasinya.

## Struktur

~~~text
public/            gambar, logo skill, PDF CV, dan sertifikat
scripts/           pembuat PDF CV
src/app/           halaman, metadata, gambar pratinjau, robots, sitemap, dan CSS global
src/components/    komponen dan section halaman
src/content/       semua teks dan data
~~~

Untuk teks dan ikon ungu di latar gelap, pakai `--accent-text`. `--accent` hanya untuk isi tombol, garis, dan cahaya, karena kontrasnya kurang untuk teks. Ukuran teks terkecil adalah 12px (`0.75rem`).

## Menayangkan

Push ke `main` langsung diperbarui ke website publik oleh Vercel. Kerjakan perubahan di branch, jalankan lint dan build, cek di lokal, baru gabungkan ke `main`.

Repo ini publik. Jangan memasukkan data perusahaan, tangkapan layar sistem internal, atau kredensial.

Rencana awal pembuatan website ada di [`ROADMAP.md`](ROADMAP.md).
