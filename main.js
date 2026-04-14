document.addEventListener('DOMContentLoaded', function() {
    const nav = document.getElementById('headers');
    
    if (nav) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 20) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
        
        // if (window.scrollY > 20) {
        //     nav.classList.add('scrolled');
        // }
    }
});

 document.addEventListener('DOMContentLoaded', function() {
    // 1. تعريف العناصر داخل المغلف لضمان وجودها
    const menuOpen = document.getElementById('menuOpen');
    const menuClose = document.getElementById('menuClose');
    const navLinks = document.getElementById('nav-links');
    const overlay = document.getElementById('overlay');
    const navHeader = document.getElementById('headers');

    // 2. التحقق من وجود الأيقونة ثم إضافة الحدث
    if (menuOpen && navLinks && overlay) {
        menuOpen.addEventListener('click', () => {
            navLinks.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden'; 
        });
    }

    // 3. وظيفة الإغلاق
    const closeMenu = () => {
        if (navLinks && overlay) {
            navLinks.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    };

    if (menuClose) menuClose.addEventListener('click', closeMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);

    // 4. كود الـ Scroll الخاص بك
    window.addEventListener('scroll', function() {
        if (window.scrollY > 20) {
            navHeader.classList.add('scrolled');
        } else {
            navHeader.classList.remove('scrolled');
        }
    });
});