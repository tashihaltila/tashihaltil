// js/app.js
// ملف التحكم في واجهة المستخدم العامة (UI Logic)

// 1. القائمة المنسدلة في الموبايل (Hamburger Menu)
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger-menu');
    const navbar = document.querySelector('.navbar');

    if (hamburger && navbar) {
        hamburger.addEventListener('click', () => {
            navbar.classList.toggle('active');
            
            // تغيير شكل الأيقونة عند الفتح/الإغلاق
            const icon = hamburger.querySelector('i');
            if (navbar.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 2. إغلاق القائمة عند النقر على أي رابط
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbar.classList.contains('active')) {
                navbar.classList.remove('active');
                hamburger.querySelector('i').classList.replace('fa-times', 'fa-bars');
            }
        });
    });

    // 3. تأثير الهيدر عند التمرير (Sticky Header Effect)
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
            header.style.padding = "10px 0"; // تقليل الارتفاع قليلاً
        } else {
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
            header.style.padding = "15px 0";
        }
    });

    // 4. استدعاء مراقب المصادقة إذا كان الملف موجوداً
    // ملاحظة: هذا يتطلب أن يكون الملف مستدعاً كـ module
    import('./auth.js').then(module => {
        module.monitorAuthState();
    }).catch(err => {
        // في حال كنا في صفحة لا تحتاج Auth بشكل مباشر
        console.log("Auth module not loaded on this page or path issue.");
    });
});