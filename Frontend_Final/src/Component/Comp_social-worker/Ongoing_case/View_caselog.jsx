import React from 'react'
import Comp_New_case from '../Comp_New_case'
import SocialNavbar from '../../SocialNavbar'
import SocialSidebar from '../../SocialSidebar'
import Footer from '../../footer'

const View_caselog = () => {
  return (
    <div>
        <SocialNavbar/>
        <SocialSidebar/>
      <Comp_New_case/>
      <Footer/>
    </div>
  )
}

export default View_caselog
