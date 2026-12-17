

const API = 'http://localhost:8081/api';


let currentRole = sessionStorage.getItem('currentRole') || 'customer';
let currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{"name": "Demo User", "email": "user@pawsafe.com", "role": "customer"}');

const STORAGE_KEYS = {
    rescues: 'pawsafe_rescues',
    animals: 'pawsafe_animals',
    medical: 'pawsafe_medical',
    adoptions: 'pawsafe_adoptions',
    volunteers: 'pawsafe_volunteers'
};

function getStoredRescues() {
    try {
        const stored = localStorage.getItem(STORAGE_KEYS.rescues);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
    } catch(e) { console.error('Error reading rescues from localStorage:', e); }
    return null;
}

function persistRescues(list) {
    try {
        localStorage.setItem(STORAGE_KEYS.rescues, JSON.stringify(list));
    } catch(e) { console.error('Error saving rescues to localStorage:', e); }
}


let animals = [];
let rescues = getStoredRescues() || [];
let medicalRecords = [];
let adoptions = [];
let volunteers = [];


const sampleAnimals = [
    { id:1, name:'Max', species:'Dog', breed:'Golden Retriever', age:'3 years', gender:'Male', status:'Rescued', location:'MG Road, Ahmedabad', description:'Found injured near highway', rescueDate:'2024-01-15', weight:28 },
    { id:2, name:'Luna', species:'Cat', breed:'Persian', age:'1 year', gender:'Female', status:'Under Treatment', location:'Satellite Area', description:'Dehydrated, needs care', rescueDate:'2024-01-18', weight:4.2 },
    { id:3, name:'Oreo', species:'Dog', breed:'Dalmatian', age:'2 years', gender:'Male', status:'Available for Adoption', location:'CG Road', description:'Friendly, good with kids', rescueDate:'2024-01-10', weight:20 },
    { id:4, name:'Tweety', species:'Bird', breed:'Parrot', age:'Unknown', gender:'Unknown', status:'Rescued', location:'Navrangpura', description:'Injured wing', rescueDate:'2024-01-20', weight:0.3 },
    { id:5, name:'Bella', species:'Cat', breed:'Siamese', age:'4 years', gender:'Female', status:'Adopted', location:'Bopal', description:'Sweet and calm', rescueDate:'2024-01-05', weight:3.8 },
    { id:6, name:'Rocky', species:'Dog', breed:'German Shepherd', age:'1.5 years', gender:'Male', status:'Available for Adoption', location:'Maninagar', description:'Playful, trained, great guard dog', rescueDate:'2024-01-22', weight:24 },
    { id:7, name:'Milo', species:'Cat', breed:'Indie', age:'6 months', gender:'Male', status:'Available for Adoption', location:'Prahlad Nagar', description:'Cute kitten, super affectionate', rescueDate:'2024-01-24', weight:2.1 }
];

const sampleRescues = [
    { id:1, location:'Ashram Road, Ahmedabad', animalType:'Dog', urgency:'High', volunteer:'Raj Mehta', status:'In Progress', notes:'Large dog trapped under debris near flyover', date:'2024-01-21', reportedBy:'Ramesh Patel', contactNumber:'+91 98765 11111', gpsLat: 23.0300, gpsLng: 72.5800, source:'Customer SOS Report' },
    { id:2, location:'Vastrapur Lake, Ahmedabad', animalType:'Bird', urgency:'Medium', volunteer:'Priya Shah', status:'Dispatched', notes:'Injured bird near lake edge walkway', date:'2024-01-21', reportedBy:'Ananya Sharma', contactNumber:'+91 98765 22222', gpsLat: 23.0380, gpsLng: 72.5290, source:'Customer SOS Report' },
    { id:3, location:'SG Highway, Ahmedabad', animalType:'Cat', urgency:'Low', volunteer:'Amit Patel', status:'Completed', notes:'Cat rescued safely from roadside drain', date:'2024-01-20', reportedBy:'Vikram Singh', contactNumber:'+91 98765 33333', gpsLat: 23.0500, gpsLng: 72.5100, source:'Customer SOS Report' }
];

const sampleMedical = [
    { id:1, animal:'Max', species:'Dog', condition:'Leg fracture', treatment:'Cast + Rest', vet:'Dr. Sharma', date:'2024-01-15', status:'Active', notes:'Follow-up in 2 weeks' },
    { id:2, animal:'Luna', species:'Cat', condition:'Dehydration', treatment:'IV Fluids', vet:'Dr. Patel', date:'2024-01-18', status:'Active', notes:'Monitor daily' },
    { id:3, animal:'Bella', species:'Cat', condition:'Parasites', treatment:'Deworming', vet:'Dr. Shah', date:'2024-01-05', status:'Recovered', notes:'Fully recovered' }
];

const sampleAdoptions = [
    { id:1, applicant:'Rahul Gupta', animal:'Oreo', contact:'+91 98765 43210', status:'Pending', address:'Satellite, Ahmedabad', notes:'Has yard, family with kids' },
    { id:2, applicant:'Sneha Joshi', animal:'Bella', contact:'+91 87654 32109', status:'Completed', address:'Bodakdev, Ahmedabad', notes:'Experienced cat owner' }
];

const sampleVolunteers = [
    { id:1, name:'Raj Mehta', role:'Rescue Team', phone:'+91 98765 11111', email:'raj@pawsafe.com', availability:'Full Time', status:'Active' },
    { id:2, name:'Priya Shah', role:'Veterinary Assistant', phone:'+91 87654 22222', email:'priya@pawsafe.com', availability:'Weekends', status:'Active' },
    { id:3, name:'Amit Patel', role:'Foster Caretaker', phone:'+91 76543 33333', email:'amit@pawsafe.com', availability:'On Call', status:'Active' }
];

const ROLE_CONFIGS = {
    customer: {
        badgeText: 'Customer Portal',
        badgeIcon: '👤',
        badgeClass: '',
        nav: [
            { section: 'customer-portal', icon: '🏠', label: 'Customer Portal Home' },
            { section: 'animals', icon: '🐶', label: 'Pet Adoption Gallery' },
            { section: 'adoptions', icon: '❤️', label: 'My Applications' },
            { section: 'volunteers', icon: '🙋', label: 'Volunteer Signup' }
        ],
        defaultSection: 'customer-portal'
    },
    ngo: {
        badgeText: 'NGO Shelter Staff',
        badgeIcon: '🏥',
        badgeClass: 'role-ngo',
        nav: [
            { section: 'dashboard', icon: '🏠', label: 'Shelter Dashboard' },
            { section: 'animals', icon: '🐶', label: 'Animals Inventory' },
            { section: 'rescues', icon: '🚑', label: 'Rescue Operations' },
            { section: 'medical', icon: '💊', label: 'Medical Records' },
            { section: 'adoptions', icon: '❤️', label: 'Adoption Requests' },
            { section: 'volunteers', icon: '🙋', label: 'Volunteer Team' }
        ],
        defaultSection: 'dashboard'
    },
    developer: {
        badgeText: 'Developer Console',
        badgeIcon: '⚡',
        badgeClass: 'role-developer',
        nav: [
            { section: 'developer-portal', icon: '⚡', label: 'Developer Console' },
            { section: 'dashboard', icon: '📊', label: 'System Audit (NGO)' },
            { section: 'animals', icon: '🐶', label: 'Animals Database' },
            { section: 'rescues', icon: '🚑', label: 'Rescues API Stream' }
        ],
        defaultSection: 'developer-portal'
    }
};


document.addEventListener('DOMContentLoaded', () => {
    // If no session exists, redirect
    if (!sessionStorage.getItem('currentRole')) {
        window.location.replace('login.html');
        return;
    }

    generateParticles();
    loadAll();
    setupButtons();
    setupSearch();
    startRealtimeUpdates();
    setupForms();


    applyRoleConfiguration(currentRole);
    

    showToast(`Welcome back, ${currentUser.name}!`, 'success');
});

function applyRoleConfiguration(role) {
    const config = ROLE_CONFIGS[role];

    const badge = document.getElementById('topbarRoleBadge');
    document.getElementById('roleBadgeIcon').textContent = config.badgeIcon;
    document.getElementById('roleBadgeText').textContent = config.badgeText;
    badge.className = `active-role-badge ${config.badgeClass}`;

    // Update Sidebar Role Pill
    document.getElementById('sidebarRoleLabel').textContent = config.badgeText;

    // Render Navigation Links
    renderSidebarNav(config.nav);

    // Switch to Default Section
    navigateToSection(config.defaultSection);

    // Render Customer or Developer view if applicable
    if (role === 'customer') renderCustomerPortal();
    if (role === 'ngo') renderNGOCustomerReports();
    if (role === 'developer') runSystemPing();
}

function renderSidebarNav(navItems) {
    const container = document.getElementById('navLinks');
    container.innerHTML = navItems.map(item => `
        <li>
            <a href="#" class="nav-link" data-section="${item.section}">
                <span class="nav-icon">${item.icon}</span> ${item.label}
            </a>
        </li>
    `).join('');

    // Attach click listeners to new nav links
    container.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            navigateToSection(link.dataset.section);
            if (window.innerWidth < 900) document.getElementById('sidebar').classList.remove('open');
        });
    });
}

function navigateToSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.toggle('active', l.dataset.section === sectionId);
    });

    const targetSection = document.getElementById(`section-${sectionId}`);
    if (targetSection) {
        targetSection.classList.add('active');
        const activeLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
        if (activeLink) {
            document.getElementById('pageTitle').textContent = activeLink.textContent.trim();
        }
    }

    if (sectionId === 'customer-portal') renderCustomerPortal();
    if (sectionId === 'dashboard') renderNGOCustomerReports();
    if (sectionId === 'rescues') initRescueMap();
    if (sectionId === 'developer-portal') runSystemPing();
}

function showPortalSwitchModal() {
    openModal('switchPortalModal');
}

