import { Box, Typography, useTheme } from "@mui/material";
import { tokens } from "./theme";
import ProgressCircle from "./ProgressCircle";
import React from 'react';

const StatBox = ({ title, subtitle, icon, progress, increase }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box width="100%" m="0 30px">
      <Box display="flex" justifyContent="space-between">
        <Box >
          {icon}
          <Typography
            variant="h3"
            fontWeight="bold"
            sx={{ color:'#ffffff'}}
            alignItems='center' 
            justifyContent="center"
          >
            {title}
          </Typography>
        </Box>
        <Box>
          <ProgressCircle progress={progress} />
        </Box>
      </Box>
      <Box display="flex" justifyContent="center" alignItems='center' mt="2px">
        <Typography variant="h5"sx={{ color:'#8669db'}}
        >
          {subtitle}
        </Typography>
        <Typography
          variant="h5"
          fontStyle="italic"
          sx={{ color:'#ffffff'}}
          >
          {increase}
        </Typography>
      </Box>
    </Box>
  );
};

export default StatBox;
