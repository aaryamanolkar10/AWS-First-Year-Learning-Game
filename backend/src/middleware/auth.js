import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { refillHearts } from '../utils/gameRules.js';

export async function auth(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: 'Please log in' });
  }
  const user = await User.findById(payload.id);
  if (!user) return res.status(401).json({ message: 'Please log in' });
  refillHearts(user);
  req.user = user;
  next();
}