function switchRoleAndNavigate(role) {
    closeModal('switchPortalModal');
    currentRole = role;
    sessionStorage.setItem('currentRole', role);

    const names = {
        customer: 'Alex Johnson (Customer)',
        ngo: 'Sarah Lin (NGO Officer)',
        developer: 'David Chen (Dev Lead)'
    };
    const emails = {
        customer: 'user@pawsafe.com',
        ngo: 'ngo@pawsafe.com',
        developer: 'dev@pawsafe.com'
    };
    currentUser = {
        name: names[role] || 'Demo User',
        email: emails[role] || `${role}@pawsafe.com`,
        role: role
    };
    sessionStorage.setItem('currentUser', JSON.stringify(currentUser));

    applyRoleConfiguration(role);
    showToast(`Switched to ${ROLE_CONFIGS[role].badgeText}`, 'info');
}

function logout() {
    closeModal('switchPortalModal');
    sessionStorage.clear();
    window.location.replace('login.html');
}

// ===== CUSTOMER PORTAL LOGIC =====
let customerSelectedSpecies = 'All';

function renderCustomerPortal() {
    renderCustomerAdoptionGrid();
    renderCustomerRescueTracker();
    renderNGOCustomerReports();
}

function renderCustomerAdoptionGrid() {
    const grid = document.getElementById('customerAdoptionGrid');
    if (!grid) return;

    const availablePets = animals.filter(a => a.status === 'Available for Adoption' || a.status === 'Rescued');
    const searchQ = document.getElementById('customerSearchInput')?.value.toLowerCase() || '';

    const filtered = availablePets.filter(p => {
        const matchesSpecies = customerSelectedSpecies === 'All' || p.species === customerSelectedSpecies;
        const matchesSearch = !searchQ || p.name.toLowerCase().includes(searchQ) || (p.breed || '').toLowerCase().includes(searchQ);
        return matchesSpecies && matchesSearch;
    });

    if (!filtered.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-state-icon">🐶</div><p>No pets matching criteria</p></div>`;
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="pet-adopt-card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                <div class="pet-avatar-large">${speciesEmoji(p.species)}</div>
                <span class="status-badge" style="background:rgba(0,217,165,0.15);color:var(--primary);font-size:11px;padding:4px 10px;border-radius:12px;">Ready for Home</span>
            </div>
            <div>
                <div class="pet-adopt-name">${p.name}</div>
                <div class="pet-adopt-meta">${p.breed || p.species} ${p.age ? '· ' + p.age : ''}</div>
            </div>
            <p class="pet-adopt-desc">${p.description || 'A healthy rescue pet eager to find a loving home.'}</p>
            <button class="btn-adopt-act" onclick="openCustomerAdoptModal('${p.name}')">
                ❤️ Adopt ${p.name}
            </button>
        </div>
    `).join('');
}

function filterCustomerPets() {
    renderCustomerAdoptionGrid();
}

function filterSpeciesChip(species, btnEl) {
    customerSelectedSpecies = species;
    document.querySelectorAll('.chip-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    renderCustomerAdoptionGrid();
}

function openCustomerAdoptModal(petName) {
    document.getElementById('adoptionForm').reset();
    document.getElementById('adoptId').value = '';
    document.getElementById('adoptApplicant').value = currentUser.name;
    document.getElementById('adoptAnimal').value = petName;
    document.getElementById('adoptContact').value = currentUser.email;
    openModal('adoptionModal');
}

function renderCustomerRescueTracker() {
    const tbody = document.getElementById('customerRescueBody');
    if (!tbody) return;

    tbody.innerHTML = rescues.map(r => {
        const isSharing = !!activeWatchers[r.id];
        return `
        <tr>
            <td><strong>#RES-${r.id}</strong></td>
            <td>📍 ${r.location}</td>
            <td>${speciesEmoji(r.animalType)} ${r.animalType || 'Animal'}</td>
            <td><span class="status-badge urgency-${r.urgency?.toLowerCase()}" style="padding:2px 8px;border-radius:8px;font-size:11px">${r.urgency}</span></td>
            <td><span class="status-badge" style="${rescueStatusStyle(r.status)};padding:3px 10px;border-radius:10px;font-size:12px;">${r.status}</span></td>
            <td>👤 ${r.volunteer || 'Dispatching...'}</td>
            <td>${r.date || 'Today'}</td>
            <td>
                <div style="display:flex;gap:6px;align-items:center;">
                    <button class="btn-gps-toggle ${isSharing ? 'active' : 'inactive'}" onclick="toggleGPSSharing(${r.id})">
                        ${isSharing ? '🟢 Sharing GPS (ON)' : '📡 Share Live GPS'}
                    </button>
                    <button class="btn btn-ghost btn-sm" onclick="openManualPinModal(${r.id})" title="Set Pin on Map (Fallback)">📍 Pin Drop</button>
                </div>
            </td>
        </tr>
        `;
    }).join('');
}

function scrollToAdoptions() {
    const el = document.getElementById('customerAdoptionGrid');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ===== DEVELOPER PORTAL LOGIC =====
async function testEndpoint() {
    const method = document.getElementById('apiMethod').value;
    const endpoint = document.getElementById('apiEndpoint').value;
    const statusBadge = document.getElementById('responseStatusBadge');
    const codeBlock = document.getElementById('apiResponseCode');

    logDevMessage(`[HTTP ${method}] Sending request to ${endpoint}...`, 'info');

    const startTime = performance.now();
    try {
        const data = await fetchAPI(endpoint);
        const latency = Math.round(performance.now() - startTime);

        statusBadge.textContent = `STATUS: 200 OK (${latency}ms)`;
        statusBadge.style.color = '#10B981';
        codeBlock.textContent = JSON.stringify(data, null, 2);

        logDevMessage(`[200 OK] Received ${Array.isArray(data) ? data.length + ' items' : 'data payload'} in ${latency}ms`, 'success');
    } catch (err) {
        // Fallback simulated JSON response when server is offline
        const latency = Math.round(performance.now() - startTime) + 18;
        let mockData = [];
        if (endpoint === '/api/animals') mockData = animals;
        else if (endpoint === '/api/rescues') mockData = rescues;
        else if (endpoint === '/api/medical') mockData = medicalRecords;
        else if (endpoint === '/api/adoptions') mockData = adoptions;
        else if (endpoint === '/api/volunteers') mockData = volunteers;

        statusBadge.textContent = `STATUS: 200 OK (Local Mock Server - ${latency}ms)`;
        statusBadge.style.color = '#38BDF8';
        codeBlock.textContent = JSON.stringify(mockData, null, 2);

        logDevMessage(`[MOCK RESPONSE] Fetched ${mockData.length} records from memory cache (${latency}ms)`, 'info');
    }
}

function runSystemPing() {
    const startTime = performance.now();
    fetch(API + '/animals')
        .then(() => {
            const ping = Math.round(performance.now() - startTime);
            document.getElementById('devApiStatus').textContent = '200 OK';
            document.getElementById('devPingTime').textContent = `Ping: ${ping}ms`;
            logDevMessage(`[DIAGNOSTIC] Server ping check clean (${ping}ms)`, 'success');
        })
        .catch(() => {
            document.getElementById('devApiStatus').textContent = 'Mock Fallback';
            document.getElementById('devPingTime').textContent = 'Ping: <1ms (Local)';
            logDevMessage('[DIAGNOSTIC] Backend offline - Fallback mock state operational', 'info');
        });
}

function logDevMessage(msg, type = 'info') {
    const consoleEl = document.getElementById('devLogConsole');
    if (!consoleEl) return;
    const time = new Date().toLocaleTimeString();
    const line = document.createElement('div');
    line.className = `log-line ${type}`;
    line.textContent = `[${time}] ${msg}`;
    consoleEl.prepend(line);
}

function clearDevLogs() {
    const consoleEl = document.getElementById('devLogConsole');
    if (consoleEl) consoleEl.innerHTML = '';
}

// ===== LOAD ALL DATA =====
async function loadAll() {
    try {
        await Promise.all([
            loadAnimals(),
            loadRescues(),
            loadMedical(),
            loadAdoptions(),
            loadVolunteers()
        ]);
    } catch(e) {
        if (!animals.length) animals = [...sampleAnimals];
        if (!rescues.length) rescues = getStoredRescues() || [...sampleRescues];
        if (!medicalRecords.length) medicalRecords = [...sampleMedical];
        if (!adoptions.length) adoptions = [...sampleAdoptions];
        if (!volunteers.length) volunteers = [...sampleVolunteers];
    }
    renderAll();
    updateDashboard();
}

async function fetchAPI(endpoint, options={}) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1200);
    try {
        const res = await fetch(API + endpoint, {
            ...options,
            signal: controller.signal,
            headers: { 'Content-Type': 'application/json', ...options.headers }
        });
        clearTimeout(timeoutId);
        if (!res.ok) throw new Error('API error: ' + res.status);
        return await res.json();
    } catch(err) {
        clearTimeout(timeoutId);
        throw err;
    }
}

async function loadAnimals() {
    try { 
        animals = await fetchAPI('/animals'); 
    } catch { 
        animals = [...sampleAnimals]; 
    }
    renderAnimals();
}

async function loadRescues() {
    // 1. Immediately initialize from localStorage or sampleRescues
    const stored = getStoredRescues();
    if (stored && stored.length > 0) {
        rescues = stored;
    } else {
        rescues = [...sampleRescues];
        persistRescues(rescues);
    }
    // Render immediately so user sees emergency reports without waiting
    renderRescues();
    renderNGOCustomerReports();
    renderCustomerRescueTracker();

    // 2. Try fetching from remote API in background
    try { 
        const remote = await fetchAPI('/rescues'); 
        if (Array.isArray(remote) && remote.length > 0) {
            const remoteMap = new Map(remote.map(r => [r.id, r]));
            const merged = [...remote];
            rescues.forEach(localR => {
                if (!remoteMap.has(localR.id)) {
                    merged.unshift(localR);
                }
            });
            rescues = merged;
            persistRescues(rescues);
            renderRescues();
            renderNGOCustomerReports();
            renderCustomerRescueTracker();
        }
    } catch {
        // Backend offline — keep local rescues state
    }
}

async function loadMedical() {
    try { medicalRecords = await fetchAPI('/medical'); }
    catch { medicalRecords = [...sampleMedical]; }
    renderMedical();
}
async function loadAdoptions() {
    try { adoptions = await fetchAPI('/adoptions'); }
    catch { adoptions = [...sampleAdoptions]; }
    renderAdoptions();
}
async function loadVolunteers() {
    try { volunteers = await fetchAPI('/volunteers'); }
    catch { volunteers = [...sampleVolunteers]; }
    renderVolunteers();
}

// ===== DASHBOARD METRICS =====
function updateDashboard() {
    const totalEl = document.getElementById('stat-total');
    if (!totalEl) return;
    animateCount('stat-total', animals.length);
    animateCount('stat-rescued', rescues.length);
    animateCount('stat-adopted', animals.filter(a => a.status === 'Adopted').length);
    animateCount('stat-medical', medicalRecords.filter(m => m.status === 'Active').length);

    const rescued = animals.filter(a => a.status === 'Rescued').length;
    const treatment = animals.filter(a => a.status === 'Under Treatment').length;
    const forAdoption = animals.filter(a => a.status === 'Available for Adoption').length;
    const adopted = animals.filter(a => a.status === 'Adopted').length;
    const total = animals.length || 1;

    document.getElementById('bar-rescued').textContent = rescued;
    document.getElementById('bar-treatment').textContent = treatment;
    document.getElementById('bar-adoption').textContent = forAdoption;
    document.getElementById('bar-adopted').textContent = adopted;

    const bars = document.querySelectorAll('.bar');
    const vals = [rescued, treatment, forAdoption, adopted];
    bars.forEach((b, i) => {
        b.style.width = Math.round((vals[i] / total) * 100) + '%';
    });
}

function animateCount(id, target) {
    const el = document.getElementById(id);
    if (!el) return;
    let current = 0;
    const step = Math.ceil((target || 1) / 30);
    const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current;
        if (current >= target) clearInterval(timer);
    }, 40);
}

// ===== RENDER ANIMALS =====
function renderAnimals(list = animals) {
    const grid = document.getElementById('animalsGrid');
    if (!grid) return;
    if (!list.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-state-icon">🐾</div><p>No animals found</p></div>`;
        return;
    }
    grid.innerHTML = list.map(a => `
        <div class="animal-card" onclick="editAnimal(${a.id})">
            <span class="animal-emoji">${speciesEmoji(a.species)}</span>
            <div class="animal-name">${a.name}</div>
            <div class="animal-breed">${a.breed || a.species} ${a.age ? '· ' + a.age : ''}</div>
            <span class="animal-status ${statusClass(a.status)}">${a.status}</span>
            <div class="animal-meta">
                ${a.gender ? `<span>⚧ ${a.gender}</span>` : ''}
                ${a.location ? `<span>📍 ${a.location}</span>` : ''}
                ${a.weight ? `<span>⚖️ ${a.weight}kg</span>` : ''}
            </div>
            <div class="animal-actions" onclick="event.stopPropagation()">
                <button class="btn btn-ghost btn-sm" onclick="editAnimal(${a.id})">✏️ Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteAnimal(${a.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

// ===== RENDER RESCUES =====
function renderRescues() {
    const list = document.getElementById('rescuesList');
    if (!list) return;
    if (!rescues.length) {
        list.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🚑</div><p>No active rescues</p></div>`;
        return;
    }
    list.innerHTML = rescues.map(r => `
        <div class="rescue-card">
            <div class="rescue-urgency urgency-${r.urgency?.toLowerCase()}"></div>
            <div class="rescue-info">
                <div class="rescue-location">📍 ${r.location}</div>
                <div class="rescue-meta">
                    ${r.animalType ? `🐾 ${r.animalType} · ` : ''}
                    👤 ${r.volunteer || 'Unassigned'} · 
                    🕐 ${r.date || 'Today'}
                </div>
                ${r.notes ? `<div style="font-size:13px;color:var(--text-dim);margin-top:6px">${r.notes}</div>` : ''}
            </div>
            <span class="rescue-status-badge" style="${rescueStatusStyle(r.status)}">${r.status}</span>
            <div class="rescue-actions">
                <button class="btn btn-ghost btn-sm" onclick="editRescue(${r.id})">✏️</button>
                <button class="btn btn-danger btn-sm" onclick="deleteRescue(${r.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

// ===== RENDER MEDICAL =====
function renderMedical() {
    const body = document.getElementById('medicalBody');
    if (!body) return;
    if (!medicalRecords.length) {
        body.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--text-dim)">No medical records</td></tr>`;
        return;
    }
    body.innerHTML = medicalRecords.map(m => `
        <tr>
            <td><strong>${m.animal}</strong></td>
            <td>${speciesEmoji(m.species)} ${m.species}</td>
            <td>${m.condition}</td>
            <td>${m.treatment || '—'}</td>
            <td>${m.vet || '—'}</td>
            <td>${m.date || '—'}</td>
            <td><span class="status-badge" style="${medStatusStyle(m.status)}">${m.status}</span></td>
            <td>
                <div style="display:flex;gap:6px">
                    <button class="btn btn-ghost btn-sm" onclick="editMedical(${m.id})">✏️</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteMedical(${m.id})">🗑️</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// ===== RENDER ADOPTIONS =====
function renderAdoptions() {
    const grid = document.getElementById('adoptionsGrid');
    if (!grid) return;
    if (!adoptions.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-state-icon">❤️</div><p>No adoption applications</p></div>`;
        return;
    }
    grid.innerHTML = adoptions.map(a => `
        <div class="adoption-card">
            <div class="adoption-applicant">👤 ${a.applicant}</div>
            <div class="adoption-animal">🐾 For: ${a.animal}</div>
            <div class="card-meta">
                📞 ${a.contact || '—'}<br>
                📍 ${a.address || '—'}<br>
                ${a.notes ? `📝 ${a.notes}` : ''}
            </div>
            <div class="card-actions">
                <span class="status-badge" style="${adoptStatusStyle(a.status)};padding:4px 10px;border-radius:12px;font-size:12px">${a.status}</span>
                <button class="btn btn-ghost btn-sm" onclick="editAdoption(${a.id})">✏️</button>
                <button class="btn btn-danger btn-sm" onclick="deleteAdoption(${a.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

// ===== RENDER VOLUNTEERS =====
function renderVolunteers() {
    const grid = document.getElementById('volunteersGrid');
    if (!grid) return;
    if (!volunteers.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-state-icon">🙋</div><p>No volunteers added</p></div>`;
        return;
    }
    grid.innerHTML = volunteers.map(v => `
        <div class="volunteer-card">
            <div class="vol-name">🙋 ${v.name}</div>
            <div class="vol-role">${v.role}</div>
            <div class="card-meta">
                📞 ${v.phone || '—'}<br>
                📧 ${v.email || '—'}<br>
                🕐 ${v.availability || '—'}
            </div>
            <div class="card-actions">
                <span style="padding:3px 10px;border-radius:10px;font-size:11px;background:${v.status==='Active'?'rgba(0,217,165,0.15)':'rgba(255,71,87,0.15)'};color:${v.status==='Active'?'var(--primary)':'var(--danger)'}">${v.status}</span>
                <button class="btn btn-ghost btn-sm" onclick="editVolunteer(${v.id})">✏️</button>
                <button class="btn btn-danger btn-sm" onclick="deleteVolunteer(${v.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function renderAll() {
    renderAnimals();
    renderRescues();
    renderMedical();
    renderAdoptions();
    renderVolunteers();
    renderNGOCustomerReports();
}

// ===== NGO STAFF DASHBOARD — CUSTOMER RESCUE REPORTS PANEL =====
let ngoMiniMaps = {}; // rescueId -> leaflet map instance

function renderNGOCustomerReports() {
    const container = document.getElementById('ngoCustomerReportsList');
    if (!container) return;

    // Properly clean up existing mini-maps to prevent Leaflet container re-use memory errors
    Object.keys(ngoMiniMaps).forEach(id => {
        try {
            if (ngoMiniMaps[id]) {
                ngoMiniMaps[id].remove();
            }
        } catch(e) {}
    });
    ngoMiniMaps = {};

    if (!rescues || !rescues.length) {
        container.innerHTML = `<div class="empty-state" style="padding:40px;"><div class="empty-state-icon">📡</div><p>No customer rescue reports yet. Reports submitted via SOS will appear here immediately.</p></div>`;
        return;
    }

    container.innerHTML = rescues.map(r => {
        const hasCoords = r.gpsLat != null && r.gpsLng != null && !isNaN(Number(r.gpsLat)) && !isNaN(Number(r.gpsLng));
        const isLive = !!activeWatchers[r.id] || r.liveSharing;
        const coordLabel = hasCoords 
            ? `${Number(r.gpsLat).toFixed(5)}, ${Number(r.gpsLng).toFixed(5)}`
            : 'No GPS data';
        const liveTag = isLive
            ? `<span class="ngo-gps-live-badge">🟢 LIVE GPS</span>`
            : (hasCoords ? `<span style="background:rgba(162,155,254,0.12);color:#A29BFE;border:1px solid rgba(162,155,254,0.3);padding:3px 9px;border-radius:20px;font-size:11px;font-weight:600;">📍 Pin Location</span>` : '');

        const isCustomerReport = r.source === 'Customer SOS Report' || r.reportedBy || r.contactNumber;

        return `
        <div class="ngo-report-item" id="ngoReport-${r.id}" style="${r.source==='Customer SOS Report'?'border-left:4px solid var(--primary);':''}">
            <div class="ngo-report-icon">${speciesEmoji(r.animalType)}</div>
            <div class="ngo-report-info">
                <div class="ngo-report-id">
                    #RES-${r.id} ${liveTag}
                    ${isCustomerReport ? `<span class="badge" style="background:rgba(0,217,165,0.12);color:#00D9A5;border:1px solid rgba(0,217,165,0.3);font-size:10px;padding:2px 8px;border-radius:12px;margin-left:6px;">👤 Customer Report</span>` : ''}
                </div>
                <div class="ngo-report-location">📍 ${r.location || 'Location not specified'}</div>
                <div class="ngo-report-meta">
                    <span>${speciesEmoji(r.animalType)} ${r.animalType || 'Animal'}</span>
                    <span style="color:${r.urgency==='High'?'#FF4757':r.urgency==='Medium'?'#FFD93D':'#00D9A5'};">⚡ ${r.urgency || 'High'} Urgency</span>
                    <span>🗓 ${r.date || 'Today'}</span>
                    <span>👤 Reported by: <strong>${r.reportedBy || 'Citizen'}</strong></span>
                    ${r.contactNumber ? `<span>📞 <a href="tel:${r.contactNumber}" style="color:var(--primary);text-decoration:none;font-weight:600;">${r.contactNumber}</a></span>` : ''}
                </div>
                ${hasCoords ? `<div class="ngo-report-coords">🛰 Lat/Lng: ${coordLabel}</div>` : ''}
                ${r.notes ? `<div style="font-size:12px;color:var(--text);margin-top:6px;background:rgba(255,255,255,0.04);padding:8px 12px;border-radius:8px;border:1px solid rgba(255,255,255,0.08);line-height:1.4;">📝 <strong>Emergency Details:</strong> ${r.notes}</div>` : ''}
                ${hasCoords ? `<div class="ngo-map-mini-wrap" id="ngoMiniMapWrap-${r.id}" style="margin-top:10px;"><div id="ngoMiniMap-${r.id}" style="height:180px;border-radius:8px;"></div></div>` : ''}
            </div>
            <div class="ngo-report-actions">
                <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end;">
                    <div style="display:flex;align-items:center;gap:6px;">
                        <span style="font-size:11px;color:var(--text-dim);">Status:</span>
                        <select class="btn btn-ghost btn-sm" style="font-size:11px;padding:4px 8px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.15);color:var(--text);border-radius:8px;cursor:pointer;" onchange="updateRescueStatus(${r.id}, this.value)">
                            <option value="Dispatched" ${r.status==='Dispatched'?'selected':''}>Dispatched</option>
                            <option value="In Progress" ${r.status==='In Progress'?'selected':''}>In Progress</option>
                            <option value="Completed" ${r.status==='Completed'?'selected':''}>Completed</option>
                        </select>
                    </div>
                    ${isLive ? `<button class="btn btn-danger btn-sm" onclick="stopLiveFromDashboard(${r.id})">🔴 Stop GPS</button>` : ''}
                    <button class="btn btn-ghost btn-sm" onclick="viewReportOnRescueMap(${r.id})">🗺 Full Map</button>
                </div>
            </div>
        </div>`;
    }).join('');

    // Initialize mini Leaflet maps for reports that have coordinates
    rescues.forEach(r => {
        if (r.gpsLat == null || r.gpsLng == null || isNaN(Number(r.gpsLat)) || isNaN(Number(r.gpsLng))) return;
        setTimeout(() => {
            const el = document.getElementById(`ngoMiniMap-${r.id}`);
            if (!el) return;
            try {
                const map = L.map(`ngoMiniMap-${r.id}`, {
                    zoomControl: false,
                    scrollWheelZoom: false,
                    dragging: false,
                    doubleClickZoom: false
                }).setView([Number(r.gpsLat), Number(r.gpsLng)], 15);

                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: ''
                }).addTo(map);

                // Client/SOS marker
                const icon = L.divIcon({
                    className: 'custom-client-marker',
                    html: '🚨',
                    iconSize: [30, 30],
                    iconAnchor: [15, 15]
                });
                L.marker([Number(r.gpsLat), Number(r.gpsLng)], { icon })
                    .addTo(map)
                    .bindPopup(`<b>#RES-${r.id}</b><br>📍 ${r.location}`);

                ngoMiniMaps[r.id] = map;
            } catch(mapErr) {
                console.warn('Mini-map init notice:', mapErr);
            }
        }, 150);
    });
}

