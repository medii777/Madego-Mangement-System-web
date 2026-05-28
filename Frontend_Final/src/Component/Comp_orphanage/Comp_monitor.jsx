import React from "react";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
// import Client_list from "./Adoptive_Parent_Case/Client_list";
// import Client_contextProvider from './Adoptive_Parent_Case/Client_context';
import Comp_Ongoing_casem from "./Comp_Ongoing_casem.jsx";
import Comp_Ongoing_casems from "./Comp_Ongoing_casems.jsx";
import Comp_New_Case_Child from "./Comp_New_Case_Child.jsx";
import Comp_parent_caseLog from "./Comp_parent_caseLog.jsx";
import Comp_child_caseLog from "./Comp_child_caseLog.jsx";
// import Comp_create_case_swId from "./Comp_create_case_swId";

const Comp_monitor = () => {
  const initialActiveTab = "Adoptive_Parent_Case"; // Set default active tab
  const [activeTab, setActiveTab] = React.useState(initialActiveTab);

  const data = [
    // {
    //   label: "Assigned Case",
    //   value: "Assigned Case",
    //   desc:(<Comp_create_case_swId/>)
    // },
    {
      label: "Adoptive Parent Case Log",
      value: "Adoptive_Parent_Case",
      desc: (<Comp_parent_caseLog/>),
    },
    {
      label: "Child Case Log",
      value: "Ongoing Case",
      desc:(<Comp_child_caseLog/>)
    },
   
  ];

  return (
    <div className="w-[60%] ml-[27%] mt-[5%]">
      <Tabs value={activeTab}>
        <TabsHeader
          className="rounded-none border-b border-blue-gray-50 bg-transparent p-0"
          indicatorProps={{
            className:
              "bg-transparent border-b-2 border-gray-900 shadow-none rounded-none",
          }}
        >
          {data.map(({ label, value }) => (
            <Tab
              key={value}
              value={value}
              onClick={() => setActiveTab(value)}
              className={`${activeTab === value ? "text-gray-900" : ""} font-bold text-xl`}
            >
              {label}
            </Tab>
          ))}
        </TabsHeader>
        <TabsBody>
          {data.map(({ value, desc }) => (
            <TabPanel key={value} value={value}>
              {desc}
            </TabPanel>
          ))}
        </TabsBody>
      </Tabs>
    </div>
  );
};

export default Comp_monitor;
