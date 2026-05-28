import React from "react";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import Client_list from "./Adoptive_Parent_Case/Client_list";
import Client_contextProvider from './Adoptive_Parent_Case/Client_context';
import Comp_Ongoing_case from "./Comp_Ongoing_case.jsx";
import Comp_Ongoing_cases from "./Comp_Ongoing_cases.jsx";

const Comp_create_case_swId = () => {
  const initialActiveTab = "Adoptive_Parent_Case"; // Set default active tab
  const [activeTab, setActiveTab] = React.useState(initialActiveTab);

  const data = [
    // {
    //   label: "Assigned Case",
    //   value: "Assigned Case",
    //   desc:(<Comp_create_case_swId/>)
    // },
    {
      label: (
        <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
          Adoptive Parent Case 
        </div>
      ),
      value: "Adoptive_Parent_Case",
      desc: (<Comp_Ongoing_cases/>),
    },
    {
      label: (
        <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
          Child Case
        </div>
      ),
      value: "Ongoing_case",
      desc:(<Comp_Ongoing_case/>)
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
              className={activeTab === value ? "text-gray-900" : ""}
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

export default Comp_create_case_swId;
