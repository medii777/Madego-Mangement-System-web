import React, { useState } from 'react';

const Comp_createCasePage = () => {
  const [newCaseNumber, setNewCaseNumber] = useState('');
  const [newCaseName, setNewCaseName] = useState('');
  const [newAssignedDate, setNewAssignedDate] = useState('');
  const [newAssignedBy, setNewAssignedBy] = useState('');

  const handleCreateCase = () => {
    // Handle the case creation logic here
    console.log('New Case:', {
      caseNumber: newCaseNumber,
      caseName: newCaseName,
      assignedDate: newAssignedDate,
      assignedBy: newAssignedBy,
    });
  };

  return (
    <div className="container my-5">
      <h1 className="font-weight-bold">Create Case</h1>
      <form>
        <div className="form-group">
          <label htmlFor="caseNumber" className="font-weight-bold">
            Case Number
          </label>
          <input
            type="text"
            className="form-control border-0 border-bottom"
            id="caseNumber"
            value={newCaseNumber}
            onChange={(e) => setNewCaseNumber(e.target.value)}
          />
        </div>
        {/* Repeat the same structure for the other form fields */}
        <div className="d-flex justify-content-end">
          <button
            type="button"
            className="btn btn-secondary mr-2"
            onClick={() => setShowModal(false)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleCreateCase}
          >
            Create
          </button>
        </div>
      </form>
    </div>
  );
};

export default Comp_createCasePage;