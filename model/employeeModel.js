const mongoose=require('mongoose')


const employeeSchema=new mongoose.Schema({
    Name:{
        type:String,
        require:true
    },
    Email:{
        type:String,
        require:true,
        unique:true
    },
    Position:{
        type:String,
        require:true
    },
    Department:{
        type:String,
        require:true
    },
    Salary:{
        type:Number,
        require:true
    },
    Dateofjoining:{
        type:Date,
        require:true
    }

})
const employees=mongoose.model("employees",employeeSchema)
module.exports=employees