import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
// import './css/popup.css';

const Comp_create_case_staffId = () => {
  const {staffId} = useParams();
  const [searchText, setSearchText] = useState('');
  const [cases, setCases] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [caseId, setCaseId] = useState('');
  const [socialWorkerId, setSocialWorkerId] = useState('');
  const [adoptiveParentId, setAdoptiveParentId] = useState('');
  const [newCaseName, setNewCaseName] = useState('');
  const [newAssignedDate, setNewAssignedDate] = useState('');
  const [newAssignedBy, setNewAssignedBy] = useState('');


  const handleSearchTextChange = (e) => {
    setSearchText(e.target.value);
  };

  // Helper function to get filtered cases with fallback
  const getFilteredCases = () => {
    if (!staffId) return cases;
    
    const filtered = cases.filter((Case) => {
      console.log('Checking case:', Case, 'against staffId:', staffId);
      return Case.staffId === staffId;
    });
    
    console.log('Filtered cases:', filtered);
    
    // If no cases found for this staffId, return all cases for debugging
    if (filtered.length === 0 && cases.length > 0) {
      console.log('No cases found for staffId, showing all cases for debugging');
      return cases;
    }
    
    return filtered;
  };


  useEffect(() => {
    const fetchCaseData = async () => {
      try {
        console.log('Fetching cases for staffId:', staffId);
        
        // Check if case data is available in local storage
        const caseFromStorage = localStorage.getItem('caseData');
        if (caseFromStorage) {
          const localCaseData = JSON.parse(caseFromStorage);
          console.log('Local case data:', localCaseData);
          setCases(localCaseData);
  
          // Check for updates on the server
          const response = await fetch(
            `/marefiya/api/orphanageManager/getCase?staffId=${staffId}`,
            {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
              },
            }
          );
          const data = await response.json();
          console.log('Server response:', data);
          
          // Handle different response structures
          const serverCaseData = data.data?.Case || data.data?.cases || data.Case || data.cases || [];
          console.log('Processed server case data:', serverCaseData);
  
          // Compare local and server data, update if necessary
          if (JSON.stringify(localCaseData) !== JSON.stringify(serverCaseData)) {
            localStorage.setItem('caseData', JSON.stringify(serverCaseData));
            setCases(serverCaseData);
          }
        } else {
          // Fetch data from the server and save to local storage
          const response = await fetch(
            `/marefiya/api/orphanageManager/getCase?staffId=${staffId}`,
            {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
              },
            }
          );
          const data = await response.json();
          console.log('Initial server response:', data);
          
          // Handle different response structures
          const serverCaseData = data.data?.Case || data.data?.cases || data.Case || data.cases || [];
          console.log('Initial processed case data:', serverCaseData);
          
          localStorage.setItem('caseData', JSON.stringify(serverCaseData));
          setCases(serverCaseData);
        }
      } catch (error) {
        console.error('Error fetching Case:', error);
      }
    };
  
    fetchCaseData();
    const interval = setInterval(fetchCaseData, 300000);
  
    return () => clearInterval(interval);
  }, [staffId]);
  return (
    <div className="py-[10%] ml-[20%] w-[80%] min-h-screen grid place-items-center">
      <div className='w-10/12 max-w-6xl'>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Assigned Cases</h2>
            <p className="text-gray-600">View cases assigned to Social Worker: {staffId}</p>
          </div>
          
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by case number..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                  value={searchText}
                  onChange={handleSearchTextChange}
                />
                <i className="fas fa-search absolute left-3 top-3 text-gray-400"></i>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <i className="fas fa-user-tie text-blue-600 text-2xl"></i>
              <span className="text-lg font-semibold text-gray-700">SW ID: {staffId}</span>
            </div>
          </div>

          <div className="bg-white rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              {cases.length === 0 ? (
                <div className="text-center py-8">
                  <i className="fas fa-folder-open text-gray-400 text-4xl mb-4"></i>
                  <p className="text-gray-500 text-lg">No cases found</p>
                  <p className="text-gray-400 text-sm">No cases have been assigned to Social Worker: {staffId}</p>
                </div>
              ) : (
                <>
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SW ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Case ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Parent ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Case Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned By</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {getFilteredCases().map((Case) => (
                        <tr key={Case.caseId} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{Case.staffId}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{Case.caseId}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{Case.adoptiveParentId}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{Case.newCaseName}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{Case.newAssignedDate}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{Case.newAssignedBy}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  
                  {/* Debug info */}
                  <div className="mt-4 p-4 bg-gray-100 rounded text-xs">
                    <p><strong>Debug Info:</strong></p>
                    <p>Total cases loaded: {cases.length}</p>
                    <p>Staff ID from URL: {staffId}</p>
                    <p>Filtered cases count: {getFilteredCases().length}</p>
                    {cases.length > 0 && (
                      <details>
                        <summary>Raw case data (click to expand)</summary>
                        <pre className="mt-2 p-2 bg-white border rounded overflow-auto max-h-40">
                          {JSON.stringify(cases, null, 2)}
                        </pre>
                      </details>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comp_create_case_staffId;


// onClick={() => handleEdit(Case.id)}
