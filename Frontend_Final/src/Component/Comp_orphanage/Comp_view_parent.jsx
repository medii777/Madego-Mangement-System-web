import React, { useCallback, useEffect, useMemo, useState } from 'react'
import MUIDataTable from "mui-datatables";
import { createTheme, ThemeProvider } from '@mui/material/styles'


const Comp_view_parent = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const safeParseArray = (value) => {
    if (!value || value === 'undefined' || value === 'null') return [];
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const columns = useMemo(() => [
    {
      name: "adoptiveParentId",
      label: "AP_ID"
    },
    {
      name: "fosterFather",
      label: "Foster Father Name"
    },
    {
      name: "fosterMother",
      label: "Foster Mother Name"
    },
    {
      name: "email",
      label: "Email"
    },
    {
      name: "fatherPhoneNumber",
      label: "Foster Father Phone No."
    },
    {
      name: "motherPhoneNumber",
      label: "Foster Mother phone No."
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
  ], []);

  const fetchAdoptiveParent = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/marefiya/api/orphanageManager/getAdoptiveParent', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      const serverAdoptiveParentData = data?.data?.adoptiveParent || [];
      setUsers(serverAdoptiveParentData);
      localStorage.setItem('adoptiveParentData', JSON.stringify(serverAdoptiveParentData));
    } catch (error) {
      console.error('Error fetching adoptive parent:', error);
      const adoptiveParentFromStorage = localStorage.getItem('adoptiveParentData');
      setUsers(safeParseArray(adoptiveParentFromStorage));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const cached = localStorage.getItem('adoptiveParentData');
    setUsers(safeParseArray(cached));
    fetchAdoptiveParent();
    const interval = setInterval(fetchAdoptiveParent, 10000);

    const handleFocus = () => fetchAdoptiveParent();
    window.addEventListener('focus', handleFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
    };
  }, [fetchAdoptiveParent]);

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
            title={"View Adoptive Parent"}
            data={users}
            columns={columns}
            options={options}
            key={`${users.length}-${isLoading ? 'loading' : 'ready'}`}
          />
        </ThemeProvider>

      </div>
    </div>
  )
}

export default Comp_view_parent
