const express=require("express")
const employeeController=require('../controller/employeeController')
const router=new express()
router.post('/add',employeeController.addemployedetailsController)
router.get('/getemployee',employeeController.getallemployeeController)
router.delete('/deleteemployee/:id',employeeController.deleteemployeController)
router.put('/updateemployee/:id',employeeController.updateemployeeController)





module.exports=router