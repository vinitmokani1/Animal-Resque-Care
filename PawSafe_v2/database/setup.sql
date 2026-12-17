-- ===================================================
-- PAWSAFE v2 — Database Setup Script
-- MySQL 8.0+  |  Database: pawsafe_db
-- ===================================================

-- Step 1: Create database
CREATE DATABASE IF NOT EXISTS pawsafe_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE pawsafe_db;

-- ===================================================
-- USERS TABLE (for role-based login)
-- ===================================================
CREATE TABLE IF NOT EXISTS users (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    email       VARCHAR(150) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,        -- bcrypt hash
    role        ENUM('user','ngo','operator') DEFAULT 'user',
    phone       VARCHAR(20),
    status      ENUM('Active','Inactive','Suspended') DEFAULT 'Active',
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login  TIMESTAMP NULL
);

-- ===================================================
-- NGO / TEAMS TABLE
-- ===================================================
CREATE TABLE IF NOT EXISTS ngos (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    org_name    VARCHAR(200) NOT NULL,
    email       VARCHAR(150) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    phone       VARCHAR(20),
    address     VARCHAR(300),
    status      ENUM('Active','Pending','Inactive') DEFAULT 'Pending',
    registered  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===================================================
-- ANIMALS TABLE
-- ===================================================
CREATE TABLE IF NOT EXISTS animals (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    name         VARCHAR(100) NOT NULL,
    species      VARCHAR(50),
    breed        VARCHAR(100),
    age          VARCHAR(50),
    gender       VARCHAR(20),
    status       ENUM('Rescued','Under Treatment','Available for Adoption','Adopted') DEFAULT 'Rescued',
    location     VARCHAR(200),
    description  TEXT,
    rescue_date  DATE,
    weight       DOUBLE,
    reported_by  BIGINT,                      -- FK to users
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (reported_by) REFERENCES users(id) ON DELETE SET NULL
);

-- ===================================================
-- RESCUES TABLE
-- ===================================================
CREATE TABLE IF NOT EXISTS rescues (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    location     VARCHAR(200) NOT NULL,
    animal_type  VARCHAR(50),
    urgency      ENUM('High','Medium','Low') DEFAULT 'Medium',
    volunteer    VARCHAR(100),
    status       ENUM('Dispatched','In Progress','Completed','Cancelled') DEFAULT 'Dispatched',
    notes        TEXT,
    date         DATE,
    reported_by  BIGINT,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reported_by) REFERENCES users(id) ON DELETE SET NULL
);

-- ===================================================
-- MEDICAL RECORDS TABLE
-- ===================================================
CREATE TABLE IF NOT EXISTS medical_records (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    animal      VARCHAR(100) NOT NULL,
    animal_id   BIGINT,                        -- FK to animals
    species     VARCHAR(50),
    `condition` VARCHAR(200),
    treatment   VARCHAR(200),
    vet         VARCHAR(100),
    date        DATE,
    status      ENUM('Active','Recovered','Critical') DEFAULT 'Active',
    notes       TEXT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (animal_id) REFERENCES animals(id) ON DELETE SET NULL
);

-- ===================================================
-- ADOPTIONS TABLE
-- ===================================================
CREATE TABLE IF NOT EXISTS adoptions (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    applicant   VARCHAR(100) NOT NULL,
    user_id     BIGINT,                        -- FK to users
    animal      VARCHAR(100) NOT NULL,
    animal_id   BIGINT,                        -- FK to animals
    contact     VARCHAR(100),
    status      ENUM('Pending','Approved','Rejected','Completed') DEFAULT 'Pending',
    address     VARCHAR(200),
    notes       TEXT,
    applied_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE SET NULL,
    FOREIGN KEY (animal_id) REFERENCES animals(id) ON DELETE SET NULL
);

-- ===================================================
-- VOLUNTEERS TABLE
-- ===================================================
CREATE TABLE IF NOT EXISTS volunteers (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    name         VARCHAR(100) NOT NULL,
    role         VARCHAR(100),
    phone        VARCHAR(20),
    email        VARCHAR(100) UNIQUE,
    availability ENUM('Full Time','Weekends','On Call') DEFAULT 'On Call',
    status       ENUM('Active','Inactive') DEFAULT 'Active',
    ngo_id       BIGINT,                       -- FK to ngos
    joined_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE SET NULL
);

