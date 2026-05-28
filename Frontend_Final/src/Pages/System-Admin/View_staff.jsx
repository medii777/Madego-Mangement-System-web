import React from 'react'
import AdminNavbar from '../../Component/AdminNavbar';
import AdminSidebar from '../../Component/AdminSidebar'
import Comp_view_staff from '../../Component/Comp_admin/Comp_view_staff';
import Footer from '../../Component/footer'
const View_staff = () => {
  return (
    <div>
      <AdminNavbar/>
      <AdminSidebar/>
      <Comp_view_staff/>
      <Footer/>
    </div>
  )
}

export default View_staff
