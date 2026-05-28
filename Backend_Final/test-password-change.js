import fetch from 'node-fetch';

// Test data
const testData = {
  staffId: 'SA1234', // Replace with actual staffId from your database
  currentPassword: 'password123', // Replace with actual current password
  newPassword: 'newPassword456'
};

async function testPasswordChange() {
  try {
    console.log('Testing password change...');
    console.log('Request data:', testData);

    const response = await fetch('http://localhost:3000/marefiya/api/change-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });

    const result = await response.json();
    
    console.log('Response status:', response.status);
    console.log('Response body:', result);

    if (response.ok) {
      console.log('✅ Password change test PASSED');
    } else {
      console.log('❌ Password change test FAILED');
    }
  } catch (error) {
    console.error('❌ Test error:', error.message);
  }
}

// Run the test
testPasswordChange();
