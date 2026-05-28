import React from 'react'
import Case_list_child from './Case/Case_list_child';
import './manager.css'
const Comp_New_Case_Child = () => {
  return (
    <div className="ml-[10%]">
      <div className="table-responsive">
        <div className="table-wrapper">
            <Case_list_child />
        </div>
      </div>
    </div>
  )
}

export default Comp_New_Case_Child
