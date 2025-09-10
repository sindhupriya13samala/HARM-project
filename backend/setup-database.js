const mysql = require('mysql2');
require('dotenv').config({ path: './config.env' });

// Create connection to MySQL server (without specific database)
const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'harini7890',
  port: process.env.DB_PORT || 3306
});

console.log('🔧 Setting up database...');

// SQL statements to execute one by one
const setupStatements = [
  'CREATE DATABASE IF NOT EXISTS healthcare_system',
  'USE healthcare_system',
  `CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'doctor', 'patient') NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS doctors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    specialization VARCHAR(100),
    experience_years INT,
    consultation_fee DECIMAL(10, 2),
    bio TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS patients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    date_of_birth DATE,
    gender ENUM('male', 'female', 'other'),
    address TEXT,
    emergency_contact VARCHAR(20),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status ENUM('scheduled', 'completed', 'cancelled', 'rescheduled') DEFAULT 'scheduled',
    reason TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS medical_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appointment_id INT,
    diagnosis TEXT,
    prescription TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE,
    FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE SET NULL
  )`
];

// Execute statements one by one
let currentIndex = 0;

function executeNextStatement() {
  if (currentIndex >= setupStatements.length) {
    console.log('✅ Database and tables created successfully!');
    insertSampleData();
    return;
  }

  const statement = setupStatements[currentIndex];
  console.log(`Executing: ${statement.substring(0, 50)}...`);
  
  connection.query(statement, (err, results) => {
    if (err) {
      console.error('❌ Database setup failed:', err.message);
      process.exit(1);
    } else {
      currentIndex++;
      executeNextStatement();
    }
  });
}

// Start executing statements
executeNextStatement();

function insertSampleData() {
  console.log('📝 Inserting sample data...');
  
  const sampleDataStatements = [
    `INSERT IGNORE INTO users (name, email, password, role, phone) VALUES
    ('Admin User', 'admin@healthcare.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', '1234567890'),
    ('Dr. John Smith', 'doctor@healthcare.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'doctor', '1234567891'),
    ('Patient One', 'patient@healthcare.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'patient', '1234567892')`,
    `INSERT IGNORE INTO doctors (user_id, specialization, experience_years, consultation_fee, bio) VALUES
    (2, 'Cardiology', 10, 500.00, 'Experienced cardiologist with 10 years of practice')`,
    `INSERT IGNORE INTO patients (user_id, date_of_birth, gender, address, emergency_contact) VALUES
    (3, '1990-01-01', 'male', '123 Main St, City', '9876543210')`
  ];

  let dataIndex = 0;

  function insertNextData() {
    if (dataIndex >= sampleDataStatements.length) {
      console.log('✅ Sample data inserted successfully!');
      console.log('🎉 Database setup complete!');
      console.log('\n📋 Sample Login Credentials:');
      console.log('👤 Patient: patient@healthcare.com / password');
      console.log('👨‍⚕️ Doctor: doctor@healthcare.com / password');
      console.log('👩‍💼 Admin: admin@healthcare.com / password');
      connection.end();
      return;
    }

    const statement = sampleDataStatements[dataIndex];
    console.log(`Inserting data: ${statement.substring(0, 50)}...`);
    
    connection.query(statement, (err, results) => {
      if (err) {
        console.error('❌ Sample data insertion failed:', err.message);
        connection.end();
      } else {
        dataIndex++;
        insertNextData();
      }
    });
  }

  insertNextData();
}
