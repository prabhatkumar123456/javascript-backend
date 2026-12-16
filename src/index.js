//IMPORTING DOTENV AND CONNECTING TO DATABASE
import dotenv from "dotenv";
import connectDB from "./db/index.js";
import { app } from "./app.js";

//DOTENV CONFIGURATION
dotenv.config({ path: "./.env" });

// Define the port from environment variables, falling back to 8000 if not set
const PORT = process.env.PORT || 8000;

// Connect to MongoDB first before starting the Express server
connectDB()
  .then(() => {
    // Listen for any Express app-level errors (e.g., port already in use, server initialization failure)
    // Placed before app.listen() so the error listener is active as the server starts
    app.on("error", (error) => {
      console.error("EXPRESS SERVER ERROR: ", error);
      throw error;
    });

    // Start listening for incoming HTTP requests once the database connection succeeds
    app.listen(PORT, () => {
      console.log(`Server is running at port : ${PORT}`);
    });
  })
  .catch((err) => {
    // Handle errors if the initial MongoDB connection fails
    console.log("MongoDB connection failed !!! ", err);
  });
