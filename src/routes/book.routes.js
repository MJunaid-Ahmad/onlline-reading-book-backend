const express = require('express')
const router = express.Router()
const bookController = require('../controller/book.controller')
const bookMarkController = require('../controller/bookmarks.controller')
const isAdmin = require("../middleware/isadmin")
const isLogin = require("../middleware/islogin")
const multer = require('multer')

const upload = multer({storage:multer.memoryStorage()})

router.post('/add-book' , upload.single("coverImage") , isAdmin , bookController.addBook)
router.get('/all-books' , isLogin , bookController.getAllBooks)
router.get('/search-book-byID/:searchID', isLogin , bookController.searchBookID)    
router.get('/search-book-byAuthor/:authorID' , isLogin , bookController.searchBookByAuthor)    
router.get('/search-book-byCategory/:categoryID' , isLogin , bookController.searchBookByCategory) 
router.post('./add-bookmark' , isLogin , bookMarkController.addBookMark)   

module.exports = router 