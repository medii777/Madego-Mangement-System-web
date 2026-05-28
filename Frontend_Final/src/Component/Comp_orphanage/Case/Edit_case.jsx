import { Form, Button } from "react-bootstrap"

import { Case_contexts } from './Case_contexts';
import React, { useContext, useState } from 'react';
import '../manager.css'

const Edit_case = ({ theCase }) => {
    const id = theCase.id;

    const [case_id, setCaseId] = useState(theCase.case_id);
    const [status, setStatus] = useState(theCase.status);


    const { updateCase } = useContext(Case_contexts);

    const updatedCase = { id, case_id, status }

    const handleSubmit = (e) => {
        e.preventDefault();
        updateCase(id, updatedCase)
    }

    return (

        <Form onSubmit={handleSubmit} className="mx-auto w-full h-full  justify-center shadow-2xl  mt-[2%] px-[6%] py-[8%] bg-transparent rounded-md">
            <Form.Group>
                <label htmlFor="">Case Id</label>
                <Form.Control
                    type="text"
                    name="case_id"
                    className="mt-1 mb-2 py-2"
                    value={case_id}
                    onChange={(e) => setCaseId(e.target.value)}
                    required
                />
            </Form.Group>
            <Form.Group>
                <label htmlFor="">status</label>
                <Form.Control
                    type="text"
                    name="status"
                    className="mt-1 mb-2 py-2"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    required
                />
            </Form.Group>
            <Button type="submit" className="bttn" >
                Edit Case
            </Button>
        </Form>

    )
}

export default Edit_case
