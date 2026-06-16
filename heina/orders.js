function getOrders() {
  const user = getLoggedUser();
  if (!user) return [];

  const key = "orders_" + user.username;
  const data = localStorage.getItem(key);

  return data ? JSON.parse(data) : [];
}

function renderOrders() {
  const orders = getOrders();
  const container = document.getElementById("ordersList");
  if (!container) return;

  if (orders.length === 0) {
    container.innerHTML = "<p style='text-align:center;'>لا توجد طلبات حالياً.</p>";
    return;
  }

  let html = "";

  orders.forEach(order => {
    html += `
      <div class="order-card">
        <div class="order-header">
          <span>طلب #${order.orderNumber}</span>
          <span>${order.date} - ${order.time}</span>
        </div>

        <div class="order-body">
          <p><strong>الإجمالي:</strong> ${order.total} ر.س</p>
          <p><strong>الحالة:</strong> ${order.status}</p>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", renderOrders);
