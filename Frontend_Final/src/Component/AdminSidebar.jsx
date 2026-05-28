import React from "react";
import './sidebar.css'

// * React icons
import { AiOutlineAppstore } from "react-icons/ai";
import { BsPerson } from "react-icons/bs";
import { NavLink} from "react-router-dom";

const AdminSidebar = () => {
 
  return (
    <div className=" fixed top-[18%] bg-white  shadow-xl max-w-[16rem]  w-[16rem] h-screen">
      <div className="md:hidden fixed inset-0 max-h-screen z-[998] bg-black/50 "
        ></div>
        <div className="sidebar flex flex-col  h-full">
          <ul className="whitespace-pre px-2.5 text-[0.9rem] py-5 flex flex-col gap-1 font-medium overflow-x-hidden scrollbar-thin scrollbar-track-white scrollbar-thumb-slate-100   md:h-[68%] h-[70%]">
            <li>
              <NavLink to={"/A_Dashboard"} className="link ">
                <AiOutlineAppstore size={23} className="min-w-max " />
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to={"/Create_staff"} className="link">
                <BsPerson size={23} className="min-w-max" />
                Create Staff
              </NavLink>
            </li>
            <li>
              <NavLink to={"/View_staff"} className="link">
                <BsPerson size={23} className="min-w-max" />
                View Staff
              </NavLink>
            </li> 
           
            {/* <li>
              <NavLink to={"/StatBoxPage"} className="link">
                <BsPerson size={23} className="min-w-max" />
                Stat Chart
              </NavLink>
            </li>   */}
             
          </ul>     
        </div>
    </div>
  );
};

export default AdminSidebar;
