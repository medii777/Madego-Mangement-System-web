import React, { useState, useEffect } from 'react';
import AdminNavbar from '../AdminNavbar';
import { FaUser } from 'react-icons/fa';
import '../Comp_orphanage/css/dashboard.css'
const Comp_dashboard = () => {
  const [staffCount, setStaffCount] = useState(0);
  const [childCount, setChildCount] = useState(0);
  const [socialWorkerCount, setSocialWorkerCount] = useState(0);
  const [cases, setCases] = useState([]);
  const [children, setChildren] = useState([]);
  const [parents, setParents] = useState([]);

  const fetchStaffCount = async () => {
    try {
      const response = await fetch('http://localhost:3000/marefiya/api/systemAdmin/workingStaff');
      const data = await response.json();
      setStaffCount(data.data.staffCount);
    } catch (error) {
      console.error('Error fetching staff count:', error);
    }
  };

  const fetchChildCount = async () => {
    try {
      const response = await fetch('http://localhost:3000/marefiya/api/systemAdmin/getChildProfile');
      const data = await response.json();
      setChildCount(data.data.childProfile.length);
    } catch (error) {
      console.error('Error fetching child count:', error);
    }
  };

  const fetchSocialWorkerCount = async () => {
    try {
      const response = await fetch('http://localhost:3000/marefiya/api/systemAdmin/getSocialWorker');
      const data = await response.json();
      setSocialWorkerCount(data.data.staff.length);
    } catch (error) {
      console.error('Error fetching social worker count:', error);
    }
  };

  const fetchCases = async () => {
    try {
      const response = await fetch('http://localhost:3000/marefiya/api/systemAdmin/getCases');
      const data = await response.json();
      console.log('*** Got cases data ***', data);
      setCases(data.data?.cases || []);
    } catch (error) {
      console.error('Error fetching cases:', error);
    }
  };

  const fetchChildren = async () => {
    try {
      const response = await fetch('http://localhost:3000/marefiya/api/systemAdmin/getChildProfile');
      const data = await response.json();
      console.log('*** Got children data ***', data);
      setChildren(data.data?.childProfile || []);
    } catch (error) {
      console.error('Error fetching children:', error);
    }
  };

  const fetchParents = async () => {
    try {
      const response = await fetch('http://localhost:3000/marefiya/api/systemAdmin/getAdoptiveParents');
      const data = await response.json();
      console.log('*** Got parents data ***', data);
      setParents(data.data?.adoptiveParents || []);
    } catch (error) {
      console.error('Error fetching parents:', error);
    }
  };

  useEffect(() => {
    fetchStaffCount();
    fetchChildCount();
    fetchSocialWorkerCount();
    fetchCases();
    fetchChildren();
    fetchParents();
  }, []);

  const tableHeaders = ['Case ID', 'Child Name', 'Social Worker'];
  const tableData = cases.slice(0, 5).map(caseItem => [
    caseItem.caseId || 'N/A',
    caseItem.childName || 'N/A',
    caseItem.assignedSocialWorker || 'N/A'
  ]);

  const tableCase = ['Child ID', 'Child Name', 'Adoptive Parent'];
  const tableDataCase = children.slice(0, 5).map(child => [
    child.childId || 'N/A',
    `${child.firstName || ''} ${child.lastName || ''}`.trim() || 'Unknown Child',
    child.adoptiveParentName || 'Not Assigned'
  ]);

  const staff = [
    {
      title: 'Child Profile',
      icon: <FaUser />,
      Number: childCount.toString(),
    },
    {
      title: 'Working Staff',
      icon: <FaUser />,
      Number: staffCount.toString(),
    },
    {
      title: 'Social Worker',
      icon: <FaUser />,
      Number: socialWorkerCount.toString(),
    },
  ];



  return (
    <div className="w-full">
      <AdminNavbar />
      <div className='content flex-grow overflow-y-auto'>
        <h1 className=' ml-[28%] mt-[5%] mb-3 text-4xl font-bold'>Dashboard</h1>
        <div className="  flex space-x-10  card-container pl-[8%] pr-[8%]   ml-[25%] mr-[4%] pt-[6%] border rounded-lg pb-4">
          {staff.map((item) => (
            <div className='card-1 flex-1 p-3 border rounded-lg  bg-blue-100'>
              <div className="card-cover bg-white px-10 py-6 flex items-center justify-center border rounded-lg text-blue-600">{item.icon}</div>
              <div className="card-title bg-white   mt-5">
                <h5>{item.title}</h5>
              </div>
              <div>
                <h6 className='text-black mt-2 text-2xl font-bold'>{item.Number}</h6>
              </div>
            </div>
          ))}
        </div>
        <div className='flex table-header mt-5 mb-3'>
          <h2 className=' mt-[5%] ml-[35%] text-2xl font-bold'>Recent Cases</h2>
          <h2 className=' mt-[5%] ml-[18%] text-2xl font-bold'>Recent Children</h2>
        </div>
        <div className='table-1 flex'>
          <table className="table-auto ml-[28%] mr-[5%] w-[30%] mt-[1%] text-left">
            <thead>
              <tr>
                {tableHeaders.map((header) => (
                  <th key={header} className="px-4 py-5 bg-blue-100 border border-blue-300 font-medium tracking-wider">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr key={`case-row-${index}`}>
                  {row.map((cell, cellIndex) => (
                    <td key={`case-cell-${index}-${cellIndex}`} className="border border-gray-300 px-4 py-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <table className="table-auto w-[30%] mt-[1%] text-left">
            <thead>
              <tr>
                {tableCase.map((header) => (
                  <th key={header} className="px-4 py-5 bg-blue-100 border border-blue-300 font-medium tracking-wider">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableDataCase.map((row, index) => (
                <tr key={`child-row-${index}`}>
                  {row.map((cell, cellIndex) => (
                    <td key={`child-cell-${index}-${cellIndex}`} className="border border-gray-300 px-4 py-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <br />
      <br />
    </div>
  );
};

export default Comp_dashboard;