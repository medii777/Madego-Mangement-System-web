import express from 'express';
import bodyParser from 'body-parser';
import appointmentRouter from '../routes/socialWorker/appointmentRouter.js'; 
import childCaseLogRouter from '../routes/socialWorker/childCaseLogRouter.js'; 
import adoptiveParentCaseLogRouter from '../routes/socialWorker/adoptiveParentCaseLogRouter.js'; 
import unifiedCaseLogRouter from '../routes/socialWorker/unifiedCaseLogRouter.js'; // Add unified case log routes
import cors from "cors";
import authRouter from '../routes/authRouter.js';

const app = express();

app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());

const allowedOrigins = ['http://localhost:5173', 'http://localhost:5174'];
app.use(cors({
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Add auth routes
app.use('/marefiya/api', authRouter);
app.use('/marefiya/api/socialWorker', appointmentRouter); 
app.use('/marefiya/api/socialWorker', adoptiveParentCaseLogRouter); 
app.use('/marefiya/api/socialWorker', childCaseLogRouter); 
app.use('/marefiya/api/socialWorker', unifiedCaseLogRouter); // Add unified case log routes 

export default app;




