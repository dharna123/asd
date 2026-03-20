const Employee=require('../models/employee')


exports.create=(req,res)=>{
    const emp=new Employee(req.body)
    emp.save()
    res.status(200).json({"message":"Success"})

}

exports.fetch=(req,res)=>{
    Employee.find().
    then(data=>{
        res.status(200).json(data)
    }).catch(err=>{
        console.log(err)
        res.status(500).json({"message":"error"})
    }) 
}
exports.getById=(req,res)=>{
    Employee.findById(req.params.id).then(emp=>{
        res.json(emp)
    }).catch(err=>{
        res.json(err)
    })
}
exports.updateById=(req,res)=>{
    Employee.findByIdAndUpdate(req.params.id,req.body,{new:true})
    .then(data=>{
        res.json(data)
        
    }).catch(err=>{
        res.json(err)
    })
}

exports.deleteById=(req,res)=>{
    Employee.findByIdAndDelete(req.params.id)
    .then(()=>{
        res.json({"status":"employee deleted"})

    }).catch((err)=>{
        res.json({"status":"Unable to delete"})
    })
}