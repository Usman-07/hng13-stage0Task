HNG — Stage 0 Task: Dynamic Profile Endpointy
Overview

This project implements a simple RESTful API that returns personal profile information along with a random cat fact fetched from an external API.
It was built as part of the Backend Wizards Internship (Stage 0).

Features

GET endpoint /me that returns:

-- Static profile data (name, email, stack)

-- Dynamic timestamp (UTC, ISO 8601 format)

-- Dynamic cat fact (fetched from Cat Facts API)

Handles errors gracefully

Implements rate limiting for public safety

Uses best practices with environment variables and CORS enabled

Tech Stack

-- Node.js

-- Express.js

-- Axios

-- dotenv

-- CORS

-- express-rate-limit

Setup Instructions

-- Clone the Repository
git clone https://github.com/<clone-repo>.git
cd backend-wizards-stage0

-- Install Dependencies
npm install

-- Create a .env File
PORT=3000
CAT_API_URL=https://catfact.ninja/fact

-- Start the Server
node index.js