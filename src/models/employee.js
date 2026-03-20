const mongoose=require('mongoose')

const empSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    dept:{
        type:String
    },
    salary:{
        type:Number
    }

})

const Employee=mongoose.model('Employee',empSchema)

module.exports=Employee;