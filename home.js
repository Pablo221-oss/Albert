import { auth, db } from "./firebase-config.js";

import { 
  onAuthStateChanged, 
  signOut 
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js";

import { 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  query, 
  where 
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";

const userSection = document.getElementById("user-section");
const productList = document.getElementById("product-list");
const addForm = document.getElementById("add-product-form");
const productStatus = document.getElementById("product-status");

function createProductCard(product, productId) {
  const card = document.createElement("article");
  card.className = "product-card";

  const art = document.createElement("div");
  art.className = "product-art";

  const image = document.createElement("img");
  image.src = product.image || "figure-placeholder.svg";
  image.alt = product.name || "Product";
  image.loading = "lazy";
  art.append(image);

  const info = document.createElement("div");
  info.className = "product-info";

  const details = document.createElement("div");
  const name = document.createElement("h3");
  name.textContent = product.name || "Unnamed product";
  details.append(name);

  const price = document.createElement("strong");
  price.textContent = `${Number(product.price).toLocaleString("vi-VN")} đ`;
  info.append(details, price);

  const body = document.createElement("div");
  body.className = "card-body";
  const deleteButton = document.createElement("button");
  deleteButton.className = "btn-delete";
  deleteButton.type = "button";
  deleteButton.textContent = "Delete product";
  deleteButton.addEventListener("click", () => handleDeleteProduct(productId));
  body.append(deleteButton);

  card.append(art, info, body);
  return card;
}

// ==============================================================
// 1. Read products from Firestore
// Docs Firebase (getDocs): https://firebase.google.com/docs/firestore/query-data/get-data#get_all_documents_in_a_collection
// ==============================================================
async function loadProductsFromFirebase() {
  try {
    productList.textContent = "Loading products from Firestore…";
    const querySnapshot = await getDocs(collection(db, "products"));
    productList.replaceChildren();

    if (querySnapshot.empty) {
      productList.textContent = "No products yet. Add one above to get started.";
      return;
    }

    querySnapshot.forEach((docSnap) => {
      productList.append(createProductCard(docSnap.data(), docSnap.id));
    });
  } catch (error) {
    console.error("Lỗi làm việc với Firestore:", error);
    productList.textContent = `Unable to load products: ${error.message}`;
  }
}

// ==============================================================
// 2. Add a product to Firestore, then refresh the list
// Docs Firebase (addDoc): https://firebase.google.com/docs/firestore/manage-data/add-data#add_a_document
// ==============================================================
addForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("p-name").value.trim();
  const price = Number(document.getElementById("p-price").value);
  const image = document.getElementById("p-image").value.trim();
  const submitButton = addForm.querySelector('button[type="submit"]');

  if (!name || !Number.isFinite(price) || price < 0) {
    productStatus.textContent = "Enter a product name and a valid price.";
    return;
  }

  try {
    submitButton.disabled = true;
    productStatus.textContent = "Adding product…";
    await addDoc(collection(db, "products"), {
      name,
      price,
      image,
      createdAt: new Date()
    });

    addForm.reset();
    productStatus.textContent = "Product added to Firestore.";
    await loadProductsFromFirebase();
  } catch (error) {
    console.error("Unable to add product to Firestore:", error);
    productStatus.textContent = `Unable to add product: ${error.message}`;
  } finally {
    submitButton.disabled = false;
  }
});

// ==============================================================
// 3. Delete a product from Firestore, then refresh the list
// Docs Firebase (deleteDoc): https://firebase.google.com/docs/firestore/manage-data/delete-data#delete_documents
// ==============================================================
async function handleDeleteProduct(id) {
  if (!confirm("Delete this product?")) return;

  try {
    await deleteDoc(doc(db, "products", id));
    await loadProductsFromFirebase();

  } catch (error) {
    console.error("Unable to delete product from Firestore:", error);
    productStatus.textContent = `Unable to delete product: ${error.message}`;
  }
}

// ==============================================================
// 4. Show the current authentication state
// Docs Auth State:     https://firebase.google.com/docs/auth/web/manage-users#get_the_currently_signed-in_user
// Docs Query (where):  https://firebase.google.com/docs/firestore/query-data/queries#simple_queries
// ==============================================================
onAuthStateChanged(auth, async (user) => {
  if (user) {
    let displayName = user.email;
    try {
      // Dùng query() kết hợp where() để tìm document trong bảng "users" có uid khớp với user đang đăng nhập
      const q = query(collection(db, "users"), where("uid", "==", user.uid));
      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((docSnap) => {
        if (docSnap.data().username) displayName = docSnap.data().username;
      });
    } catch (e) {
      console.error("Unable to load user profile:", e);
    }

    const greeting = document.createElement("span");
    greeting.textContent = `Hello, ${displayName}`;
    const logoutButton = document.createElement("button");
    logoutButton.id = "btn-logout";
    logoutButton.className = "btn-logout";
    logoutButton.type = "button";
    logoutButton.textContent = "Log out";
    userSection.replaceChildren(greeting, logoutButton);

    logoutButton.addEventListener("click", async () => {
      await signOut(auth);
      window.location.reload();
    });
  } else {
    userSection.innerHTML = '<a href="./login.html">Log in</a><a href="./signin.html">Join us</a>';
  }
});

// Chạy mặc định ngay khi mở trang

loadProductsFromFirebase()