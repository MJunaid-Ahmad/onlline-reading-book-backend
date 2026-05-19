const categoryModel = require('../models/categoryModel')


async function addCategory(req,res){
   try{
     const {name , discription} = req.body
    const category = await categoryModel.create({
        name : name  , 
        discription : discription 
    })

    res.status(201).json({message : 'Category added successfully !'})
   }catch(err){
    console.log(err.message)
    res.status(500).json({message : err.message})
   }
}

async function searchCategory(req,res){

    const {name} = req.body
    const category = await categoryModel.findOne({ name })

    if(!category)
        return res.status(404).json({message:'Data not Found ! '})
    
    res.status(200).json({message:'Data fatched : ' , category})

}

async function getAllCategories(req, res) {
  try {
    const categories = await categoryModel.find();

    if (!categories || categories.length === 0) {
      return res.status(404).json({
        message: "No categories found!"
      });
    }

    res.status(200).json({
      message: "All categories fetched successfully",
      categories
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching categories",
      error: error.message
    });
  }
}

module.exports = { addCategory , searchCategory , getAllCategories }