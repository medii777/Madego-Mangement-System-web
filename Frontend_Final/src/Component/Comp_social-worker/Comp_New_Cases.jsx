import React from 'react'
import Case_lists from './Case/Case_lists.jsx';
import Case_contextProvider from './Case/Case_context.jsx';

import './social.css'
const Comp_New_cases = () => {
  return (
    <div className="ml-[10%]">
      <div className="table-responsive">
        <div className="table-wrapper">
          <Case_contextProvider>
            <Case_lists />
          </Case_contextProvider>
        </div>
      </div>
    </div>
  )
}

export default Comp_New_cases
