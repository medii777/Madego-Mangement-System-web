import React,{createContext, useEffect, useState} from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

export const Client_context = createContext()

const Client_contextProvider  = (props) => {

    const [clients, setClients] = useState(() => {
        // Seed from localStorage immediately so the table isn't blank while the
        // network request is in flight on page load.
        try {
            const cached = localStorage.getItem('appointmentData');
            return cached ? JSON.parse(cached) : [];
        } catch (_) {
            return [];
        }
    });

    const sortedClients = [...clients].sort((a, b) =>
        (a.appointmentDate < b.appointmentDate ? -1 : 1)
    );

    // Central fetch function — used on mount, after add, and on the polling interval
    const fetchAppointments = async () => {
        try {
            const response = await axios.get(
                "http://localhost:3000/marefiya/api/socialWorker/getAppointment"
            );

            if (response.data && response.data.status === 'success') {
                const serverData = response.data.data.appointment;
                localStorage.setItem('appointmentData', JSON.stringify(serverData));
                setClients(serverData);
            } else {
                console.error('Error fetching appointments:', response.data?.message || 'Unknown error');
            }
        } catch (error) {
            console.error('Error fetching appointments:', error.message);
        }
    };

    useEffect(() => {
        fetchAppointments();
        const interval = setInterval(fetchAppointments, 300000); // refresh every 5 min
        return () => clearInterval(interval);
    }, []);

    const addClient = async (staffId, appointmentTitle, appointmentDescription, appointmentDate) => {
        // Re-fetch from the server to get the full record including the
        // server-generated appointmentId — no optimistic add needed since
        // the form closes and the table re-renders from server data.
        await fetchAppointments();
    };

    const deleteClient = async (appointmentId) => {
        try {
            const confirmDelete = window.confirm('Are you sure you want to delete this appointment?');
            if (!confirmDelete) return;

            const response = await fetch(
                `http://localhost:3000/marefiya/api/socialWorker/Delete_Appointment/${appointmentId}`,
                { method: 'DELETE', headers: { 'Content-Type': 'application/json' } }
            );

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message);
            }

            // Re-fetch so the list is always in sync with the server
            await fetchAppointments();
        } catch (error) {
            console.error('Error deleting appointment:', error.message);
            alert(`Error deleting appointment: ${error.message}`);
        }
    };

    const updateClient = async (appointmentId, updatedClient) => {
        try {
            const response = await fetch(
                `http://localhost:3000/marefiya/api/socialWorker/Update_Appointment/${appointmentId}`,
                {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(updatedClient),
                }
            );

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message);
            }

            // Re-fetch so the list reflects the saved state
            await fetchAppointments();
        } catch (error) {
            console.error('Error updating appointment:', error.message);
            alert(`Error updating appointment: ${error.message}`);
        }
    };

    return (
        <Client_context.Provider value={{sortedClients, addClient, deleteClient, updateClient}}>
            {props.children}
        </Client_context.Provider>
    );
};

export default Client_contextProvider;