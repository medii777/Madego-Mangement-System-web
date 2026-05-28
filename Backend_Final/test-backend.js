import fetch from 'node-fetch';

async function testBackend() {
  try {
    console.log('Testing backend endpoints...');
    
    // Test 1: Check if backend is running
    console.log('\n1. Testing backend connection...');
    const response1 = await fetch('http://localhost:3000/marefiya/api/socialWorker/test', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (response1.ok) {
      const data = await response1.json();
      console.log('✅ Backend is running:', data.message);
    } else {
      console.log('❌ Backend not responding:', response1.status);
      return;
    }
    
    // Test 2: Test assessment router
    console.log('\n2. Testing assessment router...');
    const response2 = await fetch('http://localhost:3000/marefiya/api/socialWorker/assessmentRouter/test', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (response2.ok) {
      const data = await response2.json();
      console.log('✅ Assessment router working:', data.message);
    } else {
      console.log('❌ Assessment router not responding:', response2.status);
    }
    
    // Test 3: Test getAssessmentsForReview
    console.log('\n3. Testing getAssessmentsForReview...');
    const response3 = await fetch('http://localhost:3000/marefiya/api/socialWorker/getAssessmentsForReview', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (response3.ok) {
      const data = await response3.json();
      console.log('✅ getAssessmentsForReview working:', data);
    } else {
      console.log('❌ getAssessmentsForReview failed:', response3.status);
      const errorText = await response3.text();
      console.log('Error details:', errorText);
    }
    
    // Test 4: Test getAssessmentsByAdoptiveParent
    console.log('\n4. Testing getAssessmentsByAdoptiveParent...');
    const response4 = await fetch('http://localhost:3000/marefiya/api/socialWorker/getAssessmentsByAdoptiveParent/AP8005', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (response4.ok) {
      const data = await response4.json();
      console.log('✅ getAssessmentsByAdoptiveParent working:', data);
    } else {
      console.log('❌ getAssessmentsByAdoptiveParent failed:', response4.status);
      const errorText = await response4.text();
      console.log('Error details:', errorText);
    }
    
  } catch (error) {
    console.error('❌ Backend test failed:', error.message);
  }
}

testBackend();
