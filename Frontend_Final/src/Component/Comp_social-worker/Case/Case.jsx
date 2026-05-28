import React, { useContext, useState, useEffect } from 'react';
import { Case_context } from './Case_context';
import { Modal, OverlayTrigger, Tooltip } from 'react-bootstrap';
import Edit_case from './Edit_case';
import '../social.css';

const Case = ({ adoptiveParentCaseLog }) => {
    const { deleteCase } = useContext(Case_context);

    const [show, setShow] = useState(false);
    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);

    useEffect(() => {
        handleClose();
    }, [adoptiveParentCaseLog]);

    const id = adoptiveParentCaseLog?.parentCaseLogId || adoptiveParentCaseLog?._id;

    return (
        <>
            <td>{adoptiveParentCaseLog?.caseId ?? '—'}</td>
            <td>{adoptiveParentCaseLog?.parentCaseLogId ?? '—'}</td>
            <td>{adoptiveParentCaseLog?.pCaseLogDoc ?? '—'}</td>
            <td>{adoptiveParentCaseLog?.pDate ?? '—'}</td>
            <td>{adoptiveParentCaseLog?.pStatus ?? '—'}</td>
            <td>
                <OverlayTrigger overlay={<Tooltip id="tooltip-edit">Edit</Tooltip>}>
                    <button
                        onClick={handleShow}
                        className="btn text-warning btn-act"
                        aria-label="Edit case log"
                    >
                        <i className="material-icons" aria-hidden="true">&#xE254;</i>
                    </button>
                </OverlayTrigger>
                <OverlayTrigger overlay={<Tooltip id="tooltip-delete">Delete</Tooltip>}>
                    <button
                        onClick={() => deleteCase(id)}
                        className="btn text-danger btn-act"
                        aria-label="Delete case log"
                    >
                        <i className="material-icons" aria-hidden="true">&#xE872;</i>
                    </button>
                </OverlayTrigger>
            </td>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Edit Case Log</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Edit_case theCase={adoptiveParentCaseLog} onSuccess={handleClose} />
                </Modal.Body>
            </Modal>
        </>
    );
};

export default Case;
