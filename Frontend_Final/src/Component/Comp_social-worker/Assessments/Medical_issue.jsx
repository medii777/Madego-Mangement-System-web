import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import { useNavigate } from 'react-router-dom';
import { showToast } from '../../Toast';

const Medical_issue = ({ onDataChange, onNext, currentStep, totalSteps }) => {
  const navigate = useNavigate();
  const [selectedOptions, setSelectedOptions] = useState({
    'yes-2': false,
    'no-2': false,
    'yes-3': false,
    'no-3': false,
    'yes-4': false,
    'no-4': false,
  }); // Track the state of each checkbox
  const [details, setDetails] = useState({ 
    '2': '', 
    '3': '', 
    '4': ''
  });

  // Notify parent component when data changes
  useEffect(() => {
    if (onDataChange) {
      const currentData = {
        selectedOptions,
        details
      };
      onDataChange(currentData);
    }
  }, [selectedOptions, details, onDataChange]);

  const handleCheckboxChange = (event) => {
    const { name, checked } = event.target;
    
    // Handle mutually exclusive options for each question
    const questionNumber = name.slice(4); // Extract question number (e.g., "2", "3", "4")
    
    if (checked) {
      // If checking "yes", uncheck "no" and vice versa, but preserve all other checkboxes
      const oppositeOption = name.startsWith('yes-') ? `no-${questionNumber}` : `yes-${questionNumber}`;
      
      setSelectedOptions(prev => {
        // Create a new state that preserves all existing checkboxes except the opposite option
        const newState = { ...prev };
        newState[name] = true;
        newState[oppositeOption] = false;
        return newState;
      });
      
      // Clear details only for this specific question if "no" is selected
      if (name.startsWith('no-')) {
        setDetails(prev => ({
          ...prev,
          [questionNumber]: ''
        }));
      }
    } else {
      // If unchecking, just set to false
      setSelectedOptions(prev => ({
        ...prev,
        [name]: false
      }));
    }
  };

  const handleDetailsChange = (event) => {
    const { id, value } = event.target;
    const questionNumber = id.slice(8); // Extract question number from "details-2", "details-3", etc.
    setDetails({ ...details, [questionNumber]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Get current user data from sessionStorage
      const staffId = sessionStorage.getItem('staffId');
      const staffName = `${sessionStorage.getItem('firstName') || ''} ${sessionStorage.getItem('lastName') || ''}`.trim();
      const adoptiveParentId = sessionStorage.getItem('AdoptiveParentId');
      
      if (!staffId) {
        showToast('Missing staff information. Please log in again.', 'error', 4000);
        return;
      }
      
      // Prepare assessment data for database
      const assessmentData = {
        staffId: staffId,
        staffName: staffName,
        adoptiveParentId: adoptiveParentId,
        assessmentType: 'Medical_Issues',
        responses: {
          selectedOptions: selectedOptions,
          details: details,
          completed: true,
          timestamp: new Date().toISOString()
        }
      };
      
      // Update existing assessment document
      const response = await fetch('http://localhost:3000/marefiya/api/socialWorker/Update_Assessment', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(assessmentData)
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('Assessment saved to database:', result);
        
        // Show success message
        showToast('Medical Issues assessment data saved!', 'success', 3000);
        
        // Update parent assessment progress instead of navigating away
        if (window.updateAssessmentData) {
          const assessmentData = {
            'Medical_Issues': {
              selectedOptions: selectedOptions,
              details: details,
              completed: true,
              timestamp: new Date().toISOString()
            }
          };
          window.updateAssessmentData('Medical_Issues', assessmentData['Medical_Issues']);
        }
        
        // Clear form after successful submission with proper reset
        setSelectedOptions({
          'yes-1': false, 'no-1': false,
          'yes-2': false, 'no-2': false,
          'yes-3': false, 'no-3': false,
          'yes-4': false, 'no-4': false,
          'yes-5': false, 'no-5': false,
          'yes-6': false, 'no-6': false,
          'yes-7': false, 'no-7': false,
          'yes-8': false, 'no-8': false,
          'yes-9': false, 'no-9': false,
          'yes-10': false, 'no-10': false,
        });
        setDetails({ 
          '1': '', 
          '2': '', 
          '3': '', 
          '4': '', 
          '5': '', 
          '6': '', 
          '7': '', 
          '8': '', 
          '9': '', 
          '10': '' 
        });
        
      } else {
        throw new Error('Failed to save assessment to database');
      }
      
    } catch (error) {
      console.error('Error submitting assessment:', error);
      showToast('Error submitting assessment. Please try again.', 'error', 4000);
    }
  };

  const generatePDF = () => {
    const doc = new jsPDF();

    // Add the form data to the PDF
    doc.setFontSize(12);
    doc.text('Medical Issue', 20, 20);
    doc.text(`Do you have any chronic medical conditions? ${selectedOptions['yes-2'] ? 'Yes' : 'No'}`, 20, 30);
    if (selectedOptions['yes-2']) {
      doc.text(`Details: ${details['2']}`, 20, 40);
    }

    doc.text(`Are you currently taking any medications? ${selectedOptions['yes-3'] ? 'Yes' : 'No'}`, 20, 50);
    if (selectedOptions['yes-3']) {
      doc.text(`Medications: ${details['3']}`, 20, 60);
    }

    doc.text(`Have you had any major surgeries in past 5 years? ${selectedOptions['yes-4'] ? 'Yes' : 'No'}`, 20, 70);
    if (selectedOptions['yes-4']) {
      doc.text(`Surgeries: ${details['4']}`, 20, 80);
    }

    // Save the PDF
    doc.save('medical-issue.pdf');
  };

  return (
    <div className="">
      <h2>Medical Assessment</h2>
      <form className='mx-6' onSubmit={handleSubmit}>

        <div className="mb-4">
          <label className="font-medium block mb-2">
          Do you have any chronic medical conditions?
          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-2"
                name="yes-2"
                value="yes-2"
                checked={selectedOptions['yes-2']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="no-2"
                name="no-2"
                value="no-2"
                checked={selectedOptions['no-2']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-2'] && ( // Conditionally render detail input for "Yes" (medical)
            <div className="mt-2">
              <label htmlFor="details-2"> Please provide details:</label>
              <textarea
                id="details-2"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['2']} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>

        <div className="mb-4">
          <label className="font-medium block mb-2">
          Are you currently taking any medications?
          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-3"
                name="yes-3"
                value="yes-3"
                checked={selectedOptions['yes-3']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="no-3"
                name="no-3"
                value="no-3"
                checked={selectedOptions['no-3']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-3'] && ( // Conditionally render detail input for "Yes" (medications)
            <div className="mt-2">
              <label htmlFor="details-3"> Please list medications:</label>
              <textarea
                id="details-3"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['3']} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>

        <div className="mb-4">
          <label className="font-medium block mb-2">
          Have you had any major surgeries in the past 5 years?
          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-4"
                name="yes-4"
                value="yes-4"
                checked={selectedOptions['yes-4']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="no-4"
                name="no-4"
                value="no-4"
                checked={selectedOptions['no-4']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-4'] && ( // Conditionally render detail input for "Yes" (surgeries)
            <div className="mt-2">
              <label htmlFor="details-4">Please specify surgeries:</label>
              <textarea
                id="details-4"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['4']} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>
      </form>
      
      {/* Next Button Only */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex justify-center">
          <button
            onClick={() => {
              // Save current assessment data before navigating
              if (onDataChange) {
                const currentData = {
                  selectedOptions,
                  details,
                  completed: true,
                  timestamp: new Date().toISOString()
                };
                onDataChange(currentData);
              }
              
              // Call onNext to navigate to next assessment
              if (onNext) {
                onNext();
              }
            }}
            className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 active:scale-95 active:shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-300 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 ease-in-out"
          >
            Next Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Medical_issue;
