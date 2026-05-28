import { Form, Button } from 'react-bootstrap';
import { Case_context } from './Case_context';
import React, { useContext, useState } from 'react';
import '../social.css';

const Edit_case = ({ theCase, onSuccess }) => {
    const { updateCase } = useContext(Case_context);

    const [caseId, setCaseId] = useState(theCase?.caseId || '');
    const [pCaseLogDoc, setPCaseLogDoc] = useState(theCase?.pCaseLogDoc || '');
    const [pStatus, setPStatus] = useState(theCase?.pStatus || '');
    const [submitting, setSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const id = theCase?.parentCaseLogId || theCase?._id;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setErrorMsg('');

        await updateCase(id, { caseId, pCaseLogDoc, pStatus });

        setSubmitting(false);
        if (onSuccess) onSuccess();
    };

    return (
        <Form
            onSubmit={handleSubmit}
            className="mx-auto w-full h-full justify-center shadow-2xl mt-[2%] px-[6%] py-[8%] bg-transparent rounded-md"
        >
            <Form.Group>
                <label htmlFor="editCaseId">Case ID</label>
                <Form.Control
                    id="editCaseId"
                    type="text"
                    name="caseId"
                    className="mt-1 mb-2 py-2"
                    value={caseId}
                    onChange={(e) => setCaseId(e.target.value)}
                    required
                />
            </Form.Group>

            <Form.Group>
                <label htmlFor="editCaseLogDoc">Case Log Description</label>
                <Form.Control
                    id="editCaseLogDoc"
                    as="textarea"
                    rows={3}
                    name="pCaseLogDoc"
                    className="mt-1 mb-2 py-2"
                    value={pCaseLogDoc}
                    onChange={(e) => setPCaseLogDoc(e.target.value)}
                    required
                />
            </Form.Group>

            <Form.Group>
                <label htmlFor="editStatus">Status</label>
                <Form.Select
                    id="editStatus"
                    name="pStatus"
                    className="mt-1 mb-2 py-2"
                    value={pStatus}
                    onChange={(e) => setPStatus(e.target.value)}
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

            <Button type="submit" className="btn" disabled={submitting}>
                {submitting ? 'Saving…' : 'Save Changes'}
            </Button>
        </Form>
    );
};

export default Edit_case;
