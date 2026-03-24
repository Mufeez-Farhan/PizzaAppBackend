const dotenv = require ('dotenv');
dotenv.config();

//Here we are exporting all the env variables that the projects uses
module.exports={
    PORT:process.env.PORT,
    // DB_URL:  DFD   , 
    // JWT_SECRET:   DFD , 
    // JWT_EXPIRY:HG 
    CLOUDINARY_API_SECRET:process.env.CLOUDINARY_API_SECRET,
    CLOUDINARY_API_KEY:process.env.CLOUDINARY_API_KEY,
    CLOUDINARY_CLOUD_NAME:process.env.CLOUDINARY_CLOUD_NAME   
}