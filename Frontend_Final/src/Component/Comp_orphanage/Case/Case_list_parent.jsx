import { Modal, Button, Alert } from 'react-bootstrap';
import React, { useContext, useEffect, useState } from 'react';
import { Case_contexts } from './Case_contexts';
import Case from './Case';
import Add_case from './Add_case';
import Pagination from './Pagination';
const Case_list_parent = () => {
    const { sortedCases } = useContext(Case_contexts);

    const [showAlert, setShowAlert] = useState(false);

    const [show, setShow] = useState(false);

    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);
    //const handleShowAlert = () =>setShowAlert(true);

    const [currentPage, setCurrentPage] = useState(1);
    const [casesPerPage] = useState(2)

    const handleShowAlert = () => {
        setShowAlert(true);
        setTimeout(() => {
            setShowAlert(false);
        }, 2000)
    }

    useEffect(() => {
        handleClose();

        return () => {
            handleShowAlert();
        }
    }, [sortedCases])

    const indexOfLastCase = currentPage * casesPerPage;
    const indexOfFirstCase = indexOfLastCase - casesPerPage;
    const currentCases = sortedCases.slice(indexOfFirstCase, indexOfLastCase);
    const totalPagesNum = Math.ceil(sortedCases.length / casesPerPage);


    return (
        <>
            <div className="table-title">
                <div className="row">
                    <div className="col-sm-30">
                        <h2> <b>Adoptive Parent Case Log</b></h2>
                    </div>

                </div>
            </div>
    
            {/* <Alert show={showAlert} variant="success">
              Case List Updated Succefully!
          </Alert> */}
    
    
            <div className="d-flex justify-content-center" >
                <table className="table  table-hover border border-gray-50 w-120">
                    <thead>
                        <tr>
                            <th>Case ID</th>
                            <th>CaseLog ID</th>
                            <th>CaseLogDoc</th>
                            <th>Date</th>
                            <th>Status</th>
                            {/* <th>Action</th> */}
                        </tr>
                    </thead>
                    <tbody>
                        {
                            currentCases.map(parents => (
                                <tr key={parents.parentCaseLogId}>
                                    <Case parents={parents} />
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
    
            <Pagination pages={totalPagesNum}
                setCurrentPage={setCurrentPage}
                currentCases={currentCases}
                sortedCases={sortedCases} />
    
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

export default Case_list_parent
