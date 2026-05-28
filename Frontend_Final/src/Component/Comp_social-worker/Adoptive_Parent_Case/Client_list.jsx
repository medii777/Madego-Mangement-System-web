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
    const [currentPage, setCurrentPage] = useState(4);
    const [clientsPerPage] = useState(5)
    const indexOfLastClient = currentPage * clientsPerPage;
    const indexOfFirstClient = indexOfLastClient - clientsPerPage;
    const currentClients = sortedClients.slice(indexOfFirstClient, indexOfLastClient);
    const totalPagesNum = Math.ceil(sortedClients.length / clientsPerPage);

    const handleShowAlert = () => {
        setShowAlert(true);
        setTimeout(()=> {
            setShowAlert(false);
        }, 2000)
    }

    useEffect(() => {
        handleClose();

        return () => {
            handleShowAlert();
        }
    }, [sortedClients])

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

    <table className="table table-striped table-hover border border-gray-50">
        <thead>
            <tr>
                <th>App ID</th>
                <th>SW ID</th>
                <th>Title</th>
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
                sortedClients = {sortedClients} />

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