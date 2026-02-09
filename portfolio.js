// سكريبت الصفحات الداخلية (العربية والإنجليزية)
document.addEventListener('DOMContentLoaded', function() {
    console.log("الصفحة الداخلية جاهزة");
    
    // تأثير شريط التنقل عند التمرير
    const nav = document.querySelector('.portfolio-nav');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            nav.classList.add('nav-scrolled');
        } else {
            nav.classList.remove('nav-scrolled');
        }
    });
    
    // تأثيرات التمرير للعناصر
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealOnScroll = () => {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('visible');
            } else {
                element.classList.remove('visible');
            }
        });
    };
    
    // تهيئة العناصر
    revealElements.forEach(element => {
        element.classList.add('scroll-reveal');
    });
    
    // استدعاء عند التحميل والتغير
    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', revealOnScroll);
    
    // تأثيرات عند الضغط على البطاقات (إضاءة)
    const cards = document.querySelectorAll('.card-enhanced, .skill-card, .platform-card, .contact-card');
    
    cards.forEach(card => {
        card.addEventListener('mousedown', function() {
            this.style.boxShadow = '0 0 30px rgba(0, 217, 255, 0.4)';
            this.style.transform = 'translateY(-10px) scale(0.98)';
        });
        
        card.addEventListener('mouseup', function() {
            this.style.boxShadow = '';
            this.style.transform = 'translateY(-15px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
            this.style.transform = 'translateY(0)';
        });
        
        card.addEventListener('touchstart', function() {
            this.style.boxShadow = '0 0 30px rgba(0, 217, 255, 0.4)';
            this.style.transform = 'translateY(-10px) scale(0.98)';
        });
        
        card.addEventListener('touchend', function() {
            this.style.boxShadow = '';
            this.style.transform = 'translateY(0)';
        });
    });
    
    // تأثيرات عند المرور على الصورة الشخصية
    const profileImg = document.querySelector('.profile-image');
    if (profileImg) {
        profileImg.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotate(3deg)';
        });
        
        profileImg.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0)';
        });
    }
    
    // تأثيرات الأيقونات
    const icons = document.querySelectorAll('.card-icon, .skill-icon, .platform-icon, .contact-icon');
    
    icons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'rotate(10deg) scale(1.1)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'rotate(0) scale(1)';
        });
    });
    
    // التأكد من أن زر البريد الإلكتروني يفتح برنامج الإيميل مباشرة
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // لا تفعل شيئًا إضافيًا، دع المتصفح يتعامل معه
            console.log("فتح بريد الإلكتروني");
        });
    });
    
    // عدادات الإحصائيات المتحركة
    const statNumbers = document.querySelectorAll('.stat-number-large');
    
    const startCounters = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
            const suffix = stat.textContent.replace(/[0-9]/g, '');
            
            let current = 0;
            const increment = target / 60;
            const timer = setInterval(() => {
                current += increment;
                
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                stat.textContent = Math.floor(current) + suffix;
            }, 30);
        });
    };
    
    // بدء العدادات عند ظهورها على الشاشة
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const statsSection = document.querySelector('.stats-container');
    if (statsSection) {
        observer.observe(statsSection);
    }
    
    // تأثيرات الصفحة عند التحميل
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);
    
    // التأكد من أن الصورة لا تنكسر
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.addEventListener('error', function() {
            this.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80';
            this.onerror = null; // منع التكرار
        });
    }
});