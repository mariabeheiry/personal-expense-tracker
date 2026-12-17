# Personal Expense Tracker API

A REST API built with Node.js, Express, MongoDB, and Mongoose. It supports account registration and login with JWT authentication, profile management, and expense CRUD with per-user ownership enforcement.

## Requirements

- Node.js and npm
- MongoDB Community Server running locally (default connection: `mongodb://127.0.0.1:27017`)

## Setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` and set a private `JWT_SECRET` value. Adjust `PORT` or `MONGODB_URL` if needed.
3. Start MongoDB Community Server.
4. Start the API:

   ```sh
   npm run dev
   ```

   The API listens on `http://localhost:3000` by default.

## Authentication

Send the JWT returned by sign-up or login with protected requests:

```text
Authorization: Bearer <token>
```

The user object in JSON responses omits the password hash and active token list. The top-level token returned by sign-up/login is the credential for the current session.

## Endpoints

### Users

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/users` | Public | Create an account and return a session token |
| POST | `/login` | Public | Verify credentials and return a session token |
| GET | `/profile` | Authenticated | Get the signed-in user profile |
| PATCH | `/profile` | Authenticated | Update username, age, monthly budget, or password |
| DELETE | `/profile` | Authenticated | Delete the signed-in user |
| DELETE | `/logout` | Authenticated | Revoke the current session token |
| DELETE | `/logoutAll` | Authenticated | Revoke all session tokens for the user |

### Expenses

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/expenses` | Authenticated | Create an expense owned by the signed-in user |
| GET | `/expenses` | Authenticated | List that user's expenses |
| GET | `/expenses/:id` | Authenticated | Get one owned expense (404 if absent or not owned) |
| PATCH | `/expenses/:id` | Authenticated | Update allowed fields on an owned expense |
| DELETE | `/expenses/:id` | Authenticated | Delete an owned expense |

Expense categories: `food`, `transport`, `bills`, `shopping`, `other`. Amounts must be greater than zero; titles must be at least three characters.

## Testing

Use Postman or Thunder Client. Register two separate accounts, create at least two expenses as one account, and verify the other account receives 404 when trying to read, update, or delete those expenses. Also verify password/token fields are omitted from the user object, password updates allow login with the new password, `/logout` revokes one token, and `/logoutAll` revokes all tokens.
