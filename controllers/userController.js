const {model}= require("mongoose");


function createUser(req,res){
    console.log(" Create user Controller called")
    console.log(req.body)
    // todo: Register
    return res.json({
        message:'ok'
    })
}


module.exports ={createUser}