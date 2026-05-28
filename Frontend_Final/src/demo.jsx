import React, { useState } from 'react';

const demo = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    contactNumber: '',
    emailAddress: '',
    streetAddress: '',
    city: '',
    stateProvince: '',
    postalCode: '',
    preferredDate: '',
    preferredTime: '',
    servicesInterestedIn: '',
    promotionalNotifications: false,
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Form Data:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-center text-xl font-bold mb-4">Appointment Request Form</h2>
      <div className="flex flex-wrap -mx-3 mb-6">
        <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
          <label className="block uppercase tracking-wide text-xs font-bold mb-2" htmlFor="fullName">
            Full Name
          </label>
          <input
            className="appearance-none block w-full bg-gray-200 text-gray-700 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white"
            id="fullName"
            type="text"
            placeholder="John Doe"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
          <label className="block uppercase tracking-wide text-xs font-bold mb-2" htmlFor="contactNumber">
            Contact Number
          </label>
          <input
            className="appearance-none block w-full bg-gray-200 text-gray-700 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white"
            id="contactNumber"
            type="tel"
            placeholder="123-456-7890"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <div className="flex flex-wrap -mx-3 mb-6">
  <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
    <label className="block uppercase tracking-wide text-xs font-bold mb-2" htmlFor="emailAddress">
      Email Address
    </label>
    <input
      className="appearance-none block w-full bg-gray-200 text-gray-700 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white"
      id="emailAddress"
      type="email"
      placeholder="johndoe@example.com"
      name="emailAddress"
      value={formData.emailAddress}
      onChange={handleChange}
      required
    />
  </div>
  <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
    <label className="block uppercase tracking-wide text-xs font-bold mb-2" htmlFor="streetAddress">
      Street Address
    </label>
    <input
      className="appearance-none block w-full bg-gray-200 text-gray-700 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white"
      id="streetAddress"
      type="text"
      placeholder="123 Main St"
      name="streetAddress"
      value={formData.streetAddress}
      onChange={handleChange}
      required
    />
  </div>
</div>

<div className="flex flex-wrap -mx-3 mb-6">
  <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
    <label className="block uppercase tracking-wide text-xs font-bold mb-2" htmlFor="city">
      City
    </label>
    <input
      className="appearance-none block w-full bg-gray-200 text-gray-700 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white"
      id="city"
      type="text"
      placeholder="Anytown"
      name="city"
      value={formData.city}
      onChange={handleChange}
      required
    />
  </div>
  <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
    <label className="block uppercase tracking-wide text-xs font-bold mb-2" htmlFor="stateProvince">
      State/Province
    </label>
    <input
      className="appearance-none block w-full bg-gray-200 text-gray-700 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white"
      id="stateProvince"
      type="text"
      placeholder="CA"
      name="stateProvince"
      value={formData.stateProvince}
      onChange={handleChange}
      required
    />
  </div>
</div>

<div className="flex flex-wrap -mx-3 mb-6">
  <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
    <label className="block uppercase tracking-wide text-xs font-bold mb-2" htmlFor="postalCode">
      Postal Code
    </label>
    <input
      className="appearance-none block w-full bg-gray-200 text-gray-700 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white"
      id="postalCode"
      type="text"
      placeholder="12345"
      name="postalCode"
      value={formData.postalCode}
      onChange={handleChange}
      required
    />
  </div>
  <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
    <label className="block uppercase tracking-wide text-xs font-bold mb-2" htmlFor="preferredDate">
      Preferred Date
    </label>
    <input
      className="appearance-none block w-full bg-gray-200 text-gray-700 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white"
      id="preferredDate"
      type="date"
      placeholder="Select Date"
      name="preferredDate"
      value={formData.preferredDate}
      onChange={handleChange}
      required
    />
  </div>
</div>

<div className="flex flex-wrap -mx-3 mb-6">
  <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
    <label className="block uppercase tracking-wide text-xs font-bold mb-2" htmlFor="preferredTime">
      Preferred Time
    </label>
    <input
      className="appearance-none block w-full bg-gray-200 text-gray-700 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white"
      id="preferredTime"
      type="time"
      placeholder="Select Time"
      name="preferredTime"
      value={formData.preferredTime}
      onChange={handleChange}
      required
    />
  </div>
  <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
    <label className="block uppercase tracking-wide text-xs font-bold mb-2" htmlFor="servicesInterestedIn">
      Services Interested In
    </label>
    <textarea
      className="appearance-none block w-full bg-gray-200 text-gray-700 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white"
      id="servicesInterestedIn"
      placeholder="Haircut, Massage, etc."
      name="servicesInterestedIn"
      value={formData.servicesInterestedIn}
      onChange={handleChange}
      required
    ></textarea>
  </div>
</div>

<div className="flex items-center mb-4">
  <input
    id="promotionalNotifications"
    type="checkbox"
    name="promotionalNotifications"
    value={formData.promotionalNotifications}
    onChange={handleChange}
    className="h-5 w-5 rounded border-gray-300 bg-gray-white focus:ring-primary-500 focus:ring-opacity-25"
  />
  <label htmlFor="promotionalNotifications" className="text-sm ml-3">
    Receive promotional notifications
  </label>
</div>

<button
  type="submit"
  className="bg-primary-500 hover:bg-primary-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
>
  Submit Appointment Request
</button>
</form>
  )
};
export default demo;