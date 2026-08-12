const fs = require('fs')



console.log('Hello')

// ReadFile
const data = fs.readFile('f1.txt' , (err , data)=>{
   if(err){
    console.log('File cannot be read')
   }

   console.log('file data-> '+ data)
})




console.log('Bye')