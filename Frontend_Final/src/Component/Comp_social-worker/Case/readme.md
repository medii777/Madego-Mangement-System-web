    // useEffect(() => {
    //     const fetchClientData = async () => {
    //         try {
    //             // Check if client data is available in local storage
    //             const clientDataFromStorage = localStorage.getItem('cases');
    //             if (clientDataFromStorage) {
    //                 const localClientData = JSON.parse(clientDataFromStorage);
    //                 setCases(localClientData);
    
    //                 // Check for updates on the server
    //                 const response = await fetch('http://localhost:3004/marefiya/api/socialWorker/getAdoptiveParentCaseLog', {
    //                     method: 'GET',
    //                     headers: {
    //                         'Content-Type': 'application/json',
    //                     },
    //                 });
    
    //                 if (response.ok) {
    //                     const data = await response.json();
    //                     console.log('Server response:', data);
    //                     const serverClientData = data.data.adoptiveParentCaseLog;
    
    //                     // Compare local and server data, update if necessary
    //                     if (JSON.stringify(localClientData) !== JSON.stringify(serverClientData)) {
    //                         localStorage.setItem('cases', JSON.stringify(serverClientData));
    //                         setCases(serverClientData);
    //                         console.log('Client data updated from server.');
    //                     }
    //                 } else {
    //                     const responseText = await response.text();
    //                     try {
    //                         const errorData = JSON.parse(responseText);
    //                         console.error('Error fetching data from server:', errorData);
    //                     } catch (parseError) {
    //                         console.error('Error fetching data from server:', response.status, response.statusText, responseText);
    //                     }
    //                 }
    //             } else {
    //                 // Fetch data from the server and save to local storage
    //                 const response = await fetch('http://localhost:3004/marefiya/api/socialWorker/getAdoptiveParentCaseLog', {
    //                     method: 'GET',
    //                     headers: {
    //                         'Content-Type': 'application/json',
    //                     },
    //                 });
    
    //                 if (response.ok) {
    //                     const data = await response.json();
    //                     localStorage.setItem('cases', JSON.stringify(data.data.adoptiveParentCaseLog));
    //                     setCases(data.data.adoptiveParentCaseLog);
    //                     console.log('Client data fetched from server and saved to local storage.');
    //                 } else {
    //                     const responseText = await response.text();
    //                     try {
    //                         const errorData = JSON.parse(responseText);
    //                         console.error('Error fetching data from server:', errorData);
    //                     } catch (parseError) {
    //                         console.error('Error fetching data from server:', response.status, response.statusText, responseText);
    //                     }
    //                 }
    //             }
    //         } catch (error) {
    //             console.error('Error fetching client data:', error);
    //         }
    //     };
    
    //     fetchClientData();
    //     const interval = setInterval(fetchClientData, 300000); // 5 minutes
    
    //     return () => {
    //         clearInterval(interval);
    //         console.log('Interval cleared when component unmounts.');
    //     };
    // }, []);
    useEffect(() => {
    const fetchClientData = async () => {
        try {
            const response = await fetch('http://localhost:3004/marefiya/api/socialWorker/getAdoptiveParentCaseLog', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                const data = await response.json();
                console.log('Server response:', data);
                setCases(data.data.adoptiveParentCaseLog);
            } else {
                const responseText = await response.text();
                try {
                    const errorData = JSON.parse(responseText);
                    console.error('Error fetching data from server:', errorData);
                } catch (parseError) {
                    console.error('Error fetching data from server:', response.status, response.statusText, responseText);
                }
            }
        } catch (error) {
            console.error('Error fetching client data:', error);
        }
    };

    fetchClientData();
    const interval = setInterval(fetchClientData, 300000); // 5 minutes

    return () => {
        clearInterval(interval);
        console.log('Interval cleared when component unmounts.');
    };
}, []);