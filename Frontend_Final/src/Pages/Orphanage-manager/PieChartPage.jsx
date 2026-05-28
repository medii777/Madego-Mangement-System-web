import { Box } from "@mui/material";
import Header from "../../Component/Comp_orphanage/Header";
import PieChart from "../../Component/Comp_orphanage/PieChart";
import React, { useState, useEffect } from 'react';
import Navbar from "../../Component/Navbar";
import Sidebar from "../../Component/Sidebar";
import Footer from "../../Component/footer";

const PieChartPage = () => {
  const [staffByRole, setStaffByRole] = useState(null);

  const fetchStaffByRole = async () => {
    try {
      const response = await fetch('http://localhost:3000/marefiya/api/systemAdmin/getStaff');
      const data = await response.json();
      
      if (data && data.status === 'success' && data.data && data.data.staff) {
        // Count all roles
        const roleCounts = {};
        data.data.staff.forEach(person => {
          const role = person.role || 'Unknown';
          
          // Normalize role names
          let normalizedRole = role;
          if (role.includes('Social Worker') || role.includes('social')) {
            normalizedRole = 'Social Worker';
          } else if (role.includes('Orphanage Manager') || role.includes('Manager') || role.includes('Director')) {
            normalizedRole = 'Orphanage Manager';
          } else if (role.includes('System Administrator') || role.includes('Admin') || role.includes('System')) {
            normalizedRole = 'System Admin';
          } else {
            normalizedRole = role;
          }
          
          roleCounts[normalizedRole] = (roleCounts[normalizedRole] || 0) + 1;
        });
        
        // Create pie data for all roles
        const pieData = Object.entries(roleCounts).map(([role, count]) => {
          let color;
          if (role === 'Orphanage Manager') {
            color = "hsl(291, 70%, 50%)"; // Purple
          } else if (role === 'Social Worker') {
            color = "hsl(229, 70%, 50%)"; // Blue
          } else if (role === 'System Admin') {
            color = "hsl(344, 70%, 50%)"; // Red/Pink
          } else {
            color = "hsl(0, 70%, 50%)"; // Default red
          }
          
          return {
            id: role,
            label: role,
            value: count,
            color: color
          };
        });
        
        setStaffByRole(pieData);
      }
    } catch (error) {
      console.error('Error fetching staff by role:', error);
    }
  };

  useEffect(() => {
    fetchStaffByRole();
  }, []);

  return (
    <div>
    <Navbar/>
    <Sidebar/>
    <Box ml="300px" mt="50px" mr="50px" p='30px' backgroundColor='#ffffe0'>
      <Header title="Pie Chart" subtitle="Simple Pie Chart" />
      <Box height="75vh">
        <PieChart staffData={staffByRole} />
      </Box>
    </Box>
    <Footer/>
    </div>
  );
};

export default PieChartPage;
