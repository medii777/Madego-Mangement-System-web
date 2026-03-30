import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Test route
app.get('/test', (req, res) => {
  res.json({ message: 'Test server is working!' });
});

// Auth test route
app.post('/marefiya/api/auth/login', (req, res) => {
  console.log('Login attempt:', req.body);
  res.json({ success: true, message: 'Login endpoint reached!' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Test server running on port ${PORT}`);
});
