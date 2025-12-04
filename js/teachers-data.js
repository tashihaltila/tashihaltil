// js/teacher-logic.js
// أكواد تشغيل لوحة المعلم

import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { collection, query, where, getDocs, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { teachers } from "./teachers-data.js";

// حماية الصفحة
onAuthStateChanged(auth, async (user) => {
    if (user) {
        // تحقق إضافي: هل هذا المستخدم معلم فعلاً؟
        const userSnapshot = await getDoc(doc(db, "users", user.uid));
        const userData = userSnapshot.data();

        if (userData && userData.role === 'teacher') {
            console.log("Teacher Access Granted");
            loadTeacherDashboard(user.uid);
        } else {
            alert("عذراً، هذه الصفحة للمعلمين فقط.");
            window.location.href = "../index.html";
        }
    } else {
        window.location.href = "../auth/login.html";
    }
});

async function loadTeacherDashboard(uid) {
    // 1. عرض اسم المعلم
    // في تطبيق حقيقي، سنربط الـ uid الخاص بالمعلم ببياناته في teachers-data
    // هنا سنعرض الاسم من الفايربيس
    const userDoc = await getDoc(doc(db, "users", uid));
    const teacherName = userDoc.data().name;
    document.getElementById('teacher-name-display').textContent = teacherName;

    // 2. جلب الطلاب المسجلين مع هذا المعلم
    // سنبحث في كولكشن users عن الطلاب الذين لديهم enrolledTeacherId يطابق هذا المعلم
    // (سنفترض أننا قمنا بتخزين teacherId في بروفايل المعلم في قاعدة البيانات لتسهيل الربط)
    
    // محاكاة لجلب الطلاب (لأننا لم نربط البيانات بالكامل بعد)
    const studentsListContainer = document.getElementById('students-list-body');
    if (studentsListContainer) {
        // مثال: نجلب جميع الطلاب (مؤقتاً للتوضيح)
        const q = query(collection(db, "users"), where("role", "==", "student"));
        const querySnapshot = await getDocs(q);
        
        studentsListContainer.innerHTML = ""; // تفريغ القائمة
        
        querySnapshot.forEach((doc) => {
            const student = doc.data();
            const row = `
                <tr>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td><span class="status-badge status-active">نشط</span></td>
                    <td>
                        <button class="btn-sm btn-action">مراسلة</button>
                    </td>
                </tr>
            `;
            studentsListContainer.innerHTML += row;
        });
    }
}

// زر الخروج
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        const { logoutUser } = await import('./auth.js');
        logoutUser();
    });
}