import React from 'react'
import { Card, Typography } from "@material-tailwind/react";
import { Link } from 'react-router-dom';

// import Update_case from './Ongoing_case/Update_case';
// import Update_case from './Ongoing_case/Update_case';
 
const TABLE_HEAD = [
    <strong>Case ID</strong>,
    <strong>Foster_Father</strong>,
    <strong>Foster_Mother</strong>,
    <strong>Email</strong>,
    <strong>F_PhoneNo</strong>,
    <strong>M_PhoneNo</strong>
];
 
const TABLE_ROWS = [
  {
    // name are changed to be fetched by the database
    Case_ID: "CId0044",
    Foster_Father: "Abel Mekuriya",
    Foster_Mother: "Zenash Aschalew",
    Email:"abel@gmail.com",
    F_PhoneNo: "0910820600",
    M_PhoneNo: "0911245357",
  },
  
];
const Comp_Ongoing_casems = () => {
 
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
            {TABLE_ROWS.map(({  Case_ID, Foster_Father, Foster_Mother, Email, F_PhoneNo, M_PhoneNo }, index) => {
              const isLast = index === TABLE_ROWS.length - 1;
              const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";
   
              return (
                <tr key={ Case_ID}>
                  <td className={classes}>
                  <Link to="/View_case_log_parent">  {/* Replace with your actual path */}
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
                      {Foster_Father}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-normal"
                    >
                      {Foster_Mother}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-normal"
                    >
                      {Email} 
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-normal"
                    >
                      {F_PhoneNo}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="font-normal"
                    >
                      {M_PhoneNo}  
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

export default Comp_Ongoing_casems
