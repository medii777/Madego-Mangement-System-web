import fetch from 'node-fetch';

async function checkChildrenGender() {
  try {
    const response = await fetch('http://localhost:3000/marefiya/api/systemAdmin/getChildProfile');
    const data = await response.json();
    
    console.log('=== CHILDREN GENDER DATA ===');
    console.log('Total children:', data.data.childProfile.length);
    console.log('');
    
    let maleCount = 0;
    let femaleCount = 0;
    let unknownCount = 0;
    
    data.data.childProfile.forEach((child, index) => {
      const gender = child.gender || 'undefined';
      console.log(`${index + 1}. ID: ${child.childId}`);
      console.log(`   Name: ${child.fullName || 'No name'}`);
      console.log(`   Gender: ${gender}`);
      console.log(`   DOB: ${child.childDoB || 'undefined'}`);
      console.log('');
      
      if (gender.toLowerCase() === 'male') maleCount++;
      else if (gender.toLowerCase() === 'female') femaleCount++;
      else unknownCount++;
    });
    
    console.log('=== GENDER SUMMARY ===');
    console.log(`Male: ${maleCount}`);
    console.log(`Female: ${femaleCount}`);
    console.log(`Unknown/Undefined: ${unknownCount}`);
    
  } catch (error) {
    console.error('Error:', error);
  }
}

checkChildrenGender();
