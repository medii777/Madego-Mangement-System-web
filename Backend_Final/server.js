import express from 'express'; 
import dotenv from 'dotenv'; 
import connectDB from "./config/connectDB.js"; 
import bodyParser from 'body-parser';
import orphanageManagerApp from './app/orphanageManagerApp.js';
import socialWorkerApp from './app/socialWorkerApp.js'; 
import systemAdminApp from './app/systemAdminApp.js';
import {v2 as cloudinary} from 'cloudinary';
import staffRouter from './routes/systemAdmin/staffRouter.js';
import { getChildProfile } from './controllers/orphanageManager/childProfileController.js';
import cors from 'cors';
import authRouter from "./routes/authRouter.js";

dotenv.config();
connectDB();

const app = express();
const PORT = 3000; // Auth server port
const PORT1 = process.env.ORPHANAGE_MANAGER_PORT || 3008;
const PORT2 = process.env.SOCIAL_WORKER_PORT || 3006;
const PORT3 = process.env.SYSTEM_ADMIN_PORT || 3007;

// CORS configuration
const allowedOrigins = ['http://localhost:5173', 'http://localhost:5174'];
const corsOptions = {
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
};

// Apply middleware to main app
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors(corsOptions));

// Mount auth routes on the main app
app.use('/marefiya/api', authRouter);

// Mount social worker routes on the main app
app.use('/marefiya/api/socialWorker', socialWorkerApp);

// Add a test route
app.get('/marefiya/api/test', (req, res) => {
  res.json({ message: 'Test route is working!' });
});

// Add children endpoint to main server
app.get('/marefiya/api/children', getChildProfile);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal Server Error', details: err.message });
});

// Start auth server
const authServer = app.listen(PORT, '0.0.0.0', () => {
  console.log(`AUTH_SERVER running on port ${PORT}`);
});

authServer.on('error', (err) => {
  console.error('Auth server error:', err);
});

// Start other servers
orphanageManagerApp.listen(PORT1, '0.0.0.0', () => { 
  console.log(`MAREFIYA_ORPHANAGE_MANAGER PORT ${PORT1}...`); 
});

socialWorkerApp.listen(PORT2, '0.0.0.0', () => { 
  console.log(`MAREFIYA_SOCIAL_WORKER PORT ${PORT2}...`); 
});

systemAdminApp.listen(PORT3, '0.0.0.0', () => { 
  console.log(`MAREFIYA_SYSTEM_ADMIN PORT ${PORT3}...`); 
});
