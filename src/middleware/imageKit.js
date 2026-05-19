require('dotenv').config()
const {ImageKit} = require("@imagekit/nodejs")

const imageKit = new ImageKit({
    privateKey : process.env.PRIVATE_KEY
})
async function uploadFile(file){
    const imageURI = await imageKit.files.upload({
        file,
        fileName : "book" + Date.now() , 
    }) 
    return imageURI
}
module.exports = {uploadFile}