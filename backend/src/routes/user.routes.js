import express from 'express';
import {
  getStoresWithRatings,
  submitRating,
  updateRating,
  changePassword,
} from '../controllers/userController.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { requireUser } from '../middleware/role.middleware.js';
import {
  ratingValidation,
  passwordValidation,
  handleValidationErrors,
} from '../validators/validation.js';
import { body } from 'express-validator';

const router = express.Router();

// Apply auth and user middleware to all routes
router.use(authMiddleware, requireUser);

// GET /api/user/stores
router.get('/stores', getStoresWithRatings);

// POST /api/user/ratings
router.post(
  '/ratings',
  [
    body('store_id').notEmpty().isInt().withMessage('Store ID is required and must be an integer'),
    ratingValidation,
    handleValidationErrors,
  ],
  submitRating
);

// PUT /api/user/ratings/:storeId
router.put(
  '/ratings/:storeId',
  [ratingValidation, handleValidationErrors],
  updateRating
);

// PUT /api/user/password
router.put(
  '/password',
  [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword')
      .notEmpty()
      .withMessage('New password is required')
      .isLength({ min: 8, max: 16 })
      .withMessage('New password must be between 8 and 16 characters')
      .custom((value) => {
        if (!/[A-Z]/.test(value)) {
          throw new Error('New password must contain at least one uppercase letter');
        }
        if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value)) {
          throw new Error('New password must contain at least one special character');
        }
        return true;
      }),
    handleValidationErrors,
  ],
  changePassword
);

export default router;
