const role = localStorage.getItem("role");
const sidebarFile = role === "admin" ? "sidebar_admin.html" : "sidebar_user.html";

fetch(sidebarFile)
  .then(res => res.text())
  .then(html => {
    document.getElementById("sidebar").innerHTML = html;

    // highlight หน้าเมนูปัจจุบัน
    const currentPage = window.location.pathname.split("/").pop();
    document.querySelectorAll(".menu-link").forEach(link => {
      if (link.getAttribute("href") === currentPage) {
        link.classList.add("bg-gray-800");
      } else {
        link.classList.add("hover:bg-gray-800");
      }
    });

    // ปุ่มออกจากระบบ
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.clear();
        location.href = "login.html";
      });
    }
  });
