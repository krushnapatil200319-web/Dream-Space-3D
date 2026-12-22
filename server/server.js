require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const spaceRoutes = require('./routes/spaceRoutes');
const designRoutes = require('./routes/designRoutes');
const consultationRoutes = require('./routes/consultationRoutes');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'Dream Space 3D API' });
});

app.use('/api/auth', authRoutes);
app.use('/api/spaces', spaceRoutes);
app.use('/api/designs', designRoutes);
app.use('/api/consultations', consultationRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
});

const PORT = process.env.PORT || 5000;
// Listen only after MongoDB is connected, so "running" means the API can serve data.
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Dream Space 3D API running on http://localhost:${PORT}`));
});
