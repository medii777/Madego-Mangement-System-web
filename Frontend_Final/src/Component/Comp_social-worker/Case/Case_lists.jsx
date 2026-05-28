import { Modal, Button, Alert } from 'react-bootstrap';
import React, { useContext, useEffect, useState } from 'react';
import { Case_context } from './Case_context';
import Case from './Case';
import Add_case from './Add_case';
import Pagination from './Pagination';

const Case_lists = () => {
    const { sortedCases } = useContext(Case_context);
    const [showAlert, setShowAlert] = useState(false);
    const [show, setShow] = useState(false);

    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);

    const [currentPage, setCurrentPage] = useState(1);
    const [casesPerPage] = useState(5);

    const totalPagesNum = Math.ceil(sortedCases.length / casesPerPage);
    const safePage = Math.max(1, Math.min(currentPage, totalPagesNum || 1));
    const indexOfLastCase = safePage * casesPerPage;
    const indexOfFirstCase = indexOfLastCase - casesPerPage;
    const currentCases = sortedCases.slice(indexOfFirstCase, indexOfLastCase);

    const handleShowAlert = () => {
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 2000);
    };

    useEffect(() => {
        handleClose();
        return () => { handleShowAlert(); };
    }, [sortedCases]);

    return (
        <>
            <div className="table-title">
                <div className="row">
                    <div className="col-sm-6">
                        <h2><b>Adoptive Parent Case Log</b></h2>
                    </div>
                    <div className="col-sm-6">
                        <Button
                            onClick={handleShow}
                            className="btn btn-success"
                            aria-label="Add New Case Log"
                        >
                            <i className="material-icons" aria-hidden="true">&#xE147;</i>{' '}
                            <span>Add New Case</span>
                        </Button>
                    </div>
                </div>
            </div>

            <Alert show={showAlert} variant="success">
                Case Log List Updated Successfully!
            </Alert>

            <table className="table table-striped table-hover border border-gray-50">
                <thead>
                    <tr>
                        <th>Case ID</th>
                        <th>CaseLog ID</th>
                        <th>Description</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {currentCases.length === 0 ? (
                        <tr>
                            <td colSpan={6} className="text-center py-4 text-gray-500">
                                No case logs found.
                            </td>
                        </tr>
                    ) : (
                        currentCases.map(caseLog => (
                            <tr key={caseLog.parentCaseLogId || caseLog._id}>
                                <Case adoptiveParentCaseLog={caseLog} />
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            <Pagination
                pages={totalPagesNum}
                setCurrentPage={setCurrentPage}
                currentCases={currentCases}
                sortedCases={sortedCases}
            />

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Add Case Log</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Add_case onSuccess={handleClose} />
                </Modal.Body>
            </Modal>
        </>
    );
};

export default Case_lists;
