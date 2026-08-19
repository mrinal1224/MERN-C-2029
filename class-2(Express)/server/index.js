const express = require("express");

const app = express();


// Read-get , Creating-post, Updating-put , patch , 
// Deleting - delete



const courses = [
    {id:1 , courseName : 'Java' , instructor:'Ananya' , ratings:4.7},
    {id:2 , courseName : 'JavaScript' , instructor:'Tushar' , ratings:4.7},
    {id:3, courseName : 'Java' , instructor:'Amartya' , ratings:4.7},
    {id:4 , courseName : 'Java' , instructor:'Ritansh' , ratings:4.7},
]

app.get('/topics/courses' , (req , res)=>{
   res.send(courses) 
})


app.get('/topics/courses/:id' , (req , res)=>{
    console.log(req.params) // 1
   res.send(courses) 
})



app.listen(8003, () => {
  console.log("Server Started");
});
