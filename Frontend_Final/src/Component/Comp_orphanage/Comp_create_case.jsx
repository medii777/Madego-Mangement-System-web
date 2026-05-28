import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import { Toast } from '@material-tailwind/react';
// import './css/popup.css';

const Comp_create_case = () => {
  const location = useLocation();
  const [firstName, setFirstName] = useState(null);
  const [lastName, setLastName] = useState(null);
  const [fullName, setChildFullName] = useState('');
  const [fosterFather, setFosterFather] = useState('');
  const [fosterMother, setFosterMother] = useState('');
  const [socialWokrerFullName, setSocialWokrerFullName] = useState('');
  const [searchText, setSearchText] = useState(''); 
  const [isUpdated, setIsUpdated] = useState(false);
  const [isCreated, setIsCreated] = useState(false);
  const [cases, setCases] = useState([]);
  const [users, setUsers] = useState([]);
  const [parents, setParents] = useState([]);
  const [childs, setChilds] = useState([]);
  // const [parents, setParents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [caseId, setCaseId] = useState('');
  const [staffId, setStaffId] = useState('');
  const [adoptiveParentId, setAdoptiveParentId] = useState('');
  const [childId, setChildId] = useState('');
  // const [adoptiveId, setAdoptiveId] = useState('');
  const [newCaseName, setNewCaseName] = useState('');
  const [newAssignedDate, setNewAssignedDate] = useState('');
  const [isEdit, setIsEdit] = useState(false);
  const [newAssignedBy, setNewAssignedBy] = useState('');
  // const [adoptiveParentIds, setAdoptiveParentIds] = useState([]);
  
  // Toast state
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastColor, setToastColor] = useState('green');
  
  // Selection state
  const [selectedChildren, setSelectedChildren] = useState([]);
  const safeParseArray = (value) => {
    if (!value || value === 'undefined' || value === 'null') return [];
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };
  const refreshCaseCache = async () => {
    try {
      const response = await fetch('/marefiya/api/orphanageManager/getCase', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) return;
      const data = await response.json();
      const freshCases = data?.data?.Case || [];
      localStorage.setItem('caseData', JSON.stringify(freshCases));
      setCases(freshCases);
      window.dispatchEvent(new Event('caseDataUpdated'));
    } catch (error) {
      console.error('Error refreshing case cache:', error);
    }
  };

  useEffect(() => {
    const { firstName, lastName } = location.state || {};

    if (firstName && lastName) {
      setFirstName(firstName);
      setLastName(lastName);
      sessionStorage.setItem('firstName', firstName);
      sessionStorage.setItem('lastName', lastName);
    } else {
      const storedFirstName = sessionStorage.getItem('firstName');
      const storedLastName = sessionStorage.getItem('lastName');

      if (storedFirstName && storedLastName) {
        setFirstName(storedFirstName);
        setLastName(storedLastName);
      }
    }
  }, [location.state]);

  useEffect(() => {
    setNewAssignedBy(`${firstName} ${lastName}`);
  }, [firstName, lastName]);
  
  // Toast helper function
  const showToastNotification = (message, color = 'green') => {
    setToastMessage(message);
    setToastColor(color);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };
  
  // Get available parents (not already assigned to cases)
  const getAvailableParents = () => {
    const assignedParentIds = cases.map(c => c.adoptiveParentId);
    return parents.filter(parent => !assignedParentIds.includes(parent.adoptiveParentId));
  };
  
  // Get available children (not already assigned to cases)
  const getAvailableChildren = () => {
    const assignedChildIds = cases.flatMap(c => {
      // Handle multiple children per case (if stored as comma-separated or array)
      if (c.childId && c.childId.includes(',')) {
        return c.childId.split(',').map(id => id.trim());
      }
      return c.childId ? [c.childId] : [];
    });
    return childs.filter(child => !assignedChildIds.includes(child.childId));
  };
  
  // Handle child selection (multi-select with 1-4 limit)
  const handleChildSelection = (childId) => {
    if (selectedChildren.includes(childId)) {
      // Remove child from selection
      setSelectedChildren(selectedChildren.filter(id => id !== childId));
    } else {
      // Add child to selection (max 4)
      if (selectedChildren.length < 4) {
        setSelectedChildren([...selectedChildren, childId]);
      } else {
        showToastNotification('Maximum 4 children can be selected per case', 'red');
      }
    }
  };
  
  const handleSearchTextChange = (e) => {
    setSearchText(e.target.value);
  };

  const handleAddCase = () => {
    setSelectedChildren([]); // Clear selections when opening new case
    setShowModal(true);
  };

  const handleDelete = async (caseId) => {
    try {
      // Confirm delete
      const confirmDelete = window.confirm('Are you sure you want to delete this case?');
      if (!confirmDelete) return;
  
      // Get case data before deletion for logging
      const caseToDelete = cases.find(c => c.caseId === caseId);
  
      // Delete the case from the server
      const response = await fetch(
        `/marefiya/api/orphanageManager/Delete_case/${caseId}`,
        {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
  
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message);
      }
  
      // Create case log entry for deletion
      if (caseToDelete) {
        createCaseLogEntry({
          caseId: caseId,
          staffId: caseToDelete.staffId || staffId,
          adoptiveParentId: caseToDelete.adoptiveParentId,
          childId: caseToDelete.childId,
          newCaseName: caseToDelete.newCaseName || caseToDelete.caseName
        }, 'deleted');
      }
  
      // Remove the deleted case from the local state
      setCases(cases.filter((Case) => Case.caseId !== caseId));
  
      // Update the local storage with the updated case data
      const caseFromStorage = localStorage.getItem('caseData');
      if (caseFromStorage) {
        const localCaseData = JSON.parse(caseFromStorage);
        const updatedLocalCaseData = localCaseData.filter(
          (Case) => Case.caseId !== caseId
        );
        localStorage.setItem('caseData', JSON.stringify(updatedLocalCaseData));
      }
      await refreshCaseCache();
      
      showToastNotification('Case deleted successfully!', 'green');
    } catch (error) {
      console.error('Error deleting case:', error.message);
      showToastNotification('Error deleting case: ' + error.message, 'red');
    }
  };

  // Helper function to display children in table
  const displayChildren = (childIds) => {
    if (!childIds) return 'N/A';
    
    // Handle comma-separated children
    const children = childIds.split(',').map(id => id.trim());
    return children.join(', ');
  };


  const handleEditCase = async (caseId) => {
    try {
      const response = await fetch(`/marefiya/api/orphanageManager/Edit_case/${caseId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
      });
     
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }
  
      const caseData = await response.json();
      console.log('Fetched case data:', caseData.data.Case);
  
      // Populate the form fields with the case data
      setStaffId(caseData.data.Case.staffId);
      setAdoptiveParentId(caseData.data.Case.adoptiveParentId);
      setChildId(caseData.data.Case.childId);
      setNewCaseName(caseData.data.Case.newCaseName);
      // setNewAssignedDate(caseData.data.Case.newAssignedDate);
      setNewAssignedBy(caseData.data.Case.newAssignedBy);
  
      // Show the modal
      setShowModal(true);
      setIsEdit(caseId);
    } catch (error) {
      console.error('Error fetching case data:', error);
    }
  };

  const handleSaveCase = () => {
    if (isEdit !== -1) {
      handleUpdateCase(isEdit);
    } else {
      // Handle new case creation
    }
  };

  const handleUpdateCase = async (caseId) => {
    if (caseId === undefined) {
      console.error('caseId is undefined, cannot update case');
      return;
    }
  
    try {
      const response = await fetch(`/marefiya/api/orphanageManager/Update_case/${caseId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          staffId: staffId,
          adoptiveParentId: adoptiveParentId,
          childId: childId,
          newCaseName: newCaseName,
          // newAssignedDate: newAssignedDate,
          newAssignedBy: newAssignedBy,
        }),
      });
  
      if (response.ok) {
        const responseData = await response.json();
        console.log('API response:', responseData);
  
        // Check for different response structures
        if (responseData.data && responseData.data.Case) {
          console.log('Updated case data:', responseData.data.Case);
          
          // Create case log entry for update
          createCaseLogEntry({
            caseId: caseId,
            staffId: staffId,
            adoptiveParentId: adoptiveParentId,
            childId: childId,
            newCaseName: newCaseName
          }, 'updated');
          
          setIsUpdated(true);
          setIsEdit(-1);
          setShowModal(false);
          await refreshCaseCache();
          showToastNotification('Case updated successfully!', 'green');
        } else if (responseData.Case) {
          console.log('Updated case data:', responseData.Case);
          
          // Create case log entry for update
          createCaseLogEntry({
            caseId: caseId,
            staffId: staffId,
            adoptiveParentId: adoptiveParentId,
            childId: childId,
            newCaseName: newCaseName
          }, 'updated');
          
          setIsUpdated(true);
          setIsEdit(-1);
          setShowModal(false);
          await refreshCaseCache();
          showToastNotification('Case updated successfully!', 'green');
        } else {
          console.error('API response does not have the expected structure');
          showToastNotification('Failed to update case: Invalid response structure', 'red');
        }
      } else {
        throw new Error('Error updating case');
      }
    } catch (err) {
      console.log(err);
      showToastNotification('Failed to update case: ' + (err.message || 'Unknown error'), 'red');
    }
  };

  const handleStaff = (event) => {
    setStaffId(event.target.value);
    setSocialWokrerFullName(event.target.value);
  };

  const handleParent = (event) => {
    setAdoptiveParentId(event.target.value);
    setFosterFather(event.target.value);
    setFosterMother(event.target.value);
  };

  const handleChild = (event) => {
    setChildId(event.target.value);
    setChildFullName(event.target.value);
  };

  const handleCreateCase = () => {
    if (!staffId || !adoptiveParentId || selectedChildren.length === 0 || !newCaseName) {
      showToastNotification('Please fill all required fields and select at least 1 child', 'red');
      return;
    }

    // Join selected children with comma for storage
    const childrenIds = selectedChildren.join(',');

    const userData = {
      staffId,
      adoptiveParentId,
      childId: childrenIds, // Store multiple children as comma-separated
      newCaseName,
      newAssignedBy
    };

    axios.post('/marefiya/api/orphanageManager/Create_case', userData)
      .then(async (result) => {
        console.log('Backend response:', result.data);
        if (result.data.status === 'success') {
          console.log('Case created successfully');
          showToastNotification('Case created successfully!', 'green');
          setIsCreated(true);
          setShowModal(false);
          await refreshCaseCache();
          
          // Auto-create case log entry
          createCaseLogEntry({
            caseId: result.data.data.Case?.caseId || 'CASE_' + Date.now(),
            staffId: staffId,
            adoptiveParentId: adoptiveParentId,
            childId: childrenIds,
            newCaseName: newCaseName
          }, 'created');
          
          // Clear form
          setStaffId('');
          setAdoptiveParentId('');
          setChildId('');
          setSelectedChildren([]); // Clear selected children
          setNewCaseName('');
          setNewAssignedBy('');
        } else {
          console.log('Case creation failed:', result.data);
          showToastNotification('Failed to create case: ' + (result.data.message || 'Unknown error'), 'red');
        }
      })
      .catch(err => {
        console.log('Axios error:', err);
        showToastNotification('Failed to create case: ' + (err.message || 'Network error'), 'red');
      });
  };

  // Function to create case log entry
  const createCaseLogEntry = (caseData, action) => {
    // Determine case status based on action
    let caseStatus = 'started'; // Default for create actions - case just began
    if (action === 'updated') {
      caseStatus = 'ongoing'; // Updated cases are still ongoing
    } else if (action === 'deleted') {
      caseStatus = 'completed'; // Deleted cases are completed (lifecycle ended)
    }

    const logEntry = {
      caseId: caseData.caseId,
      staffId: caseData.staffId,
      adoptiveParentId: caseData.adoptiveParentId,
      childId: caseData.childId,
      action: action,
      description: `Case ${action} with name: ${caseData.newCaseName}`,
      status: caseStatus,
      date: new Date().toISOString()
    };

    // Try to save case log (will work once backend endpoint exists)
    axios.post('http://localhost:3006/marefiya/api/socialWorker/createCaseLog', logEntry)
      .then(response => {
        console.log('Case log created:', response.data);
      })
      .catch(err => {
        console.log('Case log endpoint not available yet:', err.message);
      });
  };

