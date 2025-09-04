import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db/conn.js";
import router from "./routes/User.js";
import foodRoute from "./routes/Food.js";

const port = process.env.PORT || 8080;

const app = express();
dotenv.config();
connectDB();

app.use(cors());
app.use(express.json());
app.use("/api", router);
app.use("/food", foodRoute);

app.listen(port, () => {
  console.log(`Server connected on port no ${port}`);
});
