import React, { useState, useEffect } from 'react';
import { FaBars, FaUserCircle, FaBell } from 'react-icons/fa';
import Logo from '../assets/Asset 10.png';
import './navbar.css';
import { Link, useLocation, useNavigate } from 'react-router-dom'; // Import Link component for routing
// import ProfilePage from './ProfilePage';
import AlertTitle from '@mui/material/AlertTitle';
import Alert from '@mui/material/Alert';

const AdminNavbar = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [staffId, setStaffId] = useState(null);
  const [firstName, setFirstName] = useState(null);
  const [lastName, setLastName] = useState(null);
  const location = useLocation();

 
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 0); // Update state based on scroll position
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup function to remove event listener on unmount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = useNavigate();

  const handleLogout = () => {
    const errorMessage = 'Are you sure you want to logout?';
    if (window.confirm(errorMessage)) {
      navigate('/');
    } else {
      return (
        <Alert severity="error">
          <AlertTitle>Are you sure you want to logout?</AlertTitle>
        </Alert>
      );
    }
  };

  useEffect(() => {
    const { firstName, lastName, staffId } = location.state || {};
    if (firstName && lastName && staffId) {
      setFirstName(firstName);
      setLastName(lastName);
      setStaffId(staffId);
      sessionStorage.setItem('firstName', firstName);
      sessionStorage.setItem('lastName', lastName);
      sessionStorage.setItem('staffId', staffId);
    } else {
      const storedFirstName = sessionStorage.getItem('firstName');
      const storedLastName = sessionStorage.getItem('lastName');
      const storedStaffId = sessionStorage.getItem('staffId');
      const storedName = sessionStorage.getItem('name');
      if ((storedFirstName && storedLastName && storedStaffId) || (storedName && storedStaffId)) {
        setFirstName(storedFirstName || '');
        setLastName(storedLastName || '');
        setStaffId(storedStaffId);
      }
    }
  }, [location.state]);
   
  const handleProfile = (firstName, lastName, staffId) => {
    // Pass the caseId and adoptiveParentId to the other component
    navigate('/AdminProfilePage', { state: { firstName, lastName, staffId } });
  };

  return (
    <nav
      className={`px-[5%] py-3 flex justify-between items-center border-bottom ${
        isSticky ? 'fixed top-0 left-0 w-full z-50 shadow-md' : ''
      }`}
      id='nav'
    >
      <div className="flex text-xl  ">
        <div className="flex justify-center items-center cursor-pointer" onClick={() => navigate('/GraceCenter')}>
          <img src={Logo} alt="Your Company Logo" className="w-30 h-20 object-contain" />
        </div>
      </div>
      <div className="flex items-center gap-x-3 md:flex-wrap md:justify-end">
      <div className="relative md:w-60">
          <span className="relative md:absolute insert-y-0 left-0 flex items-center pl-2">{/* Commented out search functionality */}</span>
        </div>
        {/* <div className="text-white">
          <FaBell className="w-6 h-6 mt-3 mr-3" />
        </div> */}
        <div style={{ marginTop: '1rem' }}></div>
        <div className="ml-4 text-white font-bold" onClick={() => handleProfile(firstName, lastName, staffId)}>
           {firstName || lastName ? `${firstName} ${lastName}` : (firstName || lastName || 'User')}
        </div>
        <div className="relative">
          <Link to='/AdminProfilePage' state={{ firstName, lastName, staffId }}> {/* Use Link component for routing with state */}
            <button className="text-white group">
              <FaUserCircle className="w-6 h-6 mt-3 mr-8" />
            </button>
          </Link>
        </div>
        <button
          className="active:scale-[.98] active:duration-75 transition-all items-center py-2 px-10 mt-2 hover:scale-[1.01] ease-in-out transform bg-#885df1  
          rounded-full text-white border border-white font-bold text-md hover:bg-purple-600" // Button for smaller devices
        onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default AdminNavbar;
