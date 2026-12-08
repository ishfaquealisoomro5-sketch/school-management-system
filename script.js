const FIELDS_KEY = "sms_custom_fields_v2";
const RECORDS_KEY = "sms_custom_records_v2";
const AUTH_KEY = "sms_admin_logged_in_v1";

// Yahan apni marzi ka Admin Username aur Password likhein:
const ADMIN_USER = "apna_username";
const ADMIN_PASS = "apna_password";

localStorage.removeItem("sms_students_v1");

let fields = JSON.parse(localStorage.getItem(FIELDS_KEY) || '["Roll No", "Student Name", "Class", "Fee"]');
let records = JSON.parse(localStorage.getItem(RECORDS_KEY) || "[]");

const loginScreen = document.getElementById("loginScreen");
const appContent = document.getElementById("appContent");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const logoutBtn = document.getElementById("logoutBtn");

const fieldForm = document.getElementById("fieldForm");
const newFieldName = document.getElementById("newFieldName");
const fieldsChips = document.getElementById("fieldsChips");
const recordForm = document.getElementById("recordForm");
const tableHead = document.getElementById("tableHead");
const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");
const clearAllBtn = document.getElementById("clearAllBtn");
const summaryText = document.getElementById("summaryText");

function updateAuthUI() {
  const isLoggedIn = sessionStorage.getItem(AUTH_KEY) === "true";
  loginScreen.classList.toggle("hidden", isLoggedIn);
  appContent.classList.toggle("hidden", !isLoggedIn);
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
    loginError.textContent = "Galat username ya password.";
  }
});

logoutBtn.addEventListener("click", function () {
  sessionStorage.removeItem(AUTH_KEY);
  updateAuthUI();
});

function saveAll() {
  localStorage.setItem(FIELDS_KEY, JSON.stringify(fields));
  localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
}

function renderFieldsAndForm() {
  fieldsChips.innerHTML = "";
  recordForm.innerHTML = "";

  fields.forEach((field, idx) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.innerHTML = `${field} <button type="button" onclick="removeField(${idx})">&times;</button>`;
    fieldsChips.appendChild(chip);

    const input = document.createElement("input");
    input.type = "text";
    input.name = field;
    input.placeholder = field;
    input.required = true;
    recordForm.appendChild(input);
  });

  if (fields.length > 0) {
    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.textContent = "Save Record";
    recordForm.appendChild(submitBtn);
  }
}

window.removeField = function (idx) {
  fields.splice(idx, 1);
  saveAll();
  renderFieldsAndForm();
  renderTable(searchInput.value);
};

fieldForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = newFieldName.value.trim();
  if (name && !fields.includes(name)) {
    fields.push(name);
    saveAll();
    renderFieldsAndForm();
    renderTable(searchInput.value);
  }
  newFieldName.value = "";
});

recordForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const entry = {};
  fields.forEach((field) => {
    entry[field] = recordForm.elements[field].value.trim();
  });
  records.push(entry);
  saveAll();
  renderTable(searchInput.value);
  recordForm.reset();
});

function renderTable(filterText = "") {
  const query = filterText.trim().toLowerCase();

  tableHead.innerHTML = "";
  if (fields.length > 0) {
    const headRow = document.createElement("tr");
    fields.forEach((f) => {
      const th = document.createElement("th");
      th.textContent = f;
      headRow.appendChild(th);
    });
    const actionTh = document.createElement("th");
    actionTh.textContent = "Action";
    headRow.appendChild(actionTh);
    tableHead.appendChild(headRow);
  }

  tableBody.innerHTML = "";
  records.forEach((rec, index) => {
    const match = Object.values(rec).some((val) =>
      String(val).toLowerCase().includes(query)
    );
    if (!match) return;

    const tr = document.createElement("tr");
    fields.forEach((f) => {
      const td = document.createElement("td");
      td.textContent = rec[f] || "-";
      tr.appendChild(td);
    });

    const actionTd = document.createElement("td");
    actionTd.innerHTML = `<button type="button" class="delete-btn" onclick="deleteRecord(${index})">Delete</button>`;
    tr.appendChild(actionTd);
    tableBody.appendChild(tr);
  });

  summaryText.textContent = `Total Records: ${records.length}`;
}

window.deleteRecord = function (index) {
  records.splice(index, 1);
  saveAll();
  renderTable(searchInput.value);
};

clearAllBtn.addEventListener("click", function () {
  records = [];
  saveAll();
  renderTable();
});

searchInput.addEventListener("input", function () {
  renderTable(searchInput.value);
});

updateAuthUI();
renderFieldsAndForm();
renderTable();
