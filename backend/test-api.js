const http = require('http');

console.log('🧪 Testing Backend API...');

// Test the main endpoint
const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(`📡 Status: ${res.statusCode}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('✅ API Response:', data);
    console.log('🎉 Backend server is running successfully!');
  });
});

req.on('error', (err) => {
  console.error('❌ API Test failed:', err.message);
  console.log('💡 Make sure the backend server is running with: npm run dev');
});

req.end();
