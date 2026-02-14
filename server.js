import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import moodRoutes from "./routes/moods.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/moods", moodRoutes);

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running on port", process.env.PORT || 3000);
});DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=lab4
PORT=3000