import { Form, Button } from 'react-bootstrap';
import { Case_context } from './Case_context';
import React, { useContext, useState } from 'react';
import '../social.css';

const Add_case = ({ onSuccess }) => {
    const { addCase } = useContext(Case_context);

    const [newCase, setNewCase] = useState({
        caseId: '',
        pCaseLogDoc: '',
        pStatus: '',
    });
    const [submitting, setSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const onInputChange = (e) => {
        setNewCase({ ...newCase, [e.target.name]: e.target.value });
        setErrorMsg('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setErrorMsg('');

        try {
            const response = await fetch(
                'http://localhost:3000/marefiya/api/socialWorker/Create_AdoptiveParentCaseLog',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newCase),
                }
            );

            if (response.ok) {
                console.log('Case log created:', await response.json());
                // Re-fetch the full list from the server
                await addCase(newCase.caseId, newCase.pCaseLogDoc, newCase.pStatus);
                // Close the modal
                if (onSuccess) onSuccess();
            } else {
                const errBody = await response.json().catch(() => ({}));
                setErrorMsg(errBody.message || 'Failed to create case log.');
            }
        } catch (error) {
            console.error('Error creating case log:', error);
            setErrorMsg(`Error: ${error.message}`);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Form
            onSubmit={handleSubmit}
            className="mx-auto w-full h-full justify-center shadow-2xl mt-[3%] px-[6%] py-[10%] bg-transparent rounded-md"
        >
            <Form.Group>
                <label htmlFor="addCaseId">Case ID <b className="text-red-500">*</b></label>
                <Form.Control
                    id="addCaseId"
                    type="text"
                    className="mt-1 mb-2 py-2"
                    name="caseId"
                    value={newCase.caseId}
                    onChange={onInputChange}
                    required
                />
            </Form.Group>

            <Form.Group>
                <label htmlFor="addCaseLogDoc">Case Log Description <b className="text-red-500">*</b></label>
                <Form.Control
                    id="addCaseLogDoc"
                    as="textarea"
                    rows={3}
                    className="mt-1 mb-2 py-2"
                    name="pCaseLogDoc"
                    value={newCase.pCaseLogDoc}
                    onChange={onInputChange}
                    required
                />
            </Form.Group>

            <Form.Group>
                <label htmlFor="addStatus">Status <b className="text-red-500">*</b></label>
                <Form.Select
                    id="addStatus"
                    name="pStatus"
                    className="mt-1 mb-2 py-2"
                    value={newCase.pStatus}
                    onChange={onInputChange}
                    required
                >
                    <option value="">Select Status</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="finished">Finished</option>
                </Form.Select>
            </Form.Group>

            {errorMsg && (
                <div className="mb-3 p-2 bg-red-100 text-red-800 rounded text-sm">
                    ✗ {errorMsg}
                </div>
            )}

            <div className="mb-4" />
            <Button type="submit" className="btn" disabled={submitting}>
                {submitting ? 'Saving…' : 'Add New Case'}
            </Button>
        </Form>
    );
};

export default Add_case;
