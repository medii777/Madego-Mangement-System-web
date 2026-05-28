import React, { useEffect, useState, useRef }  from 'react'
import { Card, Typography } from "@material-tailwind/react";
import { Link, useLocation, useNavigate } from 'react-router-dom';
 

const Comp_Ongoing_case = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const childIdRef = useRef(null);
  const [caseId, setCaseId] = useState(null);
  const [childId, setChildId] = useState(null);

  useEffect(() => {
    const {caseId, childId } = location.state || {};
  
    if (caseId && childId) {
      setCaseId(caseId);
      setChildId(childId);
      sessionStorage.setItem('CaseId', caseId);
      console.log(caseId)
      sessionStorage.setItem('ChildId', childId);
      console.log(childId)
      childIdRef.current = childId;
    } else {
      const storedCaseId = sessionStorage.getItem('CaseId');
      const storedChildId = sessionStorage.getItem('ChildId');

      if (storedChildId) {
        setCaseId(storedCaseId);
        setChildId(storedChildId);
        childIdRef.current = storedChildId;
      }
    }
  
    const fetchChildData = async () => {
      try {
        const childProfileDataFromStorage = localStorage.getItem('childProfileData');
        if (childProfileDataFromStorage) {
          const localChildProfileData = JSON.parse(childProfileDataFromStorage);
          const filteredLocalChilds = localChildProfileData.filter(
            (caseItem) => caseItem.childId === childIdRef.current
          );
  
          // Update the caseData state with the filtered local cases
          setUsers(filteredLocalChilds);
  
          // Check for updates on the server
          if (childIdRef.current) {
            const childResponse = await fetch(
              `http://localhost:3000/marefiya/api/orphanageManager/getChildProfile/${childIdRef.current}`,
              {
                method: 'GET',
                headers: {
                  'Content-Type': 'application/json',
                },
              }
            );
            const fetchedChildProfileData = await childResponse.json();
            
            // Compare local and server data, update if necessary
            if (
              JSON.stringify(filteredLocalChilds) !==
              JSON.stringify(fetchedChildProfileData.data.childProfile)
            ) {
              localStorage.setItem('childProfileData', JSON.stringify(fetchedChildProfileData.data.childProfile));
              // Update the caseData state with the fetched server cases
              setUsers(fetchedChildProfileData.data.childProfile);
            }
          }
        } else {
          // Fetch data from the server and save to local storage
          if (childIdRef.current) {
            const childResponse = await fetch(
              `http://localhost:3000/marefiya/api/orphanageManager/getChildProfile/${childIdRef.current}`,
              {
                method: 'GET',
                headers: {
                  'Content-Type': 'application/json',
                },
              }
            );
  
            // Save the fetched case data to local storage
            const fetchedChildProfileData = await childResponse.json();
            localStorage.setItem('childProfileData', JSON.stringify(fetchedChildProfileData.data.childProfile));
            setUsers(fetchedChildProfileData.data.childProfile);
          }
        }
      } catch (error) {
        console.error('Error fetching case data:', error);
      }
    };
  
    fetchChildData();
    const interval = setInterval(fetchChildData, 300000);
  
    return () => clearInterval(interval);
  }, [location.state, caseId]);
  const TABLE_HEAD = [
    "Child ID",
    "Full Name",
    "Gender",
    "Language",
    "Remark"
  ];

const TABLE_ROWS = users.map((row, index) => ({
  Child_ID: row.childId || `child-${index}`,
  Full_Name: row.fullName,
  Gender: row.gender,
  Language: row.language,
  Remark: row.remark,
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
              <tr key={`child-row-${index}`}>
                <td className="p-4 border-b border-blue-gray-50">
                  <Link to={`/View_case_logs/${row.Child_ID}`}>
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-medium"
                    >
                      {row.Child_ID}

                    </Typography>
                  </Link>
                </td>
                <td className="p-4 border-b border-blue-gray-50">
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {row.Full_Name}
                  </Typography>
                </td>
                <td className="p-4 border-b border-blue-gray-50">
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {row.Gender}
                  </Typography>
                </td>
                <td className="p-4 border-b border-blue-gray-50">
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {row.Language}
                  </Typography>
                </td>
                <td className="p-4 border-b border-blue-gray-50">
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {row.Remark}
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

export default Comp_Ongoing_case
