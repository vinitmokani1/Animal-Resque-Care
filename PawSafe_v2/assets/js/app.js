/* ===================================================
   PAWSAFE v2 — MAIN DASHBOARD JAVASCRIPT
   Handles: Role session, CRUD, navigation, API
   =================================================== */

'use strict';

const API = 'http://localhost:8080/api';

// ===== LOCAL STATE =====
let animals       = [];
let rescues       = [];
let medicalRecords = [];
let adoptions     = [];
let volunteers    = [];

// ===== CURRENT USER / ROLE =====
let currentRole = 'user';
let currentUser = { name: 'Guest', role: 'user' };

// ===== ROLE CONFIGURATION =====
const ROLE_CONFIG = {
    user: {
        label:   'User',
        avatar:  '👤',
        chip:    'user',
        color:   '#3B82F6',
        name:    'Public User',
        // Sections this role can see
        sections: ['dashboard', 'animals', 'rescues', 'adoptions', 'report-animal', 'my-cases'],
        // Sections where they can only read (no add/edit/delete)
        readonly: ['animals', 'rescues', 'medical'],
    },
    ngo: {
        label:   'NGO / Rescue',
        avatar:  '🏥',
        chip:    'ngo',
        color:   '#10B981',
        name:    'NGO / Rescue Team',
        sections: ['dashboard', 'animals', 'rescues', 'medical', 'adoptions', 'volunteers', 'report-animal'],
        readonly: [],
    },
    operator: {
        label:   'Operator',
        avatar:  '🛠️',
        chip:    'operator',
        color:   '#F59E0B',
        name:    'System Operator',
        sections: ['dashboard', 'animals', 'rescues', 'medical', 'adoptions', 'volunteers', 'reports', 'users'],
        readonly: [],
    }
};

// ===== SAMPLE DATA =====
const sampleAnimals = [
    { id:1, name:'Max', species:'Dog', breed:'Golden Retriever', age:'3 years', gender:'Male', status:'Rescued', location:'MG Road, Ahmedabad', description:'Found injured near highway', rescueDate:'2024-01-15', weight:28 },
    { id:2, name:'Luna', species:'Cat', breed:'Persian', age:'1 year', gender:'Female', status:'Under Treatment', location:'Satellite Area', description:'Dehydrated, needs care', rescueDate:'2024-01-18', weight:4.2 },
    { id:3, name:'Oreo', species:'Dog', breed:'Dalmatian', age:'2 years', gender:'Male', status:'Available for Adoption', location:'CG Road', description:'Friendly, good with kids', rescueDate:'2024-01-10', weight:20 },
    { id:4, name:'Tweety', species:'Bird', breed:'Parrot', age:'Unknown', gender:'Unknown', status:'Rescued', location:'Navrangpura', description:'Injured wing', rescueDate:'2024-01-20', weight:0.3 },
    { id:5, name:'Bella', species:'Cat', breed:'Siamese', age:'4 years', gender:'Female', status:'Adopted', location:'Bopal', description:'Sweet and calm', rescueDate:'2024-01-05', weight:3.8 },
];
const sampleRescues = [
    { id:1, location:'Ashram Road, Ahmedabad', animalType:'Dog', urgency:'High', volunteer:'Raj Mehta', status:'In Progress', notes:'Large dog trapped under debris', date:'2024-01-21' },
    { id:2, location:'Vastrapur Lake', animalType:'Bird', urgency:'Medium', volunteer:'Priya Shah', status:'Dispatched', notes:'Injured bird near lake', date:'2024-01-21' },
    { id:3, location:'SG Highway', animalType:'Cat', urgency:'Low', volunteer:'Amit Patel', status:'Completed', notes:'Cat rescued from drain', date:'2024-01-20' },
];
const sampleMedical = [
    { id:1, animal:'Max', species:'Dog', condition:'Leg fracture', treatment:'Cast + Rest', vet:'Dr. Sharma', date:'2024-01-15', status:'Active', notes:'Follow-up in 2 weeks' },
    { id:2, animal:'Luna', species:'Cat', condition:'Dehydration', treatment:'IV Fluids', vet:'Dr. Patel', date:'2024-01-18', status:'Active', notes:'Monitor daily' },
    { id:3, animal:'Bella', species:'Cat', condition:'Parasites', treatment:'Deworming', vet:'Dr. Shah', date:'2024-01-05', status:'Recovered', notes:'Fully recovered' },
];
const sampleAdoptions = [
    { id:1, applicant:'Rahul Gupta', animal:'Oreo', contact:'+91 98765 43210', status:'Pending', address:'Satellite, Ahmedabad', notes:'Has yard, family with kids' },
    { id:2, applicant:'Sneha Joshi', animal:'Bella', contact:'+91 87654 32109', status:'Completed', address:'Bodakdev, Ahmedabad', notes:'Experienced cat owner' },
];
const sampleVolunteers = [
    { id:1, name:'Raj Mehta', role:'Rescue Team', phone:'+91 98765 11111', email:'raj@pawsafe.com', availability:'Full Time', status:'Active' },
    { id:2, name:'Priya Shah', role:'Veterinary Assistant', phone:'+91 87654 22222', email:'priya@pawsafe.com', availability:'Weekends', status:'Active' },
    { id:3, name:'Amit Patel', role:'Foster Caretaker', phone:'+91 76543 33333', email:'amit@pawsafe.com', availability:'On Call', status:'Active' },
];

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    initRole();
    generateParticles();
    loadAll();
    setupNavigation();
    setupForms();
    setupButtons();
    setupSearch();
    startRealtimeUpdates();
});

