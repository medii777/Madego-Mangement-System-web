import React from 'react'
import SocialNavbar from '../../Component/SocialNavbar'
import SocialSidebar from '../../Component/SocialSidebar'
import Comp_Ongoing_cases from '../../Component/Comp_social-worker/Comp_Ongoing_cases'
import Footer from '../../Component/footer'

const Ongoing_cases = () => {
  return (
    <div>
      <SocialNavbar/>
      <SocialSidebar/>
      <Comp_Ongoing_cases/>
      {/* <Footer/> */}
    </div>
  )
}

export default Ongoing_cases
