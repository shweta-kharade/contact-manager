import dotenv from "dotenv";
dotenv.config();
import express, { Router } from "express";
import cors from "cors";
import {connectDB} from "../src/config/db.js"
import contactRoutes from "./routes/contact.route.js"


const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

app.use(cors({
    origin: 'http://localhost:3001', // Allow frontend
    credentials: true
}));


// Custom JSON parser with error handling
app.use(express.json({
    verify: (req, res, buf) => {
        try {
            // Check if body is empty or null
            if (buf.length === 0) {
                req.body = {};
                return;
            }
            // Try to parse to validate JSON
            JSON.parse(buf.toString());
        } catch (e) {
            console.error('Invalid JSON received:', buf.toString());
            throw new Error('Invalid JSON format');
        }
    }
}));

app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/contacts', contactRoutes);

// Global error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    
    if (err instanceof SyntaxError && err.message.includes('JSON')) {
        return res.status(400).json({
            message: 'Invalid JSON format',
            error: err.message
        });
    }
    
    res.status(500).json({
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});

