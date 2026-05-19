const express = require('express')
const router = express.Router()
const isAdmin = require("../middleware/isadmin")
const isLogin = require("../middleware/islogin")
const categoryController = require('../controller/category.controller')

router.post('/add-category' , isAdmin , categoryController.addCategory)
router.get('/search-category' , isLogin , categoryController.searchCategory)
router.get('/all-categories' , isLogin , categoryController.getAllCategories)

module.exports = router