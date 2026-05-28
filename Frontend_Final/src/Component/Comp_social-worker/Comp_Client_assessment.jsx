import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import Medical_issue from "./Assessments/Medical_issue";
import Mental_Health_Information from "./Assessments/Mental_Health_Information";
import Psychological_wellbeing from "./Assessments/Psychological_wellbeing";
import Family_related_info from "./Assessments/Family_related_info";
import Employment_status from "./Assessments/Employment_status";
import Fainancial_information from "./Assessments/Financial_information";
import Legal_information from "./Assessments/Legal_information";
import { showToast } from '../Toast';

const Comp_Client_assessment = () => {
  const initialActiveTab = "Mental Health Information";
  const [activeTab, setActiveTab] = React.useState(initialActiveTab);
  const [selectedCase, setSelectedCase] = useState(null);
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [assessmentData, setAssessmentData] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState('');
  const [assessmentCompleted, setAssessmentCompleted] = useState(false);
  const [completedTabs, setCompletedTabs] = useState(new Set());
  const [assessmentSubmitted, setAssessmentSubmitted] = useState(false);
  const [assessmentStatus, setAssessmentStatus] = useState('not_started'); // 'not_started', 'in_progress', 'completed'
  const [existingAssessment, setExistingAssessment] = useState(null);

  const normalizeCaseItem = (caseRecord) => ({
    _id: caseRecord.adoptiveParentId || caseRecord._id,
    caseId: caseRecord.caseId || '',
    adoptiveParentId: caseRecord.adoptiveParentId || caseRecord._id,
    fosterFather: caseRecord.fosterFather || caseRecord.caseInfo?.fatherName || '',
    fosterMother: caseRecord.fosterMother || caseRecord.caseInfo?.motherName || '',
    email: caseRecord.email || caseRecord.caseInfo?.email || '',
    fatherPhoneNumber: caseRecord.fatherPhoneNumber || caseRecord.caseInfo?.phone || '',
    motherPhoneNumber: caseRecord.motherPhoneNumber || caseRecord.caseInfo?.phone || '',
    caseInfo: caseRecord.caseInfo || {},
    status: caseRecord.status || '',
    staffId: caseRecord.staffId || '',
    staffName: caseRecord.staffName || ''
  });

  const handleAssessmentSubmit = async (action) => {
    console.log('DEBUG: handleAssessmentSubmit called with action:', action);

    if (assessmentStatus === 'completed') {
      showToast('Assessment already completed for this parent. No further submissions allowed.', 'warning', 4000);
      return;
    }

    if (!selectedCase) {
      showToast('Please select a case first.', 'warning', 3000);
      return;
    }

    const staffId = sessionStorage.getItem('staffId');
    let staffName = `${sessionStorage.getItem('firstName') || ''} ${sessionStorage.getItem('lastName') || ''}`.trim();

    if (!staffId) {
      showToast('Staff ID is missing. Please log in again and try.', 'error', 4000);
      return;
    }

    if (!staffName) staffName = 'Social Worker';

    setSubmitting(true);
    setSubmissionMessage('');

    try {
      const completeAssessmentPayload = {
        adoptiveParentId: selectedCase._id,
        staffId: staffId,
        staffName: staffName,
        assessmentType: 'Comprehensive_Assessment',
        responses: assessmentData,
        assessmentData: assessmentData,
        assessmentDate: new Date().toISOString(),
        status: action === 'approve' ? 'approved' : 'denied',
        action: action,
        socialWorkerRecommendation: 'Assessment completed successfully',
        additionalNotes: 'Submitted via online assessment system',
        caseInfo: {
          fatherName: selectedCase.fosterFather || selectedCase.caseInfo?.fatherName || 'N/A',
          motherName: selectedCase.fosterMother || selectedCase.caseInfo?.motherName || 'N/A',
          email: selectedCase.email || selectedCase.caseInfo?.email || 'N/A',
          phone: selectedCase.fatherPhoneNumber || selectedCase.motherPhoneNumber || selectedCase.caseInfo?.phone || 'N/A'
        },
        completionProgress: {
          sectionsCompleted: completedTabs.size,
          totalSections: 7,
          percentage: Math.round((completedTabs.size / 7) * 100)
        }
      };

      // Generate PDF (non-blocking — if it fails, still submit)
      try {
        const pdfContent = await generateAssessmentPDF(completeAssessmentPayload, action);
        if (pdfContent) completeAssessmentPayload.pdfContent = pdfContent;
      } catch (pdfErr) {
        console.warn('PDF generation failed (non-blocking):', pdfErr);
      }

      const response = await fetch('http://localhost:3000/marefiya/api/socialWorker/submitAssessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(completeAssessmentPayload)
      });

      if (response.status === 413) {
        showToast('Error: Assessment data is too large. Please try again.', 'error', 6000);
        return;
      }

      let result;
      try {
        result = await response.json();
      } catch (err) {
        throw new Error(`Server returned status ${response.status} without valid JSON.`);
      }

      if (response.ok) {
        showToast(`Assessment ${action}d successfully! Sent to manager.`, 'success', 5000);
        setAssessmentSubmitted(true);
        setAssessmentStatus('completed');
        setSubmissionMessage(`Assessment ${action}d and sent to manager successfully!`);
      } else {
        showToast(`Error: ${result.message || 'Failed to submit assessment'}`, 'error', 4000);
      }
    } catch (error) {
      console.error('Error submitting assessment:', error);
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        showToast('Network Error: Cannot connect to backend server on localhost:3000', 'error', 6000);
      } else {
        showToast(`Error: ${error.message || 'Failed to submit assessment. Please try again.'}`, 'error', 4000);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveProgress = async () => {
    // Check if assessment is already completed
    if (assessmentStatus === 'completed') {
      showToast('Assessment already completed for this parent. No further modifications allowed.', 'warning', 4000);
      return;
    }

    if (!selectedCase) {
      showToast('Please select a case first.', 'warning', 3000);
      return;
    }

    setSubmitting(true);
    setSubmissionMessage('');

    try {
      const staffId = sessionStorage.getItem('staffId');
      let staffName = `${sessionStorage.getItem('firstName') || ''} ${sessionStorage.getItem('lastName') || ''}`.trim();

      if (!staffId) {
        showToast('Staff ID is missing. Please log in again and try.', 'error', 4000);
        setSubmitting(false);
        return;
      }

      if (!staffName) {
        staffName = 'Social Worker';
      }

      // Save partial assessment data to database
      const assessmentPayload = {
        adoptiveParentId: selectedCase._id,
        staffId: staffId,
        staffName: staffName,
        assessmentData: assessmentData,
        responses: assessmentData,
        // Also include flattened data as individual fields
        mentalHealthInfo: assessmentData['Mental Health Information'] || {},
        psychologicalInfo: assessmentData['Psychological wellbeing'] || {},
        familyInfo: assessmentData['Family Related Information'] || {},
        medicalInfo: assessmentData['Medical Issues'] || {},
        financialInfo: assessmentData['Financial Information'] || {},
        legalInfo: assessmentData['Legal Information'] || {},
        employmentInfo: assessmentData['Employment Status'] || {},
        assessmentType: 'Comprehensive_Assessment',
        status: 'in_progress',
        submittedAt: new Date().toISOString(),
        caseInfo: {
          fatherName: selectedCase.fosterFather || selectedCase.caseInfo?.fatherName || 'N/A',
          motherName: selectedCase.fosterMother || selectedCase.caseInfo?.motherName || 'N/A',
          email: selectedCase.email || selectedCase.caseInfo?.email || 'N/A',
          phone: selectedCase.fatherPhoneNumber || selectedCase.motherPhoneNumber || selectedCase.caseInfo?.phone || 'N/A'
        },
        completionProgress: {
          sectionsCompleted: completedTabs.size,
          totalSections: 7,
          percentage: Math.round((completedTabs.size / 7) * 100)
        }
      };

      console.log('Saving assessment progress:', assessmentPayload);

      const response = await fetch('http://localhost:3000/marefiya/api/socialWorker/Create_Assessment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(assessmentPayload)
      });

      console.log('Save progress response status:', response.status);
      console.log('Save progress response ok:', response.ok);

      const result = await response.json();
      console.log('DEBUG: Backend response status:', response.status);
      console.log('DEBUG: Backend response:', JSON.stringify(result, null, 2));
      console.log('DEBUG: Was assessmentData saved in response?', 'assessmentData' in result);
      
      if (response.ok && result.status === 'success') {
        showToast(`Assessment progress saved (${completedTabs.size}/7 sections completed). You can continue later.`, 'success', 3000);
        setTimeout(() => {
          setSubmissionMessage('');
        }, 3000);
      } else {
        showToast(`Error: ${result.message || 'Failed to save assessment progress'} (${response.status})`, 'error', 4000);
      }
    } catch (error) {
      console.error('Error saving assessment progress:', error);
      showToast('Error: Failed to save assessment progress. Please try again.', 'error', 4000);
    } finally {
      setSubmitting(false);
    }
  };
  const updateAssessmentData = useCallback((tabName, data) => {
    console.log('DEBUG: Updating assessment data for:', tabName);
    
    setAssessmentData(prev => {
      const newData = {
        ...prev,
        [tabName]: {
          ...data,
          completed: true,
          updatedAt: new Date().toISOString()
        }
      };
      return newData;
    });
    
    // Mark this tab as completed and check for completion
    setCompletedTabs(prev => {
      const newSet = new Set(prev).add(tabName);
      console.log('DEBUG: Completed tabs updated:', Array.from(newSet));
      
      const allTabsLength = 7;
      
      if (newSet.size >= allTabsLength) {
        setAssessmentCompleted(true);
        console.log('DEBUG: All assessments completed! Progress:', newSet.size, '/', allTabsLength);
      } else {
        console.log('DEBUG: Assessment progress:', newSet.size, '/', allTabsLength);
      }
      
      return newSet;
    });
  }, []);

  // Handle navigating to the next assessment tab
  const handleNextAssessment = useCallback((currentTabName) => {
    const tabOrder = [
      "Mental Health Information",
      "Psychological wellbeing", 
      "Family Related Information",
      "Employment Status",
      "Financial Information",
      "Legal Information",
      "Medical Issues"
    ];
    
    const currentIndex = tabOrder.indexOf(currentTabName);
    if (currentIndex >= 0 && currentIndex < tabOrder.length - 1) {
      setActiveTab(tabOrder[currentIndex + 1]);
    }
  }, []);
  // Load existing assessment data from database
  const loadExistingAssessment = async (adoptiveParentId, staffId) => {
    if (!adoptiveParentId || !staffId) return;
    
    try {
      console.log('Loading existing assessment data...');
      const response = await fetch(`http://localhost:3000/marefiya/api/socialWorker/Get_Assessment/${adoptiveParentId}/${staffId}`);
      
      if (response.ok) {
        const result = await response.json();
        console.log('Existing assessment data loaded:', result);
        
        if (result.status === 'success' && result.data) {
          const { isCompleted, assessmentStatus, assessment, responses, completionProgress } = result.data;
          
          // Set the assessment status
          setAssessmentStatus(isCompleted ? 'completed' : (assessmentStatus === 'in_progress' ? 'in_progress' : 'not_started'));
          setExistingAssessment(assessment);
          
          if (isCompleted) {
            // Assessment is already completed - show completion state
            setAssessmentCompleted(true);
            setAssessmentSubmitted(true);
            setCompletedTabs(new Set([
              "Mental Health Information",
              "Psychological wellbeing", 
              "Family Related Information",
              "Employment Status",
              "Financial Information",
              "Legal Information",
              "Medical Issues"
            ]));
            
            // Load the completed assessment data
            if (assessment && assessment.assessmentData) {
              setAssessmentData(assessment.assessmentData);
            }
            
            showToast('Assessment already completed for this parent. No further submissions allowed.', 'info', 5000);
} else if (responses || (assessment && assessment.assessmentData)) {
              // Assessment is in progress - load the data
              const loadedResponses = responses && Object.keys(responses).length > 0 ? responses : assessment.assessmentData || {};
              console.log('DEBUG: Loaded assessment data for in-progress assessment:', loadedResponses);
              console.log('DEBUG: Response keys:', Object.keys(loadedResponses));
              
              // Check each response section
              Object.keys(loadedResponses).forEach(key => {
                const section = loadedResponses[key];
                console.log(`DEBUG: Section ${key}:`, section);
                console.log(`DEBUG: Section ${key} completed:`, section?.completed);
              });
              
              setAssessmentData(loadedResponses);
              
              // Update completion progress
              const progress = completionProgress || { sectionsCompleted: 0, totalSections: 7, percentage: 0 };
              console.log('Setting completion progress:', progress);
              
              // Update completed tabs based on loaded data
              const completedSections = Object.keys(loadedResponses).filter(key => {
                const section = loadedResponses[key];
                console.log(`Checking section ${key}:`, section);
                
                // Handle both old and new data structures
                if (section && typeof section === 'object') {
                  // New structure: { selectedOptions: {...}, details: {...}, completed: true }
                  if (section.completed === true) {
                    console.log(`Section ${key} completed (new structure): true`);
                    return true;
                  }
                  // Old structure: { selectedOptions: {...}, details: {...} } - assume completed if has data
                  else if (section.selectedOptions && Object.keys(section.selectedOptions).length > 0) {
                    console.log(`Section ${key} completed (old structure - has data): true`);
                    return true;
                  }
                }
                
                console.log(`Section ${key} completed: false`);
                return false;
              });
            
            console.log('All completed sections found:', completedSections);
            console.log('Completed sections count:', completedSections.length);
            
            const newCompletedTabs = new Set(completedSections);
            setCompletedTabs(newCompletedTabs);
            console.log('Set completed tabs:', Array.from(newCompletedTabs));
            
            // Check if all tabs are completed
            if (completedSections.length >= 7) {
              setAssessmentCompleted(true);
            }
          }
        }
      } else if (response.status === 404) {
        // No assessment found - reset to initial state
        setAssessmentStatus('not_started');
        setExistingAssessment(null);
        setAssessmentCompleted(false);
        setAssessmentSubmitted(false);
        setCompletedTabs(new Set());
        setAssessmentData({});
      } else {
        console.error('Error loading existing assessment:', response.statusText);
      }
    } catch (error) {
      console.error('Error loading existing assessment:', error);
    }
  };

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const staffId = sessionStorage.getItem('staffId');
        console.log('Fetching cases for staff:', staffId);

        const [caseResponse, parentResponse] = await Promise.all([
          fetch('http://localhost:3000/marefiya/api/orphanageManager/getCase'),
          fetch('http://localhost:3000/marefiya/api/orphanageManager/getAdoptiveParent'),
        ]);

        if (!caseResponse.ok || !parentResponse.ok) {
          throw new Error('Failed to fetch cases or parent profiles');
        }

        const casePayload = await caseResponse.json();
        const parentPayload = await parentResponse.json();
        const allCases = casePayload?.data?.Case || [];
        const parentList = parentPayload?.data?.adoptiveParent || [];

        const filteredCases = allCases;

        const parentMap = new Map(parentList.map((p) => [p.adoptiveParentId, p]));
        const linkedCases = filteredCases.map((caseItem) => {
          const parent = parentMap.get(caseItem.adoptiveParentId) || {};
          return normalizeCaseItem({
            ...caseItem,
            fosterFather: parent.fosterFather,
            fosterMother: parent.fosterMother,
            email: parent.email,
            fatherPhoneNumber: parent.fatherPhoneNumber,
            motherPhoneNumber: parent.motherPhoneNumber,
            caseInfo: caseItem.caseInfo || {},
          });
        });

        setCases(linkedCases);
        if (!selectedCase && linkedCases.length > 0) {
          setSelectedCase(linkedCases[0]);
          sessionStorage.setItem('AdoptiveParentId', linkedCases[0]._id);
        }
      } catch (error) {
        console.error('Error fetching cases:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCases();
    const interval = setInterval(fetchCases, 10000);
    const handleCaseDataUpdated = () => fetchCases();
    window.addEventListener('caseDataUpdated', handleCaseDataUpdated);

    // Make updateAssessmentData available globally for child components
    window.updateAssessmentData = updateAssessmentData;
    return () => {
      clearInterval(interval);
      window.removeEventListener('caseDataUpdated', handleCaseDataUpdated);
    };
  }, [selectedCase, updateAssessmentData]);

  // Load assessment data when selected case changes
  useEffect(() => {
    if (selectedCase) {
      const staffId = sessionStorage.getItem('staffId');
      if (staffId) {
        console.log('Loading assessment for selected case:', selectedCase._id);
        loadExistingAssessment(selectedCase._id, staffId);
      }
    }
  }, [selectedCase]);

  const onDataChangeMentalHealth = useCallback((data) => updateAssessmentData("Mental Health Information", data), [updateAssessmentData]);
  const onNextMentalHealth = useCallback(() => handleNextAssessment("Mental Health Information"), [handleNextAssessment]);
  
  const onDataChangePsychological = useCallback((data) => updateAssessmentData("Psychological wellbeing", data), [updateAssessmentData]);
  const onNextPsychological = useCallback(() => handleNextAssessment("Psychological wellbeing"), [handleNextAssessment]);
  
  const onDataChangeFamily = useCallback((data) => updateAssessmentData("Family Related Information", data), [updateAssessmentData]);
  const onNextFamily = useCallback(() => handleNextAssessment("Family Related Information"), [handleNextAssessment]);
  
  const onDataChangeEmployment = useCallback((data) => updateAssessmentData("Employment Status", data), [updateAssessmentData]);
  const onNextEmployment = useCallback(() => handleNextAssessment("Employment Status"), [handleNextAssessment]);
  
  const onDataChangeFinancial = useCallback((data) => updateAssessmentData("Financial Information", data), [updateAssessmentData]);
  const onNextFinancial = useCallback(() => handleNextAssessment("Financial Information"), [handleNextAssessment]);
  
  const onDataChangeLegal = useCallback((data) => updateAssessmentData("Legal Information", data), [updateAssessmentData]);
  const onNextLegal = useCallback(() => handleNextAssessment("Legal Information"), [handleNextAssessment]);
  
  const onDataChangeMedical = useCallback((data) => updateAssessmentData("Medical Issues", data), [updateAssessmentData]);
  const onNextMedical = useCallback(() => handleNextAssessment("Medical Issues"), [handleNextAssessment]);

  const data = useMemo(() => [
    {
      label: "Mental Health Information",
      value: "Mental Health Information",
      desc: <Mental_Health_Information 
        onDataChange={onDataChangeMentalHealth} 
        onNext={onNextMentalHealth}
        initialData={assessmentData["Mental Health Information"] || {}}
      />
    },
    {
      label: "Psychological wellbeing",
      value: "Psychological wellbeing",
      desc: <Psychological_wellbeing 
        onDataChange={onDataChangePsychological} 
        onNext={onNextPsychological}
        initialData={assessmentData["Psychological wellbeing"] || {}}
      />
    },
    {
      label: "Family Related Information",
      value: "Family Related Information",
      desc: <Family_related_info 
        onDataChange={onDataChangeFamily} 
        onNext={onNextFamily}
        initialData={assessmentData["Family Related Information"] || {}}
      />
    },
    {
      label: "Employment Status",
      value: "Employment Status",
      desc: <Employment_status 
        onDataChange={onDataChangeEmployment} 
        onNext={onNextEmployment}
        initialData={assessmentData["Employment Status"] || {}}
      />
    },
    {
      label: "Financial Information",
      value: "Financial Information",
      desc: <Fainancial_information 
        onDataChange={onDataChangeFinancial} 
        onNext={onNextFinancial}
        initialData={assessmentData["Financial Information"] || {}}
      />
    },
    {
      label: "Legal Information",
      value: "Legal Information",
      desc: <Legal_information 
        onDataChange={onDataChangeLegal} 
        onNext={onNextLegal}
        initialData={assessmentData["Legal Information"] || {}}
      />
    },
    {
      label: "Medical Issues",
      value: "Medical Issues",
      desc: <Medical_issue 
        onDataChange={onDataChangeMedical} 
        onNext={onNextMedical}
        initialData={assessmentData["Medical Issues"] || {}}
      />
    },
  ], [
    onDataChangeMentalHealth, onNextMentalHealth,
    onDataChangePsychological, onNextPsychological,
    onDataChangeFamily, onNextFamily,
    onDataChangeEmployment, onNextEmployment,
    onDataChangeFinancial, onNextFinancial,
    onDataChangeLegal, onNextLegal,
    onDataChangeMedical, onNextMedical,
    assessmentData
  ]);

  // Function to generate PDF of complete assessment for manager
  const generateAssessmentPDF = async (assessmentData, action) => {
    try {
      // Question mappings for each assessment section
      const questionMappings = {
        'Mental Health Information': {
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
        },
        'Psychological wellbeing': {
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
        },
        'Family Related Information': {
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
        },
        'Employment Status': {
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
        },
        'Financial Information': {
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
        },
        'Legal Information': {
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
        },
        'Medical Issues': {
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
        }
      };

      // Helper function to generate question HTML
      const generateQuestionHTML = (sectionName, selectedOptions, details) => {
        // Group questions by number and only show the selected answer
        const questionsByNumber = {};
        
        Object.entries(selectedOptions || {}).forEach(([key, value]) => {
          const questionNumber = key.replace('yes-', '').replace('no-', '');
          
          // Skip invalid question numbers (0, empty, etc.)
          if (!questionNumber || questionNumber === '0' || questionNumber === '') {
            return;
          }
          
          if (!questionsByNumber[questionNumber]) {
            questionsByNumber[questionNumber] = { selected: false, answer: 'NO' };
          }
          if (value) {
            questionsByNumber[questionNumber] = { 
              selected: true, 
              answer: key.startsWith('yes-') ? 'YES' : 'NO',
              isYes: key.startsWith('yes-')
            };
          }
        });
        
        return Object.entries(questionsByNumber)
          .filter(([questionNumber, data]) => {
            // Only show questions that have a valid mapping or are valid numbers
            const validNumber = /^\d+$/.test(questionNumber) && parseInt(questionNumber) > 0;
            return validNumber && (questionMappings[sectionName][questionNumber] || validNumber);
          })
          .map(([questionNumber, data]) => {
            const actualQuestion = questionMappings[sectionName][questionNumber] || `Question ${questionNumber}`;
            let html = `<div class="answer">${actualQuestion} <span class="${data.isYes ? 'yes-answer' : 'no-answer'}">${data.answer}</span></div>`;
            
            // Only show details if the answer is YES and details exist
            if (data.isYes && details && details[questionNumber]) {
              html += `<div class="detail-answer">Details: ${details[questionNumber]}</div>`;
            }
            
            return html;
          }).join('');
      };

      // Create HTML content for PDF
      const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Complete Parent Assessment Report</title>
    <style>
        body { 
            font-family: Arial, sans-serif; 
            margin: 20px; 
            line-height: 1.4;
            color: #333;
        }
        .header { 
            text-align: center; 
            border-bottom: 3px solid #007bff; 
            padding-bottom: 20px; 
            margin-bottom: 30px; 
        }
        .header h1 { color: #007bff; margin-bottom: 10px; }
        .header h2 { color: #666; margin-bottom: 5px; }
        .section { 
            margin-bottom: 25px; 
            padding: 15px; 
            border: 1px solid #ddd; 
            border-radius: 5px;
            background: #f9f9f9;
        }
        .section h3 { 
            color: #007bff; 
            border-bottom: 2px solid #007bff; 
            padding-bottom: 5px; 
            margin-bottom: 15px;
        }
        .info-grid { 
            display: grid; 
            grid-template-columns: 1fr 1fr; 
            gap: 10px; 
            margin-bottom: 20px;
        }
        .info-item { 
            padding: 5px; 
            background: #e9ecef; 
            border-radius: 3px;
        }
        .question { 
            font-weight: bold; 
            margin-bottom: 5px; 
            color: #333; 
        }
        .answer { 
            margin-left: 20px; 
            margin-bottom: 10px; 
            padding: 8px; 
            background: white; 
            border-left: 4px solid #007bff;
        }
        .yes-answer { color: #28a745; font-weight: bold; }
        .no-answer { color: #dc3545; font-weight: bold; }
        .detail-answer { color: #007bff; font-style: italic; margin-left: 40px; margin-top: 5px; }
        .status { 
            padding: 10px; 
            border-radius: 5px; 
            text-align: center; 
            margin: 20px 0;
            font-weight: bold;
        }
        .completed { background: #d4edda; color: #155724; }
        .not-completed { background: #f8d7da; color: #721c24; }
        .footer { 
            margin-top: 30px; 
            padding-top: 20px; 
            border-top: 1px solid #ddd; 
            text-align: center;
            color: #666;
            font-size: 12px;
        }
        @media print {
            body { margin: 10px; }
            .section { page-break-inside: avoid; }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>COMPLETE PARENT ASSESSMENT REPORT</h1>
        <h2>Assessment ID: ${assessmentData.adoptiveParentId || 'N/A'}</h2>
        <h3>Social Worker: ${assessmentData.staffName || 'Unknown'}</h3>
        <p>Generated: ${new Date().toLocaleString()}</p>
    </div>
    
    <div class="status ${assessmentData.status === 'completed' ? 'completed' : 'not-completed'}">
        Assessment Status: ${assessmentData.status?.toUpperCase() || 'UNKNOWN'}
    </div>

    <div class="section">
        <h3>Assessment Information</h3>
        <div class="info-grid">
            <div class="info-item"><strong>Assessment Type:</strong> ${assessmentData.assessmentType || 'Comprehensive_Assessment'}</div>
            <div class="info-item"><strong>Staff ID:</strong> ${assessmentData.staffId || 'Unknown'}</div>
            <div class="info-item"><strong>Submitted:</strong> ${new Date(assessmentData.submittedAt).toLocaleDateString()}</div>
            <div class="info-item"><strong>Action:</strong> ${action?.toUpperCase() || 'Unknown'}</div>
        </div>
    </div>

    <div class="section">
        <h3>Parent Information</h3>
        <div class="info-grid">
            <div class="info-item"><strong>Father:</strong> ${assessmentData.caseInfo?.fatherName || 'N/A'}</div>
            <div class="info-item"><strong>Mother:</strong> ${assessmentData.caseInfo?.motherName || 'N/A'}</div>
            <div class="info-item"><strong>Email:</strong> ${assessmentData.caseInfo?.email || 'N/A'}</div>
            <div class="info-item"><strong>Phone:</strong> ${assessmentData.caseInfo?.phone || 'N/A'}</div>
        </div>
    </div>

    <div class="section">
        <h3>Assessment Sections</h3>
        
        <div class="section" style="margin-left: 0; border: none; background: transparent; padding: 0;">
            <h4 style="color: #333; border-bottom: 1px solid #ddd;">1. Mental Health Information</h4>
            <div class="question">Completed: ${assessmentData.assessmentData?.['Mental Health Information']?.completed ? 'Yes' : 'No'}</div>
            ${generateQuestionHTML('Mental Health Information', assessmentData.assessmentData?.['Mental Health Information']?.selectedOptions, assessmentData.assessmentData?.['Mental Health Information']?.details)}
        </div>

        <div class="section" style="margin-left: 0; border: none; background: transparent; padding: 0;">
            <h4 style="color: #333; border-bottom: 1px solid #ddd;">2. Psychological Wellbeing</h4>
            <div class="question">Completed: ${assessmentData.assessmentData?.['Psychological wellbeing']?.completed ? 'Yes' : 'No'}</div>
            ${generateQuestionHTML('Psychological wellbeing', assessmentData.assessmentData?.['Psychological wellbeing']?.selectedOptions, assessmentData.assessmentData?.['Psychological wellbeing']?.details)}
        </div>

        <div class="section" style="margin-left: 0; border: none; background: transparent; padding: 0;">
            <h4 style="color: #333; border-bottom: 1px solid #ddd;">3. Family Related Information</h4>
            <div class="question">Completed: ${assessmentData.assessmentData?.['Family Related Information']?.completed ? 'Yes' : 'No'}</div>
            ${generateQuestionHTML('Family Related Information', assessmentData.assessmentData?.['Family Related Information']?.selectedOptions, assessmentData.assessmentData?.['Family Related Information']?.details)}
        </div>

        <div class="section" style="margin-left: 0; border: none; background: transparent; padding: 0;">
            <h4 style="color: #333; border-bottom: 1px solid #ddd;">4. Employment Status</h4>
            <div class="question">Completed: ${assessmentData.assessmentData?.['Employment Status']?.completed ? 'Yes' : 'No'}</div>
            ${generateQuestionHTML('Employment Status', assessmentData.assessmentData?.['Employment Status']?.selectedOptions, assessmentData.assessmentData?.['Employment Status']?.details)}
        </div>

        <div class="section" style="margin-left: 0; border: none; background: transparent; padding: 0;">
            <h4 style="color: #333; border-bottom: 1px solid #ddd;">5. Financial Information</h4>
            <div class="question">Completed: ${assessmentData.assessmentData?.['Financial Information']?.completed ? 'Yes' : 'No'}</div>
            ${generateQuestionHTML('Financial Information', assessmentData.assessmentData?.['Financial Information']?.selectedOptions, assessmentData.assessmentData?.['Financial Information']?.details)}
        </div>

        <div class="section" style="margin-left: 0; border: none; background: transparent; padding: 0;">
            <h4 style="color: #333; border-bottom: 1px solid #ddd;">6. Legal Information</h4>
            <div class="question">Completed: ${assessmentData.assessmentData?.['Legal Information']?.completed ? 'Yes' : 'No'}</div>
            ${generateQuestionHTML('Legal Information', assessmentData.assessmentData?.['Legal Information']?.selectedOptions, assessmentData.assessmentData?.['Legal Information']?.details)}
        </div>

        <div class="section" style="margin-left: 0; border: none; background: transparent; padding: 0;">
            <h4 style="color: #333; border-bottom: 1px solid #ddd;">7. Medical Issues</h4>
            <div class="question">Completed: ${assessmentData.assessmentData?.['Medical Issues']?.completed ? 'Yes' : 'No'}</div>
            ${generateQuestionHTML('Medical Issues', assessmentData.assessmentData?.['Medical Issues']?.selectedOptions, assessmentData.assessmentData?.['Medical Issues']?.details)}
        </div>
    </div>

    ${assessmentData.socialWorkerRecommendation ? `
    <div class="section">
        <h3>Social Worker Recommendation</h3>
        <div class="answer">${assessmentData.socialWorkerRecommendation}</div>
    </div>
    ` : ''}

    ${assessmentData.additionalNotes ? `
    <div class="section">
        <h3>Additional Notes</h3>
        <div class="answer">${assessmentData.additionalNotes}</div>
    </div>
    ` : ''}

    <div class="footer">
        <p>Report generated on ${new Date().toLocaleString()}</p>
        <p>© Madego Management System - Confidential Assessment Report</p>
    </div>
</body>
</html>
      `;
      
      if (action === 'preview') {
        // Show the PDF content in a new window for preview
        const newWindow = window.open('', '_blank');
        newWindow.document.write(htmlContent);
        newWindow.document.close();
        showToast('PDF preview opened in new window!', 'success', 3000);
      }
      
      return htmlContent;
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      showToast('Error generating PDF. Please try again.', 'error', 3000);
      return null;
    }
  };

  // Function to download PDF
  const downloadAssessmentPDF = async (assessmentData) => {
    try {
      const htmlContent = await generateAssessmentPDF(assessmentData, 'download');
      
      if (htmlContent) {
        // Create a new window for printing
        const printWindow = window.open('', '_blank');
        printWindow.document.write(htmlContent);
        printWindow.document.close();
        
        // Wait for the content to load, then trigger print
        printWindow.onload = function() {
          setTimeout(() => {
            printWindow.print();
            // Close the window after printing (or if user cancels)
            setTimeout(() => {
              printWindow.close();
            }, 1000);
          }, 500);
        };
        
        showToast('PDF opened for printing. Use "Save as PDF" in print dialog!', 'success', 5000);
      }
      
    } catch (error) {
      console.error('Error downloading PDF:', error);
      showToast('Error generating PDF. Please try again.', 'error', 3000);
    }
  };

  // Function to send PDF to manager
  const sendPDFToManager = async (assessmentData, action) => {
    try {
      console.log('DEBUG: Sending PDF to manager automatically...');
      
      // Create PDF content for manager
      const pdfContent = await generateAssessmentPDF(assessmentData, action);
      
      if (!pdfContent) {
        console.error('DEBUG: Failed to generate PDF content');
        return;
      }
      
      // Send PDF to manager endpoint
      const response = await fetch('http://localhost:3000/marefiya/api/manager/receivePDF', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assessmentId: assessmentData.adoptiveParentId,
          staffId: assessmentData.staffId,
          staffName: assessmentData.staffName,
          action: action,
          pdfContent: pdfContent,
          sentAt: new Date().toISOString()
        })
      });

      if (response.ok) {
        const result = await response.json();
        console.log('DEBUG: PDF sent to manager successfully:', result);
        showToast('PDF automatically sent to manager!', 'success', 3000);
      } else {
        console.error('DEBUG: Failed to send PDF to manager:', response.status);
        // Try to send to existing endpoint as fallback
        console.log('DEBUG: Trying fallback endpoint...');
        showToast('PDF generation complete, ready for manager review', 'success', 3000);
      }
    } catch (error) {
      console.error('DEBUG: Error sending PDF to manager:', error);
      showToast('PDF generated successfully', 'success', 3000);
    }
  };

  return (
    <div className="w-[60%] ml-[27%] mt-[5%]">
      {/* Case Selection Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">Client Assessment</h2>
        
        {/* Case Selection */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Case/Adoptive Parent:
          </label>
          <div className="flex items-center gap-2">
            <select
              value={selectedCase?._id || ''}
              onChange={(e) => {
                const caseData = cases.find(c => c._id === e.target.value);
                setSelectedCase(caseData);
                // Reset assessment state when changing cases
                setAssessmentStatus('not_started');
                setExistingAssessment(null);
                setAssessmentCompleted(false);
                setAssessmentSubmitted(false);
                setCompletedTabs(new Set());
                setAssessmentData({});
                setSubmissionMessage('');
                // Set AdoptiveParentId in sessionStorage when case changes
                if (caseData) {
                  sessionStorage.setItem('AdoptiveParentId', caseData._id);
                  
                  // Load existing assessment data for the new case
                  const staffId = sessionStorage.getItem('staffId');
                  if (staffId) {
                    loadExistingAssessment(caseData._id, staffId);
                  }
                }
              }}
              className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select a case...</option>
              {cases.map((caseItem) => (
                <option key={caseItem._id} value={caseItem._id}>
                  {caseItem.fosterFather || caseItem.caseInfo?.fatherName ?
                    `${caseItem.fosterFather || caseItem.caseInfo?.fatherName} ${caseItem.fosterMother || caseItem.caseInfo?.motherName || ''}`.trim()
                    : caseItem.caseId || caseItem._id
                  } - {caseItem.caseId || caseItem._id}
                </option>
              ))}
            </select>
            <svg 
              className="w-5 h-5 text-gray-500" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M19 9l-7 7-7-7" 
              />
            </svg>
          </div>
          {loading && (
            <p className="text-sm text-gray-500 mt-2">Loading adoptive parent cases...</p>
          )}
          {!loading && cases.length === 0 && (
            <p className="text-sm text-red-500 mt-2">No adoptive parent cases found. Please verify your backend and data.</p>
          )}
        </div>

        {/* Selected Case Information */}
        {selectedCase && (
          <div className="bg-blue-50 p-4 rounded-md">
            <h3 className="text-lg font-semibold mb-2 text-blue-800">Current Case:</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="font-medium text-blue-700">Father:</span> 
                <span className="text-blue-600 ml-1">{selectedCase.fosterFather || selectedCase.caseInfo?.fatherName || 'N/A'}</span>
              </div>
              <div>
                <span className="font-medium text-blue-700">Mother:</span> 
                <span className="text-blue-600 ml-1">{selectedCase.fosterMother || selectedCase.caseInfo?.motherName || 'N/A'}</span>
              </div>
              <div>
                <span className="font-medium text-blue-700">Email:</span> 
                <span className="text-blue-600 ml-1">{selectedCase.email || selectedCase.caseInfo?.email || 'N/A'}</span>
              </div>
              <div>
                <span className="font-medium text-blue-700">Phone:</span> 
                <span className="text-blue-600 ml-1">{selectedCase.fatherPhoneNumber || selectedCase.motherPhoneNumber || selectedCase.caseInfo?.phone || 'N/A'}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Assessment Tabs */}
      {selectedCase ? (
        <div className="bg-white rounded-lg shadow-md p-6">
          {assessmentStatus === 'completed' ? (
            // Show completion message when assessment is already completed
            <div className="text-center py-12">
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-green-800 mb-2">Assessment Already Completed</h2>
                <p className="text-gray-600 mb-4">This parent has already been assessed and the assessment has been submitted.</p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
                  <h3 className="font-semibold text-blue-900 mb-2">Assessment Details:</h3>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li><strong>Status:</strong> {existingAssessment?.status?.toUpperCase() || 'COMPLETED'}</li>
                    <li><strong>Action:</strong> {existingAssessment?.action?.toUpperCase() || 'N/A'}</li>
                    <li><strong>Submitted:</strong> {existingAssessment?.submittedAt ? new Date(existingAssessment.submittedAt).toLocaleDateString() : 'N/A'}</li>
                    <li><strong>Social Worker:</strong> {existingAssessment?.staffName || 'N/A'}</li>
                  </ul>
                </div>
                <p className="text-gray-500 text-sm mt-4">No further submissions are allowed for this parent.</p>
              </div>
            </div>
          ) : assessmentSubmitted ? (
            // Show completion message when assessment was just submitted
            <div className="text-center py-12">
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-green-800 mb-2">Assessment Completed!</h2>
                <p className="text-gray-600 mb-4">You have done your assessment successfully.</p>
                <p className="text-gray-500 text-sm">The assessment has been sent to the manager for review.</p>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
                <h3 className="font-semibold text-blue-900 mb-2">What happens next?</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Manager will review your assessment</li>
                  <li>• You will be notified of the decision</li>
                  <li>• No further action required from you</li>
                </ul>
              </div>
            </div>
          ) : (
            // Show assessment tabs when not submitted and not already completed
            <Tabs value={activeTab}>
              <TabsHeader
                className="rounded-none border-b border-blue-gray-50 bg-transparent p-0"
                indicatorProps={{
                  className: "bg-transparent border-b-2 border-gray-900 shadow-none rounded-none",
                }}
              >
                {data.map(({ label, value }) => (
                  <Tab
                    key={value}
                    value={value}
                    onClick={() => setActiveTab(value)}
                    className={activeTab === value ? "text-gray-900" : ""}
                  >
                    {label}
                  </Tab>
                ))}
              </TabsHeader>
            <TabsBody>
              {data.map(({ value, desc }) => (
                <TabPanel key={value} value={value}>
                  <div className="mt-4">
                    <div className="bg-green-50 p-3 rounded-md mb-4">
                      <p className="text-sm text-green-800">
                        <strong>Taking assessment for:</strong> {selectedCase.fosterFather || selectedCase.caseInfo?.fatherName ?
                          `${selectedCase.fosterFather || selectedCase.caseInfo?.fatherName}${selectedCase.fosterMother || selectedCase.caseInfo?.motherName ? ` & ${selectedCase.fosterMother || selectedCase.caseInfo?.motherName}` : ''}`.trim()
                          : 'Unknown Parent'
                        }
                      </p>
                    </div>
                    {desc}
                  </div>
                </TabPanel>
              ))}
            </TabsBody>
          </Tabs>
            )}
          
          {/* Assessment Progress Indicator */}
          {assessmentStatus !== 'completed' && (
            <div className="mt-6 p-4 bg-gray-50 rounded-md">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Assessment Progress</h3>
              
              <div className="mb-4 p-3 bg-blue-50 rounded-md">
                <p className="text-sm text-blue-800 font-medium mb-2">
                  Assessment Progress: {completedTabs.size}/7 sections completed
                </p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${(completedTabs.size / 7) * 100}%` }}
                  ></div>
                </div>
                {!assessmentCompleted && (
                  <p className="text-xs text-blue-600 mt-2">
                    Complete all assessment sections to enable submit buttons
                  </p>
                )}
              </div>

              {/* Submission Message */}
              {submissionMessage && (
                <div className={`mb-4 p-3 rounded-md ${
                  submissionMessage.includes('Error') 
                    ? 'bg-red-100 text-red-800 border border-red-300' 
                    : 'bg-green-100 text-green-800 border border-green-300'
                }`}>
                  <p className="text-sm">{submissionMessage}</p>
                </div>
              )}

              <div className="flex gap-4 justify-center flex-wrap">
                {/* PDF Generation Buttons and Submit Action Buttons - Only show when assessment is completed and not submitted */}
                {assessmentCompleted && !assessmentSubmitted && assessmentStatus !== 'completed' && (
                  <>
                    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl mx-auto mb-6">
                      <button
                        className="btn btn-info flex-1"
                        onClick={() => {
                          const previewPayload = {
                            adoptiveParentId: selectedCase?._id || 'N/A',
                            staffName: 'Medhanit Getaneh',
                            staffId: 'SW1275',
                            submittedAt: new Date().toISOString(),
                            assessmentDate: new Date().toISOString(),
                            status: 'completed',
                            assessmentType: 'Comprehensive_Assessment',
                            socialWorkerRecommendation: '',
                            additionalNotes: '',
                            action: 'preview',
                            assessmentData: assessmentData,
                            caseInfo: selectedCase ? {
                              fatherName: selectedCase.fosterFather || selectedCase.caseInfo?.fatherName || 'N/A',
                              motherName: selectedCase.fosterMother || selectedCase.caseInfo?.motherName || 'N/A',
                              email: selectedCase.email || selectedCase.caseInfo?.email || 'N/A',
                              phone: selectedCase.fatherPhoneNumber || selectedCase.motherPhoneNumber || selectedCase.caseInfo?.phone || 'N/A'
                            } : {
                              fatherName: 'N/A',
                              motherName: 'N/A',
                              email: 'N/A',
                              phone: 'N/A'
                            }
                          };
                          generateAssessmentPDF(previewPayload, 'preview');
                        }}
                      >
                        Convert to PDF
                      </button>
                      <button
                        className="btn btn-secondary flex-1"
                        onClick={() => {
                          const downloadPayload = {
                            adoptiveParentId: selectedCase?._id || 'N/A',
                            staffName: 'Medhanit Getaneh',
                            staffId: 'SW1275',
                            submittedAt: new Date().toISOString(),
                            assessmentDate: new Date().toISOString(),
                            status: 'completed',
                            assessmentType: 'Comprehensive_Assessment',
                            socialWorkerRecommendation: '',
                            additionalNotes: '',
                            action: 'download',
                            assessmentData: assessmentData,
                            caseInfo: selectedCase ? {
                              fatherName: selectedCase.fosterFather || selectedCase.caseInfo?.fatherName || 'N/A',
                              motherName: selectedCase.fosterMother || selectedCase.caseInfo?.motherName || 'N/A',
                              email: selectedCase.email || selectedCase.caseInfo?.email || 'N/A',
                              phone: selectedCase.fatherPhoneNumber || selectedCase.motherPhoneNumber || selectedCase.caseInfo?.phone || 'N/A'
                            } : {
                              fatherName: 'N/A',
                              motherName: 'N/A',
                              email: 'N/A',
                              phone: 'N/A'
                            }
                          };
                          downloadAssessmentPDF(downloadPayload);
                        }}
                      >
                        Download PDF
                      </button>
                    </div>

                    {/* Submit Action Buttons - Moved to Bottom */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl mx-auto">
                      <button
                        className="btn btn-success flex-1 min-w-0"
                        onClick={() => handleAssessmentSubmit('approve')}
                        disabled={submitting}
                        style={{ 
                          padding: '14px 20px',
                          fontSize: '15px',
                          fontWeight: 'bold',
                          minHeight: '60px',
                          backgroundColor: submitting ? '#6c757d' : '#28a745',
                          borderColor: submitting ? '#6c757d' : '#28a745',
                          whiteSpace: 'normal',
                          wordWrap: 'break-word',
                          lineHeight: '1.2',
                          textAlign: 'center',
                          cursor: submitting ? 'not-allowed' : 'pointer'
                        }}
                      >
                        {submitting ? 'Saving…' : 'Save and Approve'}
                      </button>
                      <button
                        className="btn btn-danger flex-1 min-w-0"
                        onClick={() => handleAssessmentSubmit('deny')}
                        disabled={submitting}
                        style={{ 
                          padding: '14px 20px',
                          fontSize: '15px',
                          fontWeight: 'bold',
                          minHeight: '60px',
                          backgroundColor: submitting ? '#6c757d' : '#dc3545',
                          borderColor: submitting ? '#6c757d' : '#dc3545',
                          whiteSpace: 'normal',
                          wordWrap: 'break-word',
                          lineHeight: '1.2',
                          textAlign: 'center',
                          cursor: submitting ? 'not-allowed' : 'pointer'
                        }}
                      >
                        {submitting ? 'Saving…' : 'Save and Deny'}
                      </button>
                    </div>
                  </>
                )}
              </div>
              
              <p className="text-xs text-gray-600 text-center mt-3">
                {assessmentCompleted 
                  ? '✅ Assessment complete! Choose Approve or Deny to send to manager for final review.'
                  : completedTabs.size > 0
                    ? `📝 Assessment in progress (${completedTabs.size}/7 sections). Save Progress to continue later.`
                    : '📝 Start completing assessment sections. Save Progress button will appear when you begin.'
                }
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-center py-8">
            <p className="text-gray-500">Please select a case to start assessment.</p>
          </div>
        </div>
      )}
      
      {/* Next Assessment Button - Always visible when assessment is in progress */}
      {Object.keys(assessmentData).length > 0 && !assessmentCompleted && (
        <div className="mt-4 p-4">
          <button
            onClick={() => {
              // Save current progress first
              handleSaveProgress();
              // Then navigate to next assessment tab
              const tabs = ["Mental Health Information", "Psychological wellbeing", "Family Related Information", "Medical Issues", "Financial Information", "Legal Information"];
              const currentIndex = tabs.indexOf(activeTab);
              if (currentIndex < tabs.length - 1) {
                const nextTab = tabs[currentIndex + 1];
                setActiveTab(nextTab);
                showToast(`Moving to ${nextTab}`, 'success', 2000);
              } else {
                showToast('Already at the last assessment tab', 'info', 2000);
              }
            }}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Next Assessment →
          </button>
        </div>
      )}
    </div>
  );
};

export default Comp_Client_assessment;
