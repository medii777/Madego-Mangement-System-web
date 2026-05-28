import React from 'react'
import Comp_New_Case_Child from '../../Component/Comp_orphanage/Comp_New_Case_Child.jsx';
import SocialNavbar from '../../Component/SocialNavbar'
import SocialSidebar from '../../Component/SocialSidebar'
import Footer from '../../Component/footer'
const View_case_log_child = () => {
  return (
    <div>
        <div className=''>
        <SocialNavbar/>
        <SocialSidebar/>
      <Comp_New_Case_Child/>
      <Footer/>
    </div>
    </div>
  )
}

export default View_case_log_child
