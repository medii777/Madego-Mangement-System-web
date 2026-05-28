import { Form, Button } from "react-bootstrap"

import {Client_context} from './Client_context';
import React, {useContext, useState} from 'react';
import '../social.css'
const Comp_EditForm = ({theClient}) =>{

    const appointmentId = theClient.appointmentId;

    const [staffId, setStaffId] = useState(theClient.staffId);
    const [appointmentTitle, setAppointmentTitle] = useState(theClient.appointmentTitle);
    const [appointmentDescription, setAppointmentDescription] = useState(theClient.appointmentDescription);
    const [appointmentDate, setAppointmentDate] = useState(theClient.appointmentDate);


    const {updateClient} = useContext(Client_context);

    const updatedClient = {appointmentId, staffId, appointmentTitle, appointmentDescription, appointmentDate}

    const handleSubmit = (e) => {
        e.preventDefault();
        updateClient(appointmentId, updatedClient)
    }

     return (

        <Form onSubmit={handleSubmit} className="mx-auto w-full h-full  justify-center shadow-2xl  mt-[2%] px-[6%] py-[8%] bg-transparent rounded-md">
            <Form.Group>
            <label htmlFor="">SW ID</label>
                <Form.Control
                    type="text"
                    name="staffId"
                    className="mt-1 mb-2 py-2"
                    value={staffId}
                    onChange={(e)=> setStaffId(e.target.value)}
                    required
                />
            </Form.Group>
            <Form.Group>
            <label htmlFor="">Title</label>
                <Form.Control
                    type="text"
                    name="appointmentTitle"
                    className="mt-1 mb-2 py-2"
                    value={appointmentTitle}
                    onChange={(e)=> setAppointmentTitle(e.target.value)}
                    required
                />
            </Form.Group>
            <Form.Group>
            <label htmlFor="">Description</label>
                <Form.Control
                    type="text"
                    name="appointmentDescription"
                    className="mt-1 mb-2 py-2"
                    value={appointmentDescription}
                    onChange={(e)=> setAppointmentDescription(e.target.value)}
                    required
                />
            </Form.Group>
            
            <Form.Group>
            <label htmlFor="">Date</label>
                <Form.Control
                    type="date"
                    placeholder="date"
                    className="mt-1 mb-5 py-2"
                    name="appointmentDate"
                    value={appointmentDate}
                    onChange={(e)=> setAppointmentDate(e.target.value)}
                />
            </Form.Group>
            <Button  type="submit" className="btn" >
                Edit Appointment
            </Button>
        </Form>

     )
}

export default Comp_EditForm;