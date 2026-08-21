const express = require('express')
const mongoose = require('mongoose')

require('dotenv').config()

mongoose.connect(process.env.dbURL).then(()=>{
    console.log('Connection to DB OK')
}).catch((error)=>{
    console.log(error)
})




const app = express()


app.listen(8005 , ()=>{
    console.log(`Server Started`)
})