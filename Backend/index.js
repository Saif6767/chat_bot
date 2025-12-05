import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import chatbotRoutes from './routes/chatbot.route.js';
import cors from 'cors';
import authRoutes from './routes/auth.route.js';


const app = express();
dotenv.config();

const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Database connection 
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});

// Define Routes
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/auth', authRoutes);


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});