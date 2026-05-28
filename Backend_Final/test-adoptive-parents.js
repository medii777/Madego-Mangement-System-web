import fetch from 'node-fetch';

async function testAdoptiveParents() {
  try {
    console.log('🧪 Testing adoptive parents endpoint...\n');
    
    const response = await fetch('http://localhost:3000/marefiya/api/systemAdmin/adaptiveParents');
    const result = await response.json();
    
    console.log(`✅ Status: ${response.status}`);
    console.log(`📄 Response:`, result);
    
    if (result.status === 'success' && result.data) {
      console.log(`\n👨‍👩‍👧‍👦 Adoptive Parents Count: ${result.data.adaptiveParents}`);
    }
    
  } catch (error) {
    console.log(`❌ Error: ${error.message}`);
  }
}

testAdoptiveParents();
