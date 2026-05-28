import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaIdBadge, FaLock, FaSave, FaArrowLeft } from 'react-icons/fa';
import '../System-Admin/AdminProfilePage.css';

const AdminProfilePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: '',
    staffId: ''
  });
  
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [loading, setLoading] = useState(false);

  // Function to fetch user data from database
  const fetchUserData = async (staffId) => {
    console.log('*** fetchUserData called with staffId ***', staffId);
    try {
      const possiblePorts = [3007, 3000, 3008, 3006];
      
      for (const port of possiblePorts) {
        try {
          const url = `http://localhost:${port}/marefiya/api/systemAdmin/getStaff`;
          console.log(`*** Trying port ${port} with URL ***`, url);
          
          const response = await fetch(url, {
            signal: AbortSignal.timeout(3000)
          });
          
          console.log(`*** Response from port ${port} ***`, {
            status: response.status,
            ok: response.ok,
            statusText: response.statusText
          });
          
          if (response.ok) {
            const staffData = await response.json();
            console.log(`*** Staff data from port ${port} ***`, staffData);
            
            const currentUser = staffData.data.staff.find(staff => staff.staffId === staffId);
            console.log(`*** Looking for staffId ${staffId} in staff array ***`);
            console.log(`*** Found user ***`, currentUser);
            
            if (currentUser) {
              // Handle both name field and firstName/lastName fields
              let firstName = currentUser.firstName || '';
              let lastName = currentUser.lastName || '';
              
              // If firstName/lastName are missing but name exists, split the name
              if ((!firstName || !lastName) && currentUser.name) {
                const nameParts = currentUser.name.split(' ');
                firstName = nameParts[0] || currentUser.name;
                lastName = nameParts.slice(1).join(' ') || '';
              }
              
              const result = {
                firstName: firstName,
                lastName: lastName,
                email: currentUser.email || '',
                role: currentUser.role || 'System Administrator',
                staffId: currentUser.staffId || staffId,
                phoneNumber: currentUser.phoneNumber || ''
              };
              
              console.log(`*** Returning user data ***`, result);
              return result;
            } else {
              console.log(`*** User with staffId ${staffId} not found in staff array ***`);
            }
          }
        } catch (error) {
          console.log(`*** Error with port ${port} ***`, error);
          continue;
        }
      }
      
      console.log('*** All ports tried, returning null ***');
      return null;
    } catch (error) {
      console.error('*** Error in fetchUserData ***', error);
      return null;
    }
  };

  useEffect(() => {
    console.log('*** Admin Profile - Component Mounted ***');
    console.log('*** Full location.state ***', location.state);
    console.log('*** Full sessionStorage ***', {
      staffId: sessionStorage.getItem('staffId'),
      firstName: sessionStorage.getItem('firstName'),
      lastName: sessionStorage.getItem('lastName'),
      email: sessionStorage.getItem('email'),
      role: sessionStorage.getItem('role'),
      name: sessionStorage.getItem('name')
    });
    
    const { firstName, lastName, staffId } = location.state || {};
    
    // Debug: Log what we're getting from location state
    console.log('*** Admin Profile - Location State ***', location.state);
    console.log('*** Admin Profile - Session Storage ***', {
      staffId: sessionStorage.getItem('staffId'),
      firstName: sessionStorage.getItem('firstName'),
      lastName: sessionStorage.getItem('lastName'),
      email: sessionStorage.getItem('email'),
      role: sessionStorage.getItem('role')
    });
    
    // Get user data from sessionStorage or location state
    const storedStaffId = sessionStorage.getItem('staffId') || staffId || '';
    const storedFirstName = sessionStorage.getItem('firstName') || firstName || '';
    const storedLastName = sessionStorage.getItem('lastName') || lastName || '';
    
    console.log('*** Admin Profile - Using Values ***', {
      staffId: storedStaffId,
      firstName: storedFirstName,
      lastName: storedLastName,
      fromLocationState: { firstName, lastName, staffId }
    });
    
    if (storedStaffId) {
      console.log('*** Admin Profile - Staff ID exists, calling fetchUserData ***');
      // Try to fetch real user data from database
      fetchUserData(storedStaffId).then(dbUserData => {
        console.log('*** Admin Profile - DB User Data ***', dbUserData);
        if (dbUserData) {
          console.log('*** Admin Profile - Setting user data from DB ***', dbUserData);
          setUserData(dbUserData);
          // Update sessionStorage with real data
          sessionStorage.setItem('firstName', dbUserData.firstName);
          sessionStorage.setItem('lastName', dbUserData.lastName);
          sessionStorage.setItem('email', dbUserData.email);
          sessionStorage.setItem('role', dbUserData.role);
        } else {
          console.log('*** Admin Profile - DB fetch failed, using fallback ***');
          // Fallback to sessionStorage data
          const storedEmail = sessionStorage.getItem('email') || `${storedFirstName.toLowerCase()}.${storedLastName.toLowerCase()}@gracecenter.org`;
          const storedRole = sessionStorage.getItem('role') || 'System Administrator';

          setUserData({
            firstName: storedFirstName,
            lastName: storedLastName,
            email: storedEmail,
            role: storedRole,
            staffId: storedStaffId
          });
        }
      });
    } else {
      console.log('*** Admin Profile - No Staff ID Found, trying to get any user ***');
      // Try to get any user data as fallback
      fetchUserData('ADMIN001').then(dbUserData => {
        if (dbUserData) {
          console.log('*** Admin Profile - Using fallback user data ***', dbUserData);
          setUserData(dbUserData);
          sessionStorage.setItem('firstName', dbUserData.firstName);
          sessionStorage.setItem('lastName', dbUserData.lastName);
          sessionStorage.setItem('email', dbUserData.email);
          sessionStorage.setItem('role', dbUserData.role);
          sessionStorage.setItem('staffId', dbUserData.staffId);
        } else {
          console.log('*** Admin Profile - No users found, using hardcoded defaults ***');
          // Set default values when no users are found
          setUserData({
            firstName: 'System',
            lastName: 'Administrator',
            email: 'admin@gracecenter.org',
            role: 'System Administrator',
            staffId: 'ADMIN001'
          });
        }
      });
    }
  }, [location.state]);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      setMessage('Please fill in all password fields');
      setMessageType('error');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage('New passwords do not match');
      setMessageType('error');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setMessage('New password must be at least 6 characters long');
      setMessageType('error');
      return;
    }

    setLoading(true);
    
    // Try multiple ports for the backend server
    const possiblePorts = [3000, 3007, 3008, 3006];
    let response = null;
    let workingPort = null;
    
    for (const port of possiblePorts) {
      try {
        const testResponse = await fetch(`http://localhost:${port}/marefiya/api/change-password`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            staffId: userData.staffId,
            currentPassword: passwordData.currentPassword,
            newPassword: passwordData.newPassword
          }),
          signal: AbortSignal.timeout(5000) // 5 second timeout
        });
        
        if (testResponse.status !== 404) {
          response = testResponse;
          workingPort = port;
          break;
        }
      } catch (error) {
        // Try next port
        continue;
      }
    }
    
    if (!response) {
      setMessage('Backend server not available. Please ensure the server is running.');
      setMessageType('error');
      setLoading(false);
      return;
    }

    try {
      const result = await response.json();
      
      if (response.ok) {
        setMessage('Password changed successfully!');
        setMessageType('success');
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
        setShowPasswordForm(false);
      } else {
        setMessage(result.message || 'Failed to change password');
        setMessageType('error');
      }
    } catch (error) {
      setMessage('Network error. Please try again.');
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="admin-profile-container">
      <div className="profile-header">
        <button onClick={handleGoBack} className="back-button">
          <FaArrowLeft /> Back
        </button>
        <h1>Admin Profile</h1>
      </div>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-avatar">
            <div className="avatar-circle">
              <FaUser className="avatar-icon" />
            </div>
            <h2>{userData.firstName} {userData.lastName}</h2>
            <p className="role-badge">{userData.role}</p>
          </div>

          <div className="profile-details">
            <div className="detail-item">
              <FaIdBadge className="detail-icon" />
              <div className="detail-content">
                <label>Staff ID</label>
                <p>{userData.staffId}</p>
              </div>
            </div>

            

            <div className="detail-item">
              <FaUser className="detail-icon" />
              <div className="detail-content">
                <label>Full Name</label>
                <p>{userData.firstName} {userData.lastName}</p>
              </div>
            </div>

            <div className="detail-item">
              <FaIdBadge className="detail-icon" />
              <div className="detail-content">
                <label>Role</label>
                <p>{userData.role}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="password-section">
          <div className="password-header">
            <h3><FaLock /> Password Management</h3>
            <button 
              className="toggle-password-btn"
              onClick={() => setShowPasswordForm(!showPasswordForm)}
            >
              {showPasswordForm ? 'Cancel' : 'Change Password'}
            </button>
          </div>

          {showPasswordForm && (
            <form onSubmit={handlePasswordChange} className="password-form">
              <div className="form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                  required
                />
              </div>

              {message && (
                <div className={`message ${messageType}`}>
                  {message}
                </div>
              )}

              <button 
                type="submit" 
                className="submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <FaSave /> Change Password
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminProfilePage;
