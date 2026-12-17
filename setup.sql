-- ===== PawSafe Database Setup =====
-- Run this in MySQL Workbench or MySQL CLI

-- Step 1: Create database
CREATE DATABASE IF NOT EXISTS pawsafe_db;
USE pawsafe_db;

-- Step 2: Tables definition
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL, -- 'DEVELOPER', 'NGO', 'CUSTOMER'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS animals (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    species VARCHAR(50),
    breed VARCHAR(100),
    age VARCHAR(50),
    gender VARCHAR(20),
    status VARCHAR(50),
    location VARCHAR(200),
    description TEXT,
    rescue_date DATE,
    weight DOUBLE
);

CREATE TABLE IF NOT EXISTS rescues (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    location VARCHAR(200) NOT NULL,
    animal_type VARCHAR(50),
    urgency VARCHAR(20),
    volunteer VARCHAR(100),
    status VARCHAR(50),
    notes TEXT,
    date DATE
);

CREATE TABLE IF NOT EXISTS medical_records (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    animal VARCHAR(100) NOT NULL,
    species VARCHAR(50),
    `condition` VARCHAR(200),
    treatment VARCHAR(200),
    vet VARCHAR(100),
    date DATE,
    status VARCHAR(50),
    notes TEXT
);

CREATE TABLE IF NOT EXISTS adoptions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    applicant VARCHAR(100) NOT NULL,
    animal VARCHAR(100) NOT NULL,
    contact VARCHAR(100),
    status VARCHAR(50),
    address VARCHAR(200),
    notes TEXT
);

CREATE TABLE IF NOT EXISTS volunteers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(100),
    availability VARCHAR(50),
    status VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS location_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    rescue_id BIGINT NOT NULL,
    latitude DOUBLE NOT NULL,
    longitude DOUBLE NOT NULL,
    accuracy DOUBLE,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (rescue_id) REFERENCES rescues(id) ON DELETE CASCADE
);

-- Step 3: Insert sample data
INSERT INTO users (name, email, password, role) VALUES
('Alex Johnson', 'user@pawsafe.com', 'password123', 'CUSTOMER'),
('Sarah Lin (NGO Lead)', 'ngo@pawsafe.com', 'password123', 'NGO'),
('David Chen (Platform Dev)', 'dev@pawsafe.com', 'password123', 'DEVELOPER');

INSERT INTO animals (name, species, breed, age, gender, status, location, description, rescue_date, weight) VALUES
('Max', 'Dog', 'Golden Retriever', '3 years', 'Male', 'Rescued', 'MG Road, Ahmedabad', 'Found injured near highway', '2024-01-15', 28.0),
('Luna', 'Cat', 'Persian', '1 year', 'Female', 'Under Treatment', 'Satellite Area', 'Dehydrated, needs care', '2024-01-18', 4.2),
('Oreo', 'Dog', 'Dalmatian', '2 years', 'Male', 'Available for Adoption', 'CG Road', 'Friendly, good with kids', '2024-01-10', 20.0),
('Bella', 'Cat', 'Siamese', '4 years', 'Female', 'Adopted', 'Bopal', 'Sweet and calm', '2024-01-05', 3.8);

INSERT INTO rescues (location, animal_type, urgency, volunteer, status, notes, date) VALUES
('Ashram Road, Ahmedabad', 'Dog', 'High', 'Raj Mehta', 'In Progress', 'Large dog trapped under debris', '2024-01-21'),
('Vastrapur Lake', 'Bird', 'Medium', 'Priya Shah', 'Dispatched', 'Injured bird near lake', '2024-01-21');

INSERT INTO medical_records (animal, species, `condition`, treatment, vet, date, status, notes) VALUES
('Max', 'Dog', 'Leg fracture', 'Cast + Rest', 'Dr. Sharma', '2024-01-15', 'Active', 'Follow-up in 2 weeks'),
('Luna', 'Cat', 'Dehydration', 'IV Fluids', 'Dr. Patel', '2024-01-18', 'Active', 'Monitor daily');

INSERT INTO adoptions (applicant, animal, contact, status, address, notes) VALUES
('Rahul Gupta', 'Oreo', '+91 98765 43210', 'Pending', 'Satellite, Ahmedabad', 'Has yard, family with kids');

INSERT INTO volunteers (name, role, phone, email, availability, status) VALUES
('Raj Mehta', 'Rescue Team', '+91 98765 11111', 'raj@pawsafe.com', 'Full Time', 'Active'),
('Priya Shah', 'Veterinary Assistant', '+91 87654 22222', 'priya@pawsafe.com', 'Weekends', 'Active'),
('Amit Patel', 'Foster Caretaker', '+91 76543 33333', 'amit@pawsafe.com', 'On Call', 'Active');

-- Done!
SELECT 'PawSafe database & multi-role users setup complete!' AS message;
