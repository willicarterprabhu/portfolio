import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  // Simulate processing time
  setTimeout(() => {
    console.log(`[Contact Form] Received message from ${name} (${email}):`);
    console.log(message);
    console.log('---');
    
    // In a real app, integrate Nodemailer or DB saving here
    res.status(200).json({ success: true, message: 'Message successfully processed!' });
  }, 1000);
});

app.listen(PORT, () => {
  console.log(`Express contact API running on http://localhost:${PORT}`);
});
