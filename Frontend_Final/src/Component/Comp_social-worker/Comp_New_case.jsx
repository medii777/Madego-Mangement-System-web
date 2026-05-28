import React from 'react'
import Case_list from './Case/Case_list.jsx';
import Case_contextProvider from './Case/Case_context.jsx';

import './social.css'
const Comp_New_case = () => {
  return (
    <div className="ml-[10%]">
      <div className="table-responsive">
        <div className="table-wrapper">
          <Case_contextProvider>
            <Case_list />
          </Case_contextProvider>
        </div>
      </div>
    </div>
  )
}

export default Comp_New_case
