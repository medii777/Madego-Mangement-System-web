import React from 'react'
import SocialSidebar from '../../Component/SocialSidebar';
import Comp_view_child_pp from '../../Component/Comp_orphanage/Comp_view_child_pp'
import SocialNavbar from '../../Component/SocialNavbar';
import Footer from '../../Component/footer'

const View_child_Profile = () => {
  return (
    <div>
      <SocialNavbar/>
      <SocialSidebar/>
      <Comp_view_child_pp/>
      <Footer/>
    </div>
  )
}

export default View_child_Profile;
