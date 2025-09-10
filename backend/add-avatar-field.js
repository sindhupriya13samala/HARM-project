const mysql = require('mysql2');
require('dotenv').config({ path: './config.env' });

// Create connection to MySQL server
const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'harini7890',
  database: process.env.DB_NAME || 'healthcare_system',
  port: process.env.DB_PORT || 3306
});

console.log('🔧 Adding avatar field to users table...');

// Add avatar column to users table
const addAvatarField = `
ALTER TABLE users 
ADD COLUMN avatar VARCHAR(255) DEFAULT NULL 
AFTER phone;
`;

connection.query(addAvatarField, (err, results) => {
  if (err) {
    if (err.code === 'ER_DUP_FIELDNAME') {
      console.log('✅ Avatar field already exists in users table');
    } else {
      console.error('❌ Error adding avatar field:', err.message);
      process.exit(1);
    }
  } else {
    console.log('✅ Avatar field added successfully to users table');
  }
  
  connection.end();
});
