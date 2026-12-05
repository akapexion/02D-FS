import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'
import connectDB from './config/db.js';
import feedbackRoute from './routes/feedbackRoutes.js';
const app = express();

dotenv.config();

connectDB();

app.use(cors());
app.use(express.json());
app.use(feedbackRoute);


app.listen(process.env.PORT, () => {
    console.log(`Server Running on PORT : http://localhost:${process.env.PORT}/`);
})