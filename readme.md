/* main.css 
    يحتوي على: المتغيرات (الألوان)، الخطوط، إعادة التعيين (Reset)، والخلفية الثابتة.
*/

:root {
    /* لوحة الألوان (Color Palette) */
    --primary-color: #0f5132;   /* أخضر إسلامي داكن */
    --secondary-color: #d4af37; /* ذهبي */
    --accent-color: #e9f5ee;    /* أخضر فاتح جداً للخلفيات */
    --text-dark: #333333;
    --text-light: #666666;
    --white: #ffffff;
    
    /* الخطوط */
    --main-font: 'Cairo', sans-serif;
    
    /* المسافات والحدود */
    --border-radius: 10px;
    --transition: all 0.3s ease;
}

/* إعادة تعيين بسيطة (Reset) */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: var(--main-font);
    background-color: #f9f9f9;
    color: var(--text-dark);
    line-height: 1.6;
    overflow-x: hidden;
}

/* الخلفية الثابتة المزخرفة (Pattern) */
.fixed-bg {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    /* تأكد من وجود الصورة في المسار الصحيح */
    background-image: url('../assets/images/site-bg-pattern.png');
    background-repeat: repeat;
    background-size: 400px 400px; /* حجم التكرار */
    opacity: 0.05; /* شفافية عالية جداً لعدم التشويش */
    z-index: -1; /* خلف المحتوى */
    pointer-events: none;
}

/* أصناف مساعدة (Utility Classes) */
.container {
    width: 90%;
    max-width: 1200px;
    margin: 0 auto;
}

.section-padding {
    padding: 80px 0;
}

.section-title {
    text-align: center;
    font-size: 2.5rem;
    color: var(--primary-color);
    margin-bottom: 50px;
    position: relative;
}

.section-title::after {
    content: '';
    display: block;
    width: 80px;
    height: 3px;
    background: var(--secondary-color);
    margin: 15px auto 0;
}

a {
    text-decoration: none;
    color: inherit;
}

ul {
    list-style: none;
}

/* الأزرار العامة */
.btn-solid {
    background: var(--primary-color);
    color: var(--white);
    padding: 10px 25px;
    border-radius: 5px;
    transition: var(--transition);
}

.btn-solid:hover {
    background: #0a3d24;
}

.btn-outline {
    border: 2px solid var(--primary-color);
    color: var(--primary-color);
    padding: 8px 23px;
    border-radius: 5px;
    margin-left: 10px;
    transition: var(--transition);
}

.btn-outline:hover {
    background: var(--primary-color);
    color: var(--white);
}