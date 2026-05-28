import React from 'react'
import Navbar from '../../Component/Navbar'
import Sidebar from '../../Component/Sidebar'
import Manager_Assessment from './Manager_Assessment'
import Footer from '../../Component/footer'

const Manager_Assessment_Page = () => {
  return (
    <div>
      <Navbar/>
      <Sidebar/>
      <Manager_Assessment/>
      <Footer/>
    </div>
  )
}

export default Manager_Assessment_Page
