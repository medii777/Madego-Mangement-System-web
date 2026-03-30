import express from 'express';
import bodyParser from 'body-parser';
import staffRouter from '../routes/systemAdmin/staffRouter.js';
import { getChildProfile } from '../controllers/orphanageManager/childProfileController.js';
import cors from 'cors'; 

const app = express();

app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());

// Enable CORS for all routes
app.use((req, res, next) => {
  const allowedOrigins = ['http://localhost:5173', 'http://localhost:5174'];
  const origin = req.headers.origin;
  
  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Credentials', true);
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  next();
});

app.use('/marefiya/api/systemAdmin/adaptiveParents', (req, res) => {
  try {
    console.log('*** Fetching adaptive parents ***');
    
    // Mock adaptive parent count for now - replace with real database query later
    const adaptiveParentCount = 2; // This should come from database
    
    console.log('*** Returning adaptive parent count ***', adaptiveParentCount);
    
    res.json({
      status: 'success',
      data: {
        adaptiveParentCount: adaptiveParentCount
      }
    });
  } catch (error) {
    console.error('*** Error fetching adaptive parents ***', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch adaptive parents'
    });
  }
});

app.use('/marefiya/api/systemAdmin', staffRouter);
app.get('/marefiya/api/systemAdmin/children', getChildProfile);
app.get('/marefiya/api/systemAdmin/ongoingCases', (req, res) => {
  try {
    console.log('*** Fetching ongoing cases ***');
    
    // Mock ongoing case count for now - replace with real database query later
    const ongoingCaseCount = 5; // This should come from database
    
    console.log('*** Returning ongoing case count ***', ongoingCaseCount);
    
    res.json({
      status: 'success',
      data: {
        ongoingCaseCount: ongoingCaseCount
      }
    });
  } catch (error) {
    console.error('*** Error fetching ongoing cases ***', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch ongoing cases'
    });
  }
});

export default app;
