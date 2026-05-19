const express = require("express")
const router = express.Router()
const authorController = require("../controller/author.controller")
const isAdmin = require("../middleware/isadmin")
const isLogin = require("../middleware/islogin")
const multer = require('multer')
const upload = multer({
    storage:multer.memoryStorage()
})

router.post("/add-author" , isAdmin , upload.single("authorImage") , authorController.addAuthor)
router.get('/search-author' , isLogin , authorController.searchAuthor)
router.get('/all-authors' , isLogin , authorController.getAllAuthors)

module.exports = router 