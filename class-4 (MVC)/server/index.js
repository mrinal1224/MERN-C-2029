const express = require('express')
const mongoose = require('mongoose')


const productRoutes = require('./routes/productRoutes.js')

require('dotenv').config()

mongoose.connect(process.env.dbURL).then(()=>{
    console.log('Connection to DB OK')
}).catch((error)=>{
    console.log(error)
})



// Products


const app = express()

app.get('/' , (req , res)=>{
    res.send('Server Running')
})

app.use(express.json())
app.use('/api/products' , productRoutes)


app.listen(8005 , ()=>{
    console.log(`Server Started`)
})