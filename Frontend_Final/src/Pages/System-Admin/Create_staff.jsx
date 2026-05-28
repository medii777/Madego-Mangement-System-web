import React from 'react'
// import AdminNavbar from '../../Component/AdminNavbar';
import AdminSidebar from '../../Component/AdminSidebar';
import Comp_create_staff from '../../Component/Comp_admin/Comp_create_staff';
import Footer from '../../Component/footer';
const Create_staff= () => {

 
  return (
    <div className="h-screen flex flex-col">
    {/* <AdminNavbar/> */}
    
      <AdminSidebar/>
      <Comp_create_staff/>
      <Footer/>
    </div>
  )
}

export default Create_staff;
