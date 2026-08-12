const http = require('http')

const myServer = http.createServer((req , res)=>{
   res.end('Welcome to my Server')
})



myServer.listen(8000 , ()=>{
    console.log('Server Started at port 8000')
})