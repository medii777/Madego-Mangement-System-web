import { Form, Button } from "react-bootstrap";
import { Client_context } from './Client_context';
import React, { useContext, useState, useEffect } from 'react';
import '../social.css';

const Comp_EditForm = ({ theClient }) => {
    const appointmentId = theClient.appointmentId;
    const { updateClient } = useContext(Client_context);

    const [staffId, setStaffId] = useState(theClient.staffId);
    const [appointmentTitle, setAppointmentTitle] = useState(theClient.appointmentTitle);
    const [appointmentDescription, setAppointmentDescription] = useState(theClient.appointmentDescription);
    const [appointmentDate, setAppointmentDate] = useState(theClient.appointmentDate);

    const [cases, setCases] = useState([]);
    const [casesLoading, setCasesLoading] = useState(false);

    // Fetch cases for the dropdown
    useEffect(() => {
        const fetchCases = async () => {
            setCasesLoading(true);
            try {
                const res = await fetch(
                    'http://localhost:3000/marefiya/api/orphanageManager/getCase',
                    { signal: AbortSignal.timeout(5000) }
                );
                if (res.ok) {
                    const data = await res.json();
                    const caseList = data?.data?.Case || data?.data?.cases || data?.data || [];
                    setCases(Array.isArray(caseList) ? caseList : []);
                }
            } catch (err) {
                console.error('Error fetching cases:', err);
            } finally {
                setCasesLoading(false);
            }
        };
        fetchCases();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const updatedClient = {
            appointmentId,
            staffId,
            appointmentTitle,
            appointmentDescription,
            appointmentDate,
        };
        updateClient(appointmentId, updatedClient);
    };

    return (
        <Form
            onSubmit={handleSubmit}
            className="mx-auto w-full h-full justify-center shadow-2xl mt-[2%] px-[6%] py-[8%] bg-transparent rounded-md"
        >
            {/* SW ID */}
            <Form.Group>
                <label htmlFor="editStaffId">SW ID</label>
                <Form.Control
                    type="text"
                    id="editStaffId"
                    name="staffId"
                    className="mt-1 mb-2 py-2"
                    value={staffId}
                    onChange={(e) => setStaffId(e.target.value)}
                    required
                />
            </Form.Group>

            {/* Case dropdown — replaces old "Title" text field */}
            <Form.Group>
                <label htmlFor="editCaseSelect">Case</label>
                {casesLoading ? (
                    <p className="text-sm text-gray-500 mt-1 mb-2">Loading cases…</p>
                ) : (
                    <Form.Control
                        as="select"
                        id="editCaseSelect"
                        className="mt-1 mb-2 py-2"
                        value={appointmentTitle}
                        onChange={(e) => {
                            const selectedOption = e.target.options[e.target.selectedIndex];
                            setAppointmentTitle(selectedOption.text !== '— Select a case —'
                                ? selectedOption.text
                                : e.target.value);
                        }}
                        required
                    >
                        <option value={appointmentTitle}>{appointmentTitle || '— Select a case —'}</option>
                        {cases
                            .filter(c => (c.newCaseName || c.caseId) !== appointmentTitle)
                            .map(c => (
                                <option key={c.caseId || c._id} value={c.newCaseName || c.caseId}>
                                    {c.newCaseName || c.caseName || c.caseId} — {c.adoptiveParentId || ''}
                                </option>
                            ))}
                    </Form.Control>
                )}
            </Form.Group>

            {/* Description */}
            <Form.Group>
                <label htmlFor="editDescription">Description</label>
                <Form.Control
                    type="text"
                    id="editDescription"
                    name="appointmentDescription"
                    className="mt-1 mb-2 py-2"
                    value={appointmentDescription}
                    onChange={(e) => setAppointmentDescription(e.target.value)}
                    required
                />
            </Form.Group>

            {/* Date */}
            <Form.Group>
                <label htmlFor="editDate">Date</label>
                <Form.Control
                    type="date"
                    id="editDate"
                    name="appointmentDate"
                    className="mt-1 mb-5 py-2"
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                />
            </Form.Group>

            <Button type="submit" className="btn">
                Edit Appointment
            </Button>
        </Form>
    );
};

export default Comp_EditForm;
