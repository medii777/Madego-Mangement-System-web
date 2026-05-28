
import React, { useState } from 'react';
import Navbar from '../Navbar';
import { useMediaQuery } from 'react-responsive';
import { Link } from "react-router-dom";
import axios from 'axios'
import AlertTitle from '@mui/material/AlertTitle';
import Alert from '@mui/material/Alert';
const Comp_create_child_pp = () => {
  // const isSmallDevice = useMediaQuery({ query: '(max-width: 768px)' });

  // Personal Information of the child
  const [firstName, setFirstName] = useState('');0
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [childDoB, setChildDoB] = useState('');
  const [gender, setGender] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [nationality, setNationality] = useState('');
  const [language, setLanguage] = useState('');

  // Family background of the child
  const [fatherName, setFatherName] = useState('');
  const [fatherDocument, setFatherDocument] = useState('');
  const [motherName, setMotherName] = useState('');
  const [motherDocument, setMotherDocument] = useState('');

  // Additional Information
  const [medicalStatus, setMedicalStatus] = useState('');
  const [medicalDocument, setMedicalDocument] = useState('');
  const [placement, setPlacement] = useState('');
  const [cpaDocument, setCpaDocument] = useState('');
  
  // const [childPicture, setChildPicture] = useState('');
  const [remark, setRemark] = useState('');
  const [errorMessage, setErrorMessage] = useState(null);

  const validateForm = () => {
    let isValid = true;
    setErrorMessage(null); //

    if (!firstName) {
      setErrorMessage('First Name is required');
      isValid = false;
      return isValid;
    }

    if (!middleName) {
      setErrorMessage('Middle Name is required');
      isValid = false;
      return isValid;
    }
 
    if (!lastName) {
      setErrorMessage('Last Name is required');
      isValid = false;
      return isValid;
    }

    if (!childDoB) {
      setErrorMessage('Date of Birth is required');
      isValid = false;
      return isValid;
    }
 
    if (!gender) {
      setErrorMessage('Gender is required');
      isValid = false;
      return isValid;
    }

    if (!country) {
      setErrorMessage('Country is required');
      isValid = false;
      return isValid;
    }

    if (!city) {
      setErrorMessage('City is required');
      isValid = false;
      return isValid;
    }

    if (!nationality) {
      setErrorMessage('Nationality is required');
      isValid = false;
      return isValid;
    }

    // if (!language) {
    //   setErrorMessage('Language is required');
    //   isValid = false;
    //   return isValid;
    // }

   

    if (!medicalStatus) {
      setErrorMessage('Medical Status is required');
      isValid = false;
      return isValid;
    }
    if (!medicalDocument) {
      setErrorMessage('Medical Document is required');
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
      case 'childDoB':
        setChildDoB(value);
        break;
      case 'gender':
        setGender(value);
        break;
      case 'city':
        setCity(value);
        break;
      case 'country':
        setCountry(value);
        break;
      case 'nationality':
        setNationality(value);
        break;
      case 'language':
        setLanguage(value);
        break;
      case 'fatherName':
        setFatherName(value);
        break;
      case 'fatherDocument':
        setFatherDocument(value);
        break;
      case 'motherName':
        setMotherName(value);
        break;
      case 'motherDocument':
        setMotherDocument(value);
        break;
      case 'medicalStatus':
        setMedicalStatus(value);
        break;
      case 'medicalDocument':
        setMedicalDocument(value);
        break;
      case 'placement':
        setPlacement(value);
        break;
      case 'cpaDocument':
      setCpaDocument(value);
      break;
      case 'remark':
        setRemark(value);
        break;
     
      default:
        break;
    }
  };
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) return;
 

    // Handle form submission logic here (e.g., send data to backend)
    console.log('Submitted data:', {
      firstName,
      middleName,
      lastName,
      childDoB,
      gender,
      city,
      country,
      nationality,
      language,
      fatherName,
      fatherDocument,
      motherName,
      motherDocument,
      medicalStatus,
      medicalDocument,
      placement,
      cpaDocument,
      remark,
      // childPicture,
    });

    const userData = {
      firstName,
      middleName,
      lastName,
      childDoB,
      gender,
      city,
      country,
      nationality,
      language,
      fatherName,
      fatherDocument,
      motherName,
      motherDocument,
      medicalStatus,
      medicalDocument,
      placement,
      cpaDocument,
      remark,
    };

    axios.post('/marefiya/api/orphanageManager/Create_Child_Profile', userData)
    .then(result => {
      if (result.data.status === 'success' || result.data.success) {
        console.log('Child profile created successfully:', result.data);
        setErrorMessage('Child profile created successfully');
        
        // Create real case log entry for child creation
        const childFullName = `${firstName} ${middleName} ${lastName}`.trim();
        const caseLogData = {
          caseLogId: `CCL${Date.now()}`,
          caseId: result.data.data?.childProfile?.childId || `CHILD_${Date.now()}`,
          childName: childFullName,
          description: `Child profile created for ${childFullName}`,
          date: new Date().toISOString().split('T')[0],
          status: 'completed',
          type: 'child'
        };
        
        // Save case log to localStorage (in production, this would be an API call)
        const existingChildLogs = JSON.parse(localStorage.getItem('childLogData') || '[]');
        existingChildLogs.push(caseLogData);
        localStorage.setItem('childLogData', JSON.stringify(existingChildLogs));
        
        console.log('Child case log created:', caseLogData);
        
        // Clear form
        setFirstName('');
        setMiddleName('');
        setLastName('');
        setChildDoB('');
        setGender('');
        setCity('');
        setCountry('');
        setNationality('');
        setLanguage('');
        setFatherName('');
        setFatherDocument('');
        setMotherName('');
        setMotherDocument('');
        setMedicalStatus('');
        setMedicalDocument('');
        setPlacement('');
        setCpaDocument('');
        setRemark('');
      } else {
        console.log('Child creation failed:', result.data);
        setErrorMessage('Failed to create child profile: ' + (result.data.message || 'Unknown error'));
      }
    })
    .catch(err => {
      console.log('Axios error:', err);
      setErrorMessage('Failed to create child profile: ' + (err.response?.data?.message || err.message || 'Network error'));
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
      <div role='main' className='form-all'>
        <ul className='form-section page-section'>
          <li id='cid_1' className='form-input-wide'datatype='control_head'>
            <div className='form-header-group header-large'>
              <div className='header-text httac htvam'>
                <h1 id='header_1' className='form-header' data-component="header">Child Detail Form</h1>
                <div id='subHeader_1' className='form-subHeader'>Fill all the necessary Information.</div>
                <hr className='mt-7'/>
              </div>
            </div>
          </li>
        <li className='form-line form-line-active'>
        <label className='form-label form-label-top form-abel-auto'>Full Name <b className='text-red-500 ml-1 '>*</b></label>
        <div className='form-input-wide'>
          <div data-wrapper-react="true">
            <span className='form-sub-label-container'>
              <input type="text"  data-defaultvalue autoComplete='section-input_3 given-name'
              size="18"
              id="f_name"
              placeholder='First Name'
              className={`form-textbox ${errorMessage && errorMessage.includes('First Name') ? 'border border-danger' : ''}`}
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
              <input type="text"  data-defaultvalue autoComplete='section-input_3 family-name'
              size="18"
              id="m_name"
              name="middleName"
              placeholder='Middle Name'
              className={`form-textbox ${errorMessage && errorMessage.includes('Middle Name') ? 'border border-danger' : ''}`}

              value={middleName}
              onChange={handleChange}
              required/>

                {errorMessage && errorMessage.includes('Middle Name') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}            </span>
            <span className='form-sub-label-container'>
              <input type="text"  data-defaultvalue autoComplete='section-input_3 family-name'
              size="18"
              id="l_name"
              name="lastName"
              placeholder='Last Name'
              value={lastName}
              className={`form-textbox ${errorMessage && errorMessage.includes('Last Name') ? 'border border-danger' : ''}`}
              onChange={handleChange}
              required/>
                {errorMessage && errorMessage.includes('Last Name') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}            </span>
          </div>
        </div>
        </li>

      <li className='form-line form-line-active'>
      <label className='form-label'>Date of Birth <b className='text-red-500 ml-1 '>*</b></label>
      <div className='form-input-wide' data-layout="full">
        <div data-wrapper-react="true">
          <span className='form-sub-label-container '>
            <input type="date"
            name= 'childDoB'
            value={childDoB}
            onChange={handleChange}
            className={`form-textbox ${errorMessage && errorMessage.includes('Date of Birth') ? 'border border-danger' : ''}`}
            required />
              {errorMessage && errorMessage.includes('Date of Birth') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}          </span>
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

                              <label htmlFor="male" className="text-sm font-medium">Male</label>
                              <input
                                type="radio"
                                name="gender"
                                value='Female'
                                className='ml-[45%] mr-2 focus:ring-purple-500 focus:ring-offset-purple-500'
                                onChange={handleChange}
                                required
                              />
                              <label htmlFor="female" className="text-sm font-medium">Female</label>
                            </div>
                            {errorMessage && errorMessage.includes('Gender') && ( // Only show error message for "First Name" validation
                <span className="text-danger text-sm pl-10">{errorMessage}</span>
              )}
                          </span>
                        </div>
                      </div>
      </li>

      <li className='form-line form-line-active'>
        <label className='form-label form-label-top form-abel-auto '>Address<b className='text-red-500 ml-1 '>*</b> </label>
<div className='form-input-wide' data-layout="half">
  <div data-wrapper-react="true">
  <textarea
                      className={`ml-8 pl-[20%] ${errorMessage && errorMessage.includes('City') ? 'border border-danger' : ''}`}

                      name="city"
                      rows="2"
                      value={city}
                      onChange={handleChange}
                      required
                    />
                 {errorMessage && errorMessage.includes('City') && ( // Only show error message for "First Name" validation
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
        <label className='form-label form-label-top form-abel-auto'>Nationality<b className='text-red-500 ml-1 '>*</b></label>
<div className='form-input-wide' data-layout="half">
  <div data-wrapper-react="true">
    <span className='form-sub-label-container'>
      <input type="text" 
      size="30" 
      id="nationality"
      name="nationality"
      className={`form-textbox ml-8 pl-[20%] ${errorMessage && errorMessage.includes('Nationality') ? 'border border-danger' : ''}`}

      value={nationality}
      onChange={handleChange}
      required />
 {errorMessage && errorMessage.includes('Nationality') && ( // Only show error message for "First Name" validation
                <p className="text-danger  text-sm pl-10">{errorMessage}</p>
              )}    </span>

    <span className='form-sub-label-container' id="nic_number">
    <label className='form-label form-label-top form-label-auto'>Preferred language</label>
      <input type="text"   
      size="30"
      className='form-textbox' 
      id="language"
      name="language"
      value={language}
      onChange={handleChange}
      />
              </span>
  </div>
</div>
</li>

      <li id='cid_1' className='form-input-wide'datatype='control_head'>
            <div className='form-header-group header-large'>
              <div className='header-text httac htva'>
                <h1 id='header_1' className='mt-6 form-headerr text-xl font-semibold' data-component="header">Family Background</h1>
                <hr className='mt-3'/>
              </div>
            </div>
          </li>
      
      <li className='form-line form-line-active'>
        <label className='form-label form-label-top form-label-auto'>Father Information</label>
        <div className='form-input-wide' data-layout="half">
          <div data-wrapper-react="true">
          <span className='form-sub-label-container  '>
          <input type="text"   
            size="30" 
            className='form-textbox' 
            id="father_name"
            placeholder='Full Name'
            name="fatherName"
            value={fatherName}
            onChange={handleChange}
             />
            </span>
            
            <span className='form-sub-label-container'>
              <input type="file" className='py-2 mx-6 '
                id="father_document"
                name="fatherDocument"
                accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                value={fatherDocument}
                onChange={handleChange}
                 />
              <label className='form-sub-label items-center justify-center'>Upload Father's Document.</label>
            </span>
          </div>
        </div>
       </li>
       <li className='form-line form-line-active'>
        <label className='form-label form-label-top form-label-auto'>Mother's Information</label>
        <div className='form-input-wide' data-layout="half">
          <div data-wrapper-react="true">
          <span className='form-sub-label-container  '>
          <input type="text"   
            size="30" 
            id="mother_name"
            name="motherName"
            placeholder='Full Name'
            className='form-textbox' 
            value={motherName}
            onChange={handleChange}
             />
            </span>
            <span className='form-sub-label-container'>
              <input type="file" className='py-2 mx-6 '
                id="mother_document"
                name="motherDocument"
                accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                value={motherDocument}
                onChange={handleChange}
                 />
              <label className='form-sub-label items-center justify-center'>Upload Mother's Document.</label>
            </span>
          </div>
        </div>
       </li>

       <li id='cid_1' className='form-input-wide'datatype='control_head'>
            <div className='form-header-group header-large'>
              <div className='header-text httac htva'>
                <h1 id='header_1' className='mt-6 form-headerr text-xl font-semibold' data-component="header">Additional Information</h1>
                <hr className='mt-7'/>
              </div>
            </div>
          </li>
      
      <li className='form-line form-line-active'>
        <label className='form-label form-label-top form-label-auto'>Medical Status<b className='text-red-500 ml-1 '>*</b></label>
        <div className='form-input-wide' data-layout="half">
          <div data-wrapper-react="true">
          <span className='form-sub-label-container  '>
          <input type="text"   
            size="30" 
            id="medical_status"
            className={`form-textbox ${errorMessage && errorMessage.includes('Medical Status') ? 'border border-danger' : ''}`}

            name="medicalStatus"
            value={medicalStatus}
            onChange={handleChange}
            required />
             {errorMessage && errorMessage.includes('Medical Status') && ( // Only show error message for "First Name" validation
                <p className="text-danger  text-sm pl-10">{errorMessage}</p>
              )}

            <label className='form-sub-label'>The current health condition of the child </label>
            </span>
            <span className='form-sub-label-container'>
              <input type="file"
                id="medical_document"
                name="medicalDocument"
                className={`py-2 mx-6  ${errorMessage && errorMessage.includes('Medical Document') ? 'border border-danger' : ''}`}

                accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                value={medicalDocument}
                onChange={handleChange}
                required />
                  {errorMessage && errorMessage.includes('Medical Document') && ( // Only show error message for "First Name" validation
                <p className="text-danger  text-sm pl-10">{errorMessage}</p>
              )}

              <label className='form-sub-label items-center justify-center'>Upload any medical record of the child.<b className='text-red-500 ml-1 '>*</b></label>
            </span>
          </div>
        </div>
       </li>
       <li className='form-line form-line-active'>
        <label className='form-label form-label-top form-label-auto'>Reason of Placement</label>
        <div className='form-input-wide' data-layout="half">
          <div data-wrapper-react="true">
          <span className='form-sub-label-container  '>
          <input type="text"   
            size="30" 
            id="placement"
            name="placement"
            value={placement}
            className='form-textbox'

            onChange={handleChange}
            required 
            />
         
 

            <label className='form-sub-label'></label>
            </span>
            <span className='form-sub-label-container'>
              <input type="file" className='py-2 mx-6 '
                id="cpa_document"
                name="cpaDocument"
                accept="image/jpeg, image/png, image/gif, application/pdf, .doc, .docx"
                value={cpaDocument}
                onChange={handleChange}
                 />
                             <label className='form-sub-label'>Upload CPA certificate</label>

            </span>

          </div>
        </div>
       </li>

       <li className='form-line form-line-active'>
        <label className='form-label form-label-top form-label-auto'>Remark</label>
        <div className='form-input-wide' data-layout="half">
          <div data-wrapper-react="true">
          <span className='form-sub-label-container  '>
          <input type="text"   
            size="30" 
            id="remark"
            className='form-textbox'
            name="remark"
            value={remark}
            onChange={handleChange}
             
            />
            </span>
            
          </div>
        </div>
       </li>
     
      <li className='form-line form-line-active'>
        <div className="ml-[9%] mb-14 ">
              <button
                type="submit"
                className="bttn px-6 py-2"
              >
                Create Profile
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

export default Comp_create_child_pp;