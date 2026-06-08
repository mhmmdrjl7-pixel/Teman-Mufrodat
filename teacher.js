// ===============================
// SCRIPT HALAMAN GURU
// ===============================

const LOCAL_STORAGE_KEY = "hasilKuisMufrodatHewan";

const teacherLogin = document.getElementById("teacher-login");
const teacherDashboard = document.getElementById("teacher-dashboard");
const passwordInput = document.getElementById("teacher-password");
const loginBtn = document.getElementById("login-btn");
const loginWarning = document.getElementById("login-warning");
const resultTableBody = document.getElementById("result-table-body");
const emptyMessage = document.getElementById("empty-message");
const refreshBtn = document.getElementById("refresh-btn");
const exportBtn = document.getElementById("export-btn");
const clearLocalBtn = document.getElementById("clear-local-btn");
const logoutBtn = document.getElementById("logout-btn");
const storageInfo = document.getElementById("storage-info");

let currentResults = [];

function showDashboard() {
  teacherLogin.classList.remove("active");
  teacherDashboard.classList.add("active");
  loadResults();
}

function loginTeacher() {
  const password = passwordInput.value.trim();

  if (password !== TEACHER_PASSWORD) {
    loginWarning.textContent = "Password salah. Silakan coba lagi.";
    return;
  }

  loginWarning.textContent = "";
  sessionStorage.setItem("teacherLoggedIn", "true");
  showDashboard();
}

async function loadResults() {
  resultTableBody.innerHTML = "";
  emptyMessage.textContent = "Memuat data...";

  try {
    if (db) {
      storageInfo.textContent = "Sumber data: Firebase Firestore.";
      const snapshot = await db.collection(FIREBASE_COLLECTION).orderBy("createdAt", "desc").get();
      currentResults = snapshot.docs.map((doc) => doc.data());
    } else {
      storageInfo.textContent = "Sumber data: demo lokal browser ini.";
      currentResults = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) || [];
      currentResults.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    renderTable(currentResults);
  } catch (error) {
    console.warn("Gagal memuat data Firebase. Coba data lokal.", error);
    storageInfo.textContent = "Firebase gagal tersambung. Menampilkan data lokal jika tersedia.";
    currentResults = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) || [];
    renderTable(currentResults);
  }
}

function renderTable(results) {
  resultTableBody.innerHTML = "";

  if (!results.length) {
    emptyMessage.textContent = "Belum ada hasil siswa.";
    return;
  }

  emptyMessage.textContent = "";

  results.forEach((item, index) => {
    const date = item.createdAt ? new Date(item.createdAt).toLocaleString("id-ID") : "-";
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${escapeHtml(item.studentName || "-")}</td>
      <td>${item.score ?? 0}</td>
      <td>${item.correctCount ?? 0}</td>
      <td>${item.wrongCount ?? 0}</td>
      <td>${item.timeText || "-"}</td>
      <td>${date}</td>
    `;
    resultTableBody.appendChild(row);
  });
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function exportCsv() {
  if (!currentResults.length) {
    alert("Belum ada data untuk diunduh.");
    return;
  }

  const header = ["Nama Siswa", "Skor", "Benar", "Salah", "Waktu", "Tanggal"];
  const rows = currentResults.map((item) => [
    item.studentName || "-",
    item.score ?? 0,
    item.correctCount ?? 0,
    item.wrongCount ?? 0,
    item.timeText || "-",
    item.createdAt ? new Date(item.createdAt).toLocaleString("id-ID") : "-"
  ]);

  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "hasil-kuis-mufrodat-hewan.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function clearLocalData() {
  const sure = confirm("Hapus semua data lokal di browser ini?");
  if (!sure) return;

  localStorage.removeItem(LOCAL_STORAGE_KEY);
  loadResults();
}

loginBtn.addEventListener("click", loginTeacher);
passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") loginTeacher();
});
refreshBtn.addEventListener("click", loadResults);
exportBtn.addEventListener("click", exportCsv);
clearLocalBtn.addEventListener("click", clearLocalData);
logoutBtn.addEventListener("click", () => {
  sessionStorage.removeItem("teacherLoggedIn");
  location.reload();
});

if (sessionStorage.getItem("teacherLoggedIn") === "true") {
  showDashboard();
}
