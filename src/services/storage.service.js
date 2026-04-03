// // 
const { ImageKit } = require("@imagekit/nodejs");

const ImageKitClient = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

async function uploadFile(file) {
  const result = await ImageKitClient.files.upload({
    file,
    fileName: "music_" + Date.now(),
    folder: "yt-complete-backend/music",
  });

  return result;
}
// async function uploadFile(file) {
//   try {
//     const result = await ImageKitClient.files.upload({
//       file: "hello world",
//       fileName: "test.txt",
//     });

//     console.log("UPLOAD SUCCESS:", result);
//     return result;
//   } catch (err) {
//     console.log("UPLOAD ERROR:", err.message);
//     throw err;
//   }
// }

module.exports = { uploadFile };