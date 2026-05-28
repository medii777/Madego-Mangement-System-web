import React from 'react'
import Client_list from './Adoptive_Parent_Case/Client_list';
import Client_contextProvider from './Adoptive_Parent_Case/Client_context';

import './social.css'
const Comp_Adoptive_Parent_Case = () => {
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

export default Comp_Adoptive_Parent_Case
