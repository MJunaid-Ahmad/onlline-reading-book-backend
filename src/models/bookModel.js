const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
    title : {
        type : String , 
        require : true
    } ,
    discription : {
        type : String,
        require : true
    } ,
    coverImage : {
        type : String,
        require : true 
    } ,
    author :{
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'author'
    } ,
    category :{
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'category'
    }
})

const bookModel = mongoose.model("book" , bookSchema) 
module.exports = bookModel