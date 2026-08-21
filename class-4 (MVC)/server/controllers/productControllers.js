const ProductModel = require('../models/ProductModel.js')


exports.getAllProducts = async function (req, res) {
    const products = await ProductModel.find()
    res.send(products)
}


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


exports.updateProduct = async function (req, res) {

    await ProductModel.findByIdAndUpdate(req.params.id, req.body)

    res.send('Product Updated')

}

// Write The Delete product Route

