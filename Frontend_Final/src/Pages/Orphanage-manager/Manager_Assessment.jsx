import React, { useState, useEffect, useCallback } from 'react';
import { showToast } from "../../Component/Toast";

const Manager_Assessment = () => {
  const [selectedCase, setSelectedCase] = useState(null);
  const [cases, setCases] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [showAppointmentPopup, setShowAppointmentPopup] = useState(false);
  const [appointmentData, setAppointmentData] = useState({
    date: '',
    time: '',
    notes: ''
  });
  const [managerDecision, setManagerDecision] = useState('');
  const [managerComments, setManagerComments] = useState('');
  const [showDecisionModal, setShowDecisionModal] = useState(false);
  const [submittedAssessmentId, setSubmittedAssessmentId] = useState(null); // track which assessment was just submitted
  const [pdfCache, setPdfCache] = useState({});
  const [pdfViewerUrl, setPdfViewerUrl] = useState(null);
  const [pdfViewerTitle, setPdfViewerTitle] = useState('');
  const [showPdfViewer, setShowPdfViewer] = useState(false);

  // Fetch adoptive parent cases
  useEffect(() => {
    const fetchCases = async () => {
      console.log('DEBUG: Starting to fetch cases...');
      try {
        const possiblePorts = [3000, 3007, 3008, 3006];
        
        for (const port of possiblePorts) {
          try {
            console.log(`DEBUG: Trying cases on port ${port}...`);
            const response = await fetch(`http://localhost:${port}/marefiya/api/orphanageManager/getCase`, {
              signal: AbortSignal.timeout(3000)
            });
            
            console.log(`DEBUG: Cases port ${port} response status:`, response.status);
            
            if (response.ok) {
              const data = await response.json();
              console.log(`DEBUG: Cases port ${port} response data:`, data);
              console.log('DEBUG: Cases data type:', typeof data);
              console.log('DEBUG: Cases data keys:', Object.keys(data));
              console.log('DEBUG: Cases data.status:', data.status);
              console.log('DEBUG: Cases data.data:', data.data);
              
              // Handle the actual backend response structure for Case endpoint
              if (data.status === 'success' && data.data && data.data.Case) {
                console.log('DEBUG: Found Case array:', data.data.Case.length);
                const cases = data.data.Case;
                setCases(cases);
                if (cases.length > 0) {
                  console.log('DEBUG: Setting selected case:', cases[0]);
                  setSelectedCase(cases[0]);
                  showToast(`Loaded ${cases.length} cases successfully!`, 'success');
                } else {
                  console.log('DEBUG: No cases found');
                  showToast('No cases found', 'warning');
                }
                break;
              } else if (data.success && data.data) {
                console.log('DEBUG: Check if the response contains an array of assessments');
                if (Array.isArray(data.assessments)) {
                  console.log('DEBUG: Found assessments array:', data.assessments.length);
                  setAssessments(data.assessments);
                  showToast('Assessments loaded successfully!', 'success');
                  return; // Exit after successful fetch
                } else if (Array.isArray(data.data)) {
                  console.log('DEBUG: Found array in data.data, using as assessments');
                  setAssessments(data.data);
                  showToast('Assessments loaded successfully!', 'success');
                  return; // Exit after successful fetch
                } else if (data.assessment) {
                  console.log('DEBUG: Found single assessment, converting to array');
                  // If it's a single assessment, convert to array
                  setAssessments([data.assessment]);
                  showToast('Assessment loaded successfully!', 'success');
                  return;
                } else {
                  console.log('DEBUG: No valid case data structure found');
                  console.log('DEBUG: Full case response structure:', JSON.stringify(data, null, 2));
                }
                break;
              } else if (data.data && Array.isArray(data.data)) {
                console.log('DEBUG: Found array in data.data, using as cases');
                setCases(data.data);
                if (data.data.length > 0) {
                  console.log('DEBUG: Setting selected case:', data.data[0]);
                  setSelectedCase(data.data[0]);
                }
              } else if (Array.isArray(data)) {
                console.log('DEBUG: Found array in data, using as cases');
                setCases(data);
                if (data.length > 0) {
                  console.log('DEBUG: Setting selected case:', data[0]);
                  setSelectedCase(data[0]);
                }
              } else {
                console.log('DEBUG: No valid case data structure found');
                console.log('DEBUG: Full case response structure:', JSON.stringify(data, null, 2));
              }
              break;
            } else {
              console.log(`DEBUG: Cases port ${port} returned error:`, response.statusText);
            }
          } catch (error) {
            console.log(`DEBUG: Cases port ${port} failed:`, error.message);
            continue;
          }
        }
        
        // Cases are loaded successfully - no need for empty state check here
        console.log('DEBUG: Cases loaded successfully:', cases.length, 'cases found');
      } catch (error) {
        console.error('Error fetching cases:', error);
        setCases([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCases();
  }, []);

  // Fetch assessments for selected case — extracted as a reusable callback
  const fetchAssessments = useCallback(async (caseData) => {
    if (!caseData) return;
    try {
      console.log('DEBUG: Starting to fetch assessments...');

      if (caseData.adoptiveParentId) {
        const directResponse = await fetch(
          `http://localhost:3000/marefiya/api/socialWorker/getAssessmentsByAdoptiveParent/${caseData.adoptiveParentId}`,
          {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
            signal: AbortSignal.timeout(5000)
          }
        );

        if (directResponse.ok) {
          const result = await directResponse.json();
          if (result.status === 'success' && result.data?.assessments?.length > 0) {
            const allAssessments = result.data.assessments.map(realAssessment => ({
              _id: realAssessment._id,
              assessmentType: realAssessment.assessmentType || 'Comprehensive_Assessment',
              status: realAssessment.status || 'pending',
              staffName: realAssessment.staffName || 'Social Worker',
              staffId: realAssessment.staffId || '',
              adoptiveParentId: realAssessment.adoptiveParentId,
              submittedAt: realAssessment.submittedAt,
              assessmentDate: realAssessment.assessmentDate,
              socialWorkerRecommendation: realAssessment.socialWorkerRecommendation,
              additionalNotes: realAssessment.additionalNotes,
              action: realAssessment.action,
              pdfContent: realAssessment.pdfContent,
              assessmentData: realAssessment.assessmentData || {},
              caseInfo: realAssessment.caseInfo || {
                fatherName: caseData?.fosterFather || '',
                motherName: caseData?.fosterMother || '',
                email: caseData?.email || '',
                phone: caseData?.fatherPhoneNumber || caseData?.motherPhoneNumber || ''
              },
              completionProgress: realAssessment.completionProgress || {
                sectionsCompleted: 7,
                totalSections: 7,
                percentage: 100
              },
              // Show manager action required only if no decision yet
              manager_action_required: !realAssessment.managerDecision || realAssessment.managerDecision === 'pending',
              // Carry manager decision fields for display
              managerDecision: realAssessment.managerDecision || '',
              managerComments: realAssessment.managerComments || '',
              appointment: realAssessment.appointment || null,
            }));

            setAssessments(allAssessments);
            // Pick the first assessment but do NOT pre-fill the decision fields —
            // they should only populate when the user clicks a specific assessment card.
            // Reset decision fields when switching cases.
            const first = allAssessments[0];
            if (first) {
              setSelectedAssessment(first);
              // Only restore saved decision if this assessment already has one
              setManagerDecision(first.managerDecision || '');
              setManagerComments(first.managerComments || '');
            }
            return;
          }
        }
      }

      setAssessments([]);
    } catch (error) {
      console.error('DEBUG: Error in fetchAssessments:', error);
    }
  }, []);

  // Fetch assessments whenever the selected case changes
  useEffect(() => {
    if (selectedCase) {
      fetchAssessments(selectedCase);
    }
  }, [selectedCase, fetchAssessments]);

  // Function to handle Accept assessment
  // Function to generate PDF of assessment
  const generatePDF = () => {
    if (!selectedAssessment) {
      showToast("Please select an assessment to generate PDF", "error");
      return;
    }

    const printContent = `
      <html>
        <head>
          <title>Assessment Report - ${selectedAssessment.adoptiveParentId}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px; }
            .section { margin-bottom: 25px; padding: 15px; border: 1px solid #ddd; }
            .subsection { margin-bottom: 15px; }
            .question { font-weight: bold; margin-bottom: 5px; color: #333; }
            .answer { margin-left: 20px; margin-bottom: 10px; padding: 5px; background: #f9f9f9; }
            .yes-answer { color: #28a745; font-weight: bold; }
            .no-answer { color: #dc3545; font-weight: bold; }
            .detail-answer { color: #007bff; font-style: italic; }
            .status { padding: 10px; border-radius: 5px; text-align: center; margin: 20px 0; }
            .approved { background-color: #d4edda; color: #155724; }
            .denied { background-color: #f8d7da; color: #721c24; }
            .pending { background-color: #fff3cd; color: #856404; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Assessment Report</h1>
            <h2>Case ID: ${selectedAssessment.adoptiveParentId}</h2>
            <h3>Social Worker: ${selectedAssessment.staffName}</h3>
            <h3>Date: ${new Date(selectedAssessment.submittedAt).toLocaleDateString()}</h3>
          </div>
          
          <div class="status ${selectedAssessment.status}">
            <h3>Current Status: ${selectedAssessment.status?.toUpperCase() || 'PENDING'}</h3>
          </div>
          
          <div class="section">
            <h2>Complete Assessment Details</h2>
            
            <!-- 1. Mental Health Information -->
            <div class="section">
              <h3>1. Mental Health Information</h3>
              ${Object.entries(selectedAssessment.assessmentData?.['Mental Health Information']?.selectedOptions || {}).map(([key, value]) => `
                <div class="subsection">
                  <div class="question">Question ${key}:</div>
                  <div class="answer ${value ? 'yes-answer' : 'no-answer'}">${value ? 'YES' : 'NO'}</div>
                  ${selectedAssessment.assessmentData?.['Mental Health Information']?.details?.[key] ? `
                    <div class="detail-answer">Details: ${selectedAssessment.assessmentData['Mental Health Information'].details[key]}</div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
            
            <!-- 2. Psychological Wellbeing -->
            <div class="section">
              <h3>2. Psychological Wellbeing</h3>
              ${Object.entries(selectedAssessment.assessmentData?.['Psychological wellbeing']?.selectedOptions || {}).map(([key, value]) => `
                <div class="subsection">
                  <div class="question">Question ${key}:</div>
                  <div class="answer ${value ? 'yes-answer' : 'no-answer'}">${value ? 'YES' : 'NO'}</div>
                  ${selectedAssessment.assessmentData?.['Psychological wellbeing']?.details?.[key] ? `
                    <div class="detail-answer">Details: ${selectedAssessment.assessmentData['Psychological wellbeing'].details[key]}</div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
            
            <!-- 3. Family Related Information -->
            <div class="section">
              <h3>3. Family Related Information</h3>
              ${Object.entries(selectedAssessment.assessmentData?.['Family Related Information']?.selectedOptions || {}).map(([key, value]) => `
                <div class="subsection">
                  <div class="question">Question ${key}:</div>
                  <div class="answer ${value ? 'yes-answer' : 'no-answer'}">${value ? 'YES' : 'NO'}</div>
                  ${selectedAssessment.assessmentData?.['Family Related Information']?.details?.[key] ? `
                    <div class="detail-answer">Details: ${selectedAssessment.assessmentData['Family Related Information'].details[key]}</div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
            
            <!-- 4. Employment Status -->
            <div class="section">
              <h3>4. Employment Status</h3>
              ${Object.entries(selectedAssessment.assessmentData?.['Employment Status']?.selectedOptions || {}).map(([key, value]) => `
                <div class="subsection">
                  <div class="question">Question ${key}:</div>
                  <div class="answer ${value ? 'yes-answer' : 'no-answer'}">${value ? 'YES' : 'NO'}</div>
                  ${selectedAssessment.assessmentData?.['Employment Status']?.details?.[key] ? `
                    <div class="detail-answer">Details: ${selectedAssessment.assessmentData['Employment Status'].details[key]}</div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
            
            <!-- 5. Financial Information -->
            <div class="section">
              <h3>5. Financial Information</h3>
              ${Object.entries(selectedAssessment.assessmentData?.['Financial Information']?.selectedOptions || {}).map(([key, value]) => `
                <div class="subsection">
                  <div class="question">Question ${key}:</div>
                  <div class="answer ${value ? 'yes-answer' : 'no-answer'}">${value ? 'YES' : 'NO'}</div>
                  ${selectedAssessment.assessmentData?.['Financial Information']?.details?.[key] ? `
                    <div class="detail-answer">Details: ${selectedAssessment.assessmentData['Financial Information'].details[key]}</div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
            
            <!-- 6. Legal Information -->
            <div class="section">
              <h3>6. Legal Information</h3>
              ${Object.entries(selectedAssessment.assessmentData?.['Legal Information']?.selectedOptions || {}).map(([key, value]) => `
                <div class="subsection">
                  <div class="question">Question ${key}:</div>
                  <div class="answer ${value ? 'yes-answer' : 'no-answer'}">${value ? 'YES' : 'NO'}</div>
                  ${selectedAssessment.assessmentData?.['Legal Information']?.details?.[key] ? `
                    <div class="detail-answer">Details: ${selectedAssessment.assessmentData['Legal Information'].details[key]}</div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
            
            <!-- 7. Medical Issues -->
            <div class="section">
              <h3>7. Medical Issues</h3>
              ${Object.entries(selectedAssessment.assessmentData?.['Medical Issues']?.selectedOptions || {}).map(([key, value]) => `
                <div class="subsection">
                  <div class="question">Question ${key}:</div>
                  <div class="answer ${value ? 'yes-answer' : 'no-answer'}">${value ? 'YES' : 'NO'}</div>
                  ${selectedAssessment.assessmentData?.['Medical Issues']?.details?.[key] ? `
                    <div class="detail-answer">Details: ${selectedAssessment.assessmentData['Medical Issues'].details[key]}</div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </div>
          
          <div class="section">
            <h2>Manager Decision</h2>
            <div class="question">Decision:</div>
            <div class="answer">${managerDecision?.toUpperCase() || 'PENDING'}</div>
            
            <div class="question">Comments:</div>
            <div class="answer">${managerComments || 'No comments provided'}</div>
          </div>
        </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
    showToast("PDF generated successfully", "success");
  };

  const handleAcceptAssessment = () => {
    if (!selectedAssessment) {
      showToast("Please select an assessment to accept", "error");
      return;
    }
    
    if (!managerDecision) {
      showToast("Please select a manager decision", "error");
      return;
    }
    
    // Show appointment popup for accepted assessments
    setShowAppointmentPopup(true);
  };

  // Function to handle Decline assessment
  const handleDeclineAssessment = async () => {
    if (!selectedAssessment) {
      showToast("Please select an assessment to decline", "error");
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/marefiya/api/manager/Decline_Assessment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assessmentId: String(selectedAssessment._id),
          managerId: localStorage.getItem('userId') || '',
          managerDecision: 'denied',
          managerComments: managerComments || 'Manager declined assessment',
          declinedAt: new Date().toISOString()
        })
      });

      if (response.ok) {
        showToast("Assessment declined and sent to IT department", "success");
        // Track which assessment was just submitted
        setSubmittedAssessmentId(selectedAssessment._id);
        // Refresh assessments list — fetchAssessments will re-select with saved data
        fetchAssessments(selectedCase);
      } else {
        let errMsg = 'Failed to decline assessment';
        try {
          const errBody = await response.json();
          errMsg = errBody.message || errBody.error || errMsg;
        } catch (_) {}
        console.error('Server error:', response.status, errMsg);
        showToast(`Error: ${errMsg}`, "error");
      }
    } catch (error) {
      console.error('Error declining assessment:', error);
      showToast(`Error: ${error.message}`, "error");
    }
  };

  // Function to handle appointment submission
  const handleAppointmentSubmit = async () => {
    if (!appointmentData.date || !appointmentData.time) {
      showToast("Please fill in all appointment fields", "error");
      return;
    }

    if (!selectedAssessment) {
      showToast("No assessment selected", "error");
      return;
    }

    try {
      // Safely build scheduledWith — selectedCase may not have fosterFather/fosterMother
      const scheduledWith = (selectedCase?.fosterFather && selectedCase?.fosterMother)
        ? `${selectedCase.fosterFather} & ${selectedCase.fosterMother}`
        : selectedCase?.fosterFather || selectedCase?.fosterMother || 'Unknown Parent';

      const response = await fetch('http://localhost:3000/marefiya/api/manager/Accept_Assessment_And_Schedule_Appointment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assessmentId: String(selectedAssessment._id),
          managerId: localStorage.getItem('userId') || '',
          managerDecision: managerDecision,
          managerComments: managerComments || '',
          acceptedAt: new Date().toISOString(),
          // Pass parent email/phone so backend can save them into caseInfo
          // enabling the mobile app Feedback lookup to find this assessment by email
          parentEmail: selectedAssessment.caseInfo?.email || selectedCase?.email || '',
          parentPhone: selectedAssessment.caseInfo?.phone || selectedCase?.fatherPhoneNumber || selectedCase?.motherPhoneNumber || '',
          appointment: {
            date: appointmentData.date,
            time: appointmentData.time,
            notes: appointmentData.notes || '',
            scheduledWith: scheduledWith
          }
        })
      });

      if (response.ok) {
        const result = await response.json();
        showToast("Assessment accepted and appointment scheduled", "success");
        setShowAppointmentPopup(false);
        setAppointmentData({ date: '', time: '', notes: '' });
        // Track which assessment was just submitted so we can show the success banner
        setSubmittedAssessmentId(selectedAssessment._id);
        // Refresh assessments list so the updated manager decision is visible immediately
        // Do NOT clear selectedAssessment — fetchAssessments will re-select it with saved data
        fetchAssessments(selectedCase);
      } else {
        // Parse the actual error from the server and show it
        let errMsg = 'Failed to accept assessment';
        try {
          const errBody = await response.json();
          errMsg = errBody.message || errBody.error || errMsg;
        } catch (_) {}
        console.error('Server error:', response.status, errMsg);
        showToast(`Error: ${errMsg}`, "error");
      }
    } catch (error) {
      console.error('Error accepting assessment:', error);
      showToast(`Error: ${error.message}`, "error");
    }
  };

  const getAssessmentPdfContent = (assessment) => {
    const pdfContent = assessment?.pdfContent || assessment?.pdfs?.[0]?.content || '';
    console.log('DEBUG: getAssessmentPdfContent called for assessment:', assessment?._id);
    console.log('DEBUG: PDF content length:', pdfContent?.length || 0);
    console.log('DEBUG: PDF content preview:', pdfContent?.substring(0, 100) || 'No content');
    return pdfContent;
  };

  const parsePdfContentToResource = (pdfContent) => {
    if (!pdfContent) return null;

    const trimmed = pdfContent.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith('data:')) {
      const mimeType = trimmed.split(':')[1].split(';')[0] || 'application/pdf';
      const extension = mimeType === 'application/pdf' ? 'pdf' : mimeType.includes('html') ? 'html' : 'txt';
      return { url: trimmed, extension, mimeType };
    }

    if (trimmed.startsWith('%PDF-')) {
      const bytes = new Uint8Array([...trimmed].map((char) => char.charCodeAt(0)));
      const blob = new Blob([bytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      return { url, extension: 'pdf', mimeType: 'application/pdf', revoke: () => URL.revokeObjectURL(url) };
    }

    const base64Only = trimmed.replace(/\s+/g, '');
    const isLikelyBase64 = /^[A-Za-z0-9+/=]+$/.test(base64Only) && base64Only.length > 100;
    if (isLikelyBase64) {
      return { url: `data:application/pdf;base64,${base64Only}`, extension: 'pdf', mimeType: 'application/pdf' };
    }

    const htmlBlob = new Blob([pdfContent], { type: 'text/html' });
    const htmlUrl = URL.createObjectURL(htmlBlob);
    return { url: htmlUrl, extension: 'html', mimeType: 'text/html', revoke: () => URL.revokeObjectURL(htmlUrl) };
  };

  const getCachedPdfResource = (assessment) => {
    if (!assessment || !assessment._id) return null;

    const pdfContent = getAssessmentPdfContent(assessment);
    if (!pdfContent) return null;

    if (pdfCache[assessment._id]) return pdfCache[assessment._id];

    const resource = parsePdfContentToResource(pdfContent);
    if (!resource) return null;

    setPdfCache((prev) => ({
      ...prev,
      [assessment._id]: resource,
    }));

    return resource;
  };

  const openPdfViewer = (assessment) => {
    console.log('DEBUG: openPdfViewer called for assessment:', assessment?._id);
    const pdfContent = getAssessmentPdfContent(assessment);
    if (!assessment || !pdfContent) {
      console.log('DEBUG: No PDF content available');
      showToast('No assessment PDF available.', 'info', 4000);
      return;
    }

    console.log('DEBUG: PDF content available, getting cached resource...');
    const resource = getCachedPdfResource(assessment);
    if (!resource || !resource.url) {
      console.log('DEBUG: No resource or URL available');
      showToast('No assessment PDF available.', 'info', 4000);
      return;
    }

    console.log('DEBUG: Resource available:', resource.mimeType, resource.extension);
    setPdfViewerTitle(`Assessment PDF Review - ${assessment.adoptiveParentId || assessment._id}`);

    // For HTML content, pass the raw HTML instead of blob URL
    if (resource.mimeType === 'text/html') {
      console.log('DEBUG: Setting PDF viewer URL as HTML content');
      setPdfViewerUrl(pdfContent);
    } else {
      console.log('DEBUG: Setting PDF viewer URL as blob URL');
      setPdfViewerUrl(resource.url);
    }

    console.log('DEBUG: Showing PDF viewer');
    setShowPdfViewer(true);
  };

  const handleDownloadRequest = (assessment) => {
    console.log('DEBUG: handleDownloadRequest called for assessment:', assessment?._id);
    const pdfContent = getAssessmentPdfContent(assessment);
    if (!assessment || !pdfContent) {
      console.log('DEBUG: No PDF content available for download');
      showToast('No assessment PDF available.', 'info', 4000);
      return;
    }

    console.log('DEBUG: PDF content available for download, getting cached resource...');
    const resource = getCachedPdfResource(assessment);
    if (!resource || !resource.url) {
      console.log('DEBUG: No resource or URL available for download');
      showToast('No assessment PDF available.', 'info', 4000);
      return;
    }

    console.log('DEBUG: Resource available for download:', resource.mimeType, resource.extension);

    // For HTML content, download as HTML file
    if (resource.mimeType === 'text/html') {
      console.log('DEBUG: Creating HTML blob for download');
      const blob = new Blob([pdfContent], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Assessment_${assessment.adoptiveParentId || assessment._id}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } else {
      // For other content types, use the existing logic
      console.log('DEBUG: Downloading non-HTML content');
      const link = document.createElement('a');
      link.href = resource.url;
      link.download = `Assessment_${assessment.adoptiveParentId || assessment._id}.${resource.extension}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    console.log('DEBUG: Download initiated successfully');
    showToast('PDF download started!', 'success', 3000);
  };

  useEffect(() => {
    return () => {
      Object.values(pdfCache).forEach((resource) => {
        if (resource?.revoke) {
          resource.revoke();
        }
      });
    };
  }, [pdfCache]);

  // Function to close appointment popup
  const closeAppointmentPopup = () => {
    setShowAppointmentPopup(false);
    setAppointmentData({ date: '', time: '', notes: '' });
  };

  
  if (loading) {
    return (
      <div className="w-[60%] ml-[27%] mt-[5%]">
        <div className="text-center py-8">
          <p>Loading cases...</p>
        </div>
      </div>
    );
  }

  if (cases.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center py-8">
          <p className="text-gray-500">No cases found in database. Please have social workers submit assessments first.</p>
          <p className="text-sm text-gray-400 mt-2">Real adoptive parent cases will appear here once they are created in the system.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[60%] ml-[27%] mt-[5%]">
      {/* Case Selection Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">Assessment Review</h2>
        
        {/* Case Selection */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Case/Adoptive Parent:
          </label>
          <select
            value={selectedCase?.caseId || ''}
            onChange={(e) => {
              const caseData = cases.find(c => c.caseId === e.target.value);
              setSelectedCase(caseData);
              // Reset decision fields and selected assessment when switching cases
              setSelectedAssessment(null);
              setManagerDecision('');
              setManagerComments('');
              setSubmittedAssessmentId(null);
            }}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select a case...</option>
            {cases.map((caseItem) => (
              <option key={caseItem.caseId} value={caseItem.caseId}>
                {caseItem.newCaseName || 'Case'} - {caseItem.caseId} (Staff: {caseItem.staffId})
              </option>
            ))}
          </select>
        </div>

        {/* Selected Case Information */}
        {selectedCase && (
          <div className="bg-gray-50 p-4 rounded-md">
            <h3 className="text-lg font-semibold mb-2">Current Case Information:</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="font-medium">Case ID:</span> {selectedCase.caseId || 'N/A'}
              </div>
              <div>
                <span className="font-medium">Case Name:</span> {selectedCase.newCaseName || 'N/A'}
              </div>
              <div>
                <span className="font-medium">Staff ID:</span> {selectedCase.staffId || 'N/A'}
              </div>
              <div>
                <span className="font-medium">Adoptive Parent ID:</span> {selectedCase.adoptiveParentId || 'N/A'}
              </div>
              <div>
                <span className="font-medium">Child ID:</span> {selectedCase.childId || 'N/A'}
              </div>
              <div>
                <span className="font-medium">Assigned Date:</span> {selectedCase.newAssignedDate || 'N/A'}
              </div>
              <div>
                <span className="font-medium">Assigned By:</span> {selectedCase.newAssignedBy || 'N/A'}
              </div>
            </div>
            
            {/* Complete Assessment Document */}
            {assessments.length > 0 && (
              <div className="mt-4">
                <h4 className="font-medium mb-2">Complete Assessment Document:</h4>
                <div className="space-y-4">
                  {assessments.map((assessment) => (
                    <div 
                      key={assessment._id} 
                      className={`border rounded-lg overflow-hidden transition-colors ${
                        selectedAssessment?._id === assessment._id 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => {
                        setSelectedAssessment(assessment);
                        // Restore saved decision so the fields stay populated
                        setManagerDecision(assessment.managerDecision || '');
                        setManagerComments(assessment.managerComments || '');
                      }}
                    >
                      {/* Assessment Header */}
                      <div className="bg-gray-100 p-4 border-b">
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="font-bold text-lg text-gray-900">
                              {assessment.assessmentType || 'Parent Assessment'}
                            </h5>
                            <div className="text-sm text-gray-600 mt-1">
                              <span className="font-medium">Social Worker:</span> {assessment.staffName || 'Unknown'}
                            </div>
                            <div className="text-sm text-gray-600">
                              <span className="font-medium">Submitted:</span> {new Date(assessment.completed_at || assessment.assessmentDate).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                              assessment.status === 'approved' ? 'bg-green-100 text-green-800' : 
                              assessment.status === 'denied' ? 'bg-red-100 text-red-800' : 
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              Social Worker: {assessment.status?.toUpperCase() || 'PENDING'}
                            </div>
                            {assessment.manager_action_required && (
                              <div className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded mt-2">
                                Manager Action Required
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Assessment Summary */}
                      <div className="p-4">
                        <div className="flex justify-between items-center mb-3">
                          <h6 className="font-medium text-gray-900">Assessment Summary</h6>
                          <div className="flex gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                openPdfViewer(assessment);
                              }}
                              className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded transition duration-200 shadow-md"
                            >
                              Assessment PDF Review
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDownloadRequest(assessment);
                              }}
                              className="bg-green-600 hover:bg-green-700 text-white text-sm px-3 py-1 rounded transition duration-200 shadow-md"
                            >
                              Download PDF
                            </button>
                          </div>
                        </div>
                        
                        {/* Instructions */}
                        <div className="bg-blue-50 p-2 rounded mb-3 text-xs text-blue-700">
                          Click on this assessment card to select it for manager decision
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-4">
                          <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Completion Progress</span>
                            <span>{assessment.completionProgress?.percentage || 0}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${assessment.completionProgress?.percentage || 0}%` }}
                            ></div>
                          </div>
                        </div>

                        {/* Detailed Assessment View */}
                        <div id={`detail-${assessment._id}`} className="hidden">
                          <div className="border-t pt-4 mt-4">
                            <h6 className="font-medium text-gray-900 mb-4">Complete Assessment Questions & Answers</h6>
                            
                            {/* Mental Health Information */}
                            <div className="mb-6 p-4 bg-blue-50 rounded-lg border">
                              <h4 className="font-semibold text-blue-900 mb-3 block">1. Mental Health Information</h4>
                              
                              <div className="space-y-2 text-sm">
                                {(() => {
                                  const questionMappings = {
                                    '1': 'Have you ever been diagnosed with a mental health condition?',
                                    '2': 'Do you have any current mental health conditions?',
                                    '3': 'Are you currently taking any medications for mental health?',
                                    '4': 'Have you ever been diagnosed with depression?',
                                    '5': 'Do you experience anxiety attacks?',
                                    '6': 'How do you handle stress?',
                                    '7': 'Do you have a support system?',
                                    '8': 'Have you ever received counseling or therapy?',
                                    '9': 'Do you have any sleep disorders?',
                                    '10': 'How is your overall mood?',
                                    '11': 'Do you have any suicidal thoughts?'
                                  };
                                  
                                  const selectedOptions = assessment.assessmentData?.['Mental Health Information']?.selectedOptions || {};
                                  const details = assessment.assessmentData?.['Mental Health Information']?.details || {};
                                  
                                  return Object.entries(selectedOptions)
                                    .filter(([key, value]) => value && key !== 'yes-0' && key !== 'no-0')
                                    .map(([key, value]) => {
                                      const questionNumber = key.replace('yes-', '').replace('no-', '');
                                      const question = questionMappings[questionNumber];
                                      if (!question) return null;
                                      
                                      return (
                                        <div key={key} className="flex justify-between py-2 border-b border-blue-100">
                                          <span className="font-medium text-gray-700">{question}</span>
                                          <span className={`font-semibold ${key.startsWith('yes-') ? 'text-green-600' : 'text-red-600'}`}>
                                            {key.startsWith('yes-') ? 'YES' : 'NO'}
                                          </span>
                                        </div>
                                      );
                                    })
                                    .filter(Boolean);
                                })()}
                              </div>
                            </div>

                            {/* Psychological Wellbeing */}
                            <div className="mb-6 p-4 bg-green-50 rounded-lg border">
                              <h4 className="font-semibold text-green-900 mb-3 block">2. Psychological Wellbeing</h4>
                              
                              <div className="space-y-2 text-sm">
                                {(() => {
                                  const questionMappings = {
                                    '2': 'How would you rate your overall psychological wellbeing?',
                                    '3': 'Do you feel satisfied with your life?',
                                    '4': 'Are you able to cope with daily stress?',
                                    '5': 'Do you have healthy relationships?',
                                    '6': 'Do you feel optimistic about the future?',
                                    '7': 'Are you able to express your emotions?',
                                    '8': 'Do you have good self-esteem?',
                                    '9': 'Are you able to relax?',
                                    '10': 'Do you feel in control of your life?',
                                    '11': 'Are you happy with your social connections?'
                                  };
                                  
                                  const selectedOptions = assessment.assessmentData?.['Psychological wellbeing']?.selectedOptions || {};
                                  const details = assessment.assessmentData?.['Psychological wellbeing']?.details || {};
                                  
                                  return Object.entries(selectedOptions)
                                    .filter(([key, value]) => value && key !== 'yes-0' && key !== 'no-0')
                                    .map(([key, value]) => {
                                      const questionNumber = key.replace('yes-', '').replace('no-', '');
                                      const question = questionMappings[questionNumber];
                                      if (!question) return null;
                                      
                                      return (
                                        <div key={key} className="flex justify-between py-2 border-b border-green-100">
                                          <span className="font-medium text-gray-700">{question}</span>
                                          <span className={`font-semibold ${key.startsWith('yes-') ? 'text-green-600' : 'text-red-600'}`}>
                                            {key.startsWith('yes-') ? 'YES' : 'NO'}
                                          </span>
                                        </div>
                                      );
                                    })
                                    .filter(Boolean);
                                })()}
                              </div>
                            </div>

                            {/* Family Related Information */}
                            <div className="mb-6 p-4 bg-purple-50 rounded-lg border">
                              <h4 className="font-semibold text-purple-900 mb-3 block">3. Family Related Information</h4>
                              
                              <div className="space-y-2 text-sm">
                                {(() => {
                                  const questionMappings = {
                                    '1': 'How would you describe your family relationships?',
                                    '2': 'Do you have conflicts with family members?',
                                    '3': 'How do you resolve family conflicts?',
                                    '4': 'Do you have a strong support system?',
                                    '5': 'Are you close to your extended family?',
                                    '6': 'Do you communicate well with family?',
                                    '7': 'How often do you spend time with family?',
                                    '8': 'Do you feel supported by your family?',
                                    '9': 'Are there any family secrets?',
                                    '10': 'How does your family handle stress?'
                                  };
                                  
                                  const selectedOptions = assessment.assessmentData?.['Family Related Information']?.selectedOptions || {};
                                  const details = assessment.assessmentData?.['Family Related Information']?.details || {};
                                  
                                  return Object.entries(selectedOptions)
                                    .filter(([key, value]) => value && key !== 'yes-0' && key !== 'no-0')
                                    .map(([key, value]) => {
                                      const questionNumber = key.replace('yes-', '').replace('no-', '');
                                      const question = questionMappings[questionNumber];
                                      if (!question) return null;
                                      
                                      return (
                                        <div key={key} className="flex justify-between py-2 border-b border-purple-100">
                                          <span className="font-medium text-gray-700">{question}</span>
                                          <span className={`font-semibold ${key.startsWith('yes-') ? 'text-green-600' : 'text-red-600'}`}>
                                            {key.startsWith('yes-') ? 'YES' : 'NO'}
                                          </span>
                                        </div>
                                      );
                                    })
                                    .filter(Boolean);
                                })()}
                              </div>
                            </div>

                            {/* Medical Issues */}
                            <div className="mb-6 p-4 bg-red-50 rounded-lg border">
                              <h4 className="font-semibold text-red-900 mb-3 block">4. Medical Issues</h4>
                              
                              <div className="space-y-2 text-sm">
                                {(() => {
                                  const questionMappings = {
                                    '2': 'Do you have any chronic medical conditions?',
                                    '3': 'Are you currently taking any medications?',
                                    '4': 'Have you had any major surgeries?',
                                    '5': 'Do you have any allergies?',
                                    '6': 'Do you have a primary care physician?',
                                    '7': 'Are you up to date on vaccinations?',
                                    '8': 'Do you have any disabilities?',
                                    '9': 'How would you rate your overall health?',
                                    '10': 'Do you exercise regularly?',
                                    '11': 'Do you have healthy eating habits?'
                                  };
                                  
                                  const selectedOptions = assessment.assessmentData?.['Medical Issues']?.selectedOptions || {};
                                  const details = assessment.assessmentData?.['Medical Issues']?.details || {};
                                  
                                  return Object.entries(selectedOptions)
                                    .filter(([key, value]) => value && key !== 'yes-0' && key !== 'no-0')
                                    .map(([key, value]) => {
                                      const questionNumber = key.replace('yes-', '').replace('no-', '');
                                      const question = questionMappings[questionNumber];
                                      if (!question) return null;
                                      
                                      return (
                                        <div key={key} className="flex justify-between py-2 border-b border-red-100">
                                          <span className="font-medium text-gray-700">{question}</span>
                                          <span className={`font-semibold ${key.startsWith('yes-') ? 'text-green-600' : 'text-red-600'}`}>
                                            {key.startsWith('yes-') ? 'YES' : 'NO'}
                                          </span>
                                        </div>
                                      );
                                    })
                                    .filter(Boolean);
                                })()}
                              </div>
                            </div>

                            {/* Financial Information */}
                            <div className="mb-6 p-4 bg-yellow-50 rounded-lg border">
                              <h4 className="font-semibold text-yellow-900 mb-3 block">5. Financial Information</h4>
                              
                              <div className="space-y-2 text-sm">
                                {(() => {
                                  const questionMappings = {
                                    '1': 'How would you describe your financial situation?',
                                    '2': 'Do you have a stable income?',
                                    '3': 'Are you able to save money?',
                                    '4': 'Do you have any debts?',
                                    '5': 'Are you prepared for financial emergencies?',
                                    '6': 'Do you have health insurance?',
                                    '7': 'Do you have life insurance?',
                                    '8': 'Are you planning for retirement?',
                                    '9': 'Do you have good financial habits?',
                                    '10': 'Are you able to pay bills on time?',
                                    '11': 'Do you have financial goals?',
                                    '12': 'Do you have investment experience?',
                                    '13': 'Are you financially literate?',
                                    '14': 'Do you have a budget?'
                                  };
                                  
                                  const selectedOptions = assessment.assessmentData?.['Financial Information']?.selectedOptions || {};
                                  const details = assessment.assessmentData?.['Financial Information']?.details || {};
                                  
                                  return Object.entries(selectedOptions)
                                    .filter(([key, value]) => value && key !== 'yes-0' && key !== 'no-0')
                                    .map(([key, value]) => {
                                      const questionNumber = key.replace('yes-', '').replace('no-', '');
                                      const question = questionMappings[questionNumber];
                                      if (!question) return null;
                                      
                                      return (
                                        <div key={key} className="flex justify-between py-2 border-b border-yellow-100">
                                          <span className="font-medium text-gray-700">{question}</span>
                                          <span className={`font-semibold ${key.startsWith('yes-') ? 'text-green-600' : 'text-red-600'}`}>
                                            {key.startsWith('yes-') ? 'YES' : 'NO'}
                                          </span>
                                        </div>
                                      );
                                    })
                                    .filter(Boolean);
                                })()}
                              </div>
                            </div>

                            {/* Legal Information */}
                            <div className="mb-6 p-4 bg-indigo-50 rounded-lg border">
                              <h4 className="font-semibold text-indigo-900 mb-3 block">6. Legal Information</h4>
                              
                              <div className="space-y-2 text-sm">
                                {(() => {
                                  const questionMappings = {
                                    '1': 'Have you ever been convicted of a crime?',
                                    '2': 'Do you have any pending legal issues?',
                                    '3': 'Have you ever been investigated for child abuse?',
                                    '4': 'Do you understand legal responsibilities of parenting?',
                                    '5': 'Have you ever had custody issues?',
                                    '6': 'Do you have any restraining orders?',
                                    '7': 'Have you ever been arrested?',
                                    '8': 'Do you have any traffic violations?',
                                    '9': 'Have you ever been sued?',
                                    '10': 'Do you have any legal documentation in order?',
                                    '11': 'Have you ever had a DUI?'
                                  };
                                  
                                  const selectedOptions = assessment.assessmentData?.['Legal Information']?.selectedOptions || {};
                                  const details = assessment.assessmentData?.['Legal Information']?.details || {};
                                  
                                  return Object.entries(selectedOptions)
                                    .filter(([key, value]) => value && key !== 'yes-0' && key !== 'no-0')
                                    .map(([key, value]) => {
                                      const questionNumber = key.replace('yes-', '').replace('no-', '');
                                      const question = questionMappings[questionNumber];
                                      if (!question) return null;
                                      
                                      return (
                                        <div key={key} className="flex justify-between py-2 border-b border-indigo-100">
                                          <span className="font-medium text-gray-700">{question}</span>
                                          <span className={`font-semibold ${key.startsWith('yes-') ? 'text-green-600' : 'text-red-600'}`}>
                                            {key.startsWith('yes-') ? 'YES' : 'NO'}
                                          </span>
                                        </div>
                                      );
                                    })
                                    .filter(Boolean);
                                })()}
                              </div>
                            </div>

                            {/* Employment Status */}
                            <div className="mb-6 p-4 bg-orange-50 rounded-lg border">
                              <h4 className="font-semibold text-orange-900 mb-3 block">7. Employment Status</h4>
                              
                              <div className="space-y-2 text-sm">
                                {(() => {
                                  const questionMappings = {
                                    '1': 'What is your current employment status?',
                                    '2': 'Are you satisfied with your job?',
                                    '3': 'How stable is your employment?',
                                    '4': 'Do you have opportunities for advancement?',
                                    '5': 'Is your income sufficient for your needs?',
                                    '6': 'Do you have good work-life balance?',
                                    '7': 'How long have you been at your current job?',
                                    '8': 'Do you have flexible work hours?',
                                    '9': 'Are you planning to change jobs?',
                                    '10': 'Do you have job security?',
                                    '11': 'Are you happy with your career path?'
                                  };
                                  
                                  const selectedOptions = assessment.assessmentData?.['Employment Status']?.selectedOptions || {};
                                  const details = assessment.assessmentData?.['Employment Status']?.details || {};
                                  
                                  return Object.entries(selectedOptions)
                                    .filter(([key, value]) => value && key !== 'yes-0' && key !== 'no-0')
                                    .map(([key, value]) => {
                                      const questionNumber = key.replace('yes-', '').replace('no-', '');
                                      const question = questionMappings[questionNumber];
                                      if (!question) return null;
                                      
                                      return (
                                        <div key={key} className="flex justify-between py-2 border-b border-orange-100">
                                          <span className="font-medium text-gray-700">{question}</span>
                                          <span className={`font-semibold ${key.startsWith('yes-') ? 'text-green-600' : 'text-red-600'}`}>
                                            {key.startsWith('yes-') ? 'YES' : 'NO'}
                                          </span>
                                        </div>
                                      );
                                    })
                                    .filter(Boolean);
                                })()}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Manager Action Panel */}
            {selectedAssessment && (
              <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-md shadow-lg">

                {/* ── AFTER DECISION: show only summary card ── */}
                {selectedAssessment.managerDecision && selectedAssessment.managerDecision !== 'pending' ? (
                  <div className={`p-4 rounded-lg border-2 ${
                    selectedAssessment.managerDecision === 'approved' || selectedAssessment.managerDecision === 'approve'
                      ? 'bg-green-50 border-green-400'
                      : 'bg-red-50 border-red-400'
                  }`}>
                    {submittedAssessmentId === selectedAssessment._id && (
                      <div className="font-bold text-lg mb-3 text-green-700">✓ Successfully Sent to IT Manager</div>
                    )}
                    <div className="text-sm font-semibold text-gray-700 mb-1">Manager Decision:</div>
                    <div className={`text-base font-bold mb-3 ${
                      selectedAssessment.managerDecision === 'approved' || selectedAssessment.managerDecision === 'approve'
                        ? 'text-green-700'
                        : 'text-red-700'
                    }`}>
                      {selectedAssessment.managerDecision.toUpperCase()}
                    </div>
                    {selectedAssessment.appointment?.date && (
                      <>
                        <div className="text-sm font-semibold text-gray-700 mb-1">Child Picking Date:</div>
                        <div className="text-base font-bold text-gray-900">
                          {selectedAssessment.appointment.date}
                          {selectedAssessment.appointment.time && (
                            <span className="ml-2 font-normal text-gray-600">at {selectedAssessment.appointment.time}</span>
                          )}
                        </div>
                      </>
                    )}
                  </div>

                ) : (
                  /* ── BEFORE DECISION: show full form ── */
                  <>
                    <h4 className="font-medium mb-3 text-yellow-800">Manager Decision Required</h4>

                    {/* Social Worker Recommendation */}
                    <div className="mb-4 p-3 bg-white rounded border">
                      <div className="text-sm">
                        <span className="font-medium">Social Worker Recommendation:</span>
                        <span className={`ml-2 px-2 py-1 rounded text-xs font-medium ${
                          selectedAssessment.status === 'approved' ? 'bg-green-100 text-green-800' :
                          selectedAssessment.status === 'denied' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {selectedAssessment.status?.toUpperCase() || 'PENDING'}
                        </span>
                      </div>
                    </div>

                    <div className="mb-3 p-2 bg-yellow-100 rounded text-xs text-yellow-800">
                      Selected Assessment: {selectedAssessment.assessmentType || 'Parent Assessment'} - {selectedAssessment.staffName || 'Unknown'} (ID: {selectedAssessment._id})
                    </div>

                    {/* Assessment Selector if multiple assessments exist */}
                    {assessments.length > 1 && (
                      <div className="mb-3 p-2 bg-blue-50 rounded text-xs">
                        <label className="block font-medium text-blue-800 mb-1">Select Assessment:</label>
                        <select
                          value={selectedAssessment?._id || ''}
                          onChange={(e) => {
                            const selected = assessments.find(a => a._id === e.target.value);
                            setSelectedAssessment(selected);
                            setManagerDecision(selected?.managerDecision || '');
                            setManagerComments(selected?.managerComments || '');
                          }}
                          className="w-full p-1 border border-blue-300 rounded text-xs"
                        >
                          {assessments.map(assessment => (
                            <option key={assessment._id} value={assessment._id}>
                              {assessment.assessmentType} - {assessment.staffName} ({new Date(assessment.submittedAt).toLocaleDateString()}) - ID: {assessment._id.substring(0, 8)}...
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {/* Decision fields */}
                    <div className="mb-4 p-3 bg-white rounded border">
                      <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Manager Decision:</label>
                        <select
                          value={managerDecision}
                          onChange={(e) => setManagerDecision(e.target.value)}
                          className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Select Decision...</option>
                          <option value="approved">Approve Assessment</option>
                          <option value="denied">Deny Assessment</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Manager Comments:</label>
                        <textarea
                          value={managerComments}
                          onChange={(e) => setManagerComments(e.target.value)}
                          className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          rows="3"
                          placeholder="Enter your comments about this assessment..."
                        />
                      </div>
                    </div>

                    {/* PDF Display Section */}
                    {getAssessmentPdfContent(selectedAssessment) && (
                      <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-medium text-yellow-900 mb-3 flex items-center">
                          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                          </svg>
                          PDF Received from Social Worker
                        </h4>
                        <div className="bg-white p-3 rounded border border-yellow-100">
                          <div className="text-sm text-gray-600 mb-2">
                            <strong>Status:</strong> <span className="text-green-600 font-medium">PDF Available</span>
                          </div>
                          <div className="text-sm text-gray-600 mb-3">
                            <strong>Size:</strong> {(getAssessmentPdfContent(selectedAssessment).length / 1024).toFixed(2)} KB
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => openPdfViewer(selectedAssessment)}
                              className="bg-yellow-600 hover:bg-yellow-700 text-white text-sm font-medium py-2 px-3 rounded transition duration-200"
                            >
                              View PDF
                            </button>
                            <button
                              onClick={() => handleDownloadRequest(selectedAssessment)}
                              className="bg-gray-600 hover:bg-gray-700 text-white text-sm font-medium py-2 px-3 rounded transition duration-200"
                            >
                              Download PDF
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={generatePDF}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 shadow-md"
                      >
                        Generate PDF
                      </button>
                      <button
                        onClick={handleAcceptAssessment}
                        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 shadow-md"
                      >
                        Accept & Send to IT
                      </button>
                      <button
                        onClick={handleDeclineAssessment}
                        className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 shadow-md"
                      >
                        Reject & Send to IT
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Show instructions when no assessment is selected */}
            {assessments.length > 0 && !selectedAssessment && (
              <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-md">
                <h4 className="font-medium mb-2 text-gray-700">No Assessment Selected</h4>
                <p className="text-sm text-gray-600">
                  Click on an assessment card above to select it for manager review and decision.
                </p>
              </div>
            )}

            {/* Show message when no assessments are found */}
            {assessments.length === 0 && (
              <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-md">
                <h4 className="font-medium mb-2 text-gray-700">No Assessments Found for This Case</h4>
                <p className="text-sm text-gray-600 mb-2">
                  No assessments have been submitted by social workers for case: <span className="font-medium">{selectedCase?.fosterFather} {selectedCase?.fosterMother}</span>
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Next Steps:</strong>
                </p>
                <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                  <li>Social worker needs to complete the assessment for this case</li>
                  <li>Social worker should click "Approve & Save & Send to Manager" or "Deny & Save & Send to Manager"</li>
                  <li>Assessment will then appear here for your review</li>
                </ul>
                <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded">
                  <p className="text-sm text-blue-800">
                    <strong>Note:</strong> Real case data is loaded successfully ({cases.length} cases found). Only assessments are missing.
                  </p>
                </div>
              </div>
            )}

            {showPdfViewer && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                <div className="bg-white w-full max-w-5xl h-[85vh] rounded-xl shadow-xl overflow-hidden">
                  <div className="flex items-center justify-between border-b border-gray-200 p-4">
                    <div className="text-lg font-semibold">{pdfViewerTitle}</div>
                    <button
                      onClick={() => setShowPdfViewer(false)}
                      className="text-sm text-gray-600 hover:text-gray-900"
                    >
                      Close
                    </button>
                  </div>
                  <div className="w-full h-full overflow-auto p-4">
                    {pdfViewerUrl && pdfViewerUrl.startsWith('blob:') ? (
                      <iframe
                        src={pdfViewerUrl}
                        title={pdfViewerTitle}
                        className="w-full h-full border-0"
                        sandbox="allow-same-origin allow-scripts"
                      />
                    ) : (
                      <div
                        className="w-full h-full"
                        dangerouslySetInnerHTML={{ __html: pdfViewerUrl }}
                      />
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Appointment Scheduling Popup */}
            {showAppointmentPopup && selectedAssessment && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 w-full max-w-md">
                  <h3 className="text-xl font-bold mb-4">Schedule Child Picking Appointment</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Appointment Date
                      </label>
                      <input
                        type="date"
                        value={appointmentData.date}
                        onChange={(e) => setAppointmentData({...appointmentData, date: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Appointment Time
                      </label>
                      <input
                        type="time"
                        value={appointmentData.time}
                        onChange={(e) => setAppointmentData({...appointmentData, time: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Additional Notes
                      </label>
                      <textarea
                        value={appointmentData.notes}
                        onChange={(e) => setAppointmentData({...appointmentData, notes: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        rows="3"
                        placeholder="Any special instructions for the appointment..."
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={handleAppointmentSubmit}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                    >
                      Send to IT
                    </button>
                    <button
                      onClick={() => {
                        setShowAppointmentPopup(false);
                        setAppointmentData({ date: '', time: '', notes: '' });
                      }}
                      className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Manager_Assessment;
