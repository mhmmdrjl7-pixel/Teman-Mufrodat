# Game Kuis Bahasa Arab: Mufrodat Hewan

Game ini dibuat untuk siswa kelas 3 MI. Game berjalan di browser tanpa instal aplikasi.

## File

- `index.html`: halaman siswa.
- `teacher.html`: halaman guru.
- `style.css`: desain tampilan.
- `questions.js`: data soal.
- `script.js`: logika game siswa.
- `teacher.js`: logika halaman guru.
- `firebase-config.js`: pengaturan password guru dan Firebase.

## Cara menjalankan lokal

1. Ekstrak folder.
2. Buka `index.html` di browser.
3. Klik Mulai Bermain.
4. Isi nama siswa.
5. Jawab semua soal.
6. Buka `teacher.html` untuk melihat hasil lokal.
7. Password awal guru: `guru123`.

## Mengganti soal

Buka `questions.js`, lalu ubah isi array `QUESTIONS`.

Format satu soal:

```js
{
  question: "Pertanyaan di sini",
  options: ["A", "B", "C", "D"],
  correctIndex: 0,
  explanation: "Penjelasan singkat."
}
```

`correctIndex` dimulai dari 0.

- 0 = A
- 1 = B
- 2 = C
- 3 = D

## Mengganti password guru

Buka `firebase-config.js`, lalu ubah:

```js
const TEACHER_PASSWORD = "guru123";
```

Contoh:

```js
const TEACHER_PASSWORD = "arabmi2026";
```

## Menghubungkan Firebase

1. Buka Firebase Console.
2. Buat project baru.
3. Tambahkan aplikasi Web.
4. Salin konfigurasi Firebase.
5. Buka `firebase-config.js`.
6. Ubah `USE_FIREBASE` menjadi `true`.
7. Ganti isi `firebaseConfig` sesuai project Firebase.
8. Aktifkan Firestore Database.
9. Buat aturan sementara untuk uji coba.

Contoh aturan uji coba. Jangan gunakan untuk produksi jangka panjang.

```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /hasil_mufrodat_hewan/{document} {
      allow read, write: if true;
    }
  }
}
```

Untuk penggunaan sungguhan, gunakan Firebase Authentication dan batasi akses guru.

## Upload ke GitHub Pages

1. Buat repository baru di GitHub.
2. Upload semua file ke repository.
3. Buka Settings.
4. Pilih Pages.
5. Pada Source, pilih Deploy from a branch.
6. Pilih branch `main` dan folder `/root`.
7. Klik Save.
8. Tunggu sampai GitHub memberi link website.

## Membagikan link ke siswa

Bagikan link `index.html` dari GitHub Pages. Contoh:

```txt
https://username.github.io/nama-repository/
```

Halaman guru berada di:

```txt
https://username.github.io/nama-repository/teacher.html
```
