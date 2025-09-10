const http = require('http');

console.log('🧪 Testing Backend Server...');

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
    console.log('✅ Server Response:', data);
    if (res.statusCode === 200) {
      console.log('🎉 Backend server is running!');
    } else {
      console.log('❌ Backend server returned error status');
    }
  });
});

req.on('error', (err) => {
  console.error('❌ Server test failed:', err.message);
  console.log('💡 Make sure the backend server is running with: node src/app.js');
});

req.end();
