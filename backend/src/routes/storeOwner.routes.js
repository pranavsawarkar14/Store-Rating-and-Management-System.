import express from 'express';
import { getDashboard, changePassword } from '../controllers/storeOwnerController.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { requireStoreOwner } from '../middleware/role.middleware.js';
import { handleValidationErrors } from '../validators/validation.js';
import { body } from 'express-validator';

const router = express.Router();

// Apply auth and store owner middleware to all routes
router.use(authMiddleware, requireStoreOwner);

// GET /api/store-owner/dashboard
router.get('/dashboard', getDashboard);

// PUT /api/store-owner/password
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
