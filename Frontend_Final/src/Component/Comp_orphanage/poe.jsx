import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './css/popup.css';

const Comp_create_case = () => {
  const [users, setUsers] = useState([]);
  const {staffId} = useParams();;
  const [searchText, setSearchText] = useState('');

  const [showModal, setShowModal] = useState(false);
  const [adoptiveParentId, setAdoptiveParentId] = useState('');
  const [newCaseName, setNewCaseName] = useState('');
  const [newAssignedDate, setNewAssignedDate] = useState('');
  const [newAssignedBy, setNewAssignedBy] = useState('');


  const handleSearchTextChange = (e) => {
    setSearchText(e.target.value);
  };

  const handleAddCase = () => {
    setShowModal(true);
  };

  const handleSaveChanges = () => {
    // Add logic to save changes to the database or other backend
    // console.log('Saving changes:', { staffId, name, cases });
  };

  const handleDelete = async (caseData) => {
    try {
      await fetch(`http://localhost:3000/marefiya/api/orphanageManager/Delete_case/${caseData.id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });
  
      // Remove the deleted case from the state
      setCases(cases.filter((c) => users.id !== caseData.id));
    } catch (error) {
      console.error('Error deleting case:', error);
    }
  };
  const handleEdit = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/marefiya/api/orphanageManager/Edit_case/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const caseData = await response.json();
  
      // Populate the form fields with the case data
      setAdoptiveParentId(caseData.adoptiveParentId);
      setNewCaseName(caseData.caseName);
      setNewAssignedDate(caseData.assignedDate);
      setNewAssignedBy(caseData.assignedBy);
  
      // Show the modal
      setShowModal(true);
    } catch (error) {
      console.error('Error fetching case data:', error);
    }
  };

  const handleCreateCase = () => {
    const newCase = {
      id: cases.length + 1,

      adoptiveParentId: adoptiveParentId,
      caseName: newCaseName,
      assignedDate: newAssignedDate,
      assignedBy: newAssignedBy,
      status: 'Open',
    };
    setCases([...cases, newCase]);
    setShowModal(false);
    // setNewCaseId('');
    setAdoptiveParentId('');
    setNewCaseName('');
    setNewAssignedDate('');
    setNewAssignedBy('');

    console.log('Submitted data:', {
      staffId,
      adoptiveParentId,
      newCaseName,
      newAssignedDate,
      newAssignedBy
    });
  
    const userData = {
      staffId,
      adoptiveParentId,
      newCaseName,
      newAssignedDate,
      newAssignedBy
    };
    axios.post('http://localhost:3000/marefiya/api/orphanageManager/Create_case', userData)
      .then(result => console.log(result))
      .catch(err => console.log(err));

      useEffect(() => {
        const fetchCaseData = async () => {
          try {
            // Check if staff data is available in local storage
            const caseFromStorage = localStorage.getItem('caseData');
            if (caseFromStorage) {
              const localCaseData = JSON.parse(caseFromStorage);
              setUsers(localCaseData);
      
              // Check for updates on the server
              const response = await fetch('http://localhost:3000/marefiya/api/orphanageManager/getCase', {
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
                setUsers(serverCaseData);
              }
            } else {
              // Fetch data from the server and save to local storage
              const response = await fetch('http://localhost:3000/marefiya/api/orphanageManager/getCase', {
                method: 'GET',
                headers: {
                  'Content-Type': 'application/json',
                },
              });
              const data = await response.json();
              localStorage.setItem('caseData', JSON.stringify(data.data.Case));
              setUsers(data.data.Case);
            }
          } catch (error) {
            console.error('Error fetching child:', error);
          }
        };
      
        fetchCaseData();
          const interval = setInterval(fetchCaseData, 300000);
        
          return () => clearInterval(interval);
      },[]);
  };
  

  return (
    <div className="card  flex space-x-10  card-container pl-[8%] pr-[8%] ml-[25%] mr-[4%] pt-[6%] pb-4 border rounded-lg">
      <div className="card">
        <div className="card-header">
          <h4>Create Case</h4>
        </div>
        <div className="card-body">
        <div className="form-group d-flex align-items-center">
  <i class="fas fa-user fa-8x mr-3"></i>
  <div>
  <label htmlFor="staffId" style={{ fontSize: '18px' }}><b>Staff ID: {staffId}</b></label>
    
    <div style={{ marginTop: '0.5rem' }}></div>
  </div>
</div>

<div style={{ marginTop: '1rem' }}></div>

<div className="form-group d-flex align-items-center">
  <label htmlFor="search" style={{ fontSize: '18px', marginRight: '1rem' }}><b>Case Number:</b></label>
  <div className="input-group" style={{ width: '25%', display: 'flex', alignItems: 'center', position: 'relative' }}>
    <input
      type="text"
      id="search"
      className="form-control"
      value={searchText}
      onChange={handleSearchTextChange}
      style={{ width: '100%', paddingRight: '2.5rem' }}
    />
    <div className="input-group-append" style={{ position: 'absolute', right: '0rem' }}>
      <span className="input-group-text">
        <i className="fas fa-search"></i>
      </span>
    </div>
  </div>
</div>
<div style={{ marginTop: '1.5rem' }}></div>
<button className="btn btn-primary mr-2" onClick={handleAddCase}>
            <i className="fas fa-plus mr-2"></i>
               Add
            </button>
            <div style={{ marginTop: '1.5rem' }}></div>
            {showModal && (
  <div className="modal-dialog" role="document">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title">Create New Case</h5>
        <button type="button" className="close" data-dismiss="modal" aria-label="Close" onClick={() => setShowModal(false)}>
        </button>
      </div>
      <div style={{ marginTop: '1.5rem' }}></div>
      <div className="modal-body" style={{ fontSize: '15px' }}>
        <div className="form-group">
          <label htmlFor="adoptiveParentId"><b>Parent Id</b></label>
          <input
            type="text"
            className="form-control"
            id="adoptiveParentId"
            value={adoptiveParentId}
            onChange={(e) => setAdoptiveParentId(e.target.value)}
          />
        </div>
        <div style={{ marginTop: '1.5rem' }}></div>
        <div className="form-group">
          <label htmlFor="caseName"><b>Case Name</b></label>
          <input
            type="text"
            className="form-control"
            id="caseName"
            value={newCaseName}
            onChange={(e) => setNewCaseName(e.target.value)}
          />
        </div>
        <div style={{ marginTop: '1.5rem' }}></div>
        <div className="form-group">
          <label htmlFor="assignedDate"><b>Assigned Date</b></label>
          <input
            type="date"
            className="form-control"
            id="assignedDate"
            value={newAssignedDate}
            onChange={(e) => setNewAssignedDate(e.target.value)}
          />
        </div>
        <div style={{ marginTop: '1.5rem' }}></div>
        <div className="form-group">
          <label htmlFor="assignedBy"><b>Assigned By</b></label>
          <input
            type="text"
            className="form-control"
            id="assignedBy"
            value={newAssignedBy}
            onChange={(e) => setNewAssignedBy(e.target.value)}
          />
        </div>
      </div>
      <div style={{ marginTop: '1rem' }}></div>
      <div className="modal-footer">
        <Link to={`/Case/Create_Cases/${staffId}`} type="button" className="btn btn-primary" onClick={handleCreateCase}>
          Save
        </Link>
        <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
          Cancel
        </button>
      </div>
    </div>
  </div>
)}

          <table className="table">
  <thead>
    <tr style={{ width: '30%', fontSize: '15px' }}>
      <th><b>Parent_Id</b></th>
      <th><b>Case Name</b></th>
      <th><b>Assigned Date</b></th>
      <th><b>Assigned By</b></th>
      <th><b>Actions</b></th>
    </tr>
  </thead>
  <tbody>
    {users.map((user, index) => (
      <tr key={user.id}>
        <td><b>{user.adoptiveParentId}</b></td>
        <td><b>{user.caseName}</b></td>
        <td><b>{user.assignedDate}</b></td>
        <td><b>{user.assignedBy}</b></td>
        <td>
          <div className="d-flex">
            <button className="" onClick={() => handleDelete(user.id)}>
              <i className="fas fa-trash" style={{ color: 'red' }}></i>
            </button>
            <button className="" onClick={() => handleEdit(user.id)}>
              <i className="fas fa-edit" style={{ color: 'blue' }}></i>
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
  );
};

export default Comp_create_case;



