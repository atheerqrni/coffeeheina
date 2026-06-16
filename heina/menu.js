// =========================
//   جلب المنتجات (قديمة + جديدة)
// =========================
let defaultProducts = JSON.parse(localStorage.getItem("defaultProducts")) || [
  { id: 1, name: "V60 إثيوبي", price: 10, category: "مشروبات", image: "" },
  { id: 2, name: "V60 كولومبي", price: 10, category: "مشروبات", image: "" },
  { id: 3, name: "قهوة اليوم كبير", price: 8, category: "مشروبات", image: "" },
  { id: 4, name: "قهوة اليوم صغير", price: 5.5, category: "مشروبات", image: "" },
  { id: 5, name: "كركديه جالون", price: 20, category: "مشروبات", image: "" },
  { id: 6, name: "كركديه كبير", price: 10, category: "مشروبات", image: "" },
  { id: 7, name: "كركديه صغير", price: 7, category: "مشروبات", image: "" },
  { id: 8, name: "موية", price: 1, category: "مشروبات", image: "" },
  { id: 9, name: "مهيتو", price: 10, category: "مشروبات", image: "" },
  { id: 10, name: "تشيز كيك توت", price: 10, category: "حلويات", image: "" },
  { id: 11, name: "تشيز كيك لوتس", price: 10, category: "حلويات", image: "" }
];

let saved = JSON.parse(localStorage.getItem("products")) || [];
let products = [...defaultProducts, ...saved];

let cart = [];

// =========================
//   عرض المنتجات
// =========================
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = "";

  products.forEach(p => {
    grid.innerHTML += `
      <div class="product-card" onclick="addToCart(${p.id})">
        ${p.image ? `<img src="${p.image}">` : `<img src="placeholder.png">`}
        <div>
          <h4>${p.name}</h4>
          <p>${p.price} ر.س</p>
        </div>
      </div>
    `;
  });
}

// =========================
//   إضافة للسلة
// =========================
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

// =========================
//   تحديث السلة
// =========================
function updateCart() {
  const list = document.getElementById("cartItems");
  const totalEl = document.getElementById("total");

  list.innerHTML = "";

  cart.forEach(item => {
    list.innerHTML += `
      <div class="cart-item">
        <span>${item.name}</span>
        <span>${item.price} ر.س</span>
      </div>
    `;
  });

  totalEl.textContent = cart.reduce((sum, i) => sum + i.price, 0);
}

// =========================
//   إنهاء الطلب → يروح للكاشير
// =========================
document.getElementById("finishBtn").addEventListener("click", () => {
  if (cart.length === 0) return alert("السلة فارغة");

  localStorage.setItem("pendingOrder", JSON.stringify(cart));

  alert("تم إرسال طلبك. توجه للكاشير لإتمام الدفع");

  cart = [];
  updateCart();
});

// =========================
//   تشغيل عند تحميل الصفحة
// =========================
document.addEventListener("DOMContentLoaded", renderProducts);
