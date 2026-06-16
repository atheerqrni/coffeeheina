// =========================
//   حفظ لوقو الدائرة
// =========================
function saveLogo() {
  const file = document.getElementById("logoInput").files[0];
  if (!file) return alert("اختاري صورة");

  const reader = new FileReader();
  reader.onload = () => {
    localStorage.setItem("circleLogo", reader.result);
    alert("تم حفظ اللوقو");
  };
  reader.readAsDataURL(file);
}

// =========================
//   المنتجات القديمة (ثابتة)
// =========================
let defaultProducts = [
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

// تحميل صور المنتجات القديمة إذا كانت محفوظة
if (localStorage.getItem("defaultProducts")) {
  defaultProducts = JSON.parse(localStorage.getItem("defaultProducts"));
}

// حفظ صور المنتجات القديمة
function saveDefaultProducts() {
  localStorage.setItem("defaultProducts", JSON.stringify(defaultProducts));
}

// =========================
//   جلب المنتجات (قديمة + جديدة)
// =========================
function getProducts() {
  let saved = JSON.parse(localStorage.getItem("products")) || [];
  return [...defaultProducts, ...saved];
}

// حفظ المنتجات الجديدة فقط
function saveProducts(list) {
  localStorage.setItem("products", JSON.stringify(list));
}

// =========================
//   إضافة منتج جديد
// =========================
function addProduct() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const category = document.getElementById("category").value;
  const file = document.getElementById("imageInput").files[0];

  if (!name || !price || !file) return alert("املئي كل الحقول");

  const reader = new FileReader();
  reader.onload = () => {
    let saved = JSON.parse(localStorage.getItem("products")) || [];

    const newProduct = {
      id: Date.now(),
      name,
      price: Number(price),
      category,
      image: reader.result
    };

    saved.push(newProduct);
    saveProducts(saved);

    alert("تم إضافة المنتج");
    renderProductsList();
  };

  reader.readAsDataURL(file);
}

// =========================
//   عرض المنتجات
// =========================
function renderProductsList() {
  const container = document.getElementById("productsList");
  const products = getProducts();

  container.innerHTML = "";

  products.forEach(p => {
    container.innerHTML += `
      <div class="product-row">
        <span>${p.name} — ${p.price} ر.س — ${p.category}</span>

        <div class="actions">
          <button class="edit-btn" onclick="editProduct(${p.id})">تعديل</button>
          <button class="edit-btn" onclick="editImage(${p.id})">إضافة/تعديل صورة</button>
          ${p.id <= 11 ? "" : `<button class="delete-btn" onclick="deleteProduct(${p.id})">حذف</button>`}
        </div>
      </div>
    `;
  });
}

// =========================
//   حذف منتج (الجديدة فقط)
// =========================
function deleteProduct(id) {
  let saved = JSON.parse(localStorage.getItem("products")) || [];
  saved = saved.filter(p => p.id !== id);
  saveProducts(saved);
  renderProductsList();
}

// =========================
//   تعديل منتج (قديم + جديد)
// =========================
function editProduct(id) {
  let saved = JSON.parse(localStorage.getItem("products")) || [];
  let all = getProducts();

  let product = all.find(p => p.id === id);

  const newName = prompt("اسم المنتج:", product.name);
  const newPrice = prompt("السعر:", product.price);
  const newCategory = prompt("التصنيف:", product.category);

  if (!newName || !newPrice || !newCategory) return;

  product.name = newName;
  product.price = Number(newPrice);
  product.category = newCategory;

  if (id <= 11) {
    const index = defaultProducts.findIndex(p => p.id === id);
    defaultProducts[index] = product;
    saveDefaultProducts();
  } else {
    const index = saved.findIndex(p => p.id === id);
    saved[index] = product;
    saveProducts(saved);
  }

  renderProductsList();
}

// =========================
//   إضافة/تعديل صورة منتج (قديم + جديد)
// =========================
function editImage(id) {
  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = "image/*";

  fileInput.onchange = () => {
    const file = fileInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      let saved = JSON.parse(localStorage.getItem("products")) || [];
      let all = getProducts();

      let product = all.find(p => p.id === id);

      product.image = reader.result;

      if (id <= 11) {
        const index = defaultProducts.findIndex(p => p.id === id);
        defaultProducts[index] = product;
        saveDefaultProducts();
      } else {
        const index = saved.findIndex(p => p.id === id);
        saved[index] = product;
        saveProducts(saved);
      }

      alert("تم تحديث الصورة");
      renderProductsList();
    };

    reader.readAsDataURL(file);
  };

  fileInput.click();
}

// =========================
//   تشغيل عند تحميل الصفحة
// =========================
document.addEventListener("DOMContentLoaded", renderProductsList);
