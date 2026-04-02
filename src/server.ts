import app from "./app";
import connectDB from "./config/db";
import dotenv from "dotenv";

 dotenv.config();
const PORT = 5000;

async function start() {
  await connectDB();
 
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start();