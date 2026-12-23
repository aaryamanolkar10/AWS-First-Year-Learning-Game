import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import gameRoutes from './routes/game.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api', gameRoutes);

app.use((err, req, res, next) => {
  if (err.name === 'VersionError' || err.code === 11000) {
    return res.status(409).json({ message: 'Conflict, please try again' });
  }
  console.error(err);
  res.status(err.status || 500).json({ message: 'Something went wrong' });
});

export default app;
