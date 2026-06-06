// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', function() {
    initLazyLoad();
    initNavigation();
    initHeroAnimations();
    initScrollAnimations();
    initBackToTop();
    initPortfolioFilter();
    initSmoothScroll();
    initSkillBars();
    initKeyboardTyping();
    initVideoHover();
    initImageClick();
});

// ===== 图片懒加载 =====
function initLazyLoad() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
    });
    
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        if (!video.hasAttribute('preload')) {
            video.setAttribute('preload', 'none');
        }
    });
}

// ===== Navigation =====
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// ===== Hero Animations =====
function initHeroAnimations() {
    const heroContent = document.querySelector('.hero-content');
    setTimeout(() => {
        heroContent?.classList.add('animate');
    }, 100);

    // 鼠标在Hero的动态交互
    initHeroMouseMove();
}

// ===== Hero Mouse Move Effects =====
function initHeroMouseMove() {
    const hero = document.querySelector('.hero');
    const heroBg = document.querySelector('.hero-bg');
    const heroGrid = document.querySelector('.hero-grid-pattern');
    const orb1 = document.querySelector('.orb-1');
    const orb2 = document.querySelector('.orb-2');
    const orb3 = document.querySelector('.orb-3');

    if (!hero) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        mouseX = (e.clientX - rect.left) / rect.width - 0.5;
        mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    });

    // 平滑动画循环
    function animate() {
        // 缓动效果
        currentX += (mouseX - currentX) * 0.08;
        currentY += (mouseY - currentY) * 0.08;

        // 背景移动
        if (heroBg) {
            heroBg.style.transform = `translate(${currentX * 15}px, ${currentY * 15}px)`;
        }

        if (heroGrid) {
            heroGrid.style.transform = `translate(${currentX * 10}px, ${currentY * 10}px)`;
        }

        // 光斑跟随
        if (orb1) {
            orb1.style.transform = `translate(${currentX * 30}px, ${currentY * 20}px)`;
        }

        if (orb2) {
            orb2.style.transform = `translate(${-currentX * 25}px, ${-currentY * 15}px)`;
        }

        if (orb3) {
            orb3.style.transform = `translate(${currentX * 20}px, ${-currentY * 25}px)`;
        }

        requestAnimationFrame(animate);
    }

    animate();

    // 粒子跟随鼠标
    initParticleFollow();
}

// ===== Particle Follow Mouse =====
function initParticleFollow() {
    const particles = document.querySelectorAll('.particle');
    const hero = document.querySelector('.hero');
    
    if (!hero || particles.length === 0) return;

    particles.forEach((particle, index) => {
        // 给粒子添加随机属性
        particle.style.setProperty('--random-x', `${Math.random() * 100 - 50}`);
        particle.style.setProperty('--random-y', `${Math.random() * 100 - 50}`);
    });

    particleMouseEffect();
}

function particleMouseEffect() {
    const particles = document.querySelectorAll('.particle');
    const hero = document.querySelector('.hero');

    if (!hero) return;

    hero.addEventListener('mousemove', (e) => {
        particles.forEach((particle, index) => {
            const rect = hero.getBoundingClientRect();
            const particleRect = particle.getBoundingClientRect();
            
            const particleCenterX = particleRect.left + particleRect.width / 2;
            const particleCenterY = particleRect.top + particleRect.height / 2;

            const dx = e.clientX - particleCenterX;
            const dy = e.clientY - particleCenterY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 200) {
                const force = (200 - distance) / 200;
                const moveX = (dx / distance) * force * 30;
                const moveY = (dy / distance) * force * 30;
                
                particle.style.transform = `translate(${moveX}px, ${moveY}px)`;
            } else {
                particle.style.transform = 'translate(0, 0)';
            }
        });
    });
}

// ===== Video Hover Play =====
function initVideoHover() {
    const videoItems = document.querySelectorAll('.collage-item.video-item video');
    
    videoItems.forEach(video => {
        video.addEventListener('mouseenter', () => {
            video.play().catch(e => console.log('Video play prevented'));
        });
        
        video.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0;
        });
    });
}

// ===== Scroll Animations =====
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 作品集分类动画
                if (entry.target.classList.contains('portfolio-category')) {
                    entry.target.classList.add('animate-in');
                    
                    // 处理分类内的所有拼图容器
                    const collages = entry.target.querySelectorAll('.portfolio-collage');
                    let itemIndex = 0;
                    collages.forEach(collage => {
                        const items = collage.querySelectorAll('.collage-item');
                        items.forEach((item) => {
                            item.style.animation = 'none';
                            item.offsetHeight; // 触发重排
                            item.style.animation = `itemFadeIn 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards`;
                            item.style.animationDelay = `${itemIndex * 0.05}s`;
                            itemIndex++;
                        });
                    });
                }
                
                // 关于我部分动画
                if (entry.target.classList.contains('about-skills')) {
                    const tags = entry.target.querySelectorAll('.skill-tag');
                    tags.forEach((tag, idx) => {
                        tag.style.animation = 'none';
                        tag.offsetHeight;
                        tag.style.animation = `skill-tag-float 0.6s ease-out forwards`;
                        tag.style.animationDelay = `${idx * 0.1}s`;
                    });
                }
                if (entry.target.classList.contains('about-timeline')) {
                    const items = entry.target.querySelectorAll('.timeline-item');
                    items.forEach((item, idx) => {
                        item.style.animation = 'none';
                        item.offsetHeight;
                        item.style.animation = `timeline-item-fade 0.6s ease-out forwards`;
                        item.style.animationDelay = `${idx * 0.1}s`;
                    });
                }
                
                // 其他元素
                if (!entry.target.classList.contains('portfolio-category') && 
                    !entry.target.classList.contains('about-skills') && 
                    !entry.target.classList.contains('about-timeline')) {
                    entry.target.classList.add('animate-in');
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    const elements = document.querySelectorAll(
        '.about-profile, .about-text, .about-skills, .about-timeline, ' +
        '.portfolio-category, .contact-card, .section-header'
    );

    elements.forEach((el, index) => {
        if (!el.classList.contains('portfolio-category') && 
            !el.classList.contains('about-skills') && 
            !el.classList.contains('about-timeline')) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(25px)';
            el.style.transition = `opacity 0.6s ease-out ${index * 0.08}s, transform 0.6s ease-out ${index * 0.08}s`;
        }
        observer.observe(el);
    });
}

