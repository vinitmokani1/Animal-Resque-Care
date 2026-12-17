# 🐾 PawSafe v2 — Animal Rescue Care Platform

A role-based Animal Rescue & Care management system with:
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Java Spring Boot REST API  
- **Database**: MySQL 8.0+
- **Roles**: User | NGO / Rescue Team | Operator

---

## 📁 Project Structure

```
PawSafe_v2/
│
├── frontend/                        ← All HTML pages
│   ├── login.html                   ← 🔑 Role-based login (3 portals)
│   └── dashboard.html               ← 📊 Main dashboard (role-aware)
│
├── assets/                          ← Static assets
│   ├── css/
│   │   ├── login.css                ← Login page styles
│   │   └── style.css                ← Dashboard styles
│   └── js/
│       ├── login.js                 ← Login logic, demo creds, register
│       └── app.js                   ← Dashboard logic, CRUD, role control
│
├── backend/                         ← Java Spring Boot API
│   ├── pom.xml                      ← Maven dependencies
│   └── src/main/java/com/pawsafe/
│       ├── PawSafeApplication.java  ← Main entry point
│       ├── config/
│       │   ├── SecurityConfig.java  ← Spring Security + JWT config
│       │   └── CorsConfig.java      ← CORS configuration
│       ├── auth/
│       │   ├── AuthController.java  ← /api/auth/login, /api/auth/register
│       │   ├── AuthService.java     ← Authentication logic
│       │   ├── JwtUtil.java         ← JWT token utilities
│       │   └── UserDetailsImpl.java ← Spring Security user details
│       ├── entity/
│       │   ├── User.java            ← User entity (role: user/ngo/operator)
│       │   ├── Ngo.java             ← NGO entity
│       │   ├── Animal.java          ← Animal entity
│       │   ├── Rescue.java          ← Rescue operation entity
│       │   ├── MedicalRecord.java   ← Medical record entity
│       │   ├── Adoption.java        ← Adoption application entity
│       │   ├── Volunteer.java       ← Volunteer entity
│       │   └── AuditLog.java        ← Audit log entity
│       ├── repository/
│       │   ├── UserRepository.java
│       │   ├── AnimalRepository.java
│       │   ├── RescueRepository.java
│       │   ├── MedicalRepository.java
│       │   ├── AdoptionRepository.java
│       │   └── VolunteerRepository.java
│       ├── controller/
│       │   ├── AnimalController.java    ← /api/animals
│       │   ├── RescueController.java    ← /api/rescues
│       │   ├── MedicalController.java   ← /api/medical
│       │   ├── AdoptionController.java  ← /api/adoptions
│       │   ├── VolunteerController.java ← /api/volunteers
│       │   └── OperatorController.java  ← /api/operator (admin only)
│       └── resources/
│           └── application.properties  ← DB + JWT config
│
└── database/
    └── setup.sql                    ← MySQL setup + sample data
```

---

## 🔐 Role-Based Access

| Feature                    | 👤 User | 🏥 NGO/Rescue | 🛠️ Operator |
|----------------------------|:-------:|:-------------:|:-----------:|
| View Animals               | ✅      | ✅            | ✅          |
| Add / Edit Animals         | ❌      | ✅            | ✅          |
| Report Stray Animal        | ✅      | ✅            | ✅          |
| View Rescue Operations     | ✅      | ✅            | ✅          |
| Manage Rescues             | ❌      | ✅            | ✅          |
| Medical Records            | ❌      | ✅            | ✅          |
| Apply for Adoption         | ✅      | ❌            | ✅          |
| Manage Adoptions           | ❌      | ✅            | ✅          |
| Volunteer Management       | ❌      | ✅            | ✅          |
| Analytics & Reports        | ❌      | ❌            | ✅          |
| User & NGO Management      | ❌      | ❌            | ✅          |
| SOS Emergency Alert        | ✅      | ✅            | ✅          |

---

## 🚀 Data Flow

