// const express =require('express');
// const {getCardById}= require('../controllers/cartController')


// const cartRouter= express.Router();
// cartRouter.get('/:id,getCartById');

// module.exports =cartRouter;

const express = require('express');
const router = express.Router();
const { getCart } = require('../controllers/cartController');

router.get('/cart', getCart);

module.exports = router;
