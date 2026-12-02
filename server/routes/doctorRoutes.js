import express from 'express';
import { getDoctors, getDoctorById } from '../controllers/doctorControlller.js'
import { getDoctorTokens } from '../controllers/tokenController.js';

const router = express.Router();

router.get('/', getDoctors);
router.get('/:id', getDoctorById);
router.get('/:id/tokens', getDoctorTokens);

export default router;