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
- For production use, add persistent storage, stronger rate-limiting, CSRF protections, TLS, login sessions, and use verified SMS/email providers.

Deploying to Render.com (quick guide)

1. Push this repository to GitHub.
2. On Render (https://render.com) create a new "Web Service" and connect your GitHub repo.
	- Build Command: `npm install`
	- Start Command: `npm start`
	- Environment: `Node` (Render will use `package.json` and `engines` to pick Node version)
3. Add environment variables in the Render dashboard if you want real email sending (e.g. `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `FROM_EMAIL`).
4. If you prefer infra-as-code, you can add `render.yaml` (included) to your repo and enable it when creating the service.

Render-specific notes:
- The app listens on `process.env.PORT` (already configured in `server.js`).
- Ensure you do not commit real SMTP credentials; set them via the Render dashboard.

