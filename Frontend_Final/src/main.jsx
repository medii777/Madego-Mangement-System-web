import React from 'react'
import ReactDOM from 'react-dom/client'
import {createBrowserRouter,RouterProvider,} from "react-router-dom";
import App from './App.jsx'
import './index.css';



//Orphanage Manager
import Dashboard from './Pages/Orphanage-manager/Dashboard.jsx';
import Create_child from './Pages/Orphanage-manager/Child_Profile/Create_child.jsx';
import View_child from './Pages/Orphanage-manager/Child_Profile/View_child.jsx';
import Ongoing_cases from './Pages/Orphanage-manager/Case/Ongoing_cases.jsx';
import Create_cases from './Pages/Orphanage-manager/Case/Create_cases.jsx';
import View_social_worker from './Pages/Orphanage-manager/View_social_worker.jsx';
import MonitorCase from './Pages/Orphanage-manager/MonitorCase.jsx';
import Create_parent from './Component/Comp_orphanage/Comp_create_parent.jsx';
import Single_mom from './Pages/Orphanage-manager/Single_mom.jsx';
import View_parent from './Component/Comp_orphanage/Comp_view_parent.jsx';
import Create_casesStaff from './Pages/Orphanage-manager/Case/Create_casesStaff.jsx';
import BarChartPage from './Pages/Orphanage-manager/BarChartPage.jsx';
import LineChartPage from './Pages/Orphanage-manager/LineChartPage.jsx';
import PieChartPage from './Pages/Orphanage-manager/PieChartPage.jsx';
import ProgressChartPage from './Pages/Orphanage-manager/ProgressChartPage.jsx';
import StatBoxPage from './Pages/Orphanage-manager/StatBoxPage.jsx';
import GraceCenter from './Pages/GraceCenter.jsx';
import ManagerProfilePage from './Pages/Orphanage-manager/ManagerProfilePage.jsx';
import Manager_Assessment_Page from './Pages/Orphanage-manager/Manager_Assessment_Page';
import AssessmentReviewDashboard from './Pages/Orphanage-manager/AssessmentReviewDashboard.jsx';
import ParentToBe from './Pages/Orphanage-manager/ParentToBe.jsx';



//Social Worker
import Social_dashboard from './Pages/Social-worker/Social_dashboard.jsx';
import View_child_Profile from './Pages/Social-worker/View_child_Profile.jsx';
import Appointment from './Pages/Social-worker/Appointment.jsx'
import Client_assessment from './Pages/Social-worker/Client_assessment.jsx';
import Ongoing_case from './Pages/Social-worker/Ongoing_case.jsx'
import Update_case from './Component/Comp_social-worker/Ongoing_case/Update_case.jsx';
import Create_casesSocialWorker from './Pages/Social-worker/Create_casesSocialWorker.jsx';
import View_caselog from './Component/Comp_social-worker/Ongoing_case/View_caselog.jsx'

////////////////////////////////////////////////////////////


//System Admin
import Admin_dashboard from './Pages/System-Admin/Admin_dashboard.jsx';
import Create_staff from './Pages/System-Admin/Create_staff.jsx';
import View_staff from './Pages/System-Admin/View_staff.jsx';
import AdminProfilePage from './Pages/System-Admin/AdminProfilePage.jsx';
import SocialProfilePage from './Pages/Social-worker/SocialProfilePage.jsx';
import Comp_New_cases from './Component/Comp_social-worker/Comp_New_Cases.jsx';
import View_case_logs from './Pages/Social-worker/View_case_logs.jsx';
import View_case_log from './Pages/Social-worker/View_case_log.jsx';



////////////////////////////////////////////////////////////


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },

  //Orphanage Manager
  {
    path: "/Dashboard",
    element: <Dashboard />,
  },
  {
    path: "/View_Social_Workers",
    element: <View_social_worker/>,
  },
  {
    path: "/Monitor_Case",
    element: <MonitorCase />,
  },
  {
    path: "/Parent_profile/Create_parent",
    element: <Create_parent/>,
  },
  {
    path: "/Single_mom",
    element: <Single_mom/>,
  },
  {
    path: "/Parent_profile/View_parent",
    element: <View_parent/>,
  },
  {
    path: "/Child_Profile/Create_child",
    element: <Create_child/>,
  },
  {
    path: "/Child_Profile/View_child",
    element: <View_child/>,
  },
  {
    path: "Case/Ongoing_cases",
    element: <Ongoing_cases/>,
  },
  {
    path: "Case/Create_Cases/:staffId",
    element: <Create_casesStaff/>,
  },
  {
    path: "Case/Create_Cases",
    element: <Create_cases/>,
  },
  {
    path: "/ManagerProfilePage",
    element: <ManagerProfilePage/>,
  },
  {
    path: "/Manager_Assessment",
    element: <Manager_Assessment_Page/>,
  },
  {
    path: "/ParentToBe",
    element: <ParentToBe />,
  },
  {
    path: "/AssessmentReview",
    element: <AssessmentReviewDashboard/>,
  },
 


  //Social Worker
  {
    path: "/S_Dashboard",
    element: <Social_dashboard/>,
  },
  {
    path: "/View_child_Profile",
    element: <View_child_Profile/>,
  },
  {
    path: "/Client_assessment",
    element: <Client_assessment/>,
  },
  {
    path: "/Appointment",
    element: <Appointment/>,
  },
  {
    path: "/Assigned_Cases",
    element: <Create_casesSocialWorker/>,
  },
  {
    path: "/Ongoing_case",
    element: <Ongoing_case/>,
  },
  {
    path: "/Update_case",
    element: <Update_case/>,
  },
  {
    path: "/SocialProfilePage",
    element: <SocialProfilePage/>,
  },
  {
    path: "/View_case_logs",
    element: <View_case_logs/>,
  },
  {
    path: "/View_case_log",
    element: <View_case_log/>,
  },


  //System Admin
  {
    path: "/A_Dashboard",
    element: <Admin_dashboard/>,
  },
  {
    path: "/Create_Staff",
    element: <Create_staff/>,
  },
  {
    path: "/View_Staff",
    element: <View_staff/>,
  },
  {
    path: "/AdminProfilePage",
    element: <AdminProfilePage/>,
  },
  {
    path: "/BarChartPage",
    element: <BarChartPage/>,
  },
  {
    path: "/LineChartPage",
    element: <LineChartPage/>,
  },
  {
    path: "/PieChartPage",
    element: <PieChartPage/>,
  },
  {
    path: "/ProgressChartPage",
    element: <ProgressChartPage/>,
  },
  {
    path: "/ProgressChartPage",
    element: <ProgressChartPage/>,
  },
  {
    path: "/StatBoxPage",
    element: <StatBoxPage/>,
  },
  {
    path: "/GraceCenter",
    element: <GraceCenter/>,
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <  RouterProvider router = {router} />
   
  </React.StrictMode>
)
