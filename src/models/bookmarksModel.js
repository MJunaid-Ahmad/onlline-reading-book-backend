const mongoose = require('mongoose')

const bookMarkSchema = new mongoose.Schema({
    user_id : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'user'
    } ,
    book_id :{
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'book'
    } ,
    page_number :{
        type : Number ,
        require : true
    }
})

const bookMarkModel = new mongoose.model("bookmark" , bookMarkSchema)
module.exports = bookMarkModel