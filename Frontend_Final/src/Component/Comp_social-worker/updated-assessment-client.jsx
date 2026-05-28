// UPDATED SOCIAL WORKER ASSESSMENT CLIENT
// This uses the new comprehensive assessment schema

import React, { useState, useEffect } from 'react';
import { showToast } from "../../Component/Toast";

const UpdatedAssessmentClient = () => {
  // Assessment state
  const [assessment, setAssessment] = useState(null);
  const [currentAssessmentId, setCurrentAssessmentId] = useState(null);
  const [sections, setSections] = useState([]);
  const [completedSections, setCompletedSections] = useState(new Set());
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [selectedCase, setSelectedCase] = useState(null);
  const [assessmentData, setAssessmentData] = useState({});

  // Staff information from session
  const staffId = sessionStorage.getItem('staffId');
  const staffName = `${sessionStorage.getItem('firstName')} ${sessionStorage.getItem('lastName')}`;

  // Initialize assessment sections
  useEffect(() => {
    const initialSections = [
      {
        sectionName: 'Mental Health Information',
        sectionOrder: 1,
        questions: [
          { questionId: 'mh1', questionText: 'How would you describe your overall mental health?', answer: '', details: '' },
          { questionId: 'mh2', questionText: 'Have you experienced any mental health conditions?', answer: '', details: '' },
          { questionId: 'mh3', questionText: 'Are you currently taking any mental health medications?', answer: '', details: '' },
          { questionId: 'mh4', questionText: 'Do you have a history of depression or anxiety?', answer: '', details: '' },
          { questionId: 'mh5', questionText: 'How do you handle stress?', answer: '', details: '' }
        ],
        completed: false,
        completedAt: null,
        score: 0
      },
      {
        sectionName: 'Psychological wellbeing',
        sectionOrder: 2,
        questions: [
          { questionId: 'pw1', questionText: 'Do you feel emotionally stable?', answer: '', details: '' },
          { questionId: 'pw2', questionText: 'How do you cope with emotional challenges?', answer: '', details: 'jkij' },
          { questionId: 'pw3', questionText: 'Do you have any psychological trauma?', answer: '', details: '' },
          { questionId: 'pw4', questionText: 'Are you comfortable discussing your feelings?', answer: '', details: '' },
          { questionId: 'pw5', questionText: 'Do you have healthy coping mechanisms?', answer: '', details: '' }
        ],
        completed: false,
        completedAt: null,
        score: 0
      },
      {
        sectionName: 'Family Related Information',
        sectionOrder: 3,
        questions: [
          { questionId: 'fr1', questionText: 'Are you currently married?', answer: '', details: '' },
          { questionId: 'fr2', questionText: 'Do you have children?', answer: '', details: '' },
          { questionId: 'fr3', questionText: 'How is your relationship with your family?', answer: '', details: '' },
          { questionId: 'fr4', questionText: 'Do you have a stable family environment?', answer: '', details: '' },
          { questionId: 'fr5', questionText: 'Are there any family conflicts?', answer: '', details: '' }
        ],
        completed: false,
        completedAt: null,
        score: 0
      },
      {
        sectionName: 'Employment Status',
        sectionOrder: 4,
        questions: [
          { questionId: 'es1', questionText: 'Are you currently employed?', answer: '', details: '' },
          { questionId: 'es2', questionText: 'What is your occupation?', answer: '', details: '' },
          { questionId: 'es3', questionText: 'How long have you been in your current job?', answer: '', details: '' },
          { questionId: 'es4', questionText: 'Is your income stable?', answer: '', details: '' },
          { questionId: 'es5', questionText: 'Are you satisfied with your employment?', answer: '', details: '' }
        ],
        completed: false,
        completedAt: null,
        score: 0
      },
      {
        sectionName: 'Financial Information',
        sectionOrder: 5,
        questions: [
          { questionId: 'fi1', questionText: 'Do you have a stable income?', answer: '', details: '' },
          { questionId: 'fi2', questionText: 'Do you have savings?', answer: '', details: '' },
          { questionId: 'fi3', questionText: 'Do you have any debts?', answer: '', details: '' },
          { questionId: 'fi4', questionText: 'Can you afford to support a child?', answer: '', details: '' },
          { questionId: 'fi5', questionText: 'Do you have financial planning?', answer: '', details: '' }
        ],
        completed: false,
        completedAt: null,
        score: 0
      },
      {
        sectionName: 'Legal Information',
        sectionOrder: 6,
        questions: [
          { questionId: 'li1', questionText: 'Have you ever been convicted of a crime?', answer: '', details: '' },
          { questionId: 'li2', questionText: 'Do you have any legal issues?', answer: '', details: '' },
          { questionId: 'li3', questionText: 'Are you involved in any legal proceedings?', answer: '', details: '' },
          { questionId: 'li4', questionText: 'Do you understand legal responsibilities?', answer: '', details: '' },
          { questionId: 'li5', questionText: 'Are you willing to undergo background checks?', answer: '', details: '' }
        ],
        completed: false,
        completedAt: null,
        score: 0
      },
      {
        sectionName: 'Medical Issues',
        sectionOrder: 7,
        questions: [
          { questionId: 'mi1', questionText: 'Do you have any chronic medical conditions?', answer: '', details: '' },
          { questionId: 'mi2', questionText: 'Are you taking any medications?', answer: '', details: '' },
          { questionId: 'mi3', questionText: 'Do you have regular medical check-ups?', answer: '', details: '' },
          { questionId: 'mi4', questionText: 'Do you have health insurance?', answer: '', details: '' },
          { questionId: 'mi5', questionText: 'Are you physically healthy?', answer: '', details: '' }
        ],
        completed: false,
        completedAt: null,
        score: 0
      }
    ];

    setSections(initialSections);
  }, []);

  // Fetch cases
  useEffect(() => {
    const fetchCases = async () => {
      try {
        const response = await fetch('http://localhost:3000/marefiya/api/orphanageManager/getAdoptiveParent');
        if (response.ok) {
          const data = await response.json();
          setSelectedCase(data[0]); // Select first case by default
        }
      } catch (error) {
        console.error('Error fetching cases:', error);
      }
    };

    fetchCases();
  }, []);

  // Update question answer
  const updateQuestionAnswer = (sectionName, questionId, questionText, answer, details = '') => {
    setSections(prevSections => 
      prevSections.map(section => {
        if (section.sectionName === sectionName) {
          const updatedQuestions = section.questions.map(q => 
            q.questionId === questionId 
              ? { ...q, answer, details, answeredAt: new Date() }
              : q
          );
          
          // Check if section is complete
          const allAnswered = updatedQuestions.every(q => q.answer !== '');
          const completed = allAnswered && updatedQuestions.length > 0;
          
          return {
            ...section,
            questions: updatedQuestions,
            completed,
            completedAt: completed ? new Date() : null,
            score: completed ? 100 : 0
          };
        }
        return section;
      })
    );
  };

  // Create comprehensive assessment
  const createAssessment = async () => {
    if (!selectedCase) {
      showToast('Please select a case', 'error');
      return;
    }

    try {
      const assessmentId = `ASSESS_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      setCurrentAssessmentId(assessmentId);

      const response = await fetch('http://localhost:3000/marefiya/api/manager/createAssessment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assessmentId,
          adoptiveParentId: selectedCase._id,
          staffId,
          staffName,
          assessmentType: 'Comprehensive_Assessment',
          sections: sections
        })
      });

      const result = await response.json();
      
      if (response.ok && result.success) {
        setAssessment(result.data);
        showToast('Assessment created successfully!', 'success');
      } else {
        showToast(`Error: ${result.message}`, 'error');
      }
    } catch (error) {
      console.error('Error creating assessment:', error);
      showToast('Error creating assessment', 'error');
    }
  };

  // Update question answer in backend
  const updateQuestionAnswerInBackend = async (sectionName, questionId, questionText, answer, details) => {
    if (!currentAssessmentId) return;

    try {
      const response = await fetch(`http://localhost:3000/marefiya/api/manager/updateQuestionAnswer/${currentAssessmentId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sectionName,
          questionId,
          questionText,
          answer,
          details
        })
      });

      const result = await response.json();
      
      if (!response.ok || !result.success) {
        console.error('Failed to update question answer:', result.message);
      }
    } catch (error) {
      console.error('Error updating question answer:', error);
    }
  };

  // Complete section in backend
  const completeSectionInBackend = async (sectionName) => {
    if (!currentAssessmentId) return;

    try {
      const response = await fetch(`http://localhost:3000/marefiya/api/manager/completeSection/${currentAssessmentId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sectionName
        })
      });

      const result = await response.json();
      
      if (response.ok && result.success) {
        setAssessment(result.data);
      }
    } catch (error) {
      console.error('Error completing section:', error);
    }
  };

  // Handle question answer change
  const handleAnswerChange = (sectionName, questionId, questionText, answer, details) => {
    updateQuestionAnswer(sectionName, questionId, questionText, answer, details);
    updateQuestionAnswerInBackend(sectionName, questionId, questionText, answer, details);
  };

  // Handle section completion
  const handleSectionComplete = (sectionName) => {
    completeSectionInBackend(sectionName);
  };

  // Submit assessment to manager
  const submitAssessmentToManager = async (action) => {
    if (!currentAssessmentId) {
      showToast('Please create an assessment first', 'error');
      return;
    }

    const completedCount = sections.filter(s => s.completed).length;
    if (completedCount < 7) {
      showToast(`Please complete all sections first (${completedCount}/7 completed)`, 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`http://localhost:3000/marefiya/api/manager/submitAssessment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assessmentId: currentAssessmentId,
          action,
          comments: `Assessment ${action}d by ${staffName}`
        })
      });

      const result = await response.json();
      
      if (response.ok && result.success) {
        showToast(`Assessment ${action}d successfully! PDF sent to manager`, 'success');
        
        // Redirect to manager assessment page
        setTimeout(() => {
          window.location.href = '/Manager_Assessment';
        }, 2000);
      } else {
        showToast(`Error: ${result.message}`, 'error');
      }
    } catch (error) {
      console.error('Error submitting assessment:', error);
      showToast('Error submitting assessment', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Render question component
  const renderQuestion = (sectionName, question) => (
    <div key={question.questionId} className="mb-4 p-3 bg-gray-50 rounded">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {question.questionText}
      </label>
      
      <div className="flex items-center gap-4 mb-2">
        <label className="flex items-center">
          <input
            type="radio"
            name={`${sectionName}-${question.questionId}`}
            value="YES"
            checked={question.answer === 'YES'}
            onChange={(e) => handleAnswerChange(
              sectionName, 
              question.questionId, 
              question.questionText, 
              e.target.value, 
              question.details
            )}
            className="mr-2"
          />
          <span className="text-green-600 font-medium">YES</span>
        </label>
        
        <label className="flex items-center">
          <input
            type="radio"
            name={`${sectionName}-${question.questionId}`}
            value="NO"
            checked={question.answer === 'NO'}
            onChange={(e) => handleAnswerChange(
              sectionName, 
              question.questionId, 
              question.questionText, 
              e.target.value, 
              question.details
            )}
            className="mr-2"
          />
          <span className="text-red-600 font-medium">NO</span>
        </label>
      </div>
      
      <textarea
        placeholder="Additional details (optional)"
        value={question.details}
        onChange={(e) => handleAnswerChange(
          sectionName, 
          question.questionId, 
          question.questionText, 
          question.answer, 
          e.target.value
        )}
        className="w-full p-2 border border-gray-300 rounded-md text-sm"
        rows="2"
      />
    </div>
  );

  // Render section component
  const renderSection = (section) => (
    <div key={section.sectionName} className="mb-6 p-4 bg-white rounded-lg shadow">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          {section.sectionOrder}. {section.sectionName}
        </h3>
        <div className="flex items-center gap-2">
          {section.completed ? (
            <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm font-medium">
              Completed
            </span>
          ) : (
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm font-medium">
              In Progress
            </span>
          )}
        </div>
      </div>
      
      {section.questions.map(question => renderQuestion(section.sectionName, question))}
      
      {section.completed && (
        <div className="mt-4 p-3 bg-green-50 rounded border border-green-200">
          <p className="text-sm text-green-800">
            Section completed on {section.completedAt ? new Date(section.completedAt).toLocaleString() : 'Unknown'}
          </p>
        </div>
      )}
    </div>
  );

  return (
    <div className="w-[60%] ml-[27%] mt-[5%]">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">Comprehensive Assessment</h2>
        
        {/* Case Selection */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Case/Adoptive Parent:
          </label>
          <select
            value={selectedCase?._id || ''}
            onChange={(e) => {
              const caseData = JSON.parse(e.target.value);
              setSelectedCase(caseData);
            }}
            className="w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="">Select a case...</option>
            {/* Cases would be populated here */}
          </select>
        </div>

        {/* Create Assessment Button */}
        {!currentAssessmentId && (
          <button
            onClick={createAssessment}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
          >
            Create Assessment
          </button>
        )}

        {/* Assessment Progress */}
        {currentAssessmentId && (
          <div className="mb-4 p-4 bg-blue-50 rounded">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Assessment Progress</span>
              <span>{sections.filter(s => s.completed).length}/7 sections completed</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                style={{ width: `${(sections.filter(s => s.completed).length / 7) * 100}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* Assessment Sections */}
      {currentAssessmentId && sections.map(section => renderSection(section))}

      {/* Submit Buttons */}
      {currentAssessmentId && sections.filter(s => s.completed).length === 7 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Submit Assessment to Manager</h3>
          <div className="flex gap-4">
            <button
              onClick={() => submitAssessmentToManager('approve')}
              disabled={isSubmitting}
              className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Approve and Send to Manager'}
            </button>
            <button
              onClick={() => submitAssessmentToManager('deny')}
              disabled={isSubmitting}
              className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Deny and Send to Manager'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpdatedAssessmentClient;
