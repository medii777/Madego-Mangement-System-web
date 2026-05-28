import React, { useState } from 'react';
import Navbar from '../Navbar';
// import { useMediaQuery } from 'react-responsive';
import {Link} from 'react-router-dom'
import "../../Component/navbar.css"
import AlertTitle from '@mui/material/AlertTitle';
import Alert from '@mui/material/Alert';
import axios from 'axios';
const Comp_single_mom = () => {
  const [f_firstName, setFirstName] = useState('');
  const [f_middleName, setMiddleName] = useState('');
  const [f_lastName, setLastName] = useState('');
  const [f_phoneNumber, setPhoneNumber] = useState('');
  const [f_email, setEmail] = useState('');
  const [f_nationality, setNationality] = useState('');
  const [f_occupation, setOccupation] = useState('');
  const [f_kebeleDocument, setKebeleDocument] = useState('');
  const [address, setAddress] = useState('');
  const [f_medicalDocument, setMedicalDocument] = useState('');
  const [f_birthCertificate, setBirthCertificate] = useState('');
  const [f_picture, setMotherPicture] = useState('');
  const [economicStatus, setEconomicStatus] = useState('');
  const [policeClearance, setPoliceClearance] = useState('');
  const [marriageCertificate, setMarriageCertificate] = useState('');
  const [errorMessage, setErrorMessage] = useState(null);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateForm = () => {
    let isValid = true;
    setErrorMessage(null);


    if (!f_firstName) {
      setErrorMessage('First Name is required');
      isValid = false;
      return isValid;
    }
    if (!f_middleName) {
    setErrorMessage('Middle Name is required');
    isValid = false;
    return isValid;
  }
    if (!f_lastName) {
      setErrorMessage('Last Name is required');
      isValid = false;
      return isValid;
    }

    if (!f_phoneNumber || f_phoneNumber.length !== 9) {
      setErrorMessage('Please enter a valid  Phone Number');
      isValid = false;
      return isValid;

    }

    if (!f_email || !emailRegex.test(f_email)) {
      setErrorMessage('Please enter a valid Email');
      isValid = false;
      return isValid;

    }

    
    if (!f_nationality) {
      setErrorMessage(' Nationality is required');
      isValid = false;
      return isValid;
    }

    
    if (!f_occupation) {
      setErrorMessage(' Occupation is required');
      isValid = false;
      return isValid;
    }
    if (!address) {
      setErrorMessage('Address is required');
      isValid = false;
      return isValid;
    } 
    
    if (!f_medicalDocument) {
      setErrorMessage(' Medical Certificate is required');
      isValid = false;
      return isValid;
    }

    if (!f_birthCertificate) {
      setErrorMessage('  Birth Certificate is required');
      isValid = false;
      return isValid;
    }
    if (!f_kebeleDocument) {
      setErrorMessage('Kebele Document is required');
      isValid = false;
      return isValid;
    }
    
    if (!economicStatus) {
      setErrorMessage('Please specify the Economic Status');
      isValid = false;
      return isValid;
    }
    if (!policeClearance) {
      setErrorMessage('Please upload Police Clearance Document');
      isValid = false;
      return isValid;
    }

    if (!marriageCertificate) {
      setErrorMessage('Please upload Yalageba Certificate');
      isValid = false;
      return isValid;
    }
    return isValid;
  };
    

  const handleChange = (event) => {
    const { name, value } = event.target;
    switch (name) {
      case 'f_firstName':
        setFirstName(value);
        break;
        case 'f_middleName':
        setMiddleName(value);
        break;
      case 'f_lastName':
        setLastName(value);
        break;
      case 'f_phoneNumber':
        setPhoneNumber(value.replace(/\D/g, ''));
        break;
      case 'f_email':
        setEmail(value);
        break;
      case 'f_nationality':
        setNationality(value);
        break;
      case 'f_occupation':
        setOccupation(value);
        break;
      case 'f_kebeleDocument':
        setKebeleDocument(value);
        break;  
      case 'address':
        setAddress(value);
        break;
      case 'f_medicalDocument':
        setMedicalDocument(value);
        break;
      case 'f_birthCertificate':
        setBirthCertificate(value);
        break;
      case 'f_picture':
        setMotherPicture(value);
        break;
      case 'economicStatus':
        setEconomicStatus(value);
        break;
      case 'policeClearance':
        setPoliceClearance(value);
        break;
      case 'marriageCertificate':
        setMarriageCertificate(value);
        break;
      default:
        break;
    }
  };



  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) return;
    console.log('Submitted data:', {
        f_firstName,
        f_middleName,
        f_lastName,
        f_phoneNumber,
        f_email,
        f_nationality,
        f_occupation,
        f_kebeleDocument,
        address,
        f_medicalDocument,
        f_birthCertificate,
        f_picture,
  
        economicStatus,
        policeClearance,
        marriageCertificate,
      });
    
      const userData = {
        f_firstName,
        f_middleName,
        f_lastName,
        f_phoneNumber,
        f_email,
        f_nationality,
        f_occupation,
        f_kebeleDocument,
        address,
        f_medicalDocument,
        f_birthCertificate,
        f_picture,
  
        economicStatus,
        policeClearance,
        marriageCertificate,
      };

    axios.post('/marefiya/api/orphanageManager/Create_Parent', userData)
    .then(result => {
      console.log('Backend response:', result.data);
      if (result.data.status === 'success') {
        console.log('Single mom created successfully');
        setErrorMessage('Parent registration successful!');
        // Clear form
        setFirstName('');
        setMiddleName('');
        setLastName('');
        setPhoneNumber('');
        setEmail('');
        setNationality('');
        setOccupation('');
         setAddress('');
        setKebeleDocument('');
        setMedicalDocument('');
        setBirthCertificate('');
        setMotherPicture('');
        setEconomicStatus('');
        setPoliceClearance('');
         setMarriageCertificate('');
      } else {
        console.log('Single mom creation failed:', result.data);
        setErrorMessage('Failed to create parent profile: ' + (result.data.message || 'Unknown error'));
      }
    })
    .catch(err => {
      console.log('Axios error:', err);
      setErrorMessage('Failed to create parent profile: ' + (err.message || 'Network error'));
    });
      
   
  };
    


  return (
    <div className=" ">
    <Navbar />
  <div className="flex-grow overflow-y-auto content  px-4 mt-4 ml-[20%] bg-white">
    <div className=''>
    {errorMessage && errorMessage.includes('successful') && (
            <Alert severity="success">
              <AlertTitle>{errorMessage}</AlertTitle>
            </Alert>
          )}
          <form onSubmit={handleSubmit}>
        <br />
        <a href="/Parent_profile/Create_parent" className='link-1 ml-[70%] text-xl no-underline'>Married Parent</a>
      <div role='main' className='form-all'>
        <ul className='form-section page-section'>
          <li id='cid_1' className='form-input-wide'datatype='control_head'>
            <div className='form-header-group header-large'>
              <div className='header-text httac htvam'>
                <h1 id='header_1' className='form-header' data-component="header">Single Mom Detail Form</h1>
                <div id='subHeader_1' className='form-subHeader'>Fill all the necessary Information.</div>
                <hr className='mt-7'/>
              </div>
            </div>
          </li>
          <li className='form-line form-line-active'>
                  <label className='form-label form-label-top form-abel-auto'>Full Name<b className='text-red-500 ml-1'>*</b></label>
                  <div className='form-input-wide'>
                    <div data-wrapper-react="true">
                      <span className='form-sub-label-container'>
                        <input type="text"  data-defaultvalue autoComplete='section-input_3 given-name'
                          size="18"
                          id="f_name"
                           className={`form-textbox ${errorMessage && errorMessage.includes('First Name') ? 'border border-danger' : ''}`}
                           placeholder='First Name'
                          name="f_firstName"
                          value={f_firstName}
                          onChange={handleChange}
                          required
                        />
                         {errorMessage && errorMessage.includes('First Name') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                      <span className='form-sub-label-container'>
                        <input type="text"  data-defaultvalue autoComplete='section-input_3 given-name'
                          size="18"
                          id="f_name"
                          className={`form-textbox ${errorMessage && errorMessage.includes('Middle Name') ? 'border border-danger' : ''}`}
                          name="f_middleName"
                          placeholder='Middle Name'
                          value={f_middleName}
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Middle Name') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                      <span className='form-sub-label-container'>
                        <input type="text"  data-defaultvalue autoComplete='section-input_3 family-name'
                          size="18"
                          id="l_name"
                          className={`form-textbox ${errorMessage && errorMessage.includes('Last Name') ? 'border border-danger' : ''}`}
                          name="f_lastName"
                          placeholder='Last Name'
                          value={f_lastName}
                          onChange={handleChange}
                          required />
                          {errorMessage && errorMessage.includes('Last Name') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                    </div>
                  </div>
                </li>

     

      <li className='form-line form-line-active'>
        <label className='form-label form-label-top form-abel-auto '>Phone Number<b className='text-red-500 ml-1'>*</b> </label>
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
                          name="f_phoneNumber"
                          minLength="1"
                          maxLength="9"

                          value={f_phoneNumber}
                          onChange={handleChange}
                          required
                        />
              
                </span>
                          {errorMessage && errorMessage.includes('Phone Number') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}

    <span className='form-sub-label-container' id="nic_number">
    <label className='form-label form-label-top form-abel-auto'>Email Address<b className='text-red-500 ml-1'>*</b></label>
    <input
      type="email"
      size="28"
      name="f_email"
     className={`form-textbox ${errorMessage && errorMessage.includes('Email') ? 'border border-danger' : ''}`}
      value={f_email}
      onChange={handleChange}
      required
    />
     {errorMessage && errorMessage.includes('Email') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
    </span>
    
  </div>
</div>
      </li>

      <li className='form-line form-line-active'>
        <label className='form-label form-label-top form-abel-auto'>Nationality<b className='text-red-500 ml-1'>*</b></label>
<div className='form-input-wide' data-layout="half">
  <div data-wrapper-react="true">
    <span className='form-sub-label-container'>
      <input type="text" 
      
      size="32" 
      name="f_nationality"
      className={`form-textbox ${errorMessage && errorMessage.includes(' Nationality') ? 'border border-danger' : ''}`}
      value={f_nationality}
      onChange={handleChange}
      required />
       {errorMessage && errorMessage.includes(' Nationality') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
    </span>

    <span className='form-sub-label-container' id="nic_number">
    <label className='form-label form-label-top form-label-auto'>Occupation<b className='text-red-500 ml-1'>*</b></label>
    <input
      type="text"
      size="30"
    className={`form-textbox ${errorMessage && errorMessage.includes(' Occupation') ? 'border border-danger' : ''}`}

      name="f_occupation"
      value={f_occupation}
      onChange={handleChange}
      required
    />
    {errorMessage && errorMessage.includes(' Occupation') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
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
                    
  </div>
</div>
</li>

<li className='form-line form-line-active'>
<label className='form-label form-label-top form-abel-auto'>Medical Document<b className='text-red-500 ml-1'>*</b></label>
<div className='form-input-wide' data-layout="half">
  <div data-wrapper-react="true">
  <span className='form-sub-label-container'>
    <input type="file" 
      name="f_medicalDocument"
      accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
      value={f_medicalDocument}
      className={`py-2 mx-4  ${errorMessage && errorMessage.includes(' Medical Certificate') ? 'border border-danger' : ''}`}
      onChange={handleChange}
      required
      />
       {errorMessage && errorMessage.includes(' Medical Certificate ') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
  </span>
  <span className='form-sub-label-container' id="nic_number">
    <label className='form-label form-label-top form-label-auto'>Birth Certificate<b className='text-red-500 ml-1'>*</b></label>
    <input type="file"
      name="f_birthCertificate"
      accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
      value={f_birthCertificate}
      className={`py-2 mx-4   ${errorMessage && errorMessage.includes(' Birth Certificate') ? 'border border-danger' : ''}`}

      onChange={handleChange}
      required
      />
      {errorMessage && errorMessage.includes(' Birth Certificate') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
    </span>
  </div>
</div>
</li>

<li className='form-line form-line-active'>
<label className='form-label form-label-top form-abel-auto'>Kebele Document<b className='text-red-500 ml-1'>*</b></label>
<div className='form-input-wide' data-layout="half">
  <div data-wrapper-react="true">
  <span className='form-sub-label-container'>
    <input type="file" 
      name="f_kebeleDocument"
      className={`py-2 mx-4 ${errorMessage && errorMessage.includes('Kebele Document') ? 'border border-danger' : ''}`}

      accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
      value={f_kebeleDocument}
      onChange={handleChange}
      required
      />
       {errorMessage && errorMessage.includes('Kebele Document') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
  </span>
  <span className='form-sub-label-container' id="nic_number">
    <label className='form-label form-label-top form-label-auto'>Picture</label>
    <input type="file" className='py-2 mx-4 '
      name="f_picture"
      accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
      value={f_picture}
      onChange={handleChange}
      required
      />
       
    </span>
  </div>
</div>
</li>
     

<li id='cid_1' className='form-input-wide'datatype='control_head'>
            <div className='form-header-group header-large'>
              <div className='header-text httac htva'>
                <h1 id='header_1' className='mt-7 form-headerr text-xl font-semibold' data-component="header">Additional Information</h1>
                <hr className='mt-3'/>
              </div>
            </div>
          </li>
      
      <li className='form-line form-line-active'>
        <label className='form-label form-label-top form-label-auto'>Economic Status<b className='text-red-500 ml-1'>*</b></label>
        <div className='form-input-wide' data-layout="half">
          <div data-wrapper-react="true">
          <span className='form-sub-label-container  '>
          <input type="file"
                name="economicStatus"
                className={`py-2 mx-4 ${errorMessage && errorMessage.includes('Economic Status') ? 'border border-danger' : ''}`}

                accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                value={economicStatus}
                onChange={handleChange}
                required
                 />
                              {errorMessage && errorMessage.includes('Economic Status') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
            </span>
            <span className='form-sub-label-container' id="nic_number">
             <label className='form-label form-label-top form-label-auto'>Police Clearance<b className='text-red-500 ml-1'>*</b></label>
              <input type="file" 
                name="policeClearance"
                className={`py-2 mx-4  ${errorMessage && errorMessage.includes('Police Clearance') ? 'border border-danger' : ''}`}

                accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                value={policeClearance}
                onChange={handleChange}
                required 
                />
                           {errorMessage && errorMessage.includes('Police Clearance') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
            </span>
          </div>
        </div>
       </li>
       <li className='form-line form-line-active' >
        <label className='form-label form-label-top form-label-auto'>Yalageba Document<b className='text-red-500 ml-1'>*</b></label>
        <div className='form-input-wide' data-layout="half">
          <div data-wrapper-react="true">
          <span className='form-sub-label-container'>
              <input type="file" 
                name="marriageCertificate"
                className={`py-2 mx-4  ${errorMessage && errorMessage.includes('Yalageba Certificate') ? 'border border-danger' : ''}`}

                accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                value={marriageCertificate}
                onChange={handleChange}
                required
                 />
                  {errorMessage && errorMessage.includes('Yalageba Certificate') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
            </span>
          </div>
        </div>
       </li>
    
      <li className='form-line form-line-active'>
      <div className=" mb-8 ">
              <Link to="/Create_Parent"
                className="bttn px-6 py-2"
                onClick={handleSubmit}
              >
                Create Profile
              </Link>
            
            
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

export default Comp_single_mom;