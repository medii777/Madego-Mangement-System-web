
import React, { useEffect,useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLocation, useNavigate } from 'react-router-dom';

const Comp_dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const staffIdRef = useRef(null);

  const [searchText, setSearchText] = useState('');
  const [caseData, setCaseData] = useState([]);
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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

  const handleAddCase = () => {
    setShowModal(true);
  };
const handleChange = (event) => {
    setStaffId(event.target.value);
  };

  const handleCaseLog = (caseId, adoptiveParentId, childId) => {
    // Pass the caseId and adoptiveParentId to the other component
    navigate('/Assigned_Cases', { state: { caseId, adoptiveParentId, childId } });
  };

  const handleAssessment = () => {
    navigate('/Client_assessment');
    
  };

  useEffect(() => {
    const { staffId } = location.state || {};
    if (!staffId) {
      // If staffId is not available in location.state, try to get it from sessionStorage
      const storedStaffId = sessionStorage.getItem('staffId');
      if (storedStaffId) {
        staffIdRef.current = storedStaffId;
      } else {
        // If staffId is not available in sessionStorage either, return early and don't execute the rest of the code
        return;
      }
    } else {
      staffIdRef.current = staffId;
      // Store the staffId in sessionStorage
      sessionStorage.setItem('staffId', staffId);
    }
    const fetchData = async () => {
      try {
        console.log("another staffId:", staffIdRef.current);
        const caseDataFromStorage = localStorage.getItem('caseData');
        if (caseDataFromStorage) {
          const localCaseData = JSON.parse(caseDataFromStorage);
          const filteredLocalCases = localCaseData.filter(
            (caseItem) => caseItem.staffId === staffIdRef.current
          );
          
          // Update the caseData state with the filtered local cases
          setCaseData(filteredLocalCases);
          
          // Check for updates on the server
          const caseResponse = await fetch(
            `http://localhost:3000/marefiya/api/orphanageManager/getCase`,
            {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
              },
            }
          );
          const fetchedCaseData = await caseResponse.json();
          
          // Filter the server cases to only include those with matching staffId
          const filteredServerCases = fetchedCaseData.data.Case.filter(
            (caseItem) => caseItem.staffId === staffIdRef.current
          );
          
          // Compare local and server data, update if necessary
          if (
            JSON.stringify(filteredLocalCases) !==
            JSON.stringify(filteredServerCases)
          ) {
            localStorage.setItem(
              'caseData',
              JSON.stringify(filteredServerCases)
            );
            // Update the caseData state with the filtered server cases
            setCaseData(filteredServerCases);
          }
        } else {
          // Fetch data from the server and save to local storage
          const caseResponse = await fetch(
            `http://localhost:3000/marefiya/api/orphanageManager/getCase`,
            {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
              },
            }
          );
          
          // Save the fetched case data to local storage
          const fetchedCaseData = await caseResponse.json();
          
          // Filter the cases to only include those with matching staffId
          const filteredCases = fetchedCaseData.data.Case.filter(
            (caseItem) => caseItem.staffId === staffIdRef.current
          );
          localStorage.setItem('caseData', JSON.stringify(filteredCases));
          setCaseData(filteredCases);
        }
      } catch (error) {
        console.error('Error fetching case data:', error);
      }
    };
  
    fetchData();
    const interval = setInterval(fetchData, 300000);
    const handleCaseDataUpdated = () => fetchData();
    window.addEventListener('caseDataUpdated', handleCaseDataUpdated);
  
    return () => {
      clearInterval(interval);
      window.removeEventListener('caseDataUpdated', handleCaseDataUpdated);
    };
  }, [location.state]);
 
  return (
    <div className="card  flex space-x-10  pl-[1%] pr-[1%] ml-[25%] mr-[4%] pt-[6%] pb-4 border rounded-lg">
      <div className="card">
        <div className="card-header">
          <h4>Assigned Adoptive parent Case</h4>
        </div>
        <div className="card-body">
        <div className="form-group d-flex align-items-center">
  <i className="fas fa-user fa-8x mr-3"></i>
  <div>
  <div>
      <label
        htmlFor="staffId"
        style={{ fontSize: '18px', fontWeight: 'bold' }}
      >
        Social Worker ID: {staffIdRef.current}
      </label>
    </div>
    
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

            <div style={{ marginTop: '1.5rem' }}></div>
          <div style={{ marginTop: '2.5rem' }}></div> 
          <table className="table">
          <thead>
  <tr style={{ width: '30%', fontSize: '15px' }}>
    {/* <th><b>SW ID</b></th> */}
    <th><b>Case ID</b></th>
    <th><b>Parent ID</b></th>
    <th><b>Child ID</b></th>
    <th><b>Case Name</b></th>
    <th><b>Assigned Date</b></th>
    <th><b>Assigned By</b></th>
    <th><b>CaseDoc</b></th>
  </tr>
</thead>
<tbody>
{caseData
  .map((caseItem) => (
    <tr key={caseItem.caseId}>
      <td><b>{caseItem.caseId}</b></td>
      <td><b>{caseItem.adoptiveParentId}</b></td>
      <td><b>{caseItem.childId}</b></td>
      <td><b>{caseItem.newCaseName}</b></td>
      <td><b>{caseItem.newAssignedDate}</b></td>
      <td><b>{caseItem.newAssignedBy}</b></td>
      <td>
        <button onClick={() => handleAssessment()}>
          <i className="fa fa-pencil-square-o"></i>
        </button>
      </td>
      <td>
        <button onClick={() => handleCaseLog(caseItem.caseId, caseItem.adoptiveParentId, caseItem.childId)} className="fa fa-book"></button>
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

export default Comp_dashboard;

