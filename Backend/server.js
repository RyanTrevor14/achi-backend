require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require("./config/db");

const app = express();

// 1. Connect to Database
connectDB();

// 2. Middleware
app.use(cors()); 
app.use(express.json());

// 3. Routes
const songsRoute = require('./routes/songs');
app.use('/api/songs', songsRoute);

// 4. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));