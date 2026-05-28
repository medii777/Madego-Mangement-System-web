import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './css/popup.css';

const Comp_create_case = () => {
  const {staffId} = useParams();
  const {fullName} = useParams();
  const [name, setName] = useState('');
  const [searchText, setSearchText] = useState('');
  const [cases, setCases] = useState([

  ]);

  const [staffOptions, setStaffOptions] = useState([
    { value: '001', label: 'John Doe' },
    { value: '002', label: 'Jane Smith' },
    { value: '003', label: 'Bob Johnson' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [caseId, setNewCaseId] = useState('');
  const [adoptiveParentId, setAdoptiveParentId] = useState('');
  const [newCaseName, setNewCaseName] = useState('');
  const [newAssignedDate, setNewAssignedDate] = useState('');
  const [newAssignedBy, setNewAssignedBy] = useState('');

  const handleStaffIdChange = (e) => {
    setStaffId(e.target.value);
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleSearchTextChange = (e) => {
    setSearchText(e.target.value);
  };

  const handleAddCase = () => {
    setShowModal(true);
  };

  const handleSaveChanges = () => {
    // Add logic to save changes to the database or other backend
    console.log('Saving changes:', { staffId, name, cases });
  };

  const handleStatusChange = (caseIndex) => {
    const updatedCases = [...cases];
    updatedCases[caseIndex].status = updatedCases[caseIndex].status === 'Open' ? 'Closed' : 'Open';
    setCases(updatedCases);
  };

  const handleCreateCase = () => {
    const newCase = {
      id: cases.length + 1,
      caseId: caseId,
      adoptiveParentId: adoptiveParentId,
      caseName: newCaseName,
      assignedDate: newAssignedDate,
      assignedBy: newAssignedBy,
      status: 'Open',
    };
    setCases([...cases, newCase]);
    setShowModal(false);
    setNewCaseId('');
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
    axios.post('http://localhost:3003/marefiya/api/orphanageManager/Create_case', userData)
      .then(result => console.log(result))
      .catch(err => console.log(err));
      async function fetchCaseData() {
        try {
          // Check if case data is available in local storage
          const caseDataFromStorage = localStorage.getItem('caseData');
          if (caseDataFromStorage) {
            const localCaseData = JSON.parse(caseDataFromStorage);
            console.log(localCaseData);
            // Check for updates on the server
            const response = await fetch('http://localhost:3003/marefiya/api/orphanageManager/getCase', {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
              },
            });
            const data = await response.text();
            const serverCaseData = data;
      
            // Compare local and server data, update if necessary
            if (localCaseData !== serverCaseData) {
              localStorage.setItem('caseData', serverCaseData);
              console.log(serverCaseData);
            }
          } else {
            // Fetch data from the server and save to local storage
            const response = await fetch('http://localhost:3003/marefiya/api/orphanageManager/getCase', {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
              },
            });
            const data = await response.text();
            localStorage.setItem('caseData', data);
            console.log(data);
          }
        } catch (error) {
          console.error('Error fetching case data:', error);
        }
      }
      
      fetchCaseData();
      
      const interval = setInterval(fetchCaseData, 300000);
      
      return () => clearInterval(interval);
  };

  const filteredCases = cases.filter((c) =>
    c.caseId.toLowerCase().includes(searchText.toLowerCase())
  );
  // const [filteredCases, setFilteredCases] = useState([]);
  // useEffect(() => {
  //   async function fetchCaseData() {
  //     try {
  //       const response = await axios.get('/api/cases');
  //       const cases = response.data;
  //       setFilteredCases(cases);
  //     } catch (error) {
  //       console.error('Error fetching case data:', error);
  //     }
  //   }
  //   fetchCaseData();
  // }, []);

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
    {/* <label htmlFor="name" style={{ fontSize: '18px' }}><b>Name: {fullName}</b></label> */}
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


          <div style={{ marginTop: '2.5rem' }}></div> 
            <table className="table">
  <thead>
    <tr style={{ width: '30%', fontSize: '15px' }}>
      <th><b>Case_Id</b></th>
      <th><b>Parent_Id</b></th>
      <th><b>Case Name</b></th>
      <th><b>Assigned Date</b></th>
      <th><b>Assigned By</b></th>
      <th><b>Status</b></th>
    </tr>
  </thead>
  <tbody>
    {filteredCases.map((c, index) => (
      <tr key={c.id}>
        <td><b>{c.caseId}</b></td>
        <td><b>{c.adoptiveParentId}</b></td>
        <td><b>{c.caseName}</b></td>
        <td><b>{c.assignedDate}</b></td>
        <td><b>{c.assignedBy}</b></td>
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

          <div className="d-flex justify-content-between">
          <button className="btn btn-success" onClick={handleSaveChanges}>
            <i className="fas fa-save mr-2"></i>
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comp_create_case;