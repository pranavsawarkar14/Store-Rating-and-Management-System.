import { body, validationResult } from 'express-validator';

// Validation chains
export const nameValidation = body('name')
  .trim()
  .notEmpty()
  .withMessage('Name is required')
  .isLength({ min: 20, max: 60 })
  .withMessage('Name must be between 20 and 60 characters');

export const emailValidation = body('email')
  .trim()
  .notEmpty()
  .withMessage('Email is required')
  .isEmail()
  .withMessage('Must be a valid email address')
  .normalizeEmail();

export const passwordValidation = body('password')
  .notEmpty()
  .withMessage('Password is required')
  .isLength({ min: 8, max: 16 })
  .withMessage('Password must be between 8 and 16 characters')
  .custom((value) => {
    if (!/[A-Z]/.test(value)) {
      throw new Error('Password must contain at least one uppercase letter');
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value)) {
      throw new Error('Password must contain at least one special character');
    }
    return true;
  });

export const addressValidation = body('address')
  .optional()
  .trim()
  .isLength({ max: 400 })
  .withMessage('Address must not exceed 400 characters');

export const ratingValidation = body('rating')
  .notEmpty()
  .withMessage('Rating is required')
  .isInt({ min: 1, max: 5 })
  .withMessage('Rating must be an integer between 1 and 5');

export const roleValidation = body('role')
  .optional()
  .isIn(['admin', 'user', 'store_owner'])
  .withMessage('Role must be admin, user, or store_owner');

// Middleware to handle validation errors
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      message: 'Validation failed',
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};
