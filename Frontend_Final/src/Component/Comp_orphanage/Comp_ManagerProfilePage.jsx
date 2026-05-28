import React, { useEffect,useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import '../Comp_orphanage/css/dashboard.css'
import { useLocation, useNavigate } from 'react-router-dom';

const Comp_ManagerProfilePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const staffIdRef = useRef(null);
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: 'Orphanage Manager',
    staffId: ''
  });
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm();

  const fetchUserData = async (staffId) => {
    try {
      const possiblePorts = [3000, 3007, 3008, 3006];
      
      for (const port of possiblePorts) {
        try {
          const response = await fetch(`http://localhost:${port}/marefiya/api/systemAdmin/getStaff`, {
            signal: AbortSignal.timeout(3000)
          });
          
          if (response.ok) {
            const staffData = await response.json();
            const currentUser = staffData.data.staff.find(staff => staff.staffId === staffId);
            
            if (currentUser) {
              return {
                firstName: currentUser.firstName || '',
                lastName: currentUser.lastName || '',
                email: currentUser.email || '',
                role: currentUser.role || 'Orphanage Manager',
                staffId: currentUser.staffId || staffId,
                phoneNumber: currentUser.phoneNumber || ''
              };
            }
          }
        } catch (error) {
          continue;
        }
      }
      
      return null;
    } catch (error) {
      console.error('Error fetching user data:', error);
      return null;
    }
  };

  useEffect(() => {
    const { staffId, firstName, lastName } = location.state || {};
    
    // Get user data from sessionStorage or location state
    const storedStaffId = sessionStorage.getItem('staffId') || staffId || '';
    
    if (storedStaffId) {
      // Try to fetch real user data from database
      fetchUserData(storedStaffId).then(dbUserData => {
        if (dbUserData) {
          setUserData(dbUserData);
          // Update sessionStorage with real data
          sessionStorage.setItem('firstName', dbUserData.firstName);
          sessionStorage.setItem('lastName', dbUserData.lastName);
          sessionStorage.setItem('email', dbUserData.email);
          sessionStorage.setItem('role', dbUserData.role);
        } else {
          // Fallback to sessionStorage data
          const storedFirstName = sessionStorage.getItem('firstName') || firstName || '';
          const storedLastName = sessionStorage.getItem('lastName') || lastName || '';
          const storedEmail = sessionStorage.getItem('email') || `${storedFirstName.toLowerCase()}.${storedLastName.toLowerCase()}@gracecenter.org`;
          const storedRole = sessionStorage.getItem('role') || 'Orphanage Manager';

          setUserData({
            firstName: storedFirstName,
            lastName: storedLastName,
            email: storedEmail,
            role: storedRole,
            staffId: storedStaffId
          });
        }
      });
    }
  }, [location.state]);

  const handleSaveProfile = async (data) => {
    // Simulate API call to update profile data (excluding email)
    console.log('Updating profile (excluding email):', data);

    // Redirect to dashboard after successful update (replace with actual logic)
    window.location.href = '/S_Dashboard'; // Assuming '/dashboard' is the dashboard URL
  };

  const handleSavePassword = async (data) => {
    try {
      if (!data.currentPassword || !data.newPassword || !data.confirmPassword) {
        setMessage('Please fill in all password fields');
        setMessageType('error');
        return;
      }

      if (data.newPassword !== data.confirmPassword) {
        setMessage('New passwords do not match');
        setMessageType('error');
        return;
      }

      // Try multiple ports for the backend server
      const possiblePorts = [3000, 3007, 3008, 3006];
      let passwordChanged = false;

      for (const port of possiblePorts) {
        try {
          const response = await fetch(`http://localhost:${port}/marefiya/api/change-password`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              staffId: userData.staffId,
              currentPassword: data.currentPassword,
              newPassword: data.newPassword,
              role: userData.role
            }),
            signal: AbortSignal.timeout(5000)
          });

          if (response.ok) {
            const result = await response.json();
            if (result.success) {
              setMessage('Password changed successfully!');
              setMessageType('success');
              passwordChanged = true;
              break;
            } else {
              setMessage(result.message || 'Failed to change password');
              setMessageType('error');
            }
          }
        } catch (error) {
          continue;
        }
      }

      if (!passwordChanged) {
        setMessage('Failed to connect to server. Please try again.');
        setMessageType('error');
      }
    } catch (error) {
      setMessage('An error occurred. Please try again.');
      setMessageType('error');
    }

    setIsChangingPassword(false);
  };

  return (
    <div className="flex flex-col items-center justify-center mx-auto pl-[20%] py-[3%]">
      {message && (
        <div className={`w-full max-w-md mb-4 p-4 rounded-lg text-center ${
          messageType === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {message}
        </div>
      )}
      
      <div className="bg-gray-50 shadow-md rounded-lg overflow-hidden w-full max-w-md mt-[5%]">
        <div className="px-6 py-[15%] text-left space-y-2">
          <h2 className="text-2xl font-bold">Staff Profile</h2>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">First Name:</label>
              <p className="text-gray-900 font-medium">{userData.firstName}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Last Name:</label>
              <p className="text-gray-900 font-medium">{userData.lastName}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Staff ID:</label>
              <p className="text-gray-500">{userData.staffId}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Email:</label>
              <p className="text-gray-900 font-medium">{userData.email}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Role:</label>
              <p className="text-gray-900 font-medium">{userData.role}</p>
            </div>
          </div>
          
          <div className="border-t pt-4">
            <div className="flex items-center justify-between">
              <p className="text-gray-700 font-medium">Password:</p>
              {isChangingPassword ? (
                <form onSubmit={handleSubmit(handleSavePassword)}>
                  <div className="space-y-1 py-10">
                    <label htmlFor="currentPassword" className="pb-1 text-sm">Current Password:</label>
                    <input
                      {...register('currentPassword', { required: true, minLength: 8 })}
                      className="pass1 rounded-md px-3 py-2 border border-purple-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      type="password"
                    />
                    {errors.currentPassword && (
                      <p className="text-red-500 text-xs">Password is required and must be at least 8 characters.</p>
                    )}
                    <label htmlFor="newPassword" className="pb-1 text-sm">New Password:</label>
                    <input
                      {...register('newPassword', { required: true, minLength: 8 })}
                      className="pass1 rounded-md px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      type="password"
                    />
                    {errors.newPassword && (
                      <p className="text-red-500 text-xs">Password is required and must be at least 8 characters.</p>
                    )}
                    <label htmlFor="confirmPassword" className="pb-1 text-sm">Confirm New Password:</label>
                    <input
                      {...register('confirmPassword', { required: true, minLength: 8 })}
                      className="pass1 rounded-md px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      type="password"
                    />
                    {errors.confirmPassword && (
                      <p className="text-red-500 text-xs">Password confirmation is required.</p>
                    )}
                    <div className="flex space-x-2 pt-4">
                      <button type="submit" className="chPass border rounded px-4 py-2">
                        Change Password
                      </button>
                      <button type="button" className="cancel border rounded px-4 py-2" onClick={() => setIsChangingPassword(false)}>
                        Cancel
                      </button>
                    </div>
                  </div>
                </form>
              ) : (
                <p className="text-blue-500 hover:underline cursor-pointer" onClick={() => setIsChangingPassword(true)}>
                  Change Password
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comp_ManagerProfilePage;
