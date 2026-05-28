import React,{createContext, useEffect, useState} from 'react';
import { v4 as uuidv4 } from 'uuid';
import 'bootstrap/dist/css/bootstrap.min.css';

export const Case_contexts = createContext()

const Case_contextsProvider  = (props) => {

    const [parents, setParents] = useState([])
    const [cases, setCases] = useState([])

    const sortedCases = cases.sort((a,b)=>(a.case_id < b.case_id ? -1 : 1));

// useEffect(() => {
//     const fetchAdoptiveParentCaseLogData = async () => {
//         try {
//             // Check if client data is available in local storage
//             const adoptiveParentCaseLogDataFromStorage = localStorage.getItem('parents');
//             if (adoptiveParentCaseLogDataFromStorage) {
//                 const localAdoptiveParentCaseLogData = JSON.parse(adoptiveParentCaseLogDataFromStorage);
//                 setParents(localAdoptiveParentCaseLogData);
                

//                 // Check for updates on the server
//                 const response = await fetch('http://localhost:3004/marefiya/api/socialWorker/getAdoptiveParentCaseLog', {
//                     method: 'GET',
//                     headers: {
//                         'Content-Type': 'application/json',
//                     },
//                 });

//                 if (response.ok) {
//                     const data = await response.json();
//                     console.log('Server response:', data);
//                     const serverAdoptiveParentCaseLogData = data.data.adoptiveParentCaseLog;

//                     // Compare local and server data, update if necessary
//                     if (JSON.stringify(localAdoptiveParentCaseLogData) !== JSON.stringify(serverAdoptiveParentCaseLogData)) {
//                         localStorage.setItem('parents', JSON.stringify(serverAdoptiveParentCaseLogData));
//                         setParents(serverAdoptiveParentCaseLogData);
//                         console.log('Client data updated from server.');
//                     }
//                 } else {
//                     const responseText = await response.text();
//                     try {
//                         const errorData = JSON.parse(responseText);
//                         console.error('Error fetching data from server:', errorData);
//                     } catch (parseError) {
//                         console.error('Error fetching data from server:', response.status, response.statusText, responseText);
//                     }
//                 }
//             } else {
//                 // Fetch data from the server and save to local storage
//                 const response = await fetch('http://localhost:3004/marefiya/api/socialWorker/getAdoptiveParentCaseLog', {
//                     method: 'GET',
//                     headers: {
//                         'Content-Type': 'application/json',
//                     },
//                 });

//                 if (response.ok) {
//                     const data = await response.json();
//                     localStorage.setItem('parents', JSON.stringify(data.data.adoptiveParentCaseLog));
//                     setParents(data.data.adoptiveParentCaseLog);
//                     console.log('Client data fetched from server and saved to local storage.');
//                 } else {
//                     const responseText = await response.text();
//                     try {
//                         const errorData = JSON.parse(responseText);
//                         console.error('Error fetching data from server:', errorData);
//                     } catch (parseError) {
//                         console.error('Error fetching data from server:', response.status, response.statusText, responseText);
//                     }
//                 }
//             }
//         } catch (error) {
//             console.error('Error fetching client data:', error);
//         }
//     };

//     fetchAdoptiveParentCaseLogData();
//     const interval = setInterval(fetchAdoptiveParentCaseLogData, 300000); // 5 minutes

//     return () => {
//         clearInterval(interval);
//         console.log('Interval cleared when component unmounts.');
//     };
// }, []);


const addCase = (case_id,case_log,date,status) => {
    setCases([...cases , {id:uuidv4(), case_id,case_log,date,status}])
}

const deleteCase = (id) => {
    setCases(cases.filter(scase => scase.id !== id))
}

const updateCase = (id, updatedCase) => {
    setCases(cases.map((scase) => scase.id === id ? updatedCase : scase))
}

    return (
        <Case_contexts.Provider value={{sortedCases, addCase, deleteCase, updateCase}}>
            {props.children}
        </Case_contexts.Provider>
    )
}

export default Case_contextsProvider;