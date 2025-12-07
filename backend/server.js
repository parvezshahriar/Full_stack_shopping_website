import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import productRoute from './routes/productRoute.js';
import {sql} from './config/db.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());//for parsing application/json
app.use(cors());//for handling CORS

app.use(helmet());//for security
app.use(morgan("dev"));//for logging

app.use("/api/products",productRoute);

async function  initDB(){
 try{
    await sql`CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        image VARCHAR(255) NOT NULL,
        price NUMERIC(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`;
    console.log("Database Initialized");
 }
    catch(error){console.log('Error initDB:',error);}
}

initDB().then(()=>{
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    }); 
});