// ===== ROLE INITIALIZATION =====
function initRole() {
    // Get role from URL param or session storage
    const params = new URLSearchParams(window.location.search);
    const urlRole = params.get('role');

    let session = null;
    try {
        session = JSON.parse(sessionStorage.getItem('pawsafe_session') || 'null');
    } catch(e) {}

    currentRole = urlRole || (session && session.role) || 'user';
    if (!['user', 'ngo', 'operator'].includes(currentRole)) currentRole = 'user';

    const cfg = ROLE_CONFIG[currentRole];
    currentUser = { name: cfg.name, role: currentRole };

    // Apply role class to body
    document.body.classList.add(`role-${currentRole}`);

    // Update UI
    document.getElementById('sidebarAvatar').textContent = cfg.avatar;
    document.getElementById('sidebarName').textContent   = (session && session.name) || cfg.name;
    document.getElementById('sidebarRole').textContent   = cfg.label;
    document.getElementById('topAvatar').textContent     = cfg.avatar;
    document.getElementById('roleChip').textContent      = cfg.label;
    document.getElementById('roleChip').className        = `role-chip ${cfg.chip}`;

    // Show/hide nav items based on role
    applyRoleNavigation();

    // Apply readonly restrictions for user role
    if (currentRole === 'user') {
        applyUserRestrictions();
    }
}

function applyRoleNavigation() {
    const cfg = ROLE_CONFIG[currentRole];
    const allLinks = document.querySelectorAll('.nav-link');

    allLinks.forEach(link => {
        const section = link.dataset.section;
        if (section && !cfg.sections.includes(section)) {
            link.closest('li').style.display = 'none';
        }
    });

    // Show role-specific labels/items
    if (currentRole === 'operator' || currentRole === 'ngo') {
        document.querySelectorAll('.nav-ngo-only').forEach(el => el.style.display = 'flex');
    }
    if (currentRole === 'operator') {
        document.querySelectorAll('.nav-operator-only').forEach(el => el.style.display = 'flex');
    }

    // Hide "My Account" label for non-users
    if (currentRole !== 'user') {
        const userLabel = document.getElementById('userOnlyLabel');
        if (userLabel) userLabel.style.display = 'none';
    }
}

function applyUserRestrictions() {
    // Hide add/edit/delete buttons for public users
    const addBtns = ['addAnimalBtn', 'newRescueBtn', 'addMedicalBtn', 'addAdoptionBtn', 'addVolunteerBtn'];
    addBtns.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    // Hide quick add form
    const quickForm = document.getElementById('quickAddForm');
    if (quickForm) quickForm.closest('.card').style.display = 'none';
}

// ===== LOGOUT =====
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('logoutBtn').addEventListener('click', () => {
        if (confirm('Are you sure you want to logout?')) {
            sessionStorage.removeItem('pawsafe_session');
            window.location.href = 'login.html';
        }
    });
});