-- ===================================================
-- AUDIT LOG TABLE (Operator visibility)
-- ===================================================
CREATE TABLE IF NOT EXISTS audit_log (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id     BIGINT,
    action      VARCHAR(100),
    entity      VARCHAR(50),
    entity_id   BIGINT,
    details     TEXT,
    ip_address  VARCHAR(45),
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- ===================================================
-- SAMPLE DATA
-- ===================================================

-- Users
INSERT INTO users (name, email, password, role, phone, status) VALUES
('Demo User',     'user@pawsafe.com',     '$2b$10$example_hash_user',    'user',     '+91 99999 00001', 'Active'),
('Raj Mehta',     'raj@pawsafe.com',       '$2b$10$example_hash_ngo1',   'ngo',      '+91 98765 11111', 'Active'),
('Admin Ops',     'admin@pawsafe.com',     '$2b$10$example_hash_admin',  'operator', '+91 11111 00000', 'Active');

-- NGOs
INSERT INTO ngos (org_name, email, password, phone, status) VALUES
('PawSafe NGO Mumbai',    'team@pawsafe-ngo.org',   '$2b$10$example_hash_ngo', '+91 98765 00001', 'Active'),
('Ahmedabad Animal Care', 'info@aacngo.org',         '$2b$10$example_hash_ngo', '+91 79000 00001', 'Active');

-- Animals
INSERT INTO animals (name, species, breed, age, gender, status, location, description, rescue_date, weight) VALUES
('Max',    'Dog',  'Golden Retriever', '3 years',  'Male',    'Rescued',              'MG Road, Ahmedabad',  'Found injured near highway',   '2024-01-15', 28.0),
('Luna',   'Cat',  'Persian',          '1 year',   'Female',  'Under Treatment',      'Satellite Area',       'Dehydrated, needs care',       '2024-01-18',  4.2),
('Oreo',   'Dog',  'Dalmatian',        '2 years',  'Male',    'Available for Adoption','CG Road',             'Friendly, good with kids',     '2024-01-10', 20.0),
('Tweety', 'Bird', 'Parrot',           'Unknown',  'Unknown', 'Rescued',              'Navrangpura',          'Injured wing',                 '2024-01-20',  0.3),
('Bella',  'Cat',  'Siamese',          '4 years',  'Female',  'Adopted',              'Bopal',                'Sweet and calm',               '2024-01-05',  3.8);

-- Rescues
INSERT INTO rescues (location, animal_type, urgency, volunteer, status, notes, date) VALUES
('Ashram Road, Ahmedabad', 'Dog',  'High',   'Raj Mehta',  'In Progress', 'Large dog trapped under debris',  '2024-01-21'),
('Vastrapur Lake',          'Bird', 'Medium', 'Priya Shah', 'Dispatched',  'Injured bird near lake',          '2024-01-21'),
('SG Highway',              'Cat',  'Low',    'Amit Patel', 'Completed',   'Cat rescued from drain',          '2024-01-20');

-- Medical Records
INSERT INTO medical_records (animal, species, `condition`, treatment, vet, date, status, notes) VALUES
('Max',   'Dog', 'Leg fracture', 'Cast + Rest', 'Dr. Sharma', '2024-01-15', 'Active',    'Follow-up in 2 weeks'),
('Luna',  'Cat', 'Dehydration',  'IV Fluids',   'Dr. Patel',  '2024-01-18', 'Active',    'Monitor daily'),
('Bella', 'Cat', 'Parasites',    'Deworming',   'Dr. Shah',   '2024-01-05', 'Recovered', 'Fully recovered');

-- Adoptions
INSERT INTO adoptions (applicant, animal, contact, status, address, notes) VALUES
('Rahul Gupta', 'Oreo',  '+91 98765 43210', 'Pending',   'Satellite, Ahmedabad',  'Has yard, family with kids'),
('Sneha Joshi', 'Bella', '+91 87654 32109', 'Completed', 'Bodakdev, Ahmedabad',   'Experienced cat owner');

-- Volunteers
INSERT INTO volunteers (name, role, phone, email, availability, status) VALUES
('Raj Mehta',  'Rescue Team',         '+91 98765 11111', 'raj@pawsafe.com',   'Full Time', 'Active'),
('Priya Shah', 'Veterinary Assistant','+91 87654 22222', 'priya@pawsafe.com', 'Weekends',  'Active'),
('Amit Patel', 'Foster Caretaker',    '+91 76543 33333', 'amit@pawsafe.com',  'On Call',   'Active');

-- Done!
SELECT 'PawSafe v2 database setup complete!' AS message;
