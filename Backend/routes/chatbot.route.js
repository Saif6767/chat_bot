import express from 'express';
import { Messsage } from '../controllers/chatbot.message.js';

const router = express.Router();

router.post('/message', Messsage);

export default router;