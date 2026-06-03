import express from 'express';
import {
  getDashboard,
  createUser,
  getAllUsers,
  getUserById,
  getAllStores,
  createStore,
} from '../controllers/adminController.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { requireAdmin } from '../middleware/role.middleware.js';
import {
  nameValidation,
  emailValidation,
  passwordValidation,
  addressValidation,
  roleValidation,
  handleValidationErrors,
} from '../validators/validation.js';
import { body } from 'express-validator';

const router = express.Router();

// Apply auth and admin middleware to all routes
router.use(authMiddleware, requireAdmin);

// GET /api/admin/dashboard
router.get('/dashboard', getDashboard);

// POST /api/admin/users
router.post(
  '/users',
  [
    nameValidation,
    emailValidation,
    passwordValidation,
    addressValidation,
    roleValidation,
    handleValidationErrors,
  ],
  createUser
);

// GET /api/admin/users
router.get('/users', getAllUsers);

// GET /api/admin/users/:id
router.get('/users/:id', getUserById);

// GET /api/admin/stores
router.get('/stores', getAllStores);

// POST /api/admin/stores
router.post(
  '/stores',
  [
    body('name').trim().notEmpty().withMessage('Store name is required'),
    body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('address').optional().trim().isLength({ max: 400 }),
    body('owner_id').optional().isInt().withMessage('Owner ID must be an integer'),
    handleValidationErrors,
  ],
  createStore
);

export default router;
