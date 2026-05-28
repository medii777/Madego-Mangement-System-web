import mongoose from 'mongoose';
import ChildProfile from './models/childProfileModel.js';
import connectDB from './config/connectDB.js';

// Connect to database
connectDB();

async function updateChildrenWithDates() {
  try {
    const children = await ChildProfile.find({});
    console.log(`Found ${children.length} children to update`);
    
    for (let child of children) {
      // Add sample birth dates and genders
      if (child.childId === 'CH1993') {
        child.childDoB = new Date('2020-05-15'); // 4 years old
        child.gender = 'Male';
        child.firstName = 'John';
        child.lastName = 'Doe';
      } else if (child.childId === 'CH4210') {
        child.childDoB = new Date('2018-08-20'); // 6 years old
        child.gender = 'Female';
        child.firstName = 'Sarah';
        child.lastName = 'Smith';
      } else if (child.childId === 'CH7112') {
        child.childDoB = new Date('2016-03-10'); // 8 years old
        child.gender = 'Male';
        child.firstName = 'Michael';
        child.lastName = 'Johnson';
      } else if (child.childId === 'CH8265') {
        // Keep existing data but add birth date
        child.childDoB = new Date('2014-12-05'); // 10 years old
        child.firstName = 'Emma';
        child.lastName = 'Wilson';
      }
      
      await child.save();
      console.log(`Updated child ${child.childId}: ${child.firstName} ${child.lastName}, Age: ${new Date().getFullYear() - child.childDoB.getFullYear()}, Gender: ${child.gender}`);
    }
    
    console.log('Successfully updated children with birth dates!');
    process.exit(0);
  } catch (error) {
    console.error('Error updating children:', error);
    process.exit(1);
  }
}

updateChildrenWithDates();
