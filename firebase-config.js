// ===============================
// PENGATURAN UTAMA GAME
// ===============================

// Ganti password ini sesuai kebutuhan guru.
// Catatan: ini hanya keamanan sederhana untuk kelas kecil.
// Untuk keamanan serius, gunakan Firebase Authentication dan aturan Firestore yang ketat.
const TEACHER_PASSWORD = "guru123";

// Nama koleksi di Firestore.
const FIREBASE_COLLECTION = "hasil_mufrodat_hewan";

// Ubah menjadi true jika Firebase sudah disiapkan.
const USE_FIREBASE = false;

// Isi konfigurasi dari Firebase Console jika USE_FIREBASE = true.
// Contoh data di bawah hanya placeholder. Jangan dipakai langsung.
const firebaseConfig = {
  apiKey: "ISI_API_KEY",
  authDomain: "ISI_PROJECT_ID.firebaseapp.com",
  projectId: "ISI_PROJECT_ID",
  storageBucket: "ISI_PROJECT_ID.appspot.com",
  messagingSenderId: "ISI_MESSAGING_SENDER_ID",
  appId: "ISI_APP_ID"
};

// Kode di bawah membuat Firebase aktif jika konfigurasi sudah benar.
let db = null;

function isFirebaseReady() {
  return (
    USE_FIREBASE === true &&
    typeof firebase !== "undefined" &&
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.startsWith("ISI_") &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.startsWith("ISI_")
  );
}

try {
  if (isFirebaseReady()) {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
  }
} catch (error) {
  console.warn("Firebase belum aktif:", error);
  db = null;
}
