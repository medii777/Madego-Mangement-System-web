import fetch from 'node-fetch';

async function testAllEndpoints() {
  const endpoints = [
    '/marefiya/api/systemAdmin/workingStaff',
    '/marefiya/api/systemAdmin/ongoingCases',
    '/marefiya/api/systemAdmin/adaptiveParents',
    '/marefiya/api/systemAdmin/getStaff',
    '/marefiya/api/systemAdmin/getChildProfile',
    '/marefiya/api/systemAdmin/getSocialWorker'
  ];

  console.log('🧪 Testing all endpoints...\n');

  for (const endpoint of endpoints) {
    try {
      console.log(`Testing: ${endpoint}`);
      const response = await fetch(`http://localhost:3000${endpoint}`);
      const result = await response.json();
      
      console.log(`✅ Status: ${response.status}`);
      console.log(`📄 Response:`, result);
      console.log('---');
    } catch (error) {
      console.log(`❌ Error: ${error.message}`);
      console.log('---');
    }
  }
}

testAllEndpoints();
