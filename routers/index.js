import express from 'express';
import { login } from '../controller/auth.js';
const router = express.Router();
// plug in all routes
router.get('/profile', (req, res) => {
  res.status(200).json({
    message: 'Profile page',
    user: req.session.user,
  });
});
// logout

router.post('/login', login);
router.get('/logout', (req, res) => {
  if (!req.session) return res.status(200).json({ message: 'Logged out' });
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ message: 'Logout failed' });
    res.status(200).json({ message: 'Logged out' });
  });
});
export { router };
