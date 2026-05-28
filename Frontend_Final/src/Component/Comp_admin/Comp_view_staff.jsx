import React, { useEffect, useState } from 'react'
import MUIDataTable from "mui-datatables";
import { createTheme, ThemeProvider } from '@mui/material/styles'
import axios from "axios"


const Comp_view_staff = () => {
  const [users, setUsers] = useState([]);
  const columns = [
    {
      name: "staffId",
      label: "S_ID"
    },
    {
      name: "fullName",
      label: "Full Name"
    },
    {
      name: "email",
      label: "Email"
    },

    {
      name: "gender",
      label: "Gender",

    },
    {
      name: "role",
      label: "Role",
    },
    {
      name: "phoneNumber",
      label: "Phone Number",
    },
    {
      name: "Reset Password",
      label: "Action",
      options: {
        customBodyRender: (value) =>
          <p className={`capitalize px-3 py-1 inline-block rounded-full ${value == "male" ? "bg-blue-500 text-white" : "bg-pink-500 text-white"}`}>Reset</p>
      },
    }

    // {
    //   name:"domain",
    //   label: "Domain",
    //   options:{
    //     customBodyRender:(value) => (
    //     <a href={'https://'+ value}
    //     target='_blank'
    //      className='bg-rose-600 px-3 py-1 rounded-md text-white'>
    //       open
    //     </a>
    //     ),
    //   filter: false,
    //   },

    // },
  ];

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        // Always fetch fresh data from the server
        const response = await fetch('http://localhost:3000/marefiya/api/systemAdmin/getStaff', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch staff data');
        }
        
        const data = await response.json();
        
        // Process the data to ensure it has the required fields
        const processedStaff = data.data.staff.map(staff => ({
          ...staff,
          fullName: `${staff.firstName || ''} ${staff.middleName || ''} ${staff.lastName || ''}`.replace(/\s+/g, ' ').trim(),
          phoneNumber: staff.phoneNumber || 'N/A',
          gender: staff.gender || 'Not specified',
          role: staff.role || 'Not specified'
        }));
        
        // Update state with processed data
        setUsers(processedStaff);
        
        // Update local storage with the processed data
        localStorage.setItem('staffData', JSON.stringify(processedStaff));
        
        console.log('Fetched staff data:', processedStaff);
      } catch (error) {
        console.error('Error fetching staff:', error);
      }
    };
  
    fetchStaff();
    // Refresh data every 5 minutes
    const interval = setInterval(fetchStaff, 300000);
  
    return () => clearInterval(interval);
  }, [setUsers, columns]);

  const options = {
    //  filterType: 'checkbox',
    selectableRows: 'multiple',
    elevation: 0,
    rowsPerPage: 5,
    rowsPerPageOptions: [5, 10, 15, 20],
  };
  const getMuiTheme = () => createTheme({
    typography: {
      fontFamily: "sans-serif"
    },
    palette: {
      background: {
        paper: "#ffffff",
        // default: "#291F41",
      },
      mode: "light"

    },
    components: {
      MuiTableCell: {
        styleOverrides: {
          head: {
            padding: "10px 4px",
            color: " #272142",
            fontSize: '20px',
            fontWeight: 'bold',


          },
          body: {
            padding: "7px 15px",
            color: " #272142",
          },

        }
      }
    }


  })
  return (
    <div className=' py-[10%] ml-[20%] w-[80%] min-h-screen grid place-items-center'>
      <div className='w-10/12 max-w-4xl'>
        <ThemeProvider theme={getMuiTheme()}>
          <MUIDataTable
            title={"View Staff"}
            data={users}
            columns={columns}
            options={options}
          />
        </ThemeProvider>

      </div>
    </div>
  )
}

export default Comp_view_staff
