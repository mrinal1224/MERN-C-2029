const express = require('express')
const ProductModel = require('../models/ProductModel.js')
const {createProduct} = require('../controllers/productControllers.js')

const router = express.Router()


router.get('/getAll' , (req , res)=>{
  
})


router.post('/create',createProduct)


module.exports = router

