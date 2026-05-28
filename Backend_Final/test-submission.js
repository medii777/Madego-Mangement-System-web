import fetch from 'node-fetch';

async function testSubmission() {
  try {
    console.log('Testing social worker assessment submission...');
    
    // Create a test assessment payload
    const testPayload = {
      adoptiveParentId: "AP8005",
      staffId: "SW1275",
      staffName: "Test Social Worker",
      assessmentType: "Comprehensive_Assessment",
      assessmentData: {
        "Mental Health Information": {
          selectedOptions: { "yes-1": true, "no-2": false },
          details: { "1": "Test response" },
          completed: true
        },
        "Psychological wellbeing": {
          selectedOptions: { "yes-7": true },
          details: { "7": "Test wellbeing" },
          completed: true
        }
      },
      socialWorkerRecommendation: "Test recommendation",
      additionalNotes: "Test notes",
      action: "approve",
      status: "approved",
      submittedAt: new Date().toISOString(),
      caseInfo: {
        fatherName: "Test Father",
        motherName: "Test Mother",
        email: "test@example.com",
        phone: "1234567890"
      },
      completionProgress: {
        sectionsCompleted: 2,
        totalSections: 7,
        percentage: 28.57
      },
      pdfContent: "<html><body><h1>Test PDF</h1></body></html>"
    };
    
    console.log('\n1. Testing submitAssessment endpoint...');
    const response1 = await fetch('http://localhost:3000/marefiya/api/socialWorker/submitAssessment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testPayload)
    });
    
    console.log('Response status:', response1.status);
    
    if (response1.ok) {
      const data = await response1.json();
      console.log('✅ submitAssessment successful:', data);
    } else {
      console.log('❌ submitAssessment failed:', response1.status);
      const errorText = await response1.text();
      console.log('Error details:', errorText);
    }
    
    console.log('\n2. Testing Create_Assessment endpoint...');
    const response2 = await fetch('http://localhost:3000/marefiya/api/socialWorker/Create_Assessment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testPayload)
    });
    
    console.log('Response status:', response2.status);
    
    if (response2.ok) {
      const data = await response2.json();
      console.log('✅ Create_Assessment successful:', data);
    } else {
      console.log('❌ Create_Assessment failed:', response2.status);
      const errorText = await response2.text();
      console.log('Error details:', errorText);
    }
    
  } catch (error) {
    console.error('❌ Submission test failed:', error.message);
  }
}

testSubmission();
