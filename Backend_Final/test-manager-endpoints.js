import fetch from 'node-fetch';

async function testManagerEndpoints() {
  try {
    console.log('Testing manager-specific endpoints...');
    
    // Test 1: getAssessmentsForReview (what manager should call)
    console.log('\n1. Testing getAssessmentsForReview...');
    try {
      const response1 = await fetch('http://localhost:3000/marefiya/api/socialWorker/getAssessmentsForReview', {
        method: 'GET'
      });
      
      console.log('Response status:', response1.status);
      if (response1.ok) {
        const data = await response1.json();
        console.log('✅ getAssessmentsForReview working:', data);
      } else {
        console.log('❌ getAssessmentsForReview failed:', response1.status);
        const errorText = await response1.text();
        console.log('Error details:', errorText);
      }
    } catch (error) {
      console.log('❌ getAssessmentsForReview error:', error.message);
    }
    
    // Test 2: getAssessmentsByAdoptiveParent (what manager is actually calling)
    console.log('\n2. Testing getAssessmentsByAdoptiveParent/AP8005...');
    try {
      const response2 = await fetch('http://localhost:3000/marefiya/api/socialWorker/getAssessmentsByAdoptiveParent/AP8005', {
        method: 'GET'
      });
      
      console.log('Response status:', response2.status);
      if (response2.ok) {
        const data = await response2.json();
        console.log('✅ getAssessmentsByAdoptiveParent working:', data);
        console.log('Number of assessments found:', data.data?.assessments?.length || 0);
      } else {
        console.log('❌ getAssessmentsByAdoptiveParent failed:', response2.status);
        const errorText = await response2.text();
        console.log('Error details:', errorText);
      }
    } catch (error) {
      console.log('❌ getAssessmentsByAdoptiveParent error:', error.message);
    }
    
    // Test 3: Check if backend server is running at all
    console.log('\n3. Testing basic server connection...');
    try {
      const response3 = await fetch('http://localhost:3000/', {
        method: 'GET'
      });
      
      console.log('Basic server response status:', response3.status);
    } catch (error) {
      console.log('❌ Server not running:', error.message);
    }
    
  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

testManagerEndpoints();
