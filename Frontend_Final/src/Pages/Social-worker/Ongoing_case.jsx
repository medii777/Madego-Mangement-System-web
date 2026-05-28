import React from 'react'
import SocialNavbar from '../../Component/SocialNavbar'
import SocialSidebar from '../../Component/SocialSidebar'
import Comp_Ongoing_case from '../../Component/Comp_social-worker/Comp_Ongoing_case'
import Footer from '../../Component/footer'

const Ongoing_case = () => {
  return (
    <div>
      <SocialNavbar/>
      <SocialSidebar/>
      <Comp_Ongoing_case/>
      {/* <Footer/> */}
    </div>
  )
}

export default Ongoing_case
