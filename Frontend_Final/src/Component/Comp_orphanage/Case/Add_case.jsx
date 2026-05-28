import { Form, Button } from "react-bootstrap"

import { Case_contexts } from './Case_contexts';
import React, { useContext, useState } from 'react';
import '../manager.css'

const Add_case = () => {
    const { addCase } = useContext(Case_contexts);

    const [newCase, setNewCase] = useState({
        case_id: "", case_log: "", date: "", status: ""
    });

    const [file, setFile] = useState(null);

    const onInputChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'case_log' && files) {
            setFile(files[0]);
            setNewCase({ ...newCase, [name]: files[0].name });
        } else {
            setNewCase({ ...newCase, [name]: value });
        }
    }

    const { case_id, case_log, date, status } = newCase;

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const formData = new FormData();
            formData.append('caseId', case_id);
            formData.append('cCaseLogDoc', case_log);
            formData.append('cDate', date);
            formData.append('cStatus', status);
            
            const response = await fetch('http://localhost:3006/marefiya/api/socialWorker/Create_ChildCaseLog', {
                method: 'POST',
                body: formData
            });
            
            if (response.ok) {
                const result = await response.json();
                console.log('Case created successfully:', result);
                alert('Case created successfully!');
                // Reset form
                setNewCase({ case_id: "", case_log: "", date: "", status: "" });
                setFile(null);
                // Close modal
                window.location.reload();
            } else {
                console.error('Failed to create case');
                alert('Failed to create case');
            }
        } catch (error) {
            console.error('Error creating case:', error);
            alert('Error creating case');
        }
    }

    return (

        <Form onSubmit={handleSubmit} className="mx-auto w-full h-full  justify-center shadow-2xl  mt-[3%] px-[6%] py-[10%] bg-transparent rounded-md">
            <Form.Group>
                <label htmlFor="">Case ID <b className="text-red-500">*</b></label>
                <Form.Control
                    type="text"
                    className="mt-1 mb-2 py-2"
                    name="case_id"
                    value={case_id}
                    onChange={(e) => onInputChange(e)}
                    required
                />
            </Form.Group>
            <Form.Group>
                <label htmlFor="">Case Log <b className="text-red-500">*</b></label>
                <Form.Control
                    type="file"
                    className="mt-1 mb-2 py-2"
                    name="case_log"
                    onChange={(e) => onInputChange(e)}
                    required
                />
                {file && <small className="text-muted">Selected: {file.name}</small>}
            </Form.Group>
            <Form.Group>
                <label htmlFor="">Date <b className="text-red-500">*</b></label>
                <Form.Control
                    type="date"
                    className="mt-1 mb-2 py-2"
                    name="date"
                    value={date}
                    onChange={(e) => onInputChange(e)}
                    required
                />
            </Form.Group>
            <label htmlFor="">Status<b className="text-red-500">*</b></label>
            <Form.Group>
                <Form.Label>Status</Form.Label>
                <Form.Select
                    name="status"
                    className="mt-1 mb-2 py-2"
                    value={status}
                    onChange={(e) => onInputChange(e)}
                    required
                >
                    <option value="">Select Status</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="finished">Finished</option>
                </Form.Select>
            </Form.Group>
            <div className="mb-4"></div>
            <Button type="submit" className="btn">
                Add New Case
            </Button>
        </Form>

    )
}

export default Add_case
