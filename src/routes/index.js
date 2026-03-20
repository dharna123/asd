const empController=require('../controllers/empController')
const express=require('express')
const router=express.Router()

router.post('/employees',empController.create)
router.get('/employees',empController.fetch)
router.get('/employees/:id',empController.getById)
router.put('/employees/:id',empController.updateById)
router.delete('/employees/:id',empController.deleteById)



module.exports=router;