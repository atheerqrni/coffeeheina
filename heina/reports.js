// ============================
//   جلب جميع الطلبات من النظام
// ============================
function getAllOrders() {
  let all = [];

  for (let key in localStorage) {
    if (key.startsWith("orders_")) {
      try {
        const orders = JSON.parse(localStorage.getItem(key)) || [];
        all = all.concat(orders);
      } catch (e) {}
    }
  }

  return all;
}

// ============================
//   تحميل التقرير الرئيسي
// ============================
function loadReport() {
  const orders = getAllOrders();

  // عدد الطلبات
  document.getElementById("totalOrders").textContent = orders.length;

  // إجمالي المبيعات
  const totalSales = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  document.getElementById("totalSales").textContent = totalSales + " ر.س";

  // متوسط قيمة الطلب
  const avg = orders.length ? (totalSales / orders.length).toFixed(2) : 0;
  document.getElementById("avgOrder").textContent = avg + " ر.س";

  // أعلى منتج مبيعًا
  const productCount = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      productCount[item.name] = (productCount[item.name] || 0) + 1;
    });
  });

  const topProduct = Object.entries(productCount)
    .sort((a, b) => b[1] - a[1])[0];

  document.getElementById("topProduct").textContent =
    topProduct ? topProduct[0] : "-";

  // جرد اليوم
  const today = new Date().toLocaleDateString("ar-SA");
  const todayOrders = orders.filter(o => o.date === today);
  const todayTotal = todayOrders.reduce((sum, o) => sum + o.total, 0);

  document.getElementById("todaySales").textContent = todayTotal + " ر.س";

  // عرض الطلبات
  renderOrdersTable(orders);
}

// ============================
//   عرض الطلبات في الجدول
// ============================
function renderOrdersTable(list) {
  const tbody = document.getElementById("ordersTable");
  tbody.innerHTML = "";

  list.forEach(o => {
    tbody.innerHTML += `
      <tr>
        <td>${o.orderNumber}</td>
        <td>${o.date}</td>
        <td>${o.time}</td>
        <td>${o.total} ر.س</td>
        <td>${o.payment}</td>
      </tr>
    `;
  });
}

// ============================
//   تشغيل عند تحميل الصفحة
// ============================
document.addEventListener("DOMContentLoaded", loadReport);
