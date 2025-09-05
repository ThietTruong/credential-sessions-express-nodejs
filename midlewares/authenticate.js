import 'dotenv/config';
import session from 'express-session';
import { redisStore, APP_NAME, app } from '../index.js';
// Configure session middleware

export const authenticate = (req, res, next) => {
  if (req.url === '/login' || req.url === '/') {
    return next();
  }
  if (req.session && req.session.user) {
    return next();
  }
  return res.status(401).json({ message: 'Unauthorized' });
};
