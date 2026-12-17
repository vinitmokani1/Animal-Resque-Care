# 🐾 PawSafe — Animal Rescue Care Application

A real-time Animal Rescue & Care management system with:
- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Java Spring Boot REST API
- **Database**: MySQL

---

## 📁 Project Structure

```
animal-rescue-app/
4├── frontend/
│   ├── index.html       ← Main UI
│   ├── style.css        ← Styles
│   └── app.js           ← Logic + API calls
├── backend/
│   ├── pom.xml          ← Maven dependencies
│   └── src/main/java/com/pawsafe/
│       ├── PawSafeApplication.java
│       ├── entity/      ← Animal, Rescue, MedicalRecord, Adoption, Volunteer
│       ├── repository/  ← JPA Repositories (CRUD)
│       ├── controller/  ← REST Controllers
│       └── resources/
│           └── application.properties
└── database/
    └── setup.sql        ← MySQL setup script
```

---

## ✅ PREREQUISITES — Install These First

| Tool | Version | Download |
|------|---------|----------|
| Java JDK | 17+ | https://adoptium.net |
| Maven | 3.8+ | https://maven.apache.org |
| MySQL | 8.0+ | https://mysql.com/downloads |
| VS Code / IntelliJ | Any | For editing |

---

## 🚀 HOW TO RUN — Step by Step

### STEP 1: Setup MySQL Database

1. Open **MySQL Workbench** or **MySQL Command Line**
2. Login: `mysql -u root -p`  (enter your password)
3. Run the SQL file:

```sql
source /path/to/animal-rescue-app/database/setup.sql
```

OR copy-paste the contents of `database/setup.sql` and run it.

This creates database `pawsafe_db` with all tables and sample data.

---

### STEP 2: Configure Database Password

Open `backend/src/main/resources/application.properties`

Change the password to match your MySQL:
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

---

### STEP 3: Run the Backend (Java Spring Boot)

Open **Terminal / Command Prompt**:

```bash
# Navigate to backend folder
cd animal-rescue-app/backend

# Build and run with Maven
mvn spring-boot:run
```

✅ Backend is running when you see:
```
Started PawSafeApplication on port 8080
```

🔗 API is available at: `http://localhost:8080/api`

---

### STEP 4: Open the Frontend

Simply open the frontend in your browser:

```
Double-click:  animal-rescue-app/frontend/index.html
```

OR use VS Code Live Server:
1. Install **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**
3. Opens at: `http://127.0.0.1:5500/index.html`

---

## 🌐 API Endpoints Reference

### Animals
| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/animals | Get all animals |
| GET | /api/animals/{id} | Get animal by ID |
| POST | /api/animals | Create new animal |
| PUT | /api/animals/{id} | Update animal |
| DELETE | /api/animals/{id} | Delete animal |
| GET | /api/animals/search?name=Max | Search by name |
| GET | /api/animals/status/Rescued | Filter by status |

### Rescues
| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/rescues | Get all rescues |
| POST | /api/rescues | Create rescue |
| PUT | /api/rescues/{id} | Update rescue |
| DELETE | /api/rescues/{id} | Delete rescue |

### Medical Records
| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/medical | Get all records |
| POST | /api/medical | Add medical record |
| PUT | /api/medical/{id} | Update record |
| DELETE | /api/medical/{id} | Delete record |

### Adoptions
| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/adoptions | Get all applications |
| POST | /api/adoptions | New application |
| PUT | /api/adoptions/{id} | Update application |
| DELETE | /api/adoptions/{id} | Delete application |

### Volunteers
| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/volunteers | Get all volunteers |
| POST | /api/volunteers | Add volunteer |
| PUT | /api/volunteers/{id} | Update volunteer |
| DELETE | /api/volunteers/{id} | Delete volunteer |

---

## 🔧 Test API with Postman or curl

```bash
# Get all animals
curl http://localhost:8080/api/animals

# Add new animal
curl -X POST http://localhost:8080/api/animals \
  -H "Content-Type: application/json" \
  -d '{"name":"Bruno","species":"Dog","breed":"Labrador","status":"Rescued","location":"Ahmedabad"}'

# Update animal
curl -X PUT http://localhost:8080/api/animals/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Bruno","status":"Available for Adoption"}'

# Delete animal
curl -X DELETE http://localhost:8080/api/animals/1
```

---

## 🎯 Features

- 🐾 **Animal Management** — Add, edit, delete animals with full details
- 🚑 **Rescue Operations** — Track live rescue missions with urgency levels
- 💊 **Medical Records** — Complete treatment history per animal
- ❤️ **Adoptions** — Application tracking from Pending → Approved → Completed
- 🙋 **Volunteers** — Manage rescue team members
- 🚨 **SOS Alert** — One-click emergency rescue dispatch
- 🔍 **Search & Filter** — Real-time search by name, species, status
- 📊 **Dashboard** — Live stats, activity feed, status charts

---

## ⚠️ Note: Works Without Backend Too!

The frontend uses **sample data** as fallback when the Java backend is not running.
You can open `index.html` directly in a browser and all features work with local data.

To connect to real database, start the Spring Boot backend first.

---

## 🛠️ Common Issues & Fixes

**Backend won't start:**
- Check Java version: `java -version` (needs 17+)
- Check MySQL is running: `mysql -u root -p`
- Verify password in `application.properties`

**Frontend not calling API:**
- Make sure backend is running on port 8080
- Check browser console for CORS errors
- Ensure `API = 'http://localhost:8080/api'` in `app.js`

**MySQL connection refused:**
- Start MySQL service: `net start mysql` (Windows) or `sudo service mysql start` (Linux/Mac)
