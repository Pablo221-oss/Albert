// ==============================================================
// TÀI LIỆU FIREBASE SETUP & CONFIGURATION
// Docs chính thức: https://firebase.google.com/docs/web/setup
// ==============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "AIzaSyBMveKFziBeEh5HtYjENfM5i_kRi0rFh-I",
    authDomain: "cofee-manegomunt-cope-jsa14.firebaseapp.com",
    projectId: "cofee-manegomunt-cope-jsa14",
    storageBucket: "cofee-manegomunt-cope-jsa14.firebasestorage.app",
    messagingSenderId: "132898169540",
    appId: "1:132898169540:web:a1dea3f7beea02de27df91"
  };

// 1. Khởi tạo ứng dụng Firebase
const app = initializeApp(firebaseConfig);

// 2. Khởi tạo Firebase Authentication (Đăng ký / Đăng nhập)
// Docs: https://firebase.google.com/docs/auth/web/start
export const auth = getAuth(app);

// 3. Khởi tạo Cloud Firestore (Cơ sở dữ liệu)
// Docs: https://firebase.google.com/docs/firestore/quickstart
export const db = getFirestore(app);
