const mongoose= require('mongoose');
const userSchema= new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true    
    },
    password:{
        type: String,
        required: true  ,

    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    role:{
        // spotify has two types of users: artists and music listeners
        type: String,
        enum:['user', 'artist'],
        default: 'user',
        // enum is used to specify the allowed values for the role field, ensuring that it can only be either 'user' or 'artist'
    }
})
const userModel= mongoose.model('User', userSchema);

// creates a model in mongoose
// userSchema → structure (blueprint)
// User is the collection name in the database. It will be created automatically by mongoose as "users" (lowercase and plural form of the model name) when we create a new user document using this model. So, all user documents will be stored in the "users" collection in MongoDB.
// userModel → actual interface to database, a tool to interact with your "users" collection in MongoDB. 'User' is the model name. 'user' is a single document(data/record from db)
// | Real world       | Code         |
// | ---------------- | ------------ |
// | Form design      | `userSchema` |
// | Form type name   | `User`       |
// | Clerk using form | `userModel`  |
// | Filled form      | `user`       |

module.exports= userModel;