import React from 'react'
import Navbar from '../../Component/Navbar';
import Sidebar from '../../Component/Sidebar';
import Footer from '../../Component/footer';
import Comp_view_social_worker from '../../Component/Comp_orphanage/Comp_view_social_worker';
const View_social_worker = () => {
  return (
    <div>
      <Navbar />
      <Sidebar/>
      <Comp_view_social_worker/>
      <Footer/>
    </div>
  )
}

export default View_social_worker
