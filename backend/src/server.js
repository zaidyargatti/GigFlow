import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import DBConnect from './config/db.js';

DBConnect()

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`Server is running on PORT http://localhost:${PORT}`);
})