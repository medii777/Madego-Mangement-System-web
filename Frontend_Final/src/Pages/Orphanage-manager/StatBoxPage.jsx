import { Box } from "@mui/material";
// import Header from "../../components/Header";
import StatBox from "../../Component/Comp_orphanage/StatBox";
import React from 'react';

const StatBoxPage= () => {
  return (
    <Box m="20px">
      {/* <Header title="StatBox" subtitle="Simple StatBox" /> */}
      <Box height="75vh">
        <StatBox />
      </Box>
    </Box>
  );
};

export default StatBoxPage;
