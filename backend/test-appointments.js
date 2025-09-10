const http = require('http');

console.log('🧪 Testing Appointments API...');

// Test appointments endpoint
const testAppointmentsAPI = () => {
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
          console.log('✅ Login successful, testing appointments API...');
          testGetAppointments(loginResponse.token);
          testGetDoctors();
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

const testGetAppointments = (token) => {
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/appointments/patient',
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  };

  const req = http.request(options, (res) => {
    console.log(`📡 Patient Appointments API Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      try {
        const response = JSON.parse(data);
        if (res.statusCode === 200) {
          console.log('✅ Patient appointments retrieved successfully:', response.length, 'appointments');
        } else {
          console.log('❌ Patient appointments failed:', response.message);
        }
      } catch (error) {
        console.log('❌ Patient appointments response parsing failed:', error.message);
        console.log('Raw response:', data);
      }
    });
  });

  req.on('error', (err) => {
    console.error('❌ Patient appointments request failed:', err.message);
  });

  req.end();
};

const testGetDoctors = () => {
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/doctors',
    method: 'GET'
  };

  const req = http.request(options, (res) => {
    console.log(`📡 Doctors API Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      try {
        const response = JSON.parse(data);
        if (res.statusCode === 200) {
          console.log('✅ Doctors retrieved successfully:', response.length, 'doctors');
          if (response.length > 0) {
            console.log('Sample doctor:', response[0].name, '-', response[0].specialization);
          }
        } else {
          console.log('❌ Doctors failed:', response.message);
        }
      } catch (error) {
        console.log('❌ Doctors response parsing failed:', error.message);
        console.log('Raw response:', data);
      }
    });
  });

  req.on('error', (err) => {
    console.error('❌ Doctors request failed:', err.message);
  });

  req.end();
};

// Start the test
testAppointmentsAPI();
