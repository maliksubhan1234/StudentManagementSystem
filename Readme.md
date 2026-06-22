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
Configure Environment Variables:
Create a .env file in the root directory and specify your port:

Code snippet
PORT=8000
**Important Note on Nodemon:**
Since the app writes data directly to data/studentData.json, Nodemon will try to restart the server every time a student is added/updated/deleted. To prevent this loop, make sure nodemon.json is present in the root folder with this ignore rule:

**JSON**
{
  "ignore": ["data/*.json"]
}
**Run Server:**

Bash
npm run dev
Routes & Endpoints
Base URL: http://localhost:8000/api/v0/student

GET /getstudent/:id -> Fetches a student profile. Returns 400 if the ID doesn't match any record.

POST /createstudent -> Adds a new student. Expects id, name, and age in JSON body. Throws 400 if any field is missing or if the ID is a duplicate.

PUT /updatestudent/:id -> Updates existing student fields (name or age) selectively.

DELETE /deletestudent/:id -> Removes a student by ID and overwrites the JSON file.

Sample Payload for POST / PUT (raw JSON)
JSON
{
  "id": 3,
  "name": "Zain",
  "age": 22
}
**Responses Structure**
Success State
JSON
{
  "success": true,
  "message": "Student Created Successfully",
  "student": { "id": 3, "name": "Zain", "age": 22 }
}
**Error State**
JSON
{
  "success": false,
  "message": "Student Already Exists"
}