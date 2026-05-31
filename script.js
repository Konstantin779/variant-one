// script.js
(function() {
    // Плавный скролл
    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };
    
    // Навигация
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href').slice(1);
            scrollTo(href);
        });
    });
    
    // Кнопки
    const heroOrderBtn = document.getElementById('heroOrderBtn');
    const heroJobBtn = document.getElementById('heroJobBtn');
    const navCta = document.getElementById('navCta');
    
    if (heroOrderBtn) heroOrderBtn.addEventListener('click', () => scrollTo('order-transfer'));
    if (heroJobBtn) heroJobBtn.addEventListener('click', () => scrollTo('job-orda'));
    if (navCta) navCta.addEventListener('click', () => scrollTo('order-transfer'));
    
    // Утилита для статуса
    function showStatus(el, text, isErr = false) {
        if (!el) return;
        el.style.color = isErr ? '#E28743' : '#A3D9A5';
        el.innerHTML = isErr ? `⚠️ ${text}` : `✓ ${text}`;
        setTimeout(() => {
            if (el) el.innerHTML = '';
        }, 5500);
    }
    
    // Форма переводов
    const transForm = document.getElementById('transFormOrder');
    const transMsgDiv = document.getElementById('transMsg');
    
    if (transForm) {
        transForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('orderName')?.value.trim() || '';
            const email = document.getElementById('orderEmail')?.value.trim() || '';
            const langSelect = document.getElementById('orderLangSelect');
            const lang = langSelect?.options[langSelect.selectedIndex]?.text || '';
            const details = document.getElementById('orderDetails')?.value.trim() || '';
            
            if (!name || !email) {
                showStatus(transMsgDiv, 'Заполните имя и email', true);
                return;
            }
            if (!email.includes('@')) {
                showStatus(transMsgDiv, 'Укажите корректный email', true);
                return;
            }
            
            transMsgDiv.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> отправка...';
            
            setTimeout(() => {
                console.log('[НОВЫЙ ЗАКАЗ ПЕРЕВОДА]', { name, email, lang, details, ts: Date.now() });
                showStatus(transMsgDiv, `Заявка принята, ${name.split(' ')[0]}! Свяжемся с вами для перевода с ${lang}. Работаем дистанционно по всей России.`);
                transForm.reset();
            }, 700);
        });
    }
    
    // Форма трудоустройства
    const jobForm = document.getElementById('jobFormCareer');
    const jobMsgDiv = document.getElementById('jobMsg');
    
    if (jobForm) {
        jobForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullname = document.getElementById('jobName')?.value.trim() || '';
            const email = document.getElementById('jobEmail')?.value.trim() || '';
            const langSelect = document.getElementById('jobLangExpert');
            const langExpert = langSelect?.options[langSelect.selectedIndex]?.text || '';
            const exp = document.getElementById('jobExp')?.value.trim() || '';
            
            if (!fullname || !email) {
                showStatus(jobMsgDiv, 'Имя и email обязательны', true);
                return;
            }
            if (!email.includes('@')) {
                showStatus(jobMsgDiv, 'Укажите корректный email', true);
                return;
            }
            
            jobMsgDiv.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> анализ резюме...';
            
            setTimeout(() => {
                console.log('[ЗАЯВКА НА ТРУДОУСТРОЙСТВО]', { fullname, email, langExpert, experience: exp, ts: Date.now() });
                showStatus(jobMsgDiv, `${fullname}, ваша анкета получена! HR свяжется в течение 48 часов. Работаем по всей России.`);
                jobForm.reset();
            }, 700);
        });
    }
    
    // Плавное появление карточек при скролле
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -30px 0px" };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.service-card, .action-card, .contact-card').forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(25px)";
        el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
        observer.observe(el);
    });
    
    console.log('%c🔥 Bunyod // Translate — переводы узбекского и таджикского по всей России', 'color:#E28743; font-size:14px; font-weight:bold');
})();