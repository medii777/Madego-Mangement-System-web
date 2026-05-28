import React from 'react'
import Sidebar from '../../../Component/Sidebar';
import Navbar from '../../../Component/Navbar';
import Footer from '../../../Component/footer';
import Comp_create_case from '../../../Component/Comp_orphanage/Comp_create_case';
const Create_cases = () => {
  return (
    <div>
      <Navbar />
      <Sidebar/>
      <Comp_create_case/>
      <Footer/>
    </div>
  )
}

export default Create_cases;