// ===== Portfolio Filter =====
function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioCategories = document.querySelectorAll('.portfolio-category');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            // Filter categories
            portfolioCategories.forEach(category => {
                const categoryName = category.getAttribute('data-category');
                
                if (filter === 'all' || categoryName === filter) {
                    category.style.display = 'block';
                    // 重新触发动画
                    category.classList.remove('animate-in');
                    category.style.opacity = '0';
                    category.style.transform = 'translateY(30px)';
                    setTimeout(() => {
                        category.classList.add('animate-in');
                    }, 50);
                } else {
                    category.style.display = 'none';
                }
            });
        });
    });
}

// Add animate-in class styles dynamically
const animateStyles = document.createElement('style');
animateStyles.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(animateStyles);

// ===== Back to Top =====
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== Skill Bars =====
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar');
    if (skillBars.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.querySelector('.skill-progress');
                if (progress) {
                    const width = progress.style.width;
                    progress.style.width = '0%';
                    setTimeout(() => {
                        progress.style.width = width;
                    }, 100);
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => observer.observe(bar));
}

// ===== Keyboard Typing Animation =====
function initKeyboardTyping() {
    const lines = [
        '平面设计师 · 包装设计师',
        '懂设计 · 懂落地',
        '四川成都 · 24岁'
    ];
    
    const typingElement = document.createElement('div');
    typingElement.className = 'typing-text';
    typingElement.innerHTML = `<span class="typing-line"></span>`;
    
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.appendChild(typingElement);
    }
    
    let lineIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    const typingLine = document.querySelector('.typing-line');
    
    function typeNext() {
        const currentLine = lines[lineIndex];
        
        if (!isDeleting) {
            typingLine.textContent = currentLine.substring(0, charIndex + 1);
            charIndex++;
            
            if (charIndex === currentLine.length) {
                isDeleting = true;
                setTimeout(typeNext, 2000);
                return;
            }
        } else {
            typingLine.textContent = currentLine.substring(0, charIndex - 1);
            charIndex--;
            
            if (charIndex === 0) {
                isDeleting = false;
                lineIndex = (lineIndex + 1) % lines.length;
            }
        }
        
        setTimeout(typeNext, isDeleting ? 50 : 100);
    }
    
    setInterval(typeNext, 800);
}

// ===== Image Click Modal =====
function initImageClick() {
    const collageItems = document.querySelectorAll('.collage-item');
    
    collageItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // 防止冒泡，避免误触
            e.stopPropagation();
            
            const media = item.querySelector('img, video');
            if (!media) return;
            
            const src = media.src || media.currentSrc;
            const isVideo = media.tagName === 'VIDEO';
            const alt = media.alt || '';
            
            showModal(src, isVideo, alt);
        });
    });
}

function showModal(src, isVideo, alt) {
    // 创建模态框
    const modal = document.createElement('div');
    modal.className = 'media-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content-wrapper">
            <button class="modal-close" aria-label="关闭">&times;</button>
            <div class="modal-media-container">
                ${isVideo ? `
                    <video src="${src}" controls autoplay loop></video>
                ` : `
                    <img src="${src}" alt="${alt}">
                `}
            </div>
        </div>
    `;
    
    // 添加模态框样式
    const modalStyles = document.createElement('style');
    modalStyles.textContent = `
        .media-modal {
            position: fixed;
            inset: 0;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1rem;
            background: rgba(0, 0, 0, 0.95);
            animation: modalFadeIn 0.3s ease-out;
        }
        
        @keyframes modalFadeIn {
            from {
                opacity: 0;
            }
            to {
                opacity: 1;
            }
        }
        
        .modal-overlay {
            position: absolute;
            inset: 0;
        }
        
        .modal-content-wrapper {
            position: relative;
            max-width: 95vw;
            max-height: 95vh;
            animation: modalSlideIn 0.3s ease-out;
        }
        
        @keyframes modalSlideIn {
            from {
                opacity: 0;
                transform: scale(0.9);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
        
        .modal-close {
            position: absolute;
            top: -3rem;
            right: 0;
            width: 3rem;
            height: 3rem;
            border: none;
            background: rgba(255, 255, 255, 0.1);
            color: white;
            border-radius: 50%;
            font-size: 2rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            z-index: 1;
        }
        
        .modal-close:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: rotate(90deg);
        }
        
        .modal-media-container {
            max-width: 90vw;
            max-height: 85vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-media-container img,
        .modal-media-container video {
            max-width: 100%;
            max-height: 85vh;
            object-fit: contain;
            border-radius: 0.5rem;
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
        }
    `;
    
    document.head.appendChild(modalStyles);
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // 关闭模态框
    const closeModal = () => {
        modal.style.animation = 'modalFadeIn 0.3s ease-out reverse';
        setTimeout(() => {
            modal.remove();
            modalStyles.remove();
            document.body.style.overflow = '';
        }, 300);
    };
    
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}
