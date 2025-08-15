import express, { request } from "express"
import dotenv from "dotenv"
import { connectDB } from "./config/db.js"
import productRoutes from './routes/product.routes.js'

dotenv.config();

const app = express()

app.use(express.json());
app.use('/api/products',productRoutes);

const port = process.env.PORT||8000;


app.listen(port,()=>{
    connectDB();
    console.log(`Server is started at https://localhost:${port}`);
})
