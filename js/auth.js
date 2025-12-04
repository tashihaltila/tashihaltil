// js/auth.js
// ملف إدارة الدخول والخروج

// 1. استيراد الإعدادات من نفس المجلد (لاحظ ./ تعني نفس المجلد)
import { auth, db } from "./firebase-config.js";

// 2. استيراد دوال فايربيس من الرابط المباشر
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut, 
    onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// === دالة تسجيل حساب جديد ===
export async function registerUser(email, password, name, role = "student") {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // حفظ بيانات المستخدم
        await setDoc(doc(db, "users", user.uid), {
            name: name,
            email: email,
            role: role,
            createdAt: new Date()
        });

        console.log("✅ تم إنشاء الحساب:", user.uid);
        return { success: true, user };
    } catch (error) {
        console.error("❌ خطأ في التسجيل:", error.code);
        return { success: false, message: translateError(error.code) };
    }
}

// === دالة تسجيل الدخول ===
export async function loginUser(email, password) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return { success: true, user: userCredential.user };
    } catch (error) {
        console.error("❌ خطأ في الدخول:", error.code);
        return { success: false, message: translateError(error.code) };
    }
}

// === دالة تسجيل الخروج ===
export async function logoutUser() {
    try {
        await signOut(auth);
        // إعادة التوجيه للصفحة الرئيسية مع مراعاة المسار الحالي
        // نستخدم window.location.origin للعودة للجذر إذا أمكن
        window.location.href = "/Academy-Project/index.html"; 
    } catch (error) {
        console.error("خطأ في الخروج:", error);
    }
}

// === ترجمة الأخطاء ===
function translateError(code) {
    switch (code) {
        case 'auth/email-already-in-use': return 'البريد الإلكتروني مستخدم بالفعل.';
        case 'auth/wrong-password': return 'كلمة المرور غير صحيحة.';
        case 'auth/user-not-found': return 'المستخدم غير موجود.';
        case 'auth/invalid-email': return 'البريد الإلكتروني غير صالح.';
        case 'auth/weak-password': return 'كلمة المرور ضعيفة (يجب أن تكون 6 أحرف على الأقل).';
        default: return 'حدث خطأ غير متوقع: ' + code;
    }
}