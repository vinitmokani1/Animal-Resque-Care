/* ===== PAWSAFE PORTAL LOGIN CONTROLLER ===== */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initPortalSelector();
    initLoginForm();
});

// ===== 1. CANVAS PARTICLE SYSTEM =====
function initParticles() {
    const canvas = document.getElementById('loginParticles');
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    const particleCount = 45;
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    class Particle {
        constructor() {
            this.reset();
            // Start at random y positions initially so they don't all rise together
            this.y = Math.random() * canvas.height;
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 20;
            this.size = Math.random() * 4 + 1;
            this.speedY = Math.random() * 0.8 + 0.3;
            this.speedX = Math.sin(Math.random() * 2) * 0.2;
            this.alpha = Math.random() * 0.5 + 0.15;
            this.fadeSpeed = 0.002;
        }
        
        update() {
            this.y -= this.speedY;
            this.x += this.speedX;
            
            // Fade out as they get to the top
            if (this.y < canvas.height * 0.3) {
                this.alpha -= this.fadeSpeed;
            }
            
            // Reset if out of bounds or invisible
            if (this.y < -20 || this.alpha <= 0) {
                this.reset();
            }
        }
        
        draw() {
            // Get active color theme from body element
            let color = 'rgba(99, 102, 241, '; // default indigo
            if (document.body.classList.contains('theme-customer')) {
                color = 'rgba(16, 185, 129, '; // Emerald
            } else if (document.body.classList.contains('theme-ngo')) {
                color = 'rgba(236, 72, 153, '; // Pink
            } else if (document.body.classList.contains('theme-developer')) {
                color = 'rgba(59, 130, 246, '; // Blue
            }
            
            ctx.fillStyle = color + this.alpha + ')';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Instantiate particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ===== 2. PORTAL SELECTION TOGGLE (SLIDING RADIOS) =====
function initPortalSelector() {
    const options = document.querySelectorAll('.portal-option');
    const pill = document.getElementById('slidingPill');
    const emailInput = document.getElementById('loginEmail');
    const quickFillBtn = document.getElementById('quickFillBtn');
    
    const demoCredentials = {
        customer: { email: 'user@pawsafe.com', password: 'password123' },
        ngo: { email: 'ngo@pawsafe.com', password: 'password123' },
        developer: { email: 'dev@pawsafe.com', password: 'password123' }
    };
    
    function updateThemeAndSelector(selectedRole, index) {
        // Update active class on options
        options.forEach(opt => opt.classList.remove('active'));
        options[index].classList.add('active');
        
        // Translate sliding pill (each choice takes exactly 100% shift)
        pill.style.transform = `translateX(${index * 100}%)`;
        
        // Update theme class on body
        document.body.className = ''; // Reset
        document.body.classList.add(`theme-${selectedRole}`);
        
        // Update input credentials with default placeholders
        emailInput.placeholder = `${selectedRole}@pawsafe.com`;
    }
    
    options.forEach((option, index) => {
        const radio = option.querySelector('input[type="radio"]');
        
        option.addEventListener('click', () => {
            radio.checked = true;
            updateThemeAndSelector(radio.value, index);
            
            // Automatically fill demo values when switching role
            emailInput.value = demoCredentials[radio.value].email;
        });
    });
    
    // Quick autofill demo button
    quickFillBtn.addEventListener('click', () => {
        const activeRadio = document.querySelector('input[name="portalRole"]:checked');
        const role = activeRadio.value;
        const passwordInput = document.getElementById('loginPassword');
        
        emailInput.value = demoCredentials[role].email;
        passwordInput.value = demoCredentials[role].password;
        
        // Simple visual pulse feedback
        quickFillBtn.style.transform = 'scale(0.95)';
        setTimeout(() => quickFillBtn.style.transform = 'scale(1)', 100);
    });
    
    // Set default customer theme initially
    updateThemeAndSelector('customer', 0);
}

// ===== 3. FORM SUBMIT & ROUTING =====
function initLoginForm() {
    const form = document.getElementById('loginForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const activeRadio = document.querySelector('input[name="portalRole"]:checked');
        const role = activeRadio.value;
        const email = document.getElementById('loginEmail').value;
        
        // Setup mock user profile data matching role
        const names = {
            customer: 'Alex Johnson (Customer)',
            ngo: 'Sarah Lin (NGO Officer)',
            developer: 'David Chen (Dev Lead)'
        };
        
        const userObj = {
            name: names[role] || 'Demo User',
            email: email,
            role: role
        };
        
        // Save to sessionStorage
        sessionStorage.setItem('currentRole', role);
        sessionStorage.setItem('currentUser', JSON.stringify(userObj));
        
        // Redirect to dashboard page
        window.location.href = 'index.html';
    });
}
