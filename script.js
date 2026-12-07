const STORAGE_KEY = "sms_students_v1";
const AUTH_KEY = "sms_admin_logged_in_v1";
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

let students = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

const loginScreen = document.getElementById("loginScreen");
const appContent = document.getElementById("appContent");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const logoutBtn = document.getElementById("logoutBtn");

const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const summaryText = document.getElementById("summaryText");

function updateAuthUI() {
  const isLoggedIn = sessionStorage.getItem(AUTH_KEY) === "true";
  if (isLoggedIn) {
    loginScreen.classList.add("hidden");
    appContent.classList.remove("hidden");
  } else {
    appContent.classList.add("hidden");
    loginScreen.classList.remove("hidden");
  }
}

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const user = document.getElementById("loginUser").value.trim();
  const pass = document.getElementById("loginPass").value;

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    loginError.textContent = "";
    sessionStorage.setItem(AUTH_KEY, "true");
    loginForm.reset();
    updateAuthUI();
  } else {
    loginError.textContent = "Galat username ya password. Dobara koshish karein.";
  }
});

logoutBtn.addEventListener("click", function () {
  sessionStorage.removeItem(AUTH_KEY);
  updateAuthUI();
});

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function renderStudents(filterText = "") {
  const query = filterText.trim().toLowerCase();
  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(query) ||
      s.rollNo.toLowerCase().includes(query) ||
      s.className.toLowerCase().includes(query)
  );

  tableBody.innerHTML = "";

  filtered.forEach((student, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.rollNo}</td>
      <td>${student.name}</td>
      <td>${student.className}</td>
      <td>${student.attendanceStatus}</td>
      <td>PKR ${Number(student.feeAmount).toLocaleString()} (${student.feeStatus})</td>
      <td><button class="delete-btn" onclick="deleteStudent(${index})">Delete</button></td>
    `;
    tableBody.appendChild(row);
  });

  const totalFees = students.reduce((sum, s) => sum + Number(s.feeAmount || 0), 0);
  summaryText.textContent = `Total Students: ${students.length} | Total Fees: PKR ${totalFees.toLocaleString()}`;
}

window.deleteStudent = function (index) {
  students.splice(index, 1);
  saveData();
  renderStudents(searchInput.value);
};

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const newStudent = {
    name: document.getElementById("studentName").value.trim(),
    rollNo: document.getElementById("rollNo").value.trim(),
    className: document.getElementById("className").value.trim(),
    attendanceStatus: document.getElementById("attendanceStatus").value,
    feeAmount: document.getElementById("feeAmount").value,
    feeStatus: document.getElementById("feeStatus").value
  };

  students.push(newStudent);
  saveData();
  renderStudents(searchInput.value);
  form.reset();
});

searchInput.addEventListener("input", function () {
  renderStudents(searchInput.value);
});

updateAuthUI();
renderStudents();
