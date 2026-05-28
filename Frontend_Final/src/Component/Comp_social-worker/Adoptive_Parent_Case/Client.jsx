import React,{useContext, useState, useEffect} from 'react';
import {Client_context} from './Client_context';
import { Modal, Button, OverlayTrigger, Tooltip } from 'react-bootstrap';
import Comp_EditForm from './Comp_EditForm'
import '../social.css'



const Client = ({client}) => {

    const {deleteClient} = useContext(Client_context)

    const [show, setShow] = useState(false);
    
    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);

    useEffect(() => {
        handleClose()
    }, [client])

    return (
        <>
            <td>{client.appointmentId}</td>
            <td>{client.staffId}</td>
            <td>{client.appointmentTitle}</td>
            <td>{client.appointmentDescription}</td>
            <td>{client.appointmentDate}</td>
            <td>
                <OverlayTrigger
                    overlay={
                        <Tooltip id={`tooltip-top`}>
                            Edit
                        </Tooltip>
                    }>
                    <button onClick={handleShow}  className="btn text-warning btn-act " data-toggle="modal"><i className="material-icons">&#xE254;</i></button>
                </OverlayTrigger>
                <OverlayTrigger
                    overlay={
                        <Tooltip id={`tooltip-top`}>
                            Delete
                        </Tooltip>
                    }>
                    <button onClick={() => deleteClient(client.appointmentId)}  className="btn text-danger btn-act" data-toggle="modal"><i className="material-icons">&#xE872;</i></button>
                </OverlayTrigger>
                
                
            </td>

            <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
            <Modal.Title>
                Edit Appointment
            </Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Comp_EditForm theClient={client} />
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

export default Client;