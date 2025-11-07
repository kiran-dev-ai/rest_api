const { body } = require('express-validator');

exports.validateCreate = [
  body('name').isString().trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('age').optional().isInt({ min: 0 }).withMessage('Age must be a non-negative integer'),
  body('position').optional().isString().trim()
];

exports.validateUpdate = [
  body('name').optional().isString().trim().notEmpty().withMessage('Name must not be empty'),
  body('email').optional().isEmail().withMessage('Must be a valid email').normalizeEmail(),
  body('age').optional().isInt({ min: 0 }).withMessage('Age must be a non-negative integer'),
  body('position').optional().isString().trim()
];
