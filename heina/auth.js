// =========================
//   حماية الصفحات
// =========================
function checkLogin() {
  const user = JSON.parse(localStorage.getItem("loggedUser"));
  if (!user) {
    window.location.href = "login.html";
  }
}

// =========================
//   تسجيل خروج
// =========================
function logout() {
  localStorage.removeItem("loggedUser");
  window.location.href = "login.html";
}


// زر الرجوع للصفحة الرئيسية
function goBack() {
  window.location.href = "index.html";
}
