import { useTheme } from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import { tokens } from "./theme";
import React from 'react';

const BarChart = ({ isDashboard = false, childrenData = null }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Always use the provided children data, never fall back to mock data
  const chartData = childrenData;

  if (!chartData || chartData.length === 0) {
    return (
      <div style={{ 
        height: isDashboard ? "300px" : "400px", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        color: colors.primary[700]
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
      <ResponsiveBar
        data={chartData}
        theme={{
          axis: {
            domain: {
              line: {
                stroke: colors.primary[700],
              },
            },
            legend: {
              text: {
                fill: colors.primary[700],
              },
            },
            ticks: {
              line: {
                stroke: colors.primary[700],
                strokeWidth: 1,
              },
              text: {
                fill: colors.primary[700],
              },
            },
          },
          legends: {
            text: {
              fill: colors.primary[700],
            },
          },
          tooltip: {
            container: {
              color: colors.primary[700],
            },
          },
        }}
        keys={["Male", "Female"]}
        indexBy="Age"
        margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
        padding={0.3}
        valueScale={{ type: "linear" }}
        indexScale={{ type: "band", round: true }}
        colors={{ scheme: "nivo" }}
        defs={[
          {
            id: "dots",
            type: "patternDots",
            background: "inherit",
            color: "#38bcb2",
            size: 4,
            padding: 1,
            stagger: true,
          },
          {
            id: "lines",
            type: "patternLines",
            background: "inherit",
            color: "#eed312",
            rotation: -45,
            lineWidth: 6,
            spacing: 10,
          },
        ]}
        borderColor={{
          from: "color",
          modifiers: [["darker", "1.6"]],
        }}
        axisTop={null}
        axisRight={null}
        axisBottom={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: isDashboard ? undefined :"Age", 
          legendPosition: "middle",
          legendOffset: 32,
        }}
        axisLeft={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: isDashboard ? undefined : "Number of Child", 
          legendPosition: "middle",
          legendOffset: -40,
        }}
        enableTotals={true}
        totalsOffset={10}
        enableLabel={false}
        labelSkipWidth={12}
        labelSkipHeight={12}
        labelTextColor={{
          from: "color",
          modifiers: [["darker", 1.6]],
        }}
        legends={[
          {
            dataFrom: "keys",
            anchor: "bottom-right",
            direction: "column",
            justify: false,
            translateX: 120,
            translateY: 0,
            itemsSpacing: 2,
            itemWidth: 80,
            itemHeight: 20,
            itemDirection: "left-to-right",
            itemOpacity: 0.85,
            symbolSize: 12,
            symbolShape: "circle",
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
        role="application"
        ariaLabel="Nivo bar chart demo"
        barAriaLabel={e => e.id + ": " + e.formattedValue + " in age group: " + e.indexValue}
      />
    </div>
  );
};

export default BarChart;
