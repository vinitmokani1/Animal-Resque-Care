/* ===================================================
   PAWSAFE v2 — LOGIN PAGE JAVASCRIPT
   Handles: login, registration, demo creds, animations
   =================================================== */

'use strict';

// ===== DEMO CREDENTIALS =====
const DEMO_CREDENTIALS = {
    user: {
        email:    'user@pawsafe.com',
        password: 'User@1234'
    },
    ngo: {
        org:      'PawSafe NGO Mumbai',
        email:    'team@pawsafe-ngo.org',
        password: 'NGO@rescue2024'
    },
    operator: {
        id:       'OP-00001',
        password: 'Admin@SuperSecure',
        twofa:    '123456'
    }
};

// ===== FLOATING PAW PRINTS =====
function generatePaws() {
    const container = document.getElementById('pawFloats');
    const paws = ['🐾','🐕','🐈','🦮','🐩','🦜','🐇'];
    for (let i = 0; i < 18; i++) {
        const el = document.createElement('div');
        el.className = 'paw-print';
        el.textContent = paws[Math.floor(Math.random() * paws.length)];
        const size = Math.random() * 16 + 18;
        el.style.cssText = `
            left: ${Math.random() * 100}%;
            font-size: ${size}px;
            animation-duration: ${Math.random() * 22 + 18}s;
            animation-delay: ${Math.random() * 15}s;
        `;
        container.appendChild(el);
    }
}

// ===== FILL DEMO CREDENTIALS =====
function fillDemo(role) {
    if (role === 'user') {
        document.getElementById('user-email').value = DEMO_CREDENTIALS.user.email;
        document.getElementById('user-pass').value  = DEMO_CREDENTIALS.user.password;
        showToast('✅ Demo credentials filled!', 'info');
    } else if (role === 'ngo') {
        document.getElementById('ngo-org').value   = DEMO_CREDENTIALS.ngo.org;
        document.getElementById('ngo-email').value = DEMO_CREDENTIALS.ngo.email;
        document.getElementById('ngo-pass').value  = DEMO_CREDENTIALS.ngo.password;
        showToast('✅ NGO demo credentials filled!', 'info');
    } else if (role === 'operator') {
        document.getElementById('op-id').value   = DEMO_CREDENTIALS.operator.id;
        document.getElementById('op-pass').value  = DEMO_CREDENTIALS.operator.password;
        document.getElementById('op-2fa').value   = DEMO_CREDENTIALS.operator.twofa;
        showToast('✅ Operator demo credentials filled!', 'info');
    }
}

// ===== HANDLE LOGIN =====
function handleLogin(role) {
    const btnId = role === 'user' ? 'user-login-btn' : role === 'ngo' ? 'ngo-login-btn' : 'op-login-btn';
    const btn = document.getElementById(btnId);

    // Validate inputs
    if (role === 'user') {
        const email = document.getElementById('user-email').value.trim();
        const pass  = document.getElementById('user-pass').value;
        if (!email) { showToast('⚠️ Please enter your email.', 'error'); return; }
        if (!pass)  { showToast('⚠️ Please enter your password.', 'error'); return; }
        if (!isValidEmail(email)) { showToast('⚠️ Invalid email format.', 'error'); return; }
    } else if (role === 'ngo') {
        const org   = document.getElementById('ngo-org').value.trim();
        const email = document.getElementById('ngo-email').value.trim();
        const pass  = document.getElementById('ngo-pass').value;
        if (!org)   { showToast('⚠️ Please enter your organization name.', 'error'); return; }
        if (!email) { showToast('⚠️ Please enter your official email.', 'error'); return; }
        if (!pass)  { showToast('⚠️ Please enter your password.', 'error'); return; }
        if (!isValidEmail(email)) { showToast('⚠️ Invalid email format.', 'error'); return; }
    } else if (role === 'operator') {
        const id   = document.getElementById('op-id').value.trim();
        const pass = document.getElementById('op-pass').value;
        if (!id)   { showToast('⚠️ Please enter your Operator ID.', 'error'); return; }
        if (!pass) { showToast('⚠️ Please enter your master password.', 'error'); return; }
    }

    // Show loading state
    btn.classList.add('loading');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<span class="btn-text">Authenticating</span><span class="btn-arrow">⏳</span>';
    btn.disabled = true;

    // Simulate authentication (replace with real API call)
    setTimeout(() => {
        // Store session info
        const sessionData = {
            role: role,
            loginTime: new Date().toISOString(),
            name: getRoleName(role)
        };
        sessionStorage.setItem('pawsafe_session', JSON.stringify(sessionData));

        showToast(`✅ Welcome! Redirecting to ${getRoleLabel(role)} portal...`, 'success');

        setTimeout(() => {
            // Redirect to dashboard with role param
            window.location.href = `dashboard.html?role=${role}`;
        }, 1200);
    }, 1800);
}

