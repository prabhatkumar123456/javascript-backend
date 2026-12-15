//IMPORTING DOTENV AND CONNECTING TO DATABASE
import dotenv from "dotenv";
import connectDB from "./db/index.js";
//DOTENV CONFIGURATION
dotenv.config({ path: "./.env" });
//CONNECTING TO DATABASE BY LOADING THE FUNCTION FROM DB FOLDER IN INDEX.JS FILE
connectDB();
