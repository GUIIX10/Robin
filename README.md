# SE2 Lab 4: CRUD API + MySQL + AI Integration

## Features
- Node.js + Express CRUD API
- MySQL integration
- AI-generated response stub
- Input validation
- Mood category field
- DELETE endpoint (extra credit)

## Folder Structure
```
api-server/
├── db.js
├── server.js
├── routes/
│   └── moods.js
├── services/
│   └── aiService.js
├── .env
└── .gitignore
```

## Setup
1. Install dependencies:
   ```powershell
   npm install express mysql2 cors dotenv axios
   ```
2. Configure `.env` with your MySQL credentials.
3. Create MySQL database and tables:
   ```sql
   CREATE DATABASE IF NOT EXISTS lab4;
   USE lab4;
   CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, full_name VARCHAR(255) NOT NULL);
   CREATE TABLE mood_entries (id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, mood_text TEXT NOT NULL, category VARCHAR(100), FOREIGN KEY (user_id) REFERENCES users(id));
   CREATE TABLE ai_responses (id INT AUTO_INCREMENT PRIMARY KEY, mood_entry_id INT NOT NULL, ai_message TEXT NOT NULL, FOREIGN KEY (mood_entry_id) REFERENCES mood_entries(id));
   ```
4. Start server:
   ```powershell
   node server.js
   ```

## API Endpoints
- `POST /api/moods` — Create mood
- `GET /api/moods` — List moods
- `DELETE /api/moods/:id` — Delete mood

## Testing
- Use PowerShell or curl for API requests.
- Verify DB with SQL queries.

## Extra Credit
- Input validation
- Mood category field
- DELETE endpoint

## Submission
- Take screenshots as described in lab instructions.
