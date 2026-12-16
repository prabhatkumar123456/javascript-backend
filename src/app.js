import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// Create the main Express application instance
const app = express();

// Configure CORS (Cross-Origin Resource Sharing) so only allowed frontend URLs can call this API
app.use(
  cors({
    // Read the allowed frontend URL (e.g., http://localhost:5173) from your .env file
    origin: process.env.CORS_ORIGIN,
    // Allow browsers to send and receive cookies and authorization headers across origins
    credentials: true,
  })
);

// Parse incoming JSON request bodies into req.body, blocking payloads larger than 15 KB
app.use(express.json({ limit: "15kb" }));

// Parse URL-encoded form data into req.body (extended: true supports nested objects/arrays)
app.use(express.urlencoded({ extended: true, limit: "15kb" }));

// Serve static files (images, PDFs, temporary uploads) directly from the "public" folder
app.use(express.static("public"));

// Parse the Cookie header on incoming requests and attach cookies to req.cookies
app.use(cookieParser());

// Export the configured app so index.js can attach listeners and start the server
export { app };
