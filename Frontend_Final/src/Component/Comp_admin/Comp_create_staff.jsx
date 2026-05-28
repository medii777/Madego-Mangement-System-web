import React, { useState } from 'react';
import AdminNavbar from '../AdminNavbar';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import AlertTitle from '@mui/material/AlertTitle';
import Alert from '@mui/material/Alert';


// import Calender from "../../assets/calendar.png"
import '../navbar.css';
import axios from 'axios';

const roles = [
  { value: 'Seect Role', label: 'Select Role'},
  { value: 'Orphanage Manager/Director', label: 'Orphanage Manager/Director' },
  { value: 'Social Worker', label: 'Social Worker' },
  { value: 'System Administrator', label: 'System Administrator' },
];

const Comp_create_staff = () => {
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [country, setCountry] = useState('');
  const [kebeleDocument, setKebeleDocument] = useState('');
  const [emergancyPersonFirstName, setEmergancyPersonFirstName] = useState('');
  const [emergancyPersonMiddleName, setEmergancyPersonMiddleName] = useState('');
  const [emergancyPersonLastName, setEmergancyPersonLastName] = useState('');
  const [emergancyPersonPhone, setEmergancyPersonPhone] = useState('');
  const [emergancyPersonAddress, setEmergancyPersonAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');

  const [role, setRole] = useState(roles[0].value); // Default role
  const handleRoleChange = (event) => {
    setRole(event.target.value);
  };
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // State for error message handling
  const [errorMessage, setErrorMessage] = useState(null);

  const validateForm = () => {
    let isValid = true;
    setError(''); // Clear any previous errors
    setErrorMessage(''); // Clear any previous error messages

    // Password validations
    if (!password) {
      setError('Password is required');
      return false;
    } 
    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return false;
    } 
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    if (!firstName) {
      setError('First Name is required');
      return false;
    }

    if (!middleName) {
      setError('Middle Name is required');
      return false;
    }

    if (!lastName) {
      setErrorMessage('Last Name is required');
      isValid = false;
      return isValid;
    }

    if (!dateOfBirth) {
      setErrorMessage('Date of Birth is required');
      isValid = false;
      return isValid;
    }

    if (!gender) {
      setErrorMessage('Gender is required');
      isValid = false;
      return isValid;
    }

    if (!phoneNumber || phoneNumber.length !== 9) {
      setError('Please enter a valid 9-digit Phone Number');
      return false;

    }

    if (!email || !emailRegex.test(email)) {
      setError('Please enter a valid Email');
      return false;

    }

    if (!address) {
      setErrorMessage('Address is required');
      isValid = false;
      return isValid;
    }

    if (!country) {
      setErrorMessage('Country of Residence is required');
      isValid = false;
      return isValid;
    }

    if (!kebeleDocument) {
      setErrorMessage('Kebele Document is required');
      isValid = false;
      return isValid;
    }

    if (!emergancyPersonFirstName) {
      setErrorMessage(' E_first Name is required');
      isValid = false;
      return isValid;
    }
    if (!emergancyPersonMiddleName) {
      setErrorMessage(' E_middle Name is required');
      isValid = false;
      return isValid;
    }

    if (!emergancyPersonLastName) {
      setErrorMessage(' E_last Name is required');
      isValid = false;
      return isValid;
    }
    if (!emergancyPersonPhone || emergancyPersonPhone.length !== 9) {
      setErrorMessage('Please enter a valid  Mobile Number');
      isValid = false;
      return isValid;

    }


    if (!emergancyPersonAddress) {
      setErrorMessage(' Location is required');
      isValid = false;
      return isValid;
      
    }
    return isValid;
  };
    const handleChange = (event) => {
      const { name, value } = event.target;
     
      switch (name) {
        case 'firstName':
          setFirstName(value);
          break;
        case 'middleName':
          setMiddleName(value);
          break;
        case 'lastName':
          setLastName(value);
          break;
        case 'dateOfBirth':
          setDateOfBirth(value);
          break;
        case 'gender':
          setGender(value);
          break;
          case 'phoneNumber':
            setPhoneNumber(value.replace(/\D/g, '')); // Remove non-numeric characters
            break;
          case 'email':
            setEmail(value.toLowerCase()); // Convert email to lowercase
            break;
        case 'address':
          setAddress(value);
          break;
        case 'country':
          setCountry(value);
          break;
        case 'kebeleDocument':
          setKebeleDocument(value);
          break;
        case 'emergancyPersonFirstName':
          setEmergancyPersonFirstName(value);
          break;
        case 'emergancyPersonMiddleName':
          setEmergancyPersonMiddleName(value);
          break;
        case 'emergancyPersonLastName':
          setEmergancyPersonLastName(value);
          break;
        case 'emergancyPersonPhone':
          setEmergancyPersonPhone(value.replace(/\D/g, '')); // Remove non-digits from phone number
          break;
        case 'emergancyPersonAddress':
          setEmergancyPersonAddress(value);
          break;
  
        default:
break;      
        }
      };
     
  
    

  const handleSubmit = async (event) => {
    console.log('Form submission started');
    event.preventDefault();
    setSuccessMessage('');
    setError('');
    setErrorMessage('');

    if (!validateForm()) {
      console.log('Form validation failed');
      return;
    }

    setIsSubmitting(true);

    const userData = {
      firstName,
      middleName,
      lastName,
      dateOfBirth,
      gender,
      phoneNumber,
      email,
      address,
      country,
      role,
      password, // Include the password in the request
      kebeleDocument,
      emergancyPersonFirstName,
      emergancyPersonMiddleName,
      emergancyPersonLastName,
      emergancyPersonPhone,
      emergancyPersonAddress,
    };

    try {
      console.log('Sending request to API with data:', userData);
      const response = await axios.post(
        'http://localhost:3000/marefiya/api/systemAdmin/Create_Staff', 
        userData,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
      
      console.log('API Response:', response.data);
      if (response.data.status === 'success') {
        setSuccessMessage('Staff member created successfully!');
        // Reset form
        setFirstName('');
        setMiddleName('');
        setLastName('');
        setDateOfBirth('');
        setGender('');
        setPhoneNumber('');
        setEmail('');
        setAddress('');
        setCountry('');
        setPassword('');
        setConfirmPassword('');
        setKebeleDocument('');
        setEmergancyPersonFirstName('');
        setEmergancyPersonMiddleName('');
        setEmergancyPersonLastName('');
        setEmergancyPersonPhone('');
        setEmergancyPersonAddress('');
        setRole(roles[0].value);
      }
    } catch (error) {
      console.error('Error creating staff:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        config: {
          url: error.config?.url,
          method: error.config?.method,
          data: error.config?.data
        }
      });
      setError(error.response?.data?.message || 'Failed to create staff member. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
    return (
      <div className=" ">
        <AdminNavbar />
        <div className="flex-grow overflow-y-auto content px-4 mt-4 ml-[20%] bg-white">
          <div className="">
          {error && (
            <Alert severity="error" className="mb-4">
              <AlertTitle>Error</AlertTitle>
              {error}
            </Alert>
          )}
          {successMessage && (
            <Alert severity="success" className="mb-4">
              <AlertTitle>Success</AlertTitle>
              {successMessage}
            </Alert>
          )}
            <form onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(e);
            }}>
              <div role='main' className='form-all'>
                <ul className='form-section page-section'>
                  <li id='cid_1' className='form-input-wide' datatype='control_head'>
                    <div className='form-header-group header-large'>
                      <div className='header-text httac htva'>
                        <h1 id='header_1' className='form-header' data-component="header">Staff Detail Form</h1>
                        <div id='subHeader_1' className='form-subHeader'>Fill all the necessary Information.</div>
                        <hr className='mt-5' />
                      </div>
                    </div>
                  </li>

                  {/* Password Fields */}
                  <li className='form-line'>
                    <label className='form-label form-label-top form-abel-auto'>Password<b className='text-red-500 ml-1'>*</b></label>
                    <div className='form-input-wide'>
                      <input
                        type="password"
                        className={`form-textbox ${error && error.includes('Password') ? 'border border-red-500' : ''}`}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        required
                      />
                    </div>
                  </li>

                  <li className='form-line'>
                    <label className='form-label form-label-top form-abel-auto'>Confirm Password<b className='text-red-500 ml-1'>*</b></label>
                    <div className='form-input-wide'>
                      <input
                        type="password"
                        className={`form-textbox ${error && error.includes('Passwords do not match') ? 'border border-red-500' : ''}`}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm password"
                        required
                      />
                    </div>
                  </li>
  
                  <li className='form-line form-line-active'>
                    <label className='form-label form-label-top form-abel-auto'>Full Name<b className='text-red-500 ml-1'>*</b></label>
                    <div className='form-input-wide'>
                      <div data-wrapper-react="true">
                        <span className='form-sub-label-container'>
                          <input
                            type="text"

                            className={`form-textbox ${errorMessage && errorMessage.includes('First Name') ? 'border border-danger' : ''}`}
                            data-defaultvalue
                            autoComplete='section-input_3 given-name'
                            size="18"
                            id="f_name"
                            placeholder='First Name'
                            name="firstName"
                            value={firstName}
                            onChange={handleChange}
                            required
                            />
                             {errorMessage && errorMessage.includes('First Name') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                          
                          </span>
                          <span className='form-sub-label-container'>
                            <input
                              type="text"
                              className={`form-textbox ${errorMessage && errorMessage.includes('Middle Name') ? 'border border-danger' : ''}`}
                              data-defaultvalue
                              autoComplete='section-input_3 given-name'
                              size="18"
                              id="m_name"
                              placeholder='Middle Name'
                              name="middleName"
                              value={middleName}
                              onChange={handleChange}
                              required
                            />
                      {errorMessage && errorMessage.includes('Middle Name') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                          </span>
                          <span className='form-sub-label-container'>
                            <input
                              type="text"
                              className={`form-textbox ${errorMessage && errorMessage.includes('Last Name') ? 'border border-danger' : ''}`}
                              data-defaultvalue
                              autoComplete='section-input_3 family-name'
                              size="18"
                              id="l_name"
                              placeholder='Last Name'
                              name="lastName"
                              value={lastName}
                              onChange={handleChange}
                              required
                            />
                                  {errorMessage && errorMessage.includes('Last Name') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                          </span>
                        </div>
                      </div>
                    </li>
    
                    <li className='form-line form-line-active'>
                      <label className='form-label'>Date of Birth<b className='text-red-500 ml-1'>*</b></label>
                      <div className='form-input-wide' data-layout="full">
                        <div data-wrapper-react="true">
                          <span className='form-sub-label-container '>
                            <input
                              type="date"
                              size="28"
                              className={`form-textbox ${errorMessage && errorMessage.includes('Date of Birth') ? 'border border-danger' : ''}`}
                              name='dateOfBirth'
                              value={dateOfBirth}
                              onChange={handleChange}
                              required
                            />
                                  {errorMessage && errorMessage.includes('Date of Birth') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                          </span>
                          <span className='form-sub-label-container ml-[22%] ' id="nic_number">
                            <label className='form-label form-label-top form-label-auto'>Gender<b className='text-red-500 ml-1'>*</b></label>
                            <div className='flex items-center ml-10 mt-3'>
                              <input
                                type="radio"
                                name="gender"
                                value='Male'
                                className='mr-2 focus:ring-purple-500 focus:ring-offset-purple-500'
                                onChange={handleChange}
                                required
                              />

                              <label for="male" className="text-sm font-medium">Male</label>
                              <input
                                type="radio"
                                name="gender"
                                value='Female'
                                className='ml-[45%] mr-2 focus:ring-purple-500 focus:ring-offset-purple-500'
                                onChange={handleChange}
                                required
                              />
                              <label for="female" className="text-sm font-medium">Female</label>
                            </div>
                            {errorMessage && errorMessage.includes('Gender') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                          </span>
                        </div>
                      </div>
                    </li>
                    <li className='form-line form-line-active'>
                  <label className='form-label form-label-top form-label-auto'>Phone Number<b className='text-red-500 ml-1'>*</b></label>
                  <div className='form-input-wide' data-layout="half">
                    <div data-wrapper-react="true">
                    <span className='flex form-sub-label-container'>
                    <input
                      type="text"
                      className="form-textbox flex border border-gray-300 text-gray-400 " 
                      size="3"
                      maxLength="3"
                      value="+251"
                      disabled
                    />
                    <input
                          type="tel"
                          className={`form-textbox-tel ${errorMessage && errorMessage.includes('Phone Number') ? 'border border-danger' : ''}`}
                          size="35"
                          name="phoneNumber"
                          minLength="1"
                          maxLength="9"

                          value={phoneNumber}
                          onChange={handleChange}
                          required
                        />
              
                </span>
              
                {errorMessage && errorMessage.includes('Phone Number') && ( // Only show error message for "First Name" validation
                <p className="text-danger text-sm pl-1">{errorMessage}</p>
              )}
    
    
                          <span className='ml-4 form-sub-label-container' id="nic_number">
                            <label className='form-label form-label-top form-abel-auto'>Email Address<b className='text-red-500 ml-1'>*</b></label>
                            <input
                          type="email"
                          className={`form-textbox ${errorMessage && errorMessage.includes('Email') ? 'border border-danger' : ''}`}
                          name="email"
                          size="30"
                          value={email}
                          onChange={handleChange}
                          required
                        />
                           {errorMessage && errorMessage.includes('Email') && ( // Only show error message for "First Name" validation
                <p className="text-danger  text-sm pl-10">{errorMessage}</p>
              )}
                      </span>
                    </div>
                  </div>
                </li>
               
                <li className='form-line form-line-active'>
                  <label className='form-label form-label-top form-label-auto'>Address<b className='text-red-500 ml-1'>*</b></label>
                  <div className='form-input-wide' data-layout="half">
                    <div data-wrapper-react="true">
                    <textarea
                      className={`ml-8 pl-[20%] ${errorMessage && errorMessage.includes('Address') ? 'border border-danger' : ''}`}

                      name="address"
                      rows="2"
                      value={address}
                      onChange={handleChange}
                      required
                    />
                                  {errorMessage && errorMessage.includes('Address') && ( // Only show error message for "First Name" validation
                <p className="text-danger  text-sm pl-10">{errorMessage}</p>
              )}
                  <span className='form-sub-label-container ml-4 '>

                        <select
                          className={`form-dropdown form-textbox ${errorMessage && errorMessage.includes('Country') ? 'border border-danger' : ''}`}
                          name="country"
                          value={country}
                          style={{ padding: '10px 155px  10px 10px ' }}
                          onChange={handleChange}
                          required
                        >
                          
                          <option value="">Select Country</option>
                          <option value="Ethiopia">Ethiopia</option>
                          {/* Add options for other countries as needed */}
                        </select>
                      </span>
              
                    </div>
                  </div>
                </li>

                <li className='form-line form-line-active'>
                  <div className='form-input-wide' data-layout="full">
                    <div data-wrapper-react="true">
                      <span className='form-sub-label-container'>
                        <input
                          type="file"
                          id="kebele_document"
                          accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                          size="28"
                          className={`mx-6 form-textbox ${errorMessage && errorMessage.includes('Kebele Document') ? 'border border-danger' : ''}`}
                          name="kebeleDocument"
                          value={kebeleDocument}
                          style={{ padding: '10px ' }}

                          onChange={handleChange}
                          required
                        />
                                {errorMessage && errorMessage.includes('Kebele document') && ( // Only show error message for "First Name" validation
                <p className="text-danger  text-sm pl-10">{errorMessage}</p>
              )}
                        <label className='form-sub-label'>Upload Kebele Document<b className='text-red-500 ml-1'>*</b></label>
                      </span>
                      <span className='form-sub-label-container ml-7'>
                        <select
                          className="form-dropdown"
                          name="role"
                          value={role}
                          onChange={handleRoleChange}
                          style={{ padding: '10px 46px  10px 10px ' }}
                        >
                          {roles.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </span>
                    </div>
                  </div>
                </li>

                {/* Emergency Contact Information */}
                <li id='cid_1' className='form-input-wide'datatype='control_head'>
            <div className='form-header-group header-large'>
              <div className='header-text httac htva'>
                <h1 id='header_1' className='mt-6 form-headerr text-xl font-semibold' data-component="header">Emergency Contact Information</h1>
                <hr className='mt-5'/>
              </div>
            </div>
          </li>

          <li className='form-line form-line-active'>
                    <label className='form-label form-label-top form-abel-auto'>Full Name<b className='text-red-500 ml-1'>*</b></label>
                    <div className='form-input-wide'>
                      <div data-wrapper-react="true">
                        <span className='form-sub-label-container'>
                        <input
                          type="text"
                          className={`form-textbox ${errorMessage && errorMessage.includes('E_first Name') ? 'border border-danger' : ''}`}
                          data-defaultvalue
                          autoComplete='section-input_3 given-name'
                          size="18"
                          id="ec_f_name"
                          placeholder='First Name'

                          name="emergancyPersonFirstName"
                          value={emergancyPersonFirstName}
                          onChange={handleChange}
                          required
                        />
                                {errorMessage && errorMessage.includes(' E_first Name') && ( // Only show error message for "First Name" validation
                <p className="text-danger  text-sm pl-10">{errorMessage}</p>
              )}
                      </span>
                      <span className='form-sub-label-container'>
                        <input
                          type="text"
                          className={`form-textbox ${errorMessage && errorMessage.includes('E_middle Name') ? 'border border-danger' : ''}`}
                          data-defaultvalue
                          autoComplete='section-input_3 family-name'
                          size="18"
                          placeholder='Middle Name'

                          id="ec_m_name"
                          name="emergancyPersonMiddleName"
                          value={emergancyPersonMiddleName}
                          onChange={handleChange}
                          required
                        />
                                {errorMessage && errorMessage.includes('E_middle Name') && ( // Only show error message for "First Name" validation
                <p className="text-danger  text-sm pl-10">{errorMessage}</p>
              )}
                      </span>

                      <span className='form-sub-label-container'>
                        <input
                          type="text"
                          className={`form-textbox ${errorMessage && errorMessage.includes(' E_last Name') ? 'border border-danger' : ''}`}
                          data-defaultvalue
                          autoComplete='section-input_3 family-name'
                          size="18"
                          id="ec_l_name"
                          placeholder='Last Name'
                          name="emergancyPersonLastName"
                          value={emergancyPersonLastName}
                          onChange={handleChange}
                          required
                        />
                                         {errorMessage && errorMessage.includes(' E_last Name') && ( // Only show error message for "First Name" validation
                <p className="text-danger  text-sm pl-10">{errorMessage}</p>
              )}
                      </span>
                    </div>
                  </div>
                </li>
            
      <li className='form-line form-line-active'>
                  <label className='form-label form-label-top form-label-auto'>Phone Number<b className='text-red-500 ml-1'>*</b></label>
                  <div className='form-input-wide' data-layout="half">
                    <div data-wrapper-react="true">
                    <span className='flex form-sub-label-container'>
                    <input
                      type="text"
                      className="form-textbox flex border border-gray-300 text-gray-400 " 
                      size="3"
                      maxLength="3"
                      value="+251"
                      disabled
                    />
                        <input
                          type="tel"
                          className={`form-textbox-tel ${errorMessage && errorMessage.includes(' Mobile ') ? 'border border-danger' : ''}`}
                          size="23"
                          name="emergancyPersonPhone"
                          minLength="1"
                          maxLength="9"
                          value={emergancyPersonPhone}
                          onChange={handleChange}
                          required
                        />
                       {errorMessage && errorMessage.includes(' Mobile ') && ( // Only show error message for "First Name" validation
                <p className="text-danger  text-sm pl-10">{errorMessage}</p>
              )}
                      </span>
                      <span className='form-sub-label-container 'id='nic_number'>
                      <label className='form-label form-label-top form-label-auto'>Address<b className='text-red-500 ml-1 '>*</b></label>
                      <textarea
                      className={`ml-8 pl-[34%] ${errorMessage && errorMessage.includes('Location') ? 'border border-danger' : ''}`}
                      name="emergancyPersonAddress"
                      rows="2"
                      value={emergancyPersonAddress}
                      onChange={handleChange}
                      required
                    />
                  {errorMessage && errorMessage.includes(' Location') && ( // Only show error message for "First Name" validation
                <p className="text-danger  text-sm pl-10">{errorMessage}</p>
              )}
                    </span>
                    </div>
                  </div>
                </li>
                {/* Submit Button */}

                <li className='form-line form-line-active'>
                  <div className="mb-8">
                    <button
                      type="submit"
                      className="bttn px-6 py-2"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Creating...' : 'Create Profile'}
                    </button>
                  </div>
                </li>

             
              </ul>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Comp_create_staff;
