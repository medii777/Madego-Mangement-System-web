import React from 'react'
import Navbar from '../../../Component/Navbar';
import Sidebar from '../../../Component/Sidebar';
import Comp_view_child_pp from '../../../Component/Comp_orphanage/Comp_view_child_pp';
import Footer from '../../../Component/footer'
const View_child = () => {
  return (
    <div>
      <Navbar />
      <Sidebar/>
      <Comp_view_child_pp/>
      <Footer/>
    </div>
  )
}

export default View_child
