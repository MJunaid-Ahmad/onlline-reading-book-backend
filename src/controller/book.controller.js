require('dotenv').config()
const bookModel = require('../models/bookModel')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const {uploadFile} = require('../middleware/imageKit')

async function addBook(req,res){

   try{

    const {title , discription , author , category} = req.body
    const coverImage = await uploadFile(req.file.buffer.toString("base64"))

    const book = await bookModel.create({
        title : title ,
        discription : discription , 
        coverImage : coverImage.url ,
        author : author ,
        category : category
    })
    res.status(201).json({message : "New Book Added Successfully ..! "})

   }catch (err) {
    console.log(err)
    return res.status(500).json({
        message: err.message
    })
}
}

async function searchBookID(req,res){
    const searchID = req.params.searchID

    const book = await bookModel.findOne({
        _id : searchID
    }).populate("author")
    
    res.status(200).json({message:"Book searched : " , book })
}

async function getAllBooks(req, res) {
  try {
    const books = await bookModel.find().populate("author").populate("category");

    res.status(200).json({
      message: "All books fetched successfully",
      books
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching books",
      error: error.message
    });
  }
}

async function searchBookByAuthor(req,res){
    const authorID = req.params.authorID

    const book = await bookModel.findOne({
        author : authorID
    })
    
    res.status(200).json({message:"Book searched by Author : " , book })
}

async function searchBookByCategory(req,res){
    const categoryID = req.params.categoryID

    const book = await bookModel.findOne({
        category : categoryID
    })
    if(!book){
        return res.status(401).json({message:"Book Not found !"})
    }
    
    res.status(200).json({message:"Book searched by category : " , book })
}

module.exports = { addBook , searchBookID , searchBookByAuthor , searchBookByCategory ,getAllBooks}