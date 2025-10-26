const mongoose=require('mongoose')


const connectingstring=process.env.CONNECTION_STRING

mongoose.connect(connectingstring).then(res=>{
    console.log("connecting mongodb");
    
}).catch(err=>{
    console.log("Failed");
    
})