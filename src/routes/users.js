const express = require('express');
const router = express.Router();
const controller = require('../controllers/userController');
const { validateCreate, validateUpdate } = require('../validators/userValidator');
const { validationResult } = require('express-validator');

// simple middleware to send validation errors
const sendValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array().map(e => ({ msg: e.msg, param: e.param })) });
  }
  next();
};

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', validateCreate, sendValidation, controller.create);
router.put('/:id', validateUpdate, sendValidation, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
