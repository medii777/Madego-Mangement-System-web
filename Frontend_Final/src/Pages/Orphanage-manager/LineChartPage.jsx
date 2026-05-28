import { Box } from "@mui/material";
import Header from "../../Component/Comp_orphanage/Header";
import LineChart from "../../Component/Comp_orphanage/LineChart";
import React from 'react';
import Navbar from "../../Component/Navbar";
import Sidebar from "../../Component/Sidebar";
import Footer from "../../Component/footer";
const LineChartPage = () => {
  return (
    <div>
    <Navbar/>
      <Sidebar/>
    <Box ml="300px" mt="50px" mr="50px" p='30px' backgroundColor='#bdf2c9'> 
      <Header title="Line Chart" subtitle="Number of child adopted annual report." />
      <Box height="75vh">
        <LineChart />
      </Box>
    </Box>
    <Footer/>
    </div>
  );
};

export default LineChartPage;