async function updateRescueStatus(rescueId, newStatus) {
    const rescue = rescues.find(r => r.id === rescueId);
    if (!rescue) return;
    rescue.status = newStatus;
    persistRescues(rescues);
    renderRescues();
    renderNGOCustomerReports();
    renderCustomerRescueTracker();
    updateDashboard();
    showToast(`Rescue #${rescueId} updated to ${newStatus}`, 'success');

    try {
        await fetchAPI(`/rescues/${rescueId}`, { method: 'PUT', body: JSON.stringify(rescue) });
    } catch(e) {}
}

function refreshCustomerReports() {
    renderNGOCustomerReports();
    showToast('Customer reports refreshed', 'info');
}

function stopLiveFromDashboard(rescueId) {
    if (activeWatchers[rescueId]) {
        navigator.geolocation.clearWatch(activeWatchers[rescueId]);
        delete activeWatchers[rescueId];
    }
    if (activeWebSockets[rescueId]) {
        activeWebSockets[rescueId].close();
        delete activeWebSockets[rescueId];
    }
    showToast(`Live GPS stopped for Rescue #${rescueId}`, 'info');
    renderCustomerRescueTracker();
    renderNGOCustomerReports();
}

function viewReportOnRescueMap(rescueId) {
    switchRoleAndNavigate('ngo');
    setTimeout(() => {
        navigateToSection('rescues');
        setTimeout(() => {
            const select = document.getElementById('rescueSelectMap');
            if (select) { select.value = rescueId; selectRescueOnMap(rescueId); }
        }, 400);
    }, 200);
}


