import React, { useEffect, useState } from 'react'
import MUIDataTable from "mui-datatables";
import { createTheme, ThemeProvider } from '@mui/material/styles'
import axios from "axios"


const Comp_view_child_pp = () => {
  const [users, setUsers] = useState([]);
  const columns = [
    {
      name: "childId",
      label: "CH_ID"
    },
    {
      name: "fullName",
      label: "Full Name"
    },
    {
     name: "gender",
     label: "Gender"
    },
    {
      name: "childDOB",
      label: "Date of Birth",
      type: "date"
      // options: {
      //   customBodyRender: (value) => {
      //     // Format the date as needed (e.g., "YYYY-MM-DD")
      //     return value ? value.toISOString().slice(0, 10) : "";
      //   },
      // },
    },

    // {
    //   name: "Action",
    //   label: "Action",
    // }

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
    const fetchChildProfile = async () => {
      try {
        const response = await fetch('http://localhost:3000/marefiya/api/systemAdmin/getChildProfile', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        if (!response.ok) {
          console.error('HTTP error:', response.status, response.statusText);
          // Try alternative endpoint or show empty state
          setUsers([]);
          return;
        }
        
        const data = await response.json();
        const serverChildProfileData = data.data.childProfile;
        setUsers(serverChildProfileData);
        localStorage.setItem('childProfileData', JSON.stringify(serverChildProfileData));
      } catch (error) {
        console.error('Error fetching child:', error);
        // Show empty state on error
        setUsers([]);
      }
    };

    fetchChildProfile();
    // Refresh data every 5 minutes
    const interval = setInterval(fetchChildProfile, 300000);
    
    return () => clearInterval(interval);
  }, [setUsers]);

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
            title={"View Child"}
            data={users}
            columns={columns}
            options={options}
          />
        </ThemeProvider>

      </div>
    </div>
  )
}

export default Comp_view_child_pp
