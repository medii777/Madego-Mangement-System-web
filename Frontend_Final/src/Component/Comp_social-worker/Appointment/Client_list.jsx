import { Modal, Button, Alert} from 'react-bootstrap';
import React,{useContext, useEffect, useState } from 'react';
import {Client_context} from './Client_context';
import Client from './Client';
import Comp_AddForm from './Comp_AddForm';
import Pagination from './Pagination';

const Client_list = () => {
    const {sortedClients} = useContext(Client_context);
    const [showAlert, setShowAlert] = useState(false);
    const [show, setShow] = useState(false);   
    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [clientsPerPage] = useState(5);

    const totalPagesNum = Math.ceil(sortedClients.length / clientsPerPage);

    // Clamp currentPage so it never exceeds the available pages
    const safePage = Math.max(1, Math.min(currentPage, totalPagesNum || 1));

    const indexOfLastClient = safePage * clientsPerPage;
    const indexOfFirstClient = indexOfLastClient - clientsPerPage;
    const currentClients = sortedClients.slice(indexOfFirstClient, indexOfLastClient);

    const handleShowAlert = () => {
        setShowAlert(true);
        setTimeout(()=> {
            setShowAlert(false);
        }, 2000);
    };

    useEffect(() => {
        handleClose();
        return () => {
            handleShowAlert();
        };
    }, [sortedClients]);

    // const handleFetch = async (e) => {
    //     e.preventDefault();
        
    //     const fetchChildLogData = async () => {
    //         try {
    //           // Fetch data from the server
    //           const response = await axios.get(
    //             "http://localhost:3004/marefiya/api/socialWorker/getAppointment"
    //           );
        
    //           if (response.data && response.data.status === 'success') {
    //             const serverChildLogData = response.data.data.appointment;
        
    //             // Save the data to local storage
    //             localStorage.setItem('appointmentData', JSON.stringify(serverChildLogData));
        
    //             // Update the state with the server data
    //             setClients(serverChildLogData);
    //           } else {
    //             console.error('Error fetching case log:', response.data ? response.data.message : 'Unknown error');
    //           }
    //         } catch (error) {
    //           console.error('Error fetching Case:', error.message);
    //         }
    //       };

                
    //     fetchChildLogData();
    //     const interval = setInterval(fetchChildLogData, 300000);
      
    //     return () => clearInterval(interval);
  
    // };



    // useEffect(() => {
    //     const fetchClientData = async () => {
    //       try {
    //         // Check if client data is available in local storage
    //         const clientDataFromStorage = localStorage.getItem('clients');
    //         console.log("yes",clientDataFromStorage)
    //         if (clientDataFromStorage) {
    //           const localClientData = JSON.parse(clientDataFromStorage);
    //           setClients(localClientData);
      
    //           // Check for updates on the server
    //           const response = await fetch('http://localhost:3004/marefiya/api/socialWorker/getAppointment', {
    //             method: 'GET',
    //             headers: {
    //               'Content-Type': 'application/json',
    //             },
    //           });
    //           const data = await response.json();
    //           console.log('Server response:', data);
    //           const serverClientData = data.data.appointment;
      
    //           // Compare local and server data, update if necessary
    //           if (JSON.stringify(localClientData) !== JSON.stringify(serverClientData)) {
    //             localStorage.setItem('clients', JSON.stringify(serverClientData));
    //             setClients(serverClientData);
    //             console.log('Client data updated from server.');
    //           }
    //         } else {
    //           // Fetch data from the server and save to local storage
    //           const response = await fetch('http://localhost:3004/marefiya/api/socialWorker/getAppointment', {
    //             method: 'GET',
    //             headers: {
    //               'Content-Type': 'application/json',
    //             },
    //           });
    //           const data = await response.json();
    //           localStorage.setItem('clients', JSON.stringify(data.data.appointment));
    //           setClients(data.data.appointment);
    //           console.log('Client data fetched from server and saved to local storage.');
    //         }
    //       } catch (error) {
    //         console.error('Error fetching client data:', error);
    //       }
    //     };
      
    //     fetchClientData();
    //     const interval = setInterval(fetchClientData, 300000); // 5 minutes
      
    //     return () => {
    //       clearInterval(interval);
    //       console.log('Interval cleared when component unmounts.');
    //     };
    //   }, []);

    return (
    <>
    <div className="table-title">
        <div className="row">
            <div className="col-sm-6">
                <h2>Manage <b>Appointments</b></h2>
            </div>
            <div className="col-sm-6">
                <Button onClick={handleShow} className="btn btn-success" data-toggle="modal"><i className="material-icons">&#xE147;</i> <span>Add Appointment</span></Button>					
            </div>
        </div>
    </div>

    <Alert show={showAlert} variant="success">
        Client List Updated Succefully!
    </Alert>

    <table className="table table-striped table-hover border border-gray-50" >
        <thead>
            <tr>
                <th>App ID</th>
                <th>SW ID</th>
                <th>Case</th>
                <th>Description</th>
                <th>Date</th>
                <th >Actions</th>
            </tr>
        </thead>
        <tbody>

                {
                  currentClients.map(client => (
                      <tr key={client.appointmentId}>
                        <Client client={client} />
                    </tr>
                  ))  
                }          

        </tbody>
    </table>

    <Pagination pages = {totalPagesNum}
                setCurrentPage={setCurrentPage}
                currentClients ={currentClients}
                sortedClients = {sortedClients}
                currentPage={safePage} />

    <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
            <Modal.Title>
                Add Client
            </Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Comp_AddForm />
        </Modal.Body>
        {/* <Modal.Footer>
                <Button onClick={handleClose}
                className='btn'>
                    Close Button
                </Button>
        </Modal.Footer> */}
    </Modal>
    </>
    )
}

export default Client_list;