import React from 'react'
import Sidebar from '../../../Component/Sidebar';
import Navbar from '../../../Component/Navbar';
import Footer from '../../../Component/footer';
import Comp_create_case_staffId from '../../../Component/Comp_orphanage/Comp_create_case_staffId';
const Create_casesStaff = () => {
  return (
    <div>
      <Navbar />
      <Sidebar/>
      <Comp_create_case_staffId/>
      <Footer/>
    </div>
  )
}

export default Create_casesStaff;
