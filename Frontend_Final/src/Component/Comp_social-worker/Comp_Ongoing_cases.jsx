import React, { useEffect, useState, useRef }  from 'react'
import { Card, Typography } from "@material-tailwind/react";
import { Link, useLocation, useNavigate } from 'react-router-dom';

// import Update_case from './Ongoing_case/Update_case';
// import Update_case from './Ongoing_case/Update_case';
 

const Comp_Ongoing_cases = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [users, setUser] = useState([]);
  const adoptiveParentIdRef = useRef(null);
  const [caseId, setCaseId] = useState(null);
  const [adoptiveParentId, setAdoptiveParentId] = useState(null);
  const safeParseArray = (value) => {
    if (!value || value === 'undefined' || value === 'null') return [];
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };


  useEffect(() => {
    const { caseId, adoptiveParentId } = location.state || {};
  
    if (caseId && adoptiveParentId) {
      setCaseId(caseId);
      setAdoptiveParentId(adoptiveParentId);
      sessionStorage.setItem('CaseId', caseId);
      console.log(caseId)
      sessionStorage.setItem('AdoptiveParentId', adoptiveParentId);
      console.log(adoptiveParentId)
      adoptiveParentIdRef.current = adoptiveParentId;
    } else {
      const storedCaseId = sessionStorage.getItem('CaseId');
      const storedAdoptiveParentId = sessionStorage.getItem('AdoptiveParentId');

      if (storedCaseId && storedAdoptiveParentId) {
        setCaseId(storedCaseId);
        setAdoptiveParentId(storedAdoptiveParentId);
        adoptiveParentIdRef.current = storedAdoptiveParentId;
      }
    }
  
    const fetchData = async () => {
      try {
        const cachedParents = safeParseArray(localStorage.getItem('adoptiveParentData'));
        if (cachedParents.length > 0) {
          const filteredCachedParents = adoptiveParentIdRef.current
            ? cachedParents.filter((item) => item.adoptiveParentId === adoptiveParentIdRef.current)
            : cachedParents;
          setUser(filteredCachedParents);
        }

        const adoptiveParentResponse = await fetch(
          'http://localhost:3000/marefiya/api/orphanageManager/getAdoptiveParent',
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          }
        );
        const fetchedAdoptiveParentData = await adoptiveParentResponse.json();
        const parentList = fetchedAdoptiveParentData?.data?.adoptiveParent || [];
        localStorage.setItem('adoptiveParentData', JSON.stringify(parentList));
        const filteredServerParents = adoptiveParentIdRef.current
          ? parentList.filter((item) => item.adoptiveParentId === adoptiveParentIdRef.current)
          : parentList;
        setUser(filteredServerParents);
      } catch (error) {
        console.error('Error fetching case data:', error);
      }
    };
  
    fetchData();
    const interval = setInterval(fetchData, 300000);
  
    return () => clearInterval(interval);
  }, [location.state, caseId]);

  const handleAdoptiveParentCaseLog = () => {
    // Pass the caseId and adoptiveParentId to the other component
    navigate('/View_case_logs');
  };
  const TABLE_HEAD = [
    "Parent ID",
    "Foster_Father",
    "Foster_Mother",
    "Email",
    "F_PhoneNo",
    "M_PhoneNo"
  ];

const TABLE_ROWS = users.map((row, index) => ({
  Parent_ID: row.adoptiveParentId || `parent-${index}`,
  Foster_Father: row.fosterFather || '—',
  Foster_Mother: row.fosterMother || '—',
  Email: row.email || '—',
  F_PhoneNo: row.fatherPhoneNumber || '—',
  M_PhoneNo: row.motherPhoneNumber || '—',
}));
  
    return (
      <React.Fragment>
      <Card className="h-full w-full overflow-scroll">
        <table className="w-full min-w-max table-auto text-left">
          <thead>
            <tr>
              {TABLE_HEAD.map((head, index) => (
                <th
                  key={`head-${index}`}
                  className="border-b border-blue-gray-100 bg-blue-gray-50 p-4"
                >
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal leading-none opacity-70"
                  >
                    {head}
                  </Typography>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TABLE_ROWS.map((row, index) => (
              <tr key={`parent-row-${index}`}>
                <td className="p-4 border-b border-blue-gray-50">
                  <Link to="/View_case_logs">  
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-medium"
                    >
                      {row.Parent_ID}

                    </Typography>
                  </Link>
                   
                  </td>
                  <td className="p-4 border-b border-blue-gray-50">
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-normal"
                    >
                      {row.Foster_Father}
                    </Typography>
                  </td>
                  <td className="p-4 border-b border-blue-gray-50">
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-normal"
                    >
                      {row.Foster_Mother}
                    </Typography>
                  </td>
                  <td className="p-4 border-b border-blue-gray-50">
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-normal"
                    >
                      {row.Email} 
                    </Typography>
                  </td>
                  <td className="p-4 border-b border-blue-gray-50">
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-normal"
                    >
                      {row.F_PhoneNo}
                    </Typography>
                  </td>
                  <td className="p-4 border-b border-blue-gray-50">
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-normal"
                    >
                      {row.M_PhoneNo}  
                    </Typography>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </Card>
      </React.Fragment>
    );
  }

export default Comp_Ongoing_cases;
