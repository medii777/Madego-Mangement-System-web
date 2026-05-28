import React, { createContext, useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

export const Case_context = createContext();

const Case_contextProvider = (props) => {
    const [cases, setCases] = useState(() => {
        try {
            const cached = localStorage.getItem('adoptiveParentCaseLogData');
            return cached ? JSON.parse(cached) : [];
        } catch (_) {
            return [];
        }
    });

    const sortedCases = [...cases].sort((a, b) =>
        (a.parentCaseLogId < b.parentCaseLogId ? -1 : 1)
    );

    // Central fetch — used on mount, after add/edit/delete, and on polling interval
    const fetchCases = async () => {
        try {
            const response = await axios.get(
                'http://localhost:3000/marefiya/api/socialWorker/getAdoptiveParentCaseLog'
            );
            if (response.data && response.data.status === 'success') {
                // Backend returns data.AdoptiveParentCaseLog (capital A)
                const serverData =
                    response.data.data.AdoptiveParentCaseLog ||
                    response.data.data.adoptiveParentCaseLog ||
                    [];
                localStorage.setItem('adoptiveParentCaseLogData', JSON.stringify(serverData));
                setCases(serverData);
            } else {
                console.error('Error fetching case logs:', response.data?.message);
            }
        } catch (error) {
            console.error('Error fetching case logs:', error.message);
        }
    };

    useEffect(() => {
        fetchCases();
        const interval = setInterval(fetchCases, 300000);
        return () => clearInterval(interval);
    }, []);

    const addCase = async (caseId, pCaseLogDoc, pStatus) => {
        await fetchCases();
    };

    const deleteCase = async (parentCaseLogId) => {
        try {
            const confirmDelete = window.confirm('Are you sure you want to delete this case log?');
            if (!confirmDelete) return;

            const response = await fetch(
                `http://localhost:3000/marefiya/api/socialWorker/Delete_AdoptiveParentCaseLog/${parentCaseLogId}`,
                { method: 'DELETE', headers: { 'Content-Type': 'application/json' } }
            );

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || 'Delete failed');
            }

            await fetchCases();
        } catch (error) {
            console.error('Error deleting case log:', error.message);
            alert(`Error deleting case log: ${error.message}`);
        }
    };

    const updateCase = async (parentCaseLogId, updatedCase) => {
        try {
            const response = await fetch(
                `http://localhost:3000/marefiya/api/socialWorker/Update_AdoptiveParentCaseLog/${parentCaseLogId}`,
                {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(updatedCase),
                }
            );

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || 'Update failed');
            }

            await fetchCases();
        } catch (error) {
            console.error('Error updating case log:', error.message);
            alert(`Error updating case log: ${error.message}`);
        }
    };

    return (
        <Case_context.Provider value={{ sortedCases, addCase, deleteCase, updateCase, fetchCases }}>
            {props.children}
        </Case_context.Provider>
    );
};

export default Case_contextProvider;
