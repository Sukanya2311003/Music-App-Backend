const mongoose= require("mongoose");
const musicSchema= new mongoose.Schema({
    uri:{
        type: String,
        required: true, 
    },
    title:{
        type: String,
        required: true,
    },
    artist:{
        type: mongoose.Schema.Types.ObjectId,
        // this tells the artits who has created the music'
        ref: 'User',
        // the details of this artist will be stores in the User collection in the database that we had created earlier

        required: true, 
    }
})
const musicModel=  mongoose.model('Music', musicSchema);
module.exports= musicModel;
// uri is location of music file in cloud/local file path/ streaming link

/*
🔍 What is ObjectId?
👉 It is:A unique ID of a document in MongoDB
What is ref: 'User'?
👉 It tells Mongoose:“This ObjectId belongs to the User collection”
📦 Example in database
👤 User collection
{
  "_id": "123abc",
  "username": "sukanya",
  "role": "artist"
}
🎵 Music collection
{
  "title": "My Song",
  "uri": "song.mp3",
  "artist": "123abc"
}

👉 See:

Only ID is stored
Not full user data
*/