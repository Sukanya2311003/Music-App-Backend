const express= require("express");
const musicController= require('../controllers/music.controller');
const multer= require('multer');
// multer is a middleware to handle multipart/form-data which is used for uploading files. It makes the uploaded file available in req.file or req.files depending on whether it's a single file or multiple files.
const upload= multer({
    storage: multer.memoryStorage()

})
const router= express.Router();
router.post("/upload",upload.single("music"), musicController.createMusic);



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