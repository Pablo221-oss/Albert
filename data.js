// ==============================================================
// TÀI LIỆU KHỞI TẠO DỮ LIỆU MẪU LÊN FIRESTORE
// - Đọc danh sách (getDocs): https://firebase.google.com/docs/firestore/query-data/get-data#get_all_documents_in_a_collection
// - Thêm dữ liệu (addDoc):   https://firebase.google.com/docs/firestore/manage-data/add-data#add_a_document
// ==============================================================

import { db } from "./firebase-config.js";
import { 
  collection, 
  addDoc, 
  getDocs 
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";

// 1. Mảng dữ liệu mẫu
export const sampleProducts = [
  {
    name: "Cà phê sữa đá",
    price: 20000,
    image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=400",
    category: "Coffee"
  },
  {
    name: "Bạc xỉu",
    price: 23000,
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400",
    category: "Coffee"
  },
  {
    name: "Trà đào cam sả",
    price: 25000,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400",
    category: "Tea"
  },
  {
    name: "Trà vải hoa hồng",
    price: 22000,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400",
    category: "Tea"
  }
];

// 2. Tự động kiểm tra và nạp dữ liệu mẫu lên Firebase nếu collection "products" đang trống
export async function initDefaultData() {
  // Trỏ tới collection "products" trên Firestore
  const productsRef = collection(db, "products");

  // Lấy toàn bộ document hiện có để kiểm tra xem database có trống không
  const snapshot = await getDocs(productsRef);

  if (snapshot.empty) {
    console.log("Firestore đang trống -> Tự động nạp dữ liệu mẫu lên Firebase...");
    for (const item of sampleProducts) {
      // Dùng addDoc() để Firebase tự sinh ID ngẫu nhiên cho từng món
      await addDoc(productsRef, {
        ...item,
        createdAt: new Date()
      });
    }
    console.log("Đã nạp xong 4 món mẫu lên Firebase!");
  }
}