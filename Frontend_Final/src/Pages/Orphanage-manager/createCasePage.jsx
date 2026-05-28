
import React from 'react'
import Navbar from '../../Component/Navbar';
import Sidebar from '../../Component/Sidebar';
import Footer from '../../Component/footer';
import Comp_createCasePage from '../../Component/Comp_orphanage/Comp_createCasePage';
const createCasePage = () => {
  return (
    <div>
      <Navbar />
      <Sidebar/>
      <Comp_createCasePage/>
      <Footer/>
    </div>
  )
}

export default createCasePage
