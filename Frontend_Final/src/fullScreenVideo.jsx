import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import for navigation
import Video from "./assets/0513.mp4"
const fullScreenVideo = () => {
        const [isLoading, setIsLoading] = useState(true);
      
        useEffect(() => {
          const timeoutId = setTimeout(() => setIsLoading(false), 5000); // Adjust delay
      
          return () => clearTimeout(timeoutId);
        }, []);
      
        return (
          <div className="loading-container">
            {isLoading && (
              <video autoPlay loop muted playsInline>
                <source src={Video} type="video/mp4" />
              </video>
            )}
          </div>
        );
      };

export default fullScreenVideo;
