import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import '../Comp_orphanage/css/dashboard.css'
// import MotherProfile from '../../Component/MotherProfile'
// Assuming user data is fetched from an API or state management solution
const user = { id: 123, name: 'Rahel Hailu', email: 'johndoe@example.com' };

const Comp_SocialProfilePage = () => {
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const handleSaveProfile = async (data) => {
    // Simulate API call to update profile data (excluding email)
    console.log('Updating profile (excluding email):', data);

    // Redirect to dashboard after successful update (replace with actual logic)
    window.location.href = '/S_Dashboard'; // Assuming '/dashboard' is the dashboard URL
  };

  const handleSavePassword = async (data) => {
    // Simulate API call to update password
    console.log('Updating password:', data.currentPassword, data.newPassword);
    setIsChangingPassword(false); // Reset editing state
  };

  return (
    <div className="flex flex-col items-center justify-center mx-auto pl-[20%] py-[3%]">
        
      <div className="bg-gray-50 shadow-md rounded-lg overflow-hidden w-full max-w-md mt-[5%]">
        <div className="px-6 py-[15%] text-left space-y-2">
          {/* <MotherProfile/> */}
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-gray-500 mb-2">ID: {user.id} (read-only)</p>
          <div className="flex items-center justify-between">
            <p className="text-gray-700">Email:</p>
            <p className="text-blue-500">{user.email}</p> {/* Display email but make it uneditable */}
          </div>
          <div className="flex justify-between">
            <p className="text-gray-700">Password:</p>
            {isChangingPassword ? (
              <form onSubmit={handleSubmit(handleSavePassword)}>
                <div className="space-y-1 py-10 ">
                    <label htmlFor=""className='pb-1 text-sm'>Current Password:</label>
                  <input
                    {...register('currentPassword', { required: true, minLength: 8 })}
                    className="pass1 rounded-md px-3 py-2 border border-purple-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    type="password"
                  />
                  {errors.currentPassword && (
                    <p className="text-red-500 text-xs">Password is required and must be at least 8 characters.</p>
                  )}
                  <label htmlFor=""className='pb-1 text-sm'>New Password:</label>

                  <input
                    {...register('newPassword', { required: true, minLength: 8 })}
                    className="pass1 rounded-md px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    type="password"
                  />
                  {errors.newPassword && (
                    <p className="text-red-500 text-xs">Password is required and must be at least 8 characters.</p>
                  )}
                  <button type="submit" className=" chPass border rounded px-2 py-2 pr-8">
                    Change Password
                  </button>
                  <button type="button" className="cancel border rounded px-2 py-2" onClick={() => setIsChangingPassword(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <p className="text-blue-500 hover:underline cursor-pointer" onClick={() => setIsChangingPassword(true)}>
                Change Password
              </p>
            )}
          </div>
          {/* Assuming Profile renders any additional profile information */}
        </div>
      </div>
      <div className="flex justify-center p-4">
        <button type="button" className="btn-save bttn" onClick={handleSubmit(handleSaveProfile)}>
          Save
        </button>
      </div>
    </div>
  );
};

export default Comp_SocialProfilePage;
