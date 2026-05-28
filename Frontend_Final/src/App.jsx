import LoginPage from './Login';
import React, { useState, useEffect } from 'react';
import FullScreenVideo from './fullScreenVideo';

// const routes = [
//   {
//     path: '/',
//     element: <App />,
//   },
// ]; 

function App() {
  const [isLoading, setIsLoading] = useState(false); // Set to false to bypass loading

  useEffect(() => {
    const timeoutId = setTimeout(() => setIsLoading(false), 1000); // Reduced delay

    return () => clearTimeout(timeoutId)
  }, []);

  return (
    <div className="App">
      {isLoading && <FullScreenVideo />}
      {!isLoading && <LoginPage />}
    </div>
  );
}

export default App;