// ===== LOAD ALL DATA =====
async function loadAll() {
    try {
        await Promise.all([loadAnimals(), loadRescues(), loadMedical(), loadAdoptions(), loadVolunteers()]);
    } catch(e) {
        animals       = [...sampleAnimals];
        rescues       = [...sampleRescues];
        medicalRecords = [...sampleMedical];
        adoptions     = [...sampleAdoptions];
        volunteers    = [...sampleVolunteers];
        renderAll();
    }
    updateDashboard();
}

async function fetchAPI(endpoint, options = {}) {
    const res = await fetch(API + endpoint, {
        ...options,
        headers: { 'Content-Type': 'application/json', ...options.headers }
    });
    if (!res.ok) throw new Error('API error');
    return res.json();
}

async function loadAnimals() {
    try { animals = await fetchAPI('/animals'); }
    catch { animals = [...sampleAnimals]; }
    renderAnimals();
}
async function loadRescues() {
    try { rescues = await fetchAPI('/rescues'); }
    catch { rescues = [...sampleRescues]; }
    renderRescues();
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

// ===== DASHBOARD =====
function updateDashboard() {
    animateCount('stat-total',   animals.length);
    animateCount('stat-rescued', rescues.length);
    animateCount('stat-adopted', animals.filter(a => a.status === 'Adopted').length);
    animateCount('stat-medical', medicalRecords.filter(m => m.status === 'Active').length);

    const rescued   = animals.filter(a => a.status === 'Rescued').length;
    const treatment = animals.filter(a => a.status === 'Under Treatment').length;
    const forAdopt  = animals.filter(a => a.status === 'Available for Adoption').length;
    const adopted   = animals.filter(a => a.status === 'Adopted').length;
    const total     = animals.length || 1;

    document.getElementById('bar-rescued').textContent   = rescued;
    document.getElementById('bar-treatment').textContent = treatment;
    document.getElementById('bar-adoption').textContent  = forAdopt;
    document.getElementById('bar-adopted').textContent   = adopted;

    const bars = document.querySelectorAll('.bar');
    const vals = [rescued, treatment, forAdopt, adopted];
    bars.forEach((b, i) => {
        b.style.width = Math.round((vals[i] / total) * 100) + '%';
    });
}

function animateCount(id, target) {
    const el = document.getElementById(id);
    if (!el) return;
    let current = 0;
    const step  = Math.ceil(target / 30);
    const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current;
        if (current >= target) clearInterval(timer);
    }, 40);
}

// ===== RENDER ANIMALS =====
function renderAnimals(list = animals) {
    const grid = document.getElementById('animalsGrid');
    if (!list.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-state-icon">🐾</div><p>No animals found</p></div>`;
        return;
    }

    const canEdit = currentRole !== 'user';
    grid.innerHTML = list.map(a => `
        <div class="animal-card" onclick="viewAnimal(${a.id})">
            <span class="animal-emoji">${speciesEmoji(a.species)}</span>
            <div class="animal-name">${a.name}</div>
            <div class="animal-breed">${a.breed || a.species} ${a.age ? '· ' + a.age : ''}</div>
            <span class="animal-status ${statusClass(a.status)}">${a.status}</span>
            <div class="animal-meta">
                ${a.gender   ? `<span>⚧ ${a.gender}</span>` : ''}
                ${a.location ? `<span>📍 ${a.location}</span>` : ''}
                ${a.weight   ? `<span>⚖️ ${a.weight}kg</span>` : ''}
            </div>
            <div class="animal-actions" onclick="event.stopPropagation()">
                ${canEdit ? `<button class="btn btn-ghost btn-sm" onclick="editAnimal(${a.id})">✏️ Edit</button>` : `<button class="btn btn-ghost btn-sm" onclick="editAnimal(${a.id})">👁️ View</button>`}
                ${canEdit ? `<button class="btn btn-danger btn-sm" onclick="deleteAnimal(${a.id})">🗑️</button>` : ''}
            </div>
        </div>
    `).join('');
}

