const express = require('express')
const mongoose = require('mongoose')


const dburl = 'mongodb+srv://mrinalbhattacharya_db_user:gZLC7j9xKEOS491o@cluster0.9nfxbfg.mongodb.net/?appName=Cluster0'

mongoose.connect(dburl).then(() => {
    console.log('DB Connected')
}).catch((error) => {
    console.log(error)
})


const app = express()

app.get('/', (req, res) => {
    res.send('Hello from the Server')
})


app.listen(8008, () => {
    console.log(`Server Started at 8008`)
})