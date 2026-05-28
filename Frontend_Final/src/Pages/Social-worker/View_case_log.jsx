import React from 'react'
import Comp_New_case from '../../Component/Comp_social-worker/Comp_New_case';
import SocialNavbar from '../../Component/SocialNavbar'
import SocialSidebar from '../../Component/SocialSidebar'
import Footer from '../../Component/footer'
const View_case_log = () => {
  return (
    <div>
        <div className=''>
        <SocialNavbar/>
        <SocialSidebar/>
      <Comp_New_case/>
      <Footer/>
    </div>
    </div>
  )
}

export default View_case_log
