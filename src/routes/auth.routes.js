const express= require('express');
const authController= require('../controllers/auth.controller');    
const router= express.Router();


// creating register api
router.post('/register' ,authController.registerUser);
// logic of registering a user will go in controllers. Controllers folder has auth.controller.js file which has function registerUser having logic.

router.post('/login', authController.loginUser);

module.exports= router;