// mongodb+srv://<db_username>:<db_password>@financetracker.r8tl2hu.mongodb.net/
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import financialRecordsRouter from "./routes/financial-records.js";
import cors from "cors";

dotenv.config();


const app = express();
const PORT = process.env.PORT || 3001;
app.use(express.json());
app.use(cors());

const mongoURI = process.env.MONGOURI ;
mongoose.connect(mongoURI).then(()=>{
    console.log("Connected to MongoDB");
}).catch((error)=>{
    console.error("Error connecting to MongoDB:",error);
});


app.use("/financial-records", financialRecordsRouter);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});