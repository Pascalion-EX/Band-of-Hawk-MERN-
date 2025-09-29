import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieparser from 'cookie-parser';
import connectDB from "./config/mongodb.js";
import authRouter from './routes/authRoutes.js';

const app = express();
const port = process.env.PORT || 4000
connectDB();

app.use(express.json());
app.use(cookieparser());
app.use(cors({Credentials: true}));

//ApI endpoints refer to Kerolos(Pascal) for any edits
app.get('/', (req,res)=> res.send("The Band remebers! THE BAND WILL BE BACK SOON"))
app.use('/api/auth', authRouter);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});