import React from 'react';
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Input,
  Checkbox,
  Button,
} from "@material-tailwind/react";

const Update_case = ({ onSubmit }) => { // Assuming you have an onSubmit function to handle form submission

  const [caseLog, setCaseLog] = React.useState(""); // Stores the case log text

  const handleCaseLogChange = (event) => {
    setCaseLog(event.target.value);
  }

  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent default form submission behavior
    onSubmit(caseLog); // Call the onSubmit function and pass the caseLog data
  }

  return (
    <Card className="w-96 ml-[40%] mt-[10%] pl-10 pr-[5%] py-[8%]">
    
      <CardBody className="flex flex-col gap-2">
        <label htmlFor="" className='text-xl'>Date</label>
        <Input type="date"className='py-2 '/> 
        <label htmlFor="" className='text-xl'>CaseLog</label>
        <Input type="file"className='py-2'  value={caseLog} onChange={handleCaseLogChange} /> {/* Case log input with onChange handler */}
      </CardBody>
      <CardFooter className="pt-6">
        <button className="bttn" onClick={handleSubmit}>
          Create Caselog
        </button>
      </CardFooter>
    </Card>
  );
}

export default Update_case;
