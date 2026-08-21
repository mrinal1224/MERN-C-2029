const mongoose = require('mongoose')

let productSchema = new mongoose.Schema({
    product_name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true

    },

    description: {
        type: String,

    },

    ratings: {
        type: Number
    },

    isInStock: {
        type: Boolean,
        required: true
    }
})

 const ProductModel = mongoose.model('product', productSchema)

 module.exports = ProductModel