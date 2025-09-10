const http = require('http');

console.log('🧪 Testing Login API with Database...');

// Test login with sample credentials
const testLogin = (email, password, role) => {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      email: email,
      password: password
    });

    const options = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/login',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          resolve({ status: res.statusCode, data: response });
        } catch (e) {
          reject(new Error('Invalid JSON response'));
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    req.write(postData);
    req.end();
  });
};

// Test all sample users
async function runTests() {
  const testUsers = [
    { email: 'admin@healthcare.com', password: 'password', role: 'admin' },
    { email: 'doctor@healthcare.com', password: 'password', role: 'doctor' },
    { email: 'patient@healthcare.com', password: 'password', role: 'patient' }
  ];

  console.log('🔐 Testing login for all sample users...\n');

  for (const user of testUsers) {
    try {
      console.log(`Testing ${user.role}: ${user.email}`);
      const result = await testLogin(user.email, user.password, user.role);
      
      if (result.status === 200 && result.data.token) {
        console.log(`✅ ${user.role} login successful!`);
        console.log(`   Token: ${result.data.token.substring(0, 20)}...`);
        console.log(`   User: ${result.data.user.name} (${result.data.user.role})`);
      } else {
        console.log(`❌ ${user.role} login failed:`, result.data.message);
      }
    } catch (error) {
      console.log(`❌ ${user.role} login error:`, error.message);
    }
    console.log('');
  }

  console.log('🎉 Login testing complete!');
  console.log('\n📱 You can now test the login in your frontend at: http://localhost:5173');
}

runTests();
