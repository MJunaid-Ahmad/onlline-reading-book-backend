const authorModel = require("../models/authorModel")
const jwt = require("jsonwebtoken")
require("dotenv").config()
const {uploadFile} = require('../middleware/imageKit')

async function addAuthor(req,res){

    try{
        const {name , biography } = req.body

        const authorImage = await uploadFile(req.file.buffer.toString('base64'))
        const author = await authorModel.create({
            name : name ,
            biography : biography ,
            authorImage : authorImage.url 
        })
        console.log(authorImage.url)
         res.status(201).json({message:'Author added successfully ..!' , author})
        console.log(name , biography , authorImage)
        res.end()
    }catch(err){
        res.status(404).json({message : err.message})
    }
}

async function searchAuthor(req , res){

    const {name} = req.body
    const author = await authorModel.findOne({ name })

    if(!author)
        return res.status(404).json({message:'No data found against this author name'})
    
    res.status(200).json({message:'Data fetched ....' , author})

}


async function getAllAuthors(req, res) {
  try {
    const authors = await authorModel.find();

    if (!authors || authors.length === 0) {
      return res.status(404).json({
        message: "No authors found!"
      });
    }

    res.status(200).json({
      message: "All authors fetched successfully",
      authors
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching authors",
      error: error.message
    });
  }
}
 
module.exports = {addAuthor , searchAuthor , getAllAuthors }