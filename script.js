// Theme Toggle
function toggleTheme() {
    const body = document.body;
    const themeToggle = document.querySelector('.theme-toggle');
    
    if (body.getAttribute('data-theme') === 'light') {
        body.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'dark');
    } else {
        body.setAttribute('data-theme', 'light');
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'light');
    }
}

// Load saved theme
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
        document.querySelector('.theme-toggle').textContent = '☀️';
    }
});

// Mobile Menu Toggle
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
    
    const btn = document.querySelector('.mobile-menu-btn');
    btn.classList.toggle('active');
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.remove('active');
        document.querySelector('.mobile-menu-btn').classList.remove('active');
    });
});

// Lesson Navigation
function showLesson(lessonId) {
    // Remove active class from all tabs
    document.querySelectorAll('.lesson-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all content
    document.querySelectorAll('.lesson-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Add active class to clicked tab
    event.target.classList.add('active');
    
    // Show corresponding content
    document.getElementById(lessonId).classList.add('active');
    
    // Smooth scroll to content
    document.getElementById(lessonId).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Quiz Functionality
function checkQuiz() {
    const correctAnswers = {
        q1: 'b',  // int
        q2: 'b',  // cout
        q3: 'c',  // 3
        q4: 'b',  // Manzil
        q5: 'c'   // vector
    };
    
    let score = 0;
    let total = Object.keys(correctAnswers).length;
    
    Object.keys(correctAnswers).forEach(question => {
        const selected = document.querySelector(`input[name="${question}"]:checked`);
        if (selected && selected.value === correctAnswers[question]) {
            score++;
        }
    });
    
    const resultDiv = document.getElementById('quiz-result');
    const percentage = (score / total) * 100;
    
    if (percentage >= 60) {
        resultDiv.className = 'success';
        resultDiv.innerHTML = `🎉 Tabriklayman! Siz ${score}/${total} to'g'ri javob berdingiz (${percentage}%)`;
    } else {
        resultDiv.className = 'error';
        resultDiv.innerHTML = `😔 Kechirasiz! Siz ${score}/${total} to'g'ri javob berdingiz (${percentage}%). Qayta urinib ko'ring!`;
    }
    
    resultDiv.style.display = 'block';
}

// Form Submission
function submitForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const inputs = form.querySelectorAll('input, textarea');
    
    // Simulate form submission
    alert('📨 Xabaringiz muvaffaqiyatli yuborildi! Tez orada javob beramiz.');
    
    // Reset form
    inputs.forEach(input => {
        if (input.type !== 'submit') {
            input.value = '';
        }
    });
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll spy for navigation highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add animation on scroll for cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.about-card, .example-card, .level-card, .stl-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Console code typing effect for hero
function typeWriter() {
    const codeElement = document.querySelector('.code-preview code');
    if (!codeElement) return;
    
    const text = codeElement.innerHTML;
    codeElement.innerHTML = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            codeElement.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 20);
        }
    }
    
    type();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Type writer effect
    setTimeout(typeWriter, 1000);
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 15, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
    }
    
    if (document.body.getAttribute('data-theme') === 'light') {
        if (scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    }
});

// Active link highlighting
function setActiveLink() {
    const currentSection = getCurrentSection();
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

function getCurrentSection() {
    const sections = document.querySelectorAll('section[id]');
    let current = 'home';
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
            current = section.id;
        }
    });
    
    return current;
}

window.addEventListener('scroll', setActiveLink);

// Add floating animation to logo
document.querySelector('.logo-icon').style.animation = 'float 3s ease-in-out infinite';

const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
    }
`;
document.head.appendChild(style);

// Copy code functionality
document.querySelectorAll('.code-block, .example-card pre').forEach(block => {
    block.style.cursor = 'pointer';
    block.title = 'Kodni nusxalash uchun bosing';
    
    block.addEventListener('click', () => {
        const code = block.querySelector('code');
        if (code) {
            const text = code.innerText;
            navigator.clipboard.writeText(text).then(() => {
                // Show tooltip
                const tooltip = document.createElement('div');
                tooltip.textContent = '✅ Kod nusxalandi!';
                tooltip.style.cssText = `
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: #00C853;
                    color: white;
                    padding: 1rem 2rem;
                    border-radius: 8px;
                    z-index: 10000;
                    animation: fadeOut 1s forwards;
                `;
                document.body.appendChild(tooltip);
                
                setTimeout(() => {
                    tooltip.remove();
                }, 1000);
            });
        }
    });
});

// Add fadeOut animation
const animStyle = document.createElement('style');
animStyle.textContent = `
    @keyframes fadeOut {
        0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
    }
`;
document.head.appendChild(animStyle);

// Keyboard navigation for lessons
document.addEventListener('keydown', (e) => {
    if (e.key >= '1' && e.key <= '9') {
        const tabs = document.querySelectorAll('.lesson-tab');
        const index = parseInt(e.key) - 1;
        if (tabs[index]) {
            tabs[index].click();
        }
    }
});

// Lazy loading for images (if any added later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

console.log('🚀 DCODE C++ loaded successfully!');
console.log('Bu platforma C++ dasturlash tilini o\'rganish uchun yaratilgan.');