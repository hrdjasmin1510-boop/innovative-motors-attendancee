// Dummy user database
const users = {
  "emp001": { name: "Rahul Sharma", password: "1234", uan: "100200300", esic: "ESIC001", bank: "SBI Ahmedabad" },
  "emp002": { name: "Priya Patel", password: "5678", uan: "200300400", esic: "ESIC002", bank: "HDFC Navrangpura" }
};

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function login() {
  const id = document.getElementById("employee-id").value;
  const pass = document.getElementById("password").value;

  if (users[id] && users[id].password === pass) {
    document.getElementById("employee-name").textContent = users[id].name;
    document.getElementById("uan").textContent = users[id].uan;
    document.getElementById("esic").textContent = users[id].esic;
    document.getElementById("bank").textContent = users[id].bank;
    showScreen("dashboard");
  } else {
    alert("Invalid login");
  }
}

function markAttendance() {
  const now = new Date().toLocaleString();
  const log = localStorage.getItem("attendance") || "";
  localStorage.setItem("attendance", log + "\n" + now + " ✅ Present");
  alert("Attendance marked successfully at " + now);
}

function showAttendance() {
  document.getElementById("attendance-log").textContent =
    localStorage.getItem("attendance") || "No records yet.";
  showScreen("attendance-screen");
}

function showPayslip() {
  const payslip = `
  Basic: ₹15,000
  HRA: ₹5,000
  Conveyance: ₹2,000
  Deductions (PF, ESIC, PT): ₹2,500
  ----------------------------
  Net Salary: ₹19,500
  `;
  document.getElementById("payslip-details").textContent = payslip;
  showScreen("payslip-screen");
}

function showProfile() {
  showScreen("profile-screen");
}

function goBack() {
  showScreen("dashboard");
}
