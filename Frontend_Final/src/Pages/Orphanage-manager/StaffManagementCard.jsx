import React from 'react'
import Navbar from '../../Component/Navbar';
import Sidebar from '../../Component/Sidebar';
import Footer from '../../Component/footer';
import Comp_staff_management from '../../Component/Comp_orphanage/Comp_staff_management';
const StaffManagementCard = () => {
  return (
    <div>
      <Navbar />
      <Sidebar/>
      <Comp_staff_management/>
      <Footer/>
    </div>
  )
}

export default StaffManagementCard
