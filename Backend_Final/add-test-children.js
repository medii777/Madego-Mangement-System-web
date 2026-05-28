import mongoose from 'mongoose';
import ChildProfile from './models/childProfileModel.js';
import connectDB from './config/connectDB.js';

// Connect to database
connectDB();

// Sample children with birth dates
const testChildren = [
  {
    firstName: "John",
    lastName: "Doe",
    childDoB: new Date('2020-05-15'), // 4 years old
    gender: "Male",
    city: "Addis Ababa",
    country: "Ethiopia",
    nationality: "Ethiopian",
    language: "Amharic"
  },
  {
    firstName: "Sarah", 
    lastName: "Smith",
    childDoB: new Date('2018-08-20'), // 6 years old
    gender: "Female",
    city: "Addis Ababa",
    country: "Ethiopia", 
    nationality: "Ethiopian",
    language: "Amharic"
  },
  {
    firstName: "Michael",
    lastName: "Johnson",
    childDoB: new Date('2016-03-10'), // 8 years old
    gender: "Male",
    city: "Addis Ababa",
    country: "Ethiopia",
    nationality: "Ethiopian",
    language: "Amharic"
  },
  {
    firstName: "Emma",
    lastName: "Wilson",
    childDoB: new Date('2014-12-05'), // 10 years old
    gender: "Female",
    city: "Addis Ababa",
    country: "Ethiopia",
    nationality: "Ethiopian",
    language: "Amharic"
  },
  {
    firstName: "David",
    lastName: "Brown",
    childDoB: new Date('2011-07-25'), // 13 years old
    gender: "Male",
    city: "Addis Ababa",
    country: "Ethiopia",
    nationality: "Ethiopian",
    language: "Amharic"
  }
];

async function addTestChildren() {
  try {
    // Clear existing children
    await ChildProfile.deleteMany({});
    console.log('Cleared existing children');
    
    // Add test children
    const savedChildren = await ChildProfile.insertMany(testChildren);
    console.log(`Added ${savedChildren.length} test children with ages:`);
    
    savedChildren.forEach(child => {
      const age = new Date().getFullYear() - child.childDoB.getFullYear();
      console.log(`- ${child.firstName} ${child.lastName}: ${age} years old (${child.gender})`);
    });
    
    console.log('\nTest data added successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error adding test children:', error);
    process.exit(1);
  }
}

addTestChildren();
