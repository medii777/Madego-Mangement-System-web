import React from "react";
import SubMenu from "./SubMenu";
import './sidebar.css'

// * React icons
import { AiOutlineAppstore } from "react-icons/ai";
import { BsPerson } from "react-icons/bs";
import {  TbEye } from "react-icons/tb";
import PieChartOutlineSharpIcon from '@mui/icons-material/PieChartOutlineSharp';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import TimelineOutlinedIcon from '@mui/icons-material/TimelineOutlined';

import { NavLink} from "react-router-dom";

const Sidebar = () => {
  const subMenusList = [
    {
      name: "Parent_profile",
      icon: BsPerson,
      menus: ["Create_parent", "View_parent"],
    },
    {
      name: "Child_Profile",
      icon: BsPerson,
      
      menus: ["Create_child", "View_child"],
    },
   
  ];

  return (
    <div className=" fixed top-[18%] bg-white  shadow-xl max-w-[16rem]  w-[16rem] h-screen">
      <div className="md:hidden fixed inset-0 max-h-screen bg-black/50 "
          ></div>
        <div className="sidebar flex flex-col  h-full">
          <ul className="whitespace-pre px-2.5 text-[0.9rem]  flex flex-col gap-2 font-medium overflow-x-hidden scrollbar-thin scrollbar-track-white scrollbar-thumb-slate-100   md:h-[68%] h-[70%]">
            <li>
              <NavLink to={"/Dashboard"} className="link ">
                <AiOutlineAppstore size={23} className="min-w-max " />
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to={"/View_Social_Workers"} className="link">
                <BsPerson size={23} className="min-w-max" />
                View Social Worker
              </NavLink>
            </li>
            <li>
              <NavLink to={"/Monitor_Case"} className="link">
                <TbEye size={23} className="min-w-max" />
                Monitor Case
              </NavLink>
            </li>
            <li>
              <NavLink to={"/Manager_Assessment"} className="link">
                <BsPerson size={23} className="min-w-max" />
                Assessment Review
              </NavLink>
            </li>
            {(open || isTabletMid) && (
              <div className=" ">
                
                {subMenusList?.map((menus) => (
                  <div key={menus.name} className="flex-col">
                    <SubMenu data={menus} />
                  </div>
                ))} 
              </div>
            )}
              <li>
              <NavLink to={"/Case/Create_cases"} className="link">
                <BsPerson size={23} className="min-w-max" />
                Create Case
              </NavLink>
            </li> 
              <li>
                <NavLink to={'/ParentToBe'} className="link">
                  <BsPerson size={23} className="min-w-max" />
                  Parent-to-Be
                </NavLink>
              </li>
             <li>
              <NavLink to={"/BarChartPage"} className="link">
                <BarChartOutlinedIcon size={23} className="min-w-max" />
                Bar Chart
              </NavLink>
            </li>  
           
            <li>
              <NavLink to={"/LineChartPage"} className="link">
                <TimelineOutlinedIcon size={23} className="min-w-max" />
                Line Chart
              </NavLink>
            </li> 
            <li>
              <NavLink to={"/PieChartPage"} className="link">
                <PieChartOutlineSharpIcon size={23} className="min-w-max" />
                Pie Chart
              </NavLink>
            </li>      
          </ul>  
        </div>  
    </div>
  );
};

export default Sidebar;



