import React from 'react'
import SocialNavbar from '../../Component/SocialNavbar';
import SocialSidebar from '../../Component/SocialSidebar';
import Comp_Appointment from "../../Component/Comp_social-worker/Comp_Appointment"
import Footer from '../../Component/footer'

const Appointment = () => {
  return (
    <div>
      <SocialNavbar/>
      <SocialSidebar/>
      <Comp_Appointment/>
      <Footer/>
    </div>
  )
}

export default Appointment
