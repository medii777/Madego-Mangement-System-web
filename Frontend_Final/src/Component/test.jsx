import React, { useState } from 'react';

const StaffManagementCard = () => {
  const [staffId, setStaffId] = useState('');
  const [name, setName] = useState('');
  const [searchText, setSearchText] = useState('');
  const [cases, setCases] = useState([
    { id: 1, caseNumber: 'ABC-123', status: 'Open' },
    { id: 2, caseNumber: 'XYZ-456', status: 'Closed' },
    { id: 3, caseNumber: 'DEF-789', status: 'Open' },
  ]);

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
    const newCase = { id: cases.length + 1, caseNumber: 'NEW-CASE', status: 'Open' };
    setCases([...cases, newCase]);
  };

  const handleSaveChanges = () => {
    // Add logic to save changes to the database or other backend
    console.log('Saving changes:', { staffId, name, cases });
  };

  const filteredCases = cases.filter((c) =>
    c.caseNumber.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="card">
      <div className="card-header">
        <h4>Staff Management</h4>
      </div>
      <div className="card-body">
        <div className="form-group">
          <label htmlFor="staffId">Staff ID:</label>
          <input
            type="text"
            id="staffId"
            className="form-control"
            value={staffId}
            onChange={handleStaffIdChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            className="form-control"
            value={name}
            onChange={handleNameChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="search">Search by Case Number:</label>
          <input
            type="text"
            id="search"
            className="form-control"
            value={searchText}
            onChange={handleSearchTextChange}
          />
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Case Number</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredCases.map((c) => (
              <tr key={c.id}>
                <td>{c.caseNumber}</td>
                <td>{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="d-flex justify-content-end">
          <button className="btn btn-primary mr-2" onClick={handleAddCase}>
            Add
          </button>
          <button className="btn btn-success" onClick={handleSaveChanges}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default StaffManagementCard;