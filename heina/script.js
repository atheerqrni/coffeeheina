/* ============================
   نظام الصفحات (SPA)
============================ */
function openPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(pageId).classList.remove("hidden");
}

/* ============================
   بيانات المنتجات
============================ */
const products = [
  { id: 1, name: "كابتشينو", price: 12 },
  { id: 2, name: "لاتيه", price: 14 },
  { id: 3, name: "اسبريسو", price: 10 },
  { id: 4, name: "موكا", price: 15 },
  { id: 5, name: "شاي", price: 6 },
  { id: 6, name: "قهوة عربية", price: 8 }
];

/* ============================
   عرض المنتجات في الكاشير
============================ */
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = "";

  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `
      <strong>${p.name}</strong><br>
      <span>${p.price} ر.س</span>
    `;
    div.onclick = () => addToCart(p);
    grid.appendChild(div);
  });
}
renderProducts();

/* ============================
   السلة
============================ */
let cart = [];

function addToCart(product) {
  const item = cart.find(i => i.id === product.id);
  if (item) {
    item.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cartList");
  const totalEl = document.getElementById("total");
  const checkoutBtn = document.getElementById("checkoutBtn");

  list.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <span>${item.name} (${item.qty})</span>
      <div>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
      </div>
    `;
    list.appendChild(row);
  });

  totalEl.textContent = total.toFixed(2) + " ر.س";
  checkoutBtn.disabled = cart.length === 0;
}

function changeQty(id, amount) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += amount;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  renderCart();
}

/* ============================
   إنشاء الطلب
============================ */
function generateOrderNumber() {
  return Math.floor(100000 + Math.random() * 900000);
}

document.getElementById("checkoutBtn").onclick = () => {
  const order = {
    id: generateOrderNumber(),
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
    items: cart,
    total: cart.reduce((sum, i) => sum + i.price * i.qty, 0),
    status: "قيد التحضير"
  };

  saveOrder(order);
  cart = [];
  renderCart();
  alert("تم إنشاء الطلب بنجاح");
};

/* ============================
   حفظ الطلبات
============================ */
function saveOrder(order) {
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));
}

/* ============================
   عرض الطلبات في صفحة الطلبات
============================ */
function renderOrders() {
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");
  const list = document.getElementById("ordersList");

  list.innerHTML = "";

  orders.forEach(o => {
    const div = document.createElement("div");
    div.className = "card-box";
    div.style.cursor = "pointer";
    div.onclick = () => openOrderModal(o.id);

    div.innerHTML = `
      <strong>طلب رقم: ${o.id}</strong><br>
      الوقت: ${o.time}<br>
      التاريخ: ${o.date}<br>
      الإجمالي: ${o.total} ر.س<br>
      الحالة: ${o.status}
    `;

    list.appendChild(div);
  });
}

/* ============================
   لوحة المالك — تبويبات
============================ */
function switchOwnerTab(tabId, btn) {
  document.querySelectorAll(".owner-tab").forEach(t => t.classList.add("hidden"));
  document.getElementById(tabId).classList.remove("hidden");

  document.querySelectorAll(".owner-tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  if (tabId === "orders") renderOwnerOrders();
}

/* ============================
   عرض الطلبات في لوحة المالك
============================ */
function renderOwnerOrders() {
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");
  const tbody = document.getElementById("ownerOrdersTableBody");

  tbody.innerHTML = "";

  orders.forEach(o => {
    const tr = document.createElement("tr");
    tr.style.cursor = "pointer";
    tr.onclick = () => openOrderModal(o.id);

    tr.innerHTML = `
      <td>${o.id}</td>
      <td>${o.time}</td>
      <td>${o.items.length}</td>
      <td>${o.total} ر.س</td>
      <td>${o.status}</td>
    `;
    tbody.appendChild(tr);
  });
}

/* ============================
   نافذة تفاصيل الطلب (Popup)
============================ */
function openOrderModal(orderId) {
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");
  const order = orders.find(o => o.id === orderId);

  const modal = document.getElementById("orderModal");
  const details = document.getElementById("modalDetails");
  const statusSelect = document.getElementById("modalStatus");

  details.innerHTML = `
    <strong>رقم الطلب:</strong> ${order.id}<br>
    <strong>الوقت:</strong> ${order.time}<br>
    <strong>التاريخ:</strong> ${order.date}<br>
    <strong>الإجمالي:</strong> ${order.total} ر.س<br>
    <hr>
    <strong>الأصناف:</strong><br>
    ${order.items.map(i => `${i.name} × ${i.qty} — ${i.price * i.qty} ر.س`).join("<br>")}
  `;

  statusSelect.value = order.status;
  statusSelect.setAttribute("data-id", order.id);

  modal.classList.remove("hidden");
}

function closeModal() {
  document.getElementById("orderModal").classList.add("hidden");
}

/* ============================
   تحديث حالة الطلب
============================ */
function updateOrderStatus() {
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");
  const select = document.getElementById("modalStatus");
  const id = Number(select.getAttribute("data-id"));

  const order = orders.find(o => o.id === id);
  order.status = select.value;

  localStorage.setItem("orders", JSON.stringify(orders));

  closeModal();
  renderOrders();
  renderOwnerOrders();
}
/* ============================
   التقارير — رسم بياني للحالات
============================ */
function renderStatusReport() {
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");

  const statusCounts = {
    "قيد التحضير": 0,
    "قيد التجهيز": 0,
    "جاهز للاستلام": 0,
    "تم التسليم": 0,
    "مكتمل": 0,
    "ملغي": 0
  };

  orders.forEach(o => {
    if (statusCounts[o.status] !== undefined) {
      statusCounts[o.status]++;
    }
  });

  const ctx = document.getElementById("chartStatus").getContext("2d");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: Object.keys(statusCounts),
      datasets: [{
        label: "عدد الطلبات",
        data: Object.values(statusCounts),
        backgroundColor: "#000"
      }]
    }
  });
}

/* ============================
   التقارير — المبيعات
============================ */
function renderSalesReport() {
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");

  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);

  const ctx = document.getElementById("chartSales").getContext("2d");

  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["إجمالي المبيعات"],
      datasets: [{
        data: [totalSales],
        backgroundColor: ["#000"]
      }]
    }
  });
}

/* ============================
   التقارير — المنتجات المباعة
============================ */
function renderProductsReport() {
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");

  const productCounts = {};

  orders.forEach(order => {
    order.items.forEach(item => {
      if (!productCounts[item.name]) {
        productCounts[item.name] = 0;
      }
      productCounts[item.name] += item.qty;
    });
  });

  const ctx = document.getElementById("chartProducts").getContext("2d");

  new Chart(ctx, {
    type: "pie",
    data: {
      labels: Object.keys(productCounts),
      datasets: [{
        data: Object.values(productCounts),
        backgroundColor: ["#000", "#444", "#777", "#aaa", "#ccc", "#eee"]
      }]
    }
  });
}

/* ============================
   تشغيل التقارير عند فتح لوحة المالك
============================ */
document.addEventListener("DOMContentLoaded", () => {
  renderStatusReport();
  renderSalesReport();
  renderProductsReport();
});
function printReport(canvasId) {
  const canvas = document.getElementById(canvasId);
  const win = window.open("", "_blank");

  win.document.write(`
    <html>
      <head>
        <title>طباعة التقرير</title>
        <style>
          body { text-align: center; font-family: Tajawal; }
          img { width: 90%; margin-top: 20px; }
        </style>
      </head>
      <body>
        <h2>تقرير كوفي حيّنا</h2>
        <img src="${canvas.toDataURL()}" />
      </body>
    </html>
  `);

  win.document.close();
  win.print();
}
/* ============================
   عرض المنيو في صفحة المنيو
============================ */
function renderMenu() {
  fillMenuSection("hotCoffee", menu.hotCoffee);
  fillMenuSection("icedCoffee", menu.icedCoffee);
  fillMenuSection("tea", menu.tea);
  fillMenuSection("desserts", menu.desserts);
}

function fillMenuSection(sectionId, items) {
  const container = document.getElementById(sectionId);
  container.innerHTML = "";

  items.forEach(item => {
    const div = document.createElement("div");
    div.className = "menu-item";
    div.onclick = () => addToCart(item);

    div.innerHTML = `
      <div class="menu-item-name">${item.name}</div>
      <div class="menu-item-price">${item.price} ر.س</div>
    `;

    container.appendChild(div);
  });
}

document.addEventListener("DOMContentLoaded", renderMenu);
/* ============================
   لوحة المالك — بدون رسوم بيانية
============================ */
function renderOwnerDashboard() {
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");

  // إجمالي المبيعات
  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
  document.getElementById("statTotalSales").textContent = totalSales + " ر.س";

  // عدد الطلبات
  document.getElementById("statTotalOrders").textContent = orders.length;

  // الطلبات حسب الحالة
  const statusCounts = {};
  orders.forEach(o => {
    statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
  });

  const statusList = Object.entries(statusCounts)
    .map(([status, count]) => `<p>${status}: ${count}</p>`)
    .join("");

  document.getElementById("statStatusList").innerHTML = statusList;

  // أكثر المنتجات مبيعًا
  const productCounts = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      productCounts[item.name] = (productCounts[item.name] || 0) + item.qty;
    });
  });

  const topProducts = Object.entries(productCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, qty]) => `<p>${name}: ${qty}</p>`)
    .join("");

  document.getElementById("statTopProducts").innerHTML = topProducts;

  // جدول الطلبات
  const tbody = document.getElementById("ownerOrdersTableBody");
  tbody.innerHTML = "";

  orders.forEach(o => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${o.id}</td>
      <td>${o.time}</td>
      <td>${o.total} ر.س</td>
      <td>${o.status}</td>
    `;
    tbody.appendChild(tr);
  });
}
function printOwnerDashboard() {
  const content = document.getElementById("ownerPage").innerHTML;

  const win = window.open("", "_blank");
  win.document.write(`
    <html>
      <head>
        <title>طباعة لوحة المالك</title>
        <style>
          body { font-family: Tajawal; padding: 20px; }
          h2, h3 { text-align: center; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #000; padding: 8px; }
          .stat-box { margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <h2>لوحة المالك — كوفي حيّنا</h2>
        ${content}
      </body>
    </html>
  `);

  win.document.close();
  win.print();
}
