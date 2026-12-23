import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { publicUser } from '../utils/gameRules.js';

const router = Router();

const makeToken = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

router.post('/register', async (req, res) => {
  const { name, studentId, password } = req.body ?? {};
  if (!name || !studentId || !password || String(password).length < 6) {
    return res.status(400).json({ message: 'Name, student ID and a 6+ character password are required' });
  }
  if (await User.exists({ studentId: String(studentId).trim() })) {
    return res.status(409).json({ message: 'Student ID already registered' });
  }
  const passwordHash = await bcrypt.hash(String(password), 10);
  const user = await User.create({ name, studentId: String(studentId), passwordHash });
  res.status(201).json({ token: makeToken(user), user: publicUser(user) });
});

router.post('/login', async (req, res) => {
  const { studentId, password } = req.body ?? {};
  const user = await User.findOne({ studentId: String(studentId ?? '').trim() });
  if (!user || !(await bcrypt.compare(String(password ?? ''), user.passwordHash))) {
    return res.status(401).json({ message: 'Wrong student ID or password' });
  }
  res.json({ token: makeToken(user), user: publicUser(user) });
});

export default router;
