// js/student-logic.js
// أكواد تشغيل لوحة الطالب

import { auth, db } from "./firebase-config.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { teachers } from "./teachers-data.js"; // نحتاج بيانات المعلمين لجلب رابط الميت

// التحقق من الدخول وحماية الصفحة
onAuthStateChanged(auth, async (user) => {
    if (user) {
        console.log("Student Logged in:", user.uid);
        loadStudentData(user.uid);
    } else {
        // إذا لم يكن مسجلاً، أعد توجيهه لصفحة الدخول
        window.location.href = "../auth/login.html";
    }
});

// دالة جلب وعرض بيانات الطالب
async function loadStudentData(uid) {
    try {
        const userDoc = await getDoc(doc(db, "users", uid));
        
        if (userDoc.exists()) {
            const userData = userDoc.data();
            
            // 1. تحديث اسم الطالب في السايدبار
            document.getElementById('student-name-display').textContent = userData.name;
            document.getElementById('student-email-display').textContent = userData.email;

            // 2. (اختياري) هنا يمكن جلب الكورسات المسجل بها الطالب من قاعدة البيانات
            // سنفترض هنا وجود حقل enrolledCourseId في بيانات المستخدم
            if (userData.enrolledTeacherId) {
                const teacher = teachers.find(t => t.id === userData.enrolledTeacherId);
                if (teacher) {
                    updateClassroomLink(teacher.meetLink);
                }
            } else {
                document.getElementById('classroom-status').textContent = "لست مسجلاً في حلقة بعد";
            }

        } else {
            console.log("No such document!");
        }
    } catch (error) {
        console.error("Error getting document:", error);
    }
}

// تحديث رابط الغرفة (Meet)
function updateClassroomLink(link) {
    const meetBtn = document.getElementById('join-meet-btn');
    if (meetBtn) {
        meetBtn.href = link;
        meetBtn.classList.remove('disabled');
        meetBtn.textContent = "انضم للحلقة الآن";
    }
}

// تفعيل زر تسجيل الخروج
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        const { logoutUser } = await import('./auth.js');
        logoutUser();
    });
}