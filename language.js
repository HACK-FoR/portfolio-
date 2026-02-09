// سكريبت صفحة اختيار اللغة
document.addEventListener('DOMContentLoaded', function() {
    console.log("صفحة اختيار اللغة جاهزة");
    
    // تأثير الكتابة للعنوان الفرعي
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const text = typingText.getAttribute('data-text');
        const cursor = document.querySelector('.cursor');
        
        let index = 0;
        let isDeleting = false;
        let isEnd = false;
        
        function type() {
            const currentText = text.substring(0, index);
            typingText.textContent = currentText;
            
            if (!isDeleting && index < text.length) {
                // الكتابة
                index++;
                setTimeout(type, 100);
            } else if (isDeleting && index > 0) {
                // المسح
                index--;
                setTimeout(type, 50);
            } else {
                // التبديل بين الكتابة والمسح
                isDeleting = !isDeleting;
                
                if (!isDeleting) {
                    isEnd = true;
                }
                
                setTimeout(type, 1000);
            }
        }
        
        // بدء تأثير الكتابة بعد تأخير
        setTimeout(type, 1500);
    }
    
    // عدادات الإحصائيات المتحركة
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const suffix = stat.parentElement.querySelector('.stat-label').textContent.includes('ألف') ? 'K+' : 
                      stat.parentElement.querySelector('.stat-label').textContent.includes('مليون') ? 'M+' : '+';
        
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (suffix.includes('K+') || suffix.includes('M+')) {
                stat.textContent = Math.floor(current) + suffix;
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 30);
    });
    
    // تأثيرات عند تحميل الصفحة
    const animateElements = document.querySelectorAll('.animate-btn');
    
    animateElements.forEach((element, index) => {
        const delay = element.getAttribute('data-delay') || 0;
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 600 + (delay * 1000));
    });
    
    // تأثيرات الخلفية المتحركة
    createParticles();
    
    function createParticles() {
        const bgAnimation = document.querySelector('.bg-animation');
        
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // أحجام وألوان عشوائية
            const size = Math.random() * 15 + 5;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            // تدرجات ألوان عشوائية
            const gradients = [
                'linear-gradient(135deg, #00d9ff, #9d4dff)',
                'linear-gradient(135deg, #ff4d8d, #ffb74d)',
                'linear-gradient(135deg, #00ff9d, #00d9ff)'
            ];
            particle.style.background = gradients[Math.floor(Math.random() * gradients.length)];
            
            // شفافية عشوائية
            particle.style.opacity = Math.random() * 0.3 + 0.1;
            
            // مواضع عشوائية
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.left = `${Math.random() * 100}%`;
            
            // حركة عشوائية
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 5;
            particle.style.animation = `floatParticle ${duration}s infinite linear ${delay}s`;
            
            bgAnimation.appendChild(particle);
        }
    }
    
    // تأثير عند المرور على الأزرار
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = this.classList.contains('arabic-btn') ? 
                'translateY(-5px) translateX(5px)' : 'translateY(-5px) translateX(-5px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = this.classList.contains('arabic-btn') ? 
                'translateY(-5px) translateX(5px)' : 'translateY(-5px) translateX(-5px)';
        });
    });
    
    // التأكد من أن الصورة لا تنكسر
    const profileImage = document.querySelector('.profile-image-main');
    if (profileImage) {
        profileImage.addEventListener('error', function() {
            this.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80';
        });
    }
});