// ===== FORMS HANDLING =====
function setupForms() {
    document.getElementById('animalForm')?.addEventListener('submit', async e => {
        e.preventDefault();
        const id = document.getElementById('animalId').value;
        const animal = {
            name: document.getElementById('animalName').value,
            species: document.getElementById('animalSpecies').value,
            breed: document.getElementById('animalBreed').value,
            age: document.getElementById('animalAge').value,
            gender: document.getElementById('animalGender').value,
            status: document.getElementById('animalStatus').value,
            location: document.getElementById('animalLocation').value,
            description: document.getElementById('animalDesc').value,
            rescueDate: document.getElementById('animalDate').value,
            weight: parseFloat(document.getElementById('animalWeight').value) || null,
        };
        if (id) {
            animal.id = parseInt(id);
            await saveAnimal(animal, true);
        } else {
            animal.id = Date.now();
            await saveAnimal(animal, false);
        }
        closeModal('animalModal');
    });

    document.getElementById('quickAddForm')?.addEventListener('submit', async e => {
        e.preventDefault();
        const animal = {
            id: Date.now(),
            name: document.getElementById('qName').value,
            species: document.getElementById('qSpecies').value || 'Other',
            breed: document.getElementById('qBreed').value,
            status: document.getElementById('qStatus').value || 'Rescued',
            location: document.getElementById('qLocation').value,
            description: document.getElementById('qDesc').value,
            rescueDate: new Date().toISOString().split('T')[0]
        };
        await saveAnimal(animal, false);
        document.getElementById('quickAddForm').reset();
    });

    document.getElementById('rescueForm')?.addEventListener('submit', async e => {
        e.preventDefault();
        const id = document.getElementById('rescueId').value;
        const rescue = {
            location: document.getElementById('rescueLocation').value,
            animalType: document.getElementById('rescueAnimalType').value,
            urgency: document.getElementById('rescueUrgency').value,
            volunteer: document.getElementById('rescueVolunteer').value,
            status: document.getElementById('rescueStatus').value,
            notes: document.getElementById('rescueNotes').value,
            date: new Date().toISOString().split('T')[0]
        };
        if (id) {
            rescue.id = parseInt(id);
            await saveRescue(rescue, true);
        } else {
            rescue.id = Date.now();
            await saveRescue(rescue, false);
        }
        closeModal('rescueModal');
    });

    document.getElementById('medicalForm')?.addEventListener('submit', async e => {
        e.preventDefault();
        const id = document.getElementById('medId').value;
        const record = {
            animal: document.getElementById('medAnimal').value,
            species: document.getElementById('medSpecies').value,
            condition: document.getElementById('medCondition').value,
            treatment: document.getElementById('medTreatment').value,
            vet: document.getElementById('medVet').value,
            date: document.getElementById('medDate').value || new Date().toISOString().split('T')[0],
            status: document.getElementById('medStatus').value,
            notes: document.getElementById('medNotes').value
        };
        if (id) {
            record.id = parseInt(id);
            await saveMedical(record, true);
        } else {
            record.id = Date.now();
            await saveMedical(record, false);
        }
        closeModal('medicalModal');
    });

    document.getElementById('adoptionForm')?.addEventListener('submit', async e => {
        e.preventDefault();
        const id = document.getElementById('adoptId').value;
        const adopt = {
            applicant: document.getElementById('adoptApplicant').value,
            animal: document.getElementById('adoptAnimal').value,
            contact: document.getElementById('adoptContact').value,
            status: document.getElementById('adoptStatus').value || 'Pending',
            address: document.getElementById('adoptAddress').value,
            notes: document.getElementById('adoptNotes').value
        };
        if (id) {
            adopt.id = parseInt(id);
            await saveAdoption(adopt, true);
        } else {
            adopt.id = Date.now();
            await saveAdoption(adopt, false);
        }
        closeModal('adoptionModal');
    });

    document.getElementById('volunteerForm')?.addEventListener('submit', async e => {
        e.preventDefault();
        const id = document.getElementById('volId').value;
        const vol = {
            name: document.getElementById('volName').value,
            role: document.getElementById('volRole').value,
            phone: document.getElementById('volPhone').value,
            email: document.getElementById('volEmail').value,
            availability: document.getElementById('volAvailability').value,
            status: document.getElementById('volStatus').value
        };
        if (id) {
            vol.id = parseInt(id);
            await saveVolunteer(vol, true);
        } else {
            vol.id = Date.now();
            await saveVolunteer(vol, false);
        }
        closeModal('volunteerModal');
    });
}

