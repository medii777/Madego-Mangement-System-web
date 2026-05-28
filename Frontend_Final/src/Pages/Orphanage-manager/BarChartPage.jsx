import { Box } from "@mui/material";
import Header from "../../Component/Comp_orphanage/Header";
import BarChart from "../../Component/Comp_orphanage/BarChart";
import React from 'react';
import Navbar from "../../Component/Navbar";
import Sidebar from "../../Component/Sidebar";
import Footer from "../../Component/footer";



const BarChartPage = () => {
  return (
    <div>
      <Navbar/>
      <Sidebar/>
    <Box ml="300px" mt="50px" mr="50px" p='30px' backgroundColor='#e6e6fa'>
      <Header title="Bar Chart" subtitle="Simple Bar Chart" />
      <Box height="75vh">
        <BarChart />
      </Box>
    </Box>
    <Footer/>
    </div>
  );
};

export default BarChartPage;
