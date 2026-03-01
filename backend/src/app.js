const express=require('express')
const multer=require('multer')
const app=express()
const cors = require("cors")

const uploadFile=require('./services/storage.service')
const postModel=require('./models/post.model')

app.use(cors())

app.use(express.json())

const upload = multer({
  storage: multer.memoryStorage()
});

app.post('/create-post',upload.single('image'),async(req,res)=>{
    console.log(req.body)
    console.log(req.file)
    
const result=await uploadFile(req.file.buffer)

console.log(result)

const post=await postModel.create({
  image:result.url,
  caption:req.body.caption
})
return res.status(201).json({
  message:"Post created sucessfully",
  post
})
})
app.get('/posts',async(req,res)=>{
  const posts = await postModel.find()

  return res.status(200).json({
    message:"Post fetched successfully",
    posts
  })
})



module.exports=app