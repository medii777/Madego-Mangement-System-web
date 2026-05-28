import React, { useEffect, useState } from 'react';
import MUIDataTable from "mui-datatables";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import axios from 'axios';

const Comp_view_social_worker = () => {

  const [users, setUsers] = useState([]);
  const columns = [
    {
      name: "staffId",
      label: "S_ID",
      options: {
        customBodyRender: (staffId, tableMeta, updateValue) => (
          <div>
            <a
              href={`Case/Create_Cases/${staffId}`}
              className="text-blue-500 hover:underline cursor-pointer"
            >
              {staffId}
            </a>
          </div>
        ),
      },
    },
    {
      name: "socialWokrerFullName",
      label: "Full Name",
      // options: {
      //   customBodyRender: (fullName, tableMeta, updateValue) => (
      //     <div>
      //       <a
      //         href={`/Case/Create_cases/${fullName}`}
      //         className="text-blue-500 hover:underline cursor-pointer"
      //       >
      //         {fullName}
      //       </a>
      //     </div>
      //   ),
      // },
    },
    {
      name: "email",
      label: "Email"
    },
    {
      name: "gender",
      label: "Gender",
      // options: {
      //   customBodyRender: (value) =>
      //     <p className={`capitalize px-3 py-1 inline-block rounded-full ${value === "male" ? "bg-blue-500 text-white" : "bg-pink-500 text-white"}`}>{value}</p>
      // },
    },
    {
      name: "phoneNumber",
      label: "Phone Number",
    },
    {
      name: "status",
      label: "status",
      options: {
        filter: true,
        filterType: 'dropdown'
      }
    }
  ];
  
 

  useEffect(() => {
    const fetchSocialWorkers = async () => {
      try {
        // Check if staff data is available in local storage
        const socialWorkerFromStorage = localStorage.getItem('socialWorkerData');
        if (socialWorkerFromStorage) {
          const localSocialWorkerData = JSON.parse(socialWorkerFromStorage);
          setUsers(localSocialWorkerData);
  
          // Check for updates on the server
          const response = await fetch('http://localhost:3000/marefiya/api/systemAdmin/getSocialWorker', {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          });
          const data = await response.json();
          const serverSocialWorkerData = data.data.staff;
  
          // Compare local and server data, update if necessary
          if (JSON.stringify(localSocialWorkerData) !== JSON.stringify(serverSocialWorkerData)) {
            localStorage.setItem('socialWorkerData', JSON.stringify(serverSocialWorkerData));
            setUsers(serverSocialWorkerData);
          }
        } else {
          // Fetch data from the server and save to local storage
          const response = await fetch('http://localhost:3000/marefiya/api/systemAdmin/getSocialWorker', {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          });
          const data = await response.json();
          localStorage.setItem('socialWorkerData', JSON.stringify(data.data.staff));
          setUsers(data.data.staff);
        }
      } catch (error) {
        console.error('Error fetching child:', error);
      }
    };
  
    fetchSocialWorkers();
      const interval = setInterval(fetchSocialWorkers, 300000);
    
      return () => clearInterval(interval);
  }, []);


  const options = {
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
            title={"View Social Worker"}
            data={users}
            columns={columns}
            options={options}
          />
        </ThemeProvider>
      </div>
    </div>
  )
}

export default Comp_view_social_worker