const app = require('./src/app')
const connectDB = require('./src/db/db')


connectDB().then(()=>{
app.listen(3000 , ()=>{
    console.log("Server is running onport 3000")
})
})
.catch((err)=>{
    console.log(err)
})