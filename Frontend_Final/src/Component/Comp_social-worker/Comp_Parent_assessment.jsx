import React from "react";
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
import { showToast } from "../../Toast";
import { useNavigate } from "react-router-dom";

const Comp_Parent_assessment = () => {
  const initialActiveTab = "Medical_issue"; // Set default active tab
  const [activeTab, setActiveTab] = React.useState(initialActiveTab);
  const [assessmentData, setAssessmentData] = React.useState({});
  const [allTabsCompleted, setAllTabsCompleted] = React.useState(false);
  const [currentStep, setCurrentStep] = React.useState(1);
  const navigate = useNavigate();

  // Load saved assessment data from localStorage on component mount
  React.useEffect(() => {
    const savedAssessmentData = localStorage.getItem('socialWorkerAssessmentData');
    const savedActiveTab = localStorage.getItem('socialWorkerAssessmentActiveTab');
    const savedCurrentStep = localStorage.getItem('socialWorkerAssessmentCurrentStep');
    
    if (savedAssessmentData) {
      try {
        const parsedData = JSON.parse(savedAssessmentData);
        setAssessmentData(parsedData);
        console.log('Loaded saved assessment data:', parsedData);
      } catch (error) {
        console.error('Error loading saved assessment data:', error);
      }
    }
    
    if (savedActiveTab) {
      setActiveTab(savedActiveTab);
    }
    
    if (savedCurrentStep) {
      setCurrentStep(parseInt(savedCurrentStep));
    }
  }, []);

  // Save assessment data to localStorage whenever it changes
  React.useEffect(() => {
    if (Object.keys(assessmentData).length > 0) {
      localStorage.setItem('socialWorkerAssessmentData', JSON.stringify(assessmentData));
      console.log('Saved assessment data to localStorage:', assessmentData);
    }
  }, [assessmentData]);

  // Save active tab and current step to localStorage
  React.useEffect(() => {
    localStorage.setItem('socialWorkerAssessmentActiveTab', activeTab);
  }, [activeTab]);

  React.useEffect(() => {
    localStorage.setItem('socialWorkerAssessmentCurrentStep', currentStep.toString());
  }, [currentStep]);

  // Assessment order for navigation
  const assessmentOrder = [
    "Medical_issue",
    "Mental Health Information ",
    "Psychological wellbeing",
    "Family Related Information",
    "Employment Status",
    "Financial Information",
    "Legal Information"
  ];

  // Function to handle Next button click
  const handleNextAssessment = () => {
    const currentIndex = assessmentOrder.indexOf(activeTab);
    if (currentIndex < assessmentOrder.length - 1) {
      const nextTab = assessmentOrder[currentIndex + 1];
      setActiveTab(nextTab);
      setCurrentStep(currentIndex + 2); // +2 because steps are 1-indexed
    }
  };

  // Function to collect all assessment data from all 7 tabs
  const collectAllAssessmentData = () => {
    const allData = {
      medical_issues: assessmentData.medical_issues || {},
      mental_health: assessmentData.mental_health || {},
      psychological_wellbeing: assessmentData.psychological_wellbeing || {},
      family_info: assessmentData.family_info || {},
      employment_status: assessmentData.employment_status || {},
      financial_info: assessmentData.financial_info || {},
      legal_info: assessmentData.legal_info || {},
      completed_at: new Date().toISOString(),
      social_worker_id: localStorage.getItem('userId'), // Get current social worker ID
      assessment_type: 'parent_assessment'
    };
    return allData;
  };

  // Function to clear all assessment data from localStorage
  const clearAssessmentData = () => {
    localStorage.removeItem('socialWorkerAssessmentData');
    localStorage.removeItem('socialWorkerAssessmentActiveTab');
    localStorage.removeItem('socialWorkerAssessmentCurrentStep');
    setAssessmentData({});
    setActiveTab("Medical_issue");
    setCurrentStep(1);
    showToast("Assessment data cleared", "success");
  };

  // Function to handle Deny & Send to Manager
  const handleDenyAndSend = async () => {
    const allData = collectAllAssessmentData();
    
    // Check if all 7 tabs are completed
    const tabsCompleted = Object.keys(allData).filter(key => 
      key !== 'completed_at' && key !== 'social_worker_id' && key !== 'assessment_type'
    ).length === 7;
    
    if (!tabsCompleted) {
      showToast("Please complete all 7 assessment sections before denying", "error");
      return;
    }

    // Create assessment document with DENIED status
    const assessmentDocument = {
      ...allData,
      status: 'DENIED',
      reviewed_by: localStorage.getItem('userId'),
      reviewed_at: new Date().toISOString(),
      sent_to_manager: true,
      manager_action_required: true
    };

    try {
      const response = await fetch('http://localhost:3000/marefiya/api/socialWorker/Send_Assessment_To_Manager', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(assessmentDocument)
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('Assessment sent to manager successfully:', result);
        showToast("Assessment denied and sent to manager", "success");
        
        // Clear localStorage after successful submission
        clearAssessmentData();
        
        // Redirect back to dashboard
        navigate('/social-worker-dashboard');
      } else {
        throw new Error('Failed to send assessment to manager');
      }
    } catch (error) {
      console.error('Error sending assessment to manager:', error);
      showToast("Error sending assessment to manager. Please try again.", "error");
    }
  };

  // Function to handle Approve & Send to Manager
  const handleApproveAndSend = async () => {
    const allData = collectAllAssessmentData();
    
    // Check if all 7 tabs are completed
    const tabsCompleted = Object.keys(allData).filter(key => 
      key !== 'completed_at' && key !== 'social_worker_id' && key !== 'assessment_type'
    ).length === 7;
    
    if (!tabsCompleted) {
      showToast("Please complete all 7 assessment sections before approving", "error");
      return;
    }

    // Create assessment document with APPROVED status
    const assessmentDocument = {
      ...allData,
      status: 'APPROVED',
      reviewed_by: localStorage.getItem('userId'),
      reviewed_at: new Date().toISOString(),
      sent_to_manager: true,
      manager_action_required: false,
      next_steps: 'Ready for case processing'
    };

    try {
      const response = await fetch('http://localhost:3000/marefiya/api/socialWorker/Approve_Assessment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(assessmentDocument)
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('Assessment approved and sent to manager successfully:', result);
        showToast("Assessment approved and sent to manager", "success");
        
        // Clear localStorage after successful submission
        clearAssessmentData();
        
        // Redirect back to dashboard
        navigate('/social-worker-dashboard');
      } else {
        throw new Error('Failed to approve assessment');
      }
    } catch (error) {
      console.error('Error approving assessment:', error);
      showToast("Error approving assessment. Please try again.", "error");
    }
  };

  const data = [
    {
      label: "Medical Issues (1/7)",
      value: "Medical_issue",
      desc: (<Medical_issue 
        onDataChange={(data) => setAssessmentData(prev => ({...prev, medical_issues: data}))} 
        onNext={handleNextAssessment}
        currentStep={assessmentOrder.indexOf("Medical_issue") + 1}
        totalSteps={7}
      />)
    },
    {
      label: "Mental Health Information (2/7)",
      value: "Mental Health Information ",
      desc:(<Mental_Health_Information 
        onDataChange={(data) => setAssessmentData(prev => ({...prev, mental_health: data}))} 
        onNext={handleNextAssessment}
        currentStep={assessmentOrder.indexOf("Mental Health Information ") + 1}
        totalSteps={7}
      />)
       ,
    },
   
    {
      label: "Psychological wellbeing (3/7)",
      value: "Psychological wellbeing",
      desc:(<Psychological_wellbeing 
        onDataChange={(data) => setAssessmentData(prev => ({...prev, psychological_wellbeing: data}))} 
        onNext={handleNextAssessment}
        currentStep={assessmentOrder.indexOf("Psychological wellbeing") + 1}
        totalSteps={7}
      />)
    },
    {
      label: "Family Related Information (4/7)",
      value: "Family Related Information",
      desc:(<Family_related_info 
        onDataChange={(data) => setAssessmentData(prev => ({...prev, family_info: data}))} 
        onNext={handleNextAssessment}
        currentStep={assessmentOrder.indexOf("Family Related Information") + 1}
        totalSteps={7}
      />)
    },
    {
      label: "Employment Status (5/7)",
      value: "Employment Status",
      desc: (<Employment_status 
        onDataChange={(data) => setAssessmentData(prev => ({...prev, employment_status: data}))} 
        onNext={handleNextAssessment}
        currentStep={assessmentOrder.indexOf("Employment Status") + 1}
        totalSteps={7}
      />)
    },
    {
      label: "Financial Information (6/7)",
      value: "Financial Information",
      desc:(<Fainancial_information 
        onDataChange={(data) => setAssessmentData(prev => ({...prev, financial_info: data}))} 
        onNext={handleNextAssessment}
        currentStep={assessmentOrder.indexOf("Financial Information") + 1}
        totalSteps={7}
      />)
    },
    {
      label: "Legal Information (7/7)",
      value: "Legal Information",
      desc: (<Legal_information 
        onDataChange={(data) => setAssessmentData(prev => ({...prev, legal_info: data}))} 
        onNext={handleNextAssessment}
        currentStep={assessmentOrder.indexOf("Legal Information") + 1}
        totalSteps={7}
      />)
    },
  
  ];

  return (
    <div className="w-[60%] ml-[27%] mt-[5%]">
      <Tabs value={activeTab}>
        <TabsHeader
          className="rounded-none border-b border-blue-gray-50 bg-transparent p-0"
          indicatorProps={{
            className:
              "bg-transparent border-b-2 border-gray-900 shadow-none rounded-none",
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
              {desc}
            </TabPanel>
          ))}
        </TabsBody>
      </Tabs>
      
      {/* Action Buttons Section */}
      <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Assessment Actions</h3>
        <div className="flex gap-4 mb-4">
          <button
            onClick={handleDenyAndSend}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
          >
            Deny & Save & Send to Manager
          </button>
          <button
            onClick={handleApproveAndSend}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
          >
            Approve & Save & Send to Manager
          </button>
        </div>
        <div className="flex gap-4">
          <button
            onClick={clearAssessmentData}
            className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
          >
            Clear All Data
          </button>
        </div>
        <p className="mt-4 text-sm text-gray-600">
          Note: All 7 assessment sections must be completed before submitting. This will save all answers as one document and send to the manager for review. Assessment data is automatically saved and will persist even after logout/login.
        </p>
      </div>
    </div>
  );
};

export default Comp_Parent_assessment;