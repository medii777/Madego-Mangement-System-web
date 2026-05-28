import { ResponsiveLine } from "@nivo/line";
import { useTheme } from "@mui/material";
import { tokens } from "./theme";
import { mockLineData as data } from "./MockData";
import React from 'react';

const LineChart = ({ isCustomLineColors = false, isDashboard = false }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Add error boundary and minimum dimensions
  if (!data || data.length === 0) {
    return (
      <div style={{ 
        height: isDashboard ? "300px" : "400px", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        color: colors.primary[900]
      }}>
        No data available
      </div>
    );
  }

  return (
    <div style={{ 
      height: isDashboard ? "300px" : "400px", 
      width: "100%",
      minWidth: "300px" // Prevent negative widths
    }}>
      <ResponsiveLine
        data={data}
        theme={{
          axis: {
            domain: {
              line: {
                stroke: colors.primary[900],
                
              },
            },
            legend: {
              text: {
                fill: colors.primary[900],
              },
            },
            ticks: {
              line: {
                stroke: colors.primary[900],
                strokeWidth: 1,
              },
              text: {
                fill: colors.primary[900],
              },
            },
          },
          legends: {
            text: {
              fill: colors.primary[900],
            },
          },
          tooltip: {
            container: {
              color: colors.primary[900],
            },
          },
        }}
        colors={isDashboard ? { datum: "color" } : { scheme: "nivo" }} 
        margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
        xScale={{ type: "point" }}
        yScale={{
          type: "linear",
          min: 0, 
          max: "auto",
          stacked: false, 
          reverse: false,
        }}
        yFormat=" >-.2f"
        curve="catmullRom"
        axisTop={null}
        axisRight={null}
        axisBottom={{
          orient: "bottom",
          tickSize: 0,
          tickPadding: 5,
          tickRotation: 0,
          legend: isDashboard ? undefined : "Year", 
          legendOffset: 36,
          legendPosition: "middle",
        }}
        axisLeft={{
          orient: "left",
          tickValues: 5, 
          tickSize: 3,
          tickPadding: 5,
          tickRotation: 0,
          legend: isDashboard ? undefined : "Number of Child Adopted", 
          legendOffset: -40,
          legendPosition: "middle",
        }}
        enableGridX={false}
        enableGridY={false}
        pointSize={8}
        pointColor={{ theme: "background" }}
        pointBorderWidth={2}
        pointBorderColor={{ from: "serieColor" }}
        pointLabelYOffset={-12}
        useMesh={true}
        legends={[
          {
            anchor: "bottom-right",
            direction: "column",
            justify: false,
            translateX: 100,
            translateY: 0,
            itemsSpacing: 0,
            itemDirection: "left-to-right",
            itemWidth: 80,
            itemHeight: 20,
            itemOpacity: 0.75,
            symbolSize: 12,
            symbolShape: "circle",
            symbolBorderColor: "rgba(0, 0, 0, .5)",
            effects: [
              {
                on: "hover",
                style: {
                  itemBackground: "rgba(0, 0, 0, .03)",
                  itemOpacity: 1,
                },
              },
            ],
          },
        ]}
      />
    </div>
  );
};

export default LineChart;
