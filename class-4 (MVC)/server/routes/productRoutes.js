const express = require('express')
const ProductModel = require('../models/ProductModel.js')
const {createProduct , getAllProducts , updateProduct} = require('../controllers/productControllers.js')

const router = express.Router()


router.get('/getAll' , getAllProducts)


router.post('/create',createProduct)

// update a product

router.put('/update/:id' , updateProduct)


module.exports = router

