const express = require('express')
const ProductModel = require('../models/ProductModel.js')

const router = express.Router()


// router.get('/' , (req , res)=>{

// })


router.post('/create', async (req, res) => {
    await ProductModel.create({
        product_name: req.body.product_name,
        price: req.body.price,
        description: req.body.description,
        ratings: req.body.ratings,
        isInStock: req.body.isInStock

    })

    res.send('Product Created')
})


module.exports = router

