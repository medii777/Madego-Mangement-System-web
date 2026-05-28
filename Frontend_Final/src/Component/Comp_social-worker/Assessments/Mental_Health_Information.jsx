import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { showToast } from '../../Toast';

const Mental_Health_Information = ({ onDataChange, onNext, currentStep, totalSteps }) => {
  const navigate = useNavigate();
  const hasInteracted = useRef(false);
  const [selectedOptions, setSelectedOptions] = useState({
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

  // Notify parent component when data changes (skip initial mount)
  React.useEffect(() => {
    if (!hasInteracted.current) return;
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
    hasInteracted.current = true;
    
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
    hasInteracted.current = true;
    const questionNumber = id.slice(8); // Extract question number from "details-2", "details-3", etc.
    setDetails(prev => ({ ...prev, [questionNumber]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Get current user data from sessionStorage
      const staffId = sessionStorage.getItem('staffId');
      const adoptiveParentId = sessionStorage.getItem('AdoptiveParentId');
      
      if (!staffId) {
        alert('Missing staff information. Please log in again.');
        return;
      }

      // Prepare assessment data for database
      const assessmentData = {
        staffId: staffId,
        adoptiveParentId: adoptiveParentId || 'unknown',
        assessmentType: 'Mental_Health_Information',
        responses: {
          selectedOptions: selectedOptions,
          details: details
        },
        assessmentDate: new Date().toISOString(),
        status: 'completed'
      };
      
      // Call parent update function instead of direct API call
      if (typeof window.updateAssessmentData === 'function') {
        window.updateAssessmentData('Mental Health Information', {
          selectedOptions,
          details
        });
        showToast('Mental Health Information assessment data saved!', 'success', 3000);
      } else {
        // Fallback to backend if parent function not available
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
          showToast('Mental Health Information assessment submitted successfully!', 'success', 3000);
        } else {
          throw new Error('Failed to save assessment to database');
        }
      }
      
    } catch (error) {
      console.error('Error submitting assessment:', error);
      showToast('Error submitting assessment. Please try again.', 'error', 4000);
    }
  };

  return (
    <div className="">
      <h2>Mental Health Information </h2>
      <form className='mx-6' onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="font-medium block mb-2">
          Have you ever been diagnosed with a mental health condition?
          </label>
          <div className="flex flex-wrap">
            <label className="mr-4">
              <input
                type="checkbox"
                id="yes-1"
                name="yes-1"
                value="Yes-1"
                checked={selectedOptions['yes-1'] || false} // Set checked based on state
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
                checked={selectedOptions['no-1'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-1'] && ( // Conditionally render detail input for "Yes" (diagnosis)
            <div className="mt-2">
              <label htmlFor="details-1">please provide details:</label>
              <textarea
                id="details-1"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['1'] || ''} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>
       
        <div className="mb-4">
          <label className="font-medium block mb-2">
          Are you currently receiving treatment or medication for any medical conditions?
          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-2"
                name="yes-2"
                value="yes-2"
                checked={selectedOptions['yes-2'] || false} // Set checked based on state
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
                checked={selectedOptions['no-2'] || false} // Set checked based on state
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
                value={details['2'] || ''} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>

        <div className="mb-4">
          <label className="font-medium block mb-2">
          Have you experienced any significant life stressors recently (e.g., loss of a loved one, divorce, job loss)?
          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-3"
                name="yes-3"
                value="yes-3"
                checked={selectedOptions['yes-3'] || false} // Set checked based on state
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
                checked={selectedOptions['no-3'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-3'] && ( // Conditionally render detail input for "Yes" (stressors)
            <div className="mt-2">
              <label htmlFor="details-3"> please provide details:</label>
              <textarea
                id="details-3"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['3'] || ''} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>

        <div className="mb-4">
          <label className="font-medium block mb-2">
          Are you currently taking any medications for mental health purposes?           </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-4"
                name="yes-4"
                value="yes-4"
                checked={selectedOptions['yes-4'] || false} // Set checked based on state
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
                checked={selectedOptions['no-4'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-4'] && ( // Conditionally render detail input for "Yes" (medications)
            <div className="mt-2">
              <label htmlFor="details-4">Please specify medications:</label>
              <textarea
                id="details-4"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['4'] || ''} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>

        <div className="mb-4">
          <label className="font-medium block mb-2">
          Do you have a history of substance abuse or addiction?          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-5"
                name="yes-5"
                value="yes-5"
                checked={selectedOptions['yes-5'] || false} // Set checked based on state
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
                checked={selectedOptions['no-5'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-5'] && ( // Conditionally render detail input for "Yes" (substance)
            <div className="mt-2">
              <label htmlFor="details-5">Please specify details:</label>
              <textarea
                id="details-5"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['5'] || ''} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>

        <div className="mb-4">
          <label className="font-medium block mb-2">
          Have you ever had thoughts of self-harm or suicide?          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-6"
                name="yes-6"
                value="yes-6"
                checked={selectedOptions['yes-6'] || false} // Set checked based on state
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
                checked={selectedOptions['no-6'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-6'] && ( // Conditionally render detail input for "Yes" (self-harm)
            <div className="mt-2">
              <label htmlFor="details-6">Please provide details:</label>
              <textarea
                id="details-6"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['6'] || ''} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>
    

        <div className="mb-4">
          <label className="font-medium block mb-2">
          Do you have a support system in place (family, friends, support groups) that you can rely on during challenging times?          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-7"
                name="yes-7"
                value="yes-7"
                checked={selectedOptions['yes-7'] || false} // Set checked based on state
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
                checked={selectedOptions['no-7'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-7'] && ( // Conditionally render detail input for "Yes" (support)
            <div className="mt-2">
              <label htmlFor="details-7">Please specify details:</label>
              <textarea
                id="details-7"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['7'] || ''} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>
        <div className="mb-4">
          <label className="font-medium block mb-2">
          Are you currently practicing any self-care activities or techniques?          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-8"
                name="yes-8"
                value="yes-8"
                checked={selectedOptions['yes-8'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="no-8"
                name="no-8"
                value="no-8"
                checked={selectedOptions['no-8'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-8'] && ( // Conditionally render detail input for "Yes" (self-care)
            <div className="mt-2">
              <label htmlFor="details-8">Please specify details:</label>
              <textarea
                id="details-8"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['8'] || ''} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>
        <div className="mb-4">
          <label className="font-medium block mb-2">
          Are you open to exploring different therapeutic modalities or approaches to address your mental health concerns?          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-9"
                name="yes-9"
                value="yes-9"
                checked={selectedOptions['yes-9'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="no-9"
                name="no-9"
                value="no-9"
                checked={selectedOptions['no-9'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-9'] && ( // Conditionally render detail input for "Yes" (therapeutic)
            <div className="mt-2">
              <label htmlFor="details-9">Please specify details:</label>
              <textarea
                id="details-9"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['9'] || ''} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>

        <div className="mb-4">
          <label className="font-medium block mb-2">
          Are there any cultural or religious factors that may influence your mental health support preferences?           </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-10"
                name="yes-10"
                value="yes-10"
                checked={selectedOptions['yes-10'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="no-10"
                name="no-10"
                value="no-10"
                checked={selectedOptions['no-10'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-10'] && ( // Conditionally render detail input for "Yes" (cultural)
            <div className="mt-2">
              <label htmlFor="details-10">Please specify details:</label>
              <textarea
                id="details-10"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['10'] || ''} // Set value from state
                onChange={handleDetailsChange}
                required
              />
            </div>
          )}
        </div>

        <div className="mb-4">
          <label className="font-medium block mb-2">
          Do you have any concerns or questions regarding mental health treatment or therapy?          </label>
          <div className="flex flex-wrap">
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="yes-11"
                name="yes-11"
                value="yes-11"
                checked={selectedOptions['yes-11'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label htmlFor="" className="mr-4">
              <input
                type="checkbox"
                id="no-11"
                name="no-11"
                value="no-11"
                checked={selectedOptions['no-11'] || false} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-11'] && ( // Conditionally render detail input for "Yes" (concerns)
            <div className="mt-2">
              <label htmlFor="details-11">Please specify details:</label>
              <textarea
                id="details-11"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['11'] || ''} // Set value from state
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
            className={`font-semibold py-2 px-6 rounded-lg transition duration-200 ease-in-out bg-blue-600 hover:bg-blue-700 active:bg-blue-800 active:scale-95 active:shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-300 text-white`}
          >
            Next Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Mental_Health_Information;
