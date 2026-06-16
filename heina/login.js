// =========================
//   جلب المستخدمين
// =========================
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(list) {
  localStorage.setItem("users", JSON.stringify(list));
}

// =========================
//   حفظ المستخدم المسجل
// =========================
function saveLoggedUser(user) {
  localStorage.setItem("loggedUser", JSON.stringify(user));
}

function getLoggedUser() {
  return JSON.parse(localStorage.getItem("loggedUser"));
}

// =========================
//   إذا فيه مستخدم مسجل → دخليه مباشرة
// =========================
document.addEventListener("DOMContentLoaded", () => {
  const user = getLoggedUser();
  if (user) {
    window.location.href = "index.html";
  }
});

// =========================
//   وضع تسجيل الدخول / إنشاء حساب
// =========================
let mode = "login"; // login or register

document.getElementById("switchMode").onclick = () => {
  if (mode === "login") {
    mode = "register";
    document.getElementById("title").textContent = "إنشاء حساب";
    document.getElementById("actionBtn").textContent = "إنشاء حساب";
    document.getElementById("switchMode").textContent = "لديك حساب؟ تسجيل دخول";
  } else {
    mode = "login";
    document.getElementById("title").textContent = "تسجيل الدخول";
    document.getElementById("actionBtn").textContent = "دخول";
    document.getElementById("switchMode").textContent = "إنشاء حساب جديد";
  }
};

// =========================
//   زر تنفيذ العملية
// =========================
document.getElementById("actionBtn").onclick = () => {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("املئي كل الحقول");
    return;
  }

  let users = getUsers();

  if (mode === "register") {
    // إنشاء حساب جديد
    if (users.find(u => u.username === username)) {
      alert("اسم المستخدم موجود مسبقًا");
      return;
    }

    const newUser = { username, password };
    users.push(newUser);
    saveUsers(users);
    saveLoggedUser(newUser);

    alert("تم إنشاء الحساب");
    window.location.href = "index.html";

  } else {
    // تسجيل الدخول
    const found = users.find(u => u.username === username && u.password === password);

    if (!found) {
      alert("بيانات الدخول غير صحيحة");
      return;
    }

    saveLoggedUser(found);
    window.location.href = "index.html";
  }
};
