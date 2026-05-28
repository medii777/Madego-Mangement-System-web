import React,{useState} from 'react';
// import Navbar from '../../Component/Navbar';
// import Sidebar from '../../Component/Sidebar';
import Comp_dashboard from '../../Component/Comp_orphanage/Comp_dashboard';
import Footer from '../../Component/footer';
import Navbar from '../../Component/Navbar';
import Sidebar from '../../Component/Sidebar';

// import RootLayout from '../../Component/RootLayout';
function Dashboard() {


  return (
    <div className=''>
    <Navbar/>
    <Sidebar/>
      <Comp_dashboard /> 
      <Footer/>
    </div>
  
  );

}

export default Dashboard;
