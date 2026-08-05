// ===== 1. Scroll Progress Bar =====
const bar = document.querySelector('.progress-bar');

// ===== 2. Glowing Cursor Ring =====
const ring = document.querySelector('.cursor-ring');
document.addEventListener('mousemove', (e) => {
    ring.style.left = e.clientX + 'px';
    ring.style.top = e.clientY + 'px';
});

// ===== 3. 3D Parallax on Hero (title tilts as you scroll) =====
const heroTitle = document.querySelector('.hero-content');

window.addEventListener('scroll', () => {
    const y = window.scrollY;
    // Progress bar
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
    // Hero 3D tilt + fade
    if (heroTitle) {
        heroTitle.style.transform = `perspective(1000px) rotateX(${y * 0.06}deg) translateY(${y * 0.35}px)`;
        heroTitle.style.opacity = 1 - y / 600;
    }
});

// ===== 4. Scroll Reveal (sections fly in with 3D) =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// ===== 5. 3D Tilt Cards (follow your mouse) =====
document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        card.style.transform = `perspective(800px) rotateY(${x / 12}deg) rotateX(${-y / 12}deg) translateZ(15px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
    });
});

// ===== 6. AI Chatbot (simple rule-based) =====
const openBtn = document.getElementById('ai-open-btn');
const closeBtn = document.getElementById('ai-close-btn');
const chatBox = document.getElementById('ai-chat-box');
const messagesDiv = document.getElementById('ai-chat-messages');
const userInput = document.getElementById('ai-user-input');
const sendBtn = document.getElementById('ai-send-btn');

openBtn.addEventListener('click', () => { chatBox.style.display = 'flex'; openBtn.style.display = 'none'; });
closeBtn.addEventListener('click', () => { chatBox.style.display = 'none'; openBtn.style.display = 'flex'; });

function getAIResponse(q) {
    q = q.toLowerCase();
    if (q.includes('skill')) return "Pratik is a Python Full-Stack Developer! Frontend: HTML, CSS, JavaScript, Bootstrap. Backend: Python, Django, Flask, FastAPI. Databases: MySQL, PostgreSQL, MongoDB. Plus Generative AI, Automation & Cisco Cybersecurity.";
    if (q.includes('study') || q.includes('student') || q.includes('college')) return "Pratik is a B.Tech CSE student (2027), Cisco Cybersecurity Certified.";
    if (q.includes('project') || q.includes('work')) return "Pratik builds AI automation tools and secure web apps. Open to internships!";
    if (q.includes('contact') || q.includes('linkedin') || q.includes('hire')) return "Connect on LinkedIn: www.linkedin.com/in/pratikdeshmukh16";
    if (q.includes('about')) return "Pratik is a Python Full-Stack Web Developer (B.Tech CSE 2027). He builds complete apps — frontend with HTML/CSS/JS/Bootstrap, backend with Django/Flask/FastAPI, and databases like MySQL & MongoDB — plus Generative AI and Cisco-certified Cybersecurity!";
    if (q.includes('hello') || q.includes('hi')) return "Hello! Ask me about Pratik's skills, projects, or education!";
    return "Try asking about Pratik's skills, education, projects, or contact info!";
}

function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;
    addMessage(text, 'user-message');
    userInput.value = '';
    const bubble = addMessage("Thinking...", 'ai-message');
    bubble.innerText = getAIResponse(text);
}

function addMessage(text, cls) {
    const d = document.createElement('div');
    d.className = cls; d.innerText = text;
    messagesDiv.appendChild(d);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    return d;
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });
// ===== 3D Photo Tilt (photo follows your mouse like a hologram) =====
const photo = document.getElementById('photo3d');
if (photo) {
    photo.addEventListener('mousemove', (e) => {
        const r = photo.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        photo.style.transform = `rotateY(${x / 10}deg) rotateX(${-y / 10}deg)`;
    });
    photo.addEventListener('mouseleave', () => {
        photo.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
}