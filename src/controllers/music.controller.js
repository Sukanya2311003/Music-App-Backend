const musicModel= require("../models/music.model");
// only artist user can create a music using this logic
/*any req comiung to createMusic: we check token whether it contains id and role= "
artist" . 
*/
// create storageservice.js for uploading music file to imagekit

const {uploadFile}= require("../services/storage.service");
const jwt = require("jsonwebtoken");


async function createMusic(req, res){

const token= req.cookies.token;
if(!token){
    return res.status(401).json({message: "Unauthorized"});
}
// if we get token from req
let decoded;
try{
    decoded= jwt.verify(token, process.env.JWT_SECRET);
    if(decoded.role !== "artist"){
        return res.status(403).json({message: "You don't have access to create music"});
    }

    // if token is correct then store the details in variable decoded

}
catch(err){
    return res.status(401).json({message: "Unauthorized"});
    // if wrong token sent
}
    // this part says that if token is correct then it will send the details / data of user and if wrong then it will send error

    const {title}= req.body;
    const file= req.file;

    const result= await uploadFile(file.buffer.toString("base64"));
    const music= await musicModel.create({
        uri: result.url,
        title,
        artist: decoded.id,
    })
    res.status(201).json({message: "Music created successfully", music:
        {
            id: music._id,
            title: music.title,
            uri: music.uri,
            artist: music.artist,
        }
    });

}

module.exports= {createMusic};


/*
Full flow (very important)
User logs in → gets token
Sends request with:
file
title
token
Backend:
verifies token → gets user ID
uploads file → gets URL
reads title from body
👉 Base64 = a way to convert binary data (like files) into text


Here’s your code explained 

---

## 🎵 Create Music API — Explanation

1. The function `createMusic` is an **API used to upload and store a new music file** in the database.

2. First, it extracts the **JWT token from cookies** using:

```js
const token = req.cookies.token;
```

3. If the token is not present, the request is rejected with:
   👉 **401 Unauthorized**, meaning the user is not logged in.

---

4. Inside the `try` block, the token is **verified using the secret key**:

```js
jwt.verify(token, process.env.JWT_SECRET);
```

5. If the token is valid, it returns the **decoded user data** (like `id` and `role`).

---

6. Then it checks:

```js
if(decoded.role !== "artist")
```

👉 Only users with role **"artist"** are allowed to upload music.
👉 If not, it returns **403 Forbidden** (no permission).

---

7. If token verification fails (invalid/expired), control goes to `catch` block:
   👉 Returns **401 Unauthorized**

---

8. After successful authentication and authorization:

* It extracts:

```js
const { title } = req.body;
const file = req.file;
```

👉 `title` = name of song
👉 `file` = uploaded music file

---

9. The file is uploaded to storage (like ImageKit):

```js
const result = await uploadFile(file.buffer.toString("base64"));
```

👉 Converts file to base64 and uploads it
👉 Gets a **URL (uri)** in return

---

10. Then a new music document is created in database:

```js
await musicModel.create({
  uri: result.url,
  title,
  artist: decoded.id
});
```

👉 Stores:

* song URL
* title
* artist ID (user who uploaded)

---

11. Finally, a **201 Created response** is sent:

```js
res.status(201).json({...});
```

👉 Returns:

* success message
* music details

3. Where does title come from?
const { title } = req.body;

👉 Comes from Postman request body
👉
**This API verifies the user using JWT, ensures only artists can upload music, uploads the file to storage, saves its URL and details in the database, and returns a success response.**


*/