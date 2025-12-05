import express from 'express';
import { login, logout, signup } from '../controller/user.controller.js';

const router = express.Router();

// 📝 Route: User Signup
router.post('/signup', (req, res, next) => {
  console.log("📥 Received signup:", req.body);
  signup(req, res, next);
});

// 🔐 Route: User Login
router.post('/login', login);

// 🚪 Route: User Logout
router.get('/logout', logout);

export default router;