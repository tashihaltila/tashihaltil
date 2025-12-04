// js/teachers-data.js
// هذا الملف يحتوي على بيانات المعلمين الثابتة.
// لإضافة معلم جديد، انسخ كائنًا (Object) كاملًا وأضفه للمصفوفة.

export const teachers = [
    {
        id: 1,
        name: "الشيخ أحمد محمد",
        title: "متخصص في القراءات العشر",
        image: "../assets/images/teachers/teacher-1.jpg", // تأكد من وجود الصورة
        bio: "مجاز بالقراءات العشر الصغرى والكبرى، خبرة 15 عاماً في تحفيظ القرآن.",
        courses: ["الإجازة والإسناد", "تصحيح التلاوة"],
        meetLink: "https://meet.google.com/abc-defg-hij", // رابط الميت الخاص به
        rating: 4.9
    },
    {
        id: 2,
        name: "الشيخة فاطمة الزهراء",
        title: "معلمة التجويد والتدبر",
        image: "../assets/images/teachers/teacher-2.jpg",
        bio: "حاصلة على الدكتوراه في التفسير وعلوم القرآن، أسلوب متميز في تعليم الأطفال والنساء.",
        courses: ["براعم القرآن", "النساء"],
        meetLink: "https://meet.google.com/xyz-lmno-pqr",
        rating: 5.0
    },
    {
        id: 3,
        name: "الشيخ عمر عبدالله",
        title: "محفظ ومربي",
        image: "../assets/images/teachers/teacher-3.jpg",
        bio: "يركز على الجانب التربوي مع التحفيظ، متخصص في التعامل مع الناشئة.",
        courses: ["التأسيس القرآني"],
        meetLink: "https://meet.google.com/aaa-bbbb-ccc",
        rating: 4.8
    }
    // أضف المزيد من المعلمين هنا...
];

// دالة مساعدة للبحث عن معلم بواسطة المعرف (ID)
export function getTeacherById(id) {
    return teachers.find(t => t.id === id);
}