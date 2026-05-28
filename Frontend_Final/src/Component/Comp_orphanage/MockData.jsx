import { tokens } from "./theme";
import React from 'react';


export const mockTransactions = [
  {
    txId: "01e4dsa",
    user: "johndoe",
    date: "2021-09-01",
    cost: "43.95",
  },
  {
    txId: "0315dsaa",
    user: "jackdower",
    date: "2022-04-01",
    cost: "133.45",
  },
  {
    txId: "01e4dsa",
    user: "aberdohnny",
    date: "2021-09-01",
    cost: "43.95",
  },
  {
    txId: "51034szv",
    user: "goodmanave",
    date: "2022-11-05",
    cost: "200.95",
  },
  {
    txId: "0a123sb",
    user: "stevebower",
    date: "2022-11-02",
    cost: "13.55",
  },
  {
    txId: "01e4dsa",
    user: "aberdohnny",
    date: "2021-09-01",
    cost: "43.95",
  },
  {
    txId: "120s51a",
    user: "wootzifer",
    date: "2019-04-15",
    cost: "24.20",
  },
  {
    txId: "0315dsaa",
    user: "jackdower",
    date: "2022-04-01",
    cost: "133.45",
  },
];

export const mockBarData = [
  {
    Age: "0-3",
    "Male": 137,
    male: "#2F00FF",
    Female: 96,
    femaleColor: "pink",
  },
  {
    Age: "4-6",
    "Male": 16,
    "hot dogColor": "hsl(229, 70%, 100%)",
    Female: 56,
    femaleColor: "hsl(296, 70%, 100%)",
  },
  {
    Age: "7-9",
    "Male": 70,
    "hot dogColor": "hsl(229, 70%, 50%)",
    Female:12,
    femaleColor: "hsl(296, 70%, 50%)",
  },
  {
    Age: "10-12",
    "Male": 13,
    "hot dogColor": "hsl(229, 70%, 50%)",
    Female: 49,
    femaleColor: "hsl(296, 70%, 50%)",
  },
  {
    Age: "13-15",
    "Male": 49,
    "hot dogColor": "hsl(229, 70%, 50%)",
    Female: 20,
    femaleColor: "hsl(296, 70%, 50%)",
  },
  {
    Age: "16-18",
    "Male": 34,
    "hot dogColor": "hsl(229, 70%, 50%)",
    Female: 23,
    femaleColor: "hsl(296, 70%, 50%)",
  },

];

export const mockPieData = [
 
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

export const mockLineData = [
  {
    id: "Child Adopted",
    // color: tokens("dark"). brightBlueAccent[500],
     color:'#1234b0',
    data: [
      {
        x: "2014",
        y: 100,
      },
      {
        x: "2015",
        y: 750,
      },
      {
        x:"2016",
        y: 80,
      },
      {
        x: "2017",
        y: 216,
      },
      {
        x: "2018",
        y: 350,
      },
  
    ],
  },
]
