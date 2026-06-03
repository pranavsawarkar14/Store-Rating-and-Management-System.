import express from 'express';
import { register, login } from '../controllers/authController.js';
import {
  nameValidation,
  emailValidation,
  passwordValidation,
  addressValidation,
  handleValidationErrors,
} from '../validators/validation.js';

const router = express.Router();

// POST /api/auth/register
router.post(
  '/register',
  [nameValidation, emailValidation, passwordValidation, addressValidation, handleValidationErrors],
  register
);

// POST /api/auth/login
router.post(
  '/login',
  [emailValidation, passwordValidation, handleValidationErrors],
  login
);

export default router;
