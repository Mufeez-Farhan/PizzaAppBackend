const express= require('express');
const { createUser } = require('../controllers/userController');


const userRouter =express.Router();


userRouter.post('/',createUser); //this  is a route registation
// userRouter.get('/',getUsers); //this  is a route registation 


module.exports =userRouter; //exporting the router