import { Form, Button } from "react-bootstrap";
import { Client_context } from './Client_context';
import React, { useContext, useState, useEffect } from 'react';
import '../social.css';

const Comp_AddForm = () => {
    const { addClient, sortedClients } = useContext(Client_context);

    const [newClient, setNewClient] = useState({
        staffId: "",
        appointmentTitle: "",   // stores the selected caseId (used as title in DB)
        selectedCaseName: "",   // display label only
        appointmentDescription: "",
        appointmentDate: "",
    });

    // Cases fetched from backend for the dropdown
    const [cases, setCases] = useState([]);
    const [casesLoading, setCasesLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    // Derive the set of case titles that already have an appointment (from DB)
    // appointmentTitle stores the case name — normalise to lowercase for comparison
    const bookedCaseTitles = new Set(
        sortedClients
            .map(c => (c.appointmentTitle || '').trim().toLowerCase())
            .filter(Boolean)
    );

    // Whether the currently selected case already has an appointment
    const selectedTitle = (newClient.selectedCaseName || newClient.appointmentTitle || '').trim().toLowerCase();
    const alreadyBooked = selectedTitle.length > 0 && bookedCaseTitles.has(selectedTitle);

    // Auto-fill staffId from session/localStorage on mount
    useEffect(() => {
        const storedStaffId = sessionStorage.getItem('staffId') || localStorage.getItem('staffId') || '';
        if (storedStaffId) {
            setNewClient(prev => ({ ...prev, staffId: storedStaffId }));
        }
    }, []);

    // Fetch cases whenever staffId changes
    useEffect(() => {
        if (!newClient.staffId) return;
        const fetchCases = async () => {
            setCasesLoading(true);
            try {
                const res = await fetch(
                    `http://localhost:3000/marefiya/api/orphanageManager/getCase`,
                    { signal: AbortSignal.timeout(5000) }
                );
                if (res.ok) {
                    const data = await res.json();
                    const caseList = data?.data?.Case || data?.data?.cases || data?.data || [];
                    // Filter to only cases assigned to this staff member
                    const staffCases = Array.isArray(caseList)
                        ? caseList.filter(c =>
                            !newClient.staffId || c.staffId === newClient.staffId
                          )
                        : [];
                    // If no cases for this staff, show all cases
                    setCases(staffCases.length > 0 ? staffCases : (Array.isArray(caseList) ? caseList : []));
                }
            } catch (err) {
                console.error('Error fetching cases:', err);
            } finally {
                setCasesLoading(false);
            }
        };
        fetchCases();
    }, [newClient.staffId]);

    const onInputChange = (e) => {
        setNewClient({ ...newClient, [e.target.name]: e.target.value });
        // Clear messages when the user edits the form
        setSuccessMsg('');
        setErrorMsg('');
    };

    const onCaseSelect = (e) => {
        const selectedOption = e.target.options[e.target.selectedIndex];
        const caseId = e.target.value;
        const caseName = selectedOption.text;
        setNewClient(prev => ({
            ...prev,
            appointmentTitle: caseId,
            selectedCaseName: caseName,
        }));
        // Clear messages when a different case is selected
        setSuccessMsg('');
        setErrorMsg('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Guard: block submission if this case already has an appointment
        if (alreadyBooked) return;

        setSubmitting(true);
        setErrorMsg('');
        setSuccessMsg('');

        // The payload sent to the backend — appointmentTitle holds the case name
        const payload = {
            staffId: newClient.staffId,
            appointmentTitle: newClient.selectedCaseName || newClient.appointmentTitle,
            appointmentDescription: newClient.appointmentDescription,
            appointmentDate: newClient.appointmentDate,
        };

        try {
            // Try port 3000 first (main server), fallback to 3006
            const ports = [3000, 3006];
            let saved = false;

            for (const port of ports) {
                try {
                    const response = await fetch(
                        `http://localhost:${port}/marefiya/api/socialWorker/Create_Appointment`,
                        {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(payload),
                            signal: AbortSignal.timeout(5000),
                        }
                    );

                    if (response.ok) {
                        const result = await response.json();
                        console.log('Appointment created:', result);

                        // Re-fetch the full list from the server (includes server-generated appointmentId)
                        await addClient(
                            payload.staffId,
                            payload.appointmentTitle,
                            payload.appointmentDescription,
                            payload.appointmentDate
                        );

                        setSuccessMsg('Appointment created successfully!');
                        // Reset form fields (keep staffId)
                        setNewClient(prev => ({
                            ...prev,
                            appointmentTitle: '',
                            selectedCaseName: '',
                            appointmentDescription: '',
                            appointmentDate: '',
                        }));
                        saved = true;
                        break;
                    } else {
                        const errBody = await response.json().catch(() => ({}));
                        if (response.status === 409) {
                            setErrorMsg(errBody.message || 'An appointment already exists for this case.');
                            saved = true; // stop trying other ports
                            break;
                        }
                    }
                } catch (_) {
                    // try next port
                }
            }

            if (!saved) {
                setErrorMsg('Failed to save appointment. Please check the server is running.');
            }
        } catch (error) {
            console.error('Error creating appointment:', error);
            setErrorMsg(`Error: ${error.message}`);
        } finally {
            setSubmitting(false);
        }
    };

    // Determine button state
    const isDisabled = submitting || !!successMsg || alreadyBooked;
    const buttonLabel = submitting
        ? 'Saving…'
        : (successMsg || alreadyBooked)
            ? 'Appointment Created'
            : 'Add Appointment';

    return (
        <Form
            className="mx-auto w-full h-full justify-center shadow-2xl mt-[3%] px-[6%] py-[10%] bg-transparent rounded-md"
            onSubmit={handleSubmit}
        >
            {/* SW ID */}
            <Form.Group>
                <label htmlFor="staffId">SW ID <b className="text-red-500">*</b></label>
                <Form.Control
                    type="text"
                    id="staffId"
                    className="mt-1 mb-2 py-2"
                    name="staffId"
                    value={newClient.staffId}
                    onChange={onInputChange}
                    required
                />
            </Form.Group>

            {/* Case dropdown */}
            <Form.Group>
                <label htmlFor="caseSelect">
                    Case <b className="text-red-500">*</b>
                </label>
                {casesLoading ? (
                    <p className="text-sm text-gray-500 mt-1 mb-2">Loading cases…</p>
                ) : (
                    <Form.Control
                        as="select"
                        id="caseSelect"
                        className="mt-1 mb-2 py-2"
                        value={newClient.appointmentTitle}
                        onChange={onCaseSelect}
                        required
                    >
                        <option value="">— Select a case —</option>
                        {cases.map(c => {
                            const title = (c.newCaseName || c.caseName || c.caseId || '').trim().toLowerCase();
                            const booked = bookedCaseTitles.has(title);
                            const label = `${c.newCaseName || c.caseName || c.caseId} — ${c.adoptiveParentId || ''}`;
                            return (
                                <option key={c.caseId || c._id} value={c.caseId || c._id}>
                                    {booked ? `${label} ✓ Appointment Created` : label}
                                </option>
                            );
                        })}
                    </Form.Control>
                )}
                {/* Per-case already-booked notice */}
                {alreadyBooked && (
                    <p className="text-sm text-green-700 font-medium mt-1 mb-2">
                        ✓ An appointment already exists for this case.
                    </p>
                )}
                {cases.length === 0 && !casesLoading && newClient.staffId && (
                    <p className="text-xs text-orange-500 mb-2">
                        No cases found. Enter SW ID above to load assigned cases.
                    </p>
                )}
            </Form.Group>

            {/* Description */}
            <Form.Group>
                <label htmlFor="appointmentDescription">
                    Description <b className="text-red-500">*</b>
                </label>
                <Form.Control
                    type="text"
                    id="appointmentDescription"
                    name="appointmentDescription"
                    className="mt-1 mb-2 py-2"
                    value={newClient.appointmentDescription}
                    onChange={onInputChange}
                    required={!alreadyBooked}
                />
            </Form.Group>

            {/* Date */}
            <Form.Group>
                <label htmlFor="appointmentDate">
                    Date <b className="text-red-500">*</b>
                </label>
                <Form.Control
                    type="date"
                    id="appointmentDate"
                    name="appointmentDate"
                    className="mt-1 mb-5 py-2"
                    value={newClient.appointmentDate}
                    onChange={onInputChange}
                    required={!alreadyBooked}
                />
            </Form.Group>

            {successMsg && (
                <div className="mb-3 p-2 bg-green-100 text-green-800 rounded text-sm">
                    ✓ {successMsg}
                </div>
            )}
            {errorMsg && (
                <div className="mb-3 p-2 bg-red-100 text-red-800 rounded text-sm">
                    ✗ {errorMsg}
                </div>
            )}

            <Button type="submit" className="btn" disabled={isDisabled}>
                {buttonLabel}
            </Button>
        </Form>
    );
};

export default Comp_AddForm;
