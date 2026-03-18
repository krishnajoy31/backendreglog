import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import indexRouter from "./routes/route.js";

dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

// Database Connection

const db = mongoose.connect(process.env.MONGO_URI+process.env.DB_NAME);
db.then(() => {
  console.log("Connected to MongoDB");
}).catch((err) => {
  console.error("Error connecting to MongoDB:", err);
});

// Routes

app.use('/create',indexRouter );

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:3${PORT}`);
});