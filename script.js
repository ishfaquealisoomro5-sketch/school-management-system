const STORAGE_KEY = "sms_students_v1";
let students = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const summaryText = document.getElementById("summaryText");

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

renderStudents();

