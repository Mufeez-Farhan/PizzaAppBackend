const mongoose = require('mongoose');

const productSchema =new mongoose.Schema({
    productName:{
        type:String,
        required:[true,"product name is required"],
        minLength:[5,"product name must atleast 5 characters"],
        trim:true

    },
    description:{
        type:String,
        required:[true,"product name is required"],
        minLength:[5,"product name must atleast 5 characters"],

    },
    productImage:{
        type: String,

    },
    price:{
        type:Number,
        required:[true,"product price is required"]
    },
    category:{
        type:String,
        enum:['veg','non-veg','drinks','sides'],
        default:'veg'
    },
    inStock:{
        type:Boolean,
        required:[true,"In stock Status is required"],
        default:true
    },
    
    
},{
    timestamps:true
});


const Product =mongoose.model('Product',productSchema);
module.exports =Product; 