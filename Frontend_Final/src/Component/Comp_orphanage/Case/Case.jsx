import React, { useContext, useState, useEffect } from 'react';
import { Case_contexts } from './Case_contexts';
import { Modal, Button, OverlayTrigger, Tooltip } from 'react-bootstrap';
import Edit_case from './Edit_case'
import '../manager.css'

const Case = ({ parents }) => {
    const { deleteCase } = useContext(Case_contexts)

    const [show, setShow] = useState(false);

    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);

    useEffect(() => {
        handleClose()
    }, [parents])

    return (
        <>

            <td>{parents.caseId}</td>
            <td>{parents.parentCaseLogId}</td>
            <td>{parents.pCaseLogDoc}</td>
            <td>{parents.pDate}</td>
            <td>{parents.pStatus}</td>
            <td>
                <OverlayTrigger
                    overlay={
                        <Tooltip id={`tooltip-top`}>
                            Edit
                        </Tooltip>
                    }>
                    <button onClick={handleShow} className="btn text-warning btn-act " data-toggle="modal"><i className="material-icons">&#xE254;</i></button>
                </OverlayTrigger>
                <OverlayTrigger
                    overlay={
                        <Tooltip id={`tooltip-top`}>
                            Delete
                        </Tooltip>
                    }>
                    <button onClick={() => deleteCase(adoptiveParentCaseLog.id)} className="btn text-danger btn-act" data-toggle="modal"><i className="material-icons">&#xE872;</i></button>
                </OverlayTrigger>


            </td>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>
                        Edit Case
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Edit_case theCase={adoptiveParentCaseLog} />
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

export default Case
