const boobmarkModel = require('../models/bookmarksModel')

async function addBookMark(req , res){
    
    const {user_id , book_id , page_number} = req.body 
    const isPageAlreadyMarked = await bookMarkModel.findOne({
        page_number
    })
    if(!isPageAlreadyMarked){
    const bookmark = await bookMarkModel.create({
        user_id , book_id  , page_number
    })

   return res.status(201).json({message:"Book mark added successfully ..."})
    
}
    res.status(409).json({message:"Book mark already added ..."})
}

module.exports = { addBookMark }