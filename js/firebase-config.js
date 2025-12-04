// js/firebase-config.js
// هذا الملف يحتوي على إعدادات الربط مع مشروع Firebase الخاص بك
// يجب عليك إنشاء مشروع على console.firebase.google.com ونسخ البيانات هنا

// استيراد الدوال الأساسية من مكتبة فايربيس (CDN)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ⚠️ استبدل البيانات التالية ببيانات مشروعك الحقيقية من إعدادات Firebase
const firebaseConfig = {
    apiKey: "AIzaSyD-YOUR-API-KEY-HERE",
    authDomain: "your-project-id.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};

// تهيئة التطبيق (Initialize Firebase)
const app = initializeApp(firebaseConfig);

// تصدير الأدوات لاستخدامها في الملفات الأخرى
export const auth = getAuth(app);
export const db = getFirestore(app);

console.log("🔥 تم تهيئة Firebase بنجاح");