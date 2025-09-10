const mysql = require('mysql2');
require('dotenv').config({ path: './config.env' });

// Test database connection
const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'harini7890',
  database: process.env.DB_NAME || 'healthcare_system',
  port: process.env.DB_PORT || 3306
});

console.log('🔌 Testing database connection...');
console.log('Database Config:', {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  database: process.env.DB_NAME || 'healthcare_system',
  port: process.env.DB_PORT || 3306
});

connection.connect((err) => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
    console.error('Error details:', err);
    process.exit(1);
  } else {
    console.log('✅ Database connected successfully!');
    console.log('🎉 Connection established to MySQL database');
    
    // Test a simple query
    connection.query('SELECT 1 as test', (err, results) => {
      if (err) {
        console.error('❌ Query test failed:', err.message);
      } else {
        console.log('✅ Query test successful:', results);
      }
      connection.end();
    });
  }
});
