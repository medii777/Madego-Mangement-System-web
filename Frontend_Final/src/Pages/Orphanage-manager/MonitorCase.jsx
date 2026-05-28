import React from 'react'
import Footer from '../../Component/footer';
import Navbar from '../../Component/Navbar';
import Sidebar from '../../Component/Sidebar';
import Comp_monitor from '../../Component/Comp_orphanage/Comp_monitor.jsx';
const MonitorCase = () => {
  return (
    <div>
      <Navbar />
      <Sidebar/>
      <Comp_monitor/>
      <Footer/>
    </div>
  )
}

export default MonitorCase
