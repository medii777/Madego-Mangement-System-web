import React from "react";
import './sidebar.css'

// * React icons
import { AiOutlineAppstore } from "react-icons/ai";
import { BsPerson } from "react-icons/bs";
import { TbReportAnalytics, TbUserCheck, TbCalendarEvent, TbClipboardCheck, TbLayoutList } from "react-icons/tb";
import { NavLink } from "react-router-dom";
import SubMenu from "./SubMenu";

const SocialSidebar = () => {
  // const subMenusList = [
  //   {
  //     name: "Take_Assessment",
  //     icon: TbUserCheck,
  //     menus: ["Parent_assessment", "Child_assessment"],
  //   },
  // ];

  return (
    <div className=" fixed top-[18%] bg-white  shadow-xl max-w-[16rem]  w-[16rem] h-screen">
      <div className="md:hidden fixed inset-0 max-h-screen z-[998] bg-black/50 "
          ></div>
        <div className="sidebar flex flex-col  h-full">
          <ul className="whitespace-pre px-2.5 text-[0.9rem]  flex flex-col gap-2 font-medium overflow-x-hidden scrollbar-thin scrollbar-track-white scrollbar-thumb-slate-100   md:h-[68%] h-[70%]">
            <li>
              <NavLink to={"/S_Dashboard"} className="link ">
                <AiOutlineAppstore size={23} className="min-w-max " />
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to={"/View_child_Profile"} className="link">
                <BsPerson size={23} className="min-w-max" />
                View Child
              </NavLink>
            </li>
            <li>
              <NavLink to={"/Client_assessment"} className="link">
                <TbReportAnalytics size={23} className="min-w-max" />
                Assessment 
              </NavLink>
            </li>
            <li>
              <NavLink to={"/Appointment"} className="link">
                <BsPerson size={23} className="min-w-max" />
                Appointment
              </NavLink>
            </li>
            <li>
              <NavLink to={"/Assigned_Cases"} className="link">
                <TbReportAnalytics size={23} className="min-w-max" />
                 Case
              </NavLink>
            </li>
            {/* {(open || isTabletMid) && (
              <div className=" ">
                
                {subMenusList?.map((menus) => (
                  <div key={menus} className="flex-col">
                    <SubMenu data={menus} />
                  </div>
                ))} 
              </div>
            )}  */}
            {/* <li>
              <NavLink to={"/Ongoing_case"} className="link">
                <TbReportAnalytics size={23} className="min-w-max" />
                Ongoing Case
              </NavLink>
            </li> */}
          </ul>
       </div> 
    </div>
  );
};

export default SocialSidebar;
