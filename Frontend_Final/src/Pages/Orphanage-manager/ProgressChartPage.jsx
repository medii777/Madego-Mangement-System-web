import { Box } from "@mui/material";
// import Header from "../../components/Header";
import ProgressChart from "../../Component/Comp_orphanage/ProgressCircle";
import React from 'react';
import Navbar from "../../Component/Navbar";
import Sidebar from "../../Component/Sidebar";
import Footer from "../../Component/footer";
import Header from "../../Component/Comp_orphanage/Header";

const ProgressChartPage= () => {
  return (
    <div>
    <Navbar/>
    <Sidebar/>
    <Box  ml="300px" mt="50px" mr="50px">
      <Header title="ProgressChart" subtitle="Simple ProgressChart" />
      <Box height="75vh">
        <ProgressChart />
      </Box>
    </Box>
    <Footer/>
    </div>
  );
};

export default ProgressChartPage;
