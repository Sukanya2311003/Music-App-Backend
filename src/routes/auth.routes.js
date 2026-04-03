const express= require('express');
const authController= require('../controllers/auth.controller');    
const router= express.Router();


// creating register api
router.post('/register' ,authController.registerUser);
// logic of registering a user will go in controllers. Controllers folder has auth.controller.js file which has function registerUser having logic.

router.post('/login', authController.loginUser);
router.post('/logout', authController.logoutUser);
/*in production level we use token blackilisting for logut so that same token cannot be used after logout by someone else. But here we are just clearing the cookie to logout the user.✅ Token Blacklisting (JWT)
Token blacklisting is a technique used to invalidate a JWT before its expiration time.
Normally, JWT is stateless, meaning once a token is issued, the server does not store it and cannot directly revoke it.
To solve this, we maintain a blacklist (a database or cache like Redis) where invalid or logged-out tokens are stored.
When a user logs out, their JWT token is added to the blacklist.
For every incoming request, the server:
First verifies the token
Then checks if the token exists in the blacklist
If the token is found in the blacklist:
The request is rejected
User is treated as unauthorized
If the token is not in the blacklist:
The request is allowed
*/

module.exports= router;