// ===== RENDER RESCUES =====
function renderRescues() {
    const list = document.getElementById('rescuesList');
    if (!rescues.length) {
        list.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🚑</div><p>No active rescues</p></div>`;
        return;
    }
    const canEdit = currentRole !== 'user';
    list.innerHTML = rescues.map(r => `
        <div class="rescue-card">
            <div class="rescue-urgency urgency-${(r.urgency||'').toLowerCase()}"></div>
            <div class="rescue-info">
                <div class="rescue-location">📍 ${r.location}</div>
                <div class="rescue-meta">
                    ${r.animalType ? `🐾 ${r.animalType} · ` : ''}
                    👤 ${r.volunteer || 'Unassigned'} · 🕐 ${r.date || 'Today'}
                </div>
                ${r.notes ? `<div style="font-size:13px;color:var(--text-dim);margin-top:6px">${r.notes}</div>` : ''}
            </div>
            <span class="rescue-status-badge" style="${rescueStatusStyle(r.status)}">${r.status}</span>
            <div class="rescue-actions">
                ${canEdit ? `<button class="btn btn-ghost btn-sm" onclick="editRescue(${r.id})">✏️</button>` : ''}
                ${canEdit ? `<button class="btn btn-danger btn-sm" onclick="deleteRescue(${r.id})">🗑️</button>` : ''}
            </div>
        </div>
    `).join('');
}

// ===== RENDER MEDICAL =====
function renderMedical() {
    const body = document.getElementById('medicalBody');
    if (!medicalRecords.length) {
        body.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--text-dim)">No medical records</td></tr>`;
        return;
    }
    const canEdit = currentRole !== 'user';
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
                    ${canEdit ? `<button class="btn btn-ghost btn-sm" onclick="editMedical(${m.id})">✏️</button>` : ''}
                    ${canEdit ? `<button class="btn btn-danger btn-sm" onclick="deleteMedical(${m.id})">🗑️</button>` : ''}
                </div>
            </td>
        </tr>
    `).join('');
}

// ===== RENDER ADOPTIONS =====
function renderAdoptions() {
    const grid = document.getElementById('adoptionsGrid');
    if (!adoptions.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-state-icon">❤️</div><p>No adoption applications</p></div>`;
        return;
    }
    const canEdit = currentRole !== 'user';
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
                ${canEdit ? `<button class="btn btn-ghost btn-sm" onclick="editAdoption(${a.id})">✏️</button>` : ''}
                ${canEdit ? `<button class="btn btn-danger btn-sm" onclick="deleteAdoption(${a.id})">🗑️</button>` : ''}
            </div>
        </div>
    `).join('');
}

// ===== RENDER VOLUNTEERS =====
function renderVolunteers() {
    const grid = document.getElementById('volunteersGrid');
    if (!volunteers.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-state-icon">🙋</div><p>No volunteers added</p></div>`;
        return;
    }
    const canEdit = currentRole !== 'user';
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
                <span style="padding:3px 10px;border-radius:10px;font-size:11px;
                    background:${v.status==='Active'?'rgba(0,217,165,0.15)':'rgba(255,71,87,0.15)'};
                    color:${v.status==='Active'?'var(--primary)':'var(--danger)'}">${v.status}</span>
                ${canEdit ? `<button class="btn btn-ghost btn-sm" onclick="editVolunteer(${v.id})">✏️</button>` : ''}
                ${canEdit ? `<button class="btn btn-danger btn-sm" onclick="deleteVolunteer(${v.id})">🗑️</button>` : ''}
            </div>
        </div>
    `).join('');
}

function renderAll() {
    renderAnimals(); renderRescues(); renderMedical();
    renderAdoptions(); renderVolunteers();
}

// ===== NAVIGATION =====
function setupNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const section = link.dataset.section;
            if (!section) return;
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            link.classList.add('active');
            document.getElementById('section-' + section)?.classList.add('active');
            document.getElementById('pageTitle').textContent = link.textContent.trim().replace(/^.{2}/, '').trim();
            if (window.innerWidth < 900) document.getElementById('sidebar').classList.remove('open');
        });
    });

    document.getElementById('menuToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
    });
}

// ===== FORMS =====
function setupForms() {
    // Quick add
    const qForm = document.getElementById('quickAddForm');
    if (qForm) {
        qForm.addEventListener('submit', async e => {
            e.preventDefault();
            const animal = {
                id: Date.now(),
                name: document.getElementById('qName').value,
                species: document.getElementById('qSpecies').value,
                breed: document.getElementById('qBreed').value,
                status: document.getElementById('qStatus').value || 'Rescued',
                location: document.getElementById('qLocation').value,
                description: document.getElementById('qDesc').value,
                rescueDate: new Date().toISOString().split('T')[0]
            };
            await saveAnimal(animal);
            qForm.reset();
            addActivity(`${animal.name}`, `${animal.species} admitted`, '🐾');
        });
    }

    // Report animal form (user)
    const rForm = document.getElementById('reportAnimalForm');
    if (rForm) {
        rForm.addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('reporterName').value;
            const loc  = document.getElementById('reportLocation').value;
            const rescue = {
                id: Date.now(),
                location: loc,
                animalType: document.getElementById('reportSpecies').value || 'Unknown',
                urgency: document.getElementById('reportUrgency').value || 'Medium',
                volunteer: 'Unassigned',
                status: 'Dispatched',
                notes: `Reported by: ${name}. ${document.getElementById('reportDesc').value}`,
                date: new Date().toISOString().split('T')[0]
            };
            saveRescue(rescue);
            rForm.reset();
            showToast('✅ Report submitted! Our team will respond shortly.', 'success');
            addActivity(name, `reported animal at ${loc}`, '📍');
        });
    }

    // Animal modal
    document.getElementById('animalForm').addEventListener('submit', async e => {
        e.preventDefault();
        const animal = {
            id: document.getElementById('animalId').value || Date.now(),
            name: document.getElementById('animalName').value,
            species: document.getElementById('animalSpecies').value,
            breed: document.getElementById('animalBreed').value,
            age: document.getElementById('animalAge').value,
            gender: document.getElementById('animalGender').value,
            status: document.getElementById('animalStatus').value,
            location: document.getElementById('animalLocation').value,
            description: document.getElementById('animalDesc').value,
            rescueDate: document.getElementById('animalDate').value,
            weight: document.getElementById('animalWeight').value
        };
        await saveAnimal(animal);
        closeModal('animalModal');
    });

    // Rescue modal
    document.getElementById('rescueForm').addEventListener('submit', async e => {
        e.preventDefault();
        const rescue = {
            id: document.getElementById('rescueId').value || Date.now(),
            location: document.getElementById('rescueLocation').value,
            animalType: document.getElementById('rescueAnimalType').value,
            urgency: document.getElementById('rescueUrgency').value,
            volunteer: document.getElementById('rescueVolunteer').value,
            status: document.getElementById('rescueStatus').value,
            notes: document.getElementById('rescueNotes').value,
            date: new Date().toISOString().split('T')[0]
        };
        await saveRescue(rescue);
        closeModal('rescueModal');
        addActivity('Rescue', `at ${rescue.location}`, '🚑');
    });

    // Medical modal
    document.getElementById('medicalForm').addEventListener('submit', async e => {
        e.preventDefault();
        const record = {
            id: document.getElementById('medId').value || Date.now(),
            animal: document.getElementById('medAnimal').value,
            species: document.getElementById('medSpecies').value,
            condition: document.getElementById('medCondition').value,
            treatment: document.getElementById('medTreatment').value,
            vet: document.getElementById('medVet').value,
            date: document.getElementById('medDate').value,
            status: document.getElementById('medStatus').value,
            notes: document.getElementById('medNotes').value
        };
        await saveMedical(record);
        closeModal('medicalModal');
    });

    // Adoption modal
    document.getElementById('adoptionForm').addEventListener('submit', async e => {
        e.preventDefault();
        const adoption = {
            id: document.getElementById('adoptId').value || Date.now(),
            applicant: document.getElementById('adoptApplicant').value,
            animal: document.getElementById('adoptAnimal').value,
            contact: document.getElementById('adoptContact').value,
            status: document.getElementById('adoptStatus').value,
            address: document.getElementById('adoptAddress').value,
            notes: document.getElementById('adoptNotes').value
        };
        await saveAdoption(adoption);
        closeModal('adoptionModal');
    });

    // Volunteer modal
    document.getElementById('volunteerForm').addEventListener('submit', async e => {
        e.preventDefault();
        const vol = {
            id: document.getElementById('volId').value || Date.now(),
            name: document.getElementById('volName').value,
            role: document.getElementById('volRole').value,
            phone: document.getElementById('volPhone').value,
            email: document.getElementById('volEmail').value,
            availability: document.getElementById('volAvailability').value,
            status: document.getElementById('volStatus').value
        };
        await saveVolunteer(vol);
        closeModal('volunteerModal');
    });
}

// ===== CRUD OPERATIONS =====
async function saveAnimal(animal) {
    try {
        if (animal.id && animals.find(a => a.id == animal.id)) {
            await fetchAPI(`/animals/${animal.id}`, { method:'PUT', body:JSON.stringify(animal) });
        } else {
            await fetchAPI('/animals', { method:'POST', body:JSON.stringify(animal) });
        }
        await loadAnimals();
    } catch {
        const idx = animals.findIndex(a => a.id == animal.id);
        if (idx > -1) animals[idx] = animal; else animals.push({...animal, id: Date.now()});
        renderAnimals();
    }
    updateDashboard();
    showToast('Animal saved successfully!', 'success');
}
async function deleteAnimal(id) {
    if (!confirm('Delete this animal record?')) return;
    try { await fetchAPI(`/animals/${id}`, { method:'DELETE' }); } catch {}
    animals = animals.filter(a => a.id != id);
    renderAnimals(); updateDashboard();
    showToast('Animal deleted', 'info');
}
async function saveRescue(rescue) {
    try {
        if (rescue.id && rescues.find(r => r.id == rescue.id)) {
            await fetchAPI(`/rescues/${rescue.id}`, { method:'PUT', body:JSON.stringify(rescue) });
        } else {
            await fetchAPI('/rescues', { method:'POST', body:JSON.stringify(rescue) });
        }
        await loadRescues();
    } catch {
        const idx = rescues.findIndex(r => r.id == rescue.id);
        if (idx > -1) rescues[idx] = rescue; else rescues.push({...rescue, id: Date.now()});
        renderRescues();
    }
    showToast('Rescue operation saved!', 'success');
}
async function deleteRescue(id) {
    if (!confirm('Delete this rescue record?')) return;
    try { await fetchAPI(`/rescues/${id}`, { method:'DELETE' }); } catch {}
    rescues = rescues.filter(r => r.id != id);
    renderRescues();
    showToast('Rescue deleted', 'info');
}
async function saveMedical(record) {
    try {
        if (record.id && medicalRecords.find(m => m.id == record.id)) {
            await fetchAPI(`/medical/${record.id}`, { method:'PUT', body:JSON.stringify(record) });
        } else {
            await fetchAPI('/medical', { method:'POST', body:JSON.stringify(record) });
        }
        await loadMedical();
    } catch {
        const idx = medicalRecords.findIndex(m => m.id == record.id);
        if (idx > -1) medicalRecords[idx] = record; else medicalRecords.push({...record, id: Date.now()});
        renderMedical();
    }
    updateDashboard();
    showToast('Medical record saved!', 'success');
}
async function deleteMedical(id) {
    if (!confirm('Delete this medical record?')) return;
    try { await fetchAPI(`/medical/${id}`, { method:'DELETE' }); } catch {}
    medicalRecords = medicalRecords.filter(m => m.id != id);
    renderMedical(); updateDashboard();
    showToast('Record deleted', 'info');
}
async function saveAdoption(adoption) {
    try {
        if (adoption.id && adoptions.find(a => a.id == adoption.id)) {
            await fetchAPI(`/adoptions/${adoption.id}`, { method:'PUT', body:JSON.stringify(adoption) });
        } else {
            await fetchAPI('/adoptions', { method:'POST', body:JSON.stringify(adoption) });
        }
        await loadAdoptions();
    } catch {
        const idx = adoptions.findIndex(a => a.id == adoption.id);
        if (idx > -1) adoptions[idx] = adoption; else adoptions.push({...adoption, id: Date.now()});
        renderAdoptions();
    }
    showToast('Adoption application saved!', 'success');
}
async function deleteAdoption(id) {
    if (!confirm('Delete this adoption application?')) return;
    try { await fetchAPI(`/adoptions/${id}`, { method:'DELETE' }); } catch {}
    adoptions = adoptions.filter(a => a.id != id);
    renderAdoptions();
    showToast('Application deleted', 'info');
}
async function saveVolunteer(vol) {
    try {
        if (vol.id && volunteers.find(v => v.id == vol.id)) {
            await fetchAPI(`/volunteers/${vol.id}`, { method:'PUT', body:JSON.stringify(vol) });
        } else {
            await fetchAPI('/volunteers', { method:'POST', body:JSON.stringify(vol) });
        }
        await loadVolunteers();
    } catch {
        const idx = volunteers.findIndex(v => v.id == vol.id);
        if (idx > -1) volunteers[idx] = vol; else volunteers.push({...vol, id: Date.now()});
        renderVolunteers();
    }
    showToast('Volunteer saved!', 'success');
}
async function deleteVolunteer(id) {
    if (!confirm('Delete this volunteer?')) return;
    try { await fetchAPI(`/volunteers/${id}`, { method:'DELETE' }); } catch {}
    volunteers = volunteers.filter(v => v.id != id);
    renderVolunteers();
    showToast('Volunteer removed', 'info');
}

// ===== EDIT FUNCTIONS =====
function editAnimal(id) {
    const a = animals.find(x => x.id == id);
    if (!a) return;
    document.getElementById('animalId').value       = a.id;
    document.getElementById('animalName').value     = a.name || '';
    document.getElementById('animalSpecies').value  = a.species || '';
    document.getElementById('animalBreed').value    = a.breed || '';
    document.getElementById('animalAge').value      = a.age || '';
    document.getElementById('animalGender').value   = a.gender || '';
    document.getElementById('animalStatus').value   = a.status || '';
    document.getElementById('animalLocation').value = a.location || '';
    document.getElementById('animalDesc').value     = a.description || '';
    document.getElementById('animalDate').value     = a.rescueDate || '';
    document.getElementById('animalWeight').value   = a.weight || '';
    document.getElementById('animalModalTitle').textContent = currentRole === 'user' ? 'Animal Details' : 'Edit Animal';
    openModal('animalModal');
}
function editRescue(id) {
    const r = rescues.find(x => x.id == id);
    if (!r) return;
    document.getElementById('rescueId').value         = r.id;
    document.getElementById('rescueLocation').value   = r.location || '';
    document.getElementById('rescueAnimalType').value = r.animalType || '';
    document.getElementById('rescueUrgency').value    = r.urgency || 'High';
    document.getElementById('rescueVolunteer').value  = r.volunteer || '';
    document.getElementById('rescueStatus').value     = r.status || 'Dispatched';
    document.getElementById('rescueNotes').value      = r.notes || '';
    openModal('rescueModal');
}
function editMedical(id) {
    const m = medicalRecords.find(x => x.id == id);
    if (!m) return;
    document.getElementById('medId').value        = m.id;
    document.getElementById('medAnimal').value    = m.animal || '';
    document.getElementById('medSpecies').value   = m.species || '';
    document.getElementById('medCondition').value = m.condition || '';
    document.getElementById('medTreatment').value = m.treatment || '';
    document.getElementById('medVet').value       = m.vet || '';
    document.getElementById('medDate').value      = m.date || '';
    document.getElementById('medStatus').value    = m.status || 'Active';
    document.getElementById('medNotes').value     = m.notes || '';
    openModal('medicalModal');
}
function editAdoption(id) {
    const a = adoptions.find(x => x.id == id);
    if (!a) return;
    document.getElementById('adoptId').value        = a.id;
    document.getElementById('adoptApplicant').value = a.applicant || '';
    document.getElementById('adoptAnimal').value    = a.animal || '';
    document.getElementById('adoptContact').value   = a.contact || '';
    document.getElementById('adoptStatus').value    = a.status || 'Pending';
    document.getElementById('adoptAddress').value   = a.address || '';
    document.getElementById('adoptNotes').value     = a.notes || '';
    openModal('adoptionModal');
}
function editVolunteer(id) {
    const v = volunteers.find(x => x.id == id);
    if (!v) return;
    document.getElementById('volId').value           = v.id;
    document.getElementById('volName').value         = v.name || '';
    document.getElementById('volRole').value         = v.role || '';
    document.getElementById('volPhone').value        = v.phone || '';
    document.getElementById('volEmail').value        = v.email || '';
    document.getElementById('volAvailability').value = v.availability || '';
    document.getElementById('volStatus').value       = v.status || 'Active';
    openModal('volunteerModal');
}
function viewAnimal(id) { editAnimal(id); }

// ===== BUTTONS =====
function setupButtons() {
    const map = {
        'addAnimalBtn':    () => { document.getElementById('animalForm').reset(); document.getElementById('animalId').value=''; document.getElementById('animalModalTitle').textContent='Add Animal'; openModal('animalModal'); },
        'newRescueBtn':    () => { document.getElementById('rescueForm').reset(); document.getElementById('rescueId').value=''; openModal('rescueModal'); },
        'addMedicalBtn':   () => { document.getElementById('medicalForm').reset(); document.getElementById('medId').value=''; openModal('medicalModal'); },
        'addAdoptionBtn':  () => { document.getElementById('adoptionForm').reset(); document.getElementById('adoptId').value=''; openModal('adoptionModal'); },
        'addVolunteerBtn': () => { document.getElementById('volunteerForm').reset(); document.getElementById('volId').value=''; openModal('volunteerModal'); },
        'sosTrigger':      () => { document.getElementById('sosOverlay').classList.add('active'); }
    };
    Object.entries(map).forEach(([id, fn]) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', fn);
    });

    document.getElementById('modalOverlay').addEventListener('click', () => {
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
        document.getElementById('modalOverlay').classList.remove('active');
    });
}

// ===== SEARCH =====
function setupSearch() {
    const search    = document.getElementById('searchAnimals');
    const speciesF  = document.getElementById('filterSpecies');
    const statusF   = document.getElementById('filterStatus');
    function filter() {
        const q  = search.value.toLowerCase();
        const sp = speciesF.value;
        const st = statusF.value;
        renderAnimals(animals.filter(a =>
            (!q  || a.name.toLowerCase().includes(q) || (a.breed||'').toLowerCase().includes(q) || (a.location||'').toLowerCase().includes(q)) &&
            (!sp || a.species === sp) &&
            (!st || a.status === st)
        ));
    }
    search.addEventListener('input', filter);
    speciesF.addEventListener('change', filter);
    statusF.addEventListener('change', filter);
}

// ===== MODAL HELPERS =====
function openModal(id) {
    document.getElementById(id).classList.add('active');
    document.getElementById('modalOverlay').classList.add('active');
}
function closeModal(id) {
    document.getElementById(id).classList.remove('active');
    document.getElementById('modalOverlay').classList.remove('active');
}

// ===== SOS =====
function closeSOS() { document.getElementById('sosOverlay').classList.remove('active'); }
function submitSOS() {
    const loc = document.getElementById('sosLocation').value;
    if (!loc) { showToast('Please enter location!', 'error'); return; }
    const rescue = {
        id: Date.now(), location: loc,
        animalType: document.getElementById('sosAnimal').value || 'Unknown',
        urgency: 'High', volunteer: 'Unassigned', status: 'Dispatched',
        notes: document.getElementById('sosDesc').value,
        date: new Date().toISOString().split('T')[0]
    };
    saveRescue(rescue);
    closeSOS();
    addActivity('SOS Rescue', `at ${loc}`, '🚨');
    showToast('🚨 SOS Alert Sent! Team dispatched!', 'success');
}

// ===== TOAST =====
function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.className = `toast show ${type}`;
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== ACTIVITY FEED =====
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

// ===== PARTICLES =====
function generateParticles() {
    const container = document.getElementById('bgParticles');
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
            border-radius:50%;
        `;
        container.appendChild(p);
    }
}

// ===== REALTIME SIMULATION =====
function startRealtimeUpdates() {
    setInterval(() => {
        const dot = document.querySelector('.pulse-dot');
        if (dot) dot.style.background = dot.style.background === 'rgb(0, 217, 165)' ? '#FFD93D' : 'rgb(0, 217, 165)';
    }, 3000);
}

// ===== HELPERS =====
function speciesEmoji(species) {
    const map = { Dog:'🐕', Cat:'🐈', Bird:'🦜', Rabbit:'🐇', Other:'🐾' };
    return map[species] || '🐾';
}
function statusClass(status) {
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