// ===== SAVE API CALLS / LOCAL FALLBACKS =====
async function saveAnimal(animal, isUpdate) {
    try {
        if (isUpdate) await fetchAPI(`/animals/${animal.id}`, { method: 'PUT', body: JSON.stringify(animal) });
        else await fetchAPI('/animals', { method: 'POST', body: JSON.stringify(animal) });
        await loadAnimals();
    } catch {
        if (isUpdate) {
            const i = animals.findIndex(a => a.id === animal.id);
            if (i >= 0) animals[i] = animal;
        } else {
            animals.unshift(animal);
        }
        renderAnimals();
    }
    updateDashboard();
    addActivity(animal.name, isUpdate ? 'updated' : 'added to shelter', speciesEmoji(animal.species));
    showToast(`Animal ${isUpdate ? 'updated' : 'added'} successfully!`, 'success');
}

async function saveRescue(rescue, isUpdate) {
    // 1. Immediately update in-memory array and localStorage (Zero delay)
    if (isUpdate) {
        const i = rescues.findIndex(r => r.id === rescue.id);
        if (i >= 0) rescues[i] = rescue;
        else rescues.unshift(rescue);
    } else {
        // Unshift newest emergency report to top of list
        rescues.unshift(rescue);
    }
    persistRescues(rescues);

    // 2. Immediately refresh all views
    renderRescues();
    renderNGOCustomerReports();
    renderCustomerRescueTracker();
    updateDashboard();
    addActivity('Rescue Operation', isUpdate ? 'updated' : `launched at ${rescue.location}`, '🚑');
    showToast(`Rescue ${isUpdate ? 'updated' : 'launched'}!`, 'success');

    // 3. Sync to backend API in background if online
    try {
        if (isUpdate) {
            await fetchAPI(`/rescues/${rescue.id}`, { method: 'PUT', body: JSON.stringify(rescue) });
        } else {
            const saved = await fetchAPI('/rescues', { method: 'POST', body: JSON.stringify(rescue) });
            if (saved && saved.id && saved.id !== rescue.id) {
                const idx = rescues.findIndex(r => r.id === rescue.id);
                if (idx >= 0) {
                    rescues[idx] = { ...rescue, ...saved, id: saved.id };
                    persistRescues(rescues);
                    renderRescues();
                    renderNGOCustomerReports();
                }
            }
        }
    } catch(err) {
        // Backend offline — already safely persisted in localStorage
    }
}

async function saveMedical(record, isUpdate) {
    try {
        if (isUpdate) await fetchAPI(`/medical/${record.id}`, { method: 'PUT', body: JSON.stringify(record) });
        else await fetchAPI('/medical', { method: 'POST', body: JSON.stringify(record) });
        await loadMedical();
    } catch {
        if (isUpdate) {
            const i = medicalRecords.findIndex(m => m.id === record.id);
            if (i >= 0) medicalRecords[i] = record;
        } else {
            medicalRecords.unshift(record);
        }
        renderMedical();
    }
    updateDashboard();
    showToast(`Medical record ${isUpdate ? 'updated' : 'added'}!`, 'success');
}

async function saveAdoption(adopt, isUpdate) {
    try {
        if (isUpdate) await fetchAPI(`/adoptions/${adopt.id}`, { method: 'PUT', body: JSON.stringify(adopt) });
        else await fetchAPI('/adoptions', { method: 'POST', body: JSON.stringify(adopt) });
        await loadAdoptions();
    } catch {
        if (isUpdate) {
            const i = adoptions.findIndex(a => a.id === adopt.id);
            if (i >= 0) adoptions[i] = adopt;
        } else {
            adoptions.unshift(adopt);
        }
        renderAdoptions();
    }
    showToast(`Adoption request ${isUpdate ? 'updated' : 'submitted'}!`, 'success');
}

async function saveVolunteer(vol, isUpdate) {
    try {
        if (isUpdate) await fetchAPI(`/volunteers/${vol.id}`, { method: 'PUT', body: JSON.stringify(vol) });
        else await fetchAPI('/volunteers', { method: 'POST', body: JSON.stringify(vol) });
        await loadVolunteers();
    } catch {
        if (isUpdate) {
            const i = volunteers.findIndex(v => v.id === vol.id);
            if (i >= 0) volunteers[i] = vol;
        } else {
            volunteers.unshift(vol);
        }
        renderVolunteers();
    }
    showToast(`Volunteer ${isUpdate ? 'updated' : 'added'}!`, 'success');
}

// ===== DELETE CALLS =====
async function deleteAnimal(id) {
    if (!confirm('Are you sure you want to delete this animal record?')) return;
    try {
        await fetchAPI(`/animals/${id}`, { method: 'DELETE' });
        await loadAnimals();
    } catch {
        animals = animals.filter(a => a.id !== id);
        renderAnimals();
    }
    updateDashboard();
    showToast('Animal deleted', 'info');
}

async function deleteRescue(id) {
    if (!confirm('Delete this rescue record?')) return;
    rescues = rescues.filter(r => r.id !== id);
    persistRescues(rescues);
    renderRescues();
    renderNGOCustomerReports();
    renderCustomerRescueTracker();
    updateDashboard();
    showToast('Rescue record deleted', 'info');

    try {
        await fetchAPI(`/rescues/${id}`, { method: 'DELETE' });
    } catch(e) {}
}

async function deleteMedical(id) {
    if (!confirm('Delete medical record?')) return;
    try {
        await fetchAPI(`/medical/${id}`, { method: 'DELETE' });
        await loadMedical();
    } catch {
        medicalRecords = medicalRecords.filter(m => m.id !== id);
        renderMedical();
    }
    updateDashboard();
    showToast('Medical record deleted', 'info');
}

async function deleteAdoption(id) {
    if (!confirm('Delete adoption application?')) return;
    try {
        await fetchAPI(`/adoptions/${id}`, { method: 'DELETE' });
        await loadAdoptions();
    } catch {
        adoptions = adoptions.filter(a => a.id !== id);
        renderAdoptions();
    }
    showToast('Adoption record deleted', 'info');
}

async function deleteVolunteer(id) {
    if (!confirm('Remove volunteer?')) return;
    try {
        await fetchAPI(`/volunteers/${id}`, { method: 'DELETE' });
        await loadVolunteers();
    } catch {
        volunteers = volunteers.filter(v => v.id !== id);
        renderVolunteers();
    }
    showToast('Volunteer removed', 'info');
}

// ===== EDIT RECORD HELPERS =====
function editAnimal(id) {
    const a = animals.find(item => item.id === id);
    if (!a) return;
    document.getElementById('animalId').value = a.id;
    document.getElementById('animalName').value = a.name || '';
    document.getElementById('animalSpecies').value = a.species || '';
    document.getElementById('animalBreed').value = a.breed || '';
    document.getElementById('animalAge').value = a.age || '';
    document.getElementById('animalGender').value = a.gender || '';
    document.getElementById('animalStatus').value = a.status || '';
    document.getElementById('animalLocation').value = a.location || '';
    document.getElementById('animalDesc').value = a.description || '';
    document.getElementById('animalDate').value = a.rescueDate || '';
    document.getElementById('animalWeight').value = a.weight || '';
    document.getElementById('animalModalTitle').textContent = 'Edit Animal';
    openModal('animalModal');
}

function editRescue(id) {
    const r = rescues.find(item => item.id === id);
    if (!r) return;
    document.getElementById('rescueId').value = r.id;
    document.getElementById('rescueLocation').value = r.location || '';
    document.getElementById('rescueAnimalType').value = r.animalType || '';
    document.getElementById('rescueUrgency').value = r.urgency || 'High';
    document.getElementById('rescueVolunteer').value = r.volunteer || '';
    document.getElementById('rescueStatus').value = r.status || 'Dispatched';
    document.getElementById('rescueNotes').value = r.notes || '';
    openModal('rescueModal');
}

function editMedical(id) {
    const m = medicalRecords.find(item => item.id === id);
    if (!m) return;
    document.getElementById('medId').value = m.id;
    document.getElementById('medAnimal').value = m.animal || '';
    document.getElementById('medSpecies').value = m.species || '';
    document.getElementById('medCondition').value = m.condition || '';
    document.getElementById('medTreatment').value = m.treatment || '';
    document.getElementById('medVet').value = m.vet || '';
    document.getElementById('medDate').value = m.date || '';
    document.getElementById('medStatus').value = m.status || 'Active';
    document.getElementById('medNotes').value = m.notes || '';
    openModal('medicalModal');
}

function editAdoption(id) {
    const a = adoptions.find(item => item.id === id);
    if (!a) return;
    document.getElementById('adoptId').value = a.id;
    document.getElementById('adoptApplicant').value = a.applicant || '';
    document.getElementById('adoptAnimal').value = a.animal || '';
    document.getElementById('adoptContact').value = a.contact || '';
    document.getElementById('adoptStatus').value = a.status || 'Pending';
    document.getElementById('adoptAddress').value = a.address || '';
    document.getElementById('adoptNotes').value = a.notes || '';
    openModal('adoptionModal');
}

function editVolunteer(id) {
    const v = volunteers.find(item => item.id === id);
    if (!v) return;
    document.getElementById('volId').value = v.id;
    document.getElementById('volName').value = v.name || '';
    document.getElementById('volRole').value = v.role || '';
    document.getElementById('volPhone').value = v.phone || '';
    document.getElementById('volEmail').value = v.email || '';
    document.getElementById('volAvailability').value = v.availability || '';
    document.getElementById('volStatus').value = v.status || 'Active';
    openModal('volunteerModal');
}

