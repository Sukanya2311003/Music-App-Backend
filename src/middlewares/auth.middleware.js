const jwt= require("jsonwebtoken");
async function authArtist(req, res, next){
    const token= req.cookies.token;
    if(!token){
        return res.status(401).json({message: "Unauthorized"});
    }
    try{
        const  decoded= jwt.verify(token, process.env.JWT_SECRET);
        //if token is correct then check whether it is of artist role
        if(decoded.role!=="artist"){
            return res.status(403).json({message: "You don't have access to this resource"});
        }
         req.user= decoded;//this new property created with request-z.if token is correct then store the details in req.user and then we can access it in controller by req.user

        next();//if role is artist then it will allow to access the resource

    }catch(err){
        return res.status(401).json({message: "Unauthorized"});
        // this runs when token is wrong or expired
    }
}

async function authUser(req, res, next){
    // this is to put authentication in get API for all music
    const token= req.cookies.token;
    if(!token){
        return res.status(401).json({message: "Unauthorized"});
    }
    try{
        const  decoded= jwt.verify(token, process.env.JWT_SECRET);
        //if token is correct then check whether it is of user role
        if(decoded.role!=="user" && decoded.role!=="artist"){
            return res.status(403).json({message: "You don't have access to this resource"});
        }
         req.user= decoded;//this new property created with request-z.if token is correct then store the details in req.user and then we can access it in controller by req.user
           next();
}
catch(err){
    return res.status(401).json({message: "Unauthorized"});
 }
}
module.exports= {authArtist, authUser};