const mongoose = require('mongoose')

const authorSchema = new mongoose.Schema({
    name :{
        type : String  , 
        require : true ,
        unique : true
    }, 
    biography : {
        type : String ,
        require  : true 
    } ,
    authorImage : {
        type : String , 
        require : true 
    }

})
const authorModel = new mongoose.model("author" , authorSchema)
module.exports = authorModel