// ===== BUTTONS & SEARCH =====
function setupButtons() {
    document.getElementById('addAnimalBtn')?.addEventListener('click', () => {
        document.getElementById('animalForm').reset();
        document.getElementById('animalId').value = '';
        document.getElementById('animalModalTitle').textContent = 'Add Animal';
        openModal('animalModal');
    });
    document.getElementById('newRescueBtn')?.addEventListener('click', () => {
        document.getElementById('rescueForm').reset();
        document.getElementById('rescueId').value = '';
        openModal('rescueModal');
    });
    document.getElementById('addMedicalBtn')?.addEventListener('click', () => {
        document.getElementById('medicalForm').reset();
        document.getElementById('medId').value = '';
        openModal('medicalModal');
    });
    document.getElementById('addAdoptionBtn')?.addEventListener('click', () => {
        document.getElementById('adoptionForm').reset();
        document.getElementById('adoptId').value = '';
        openModal('adoptionModal');
    });
    document.getElementById('addVolunteerBtn')?.addEventListener('click', () => {
        document.getElementById('volunteerForm').reset();
        document.getElementById('volId').value = '';
        openModal('volunteerModal');
    });
    document.getElementById('sosTrigger')?.addEventListener('click', () => {
        openSOSModal();
    });
    document.getElementById('menuToggle')?.addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
    });

    document.getElementById('modalOverlay')?.addEventListener('click', () => {
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
        document.getElementById('modalOverlay').classList.remove('active');
    });
}

function setupSearch() {
    const search = document.getElementById('searchAnimals');
    const speciesFilter = document.getElementById('filterSpecies');
    const statusFilter = document.getElementById('filterStatus');

    function filter() {
        if (!search || !speciesFilter || !statusFilter) return;
        const q = search.value.toLowerCase();
        const sp = speciesFilter.value;
        const st = statusFilter.value;
        const filtered = animals.filter(a =>
            (!q || a.name.toLowerCase().includes(q) || (a.breed||'').toLowerCase().includes(q) || (a.location||'').toLowerCase().includes(q)) &&
            (!sp || a.species === sp) &&
            (!st || a.status === st)
        );
        renderAnimals(filtered);
    }

    search?.addEventListener('input', filter);
    speciesFilter?.addEventListener('change', filter);
    statusFilter?.addEventListener('change', filter);
}

// ===== MODAL HELPERS & SOS =====
function openModal(id) {
    document.getElementById(id)?.classList.add('active');
    document.getElementById('modalOverlay')?.classList.add('active');
}
function closeModal(id) {
    document.getElementById(id)?.classList.remove('active');
    document.getElementById('modalOverlay')?.classList.remove('active');
}

function closeSOS() {
    document.getElementById('sosOverlay')?.classList.remove('active');
    sosLiveSharingActive = false;
    if (sosLiveWatcherId !== null) {
        navigator.geolocation.clearWatch(sosLiveWatcherId);
        sosLiveWatcherId = null;
    }
    updateSOSLiveUI();
}

// ===== SOS REPORT MAP SYSTEM =====
let sosReportMap = null;
let sosReportMarker = null;
let sosReportCoords = null; // { lat, lng }
let sosLiveSharingActive = false;
let sosLiveWatcherId = null;

function openSOSModal() {
    document.getElementById('sosOverlay').classList.add('active');
    // Reset state
    sosReportCoords = null;
    sosLiveSharingActive = false;
    document.getElementById('sosCoordDisplay').textContent = '';
    document.getElementById('sosMapCoordBar').textContent = '📍 Coordinates will appear here';
    updateSOSLiveUI();

    // Init map after a short delay so overlay renders first
    setTimeout(() => {
        const defaultLat = 23.0225, defaultLng = 72.5714; // Ahmedabad default
        if (!sosReportMap) {
            sosReportMap = L.map('sosReportMap').setView([defaultLat, defaultLng], 14);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 19
            }).addTo(sosReportMap);

            sosReportMarker = L.marker([defaultLat, defaultLng], { draggable: true }).addTo(sosReportMap)
                .bindPopup('📍 Drag me to the rescue location!');

            sosReportMarker.on('dragend', e => {
                const ll = e.target.getLatLng();
                sosReportCoords = { lat: ll.lat, lng: ll.lng };
                updateSOSMapCoordDisplay();
                reverseGeocodeToInput(ll.lat, ll.lng);
            });

            sosReportMap.on('click', e => {
                sosReportCoords = { lat: e.latlng.lat, lng: e.latlng.lng };
                sosReportMarker.setLatLng(e.latlng);
                updateSOSMapCoordDisplay();
                reverseGeocodeToInput(e.latlng.lat, e.latlng.lng);
            });
        } else {
            sosReportMap.invalidateSize();
            sosReportMap.setView([defaultLat, defaultLng], 14);
        }
        // Try to get current location automatically
        detectSOSCurrentLocation(true);
    }, 250);
}

function updateSOSMapCoordDisplay() {
    if (!sosReportCoords) return;
    const coordText = `📍 ${sosReportCoords.lat.toFixed(5)}, ${sosReportCoords.lng.toFixed(5)}`;
    document.getElementById('sosMapCoordBar').textContent = coordText;
    document.getElementById('sosCoordDisplay').textContent = `GPS: ${sosReportCoords.lat.toFixed(5)}, ${sosReportCoords.lng.toFixed(5)}`;
}

