(async () => {
  try {
    const response = await fetch('http://localhost:3001/marefiya/api/orphanageManager/getChildProfile');
    const result = await response.json();
    console.log('=== FINAL VERIFICATION TEST ===');
    console.log('Status:', result.status);
    console.log('Message:', result.message);
    console.log('Data:', JSON.stringify(result.data, null, 2));

    if (result.status === 'success' && result.data && result.data.childProfile) {
      console.log('✅ Child profiles found:', result.data.childProfile.length);
      result.data.childProfile.forEach((child, index) => {
        console.log(`  ${index + 1}. Child ID: ${child.childId}, Name: ${child.fullName}`);
      });
    } else {
      console.log('❌ No child profiles found');
    }
  } catch (error) {
    console.error('Error:', error);
  }
})();
