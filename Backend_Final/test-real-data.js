import fetch from 'node-fetch';

async function testRealData() {
  const endpoints = [
    '/marefiya/api/systemAdmin/ongoingCases',
    '/marefiya/api/systemAdmin/adaptiveParents'
  ];

  console.log('🧪 Testing real database data...\n');

  for (const endpoint of endpoints) {
    try {
      console.log(`Testing: ${endpoint}`);
      const response = await fetch(`http://localhost:3000${endpoint}`);
      const result = await response.json();
      
      console.log(`✅ Status: ${response.status}`);
      console.log(`📄 Response:`, result);
      
      if (result.status === 'success' && result.data) {
        if (endpoint.includes('ongoingCases')) {
          console.log(`📋 Ongoing Cases Count: ${result.data.ongoingCases}`);
        } else if (endpoint.includes('adaptiveParents')) {
          console.log(`👨‍👩‍👧‍👦 Adoptive Parents Count: ${result.data.adaptiveParents}`);
        }
      }
      
      console.log('---');
    } catch (error) {
      console.log(`❌ Error: ${error.message}`);
      console.log('---');
    }
  }
}

testRealData();
