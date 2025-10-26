const employees=require('../model/employeeModel')


exports.addemployedetailsController=async(req,res)=>{
    console.log("inside the addemployedetailsController");
    const {Name,Email,Position,Department,Salary,Dateofjoining}=req.body
    console.log(Name,Email,Position,Department,Salary,Dateofjoining);
    
    try{
        const existinguser=await employees.findOne({Email})
        if(existinguser){
            res.status(406).json('Already added')
        }
        else{
            const newemployee=new employees({Name,Email,Position,Department,Salary,Dateofjoining})
            await newemployee.save()
            res.status(200).json(newemployee)
        }

    }
    catch(err){
        res.status(401).json(err.message)
    }
    
}

exports.getallemployeeController=async(req,res)=>{
    console.log("inside the .getallemployeeController");
    const {search}= req.query
    try{
        const allemployee=await employees.find({Department:{$regex:search,$options:"i"}})
        res.status(200).json(allemployee)

    }
    catch(err){
        res.status(401).json(err)
    }
    

}
exports.deleteemployeController=async(req,res)=>{
    console.log("inside the deleteemployeController");
    const {id}=req.params
    try{
        const deleteemploye=await employees.findByIdAndDelete({_id:id})
        res.status(200).json(deleteemploye)

    }
    catch(err){
        res.status(401).json(err)
    }
    
}
exports.updateemployeeController=async(req,res)=>{
    console.log("inside the updateemployeeController");
    const {id}=req.params
    const {Name,Email,Position,Department,Salary,Dateofjoining}=req.body
    console.log(Name,Email,Position,Department,Salary,Dateofjoining);
    try{
        const updateemployee=await employees.findByIdAndUpdate({_id:id},{Name,Email,Position,Department,Salary,Dateofjoining},{new:true})
        await updateemployee.save()
        res.status(200).json(updateemployee)
 
    }
    catch(err){
        res.status(401).json(err.message)
    }
    


    
}