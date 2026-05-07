const express = require('express');
const authController = require('../controllers/authController');
const { validateRegisterUser, validateLoginUser } = require('../middleware/userValidation.js');

const router = express.Router();
// Registration route)

router.post('/register',validateRegisterUser, authController.register);
// Login route
router.post('/login',validateLoginUser,authController.login);
module.exports = router;
