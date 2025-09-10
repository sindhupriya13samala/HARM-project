const http = require('http');

console.log('🧪 Testing Profile API...');

// Test profile endpoint with authentication
const testProfileAPI = () => {
  // First, let's login to get a token
  const loginData = JSON.stringify({
    email: 'patient@healthcare.com',
    password: 'password'
  });

  const loginOptions = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(loginData)
    }
  };

  const loginReq = http.request(loginOptions, (res) => {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      try {
        const loginResponse = JSON.parse(data);
        if (loginResponse.token) {
          console.log('✅ Login successful, testing profile API...');
          testProfileUpdate(loginResponse.token);
        } else {
          console.log('❌ Login failed:', loginResponse.message);
        }
      } catch (error) {
        console.log('❌ Login response parsing failed:', error.message);
      }
    });
  });

  loginReq.on('error', (err) => {
    console.error('❌ Login request failed:', err.message);
  });

  loginReq.write(loginData);
  loginReq.end();
};

const testProfileUpdate = (token) => {
  const profileData = JSON.stringify({
    name: 'Test User Updated',
    email: 'patient@healthcare.com',
    phone: '+1 (555) 999-8888',
    bio: 'Updated bio for testing'
  });

  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/profile',
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      'Content-Length': Buffer.byteLength(profileData)
    }
  };

  const req = http.request(options, (res) => {
    console.log(`📡 Profile API Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      try {
        const response = JSON.parse(data);
        if (res.statusCode === 200) {
          console.log('✅ Profile update successful:', response.message);
        } else {
          console.log('❌ Profile update failed:', response.message);
        }
      } catch (error) {
        console.log('❌ Profile response parsing failed:', error.message);
        console.log('Raw response:', data);
      }
    });
  });

  req.on('error', (err) => {
    console.error('❌ Profile request failed:', err.message);
  });

  req.write(profileData);
  req.end();
};

// Start the test
testProfileAPI();