function getRoleName(role) {
    const names = {
        user: 'PawSafe User',
        ngo:  'NGO / Rescue Team',
        operator: 'System Operator'
    };
    return names[role] || 'User';
}
function getRoleLabel(role) {
    const labels = { user:'User', ngo:'NGO/Rescue Team', operator:'Operator' };
    return labels[role] || 'User';
}

// ===== PASSWORD TOGGLE =====
function togglePass(inputId, btn) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = '🙈';
    } else {
        input.type = 'password';
        btn.textContent = '👁️';
    }
}

// ===== EMAIL VALIDATOR =====
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ===== REGISTER MODAL =====
let currentRegRole = 'user';

function goRegister(role) {
    currentRegRole = role;
    const configs = {
        user: {
            icon: '👤',
            title: 'Create User Account',
            desc: 'Join PawSafe and help rescue animals in need.',
            btnColor: 'var(--user-primary)'
        },
        ngo: {
            icon: '🏥',
            title: 'Register NGO / Rescue Team',
            desc: 'Partner with PawSafe to manage rescue operations.',
            btnColor: 'var(--ngo-primary)'
        }
    };

    const cfg = configs[role];
    document.getElementById('regModalIcon').textContent = cfg.icon;
    document.getElementById('regModalTitle').textContent = cfg.title;
    document.getElementById('regModalDesc').textContent  = cfg.desc;
    document.getElementById('regSubmitBtn').style.background = '';

    document.getElementById('regOverlay').classList.add('active');
    setTimeout(() => document.getElementById('regModal').classList.add('active'), 10);
}

function closeRegModal() {
    document.getElementById('regModal').classList.remove('active');
    setTimeout(() => {
        document.getElementById('regOverlay').classList.remove('active');
        document.getElementById('regForm').reset();
    }, 300);
}

function submitReg(e) {
    e.preventDefault();
    const name  = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const pass  = document.getElementById('reg-pass').value;

    if (pass.length < 8) {
        showToast('⚠️ Password must be at least 8 characters.', 'error');
        return;
    }

    const btn = document.getElementById('regSubmitBtn');
    btn.textContent = 'Registering...';
    btn.disabled = true;

    setTimeout(() => {
        closeRegModal();
        showToast(`✅ Account created for ${name}! Please login.`, 'success');
        btn.textContent = 'Register Now';
        btn.disabled = false;
    }, 1500);
}

// ===== TOAST =====
function showToast(msg, type = 'success') {
    const toast = document.getElementById('loginToast');
    toast.textContent = msg;
    toast.className = `login-toast show ${type}`;
    setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===== ANIMATED STATS COUNTER =====
function animateStat(id, target, duration = 1800) {
    const el = document.getElementById(id);
    if (!el) return;
    const startTime = performance.now();
    const startVal = 0;

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(startVal + (target - startVal) * eased);
        el.textContent = current.toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ===== KEYBOARD SUPPORT =====
function setupKeyboardLogin() {
    // Enter key to submit forms
    ['user-pass', 'ngo-pass', 'op-pass', 'op-2fa'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    if (id.startsWith('user')) handleLogin('user');
                    else if (id.startsWith('ngo')) handleLogin('ngo');
                    else if (id.startsWith('op')) handleLogin('operator');
                }
            });
        }
    });

    // Escape to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeRegModal();
    });
}

// ===== CARD HOVER GLOW EFFECT =====
function setupCardGlow() {
    document.querySelectorAll('.portal-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top)  / rect.height) * 100;
            card.style.setProperty('--mouse-x', x + '%');
            card.style.setProperty('--mouse-y', y + '%');
        });
    });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    generatePaws();
    setupKeyboardLogin();
    setupCardGlow();

    // Animate stats
    setTimeout(() => {
        animateStat('stat-animals',  1284);
        animateStat('stat-rescues',   342);
        animateStat('stat-adopted',   896);
        animateStat('stat-vols',      128);
    }, 500);

    // Check if already logged in
    const session = sessionStorage.getItem('pawsafe_session');
    if (session) {
        try {
            const { role } = JSON.parse(session);
            // Optionally redirect — commented out so user can test login
            // window.location.href = `dashboard.html?role=${role}`;
        } catch(e) {}
    }
});