```
Browser (login.html)
    │
    ├── User selects role (User / NGO / Operator)
    ├── Enters credentials → login.js validates
    ├── Stores session in sessionStorage
    └── Redirects to dashboard.html?role=xxx
            │
            ├── app.js reads role from URL/session
            ├── Applies ROLE_CONFIG permissions
            ├── Shows/hides nav items per role
            └── Calls Spring Boot REST API
                    │
                    ├── GET  /api/animals        → AnimalController
                    ├── POST /api/rescues        → RescueController
                    ├── PUT  /api/medical/{id}   → MedicalController
                    ├── POST /api/auth/login     → AuthController
                    └── GET  /api/operator/stats → OperatorController
                            │
                            └── Spring Data JPA
                                    │
                                    └── MySQL (pawsafe_db)
```

---

## ✅ Prerequisites

| Tool     | Version | Download |
|----------|---------|----------|
| Java JDK | 17+     | https://adoptium.net |
| Maven    | 3.8+    | https://maven.apache.org |
| MySQL    | 8.0+    | https://mysql.com/downloads |
| Browser  | Modern  | Chrome / Firefox / Edge |

---

## 🏃 How to Run

### STEP 1: Open Login Page Directly (No Backend Needed)
```bash
# Just double-click:
frontend/login.html

# Or use VS Code Live Server:
# Right-click login.html → Open with Live Server
```
> Works with sample data. Choose any role and use demo credentials.

### STEP 2: Setup Database
```sql
-- In MySQL Workbench or CLI:
source /path/to/PawSafe_v2/database/setup.sql
```

### STEP 3: Configure Backend
Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### STEP 4: Run Backend
```bash
cd PawSafe_v2/backend
mvn spring-boot:run
```

---

## 🔑 Demo Credentials

| Role         | Field          | Value                    |
|--------------|----------------|--------------------------|
| 👤 User      | Email          | user@pawsafe.com         |
|              | Password       | User@1234                |
| 🏥 NGO/Team  | Org Name       | PawSafe NGO Mumbai       |
|              | Email          | team@pawsafe-ngo.org     |
|              | Password       | NGO@rescue2024           |
| 🛠️ Operator  | Operator ID    | OP-00001                 |
|              | Password       | Admin@SuperSecure        |
|              | 2FA Code       | 123456                   |

> Click **"Use Demo Credentials"** on any login card to auto-fill.

---

## 🌐 API Endpoints

### Auth
| Method | URL                    | Description    | Access  |
|--------|------------------------|----------------|---------|
| POST   | /api/auth/login        | User login     | Public  |
| POST   | /api/auth/register     | New user       | Public  |

### Animals
| Method | URL                    | Description    | Access  |
|--------|------------------------|----------------|---------|
| GET    | /api/animals           | Get all        | All     |
| POST   | /api/animals           | Add new        | NGO+    |
| PUT    | /api/animals/{id}      | Update         | NGO+    |
| DELETE | /api/animals/{id}      | Delete         | NGO+    |

### Rescues
| Method | URL                    | Description    | Access  |
|--------|------------------------|----------------|---------|
| GET    | /api/rescues           | Get all        | All     |
| POST   | /api/rescues           | Create         | All     |
| PUT    | /api/rescues/{id}      | Update         | NGO+    |
| DELETE | /api/rescues/{id}      | Delete         | NGO+    |

### Operator (Admin Only)
| Method | URL                    | Description    | Access   |
|--------|------------------------|----------------|----------|
| GET    | /api/operator/stats    | System stats   | Operator |
| GET    | /api/operator/users    | All users      | Operator |
| GET    | /api/operator/audit    | Audit logs     | Operator |

---

## 🎯 Features

- 🔐 **Role-Based Login** — 3 separate portals (User / NGO / Operator)
- 🐾 **Animal Management** — Full CRUD with species, breed, status tracking
- 🚑 **Rescue Operations** — Real-time rescue mission tracking
- 💊 **Medical Records** — Vet records, treatment history
- ❤️ **Adoptions** — Application workflow (Pending → Approved → Completed)
- 🙋 **Volunteers** — Team management with availability tracking
- 🚨 **SOS Alert** — Emergency rescue dispatch
- 📊 **Analytics** — Operator-only reports and system stats
- 👥 **User Management** — Operator can manage users and NGOs
- 📍 **Report Animal** — Public users can report stray animals

---

## ⚠️ Works Without Backend!

Open `frontend/login.html` directly in a browser — all features work with built-in sample data. To connect to a real database, start the Spring Boot backend first.
