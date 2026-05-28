import React from 'react';

import AdminSidebar from '../../Component/AdminSidebar';
import Comp_dashboard from '../../Component/Comp_admin/Comp_dashboard';
import  Footer  from '../../Component/footer';

function Admin_dashboard() {
  return (
    <div>
      <Comp_dashboard/>
      <AdminSidebar/>
      <Footer/>
    </div>
  );

}

export default Admin_dashboard;
