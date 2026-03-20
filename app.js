const express=require('express')
const cors=require('cors')
const mongoose=require('mongoose')
const bodyParser=require('body-parser')
const routes=require('./src/routes/index')

mongoose.connect('mongodb://localhost:27017/mu')
db=mongoose.connection;
db.on('open',()=>{
    console.log("Connected")
})
const app=express() //initializing express app

//app.use(express.static('src/public'))
app.use(bodyParser.urlencoded({extended:false}))
app.use(bodyParser.json())
app.use(cors())
app.use('/',routes)






app.listen(5000,()=>{
    console.log("Server is running")
})

