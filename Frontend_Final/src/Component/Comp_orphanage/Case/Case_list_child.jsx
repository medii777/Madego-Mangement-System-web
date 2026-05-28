import { Modal, Button, Alert } from 'react-bootstrap';
import React, { useEffect, useState } from 'react';
import Case from './Case';
import Add_case from './Add_case';
import Pagination from './Pagination';

const Case_list_child = () => {
    const [cases, setCases] = useState([]);
    const [showAlert, setShowAlert] = useState(false);
    const [show, setShow] = useState(false);

    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);

    const [currentPage, setCurrentPage] = useState(1);
    const [casesPerPage] = useState(2);

    const handleShowAlert = () => {
        setShowAlert(true);
        setTimeout(() => {
            setShowAlert(false);
        }, 2000)
    }

    useEffect(() => {
        const fetchCases = async () => {
            try {
                const response = await fetch('http://localhost:3006/marefiya/api/socialWorker/getChildCaseLog');
                if (response.ok) {
                    const result = await response.json();
                    setCases(result.data.childCaseLog || []);
                } else {
                    console.error('Failed to fetch cases');
                }
            } catch (error) {
                console.error('Error fetching cases:', error);
            }
        };

        fetchCases();
    }, []);

    const indexOfLastCase = currentPage * casesPerPage;
    const indexOfFirstCase = indexOfLastCase - casesPerPage;
    const currentCases = cases.slice(indexOfFirstCase, indexOfLastCase);
    const totalPagesNum = Math.ceil(cases.length / casesPerPage);


    return (
        <>
            <div className="table-title">
                <div className="row">
                    <div className="col-sm-6">
                        <h2> <b> Child Case Log</b></h2>
                    </div>
                    <div className="col-sm-6">
                        <Button onClick={handleShow} className="btn btn-success" data-toggle="modal"><i className="material-icons">&#xE147;</i> <span>Add New Case</span></Button>
                    </div>
                </div>
            </div>

            {/* <Alert show={showAlert} variant="success">
      Case List Updated Succefully!
  </Alert> */}

            <table className="table table-striped table-hover border border-gray-50">
                <thead>
                    <tr>
                        <th>Case Log ID</th>
                        <th>Case ID</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        currentCases.map(scase => (
                            <tr key={scase.childCaseLogId}>
                                <td>{scase.childCaseLogId}</td>
                                <td>{scase.caseId}</td>
                                <td>{new Date(scase.cDate).toLocaleDateString()}</td>
                                <td>{scase.cStatus}</td>
                                <td>
                                    <button className="btn btn-sm btn-primary">View</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>

            <Pagination pages={totalPagesNum}
                setCurrentPage={setCurrentPage}
                currentCases={currentCases}
                cases={cases} />

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>
                        Add Case Log
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Add_case />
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

export default Case_list_child;
