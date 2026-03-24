// function getCartById(){
//     console.log("cart controller");
// }

// module.exports={getCartById}


exports.getCart = (req, res) => {
    res.send('Cart data from controller');
};
