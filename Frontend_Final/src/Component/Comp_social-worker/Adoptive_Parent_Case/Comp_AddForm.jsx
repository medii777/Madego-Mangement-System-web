import { Form, Button, Alert } from "react-bootstrap";
import { Client_context } from './Client_context';
import React, { useContext, useState } from 'react';
import '../social.css'

const Comp_AddForm = () => {
    const { addClient } = useContext(Client_context);

    const [newClient, setNewClient] = useState({
        staffId: "",
        appointmentTitle: "",
        appointmentDescription: "",
        appointmentDate: "",
    });
    // const [showAlert, setShowAlert] = useState(false);

    const onInputChange = (e) => {
        setNewClient({ ...newClient, [e.target.name]: e.target.value })
    }

    const { staffId, appointmentTitle, appointmentDescription, appointmentDate } = newClient;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:3004/marefiya/api/socialWorker/Create_Appointment', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newClient),
            });

            if (response.ok) {
                // Handle the successful response, e.g., update state, display success message
                console.log('Client data created:', await response.json());
                addClient(staffId, appointmentTitle, appointmentDescription, appointmentDate);
                // handleShowAlert();
            } else {
                // Handle the error, e.g., display an error message
                console.error('Error creating client data:', await response.json());
            }
        } catch (error) {
            console.error('Error creating client data:', error);
        }
    }

    const handleShowAlert = () => {
        setShowAlert(true);
        setTimeout(() => {
            setShowAlert(false);
        }, 2000)
    }

    return (
        <Form className="mx-auto w-full h-full  justify-center shadow-2xl  mt-[3%] px-[6%] py-[10%] bg-transparent rounded-md" onSubmit={handleSubmit}>
            <Form.Group>
                <label htmlFor="">SW ID <b className="text-red-500">*</b></label>
                <Form.Control
                    type="text"
                    className="mt-1 mb-2 py-2"
                    name="staffId"
                    value={staffId}
                    onChange={(e) => onInputChange(e)}
                    required
                />
            </Form.Group>
            <Form.Group>
                <label htmlFor="">Title <b className="text-red-500">*</b></label>
                <Form.Control
                    type="text"
                    className="mt-1 mb-2 py-2"
                    name="appointmentTitle"
                    value={appointmentTitle}
                    onChange={(e) => onInputChange(e)}
                    required
                />
            </Form.Group>
            <label htmlFor="">Description<b className="text-red-500">*</b></label>
            <Form.Group>
                <Form.Control
                    type="text"
                    name="appointmentDescription"
                    className="mt-1 mb-2 py-2"
                    value={appointmentDescription}
                    onChange={(e) => onInputChange(e)}
                    required
                />
            </Form.Group>
            <Form.Group>
                <label htmlFor="">Date<b className="text-red-500">*</b></label>
                <Form.Control
                    type="date"
                    placeholder="date"
                    name="appointmentDate"
                    className="mt-1 mb-5 py-2"
                    value={appointmentDate}
                    onChange={(e) => onInputChange(e)}
                    required
                />
            </Form.Group>
            <Button type="submit" className="btn">
                Add Appointment
            </Button>
            {/* <Alert show={showAlert} variant="success">
                Appointment Created Successfully!
            </Alert> */}
        </Form>
    )
}

export default Comp_AddForm;