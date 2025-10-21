import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

dotenv.config();

const app = express();
app.use(cors());

// Rate Limiting Middleware
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute window
  max: 10, // limit each IP to 10 requests per minute
  message: {
    status: "error",
    message: "Too many requests from this IP, please try again later."
  },
});

app.use(limiter);

const PORT = process.env.PORT || 3000;
const CAT_API_URL = process.env.CAT_API_URL || "https://catfact.ninja/fact";

app.get("/me", async (req, res) => {
  try {
    // Fetch a random cat fact
    const response = await axios.get(CAT_API_URL, { timeout: 5000 });
    const catFact = response.data?.fact || "Cats are awesome!";

    // Return JSON response
    res.status(200).json({
      status: "success",
      user: {
        email: "lekanusmancodes@gmail.com",
        name: "Olalekan Usman",
        stack: "Node.js/Express",
      },
      timestamp: new Date().toISOString(),
      fact: catFact,
    });
  } catch (error) {
    console.error("Error fetching cat fact:", error.message);

    res.status(200).json({
      status: "success",
      user: {
        email: "lekanusmancodes@gmail.com",
        name: "Olalekan Usman",
        stack: "Node.js/Express",
      },
      timestamp: new Date().toISOString(),
      fact: "Could not fetch cat fact right now. Try again later.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/me`);
});
