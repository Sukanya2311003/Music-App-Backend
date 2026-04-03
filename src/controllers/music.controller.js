const musicModel= require("../models/music.model");
const User = require("../models/user.model");
// only artist user can create a music using this logic
/*any req comiung to createMusic: we check token whether it contains id and role= "
artist" . 
*/
// create storageservice.js for uploading music file to imagekit

const albumModel= require("../models/album.model");
const {uploadFile}= require("../services/storage.service");
const jwt = require("jsonwebtoken");


async function createMusic(req, res){

// const token= req.cookies.token;
// if(!token){
//     return res.status(401).json({message: "Unauthorized"});
// }
// // if we get token from req
// let decoded;
// try{
//     decoded= jwt.verify(token, process.env.JWT_SECRET);
//     if(decoded.role !== "artist"){
//         return res.status(403).json({message: "You don't have access to create music"});
//     }

//     // if token is correct then store the details in variable decoded

// }
// catch(err){
//     return res.status(401).json({message: "Unauthorized"});
//     // if wrong token sent
// }
    // this part says that if token is correct then it will send the details / data of user and if wrong then it will send error

    const {title}= req.body;
    const file= req.file;

    const result= await uploadFile(file.buffer.toString("base64"));
    const music= await musicModel.create({
        uri: result.url,
        title,
        artist: req.user.id,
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

async function createAlbum(req, res){
    // const token= req.cookies.token;
    // if(!token){
    //     return res.status(401).json({message: "unauthorised"});
    // }
    // // let decoded;
    // try{
    //     const decoded= jwt.verify(token, process.env.JWT_SECRET);
    //     if(decoded.role !== "artist"){
    //         return res.status(403).json({message: "You don't have access to create album"});
    //     }
    //     
    const {title, musics} = req.body;
        const album= await albumModel.create({
            title,
            musics: musics,
            artist: req.user.id
        });
        res.status(201).json({message: "Album created successfully", album:{
            id: album._id,
            title: album.title,
            musics: album.musics,
            artist: album.artist,
        }

        });

    
    
}
// both createMusic and createAlbum has repetitive code to check token and verify role. Hence middleware can be created for this and we can use that middleware in both routes to avoid code repetition. This is called authentication and authorization middleware.

async function getAllMusics(req, res){
    const musics= await musicModel.find()
    .skip(1)//skip 1 song then give next 2 songs
    .limit(2)
    .populate("artist")
    res.status(200).json({
        message:"music fetched successfully", musics: musics,
    });
}
// writing populate("artist") will replace the artist id with the actual artist details in the response. It is used to get the details of the artist who uploaded the music.find() will give all music on server which can disrupt the server AS VERY LARGE DATA.Hence use 'limit

async function getAllAlbums(req, res){
    const albums= await albumModel.find().select("title artist").populate("artist", 'username email');
    // populate("musics");
    // select statement will show monly artist , title to avoid slow loading of page if all music are shown

    res.status(200).json({
        message: "Albums fetched successfully",
        albums: albums,
    })
}

async function getAlbumById(req, res){
    const albumId= req.params.albumId;
    const album= await albumModel.findById(albumId).populate("artist", "username email").populate("musics");
   return res.status(200).json({
        message: "Album fetched successfully",
        album: album,
    })
}

module.exports= {createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById};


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