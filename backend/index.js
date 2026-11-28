import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import route from './routes/userRoute.js';
import cors from 'cors';

const app = express();
app.use(bodyParser.json());
app.use(cors());
dotenv.config();

mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
        console.log("DB connected successfully.");
        app.listen(process.env.PORT || 8000, ()=>{
            console.log(`Server is running on http://localhost:${process.env.PORT}`)
        });
        
    })
    .catch((error) => console.log("Error for DB connection: ",error));

app.use("/api", route);