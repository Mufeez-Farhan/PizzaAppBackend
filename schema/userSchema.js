// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
//     firstName: {
//         typeL: String,
//         required: [true, "Frist Name is Required"],
//         minlength: [5, "Frist name must be atleast 5 character long"],
//         lowercase: true,
//         trim: true,  //if the usergive extra spaces it automatixcaly remove it
//         maxlength: [20, "first name should be less than or equal to 20 charcters"]
//     },
//     lastName: {
//         type: String,
//         required: [true, "last Name is Required"],
//         minlength: [5, "last name must be atleast 5 character long"],
//         lowercase: true,
//         trim: true,  //if the usergive extra spaces it automatixcaly remove it
//         maxlength: [20, "last name should be less than or equal to 20 charcters"]
//     },
//     mobileNumber: {
//         type: String,
//         trim: true,
//         maxlength:[10,"Phone number be of length 10"],
//         minlength:[10,"Phone number be of length 10"],
//         unique: [true, "Phone number is already in use"],
//         required: [true, "phone number should be provide"]
//     },
//     email: {
//         type: String,
//         trim: true,
//         required: [true, "Email should be provider"],
//         unique: [true, "Email is already in use"],
//         match: [/^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/, "please fill a valid email address"]
//     },
//     password:
//     {
//         type: String,
//         required: [true, "password should be required"],
//         minlength: [6, "last name must be atleast 6 character long"],
//     }
// });

// const User =mongoose.model("User",userSchema); // collection
// module.exports= User;

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, "First Name is Required"],
        minlength: [5, "First name must be at least 5 characters long"],
        lowercase: true,
        trim: true,
        maxlength: [20, "First name should be less than or equal to 20 characters"]
    },
    lastName: {
        type: String,
        required: [true, "Last Name is Required"],
        minlength: [5, "Last name must be at least 5 characters long"],
        lowercase: true,
        trim: true,
        maxlength: [20, "Last name should be less than or equal to 20 characters"]
    },
    mobileNumber: {
        type: String,
        trim: true,
        maxlength: [10, "Phone number must be of length 10"],
        minlength: [10, "Phone number must be of length 10"],
        unique: [true, "Phone number is already in use"],
        required: [true, "Phone number should be provided"]
    },
    email: {
        type: String,
        trim: true,
        required: [true, "Email should be provided"],
        unique: [true, "Email is already in use"],
        match: [/^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/, "Please fill a valid email address"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters long"]
    }
});

const User = mongoose.model("User", userSchema);

module.exports = User;
