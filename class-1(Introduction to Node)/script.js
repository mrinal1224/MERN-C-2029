const FS = require('fs')

// Read file , Write , append , delete

const data = FS.readFileSync('f1.txt')

console.log("I am file 1 data-> "+ data)


FS.writeFileSync('f5.txt' , 'Random data')


FS.appendFileSync('f3.txt' , 'Test Data')

FS.unlinkSync('f5.txt')




