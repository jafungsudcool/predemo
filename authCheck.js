// js/auth.js
(function () {
  const role = localStorage.getItem("role");
  const email = localStorage.getItem("email");

  // ถ้ายังไม่ได้ login
  if (!role || !email) {
    window.location.href = "login.html";
    return;
  }

  // ตรวจสิทธิ์เข้าแต่ละหน้า
  const page = location.pathname.split("/").pop();

  const userPages  = ["index.html", "questionnaire.html", "history.html"];
  const adminPages = ["forecast_admin.html", "update_model.html", "students.html"];

  if (role === "user" && adminPages.includes(page)) {
    window.location.href = "index.html";
  }
  if (role === "admin" && userPages.includes(page)) {
    window.location.href = "forecast_admin.html";
  }

  // แสดงโปรไฟล์มุมขวาบน
  const nameEl = document.getElementById("profileEmail");
  const roleEl = document.getElementById("profileRole");
  const userRoleEl = document.getElementById("userRole");
  if (nameEl) nameEl.textContent = email;
  if (roleEl) roleEl.textContent = role === "admin" ? "บทบาท: ผู้ดูแลระบบ" : "บทบาท: ผู้ใช้ทั่วไป";
  if (userRoleEl) userRoleEl.textContent = role === "admin" ? "Admin" : "User";

  // toggle dropdown
  const profileBtn = document.getElementById("userProfile");
  const dropdown = document.getElementById("profileDropdown");
  if (profileBtn) {
    profileBtn.addEventListener("click", () => dropdown.classList.toggle("hidden"));
  }

  // logout
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.clear();
      window.location.href = "login.html";
    });
  }

  // ปิด dropdown เมื่อคลิกนอก
  document.addEventListener("click", (e) => {
    if (!profileBtn?.contains(e.target) && !dropdown?.contains(e.target)) {
      dropdown?.classList.add("hidden");
    }
  });
})();
