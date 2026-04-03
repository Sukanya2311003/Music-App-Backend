const express= require("express");
const musicController= require('../controllers/music.controller');
const authMiddleware= require("../middlewares/auth.middleware");
const multer= require('multer');


// multer is a middleware to handle multipart/form-data which is used for uploading files. It makes the uploaded file available in req.file or req.files depending on whether it's a single file or multiple files.
const upload= multer({
    storage: multer.memoryStorage()

})
const router= express.Router();
// router.post("/upload",upload.single("music"), musicController.createMusic);
router.post("/upload",authMiddleware.authArtist,upload.single("music"), musicController.createMusic);
// router.post("/album", musicController.createAlbum);
router.post("/album",authMiddleware.authArtist, musicController.createAlbum);

router.get("/",authMiddleware.authUser, musicController.getAllMusics);

router.get("/albums", authMiddleware.authUser, musicController.getAllAlbums);

router.get("/albums/:albumId", authMiddleware.authUser, musicController.getAlbumById);

/* when user hits api": /api/music/upload the server will see that /api/music is handled by music.routes (written in app.js) and then it will check for /upload and then it will run the middleware authMiddleware.authArtist and then it will run the middleware upload.single("music") and then it will run the controller musicController.createMusic. Request ek middleware se doosre pe jaye isliye next() is used
If we don't use next then req won't go to upload.single after middleware authMiddleware.authArtist and it will be stuck there.
Middleware can read all data coming in request from the client and can modify it and also send response.
 Hence in authMiddleware.authArtist we can read token from cookies and verify it and if it is correct then we can add user data in req.user and then in controller we can read req.user to get user data. 
 Now we can remove the repetitive code of verification in music controller func createMusic and createAlbum.

*/
module.exports= router;
/*
Here’s your code explained in **simple, clear statement form** 👇

## 🎵 Music Upload Route — Explanation

1. The code imports the **Express framework** to create routes for handling requests.

2. It imports the **music controller**, which contains the logic for uploading and saving music.

3. It imports **multer**, a middleware used to handle **file uploads**.

---

4. Multer is configured using:

```js
const upload = multer({
    storage: multer.memoryStorage()
});
```

👉 This means:

* Uploaded files are stored **temporarily in memory (RAM)**
* The file will be available as:

```js
req.file
```

---

5. An Express router is created:

```js
const router = express.Router();
```

👉 This helps in organizing routes separately.

---

6. A POST route is defined:

```js
router.post('/upload', upload.single("music"), musicController.createMusic);
```

👉 This means:

* When a request is sent to:

```bash
POST /upload
```

---

7. The middleware `upload.single("music")` runs first:

👉 It:

* Accepts **one file**
* The file field name must be:

```text
music
```

(in Postman form-data)

👉 It stores the file in:

```js
req.file
```

---

8. After multer processes the file, control goes to:

```js
musicController.createMusic
```

👉 This function:

* reads file from `req.file`
* uploads it to storage (ImageKit)
* saves data in database

---

9. Finally, the router is exported:

```js
module.exports = router;
```

👉 So it can be used in your main app (`app.js`)

---

## 📦 Flow summary

1. Client sends POST request with:

   * file (key = `"music"`)
   * title

2. Multer:

   * processes file
   * stores in `req.file`

3. Controller:

   * uploads file
   * saves music data

---

👉
**This code defines a POST API for uploading a single music file using multer middleware, stores the file in memory, and then passes it to the controller to handle upload and database storage.**

---

*/