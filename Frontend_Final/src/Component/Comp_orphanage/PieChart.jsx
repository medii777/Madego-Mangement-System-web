import { ResponsivePie } from "@nivo/pie";
import { tokens } from "./theme";
import { useTheme } from "@mui/material";
import React from 'react';

const PieChart = ({ staffData = null }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Use provided data (staff or gender) if available, otherwise use mock data as fallback
  const data = staffData || [
    {
      id: "Orphanage Manager",
      label: "Orphanage Manager",
      value: 2,
      color: "hsl(291, 70%, 50%)",
    },
    {
      id: "Social Worker",
      label: "Social Worker",
      value: 10,
      color: "hsl(229, 70%, 50%)",
    },
    {
      id: "System Admin",
      label: "System Admin",
      value: 2,
      color: "hsl(344, 70%, 50%)",
    },
  ];

  console.log('*** PieChart Component - staffData prop ***', staffData);
  console.log('*** PieChart Component - final data ***', data);
  console.log('*** PieChart Component - data length ***', data.length);
  
  if (data.length > 0) {
    data.forEach((item, index) => {
      console.log(`*** PieChart Item ${index + 1} ***`, {
        id: item.id,
        label: item.label,
        value: item.value,
        color: item.color
      });
    });
  }
  return (
    <ResponsivePie
      data={data}
      theme={{
        axis: {
          domain: {
            line: {
              stroke: colors.primary[600],
            },
          },
          legend: {
            text: {
              fill: colors.grey[600],
            },
          },
          ticks: {
            line: {
              stroke: colors.primary[600],
              strokeWidth: 1,
            },
            text: {
              fill: colors.primary[600],
            },
          },
        },
        legends: {
          text: {
            fill: colors.primary[600],
          },
        },
      }}
      margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
      innerRadius={0.5}
      padAngle={0.7}
      cornerRadius={3}
      activeOuterRadiusOffset={8}
      borderColor={{
        from: "color",
        modifiers: [["darker", 0.2]],
      }}
    
      arcLinkLabelsSkipAngle={10}
      arcLinkLabelsTextColor={colors.primary[600]}
      arcLinkLabelsThickness={2}
      arcLinkLabelsColor={{ from: "color" }}
      enableArcLabels={false}
      arcLabelsRadiusOffset={0.4}
      arcLabelsSkipAngle={7}
      arcLabelsTextColor={{
        from: "color",
        modifiers: [["darker", 2]],
      }}
      defs={[]} // Temporarily disable patterns
      legends={[
        {
          anchor: "bottom",
          direction: "row",
          justify: false,
          translateX: 0,
          translateY: 56,
          itemsSpacing: 0,
          itemWidth: 135,
          itemHeight: 18,
          itemTextColor: "#545187",
          itemDirection: "left-to-right",
          itemOpacity: 1,
          symbolSize: 18,
          symbolShape: "circle",
          effects: [
            {
              on: "hover",
              style: {
                itemTextColor: "#000",
              },
            },
          ],
        },
      ]}
    />
  );
};

export default PieChart;
