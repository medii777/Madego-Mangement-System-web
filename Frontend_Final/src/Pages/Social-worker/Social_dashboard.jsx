import React from 'react';
import SocialNavbar from '../../Component/SocialNavbar';
import SocialSidebar from '../../Component/SocialSidebar';
import Comp_dashboard from '../../Component/Comp_social-worker/Comp_dashboard'
import Footer from '../../Component/footer'
const Social_dashboard = () => {
  return (
    <div>
      <SocialNavbar/>
      <SocialSidebar/>
      <Comp_dashboard/>
      <Footer/>
    </div>
  )
}

export default Social_dashboard;

