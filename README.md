# Expense Tracker (MERN)

## Requirements
Node.js 20 or newer, and a free MongoDB Atlas account.

## 1. Set up MongoDB Atlas
1. Create a free cluster at mongodb.com/atlas.
2. Database Access: add a database user with a password.
3. Network Access: add your current IP address.
4. Connect > Drivers: copy the connection string and add `/expense_tracker` before the `?`.

## 2. Backend
    cd backend
    npm install
    cp .env.example .env     # Windows: copy .env.example .env
    npm run dev

Edit `.env` before the last command:
- `PORT`: API port (5000; on macOS use 5001 if AirPlay occupies 5000, and update the frontend URL)
- `MONGO_URI`: your Atlas string. URL-encode special characters in the password (`@` becomes `%40`)
- `JWT_SECRET`: a long random string. Generate one: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- `CLIENT_URL`: the frontend address, used by CORS

## 3. Frontend (second terminal)
    cd frontend
    npm install
    cp .env.example .env
    npm run dev .

Open http://localhost:5173. Never commit `.env` files.

Dependencies: express, mongoose, bcrypt, jsonwebtoken, cors, dotenv (backend); react, react-dom, react-router-dom, axios, vite, @vitejs/plugin-react (frontend).

## API
| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | name, email, password |
| POST | /api/auth/login | email, password |
| GET | /api/transactions | list your transactions |
| POST | /api/transactions | add |
| PUT | /api/transactions/:id | edit |
| DELETE | /api/transactions/:id | delete |

Transaction routes need the header `Authorization: Bearer <token>`.

## Explaining it in your presentation
1. Register: the password is hashed with bcrypt; only the hash is stored.
2. Login: the server returns a JWT, which React keeps in localStorage.
3. Each request: Axios attaches the token and `middleware/auth.js` verifies it.
4. Privacy: every database query filters by the logged-in user's ID.
5. Totals: React calculates them from the transaction list.

Limitation to mention: localStorage is simple but readable by injected scripts; HttpOnly cookies are a safer choice for production.

Change the `$` in `components/Summary.jsx` to use another currency.