function reverseGeocodeToInput(lat, lng) {
    // Use Nominatim for free reverse geocoding
    fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=16`)
        .then(r => r.json())
        .then(data => {
            if (data && data.display_name) {
                const short = data.address ? 
                    [data.address.road, data.address.suburb, data.address.city].filter(Boolean).join(', ') 
                    : data.display_name.split(',').slice(0,3).join(',');
                document.getElementById('sosLocation').value = short || data.display_name;
            }
        })
        .catch(() => {});
}

function detectSOSCurrentLocation(silent = false) {
    if (!navigator.geolocation) {
        if (!silent) showToast('Geolocation not supported by your browser.', 'error');
        return;
    }
    const btn = document.getElementById('sosDetectBtn');
    if (btn) { btn.textContent = '⏳ Locating...'; btn.disabled = true; }

    navigator.geolocation.getCurrentPosition(
        pos => {
            const lat = pos.coords.latitude, lng = pos.coords.longitude;
            sosReportCoords = { lat, lng };
            if (sosReportMap && sosReportMarker) {
                sosReportMap.setView([lat, lng], 16);
                sosReportMarker.setLatLng([lat, lng]);
            }
            updateSOSMapCoordDisplay();
            reverseGeocodeToInput(lat, lng);
            if (btn) { btn.textContent = '✅ Located'; btn.disabled = false; }
            if (!silent) showToast('📍 Current location detected!', 'success');
        },
        err => {
            if (btn) { btn.textContent = '🎯 Detect'; btn.disabled = false; }
            if (!silent) {
                let msg = 'Could not detect location.';
                if (err.code === err.PERMISSION_DENIED) msg = 'GPS permission denied. Please pin on the map.';
                showToast(msg, 'error');
            }
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
}

function updateSOSLiveUI() {
    const dot = document.getElementById('sosLiveDot');
    const status = document.getElementById('sosLiveStatus');
    const btn = document.getElementById('sosShareToggleBtn');
    if (!dot || !status || !btn) return;
    if (sosLiveSharingActive) {
        dot.style.background = '#10B981';
        dot.style.boxShadow = '0 0 8px rgba(16,185,129,0.8)';
        status.textContent = '📡 Live Location Sharing: ACTIVE';
        status.style.color = '#10B981';
        btn.textContent = '🔴 Stop Sharing';
        btn.style.background = 'rgba(255,71,87,0.15)';
        btn.style.color = '#FF4757';
        btn.style.border = '1px solid rgba(255,71,87,0.3)';
    } else {
        dot.style.background = '#555';
        dot.style.boxShadow = 'none';
        status.textContent = '📡 Live Location Sharing: OFF';
        status.style.color = '';
        btn.textContent = '📡 Share Live GPS';
        btn.style.background = 'rgba(0,217,165,0.15)';
        btn.style.color = '#00D9A5';
        btn.style.border = '1px solid rgba(0,217,165,0.3)';
    }
}

function toggleSOSLiveSharing() {
    if (sosLiveSharingActive) {
        // Turn off
        if (sosLiveWatcherId !== null) {
            navigator.geolocation.clearWatch(sosLiveWatcherId);
            sosLiveWatcherId = null;
        }
        sosLiveSharingActive = false;
        updateSOSLiveUI();
        showToast('Live GPS sharing stopped', 'info');
    } else {
        // Turn on
        if (!navigator.geolocation) {
            showToast('Geolocation not supported.', 'error');
            return;
        }
        sosLiveWatcherId = navigator.geolocation.watchPosition(
            pos => {
                const lat = pos.coords.latitude, lng = pos.coords.longitude;
                sosReportCoords = { lat, lng };
                if (sosReportMap && sosReportMarker) {
                    sosReportMarker.setLatLng([lat, lng]);
                    sosReportMap.panTo([lat, lng]);
                }
                updateSOSMapCoordDisplay();
            },
            () => {},
            { enableHighAccuracy: true, maximumAge: 0 }
        );
        sosLiveSharingActive = true;
        updateSOSLiveUI();
        showToast('📡 Live GPS sharing activated!', 'success');
    }
}

function submitSOS() {
    const loc = document.getElementById('sosLocation').value.trim();
    const animal = document.getElementById('sosAnimal').value.trim();
    if (!loc) { 
        showToast('Please enter or detect your location!', 'error'); 
        document.getElementById('sosLocation').focus();
        return; 
    }
    const contact = document.getElementById('sosContact').value.trim() || '';
    const desc = document.getElementById('sosDesc').value.trim() || 'Urgent animal rescue reported via Customer SOS.';
    
    // Default to city center coordinates if user did not pin on map so mini-map always renders on NGO dashboard
    const coords = sosReportCoords || { lat: 23.0225, lng: 72.5714 };

    const rescue = {
        id: Date.now(),
        location: loc,
        animalType: animal || 'Stray Animal',
        urgency: 'High',
        volunteer: 'Unassigned (Dispatching...)',
        status: 'Dispatched',
        notes: desc,
        date: new Date().toISOString().split('T')[0],
        reportedBy: currentUser.name || 'Citizen Customer',
        contactNumber: contact,
        gpsLat: coords.lat,
        gpsLng: coords.lng,
        liveSharing: sosLiveSharingActive,
        source: 'Customer SOS Report'
    };

    // If live sharing is on, carry over the watcher to the global GPS system
    if (sosLiveSharingActive && sosLiveWatcherId !== null) {
        activeWatchers[rescue.id] = sosLiveWatcherId;
        sosLiveWatcherId = null; // prevent double-clear in closeSOS
        connectWebSocketForRescue(rescue.id);
        activeRescueLocations[rescue.id] = {
            lat: coords.lat,
            lng: coords.lng,
            accuracy: 10,
            lastUpdated: new Date().toLocaleTimeString(),
            manualPin: false
        };
    } else {
        activeRescueLocations[rescue.id] = {
            lat: coords.lat,
            lng: coords.lng,
            accuracy: 0,
            lastUpdated: new Date().toLocaleTimeString(),
            manualPin: true
        };
    }

    // Instantly save to state and localStorage and render
    saveRescue(rescue, false);
    closeSOS();
    addActivity('Emergency Report', `from ${currentUser.name} at ${loc}`, '🚨');
    showToast('🚨 SOS Alert Sent! Rescue report submitted to NGO Staff Dashboard!', 'success');
}

// ===== CROSS-TAB REALTIME SYNC VIA LOCALSTORAGE =====
window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEYS.rescues && e.newValue) {
        try {
            rescues = JSON.parse(e.newValue);
            renderRescues();
            renderNGOCustomerReports();
            renderCustomerRescueTracker();
            updateDashboard();
            if (currentRole === 'ngo') {
                showToast('🚨 New customer rescue report received!', 'info');
            }
        } catch(err) {
            console.warn('Cross-tab sync error:', err);
        }
    }
});

// ===== UTILITIES =====
function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.className = `toast show ${type}`;
    setTimeout(() => toast.classList.remove('show'), 3500);
}

function addActivity(name, action, icon) {
    const feed = document.getElementById('activityFeed');
    if (!feed) return;
    const item = document.createElement('div');
    item.className = 'activity-item';
    item.innerHTML = `
        <div class="activity-icon">${icon}</div>
        <div class="activity-text">
            <strong>${name}</strong> — ${action}
            <span class="activity-time">Just now</span>
        </div>
    `;
    feed.prepend(item);
    if (feed.children.length > 6) feed.removeChild(feed.lastChild);
}

function generateParticles() {
    const container = document.getElementById('bgParticles');
    if (!container) return;
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 80 + 20;
        p.style.cssText = `
            width:${size}px; height:${size}px;
            left:${Math.random()*100}%;
            background:${['#00D9A5','#A29BFE','#FF6B6B','#FFD93D'][Math.floor(Math.random()*4)]};
            animation-duration:${Math.random()*20+15}s;
            animation-delay:${Math.random()*10}s;
        `;
        container.appendChild(p);
    }
}

function startRealtimeUpdates() {
    setInterval(() => {
        const dot = document.querySelector('.pulse-dot');
        if (dot) dot.style.background = dot.style.background === 'rgb(0, 217, 165)' ? '#FFD93D' : 'rgb(0, 217, 165)';
    }, 3000);
}

function speciesEmoji(species) {
    const map = { Dog:'🐕', Cat:'🐈', Bird:'🦜', Rabbit:'🐇', Other:'🐾' };
    return map[species] || '🐾';
}

function statusClass(status) {
    if (!status) return 'status-other';
    if (status === 'Rescued') return 'status-rescued';
    if (status === 'Under Treatment') return 'status-treatment';
    if (status === 'Available for Adoption') return 'status-adoption';
    if (status === 'Adopted') return 'status-adopted';
    return 'status-other';
}

function rescueStatusStyle(status) {
    const s = { Dispatched:'background:rgba(255,217,61,0.15);color:#FFD93D', 'In Progress':'background:rgba(255,71,87,0.15);color:#FF4757', Completed:'background:rgba(0,217,165,0.15);color:#00D9A5' };
    return s[status] || '';
}

function medStatusStyle(status) {
    const s = { Active:'background:rgba(255,71,87,0.15);color:#FF4757', Recovered:'background:rgba(0,217,165,0.15);color:#00D9A5', Critical:'background:rgba(255,0,0,0.2);color:#ff0000' };
    return s[status] || '';
}

function adoptStatusStyle(status) {
    const s = { Pending:'background:rgba(255,217,61,0.15);color:#FFD93D', Approved:'background:rgba(0,217,165,0.15);color:#00D9A5', Rejected:'background:rgba(255,71,87,0.15);color:#FF4757', Completed:'background:rgba(162,155,254,0.15);color:#A29BFE' };
    return s[status] || '';
}

// ===== REAL-TIME GPS TRACKING & LEAFLET DISPATCH MAP SYSTEM =====
let activeWatchers = {};        // rescueId -> watchId
let activeWebSockets = {};      // rescueId -> WebSocket
let activeRescueLocations = {}; // rescueId -> { lat, lng, accuracy, lastUpdated, manualPin }
let rescueMap = null;
let rescueMapMarkers = {};       // rescueId -> { clientMarker, volunteerMarker, polyline }
let fallbackMap = null;
let fallbackPinMarker = null;
let selectedPinTargetRescueId = null;
let selectedPinCoords = { lat: 23.0225, lng: 72.5714 }; // Default Ahmedabad coordinates

// Known sample base coordinates for rescue landmarks
const RESCUE_BASE_COORDS = {
    1: { lat: 23.0300, lng: 72.5800, volLat: 23.0450, volLng: 72.5650 }, // Ashram Road
    2: { lat: 23.0380, lng: 72.5290, volLat: 23.0250, volLng: 72.5400 }, // Vastrapur Lake
    3: { lat: 23.0500, lng: 72.5100, volLat: 23.0600, volLng: 72.5300 }  // SG Highway
};

// 1. GPS WATCHER LOGIC (Client / Reporter)
function toggleGPSSharing(rescueId) {
    if (activeWatchers[rescueId]) {
        // Turn OFF location sharing
        navigator.geolocation.clearWatch(activeWatchers[rescueId]);
        delete activeWatchers[rescueId];
        
        if (activeWebSockets[rescueId]) {
            activeWebSockets[rescueId].close();
            delete activeWebSockets[rescueId];
        }
        showToast(`Stopped GPS location sharing for Rescue #${rescueId}`, 'info');
        renderCustomerRescueTracker();
        return;
    }

    // Turn ON location sharing using navigator.geolocation.watchPosition()
    if (!navigator.geolocation) {
        showToast('Geolocation is not supported by your browser. Opening manual map pin drop...', 'error');
        openManualPinModal(rescueId);
        return;
    }

    showToast('Requesting live GPS location permissions...', 'info');

    const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    };

    // Establish WebSocket connection for real-time streaming
    connectWebSocketForRescue(rescueId);

    const watchId = navigator.geolocation.watchPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            const accuracy = Math.round(position.coords.accuracy);

            activeRescueLocations[rescueId] = {
                lat,
                lng,
                accuracy,
                lastUpdated: new Date().toLocaleTimeString(),
                manualPin: false
            };

            // Send live update via WebSocket / REST
            sendLocationUpdate(rescueId, lat, lng, accuracy);

            renderCustomerRescueTracker();
            if (rescueMap && document.getElementById('section-rescues').classList.contains('active')) {
                updateRescueMapLocation(rescueId);
            }
        },
        (error) => {
            console.warn('GPS Geolocation error:', error);
            let errMsg = 'Failed to obtain live GPS location.';
            if (error.code === error.PERMISSION_DENIED) {
                errMsg = 'GPS permission denied by user. Please drop a manual pin on the map.';
            } else if (error.code === error.POSITION_UNAVAILABLE) {
                errMsg = 'GPS position unavailable. Opening manual map pin drop...';
            } else if (error.code === error.TIMEOUT) {
                errMsg = 'GPS request timed out. Opening manual map pin drop...';
            }

            showToast(`⚠️ ${errMsg}`, 'error');
            
            // Clean watcher state on error
            if (activeWatchers[rescueId]) {
                navigator.geolocation.clearWatch(activeWatchers[rescueId]);
                delete activeWatchers[rescueId];
            }
            renderCustomerRescueTracker();

            // Open Fallback Pin Drop Map UI
            openManualPinModal(rescueId);
        },
        options
    );

    activeWatchers[rescueId] = watchId;
    showToast(`🟢 Live GPS location sharing ACTIVE for Rescue #${rescueId}`, 'success');
    renderCustomerRescueTracker();
}

// WebSocket Connection Management
function connectWebSocketForRescue(rescueId) {
    if (activeWebSockets[rescueId]) return;
    try {
        const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsUrl = `${wsProtocol}//localhost:8081/ws/location/${rescueId}`;
        const ws = new WebSocket(wsUrl);

        ws.onopen = () => {
            logDevMessage(`[WEBSOCKET] Connected live stream for Rescue #${rescueId}`, 'success');
        };

        ws.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                if (data.rescueId && data.latitude && data.longitude) {
                    activeRescueLocations[data.rescueId] = {
                        lat: data.latitude,
                        lng: data.longitude,
                        accuracy: data.accuracy || 10,
                        lastUpdated: new Date().toLocaleTimeString(),
                        manualPin: false
                    };
                    if (rescueMap) updateRescueMapLocation(data.rescueId);
                }
            } catch (e) {
                console.error('Error parsing WebSocket message', e);
            }
        };

        ws.onerror = () => {
            logDevMessage(`[WEBSOCKET] Endpoint offline. Using HTTP REST sync for Rescue #${rescueId}`, 'info');
        };

        activeWebSockets[rescueId] = ws;
    } catch (e) {
        logDevMessage(`[WEBSOCKET] Fallback to REST polling for Rescue #${rescueId}`, 'info');
    }
}

