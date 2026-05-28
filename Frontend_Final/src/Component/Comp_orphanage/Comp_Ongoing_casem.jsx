import React from 'react'
import { Card, Typography } from "@material-tailwind/react";
import { Link } from 'react-router-dom';

// import Update_case from './Ongoing_case/Update_case';
// import Update_case from './Ongoing_case/Update_case';
 
const TABLE_HEAD = [
  <strong>Case ID</strong>,
  <strong>Child Name</strong>,
  <strong>Father Name</strong>,
  <strong>Mother Name</strong>  
];
 
const TABLE_ROWS = [
  {
    //name changed to be fetched from the database
    Case_ID: "CId0044",
    Child_Name: "Abigiel Abate",
    Father_Name: "Abate Mekuriya",
    Mother_Name: "Eleni Aschalew",
  },
 
];
const Comp_Ongoing_casem = () => {
 
    return (
      <Card className="h-full w-full overflow-scroll">
        <table className="w-full min-w-max table-auto text-left">
          <thead>
            <tr>
              {TABLE_HEAD.map((head) => (
                <th
                  key={head}
                  className="border-b border-blue-gray-100 bg-blue-gray-50 p-4"
                >
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal leading-none opacity-70"
                  >
                    {head}
                  </Typography>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TABLE_ROWS.map(({  Case_ID, Child_Name, Father_Name, Mother_Name }, index) => {
              const isLast = index === TABLE_ROWS.length - 1;
              const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";
   
              return (
                <tr key={ Case_ID}>
                  <td className={classes}>
                  <Link to="/View_case_log_child">  {/* Replace with your actual path */}
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-medium"
                    >
                    { Case_ID}

                    </Typography>
                  </Link>
                   
                  </td>
                  <td className={classes}>
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-normal"
                    >
                      {Child_Name}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-normal"
                    >
                      {Father_Name}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-normal"
                    >
                      {Mother_Name}
                    </Typography>
                  </td>
                  {/* <td className={classes}>
                  <Link to="/Update_case">  {/* Replace with your actual path */}
                    {/* <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-medium"
                    >
                      Update
                    </Typography>
                  </Link> */}
                  {/* </td> */}
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    );
  }

export default Comp_Ongoing_casem
