import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { showToast } from '../../Toast';

const Psychological_wellbeing = ({ onDataChange, onNext, currentStep, totalSteps }) => {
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
    const questionNumber = id.slice(8);
    setDetails({ ...details, [questionNumber]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Get current user data from sessionStorage
      const staffId = sessionStorage.getItem('staffId');
      const staffName = `${sessionStorage.getItem('firstName') || ''} ${sessionStorage.getItem('lastName') || ''}`.trim();
      const adoptiveParentId = sessionStorage.getItem('AdoptiveParentId');
      
      console.log('=== PSYCHOLOGICAL WELLBEING DEBUG ===');
      console.log('SessionStorage staffId:', staffId);
      console.log('SessionStorage firstName:', sessionStorage.getItem('firstName'));
      console.log('SessionStorage lastName:', sessionStorage.getItem('lastName'));
      console.log('SessionStorage AdoptiveParentId:', adoptiveParentId);
      console.log('All sessionStorage keys:', Object.keys(sessionStorage));
      
      if (!staffId) {
        showToast('Missing staff information. Please log in again.', 'error', 4000);
        return;
      }
      
      if (!adoptiveParentId) {
        showToast('Missing adoptive parent information. Please select a case first.', 'error', 4000);
        return;
      }
      
      // Prepare assessment data for database
      const assessmentData = {
        staffId: staffId,
        staffName: staffName,
        adoptiveParentId: adoptiveParentId,
        assessmentType: 'Psychological_wellbeing',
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
        
        // Show success message with progress
        const progress = result.data?.completionProgress;
        if (progress) {
          showToast(`Psychological wellbeing assessment saved! Progress: ${progress.sectionsCompleted}/7 sections completed (${progress.percentage}%)`, 'success', 4000);
        } else {
          showToast('Psychological wellbeing assessment saved!', 'success', 3000);
        }
        
        // Update parent assessment progress
        if (window.updateAssessmentData) {
          const assessmentData = {
            'Psychological_wellbeing': {
              selectedOptions: selectedOptions,
              details: details,
              completed: true,
              timestamp: new Date().toISOString()
            }
          };
          window.updateAssessmentData('Psychological_wellbeing', assessmentData['Psychological_wellbeing']);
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

  return (
    <div className="">
      <h2>Psychological wellbeing of the family member </h2>
      <form className='mx-6' onSubmit={handleSubmit}>
       
        <div className="mb-4">
          <label className="font-medium block mb-2">
          Are you currently receiving treatment or medication for any medical conditions?
          </label>
          <div className="flex flex-wrap">
            <label className="mr-4">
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
            <label className="mr-4">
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
          Are you currently taking any medications? 
          </label>
          <div className="flex flex-wrap">
            <label className="mr-4">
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
            <label className="mr-4">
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
          Are you currently receiving treatment or medication for any medical conditions?
          </label>
          <div className="flex flex-wrap">
            <label className="mr-4">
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
            <label className="mr-4">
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
              <label htmlFor="details-4">Please specify the medical condition(s):</label>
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
          Are you currently receiving treatment or medication for any medical conditions?
          </label>
          <div className="flex flex-wrap">
            <label className="mr-4">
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
            <label className="mr-4">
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
              <label htmlFor="details-5">Please specify the medical condition(s):</label>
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
          Are you currently receiving treatment or medication for any medical conditions?
          </label>
          <div className="flex flex-wrap">
            <label className="mr-4">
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
            <label className="mr-4">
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
              <label htmlFor="details-6">Please specify the medical condition(s):</label>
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
          Are you currently receiving treatment or medication for any medical conditions?
          </label>
          <div className="flex flex-wrap">
            <label className="mr-4">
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
            <label className="mr-4">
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
              <label htmlFor="details-7">Please specify the medical condition(s):</label>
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
        <div className="mb-4">
          <label className="font-medium block mb-2">
          Are you currently receiving treatment or medication for any medical conditions?
          </label>
          <div className="flex flex-wrap">
            <label className="mr-4">
              <input
                type="checkbox"
                id="yes-8"
                name="yes-8"
                value="yes-8"
                checked={selectedOptions['yes-8']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label className="mr-4">
              <input
                type="checkbox"
                id="no-8"
                name="no-8"
                value="no-8"
                checked={selectedOptions['no-8']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-8'] && ( // Conditionally render detail input for "Yes" (medical)
            <div className="mt-2">
              <label htmlFor="details-8">Please specify the medical condition(s):</label>
              <textarea
                id="details-8"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['8']} // Set value from state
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
            <label className="mr-4">
              <input
                type="checkbox"
                id="yes-9"
                name="yes-9"
                value="yes-9"
                checked={selectedOptions['yes-9']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label className="mr-4">
              <input
                type="checkbox"
                id="no-9"
                name="no-9"
                value="no-9"
                checked={selectedOptions['no-9']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-9'] && ( // Conditionally render detail input for "Yes" (medical)
            <div className="mt-2">
              <label htmlFor="details-9">Please specify the medical condition(s):</label>
              <textarea
                id="details-9"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['9']} // Set value from state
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
            <label className="mr-4">
              <input
                type="checkbox"
                id="yes-10"
                name="yes-10"
                value="yes-10"
                checked={selectedOptions['yes-10']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label className="mr-4">
              <input
                type="checkbox"
                id="no-10"
                name="no-10"
                value="no-10"
                checked={selectedOptions['no-10']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-10'] && ( // Conditionally render detail input for "Yes" (medical)
            <div className="mt-2">
              <label htmlFor="details-10">Please specify the medical condition(s):</label>
              <textarea
                id="details-10"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['10']} // Set value from state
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
            <label className="mr-4">
              <input
                type="checkbox"
                id="yes-11"
                name="yes-11"
                value="yes-11"
                checked={selectedOptions['yes-11']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              Yes
            </label>
            <label className="mr-4">
              <input
                type="checkbox"
                id="no-11"
                name="no-11"
                value="no-11"
                checked={selectedOptions['no-11']} // Set checked based on state
                onChange={handleCheckboxChange}
              />
              No
            </label>
          </div>
          {selectedOptions['yes-11'] && ( // Conditionally render detail input for "Yes" (medical)
            <div className="mt-2">
              <label htmlFor="details-11">Please specify the medical condition(s):</label>
              <textarea
                id="details-11"
                rows="3"
                className="w-full border rounded px-2 py-1"
                value={details['11']} // Set value from state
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

export default Psychological_wellbeing;
