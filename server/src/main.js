import express from 'express';
import dotenv from 'dotenv';
const app = express();

dotenv.config();


app.listen(process.env.PORT, () => {
    console.log(`Server Running on PORT : http://localhost:${process.env.PORT}/`);
})