useEffect(() => {
  
    const fetchCaseData = async () => {
      try {

          // Check if case data is available in local storage
          const caseFromStorage = localStorage.getItem('caseData');
          if (caseFromStorage) {
            console.log("hey", caseFromStorage)
            const localCaseData = JSON.parse(caseFromStorage);
            setCases(localCaseData);
  
            // Check for updates on the server
            const response = await fetch('/marefiya/api/orphanageManager/getCase', {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
              },
            });
            const data = await response.json();
            const serverCaseData = data.data.Case;
  
            // Compare local and server data, update if necessary
            if (JSON.stringify(localCaseData) !== JSON.stringify(serverCaseData)) {
              localStorage.setItem('caseData', JSON.stringify(serverCaseData));
              setCases(serverCaseData);
            }
          } else {
            // Fetch data from the server and save to local storage
            const response = await fetch('/marefiya/api/orphanageManager/getCase', {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
              },
            });
            const data = await response.json();
            localStorage.setItem('caseData', JSON.stringify(data.data.Case));
            setCases(data.data.Case);
          }
      } catch (error) {
        console.error('Error fetching Case:', error);
      }
    };
  
    fetchCaseData();
    const interval = setInterval(fetchCaseData, 300000);
  
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchSocialWorkers = async () => {
      try {
        // Check if staff data is available in local storage
        const socialWorkerFromStorage = localStorage.getItem('socialWorkerData');
        if (socialWorkerFromStorage) {
          const localSocialWorkerData = JSON.parse(socialWorkerFromStorage);
          setUsers(localSocialWorkerData);
  
          // Check for updates on the server
          const response = await fetch('/marefiya/api/systemAdmin/getSocialWorker', {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          });
          const data = await response.json();
          const serverSocialWorkerData = data.data.staff;
  
          // Compare local and server data, update if necessary
          if (JSON.stringify(localSocialWorkerData) !== JSON.stringify(serverSocialWorkerData)) {
            localStorage.setItem('socialWorkerData', JSON.stringify(serverSocialWorkerData));
            setUsers(serverSocialWorkerData);
          }
        } else {
          // Fetch data from the server and save to local storage
          const response = await fetch('/marefiya/api/systemAdmin/getSocialWorker', {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          });
          const data = await response.json();
          localStorage.setItem('socialWorkerData', JSON.stringify(data.data.staff));
          setUsers(data.data.staff);
        }
      } catch (error) {
        console.error('Error fetching social worker:', error);
      }
    };
  
    fetchSocialWorkers();
      const interval = setInterval(fetchSocialWorkers, 300000);
    
      return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchAdoptiveParents = async () => {
      try {
        // Check if staff data is available in local storage
        const adoptiveParentFromStorage = localStorage.getItem('adoptiveParentData');
        if (adoptiveParentFromStorage) {
          const localAdoptiveParentData = safeParseArray(adoptiveParentFromStorage);
          setParents(localAdoptiveParentData);
        } else {
          // Fetch data from the server and save to local storage
          const response = await fetch('/marefiya/api/orphanageManager/getAdoptiveParent', {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          });
          const data = await response.json();
          localStorage.setItem('adoptiveParentData', JSON.stringify(data.data.adoptiveParent));
          setParents(data.data.adoptiveParent);
        }
      } catch (error) {
        console.error('Error fetching adoptive Parent:', error);
      }
    };
  
    fetchAdoptiveParents();
    const interval = setInterval(fetchAdoptiveParents, 300000);
  
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchChilds = async () => {
      try {
        // Check if staff data is available in local storage
        const childProfileFromStorage = localStorage.getItem('childProfileData');
        if (childProfileFromStorage) {
          const localChildProfileData = JSON.parse(childProfileFromStorage);
          setChilds(localChildProfileData);
        } else {
          // Fetch data from the server and save to local storage
          const response = await fetch('/marefiya/api/orphanageManager/getChildProfile', {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          });
          const data = await response.json();
          localStorage.setItem('childProfileData', JSON.stringify(data.data.childProfile));
          setChilds(data.data.childProfile);
        }
      } catch (error) {
        console.error('Error fetching child:', error);
      }
    };
  
    fetchChilds();
    const interval = setInterval(fetchChilds, 300000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-[10%] ml-[20%] w-[80%] min-h-screen grid place-items-center">
      <div className='w-10/12 max-w-6xl'>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Case Management</h2>
            <p className="text-gray-600">Create and manage adoption cases</p>
          </div>

          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by case number..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                  value={caseId}
                  onChange={handleSearchTextChange}
                />
                <i className="fas fa-search absolute left-3 top-3 text-gray-400"></i>
              </div>
            </div>

            <button
              onClick={handleAddCase}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <i className="fas fa-plus"></i>
              <span>Add New Case</span>
            </button>
          </div>

          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-semibold">
                    {isEdit ? "Edit Case" : "Create New Case"}
                  </h3>
                  <button
                    onClick={() => {
                      setShowModal(false);
                      setSelectedChildren([]); // Clear selections when closing
                    }}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <i className="fas fa-times text-xl"></i>
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Social Worker ID <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={staffId}
                      onChange={handleStaff}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select social worker</option>
                      {users.map((user) => (
                        <option key={user.staffId} value={user.staffId}>
                          {user.staffId}: {user.firstName} {user.lastName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Parent ID <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={adoptiveParentId}
                      onChange={handleParent}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select parent</option>
                      {getAvailableParents().map((user) => (
                        <option key={user.adoptiveParentId} value={user.adoptiveParentId}>
                          {user.adoptiveParentId}: {user.fosterFather} & {user.fosterMother}
                        </option>
                      ))}
                    </select>
                    {getAvailableParents().length === 0 && (
                      <p className="text-sm text-red-500 mt-1">All parents are already assigned to cases</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Children <span className="text-red-500">*</span>
                      <span className="text-xs text-gray-500 ml-2">Select 1-4 children</span>
                    </label>
                    <div className="border border-gray-300 rounded-lg p-3 max-h-40 overflow-y-auto">
                      {getAvailableChildren().length === 0 ? (
                        <p className="text-sm text-gray-500">No available children</p>
                      ) : (
                        getAvailableChildren().map((child) => (
                          <div key={child.childId} className="flex items-center mb-2">
                            <input
                              type="checkbox"
                              id={`child-${child.childId}`}
                              checked={selectedChildren.includes(child.childId)}
                              onChange={() => handleChildSelection(child.childId)}
                              className="mr-2"
                              disabled={!adoptiveParentId || selectedChildren.length >= 4 && !selectedChildren.includes(child.childId)}
                            />
                            <label htmlFor={`child-${child.childId}`} className="text-sm">
                              {child.childId}: {child.fullName}
                            </label>
                          </div>
                        ))
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Selected: {selectedChildren.length}/4 children
                    </p>
                    {selectedChildren.length === 0 && adoptiveParentId && (
                      <p className="text-sm text-red-500 mt-1">Please select at least 1 child</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Case Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={newCaseName}
                      onChange={(e) => setNewCaseName(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter case name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Assigned By
                    </label>
                    <input
                      type="text"
                      value={newAssignedBy}
                      onChange={(e) => setNewAssignedBy(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Assigned by"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => {
                      setShowModal(false);
                      setSelectedChildren([]); // Clear selections when closing
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      if (isEdit) {
                        handleSaveCase();
                      } else {
                        handleCreateCase();
                      }
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    disabled={getAvailableParents().length === 0 || getAvailableChildren().length === 0}
                  >
                    {isEdit ? "Save Changes" : "Create Case"}
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Case ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SW ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Parent ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Child ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Case Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned By</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {cases.map((Case) => (
                    <tr key={Case.caseId} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{Case.caseId}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{Case.staffId}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{Case.adoptiveParentId}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{displayChildren(Case.childId)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{Case.newCaseName}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{Case.newAssignedBy}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEditCase(Case.caseId)}
                            className="text-blue-600 hover:text-blue-900"
                            title="Edit"
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                          <button
                            onClick={() => handleDelete(Case.caseId)}
                            className="text-red-600 hover:text-red-900"
                            title="Delete"
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50">
          <div className={`bg-${toastColor}-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2`}>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              {toastColor === 'green' ? (
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              ) : (
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              )}
            </svg>
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Comp_create_case;


// onClick={() => handleEdit(Case.id)}
