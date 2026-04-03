const userModel= require('../models/user.model');
// this file has logic of all auth apis

const jwt= require('jsonwebtoken');
// go to jwt secrets.com to generate a secret key for signing the token
const bcrypt= require('bcryptjs');



async function registerUser(req, res){
  const { username, password, email, role = "user" } = req.body;
  const isUserPresent = await userModel.findOne({
    /*username: username,
        email: email,*/
    $or: [{ username: username }, { email: email }],
  });
  if (isUserPresent) {
    return res
      .status(409)
      .json({ message: "User with same username or email already exists" });
  }
  const hash= await bcrypt.hash(password, 10);
// hashing pswd by bcrypt. 10 is salt rounds, it means how many times the hashing process will be applied to the password. Higher the number, more secure but also more time consuming

  // CREATING USER
  const user = await userModel.create({
    username,
    email,
    password: hash,
    role,
  });
  const token = jwt.sign(
    {
      id: user._id,
      // TO GENERATE token use atleast one unique data
      role: user.role,
    },
    process.env.JWT_SECRET,
  );
  res.cookie("token", token);
  res.status(201).json({ message: "User registered successfully", 
    user:{
        id:user._id,
        username: user.username,
        email: user.email,
        role: user.role
    }
   });
}

// Developing feature to login either by uername and password or email and password



async function loginUser(req, res){

    const { username, email, password } = req.body;
    const user= await userModel.findOne({
        $or:[
            {username},   
            {email}
        ]
    })
    if(!user){
        return res.status(404).json({message: "User not found/Invalid credentials"});   
    }
    // checking password ...ie hashed one
    const isPasswordMatch= await bcrypt.compare(password, user.password);
    // bcrypt converts pswd entered by usr to hash and then compares it to the hash stored in database
    if(!isPasswordMatch){
        return res.status(404).json({message: "Invalid password"});   
    }
    // if psd is correct
    const token = jwt.sign(
        {
          id: user._id,
          role: user.role,
        },process.env.JWT_SECRET);
        res.cookie("token", token);
  res.status(200).json({ message: "User logged in successfully", 
    user:{
        id:user._id,    
        username: user.username,
        email: user.email,
        role: user.role
    }
   });
}

// CREATING API SO THAT ONLY ARTIST CAN POST MUSIC AND NORMAL USER CAN'T. so create anotehr music.routes.js i n routes folder


async  function logoutUser(req, res){
    res.clearCookie("token");
    res.status(200).json({message: "User logged out successfully"});
}
module.exports= {registerUser, loginUser, logoutUser};
/*
we have to check if user with same username/password exists or not
Eg 
USER 1: username= a , email = a@a.com
USER2: username= b , email = b@b.com
I can't create a user with username a and email a@a.com or username b and email b@b.com or 
username= a and email= b@b.com
USER 3: username= a, email= b@b.com -> X
The commented query will check if u=there is  username , email as given by the user in req.body
eg
req.body has 
usernaem= a and email=a@a.com
 query={
     username: username,
     email: email
 }
     so username= a and email=a@a.com
     so we get the user
     if
     query={
     username: b,
     email: b@b.com
     } them the func will find that user with username b and emal b@b.com
      BUT IF
      query={
      username: a,  
      email:b@b.com
      }
      THEN THE FUNC WON'T FIND ANY USER WITH USERNAME a AND EMAIL b@b.com
SO THE MODIFIED QUERY IS WRITTEN 
query={
$or:{
    username: a,
    email: b@b.com
}
}
 or operator will return user if any of the condition is satisfied
      
 TOKEN PART:-

# 🧠 The code

```js
const token = jwt.sign({
    id: user._id,
    role: user.role
}, process.env.JWT_SECRET);

# 🔑 What is happening here?

👉 You are creating a **JWT token (JSON Web Token)** using jsonwebtoken

# 📦 Think of JWT like:

> 🎫 A **digital ID card / ticket** for the user

After login/signup:

* Server gives this token
* User sends it in future requests
* Server verifies → “Yes, this user is valid”


## 1. `jwt.sign()`

👉 Function that **creates a token**

jwt.sign(payload, secret)


## 2. Payload (data inside token)

{
  id: user._id,
  role: user.role
}

👉 This is the **data you store inside token**

### In your case:

* `id` → unique user ID (VERY important)
* `role` → user or artist

👉 Used later for:

* authentication (who is user)
* authorization (what they can do)

## 3. `process.env.JWT_SECRET`

👉 This is a **secret key**

* Stored in `.env` file
👉 Used to:
* **sign the token**
* later **verify the token**

# 🔐 Why secret is important?

👉 Without correct secret:

* Token cannot be verified ❌
* Prevents hacking ✅
👉 It’s a long encoded string

# 🔄 Flow in real app

### 1. User logs in

```js
const token = jwt.sign(...)
```

### 2. Send token to frontend

```js
res.json({ token });
```

### 3. Frontend stores token

* localStorage / cookies

### 4. Future requests

```bash
Authorization: Bearer <token>
```
### 5. Backend verifies
```js
jwt.verify(token, process.env.JWT_SECRET)
```

# 🎯 Why you used `id` and `role`

✔ `id` → identify user
✔ `role` → check permissions

Example:

```js
if(user.role === "artist") {
   // allow upload music
}
// "token" → cookie name
  // token → value (your JWT)
  // Store this JWT token in the user’s browser as a cookie”
 
 HASHING-> 
 plain text-> hash
 but hash-> plain text is not possible
 passowrd is stored in hashed form in database for security reasons. If database is breachged then only hash is obtained to attacker but he can't generate password from hash
 use npm i bcrypt


 IN APIS REQUEST IN POSTMAN
 | URL part | Meaning  |
| -------- | -------- |
| `/api`   | backend  |
| `/auth`  | category |
| `/login` | action   |
we can write something else than api/auth but this is a standard
 */

/* LOGINUSER
req.body={
username:a,
email: undefined,
password: 1234
}
 query={
 $or:[
     {username: a},
     {email: undefined}
 ]
 }
 when this query , even if one condition is satisfied, it will return the user

 user1 
 username: a and email:a@a.com
 user 2: 
    username: b and email:  b@b.com

🔐 Login Token, Its Need, and Why It’s Created Again
A JWT token is generated after successful authentication to represent the user’s identity in a secure and compact form.
During registration, a token may be created to automatically log the user in immediately after account creation.
However, registration and login are separate processes:
Registration → creates a new account
Login → verifies existing credentials
A token is created again during login because login is a fresh authentication event where the system re-validates the user’s identity using email/username and password.
Tokens are not permanent; they may expire, be deleted from cookies, or become invalid, so a new token must be issued each time the user logs in.
Creating a new token ensures:
The session is fresh and valid
The system maintains security and correctness
Old or compromised tokens are not reused
🎯 Use of Token
The token is used to identify the user in subsequent requests without requiring them to send credentials again.
It is typically stored in:
Cookies
Authorization headers
In every protected request:
The token is sent to the server
The server verifies it using a secret key
The user is authenticated
The token can also carry information like:
User ID
Role (e.g., user or artist)
This enables authorization, allowing the system to control what actions a user can perform.
🧾 Final Conclusion

👉
A token is created during login to establish a new authenticated session, even if one was issued during registration, because login represents a fresh verification of user identity. The token is then used to securely identify and authorize the user in future requests without requiring repeated login.

    */