// Send Location Update (WebSocket + REST Backup)
function sendLocationUpdate(rescueId, lat, lng, accuracy) {
    const payload = JSON.stringify({
        rescueId: Number(rescueId),
        latitude: lat,
        longitude: lng,
        accuracy: accuracy,
        timestamp: new Date().toISOString()
    });

    // 1. WebSocket Send
    if (activeWebSockets[rescueId] && activeWebSockets[rescueId].readyState === WebSocket.OPEN) {
        activeWebSockets[rescueId].send(payload);
    }

    // 2. REST API Backup POST
    fetch(`${API}/rescues/${rescueId}/location`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload
    }).catch(() => {
        // Silence fetch errors when running offline/mock
    });
}

// 2. FALLBACK MANUAL PIN DROP MODAL
function openManualPinModal(rescueId) {
    selectedPinTargetRescueId = rescueId;
    openModal('manualPinModal');

    // Default base position based on existing sample data or current location
    const baseCoords = RESCUE_BASE_COORDS[rescueId] || { lat: 23.0225, lng: 72.5714 };
    selectedPinCoords = { lat: baseCoords.lat, lng: baseCoords.lng };

    document.getElementById('selectedPinCoords').textContent = `${selectedPinCoords.lat.toFixed(4)}, ${selectedPinCoords.lng.toFixed(4)}`;

    setTimeout(() => {
        if (!fallbackMap) {
            fallbackMap = L.map('fallbackPinMap').setView([selectedPinCoords.lat, selectedPinCoords.lng], 14);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(fallbackMap);

            fallbackPinMarker = L.marker([selectedPinCoords.lat, selectedPinCoords.lng], { draggable: true }).addTo(fallbackMap);

            fallbackPinMarker.on('dragend', function (e) {
                const coord = e.target.getLatLng();
                selectedPinCoords = { lat: coord.lat, lng: coord.lng };
                document.getElementById('selectedPinCoords').textContent = `${coord.lat.toFixed(4)}, ${coord.lng.toFixed(4)}`;
            });

            fallbackMap.on('click', function (e) {
                selectedPinCoords = { lat: e.latlng.lat, lng: e.latlng.lng };
                fallbackPinMarker.setLatLng(e.latlng);
                document.getElementById('selectedPinCoords').textContent = `${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`;
            });
        } else {
            fallbackMap.invalidateSize();
            fallbackMap.setView([selectedPinCoords.lat, selectedPinCoords.lng], 14);
            fallbackPinMarker.setLatLng([selectedPinCoords.lat, selectedPinCoords.lng]);
        }
    }, 250);
}

function confirmManualPinDrop() {
    if (!selectedPinTargetRescueId) return;

    activeRescueLocations[selectedPinTargetRescueId] = {
        lat: selectedPinCoords.lat,
        lng: selectedPinCoords.lng,
        accuracy: 0,
        lastUpdated: new Date().toLocaleTimeString() + ' (Manual Pin)',
        manualPin: true
    };

    sendLocationUpdate(selectedPinTargetRescueId, selectedPinCoords.lat, selectedPinCoords.lng, 0);

    closeModal('manualPinModal');
    showToast(`📍 Manual pin location saved for Rescue #${selectedPinTargetRescueId}`, 'success');

    renderCustomerRescueTracker();
    if (rescueMap) updateRescueMapLocation(selectedPinTargetRescueId);
}

// 3. VOLUNTEER INTERACTIVE LEAFLET DISPATCH MAP
function initRescueMap() {
    const mapContainer = document.getElementById('rescueMap');
    if (!mapContainer) return;

    // Populate Rescue Selector dropdown
    const select = document.getElementById('rescueSelectMap');
    if (select) {
        select.innerHTML = '<option value="">-- Select Active Rescue Task --</option>' +
            rescues.map(r => `<option value="${r.id}">Rescue #${r.id} (${r.animalType || 'Animal'} - ${r.location})</option>`).join('');

        if (rescues.length > 0 && !select.value) {
            select.value = rescues[0].id;
        }
    }

    if (!rescueMap) {
        rescueMap = L.map('rescueMap').setView([23.0300, 72.5800], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap contributors'
        }).addTo(rescueMap);
    } else {
        setTimeout(() => rescueMap.invalidateSize(), 200);
    }

    const currentSelectVal = select ? select.value : (rescues[0] ? rescues[0].id : null);
    if (currentSelectVal) {
        selectRescueOnMap(currentSelectVal);
    }
}

function selectRescueOnMap(rescueId) {
    if (!rescueId) return;

    const rescue = rescues.find(r => r.id == rescueId);
    if (!rescue) return;

    // Get client position (live, manual, or base landmark)
    let clientLoc = activeRescueLocations[rescueId];
    if (!clientLoc) {
        const base = RESCUE_BASE_COORDS[rescueId] || { lat: 23.0300, lng: 72.5800 };
        clientLoc = { lat: base.lat, lng: base.lng, accuracy: 15, lastUpdated: 'Initial', manualPin: false };
        activeRescueLocations[rescueId] = clientLoc;
    }

    // Get assigned volunteer position (base or offset)
    const base = RESCUE_BASE_COORDS[rescueId] || { volLat: 23.0450, volLng: 72.5650 };
    const volLoc = { lat: base.volLat || 23.0450, lng: base.volLng || 72.5650 };

    renderRescueMapMarkers(rescueId, rescue, clientLoc, volLoc);
}

function renderRescueMapMarkers(rescueId, rescue, clientLoc, volLoc) {
    if (!rescueMap) return;

    // Clear previous markers & polylines if exist
    if (rescueMapMarkers[rescueId]) {
        if (rescueMapMarkers[rescueId].clientMarker) rescueMap.removeLayer(rescueMapMarkers[rescueId].clientMarker);
        if (rescueMapMarkers[rescueId].volMarker) rescueMap.removeLayer(rescueMapMarkers[rescueId].volMarker);
        if (rescueMapMarkers[rescueId].polyline) rescueMap.removeLayer(rescueMapMarkers[rescueId].polyline);
    }

    // Client Marker (Red Pulse Icon)
    const clientIcon = L.divIcon({
        className: 'custom-client-marker',
        html: '🚨',
        iconSize: [36, 36],
        iconAnchor: [18, 18]
    });
    const clientMarker = L.marker([clientLoc.lat, clientLoc.lng], { icon: clientIcon })
        .addTo(rescueMap)
        .bindPopup(`<b>Rescue #${rescue.id} (${rescue.animalType || 'Stray'})</b><br>📍 ${rescue.location}<br>📡 Signal: ${clientLoc.manualPin ? 'Manual Pin' : 'Live GPS (±' + clientLoc.accuracy + 'm)'}`);

    // Volunteer Marker (Green Ambulance / Volunteer Icon)
    const volIcon = L.divIcon({
        className: 'custom-volunteer-marker',
        html: '🚑',
        iconSize: [38, 38],
        iconAnchor: [19, 19]
    });
    const volMarker = L.marker([volLoc.lat, volLoc.lng], { icon: volIcon })
        .addTo(rescueMap)
        .bindPopup(`<b>Assigned Volunteer: ${rescue.volunteer || 'Rescue Team'}</b><br>Status: Dispatched & En Route`);

    // Polyline connector
    const polyline = L.polyline([
        [volLoc.lat, volLoc.lng],
        [clientLoc.lat, clientLoc.lng]
    ], {
        color: '#3B82F6',
        weight: 4,
        opacity: 0.8,
        dashArray: '8, 8'
    }).addTo(rescueMap);

    // Save references
    rescueMapMarkers[rescueId] = { clientMarker, volMarker, polyline };

    // Fit map bounds to encompass both markers
    const group = L.featureGroup([clientMarker, volMarker]);
    rescueMap.fitBounds(group.getBounds().pad(0.2));

    // Calculate & update distance and ETA metrics
    updateRouteInfoPanel(rescue, clientLoc, volLoc);
}

function updateRescueMapLocation(rescueId) {
    const select = document.getElementById('rescueSelectMap');
    if (select && select.value == rescueId) {
        selectRescueOnMap(rescueId);
    }
}

function recenterRescueMap() {
    const select = document.getElementById('rescueSelectMap');
    if (select && select.value) {
        selectRescueOnMap(select.value);
        showToast('Map view recentered to active rescue task', 'info');
    }
}

// HAVERSINE DISTANCE & ETA ESTIMATION FORMULA
function updateRouteInfoPanel(rescue, clientLoc, volLoc) {
    const distKm = calculateHaversineDistance(volLoc.lat, volLoc.lng, clientLoc.lat, clientLoc.lng);
    const distFormatted = distKm < 1 ? `${Math.round(distKm * 1000)} meters` : `${distKm.toFixed(2)} km`;

    // Estimate travel time: assuming average urban speed of 30 km/h
    const etaMinutes = Math.max(1, Math.ceil((distKm / 30) * 60));

    document.getElementById('routeTaskName').textContent = `#RES-${rescue.id} (${rescue.animalType || 'Rescue'})`;
    document.getElementById('routeDistance').textContent = distFormatted;
    document.getElementById('routeEta').textContent = `${etaMinutes} mins (${(distKm / 30 * 60).toFixed(1)} mins travel)`;
    document.getElementById('routeAccuracy').textContent = clientLoc.manualPin 
        ? '📍 Manual Pin Drop' 
        : `📡 High Precision (±${clientLoc.accuracy || 10}m)`;
}

// Haversine Formula for exact spherical distance (in KM)
function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in KM
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}
