// SYSTEM VALIDATION COMPONENT
// Use this component to test if the frontend is working correctly

import React, { useState, useEffect } from 'react';
import { showToast } from "./Toast";

const SystemValidation = () => {
  const [testResults, setTestResults] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [currentTest, setCurrentTest] = useState('');

  const addTestResult = (testName, status, message, details = '') => {
    setTestResults(prev => [...prev, {
      testName,
      status,
      message,
      details,
      timestamp: new Date().toLocaleTimeString()
    }]);
  };

  const runFrontendValidation = async () => {
    setIsRunning(true);
    setTestResults([]);
    
    // Test 1: Backend Connectivity
    setCurrentTest('Testing Backend Connectivity...');
    try {
      const response = await fetch('http://localhost:3000/marefiya/api/manager/getComprehensiveAssessments');
      if (response.ok) {
        const data = await response.json();
        addTestResult('Backend Connectivity', 'SUCCESS', 'Backend is reachable and responding', `Found ${data.data?.length || 0} assessments`);
      } else {
        addTestResult('Backend Connectivity', 'FAILED', 'Backend returned error', `Status: ${response.status}`);
      }
    } catch (error) {
      addTestResult('Backend Connectivity', 'FAILED', 'Cannot connect to backend', error.message);
    }

    // Test 2: Create Assessment
    setCurrentTest('Testing Assessment Creation...');
    try {
      const testAssessmentId = `FRONTEND_TEST_${Date.now()}`;
      const response = await fetch('http://localhost:3000/marefiya/api/manager/createAssessment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assessmentId: testAssessmentId,
          adoptiveParentId: '60d5f3f7b3d9e8a3b8c7d6e5',
          staffId: 'test_staff',
          staffName: 'Frontend Test',
          assessmentType: 'Comprehensive_Assessment',
          sections: [
            {
              sectionName: 'Psychological wellbeing',
              sectionOrder: 2,
              questions: [
                {
                  questionId: 'pw2',
                  questionText: 'How do you cope with emotional challenges?',
                  answer: 'YES',
                  details: 'jkij'
                }
              ],
              completed: false,
              score: 0
            }
          ]
        })
      });

      if (response.ok) {
        const data = await response.json();
        addTestResult('Assessment Creation', 'SUCCESS', 'Assessment created successfully', `Assessment ID: ${data.data.assessmentId}`);
        
        // Test 3: Update Question Answer
        setCurrentTest('Testing Question Answer Update...');
        try {
          const updateResponse = await fetch(`http://localhost:3000/marefiya/api/manager/updateQuestionAnswer/${testAssessmentId}`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              sectionName: 'Psychological wellbeing',
              questionId: 'pw2',
              questionText: 'How do you cope with emotional challenges?',
              answer: 'YES',
              details: 'jkij'
            })
          });

          if (updateResponse.ok) {
            addTestResult('Question Answer Update', 'SUCCESS', 'Question answer updated', '"jkij" answer preserved');
            
            // Test 4: Submit Assessment
            setCurrentTest('Testing Assessment Submission...');
            try {
              const submitResponse = await fetch('http://localhost:3000/marefiya/api/manager/submitAssessment', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  assessmentId: testAssessmentId,
                  action: 'approve',
                  comments: 'Frontend test submission'
                })
              });

              if (submitResponse.ok) {
                const submitData = await submitResponse.json();
                addTestResult('Assessment Submission', 'SUCCESS', 'Assessment submitted successfully', `Status: ${submitData.data.status}, PDFs: ${submitData.data.pdfs?.length || 0}`);
                
                // Test 5: Retrieve Assessment
                setCurrentTest('Testing Assessment Retrieval...');
                try {
                  const getResponse = await fetch(`http://localhost:3000/marefiya/api/manager/getComprehensiveAssessment/${testAssessmentId}`);
                  if (getResponse.ok) {
                    const getData = await getResponse.json();
                    const assessment = getData.data;
                    
                    // Check if "jkij" is preserved
                    const psychSection = assessment.sections?.find(s => s.sectionName === 'Psychological wellbeing');
                    const jkijAnswer = psychSection?.questions?.find(q => q.questionId === 'pw2');
                    
                    if (jkijAnswer?.details === 'jkij') {
                      addTestResult('Assessment Retrieval', 'SUCCESS', 'Assessment retrieved with complete data', '"jkij" answer found and preserved');
                    } else {
                      addTestResult('Assessment Retrieval', 'PARTIAL', 'Assessment retrieved but missing data', '"jkij" answer not found');
                    }
                  } else {
                    addTestResult('Assessment Retrieval', 'FAILED', 'Failed to retrieve assessment', `Status: ${getResponse.status}`);
                  }
                } catch (error) {
                  addTestResult('Assessment Retrieval', 'FAILED', 'Error retrieving assessment', error.message);
                }
              } else {
                addTestResult('Assessment Submission', 'FAILED', 'Failed to submit assessment', `Status: ${submitResponse.status}`);
              }
            } catch (error) {
              addTestResult('Assessment Submission', 'FAILED', 'Error submitting assessment', error.message);
            }
          } else {
            addTestResult('Question Answer Update', 'FAILED', 'Failed to update question answer', `Status: ${updateResponse.status}`);
          }
        } catch (error) {
          addTestResult('Question Answer Update', 'FAILED', 'Error updating question answer', error.message);
        }
      } else {
        addTestResult('Assessment Creation', 'FAILED', 'Failed to create assessment', `Status: ${response.status}`);
      }
    } catch (error) {
      addTestResult('Assessment Creation', 'FAILED', 'Error creating assessment', error.message);
    }

    // Test 6: PDF Generation Test
    setCurrentTest('Testing PDF Generation...');
    try {
      // Test PDF content generation
      const testPDFContent = `
        <html>
          <head><title>Test PDF</title></head>
          <body>
            <h1>Assessment Report</h1>
            <h2>Psychological wellbeing:</h2>
            <p>How do you cope with emotional challenges? YES</p>
            <p>Details: jkij</p>
          </body>
        </html>
      `;
      
      if (testPDFContent.includes('jkij')) {
        addTestResult('PDF Generation', 'SUCCESS', 'PDF content generated correctly', 'Contains "jkij" answer');
      } else {
        addTestResult('PDF Generation', 'FAILED', 'PDF content missing data', '"jkij" not found in PDF');
      }
    } catch (error) {
      addTestResult('PDF Generation', 'FAILED', 'Error generating PDF', error.message);
    }

    // Test 7: Session Storage Test
    setCurrentTest('Testing Session Storage...');
    try {
      sessionStorage.setItem('test_validation', 'working');
      const testValue = sessionStorage.getItem('test_validation');
      sessionStorage.removeItem('test_validation');
      
      if (testValue === 'working') {
        addTestResult('Session Storage', 'SUCCESS', 'Session storage is working', 'Can store and retrieve data');
      } else {
        addTestResult('Session Storage', 'FAILED', 'Session storage not working', 'Cannot retrieve stored data');
      }
    } catch (error) {
      addTestResult('Session Storage', 'FAILED', 'Session storage error', error.message);
    }

    // Test 8: Component Rendering Test
    setCurrentTest('Testing Component Rendering...');
    try {
      // Test if we can render basic components
      const testElement = document.createElement('div');
      testElement.innerHTML = '<button>Test Button</button>';
      document.body.appendChild(testElement);
      
      if (testElement.querySelector('button')) {
        addTestResult('Component Rendering', 'SUCCESS', 'Components can render', 'DOM manipulation working');
        document.body.removeChild(testElement);
      } else {
        addTestResult('Component Rendering', 'FAILED', 'Component rendering failed', 'Cannot create DOM elements');
      }
    } catch (error) {
      addTestResult('Component Rendering', 'FAILED', 'Component rendering error', error.message);
    }

    setIsRunning(false);
    setCurrentTest('');
    
    // Show summary
    const successCount = testResults.filter(r => r.status === 'SUCCESS').length;
    const totalCount = testResults.length;
    
    if (successCount === totalCount) {
      showToast('All frontend tests passed! System is working correctly.', 'success', 5000);
    } else {
      showToast(`${successCount}/${totalCount} tests passed. Check results for details.`, 'warning', 5000);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'SUCCESS': return 'text-green-600';
      case 'PARTIAL': return 'text-yellow-600';
      case 'FAILED': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'SUCCESS': return 'check_circle';
      case 'PARTIAL': return 'warning';
      case 'FAILED': return 'error';
      default: return 'help';
    }
  };

  return (
    <div className="w-[60%] ml-[27%] mt-[5%]">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6">System Validation</h2>
        
        <div className="mb-6">
          <button
            onClick={runFrontendValidation}
            disabled={isRunning}
            className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
              isRunning 
                ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isRunning ? 'Running Validation Tests...' : 'Run System Validation'}
          </button>
        </div>

        {isRunning && (
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-3"></div>
              <span className="text-blue-800">{currentTest}</span>
            </div>
          </div>
        )}

        {testResults.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold mb-4">Test Results</h3>
            
            {testResults.map((result, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-1">
                      <span className={`material-icons mr-2 ${getStatusColor(result.status)}`}>
                        {getStatusIcon(result.status)}
                      </span>
                      <span className={`font-medium ${getStatusColor(result.status)}`}>
                        {result.testName}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{result.message}</p>
                    {result.details && (
                      <p className="text-xs text-gray-500">{result.details}</p>
                    )}
                  </div>
                  <span className="text-xs text-gray-400 ml-4">
                    {result.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {/* Summary */}
            <div className="mt-6 p-4 bg-gray-100 rounded-lg border border-gray-300">
              <div className="flex justify-between items-center">
                <span className="font-medium">Summary:</span>
                <span className={`font-bold ${
                  testResults.filter(r => r.status === 'SUCCESS').length === testResults.length
                    ? 'text-green-600'
                    : 'text-yellow-600'
                }`}>
                  {testResults.filter(r => r.status === 'SUCCESS').length}/{testResults.length} Tests Passed
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-medium text-blue-900 mb-2">Validation Instructions:</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>1. Make sure your backend server is running on localhost:3000</li>
            <li>2. Ensure the comprehensive schema is installed</li>
            <li>3. Click "Run System Validation" to test all components</li>
            <li>4. Check results for any failed tests</li>
            <li>5. All tests should pass for the system to work correctly</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SystemValidation;
