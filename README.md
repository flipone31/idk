# OTP Bank Login (demo)

This is a minimal demo of an OTP-based bank login flow. It is intended for learning and local testing only — do not use as-is in production.

Files created:
- `server.js` — Express.js server with two API endpoints
- `otpManager.js` — OTP generation, in-memory store, optional email sending using `nodemailer`
- `public/` — static frontend (`index.html`, `verify.html`, `app.js`, `style.css`)
- `.env.example` — example environment variables

Quick start (PowerShell):

```powershell
cd "c:\Users\User\Documents\otp"
npm install
# copy .env.example to .env and edit if you want real email sending
cp .env.example .env
# Start server
npm start
```

Usage:
- Open `http://localhost:3000/` to request an OTP (it will be printed to the server console unless SMTP is configured).
- Open `http://localhost:3000/verify.html` to submit the OTP and complete the demo login.

Notes and next steps:
- This demo stores OTPs in memory and is not persistent — restarting the server clears OTPs.
- For production use, add persistent storage, stronger rate-limiting, CSRF protections, TLS, login sessions, and use verified SMS/email providers.
