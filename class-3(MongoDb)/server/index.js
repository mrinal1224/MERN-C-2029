const express = require('express')
const mongoose = require('mongoose')


const dburl = 'mongodb+srv://mrinalbhattacharya_db_user:gZLC7j9xKEOS491o@cluster0.9nfxbfg.mongodb.net/?appName=Cluster0'

mongoose.connect(dburl).then(() => {
    console.log('DB Connected')
}).catch((error) => {
    console.log(error)
})




const app = express()

app.use(express.json())


let courseSchema = new mongoose.Schema({
    course_name : {
        type : String,
        required: true,
    },
    instructor : {
        type : String,
        required: true
    },

    ratings : {
        type :Number,
    },

    isPublished : {
        type:Boolean,
        required: true
    }
})

// Model

const CourseModel = mongoose.model('course' , courseSchema)

app.get('/topics/courses', async (req, res) => {
    let courses =  await CourseModel.find()
    res.send(courses)
})

// Create a Course

app.post('/topics/courses' , async (req , res)=>{
      await CourseModel.create(req.body)
      res.send('Course Created')
})

// app.put // findByIdAndUpdate

// app.delete// findByIdAndDelete


app.listen(8008, () => {
    console.log(`Server Started at 8008`)
})