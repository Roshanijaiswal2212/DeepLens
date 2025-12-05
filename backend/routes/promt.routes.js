import express from 'express';
import { sendPromt } from '../controller/promt.controller.js';
import { verifyUser } from '../middleware/auth.middleware.js';

const router = express.Router();

// 🧠 Route: Send Prompt to AI (Protected)
router.post('/promt', verifyUser, sendPromt);

export default router;