// =========================
//   تحميل المنتجات القديمة + الجديدة
// =========================
let defaultProducts = JSON.parse(localStorage.getItem("defaultProducts")) || [
  { id: 1, name: "V60 إثيوبي", price: 10, image: "" },
  { id: 2, name: "V60 كولومبي", price: 10, image: "" },
  { id: 3, name: "قهوة اليوم كبير", price: 8, image: "" },
  { id: 4, name: "قهوة اليوم صغير", price: 5.5, image: "" },
  { id: 5, name: "كركديه جالون", price: 20, image: "" },
  { id: 6, name: "كركديه كبير", price: 10, image: "" },
  { id: 7, name: "كركديه صغير", price: 7, image: "" },
  { id: 8, name: "موية", price: 1, image: "" },
  { id: 9, name: "مهيتو", price: 10, image: "" },
  { id: 10, name: "تشيز كيك توت", price: 10, image: "" },
  { id: 11, name: "تشيز كيك لوتس", price: 10, image: "" }
];

let savedProducts = JSON.parse(localStorage.getItem("products")) || [];
let products = [...defaultProducts, ...savedProducts];

let cart = [];

// =========================
//   استقبال طلب الزبون من المنيو (إن وجد)
// =========================
let pending = JSON.parse(localStorage.getItem("pendingOrder"));
if (pending && Array.isArray(pending) && pending.length > 0) {
  cart = pending;
  localStorage.removeItem("pendingOrder");
}

// =========================
//   عرض المنتجات في الكاشير
// =========================
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  grid.innerHTML = "";

  products.forEach(p => {
    grid.innerHTML += `
      <div class="product-card" onclick="addToCart(${p.id})">
        ${p.image
          ? `<img src="${p.image}" style="width:60px;height:60px;border-radius:8px;object-fit:cover;">`
          : `<img src="placeholder.png" style="width:60px;height:60px;border-radius:8px;object-fit:cover;">`
        }
        <h4>${p.name}</h4>
        <p>${p.price} ر.س</p>
      </div>
    `;
  });
}

// =========================
//   إضافة للسلة
// =========================
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  cart.push(product);
  updateCartUI();
}

// =========================
//   حذف عنصر من السلة
// =========================
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

// =========================
//   تحديث السلة
// =========================
function updateCartUI() {
  const list = document.getElementById("cartList");
  const totalEl = document.getElementById("total");
  const checkoutBtn = document.getElementById("checkoutBtn");

  if (!list || !totalEl || !checkoutBtn) return;

  list.innerHTML = "";

  cart.forEach((item, i) => {
    list.innerHTML += `
      <div class="cart-item">
        <span>${item.name}</span>
        <span>${item.price} ر.س</span>
        <button onclick="removeFromCart(${i})" style="padding:4px 8px;font-size:12px;">حذف</button>
      </div>
    `;
  });

  totalEl.textContent = calculateTotal() + " ر.س";
  checkoutBtn.disabled = cart.length === 0;
}

// =========================
//   حساب الإجمالي
// =========================
function calculateTotal() {
  return cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
}

// =========================
//   حفظ الطلب في localStorage
// =========================
function saveOrder(total, items, paymentMethod) {
  const user = getLoggedUser ? getLoggedUser() : null;
  const username = user && user.username ? user.username : "default";
  const key = "orders_" + username;

  let orders = JSON.parse(localStorage.getItem(key)) || [];

  const newOrder = {
    orderNumber: orders.length + 1,
    date: new Date().toLocaleDateString("ar-SA"),
    time: new Date().toLocaleTimeString("ar-SA"),
    total: total,
    items: items,
    payment: paymentMethod
  };

  orders.push(newOrder);
  localStorage.setItem(key, JSON.stringify(orders));

  return newOrder;
}

// =========================
//   طباعة الفاتورة (اختياري)
// =========================
function printInvoice(order) {
  const w = window.open("", "PRINT", "height=600,width=400");
  w.document.write(`
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8">
      <title>فاتورة #${order.orderNumber}</title>
      <style>
        body { font-family: Tahoma; padding: 10px; }
        h2, h3 { text-align:center; margin: 5px 0; }
        .row { display:flex; justify-content:space-between; margin:4px 0; }
        hr { margin: 10px 0; }
      </style>
    </head>
    <body>
      <h2>فاتورة طلب #${order.orderNumber}</h2>
      <p><strong>التاريخ:</strong> ${order.date}</p>
      <p><strong>الوقت:</strong> ${order.time}</p>
      <p><strong>طريقة الدفع:</strong> ${order.payment}</p>
      <hr>
      <h3>المنتجات</h3>
  `);

  order.items.forEach(i => {
    w.document.write(`
      <div class="row">
        <span>${i.name}</span>
        <span>${i.price} ر.س</span>
      </div>
    `);
  });

  w.document.write(`
      <hr>
      <h3>الإجمالي: ${order.total} ر.س</h3>
    </body>
    </html>
  `);

  w.document.close();
  w.focus();
  w.print();
  w.close();
}

// =========================
//   إتمام الطلب (زر الكاشير)
// =========================
function setupCheckout() {
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (!checkoutBtn) return;

  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("السلة فارغة");
      return;
    }

    const total = calculateTotal();

    let paymentMethod = "نقدي";
    const checked = document.querySelector('input[name="payment"]:checked');
    if (checked) paymentMethod = checked.value;

    const order = saveOrder(total, cart, paymentMethod);

    alert("تم إتمام الطلب بنجاح");

    // طباعة الفاتورة (اختياري)
    // printInvoice(order);

    cart = [];
    updateCartUI();
  });
}

// =========================
//   تشغيل عند تحميل الصفحة
// =========================
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();
  setupCheckout();
});
