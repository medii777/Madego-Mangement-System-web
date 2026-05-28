import React from 'react'
import Client_list from './Appointment/Client_list';
import Client_contextProvider from './Appointment/Client_context';

import './social.css'
const Comp_Appointment = () => {
  return (
    <div className="container-xl">
      <div className="table-responsive">
        <div className="table-wrapper">
          <Client_contextProvider>
            <Client_list />
          </Client_contextProvider>
        </div>
      </div>
    </div>
  )
}

export default Comp_Appointment
