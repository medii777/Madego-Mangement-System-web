import React, { useState, useEffect } from 'react';
import { Card } from 'flowbite-react';
import { FaUserCircle, FaLock, FaRedo } from 'react-icons/fa';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserCircle, faLock } from '@fortawesome/free-solid-svg-icons';

import './LoginPage.css';
import Img from "./assets/kids-playing -3.png";
import Video from "./assets/0513.mp4";
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();
  const [showVideo, setShowVideo] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Handle video end
  const handleVideoEnd = () => {
    console.log('Video ended, transitioning to login');
    setShowVideo(false);
  };

  // Handle video error
  const handleVideoError = (e) => {
    console.error('Video error:', e);
    console.log('Video failed to load, transitioning to login immediately');
    setShowVideo(false);
  };

  // Handle video loaded successfully
  const handleVideoLoaded = () => {
    console.log('Video loaded successfully');
  };

  useEffect(() => {
    // Auto-hide video after 4 seconds
    const timer = setTimeout(() => {
      setShowVideo(false);
    }, 4000);
    
    return () => clearTimeout(timer);
  }, []);

  const handleReset = () => {
    setEmail('');
    setPassword('');
    setEmailError('');
    setPasswordError('');
  };


  const handleLoginClick = (e) => {
    e.preventDefault(); 

    setEmailError(''); 
    setPasswordError('');

    let isValid = true;

    if (email === '') {
      setEmailError('email is required');
      isValid = false;
    }

    if (password === '') {
      setPasswordError('Password is required');
      isValid = false;
    }

    async function handleLogin() {
      if (isValid) {
        try {
const response = await fetch('http://localhost:3000/marefiya/api/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
});




          if (response.ok) {
            const { success, user, message } = await response.json();
            console.log('Login response:', { success, user, message });
            // Determine the user's role and navigate to the appropriate dashboard
            if (user.role === 'Social Worker') {
              // Store user data in sessionStorage
              sessionStorage.setItem('staffId', user.staffId);
              sessionStorage.setItem('firstName', user.firstName);
              sessionStorage.setItem('lastName', user.lastName);
              sessionStorage.setItem('email', user.email);
              sessionStorage.setItem('role', user.role);
              
              // navigate('/S_Dashboard, { state: { staffId: user.staffId } }');
             navigate('/S_Dashboard', { state: { staffId: user.staffId, firstName: user.firstName, lastName: user.lastName } });
          
              // console.log(user.staffId)
            } else if (user.role === 'System Administrator') {
              // Store user data in sessionStorage
              sessionStorage.setItem('staffId', user.staffId);
              sessionStorage.setItem('firstName', user.firstName);
              sessionStorage.setItem('lastName', user.lastName);
              sessionStorage.setItem('email', user.email);
              sessionStorage.setItem('role', user.role);
              
              navigate('/A_Dashboard', { state: { staffId: user.staffId, firstName: user.firstName, lastName: user.lastName } });
            } else if (user.role === 'Orphanage Manager/Director') {
              // Store user data in sessionStorage
              sessionStorage.setItem('staffId', user.staffId);
              sessionStorage.setItem('firstName', user.firstName);
              sessionStorage.setItem('lastName', user.lastName);
              sessionStorage.setItem('email', user.email);
              sessionStorage.setItem('role', user.role);
              
              navigate('/Dashboard', { state: { staffId: user.staffId, firstName: user.firstName, lastName: user.lastName} });
              

            } else {
              const { error } = await response.json();
              setErrorMessage('Invalid email or password.'); // Specific error message
            }
          }
        } catch (err) {
          console.error('Error during login:', err);
          setPasswordError('Invalid email or password.Please try again');
        }
      }
    }
    
    // Call the handleLogin function
    handleLogin();
  };
  return (
    <div className="app-container">
      {/* Video Landing Screen */}
      {showVideo && (
        <div className="video-container">
          <video 
            src={Video} 
            className="landing-video" 
            autoPlay 
            muted
            loop
            onEnded={handleVideoEnd}
            onError={handleVideoError}
            onLoadedData={handleVideoLoaded}
            playsInline
          />
        </div>
      )}
      
      {/* Login Screen */}
      {!showVideo && (
        <div className="container">
          <div className="forms-container">
            <div className="signin-signup">
              <Card className='cardd mx-auto w-full h-full sm:full md:w-1/3 lg:w-1/3 justify-center shadow-2xl  mt-[6%] pt-[3%] bg-transparent rounded-md '>
                <h1 className='flex mx-auto text-4xl font-semibold items-center justify-center'>Login</h1>
                <div className="mx-auto h-px w-[12%] mt-8 p-[0.2%] rounded-md flex items-center justify-center bg-purple-300"></div>
                <div className='mt-8'>
                  <div className="mt-8">
                    <div className="mx-auto">
                      <div className='mx- flex w-[80%]   labels p-3 mt-[6%] ml-[10%] bg-white focus:outline-purple-400'>
                  <FontAwesomeIcon icon={faUserCircle} className="icon w-6 h-6 mr-2" />
        <input
          type="email"
          id="email"
          name="email"
          className='w-full focus:outline-none border-none'
          placeholder="Type email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <FontAwesomeIcon icon={faLock} className="icon w-6 h-6 mr-2" />
        <input
          type="password"
          id="password"
          name="password"
          className='w-full focus:outline-none border-none'
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        </div>
                      {passwordError && <p className="text-red-500 text-sm ml-[10%] mt-2">{passwordError}</p>}
                    </div>
                  </div>
                  <div className='mx-auto mt-[14%] flex-col'>
                    <button
                      className=" bttn  items-center justify-center w-[33%] ml-[10%] font-bold text-lg"
                  onClick={handleLoginClick}            >             
              Log in
            </button>
            <button
                    className="bttn-reset mx-auto  items-center justify-center w-[33%]  font-bold text-lg"
                    onClick={handleReset}
                  >
                    Reset
                  </button>
          </div>
        </div>
      </Card>
    </div>
  </div>

  <div className="panels-container">  
    <div className="panel left-panel">  
      <div className="content"> 
        <h1 className=' text-4x text-white '>Welcome To Madego Adoption Management System.</h1> 
        <img src= {Img} className="image" alt="" /> 
        <h2 className='text-4x text-yellow-200'>
          Let's Create a Loving Family!
        </h2>
      </div>
       </div>
  </div>
</div>
      )}
    </div>
  );
}
export default LoginPage;

