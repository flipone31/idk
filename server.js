const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const cors = require('cors');
const otpManager = require('./otpManager');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PUBLIC_DIR = path.join(__dirname, 'public');
app.use(express.static(PUBLIC_DIR));

app.post('/api/request-otp', async (req, res) => {
  try {
    const { username, contact, method } = req.body;
    if (!username) return res.status(400).json({ error: 'username is required' });

    const info = await otpManager.generateOTP(username, contact, method);
    res.json({ ok: true, info: info || 'otp generated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'internal' });
  }
});

app.post('/api/verify-otp', (req, res) => {
  const { username, otp } = req.body;
  if (!username || !otp) return res.status(400).json({ error: 'username and otp required' });

  const result = otpManager.verifyOTP(username, otp);
  if (result.ok) return res.json({ ok: true });
  return res.status(400).json(result);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`OTP Bank login demo running on http://localhost:${PORT}`);
});
