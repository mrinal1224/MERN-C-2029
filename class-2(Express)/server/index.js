const express = require("express");

const app = express();

// Read-get , Creating-post, Updating-put , patch ,
// Deleting - delete

app.use(express.json()); // parses JSON data

const courses = [
  { id: 1, courseName: "Java", instructor: "Ananya", ratings: 4.7 },
  { id: 2, courseName: "JavaScript", instructor: "Tushar", ratings: 4.7 },
  { id: 3, courseName: "C++", instructor: "Amartya", ratings: 4.7 },
  { id: 4, courseName: "Python", instructor: "Ritansh", ratings: 4.7 },
];

app.get("/topics/courses", (req, res) => {
  res.send(courses);
});

app.get("/topics/courses/:id", (req, res) => {
  let course = courses.find((course) => course.id === parseInt(req.params.id));
  res.send(course);
});

// Create a Resource - Post method

app.post("/topics/courses", (req, res) => {
  courses.push(req.body);
  res.send("Course Created");
});

// update

app.patch('/topics/courses/:id' , (req , res)=>{
    let course = courses.find((course) => course.id === parseInt(req.params.id));

    course.courseName = req.body.courseName

    res.send("course Updated")


    // put and patch


})

app.delete('/topics/courses/:id' , (req , res)=>{
    let course = courses.find((course) => course.id === parseInt(req.params.id));

    // Write Delete Logic



})



app.listen(8003, () => {
  console.log("Server Started");
});
