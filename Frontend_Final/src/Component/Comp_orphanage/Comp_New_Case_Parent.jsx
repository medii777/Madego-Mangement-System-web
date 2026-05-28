import React from 'react'
import Case_contextProvider from './Case/Case_contexts.jsx';
import Case_list_parent from './Case/Case_list_parent.jsx';
import './manager.css'
const rent = () => {
  return (
    <div className="ml-[10%]">
      <div className="table-responsive">
        <div className="table-wrapper">
          <Case_contextProvider>
            <Case_list_parent />
          </Case_contextProvider>
        </div>
      </div>
    </div>
  )
}

export default rent
