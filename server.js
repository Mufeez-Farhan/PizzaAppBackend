// const express =require('express');

// const User =require('./schema/userSchema');
// const { connect } = require('mongoose');

// const app =express();

// app.use(express.json());
// app.use(express.text());
// app.use(express.urlencoded({extended:true}));


// app.listen(ServerConfig.PORT,async()=>{
//     await connect.DB();
//     console.log(`Server started at port ${ServerConfig.PORT}...!!`);
    
//     const newUser =await User.create({
//         email:'a@b.com',
//         password:'123456',
//         firstName:'john',
//         lastName:'dope',
//         mobile:'8115801397'
//     });
//     console.log("Created new user");
//     console.log(newUser);
// });
const express = require('express');
const mongoose = require('mongoose');
const User = require('./schema/userSchema');
const userRouter = require('./routes/userRouter');
const cartRouter = require('./routes/cartRoute');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//Routing middleware
//if you req  route starts with/users then handle it using userrouter
app.use('/users',userRouter); // connect the router to the server
app.use('/carts',cartRouter);

app.get('/photo',(req,res)=>{
    return res.json({message:'ok'});
})

const PORT = 3000;

app.listen(PORT, async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/pizzaApp");
        console.log(`Server started at port ${PORT}...!!`);

        // const newUser = await User.create({
        //     email: 'a@bc.com',
        //     password: '123456',
        //     firstName: 'johny',   // >=5 chars
        //     lastName: 'dopee',    // >=5 chars
        //     mobileNumber: '8115801399'
        // });]

        // console.log("Created new user");
        // console.log(newUser);

    } catch (error) {
        console.error("Error:", error.message);
    }
});
