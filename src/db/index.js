//IMPORTING MONGOOSE  FROM MANGOOSE AND DB_NAME FROM CONSTANTS.JS FILE
import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

//FUNCTION TO CONNECT TO DATABASE
const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log(
      `\n MongoDB Connected !! DB HOST: ${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.log("MONGODB CONNECTION FAILED", error);
    process.exit(1);
  }
};

export default connectDB;
