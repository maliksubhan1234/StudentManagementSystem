# Simple Student Management API (Express CRUD)

Built a quick lightweight REST API using Node.js and Express to handle basic student profiles. Data stays persistent by reading/writing directly to a local JSON file using the built-in `fs` module, avoiding the overhead of setting up a database for a fresh project. 

It handles proper HTTP statuses, basic input validation, and full try-catch safety so the server won't crash on bad requests.

## Tech Used
* Node.js (v22+)
* Express.js
* Dotenv & Nodemon

## Quick Setup

1. **Install dependencies:**
   ```bash
   npm install