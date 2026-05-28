import express from 'express';
import bodyParser from 'body-parser';
import childProfileRouter from '../routes/orphanageManager/childProfileRouter.js'; 
import adoptiveParentRouter from '../routes/orphanageManager/adoptiveparentRouter.js';
import caseRouter from '../routes/orphanageManager/caseRouter.js'; 
import cors from "cors";

const allowedOrigins = ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'];

const app = express();

app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());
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

app.use('/', childProfileRouter);
app.use('/', caseRouter);
app.use('/', adoptiveParentRouter);

export default app;
