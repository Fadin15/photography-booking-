# Photography Booking Platform

A full-stack platform connecting clients and photographers through service discovery, booking workflows and payment integration.

## Features

- Client, photographer and administrator dashboards
- Registration and login
- Photography offerings and session-based booking workflows
- Razorpay payment integration with server-side HMAC signature verification
- Administrative management

## Stack

React, Vite, JavaScript, Node.js, Express, PostgreSQL, JWT and Razorpay.

## Architecture

The React frontend (clientA) communicates with the Express REST API (server), backed by PostgreSQL and Razorpay. The backend separates controllers, routes and authentication middleware.

| API prefix | Purpose |
|---|---|
| /api/auth | Authentication |
| /api/offerings | Service offerings |
| /api/bookings | Bookings |
| /api/admin | Administration |
| /api/payments | Payments |

## Local development

Install Node.js, npm and PostgreSQL.

```bash
git clone https://github.com/Fadin15/photography-booking-.git
cd photography-booking-/server
npm install
cp .env.example .env
```

Configure server/.env with DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, DB_NAME, JWT_SECRET, RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET. Use fresh credentials and Razorpay test mode.

Create a fresh development database, then run:

```bash
node initDb.js
npm run dev
```

In another terminal from the repository root:

```bash
cd clientA
npm install
npm run dev
```

The frontend API client targets http://localhost:5000/api.

## Security and status

Environment files are now ignored and replaced by safe templates. Previously exposed credentials must be rotated because old Git history is unchanged. Do not deploy publicly until addressed. Runtime and payment flows have not been independently verified; the server does not currently have a working automated test suite.

## Author

[Fadin](https://github.com/Fadin15)
