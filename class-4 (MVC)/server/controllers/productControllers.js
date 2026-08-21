const ProductModel = require('../models/ProductModel.js')


exports.createProduct = async function (req, res) {
    await ProductModel.create({
        product_name: req.body.product_name,
        price: req.body.price,
        description: req.body.description,
        ratings: req.body.ratings,
        isInStock: req.body.isInStock

    })

    res.send('Product Created')
}