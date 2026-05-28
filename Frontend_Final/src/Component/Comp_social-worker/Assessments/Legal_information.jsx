import React, { useState, useEffect } from 'react';
import { showToast } from '../../Toast';

const Legal_information = ({ onDataChange, onNext, currentStep, totalSteps }) => {
  const [selectedOptions, setSelectedOptions] = useState({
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
    'yes-11': false, 'no-11': false,
  });
  const [details, setDetails] = useState({ 
    '1': '', 
    '2': '', 
    '3': '', 
    '4': '', 
    '5': '', 
    '6': '', 
    '7': '', 
    '8': '', 
    '9': '', 
    '10': '', 
    '11': '' 
  });

  // Notify parent component when data changes
  React.useEffect(() => {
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
    const questionNumber = name.slice(4); // Extract question number (e.g., "1", "2", "3")
    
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
    const questionNumber = id.slice(8); // Extract question number from "details-1", "details-2", etc.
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
        assessmentType: 'Legal_Information',
        responses: {
          selectedOptions: selectedOptions,
          details: details
        },
        assessmentDate: new Date().toISOString(),
        status: 'completed'
      };
      
      // Save to backend database
      const response = await fetch('http://localhost:3000/marefiya/api/socialWorker/Create_Assessment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(assessmentData)
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('Assessment saved to database:', result);
        
        // Show success message
        showToast('Legal information assessment data saved!', 'success', 3000);
        
        // Update parent assessment progress instead of navigating away
        if (window.updateAssessmentData) {
          const assessmentData = {
            'Legal_Information': {
              selectedOptions: selectedOptions,
              details: details,
              completed: true,
              timestamp: new Date().toISOString()
            }
          };
          window.updateAssessmentData('Legal_Information', assessmentData['Legal_Information']);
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
        });
        setDetails({ 
          '1': '', 
          '2': '', 
          '3': '', 
          '4': '', 
          '5': '', 
          '6': '', 
          '7': '' 
        });
        
      } else {
        throw new Error('Failed to save assessment to database');
      }
      
    } catch (error) {
      console.error('Error submitting assessment:', error);
      showToast('Error submitting assessment. Please try again.', 'error', 4000);
    }
  };

  return (
    <div className="">
      <h2>Legal Information </h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="font-medium block mb-2">
          Are you currently involved in any legal proceedings or litigation?          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-1"
                name="yes-1"
                value="Yes-1"
                checked={selectedOptions['yes-1']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="no-1"
                name="no-1"
                value="no-1"
                checked={selectedOptions['no-1']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-1'] && ( // Conditionally render detail input for "Yes" (medical)
            <div className="mt-2">
              <label htmlFor="details-1">Please specify the legal proceedings:</label>
              <textarea
                id="details-1"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['1']} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>
       
        <div className="mb-4">
          <label className="font-medium block mb-2">
          Have you ever been convicted of a crime or faced legal consequences in the past?          </label>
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
              <label htmlFor="details-2"> please provide details:</label>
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
          Are you currently under any legal obligations or restrictions (e.g., probation, restraining orders)?          </label>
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
          {selectedOptions['yes-3'] && ( // Conditionally render detail input for "Yes" (medical)
            <div className="mt-2">
              <label htmlFor="details-3"> please provide details:</label>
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
          Have you experienced any instances of legal discrimination or violations of your rights?          </label>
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
          {selectedOptions['yes-4'] && ( // Conditionally render detail input for "Yes" (medical)
            <div className="mt-2">
              <label htmlFor="details-4">Please specify the discrimination:</label>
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

        <div className="mb-4">
          <label className="font-medium block mb-2">
          Are you familiar with your legal rights and responsibilities in your specific jurisdiction?          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-5"
                name="yes-5"
                value="yes-5"
                checked={selectedOptions['yes-5']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="no-5"
                name="no-5"
                value="no-5"
                checked={selectedOptions['no-5']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-5'] && ( // Conditionally render detail input for "Yes" (medical)
            <div className="mt-2">
              <label htmlFor="details-5">Please specify your knowledge:</label>
              <textarea
                id="details-5"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['5']} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>

        <div className="mb-4">
          <label className="font-medium block mb-2">
          Are there any pending legal matters or potential legal issues that you are concerned about?           </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-6"
                name="yes-6"
                value="yes-6"
                checked={selectedOptions['yes-6']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="no-6"
                name="no-6"
                value="no-6"
                checked={selectedOptions['no-6']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-6'] && ( // Conditionally render detail input for "Yes" (medical)
            <div className="mt-2">
              <label htmlFor="details-6">Please specify the legal matters:</label>
              <textarea
                id="details-6"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['6']} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>
    

        <div className="mb-4">
          <label className="font-medium block mb-2">
          Do you have any questions or concerns regarding your legal rights or responsibilities?          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-7"
                name="yes-7"
                value="yes-7"
                checked={selectedOptions['yes-7']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="no-7"
                name="no-7"
                value="no-7"
                checked={selectedOptions['no-7']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-7'] && ( // Conditionally render detail input for "Yes" (medical)
            <div className="mt-2">
              <label htmlFor="details-7">Please specify your concerns:</label>
              <textarea
                id="details-7"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['7']} // Set value from state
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

export default Legal_information;
