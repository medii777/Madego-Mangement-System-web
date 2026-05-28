import React, { useEffect, useState } from 'react';
import Navbar from '../Navbar';
import { useLocation, useNavigate } from 'react-router-dom';
// import { useMediaQuery } from 'react-responsive';
import "../../Component/navbar.css"
import axios from 'axios';
import AlertTitle from '@mui/material/AlertTitle';
import Alert from '@mui/material/Alert';
const Comp_create_parent = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const parentToBe = location.state?.parentToBe;
  const sourceParentToBeId = location.state?.parentToBeId || parentToBe?.parentToBeId || '';

  // Foster father's detail
  const [f_firstName, setFatherFirstName] = useState('');
  const [f_middleName, setFatherMiddleName] = useState('');
  const [f_lastName, setFatherLastName] = useState('');
  const [f_phoneNumber, setFatherPhoneNumber] = useState('');
  const [f_email, setFatherEmail] = useState('');
  const [f_nationality, setFatherNationality] = useState('');
  const [f_occupation, setFatherOccupation] = useState('');
  const [address, setAddress] = useState('');
  const [f_kebeleDocument, setFatherKebeleDocument] = useState('');
  const [f_medicalDocument, setFatherMedicalDocument] = useState('');
  const [f_birthCertificate, setFatherBirthCertificate] = useState('');
  const [f_picture, setFatherPicture] = useState('');

  // Foster mother's detail
  const [m_firstName, setMotherFirstName] = useState('');
  const [m_middleName, setMotherMiddleName] = useState('');
  const [m_lastName, setMotherLastName] = useState('');
  const [m_phoneNumber, setMotherPhoneNumber] = useState('');
  const [m_email, setMotherEmail] = useState('');
  const [m_nationality, setMotherNationality] = useState('');
  const [m_occupation, setMotherOccupation] = useState('');
  const [m_kebeleDocument, setMotherKebeleDocument] = useState('');
  const [m_medicalDocument, setMotherMedicalDocument] = useState('');
  const [m_birthCertificate, setMotherBirthCertificate] = useState('');
  const [m_picture, setMotherPicture] = useState('');

  // Additional Information
  const [economicStatus, setEconomicStatus] = useState('');
  const [policeClearance, setPoliceClearance] = useState('');
  const [marriageCertificate, setMarriageCertificate] = useState('');
  const [errorMessage, setErrorMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  useEffect(() => {
    if (!parentToBe) return;
    const details = parentToBe.details || {};
    const personalInfo = details.personalInfo || {};
    const familyInformation = details.familyInformation || {};

    const firstName = parentToBe.firstName || personalInfo.firstName || '';
    const lastName = parentToBe.lastName || personalInfo.lastName || '';
    const middleName = personalInfo.middleName || '';
    const phone = String(parentToBe.phone || personalInfo.phone || '').replace(/\D/g, '').slice(-9);

    setFatherFirstName(firstName);
    setFatherMiddleName(middleName);
    setFatherLastName(lastName);
    setFatherPhoneNumber(phone);
    setFatherEmail((parentToBe.email || personalInfo.email || '').toLowerCase());
    setFatherNationality(parentToBe.nationality || personalInfo.nationality || '');
    setFatherOccupation(parentToBe.occupation || personalInfo.occupation || '');
    setAddress(parentToBe.address || personalInfo.residence || '');

    setMotherFirstName(familyInformation.spouseFirstName || '');
    setMotherMiddleName(familyInformation.spouseMiddleName || '');
    setMotherLastName(familyInformation.spouseLastName || '');
    setMotherPhoneNumber(String(familyInformation.spousePhone || '').replace(/\D/g, '').slice(-9));
    setMotherEmail((familyInformation.spouseEmail || '').toLowerCase());
    setMotherNationality(familyInformation.spouseNationality || '');
    setMotherOccupation(familyInformation.spouseOccupation || '');
  }, [parentToBe]);


  const validateForm = () => {
    let isValid = true;
    setErrorMessage(null);

    if (!f_firstName) {
      setErrorMessage('Father First Name is required');
      isValid = false;
      return isValid;
    }
    if (!f_middleName) {
      setErrorMessage('Father Middle Name is required');
      isValid = false;
      return isValid;
    }

    if (!f_lastName) {
      setErrorMessage('Father Last Name is required');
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
      setErrorMessage('Father Nationality is required');
      isValid = false;
      return isValid;
    }


   
    if (!f_occupation) {
      setErrorMessage('Father Occupation is required');
      isValid = false;
      return isValid;
    }
   
   

   
    if (!address) {
      setErrorMessage('Address is required');
      isValid = false;
      return isValid;
    }
   
    if (!f_medicalDocument) {
      setErrorMessage('Father Medical Certificate is required');
      isValid = false;
      return isValid;
    }

    if (!f_birthCertificate) {
      setErrorMessage(' Father Birth Certificate is required');
      isValid = false;
      return isValid;
    }
    if (!f_kebeleDocument) {
      setErrorMessage('Father Kebele Document is required');
      isValid = false;
      return isValid;
    }



    if (!m_firstName) {
      setErrorMessage('Mother First Name is required');
      isValid = false;
      return isValid;
    }
    if (!m_middleName) {
      setErrorMessage('Mother Middle Name is required');
      isValid = false;
      return isValid;
    }
    if (!m_lastName) {
      setErrorMessage('Mother Last Name is required');
      isValid = false;
      return isValid;
    }

    if (!m_phoneNumber || m_phoneNumber.length !== 9) {
      setErrorMessage('Please enter a valid  Mobile Number');
      isValid = false;
      return isValid;

    }
   
    if (!m_email || !emailRegex.test(m_email)) {
      setErrorMessage('Please enter a valid Email Address');
      isValid = false;
      return isValid;

    }

    if (!m_nationality) {
      setErrorMessage('Mother Nationality is required');
      isValid = false;
      return isValid;
    }


    if (!m_occupation) {
      setErrorMessage('Mother Occupation is required');
      isValid = false;
      return isValid;
    }

    if (!m_kebeleDocument) {
      setErrorMessage(' Mother Kebele Doc is required');
      isValid = false;
      return isValid;
    }

    

    if (!m_birthCertificate) {
      setErrorMessage('Mother Birth Certificate is required');
      isValid = false;
      return isValid;
    }

    if (!m_medicalDocument) {
      setErrorMessage(' Mother Medical Certificate is required');
      isValid = false;
      return isValid;
    }

    if (!economicStatus) {
      setErrorMessage('Please specify Parents Economic Status');
      isValid = false;
      return isValid;
    }

    if (!policeClearance) {
      setErrorMessage('Please upload Police Clearance Document');
      isValid = false;
      return isValid;
    }

    if (!marriageCertificate) {
      setErrorMessage(' Marriage Certificate is required');
      isValid = false;
      return isValid;
    }
    return isValid;
  };
  const handleChange = (event) => {
    const { name, value } = event.target;
    switch (name) {
      case 'f_firstName':
        setFatherFirstName(value);
        break;
      case 'f_middleName':
        setFatherMiddleName(value);
        break;
      case 'f_lastName':
        setFatherLastName(value);
        break;
      case 'f_phoneNumber':
        setFatherPhoneNumber(value.replace(/\D/g, ''));
        break;
      case 'f_email':
        setFatherEmail(value.toLowerCase());
        break;
      case 'f_nationality':
        setFatherNationality(value);
        break;
      case 'f_occupation':
        setFatherOccupation(value);
        break;
      case 'address':
        setAddress(value);
        break;
      case 'f_kebeleDocument':
        setFatherKebeleDocument(value);
        break;
      case 'f_medicalDocument':
        setFatherMedicalDocument(value);
        break;
      case 'f_birthCertificate':
        setFatherBirthCertificate(value);
        break;
      case 'f_picture':
        setFatherPicture(value);
        break;
      case 'm_firstName':
        setMotherFirstName(value);
        break;
      case 'm_middleName':
        setMotherMiddleName(value);
        break;
      case 'm_lastName':
        setMotherLastName(value);
        break;
      case 'm_phoneNumber':
        setMotherPhoneNumber(value.replace(/\D/g, ''));
        break;
        case 'm_email':
          setMotherEmail(value.toLowerCase());
          break;
      case 'm_nationality':
        setMotherNationality(value);
        break;
      case 'm_occupation':
        setMotherOccupation(value);
        break;
      case 'm_kebeleDocument':
        setMotherKebeleDocument(value);
        break;
      case 'm_medicalDocument':
        setMotherMedicalDocument(value);
        break;
      case 'm_birthCertificate':
        setMotherBirthCertificate(value);
        break;
      case 'm_picture':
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
  const clearForm = () => {
    setFatherFirstName('');
    setFatherMiddleName('');
    setFatherLastName('');
    setFatherPhoneNumber('');
    setFatherEmail('');
    setFatherNationality('');
    setFatherOccupation('');
    setAddress('');
    setFatherKebeleDocument('');
    setFatherMedicalDocument('');
    setFatherBirthCertificate('');
    setFatherPicture('');
    setMotherFirstName('');
    setMotherMiddleName('');
    setMotherLastName('');
    setMotherPhoneNumber('');
    setMotherEmail('');
    setMotherNationality('');
    setMotherOccupation('');
    setMotherKebeleDocument('');
    setMotherMedicalDocument('');
    setMotherBirthCertificate('');
    setMotherPicture('');
    setEconomicStatus('');
    setPoliceClearance('');
    setMarriageCertificate('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;
    setIsSubmitting(true);
    setErrorMessage(null);

    const userData = {
      sourceParentToBeId: sourceParentToBeId || undefined,
      sourceApplicationId: parentToBe?.applicationId || undefined,
      f_firstName,
      f_middleName,
      f_lastName,
      f_phoneNumber,
      f_email,
      f_nationality,
      f_occupation,
      address,
      f_kebeleDocument,
      f_medicalDocument,
      f_birthCertificate,
      f_picture,

      m_firstName,
      m_middleName,
      m_lastName,
      m_phoneNumber,
      m_email,
      m_nationality,
      m_occupation,
      m_kebeleDocument,
      m_medicalDocument,
      m_birthCertificate,
      m_picture,

      economicStatus,
      policeClearance,
      marriageCertificate,
    };
    try {
      let result;
      if (sourceParentToBeId) {
        result = await axios.post(`/marefiya/api/sync/parent-to-be/${sourceParentToBeId}/create-parent`, userData);
      } else {
        result = await axios.post('/marefiya/api/orphanageManager/Create_Parent', userData);
      }

      if (result.data.status === 'success' || result.data.success === true) {
        try {
          const refreshResponse = await fetch('/marefiya/api/orphanageManager/getAdoptiveParent', {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
          });
          const refreshData = await refreshResponse.json();
          localStorage.setItem('adoptiveParentData', JSON.stringify(refreshData?.data?.adoptiveParent || []));
        } catch (refreshError) {
          console.error('Failed to refresh adoptive parent cache:', refreshError);
        }

        setErrorMessage('Parent registration successful!');
        clearForm();
        if (sourceParentToBeId) {
          navigate('/ParentToBe');
        }
      } else {
        setErrorMessage('Failed to create parent profile: ' + (result.data.message || 'Unknown error'));
      }
    } catch (err) {
      setErrorMessage('Failed to create parent profile: ' + (err.response?.data?.message || err.message || 'Network error'));
    } finally {
      setIsSubmitting(false);
    }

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
            <a href="/Single_mom" className='link-1 ml-[80%] text-xl no-underline'>Single Mom</a>

            <div role='main' className='form-all'>
              <ul className='form-section page-section'>
                <li id='cid_1' className='form-input-wide' datatype='control_head'>
                  <div className='form-header-group header-large'>
                    <div className='header-text httac htvam'>
                      <h1 id='header_1' className='form-header' data-component="header">Married Parent Detail Form</h1>
                      <div id='subHeader_1' className='form-subHeader'>Fill all the necessary Information.</div>
                      <hr className='mt-7' />
                    </div>
                  </div>
                </li>
                <h1 className='foster ml-[35%] mt-6  text-xl font-semibold ' >Foster Father Information</h1>
                {/* <hr className='mt-3'/> */}
                
                <li className='form-line form-line-active'>
                  <label className='form-label form-label-top form-abel-auto'>Full Name<b className='text-red-500 ml-1'>*</b></label>
                  <div className='form-input-wide'>
                    <div data-wrapper-react="true">
                      <span className='form-sub-label-container'>
                        <input type="text" 
                         className={`form-textbox ${errorMessage && errorMessage.includes('Father First Name') ? 'border border-danger' : ''}`}

                         data-defaultvalue autoComplete='section-input_3 given-name'
                          size="18"
                          id="f_name"
                          name="f_firstName"
                          value={f_firstName}
                          placeholder='First Name'
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Father First Name') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                      <span className='form-sub-label-container'>
                        <input type="text" data-defaultvalue autoComplete='section-input_3 given-name'
                          size="18"
                          className={`form-textbox ${errorMessage && errorMessage.includes('Father Middle Name') ? 'border border-danger' : ''}`}

                          id="f_name"
                          name="f_middleName"
                          value={f_middleName}
                          placeholder='Middle Name'
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Father Middle Name') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                      <span className='form-sub-label-container'>
                        <input type="text"  data-defaultvalue autoComplete='section-input_3 family-name'
                          size="18"
                          className={`form-textbox ${errorMessage && errorMessage.includes('Father Last Name') ? 'border border-danger' : ''}`}

                          id="l_name"
                          name="f_lastName"
                          value={f_lastName}
                          placeholder='Last Name'
                          onChange={handleChange}
                          required />
                            {errorMessage && errorMessage.includes('Father Last Name') && ( // Only show error message for "First Name" validation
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
                          type="f_email"
                          size="28"
                          className={`form-textbox ${errorMessage && errorMessage.includes('Email') ? 'border border-danger' : ''}`}
                          name="f_email"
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
                          className={`form-textbox ${errorMessage && errorMessage.includes('Father Nationality') ? 'border border-danger' : ''}`}
                          value={f_nationality}
                          onChange={handleChange}
                          required />
                            {errorMessage && errorMessage.includes('Father Nationality') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>

                      <span className='form-sub-label-container' id="nic_number">
                        <label className='form-label form-label-top form-label-auto'>Occupation<b className='text-red-500 ml-1'>*</b></label>
                        <input
                          type="text"
                          size="30"
                          className={`form-textbox ${errorMessage && errorMessage.includes('Father Occupation') ? 'border border-danger' : ''}`}
                          name="f_occupation"
                          value={f_occupation}
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Father Occupation') && ( // Only show error message for "First Name" validation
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
                        className={`py-2 mx-4  ${errorMessage && errorMessage.includes('Father Medical Certificate') ? 'border border-danger' : ''}`}

                          name="f_medicalDocument"
                          accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                          value={f_medicalDocument}
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Father Medical Certificate ') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                      <span className='form-sub-label-container' id="nic_number">
                        <label className='form-label form-label-top form-label-auto'>Birth Certificate<b className='text-red-500 ml-1'>*</b></label>
                        <input type="file" 
                          name="f_birthCertificate"
                          className={`py-2 mx-4   ${errorMessage && errorMessage.includes('Father Birth Certificate') ? 'border border-danger' : ''}`}
                          accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                          value={f_birthCertificate}
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Father Birth Certificate') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                    </div>
                  </div>
                </li>

                <li className='form-line form-line-active'>
                  <label className='form-label form-label-top form-abel-auto'>Picture</label>
                  <div className='form-input-wide' data-layout="half">
                    <div data-wrapper-react="true">
                      <span className='form-sub-label-container'>
                        <input type="file"
                         className=' py-2 mx-4'
                          name="f_picture"
                          accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                          value={f_picture}
                          onChange={handleChange}
                        
                        />
                      </span>
                      <span className='form-sub-label-container'id="nic_number">
                        <label className='form-label form-label-top form-label-auto'>Kebele Document<b className='text-red-500 ml-1'>*</b></label>

                        <input type="file" 
                          name="f_kebeleDocument"
                          accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                          className={`py-2 mx-4  ${errorMessage && errorMessage.includes('Father Kebele Document') ? 'border border-danger' : ''}`}

                          value={f_kebeleDocument}
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Father Kebele Document') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                    </div>
                  </div>
                </li>

                <li id='cid_1' className='form-input-wide' datatype='control_head'>
                  <div className='form-header-group header-large'>
                    <div className='header-text httac htva'>
                      <h1 id='header_1' className='mt-10 form-headerr text-xl font-semibold' data-component="header">Foster Mother Information</h1>
                      <hr className='mt-3' />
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
                          className={`form-textbox ${errorMessage && errorMessage.includes('Mother First Name') ? 'border border-danger' : ''}`}
                          id="f_name"
                          name="m_firstName"
                          placeholder='First Name'
                          value={m_firstName}
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Mother First Name') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                      <span className='form-sub-label-container'>
                        <input type="text"  data-defaultvalue autoComplete='section-input_3 given-name'
                          size="18"
                          className={`form-textbox ${errorMessage && errorMessage.includes('Mother Middle Name') ? 'border border-danger' : ''}`}
                          id="f_name"
                          name="m_middleName"
                          placeholder='Middle Name'
                          value={m_middleName}
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Mother Middle Name') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                      <span className='form-sub-label-container'>
                        <input type="text" 
                         className={`form-textbox ${errorMessage && errorMessage.includes('Mother Last Name') ? 'border border-danger' : ''}`}
                          data-defaultvalue autoComplete='section-input_3 family-name'
                          size="18"
                          id="l_name"
                          placeholder='Last Name'
                          name="m_lastName"
                          value={m_lastName}
                          onChange={handleChange}
                          required />
                            {errorMessage && errorMessage.includes('Mother Last Name') && ( // Only show error message for "First Name" validation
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
                          className={`form-textbox-tel ${errorMessage && errorMessage.includes('Mobile Number') ? 'border border-danger' : ''}`}
                          size="35"
                          name="m_phoneNumber"
                          minLength="1"
                          maxLength="9"

                          value={m_phoneNumber}
                          onChange={handleChange}
                          required
                        />
              
                </span>
                        {errorMessage && errorMessage.includes('Mobile Number') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                    

                      <span className='form-sub-label-container' id="nic_number">
                        <label className='form-label form-label-top form-label-auto'>Email Address<b className='text-red-500 ml-1'>*</b></label>
                        <input
                          type="email"
                          size="28"
                          
                         className={`form-textbox ${errorMessage && errorMessage.includes('Email Address') ? 'border border-danger' : ''}`}

                          name="m_email"
                          value={m_email}
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Email Address') && ( // Only show error message for "First Name" validation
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
                          className={`form-textbox ${errorMessage && errorMessage.includes('Mother Nationality') ? 'border border-danger' : ''}`}
                          size="32"
                          name="m_nationality"
                          value={m_nationality}
                          onChange={handleChange}
                          required />
                            {errorMessage && errorMessage.includes('Mother Nationality') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                      <span className='form-sub-label-container' id="nic_number">
                        <label className='form-label form-label-top form-label-auto'>Occupation<b className='text-red-500 ml-1'>*</b></label>
                        <input
                          type="text"
                          size="30"
                          className={`form-textbox ${errorMessage && errorMessage.includes('Mother Occupation') ? 'border border-danger' : ''}`}
                          name="m_occupation"
                          value={m_occupation}
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Mother Occupation') && ( // Only show error message for "First Name" validation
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
                       className={`py-2 mx-4  ${errorMessage && errorMessage.includes('Mother Kebele Doc') ? 'border border-danger' : ''}`}

                          name="m_kebeleDocument"
                          accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                          value={m_kebeleDocument}
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Mother Kebele Doc') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                      <span className='form-sub-label-container' id="nic_number">
                        <label className='form-label form-label-top form-label-auto'>Birth Certificate<b className='text-red-500 ml-1'>*</b></label>
                        <input type="file"                
                         className={`py-2 mx-4  ${errorMessage && errorMessage.includes('Mother Birth Certificate') ? 'border border-danger' : ''}`}

                          name="m_birthCertificate"
                          accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                          value={m_birthCertificate}
                          onChange={handleChange}
                          required
                        />
                        {errorMessage && errorMessage.includes('Mother Birth Certificate') && ( // Only show error message for "First Name" validation
                                      <span className="text-danger text-sm pl-10">{errorMessage}</span>
                    )}                      </span>
                    </div>
                  </div>
                </li>

                <li className='form-line form-line-active'>
                  <label className='form-label form-label-top form-abel-auto'>Picture</label>
                  <div className='form-input-wide' data-layout="half">
                    <div data-wrapper-react="true">
                      <span className='form-sub-label-container'>
                        <input type="file" className='py-2 mx-6 '
                          name="m_picture"
                          accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                          value={m_picture}
                          onChange={handleChange}
                          
                        />
                      </span>
                      <span className='form-sub-label-container' id="nic_number">
                        <label className='form-label form-label-top form-label-auto'>Medical Document<b className='text-red-500 ml-1'>*</b></label>
                        <input type="file" 
                       className={`py-2 mx-4  ${errorMessage && errorMessage.includes('Mother Medical Certificate') ? 'border border-danger' : ''}`}

                          name="m_medicalDocument"
                          accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                          value={m_medicalDocument}
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Mother Medical Certificate') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                    </div>
                  </div>
                </li>


                <li id='cid_1' className='form-input-wide' datatype='control_head'>
                  <div className='form-header-group header-large'>
                    <div className='header-text httac htva'>
                      <h1 id='header_1' className='mt-7 form-headerr text-xl font-semibold' data-component="header">Additional Information</h1>
                      <hr className='mt-3' />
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
                          className={`py-2 mx-4  ${errorMessage && errorMessage.includes('Economic Status') ? 'border border-danger' : ''}`}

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
                                               className={`py-2 mx-4  ${errorMessage && errorMessage.includes('Police Clearance') ? 'border border-danger' : ''}`}

                          name="policeClearance"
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
                <li className='form-line form-line-active'>
                  <label className='form-label form-label-top form-label-auto'>Marriage Certificate<b className='text-red-500 ml-1'>*</b></label>
                  <div className='form-input-wide' data-layout="half">
                    <div data-wrapper-react="true">
                      <span className='form-sub-label-container'>
                        <input type="file"
                        className={`py-2 mx-6  ${errorMessage && errorMessage.includes('Marriage Certificate') ? 'border border-danger' : ''}`}

                          name="marriageCertificate"
                          accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                          value={marriageCertificate}
                          onChange={handleChange}
                          required
                        />
                          {errorMessage && errorMessage.includes('Marriage Certificate') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                      </span>
                    </div>
                  </div>
                </li>
             
              <li className='form-line form-line-active'>
              <div className=" mb-8 ">
              <button
                  type="submit"
                  className="bttn px-6 py-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Creating Profile...' : 'Create Profile'}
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

export default Comp_create_parent;