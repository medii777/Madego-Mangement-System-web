import React from 'react'
import SocialNavbar from '../../Component/SocialNavbar';
import SocialSidebar from '../../Component/SocialSidebar';
import Comp_Client_assessment from '../../Component/Comp_social-worker/Comp_Client_assessment'
import Footer from '../../Component/footer'

const Client_assessment = () => {
  return (
    <div>
      <SocialNavbar/>
      <SocialSidebar/>
      <Comp_Client_assessment/>
      <Footer/>
    </div>
  )
}

export default Client_assessment;
